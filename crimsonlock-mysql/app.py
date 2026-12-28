"""Crimson Lock: arkadaş grupları için ders çalışma yarışması.

Flask + MySQL (PyMySQL). Tek dosyalık sunucu; arayüz static/index.html içindedir.

Veri tabanı ayarları ortam değişkenleriyle verilir:
  CL_DB_HOST (127.0.0.1), CL_DB_PORT (3306), CL_DB_USER (crimson),
  CL_DB_PASSWORD, CL_DB_NAME (crimsonlock)
"""
import os
import re
import secrets
import time
import unicodedata
from datetime import date, datetime, timedelta, timezone

import pymysql
import pymysql.cursors
from flask import Flask, g, jsonify, request, send_from_directory, session
from werkzeug.security import check_password_hash, generate_password_hash

BASE = os.path.dirname(os.path.abspath(__file__))
DB_CONF = dict(
    host=os.environ.get("CL_DB_HOST", "127.0.0.1"),
    port=int(os.environ.get("CL_DB_PORT", "3306")),
    user=os.environ.get("CL_DB_USER", "crimson"),
    password=os.environ.get("CL_DB_PASSWORD", ""),
    database=os.environ.get("CL_DB_NAME", "crimsonlock"),
    charset="utf8mb4",
    cursorclass=pymysql.cursors.DictCursor,
    autocommit=False,
)
IntegrityError = pymysql.err.IntegrityError

RE_NAME = re.compile(r"^[\w .\-]{2,20}$")
RE_DAY = re.compile(r"^\d{4}-\d{2}-\d{2}$")
RE_TIME = re.compile(r"^([01]\d|2[0-3]):[0-5]\d$")
RE_CODE = re.compile(r"^[A-Z0-9]{3}-[A-Z0-9]{3}$")
CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"

MAX_GROUPS_PER_USER = 20
MAX_MEMBERS_PER_GROUP = 50
MAX_ENTRIES_PER_DAY = 40


def _secret_key():
    env = os.environ.get("CL_SECRET")
    if env:
        return env
    path = os.path.join(BASE, "secret.key")
    if os.path.exists(path):
        with open(path, "r", encoding="utf-8") as f:
            return f.read().strip()
    key = secrets.token_hex(32)
    with open(path, "w", encoding="utf-8") as f:
        f.write(key)
    try:
        os.chmod(path, 0o600)
    except OSError:
        pass
    return key


app = Flask(__name__, static_folder="static", static_url_path="/static")
app.secret_key = _secret_key()
app.config.update(
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Lax",
    SESSION_COOKIE_SECURE=os.environ.get("CL_DEV") != "1",  # yayında yalnızca https
    PERMANENT_SESSION_LIFETIME=timedelta(days=60),
    MAX_CONTENT_LENGTH=16 * 1024,
)


# ---------- veri tabanı ----------
class DB:
    """pymysql bağlantısı üzerinde küçük bir kısayol: db.q(sql, params) -> imleç."""

    def __init__(self):
        self.con = pymysql.connect(**DB_CONF)

    def q(self, sql, params=()):
        cur = self.con.cursor()
        cur.execute(sql, params)
        return cur

    def commit(self):
        self.con.commit()

    def rollback(self):
        self.con.rollback()

    def close(self):
        self.con.close()


def get_db():
    if "db" not in g:
        g.db = DB()
    return g.db


@app.teardown_appcontext
def close_db(_exc):
    db = g.pop("db", None)
    if db is not None:
        db.close()


def init_db():
    with open(os.path.join(BASE, "schema_mysql.sql"), "r", encoding="utf-8") as f:
        text = f.read()
    text = "\n".join(line for line in text.splitlines() if not line.strip().startswith("--"))
    con = pymysql.connect(**DB_CONF)
    try:
        with con.cursor() as cur:
            for stmt in text.split(";"):
                if stmt.strip():
                    cur.execute(stmt)
        con.commit()
    finally:
        con.close()


init_db()


# ---------- yardımcılar ----------
def fail(code, status=400):
    return jsonify({"error": code}), status


def clean_name(raw):
    if not isinstance(raw, str):
        return ""
    return re.sub(r"\s+", " ", raw).strip()


def name_key(name):
    return unicodedata.normalize("NFC", name).casefold()


def valid_day(s):
    if not isinstance(s, str) or not RE_DAY.match(s):
        return None
    try:
        return date.fromisoformat(s)
    except ValueError:
        return None


def utc_today():
    return datetime.now(timezone.utc).date()


def current_user():
    uid = session.get("uid")
    if not uid:
        return None
    return get_db().q("SELECT id, name FROM users WHERE id = %s", (uid,)).fetchone()


_hits = {}


def client_ip():
    return request.headers.get("CF-Connecting-IP") or request.remote_addr or "?"


def too_many(key, limit, window):
    now = time.time()
    arr = [t for t in _hits.get(key, []) if now - t < window]
    if len(arr) >= limit:
        _hits[key] = arr
        return True
    arr.append(now)
    _hits[key] = arr
    if len(_hits) > 5000:
        for k in list(_hits):
            if not [t for t in _hits[k] if now - t < window]:
                _hits.pop(k, None)
    return False


# ---------- güvenlik ----------
@app.before_request
def guard():
    if request.path.startswith("/api/") and request.method != "GET":
        if not request.is_json:
            return fail("bad_input", 415)
        origin = request.headers.get("Origin")
        if origin and origin.split("://", 1)[-1] != request.host:
            return fail("forbidden", 403)


@app.after_request
def headers(resp):
    resp.headers["X-Content-Type-Options"] = "nosniff"
    resp.headers["X-Frame-Options"] = "DENY"
    resp.headers["Referrer-Policy"] = "same-origin"
    resp.headers["Content-Security-Policy"] = (
        "default-src 'self'; script-src 'self' 'unsafe-inline'; "
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
        "font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; "
        "frame-ancestors 'none'; base-uri 'none'; form-action 'self'"
    )
    if request.path.startswith("/api/"):
        resp.headers["Cache-Control"] = "no-store"
    return resp


# ---------- sayfa ----------
@app.get("/")
def index():
    resp = send_from_directory(os.path.join(BASE, "static"), "index.html")
    resp.headers["Cache-Control"] = "no-cache"
    return resp


# ---------- hesap ----------
def _credentials():
    data = request.get_json(silent=True) or {}
    return clean_name(data.get("name")), data.get("password")


@app.post("/api/register")
def register():
    ip = client_ip()
    if too_many(("reg", ip), 10, 3600):
        return fail("too_many", 429)
    name, pw = _credentials()
    if not RE_NAME.match(name):
        return fail("bad_name")
    if not isinstance(pw, str) or not (6 <= len(pw) <= 100):
        return fail("bad_pass")
    db = get_db()
    try:
        cur = db.q(
            "INSERT INTO users (name, name_lc, pw_hash, created) VALUES (%s, %s, %s, %s)",
            (name, name_key(name), generate_password_hash(pw), int(time.time())),
        )
        db.commit()
    except IntegrityError:
        db.rollback()
        return fail("taken", 409)
    session.clear()
    session.permanent = True
    session["uid"] = cur.lastrowid
    return jsonify({"ok": True})


@app.post("/api/login")
def login():
    name, pw = _credentials()
    ip = client_ip()
    key = name_key(name)
    if too_many(("login-ip", ip), 40, 600) or too_many(("login-name", key), 10, 600):
        return fail("too_many", 429)
    row = get_db().q("SELECT id, pw_hash FROM users WHERE name_lc = %s", (key,)).fetchone()
    if not row or not isinstance(pw, str) or not check_password_hash(row["pw_hash"], pw):
        return fail("bad_creds", 401)
    session.clear()
    session.permanent = True
    session["uid"] = row["id"]
    return jsonify({"ok": True})


@app.post("/api/logout")
def logout():
    session.clear()
    return jsonify({"ok": True})


@app.post("/api/me")
def rename():
    user = current_user()
    if not user:
        return fail("auth", 401)
    name = clean_name((request.get_json(silent=True) or {}).get("name"))
    if not RE_NAME.match(name):
        return fail("bad_name")
    db = get_db()
    try:
        db.q("UPDATE users SET name = %s, name_lc = %s WHERE id = %s", (name, name_key(name), user["id"]))
        db.commit()
    except IntegrityError:
        db.rollback()
        return fail("taken", 409)
    return jsonify({"ok": True})


# ---------- durum ----------
@app.get("/api/state")
def state():
    user = current_user()
    if not user:
        return fail("auth", 401)
    db = get_db()
    groups = db.q(
        "SELECT g.code, g.name, g.prize, g.days, g.start_day, g.owner_id FROM study_groups g "
        "JOIN members m ON m.code = g.code WHERE m.user_id = %s ORDER BY m.joined DESC, g.code",
        (user["id"],),
    ).fetchall()
    out = []
    for gr in groups:
        members = db.q(
            "SELECT u.id, u.name FROM members m JOIN users u ON u.id = m.user_id "
            "WHERE m.code = %s ORDER BY m.joined, u.id",
            (gr["code"],),
        ).fetchall()
        items = {}
        for r in db.q("SELECT id, user_id, day, s, e FROM entries WHERE code = %s ORDER BY day, s", (gr["code"],)).fetchall():
            items.setdefault(r["user_id"], []).append({"i": r["id"], "d": r["day"], "s": r["s"], "e": r["e"]})
        out.append({
            "code": gr["code"], "name": gr["name"], "prize": gr["prize"], "days": gr["days"],
            "start": gr["start_day"], "owner": gr["owner_id"] == user["id"],
            "members": [{"id": str(m["id"]), "name": m["name"], "items": items.get(m["id"], [])} for m in members],
        })
    return jsonify({"me": {"id": str(user["id"]), "name": user["name"]}, "groups": out})


# ---------- gruplar ----------
@app.post("/api/groups")
def create_group():
    user = current_user()
    if not user:
        return fail("auth", 401)
    data = request.get_json(silent=True) or {}
    name = clean_name(data.get("name"))[:28] or "Yeni grup"
    prize = clean_name(data.get("prize"))[:32] or "Kahve ısmarlama"
    days = data.get("days")
    start = valid_day(data.get("start"))
    if days not in (7, 14, 30) or start is None or abs((start - utc_today()).days) > 1:
        return fail("bad_input")
    db = get_db()
    if db.q("SELECT COUNT(*) AS n FROM members WHERE user_id = %s", (user["id"],)).fetchone()["n"] >= MAX_GROUPS_PER_USER:
        return fail("limit")
    for _ in range(10):
        code = "".join(secrets.choice(CODE_CHARS) for _ in range(3)) + "-" + "".join(secrets.choice(CODE_CHARS) for _ in range(3))
        try:
            now = int(time.time())
            db.q(
                "INSERT INTO study_groups (code, name, prize, days, start_day, owner_id, created) VALUES (%s, %s, %s, %s, %s, %s, %s)",
                (code, name, prize, days, start.isoformat(), user["id"], now),
            )
            db.q("INSERT INTO members (user_id, code, joined) VALUES (%s, %s, %s)", (user["id"], code, now))
            db.commit()
            return jsonify({"code": code})
        except IntegrityError:
            db.rollback()
    return fail("limit", 503)


@app.post("/api/join")
def join_group():
    user = current_user()
    if not user:
        return fail("auth", 401)
    code = str((request.get_json(silent=True) or {}).get("code", "")).strip().upper()
    if not RE_CODE.match(code):
        return fail("not_found", 404)
    db = get_db()
    if not db.q("SELECT 1 AS x FROM study_groups WHERE code = %s", (code,)).fetchone():
        return fail("not_found", 404)
    if db.q("SELECT 1 AS x FROM members WHERE user_id = %s AND code = %s", (user["id"], code)).fetchone():
        return fail("already", 409)
    if db.q("SELECT COUNT(*) AS n FROM members WHERE user_id = %s", (user["id"],)).fetchone()["n"] >= MAX_GROUPS_PER_USER:
        return fail("limit")
    if db.q("SELECT COUNT(*) AS n FROM members WHERE code = %s", (code,)).fetchone()["n"] >= MAX_MEMBERS_PER_GROUP:
        return fail("limit")
    db.q("INSERT INTO members (user_id, code, joined) VALUES (%s, %s, %s)", (user["id"], code, int(time.time())))
    db.commit()
    return jsonify({"code": code})


@app.post("/api/leave")
def leave_group():
    user = current_user()
    if not user:
        return fail("auth", 401)
    code = str((request.get_json(silent=True) or {}).get("code", "")).strip().upper()
    db = get_db()
    db.q("DELETE FROM entries WHERE user_id = %s AND code = %s", (user["id"], code))
    db.q("DELETE FROM members WHERE user_id = %s AND code = %s", (user["id"], code))
    db.commit()
    return jsonify({"ok": True})


# ---------- süreler ----------
@app.post("/api/entries")
def add_entry():
    user = current_user()
    if not user:
        return fail("auth", 401)
    data = request.get_json(silent=True) or {}
    code = str(data.get("code", "")).strip().upper()
    day, s, e = data.get("day"), data.get("s"), data.get("e")
    d = valid_day(day)
    if d is None or not isinstance(s, str) or not isinstance(e, str) or not RE_TIME.match(s) or not RE_TIME.match(e):
        return fail("bad_input")
    if not e > s:  # HH:MM biçiminde karşılaştırma doğrudur
        return fail("bad_range")
    db = get_db()
    grp = db.q(
        "SELECT g.start_day FROM study_groups g JOIN members m ON m.code = g.code WHERE g.code = %s AND m.user_id = %s",
        (code, user["id"]),
    ).fetchone()
    if not grp:
        return fail("not_found", 404)
    today = utc_today()
    if d < date.fromisoformat(grp["start_day"]) or d > today + timedelta(days=1) or d < today - timedelta(days=9):
        return fail("bad_input")
    if db.q(
        "SELECT 1 AS x FROM entries WHERE user_id = %s AND code = %s AND day = %s AND s < %s AND e > %s",
        (user["id"], code, day, e, s),
    ).fetchone():
        return fail("overlap", 409)
    if db.q(
        "SELECT COUNT(*) AS n FROM entries WHERE user_id = %s AND code = %s AND day = %s", (user["id"], code, day)
    ).fetchone()["n"] >= MAX_ENTRIES_PER_DAY:
        return fail("limit")
    eid = secrets.token_hex(8)
    db.q("INSERT INTO entries (id, user_id, code, day, s, e) VALUES (%s, %s, %s, %s, %s, %s)", (eid, user["id"], code, day, s, e))
    db.commit()
    return jsonify({"id": eid})


@app.delete("/api/entries/<eid>")
def delete_entry(eid):
    user = current_user()
    if not user:
        return fail("auth", 401)
    db = get_db()
    db.q("DELETE FROM entries WHERE id = %s AND user_id = %s", (eid, user["id"]))
    db.commit()
    return jsonify({"ok": True})


if __name__ == "__main__":
    app.config["SESSION_COOKIE_SECURE"] = False  # yerelde http ile denemek için
    app.run(host="127.0.0.1", port=int(os.environ.get("PORT", "5000")), debug=False, threaded=True)
