-- Crimson Lock veri tabanı (SQLite)
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id       INTEGER PRIMARY KEY,
  name     TEXT    NOT NULL,            -- görünen ad, yazıldığı gibi saklanır
  name_lc  TEXT    NOT NULL UNIQUE,     -- benzersizlik için küçük harfli hali
  pw_hash  TEXT    NOT NULL,
  created  INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS groups (
  code     TEXT    PRIMARY KEY,         -- davet kodu, örn. KX7-4PQ
  name     TEXT    NOT NULL,
  prize    TEXT    NOT NULL,
  days     INTEGER NOT NULL CHECK (days IN (7, 14, 30)),
  start    TEXT    NOT NULL,            -- ilk turun başladığı gün, YYYY-MM-DD
  owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created  INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS members (
  user_id  INTEGER NOT NULL REFERENCES users(id)  ON DELETE CASCADE,
  code     TEXT    NOT NULL REFERENCES groups(code) ON DELETE CASCADE,
  joined   INTEGER NOT NULL,
  PRIMARY KEY (user_id, code)
);

CREATE TABLE IF NOT EXISTS entries (    -- her satır bir saat aralığı
  id       TEXT    PRIMARY KEY,
  user_id  INTEGER NOT NULL REFERENCES users(id)  ON DELETE CASCADE,
  code     TEXT    NOT NULL REFERENCES groups(code) ON DELETE CASCADE,
  day      TEXT    NOT NULL,            -- YYYY-MM-DD
  s        TEXT    NOT NULL,            -- başlangıç HH:MM
  e        TEXT    NOT NULL             -- bitiş HH:MM
);
CREATE INDEX IF NOT EXISTS idx_entries_group ON entries (code, user_id, day);
