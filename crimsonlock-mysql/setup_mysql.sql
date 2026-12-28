-- MySQL Workbench'te (ya da `mysql -u root -p < setup_mysql.sql` ile) bir kez çalıştır.
-- 'DEGISTIR' yazan yere kendi seçtiğin bir şifreyi yaz.
CREATE DATABASE IF NOT EXISTS crimsonlock CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;
CREATE USER IF NOT EXISTS 'crimson'@'localhost' IDENTIFIED BY 'DEGISTIR';
GRANT ALL PRIVILEGES ON crimsonlock.* TO 'crimson'@'localhost';
FLUSH PRIVILEGES;
