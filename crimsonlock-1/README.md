# Crimson Lock

Arkadaş grupları için ders çalışma yarışması. Flask (Python) + SQLite. Tek sayfalık arayüz `static/index.html` içinde.

Dosyalar:
- `app.py`: sunucu ve API
- `schema.sql`: veri tabanı tabloları (ilk çalışmada kendiliğinden kurulur)
- `static/index.html`: arayüz (Türkçe ve İngilizce)
- `requirements.txt`: gerekli paket (Flask)

## Bilgisayarında denemek (isteğe bağlı)

```
pip install -r requirements.txt
python3 app.py
```
Sonra tarayıcıda http://127.0.0.1:5000 adresini aç. Veriler aynı klasördeki `crimsonlock.db` dosyasına yazılır.

## PythonAnywhere'de ücretsiz yayınlamak

1. pythonanywhere.com'da ücretsiz bir "Beginner" hesap aç ve e-postanı onayla.
2. **Files** sekmesinde `crimsonlock` adında bir klasör oluştur. İçine `app.py`, `schema.sql`, `requirements.txt` dosyalarını yükle. `crimsonlock` içinde `static` klasörü oluşturup `index.html` dosyasını oraya yükle.
3. **Consoles** sekmesinde bir Bash konsolu aç ve şunu çalıştır (Python sürümünü Web sekmesinde seçeceğinle aynı yap):
   ```
   mkvirtualenv --python=/usr/bin/python3.13 crimson-env
   pip install -r crimsonlock/requirements.txt
   ```
4. **Web** sekmesinde "Add a new web app" de, **Manual configuration** seç ve aynı Python sürümünü seç.
5. Web sekmesinde **Virtualenv** kutusuna `crimson-env` yaz.
6. Web sekmesindeki **WSGI configuration file** bağlantısını aç, içindeki her şeyi silip şunu yaz (`KULLANICIADIN` yerine PythonAnywhere kullanıcı adını yaz):
   ```
   import sys
   path = '/home/KULLANICIADIN/crimsonlock'
   if path not in sys.path:
       sys.path.insert(0, path)

   from app import app as application
   ```
7. Web sekmesinde **Reload** düğmesine bas ve `https://KULLANICIADIN.pythonanywhere.com` adresini **https://** ile aç. Çerezler yalnızca https üzerinden çalışır.

Notlar:
- Ücretsiz hesapta web uygulamasının 1 ay sonunda süresi doluyor. Web sekmesinde uzatma düğmesine basmayı unutma.
- Ücretsiz hesapta günlük CPU süresi sınırlı. Sayfa açıkken her 15 saniyede bir sıralama yenileniyor, sekme arka plandayken yenilenmiyor.
- Veriler `crimsonlock.db` dosyasındadır. Yedek için Files sekmesinden indirebilirsin. `secret.key` dosyasını kimseyle paylaşma ve silme (silersen herkes çıkış yapmış olur).
