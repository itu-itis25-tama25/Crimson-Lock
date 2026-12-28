# Crimson Lock — Python + MySQL (kendi bilgisayarında)

Uygulama senin bilgisayarında çalışır, veriler senin MySQL'inde durur.
Arkadaşların Cloudflare'in ücretsiz geçici tüneliyle bir link üzerinden bağlanır.
**Bilgisayarın açık ve program çalışır durumdayken** link çalışır.

## 1) Bir kerelik kurulum

### MySQL
1. MySQL kurulu değilse: https://dev.mysql.com/downloads/mysql/ (macOS için .dmg) ya da `brew install mysql && brew services start mysql`.
2. `setup_mysql.sql` dosyasını aç, `DEGISTIR` yerine kendi şifreni yaz.
3. Çalıştır: `mysql -u root -p < setup_mysql.sql` (ya da MySQL Workbench'te dosyayı açıp ⚡ ile çalıştır).
   Tabloları uygulama ilk açılışta kendisi kurar (`schema_mysql.sql`).

### Python
```
cd crimsonlock-mysql
python3 -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Cloudflare tüneli
macOS: `brew install cloudflared` (diğer sistemler: https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/)

## 2) Her çalıştırışta

Terminal 1 — uygulama:
```
source venv/bin/activate
export CL_DB_PASSWORD='setup_mysql.sql içinde yazdığın şifre'
python app.py
```
Terminal 2 — tünel:
```
cloudflared tunnel --url http://localhost:5000
```
Terminalde `https://....trycloudflare.com` şeklinde bir adres çıkar. O adresi arkadaşlarına gönder.

- Kendi bilgisayarında hızlıca denemek için (https olmadan) `CL_DEV=1 python app.py` ve `http://localhost:5000`.
  Tünel üzerinden kullanırken `CL_DEV` **koyma** (çerez güvenli/https modunda kalsın).
- Tünel her açılışta **yeni bir adres** verir; kapattığında eski adres ölür.
- Adresi bilen herkes siteye girebilir (kayıt olmak için davet kodu gerekmez, grup içi veriye ise ancak üyeler erişir). Adresi herkese açık yerlere yazma.
- İstek sayısı çok yüksek olursa Cloudflare 429 verebilir; birkaç kişilik grup için sorun olmaz.
- "Invalid Host Header" görürsen: `cloudflared tunnel --url http://localhost:5000 --http-host-header localhost:5000`

## Ayarlar (ortam değişkenleri)
| Değişken | Varsayılan |
|---|---|
| `CL_DB_HOST` | 127.0.0.1 |
| `CL_DB_PORT` | 3306 |
| `CL_DB_USER` | crimson |
| `CL_DB_PASSWORD` | (boş) |
| `CL_DB_NAME` | crimsonlock |
| `CL_SECRET` | verilmezse ilk açılışta `secret.key` dosyası üretilir |
| `PORT` | 5000 |

## Notlar
- Tablolar `utf8mb4_bin` ile kurulur: i / ı / İ / I birbirine karışmaz.
- Şifreler düz saklanmaz (hash'lenir). Şifre sıfırlama yok: unutulursa `users` tablosundan o satırı silip yeniden kayıt olunur.
- Yedek: `mysqldump -u crimson -p crimsonlock > yedek.sql`
