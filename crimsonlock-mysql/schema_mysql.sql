-- Crimson Lock tabloları (MySQL 8 / MariaDB). Uygulama açılırken eksik tabloları kendisi kurar.
-- Tüm tablolar utf8mb4_bin: Türkçe harfler (i, ı, İ, I) birbirine karışmaz.

CREATE TABLE IF NOT EXISTS users (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  name     VARCHAR(40)  NOT NULL,            -- görünen ad, yazıldığı gibi saklanır
  name_lc  VARCHAR(80)  NOT NULL,            -- benzersizlik için küçük harfli hali
  pw_hash  VARCHAR(255) NOT NULL,
  created  BIGINT       NOT NULL,
  UNIQUE KEY uq_users_name_lc (name_lc)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE IF NOT EXISTS study_groups (
  code      CHAR(7)      PRIMARY KEY,        -- davet kodu, örn. KX7-4PQ
  name      VARCHAR(60)  NOT NULL,
  prize     VARCHAR(80)  NOT NULL,
  days      TINYINT      NOT NULL,           -- tur süresi: 7, 14 veya 30
  start_day CHAR(10)     NOT NULL,           -- ilk turun başladığı gün, YYYY-MM-DD
  owner_id  INT          NOT NULL,
  created   BIGINT       NOT NULL,
  CONSTRAINT fk_groups_owner FOREIGN KEY (owner_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE IF NOT EXISTS members (
  user_id  INT      NOT NULL,
  code     CHAR(7)  NOT NULL,
  joined   BIGINT   NOT NULL,
  PRIMARY KEY (user_id, code),
  CONSTRAINT fk_members_user  FOREIGN KEY (user_id) REFERENCES users (id)         ON DELETE CASCADE,
  CONSTRAINT fk_members_group FOREIGN KEY (code)    REFERENCES study_groups (code) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;

CREATE TABLE IF NOT EXISTS entries (          -- her satır bir saat aralığı
  id       CHAR(16) PRIMARY KEY,
  user_id  INT      NOT NULL,
  code     CHAR(7)  NOT NULL,
  day      CHAR(10) NOT NULL,                 -- YYYY-MM-DD
  s        CHAR(5)  NOT NULL,                 -- başlangıç HH:MM
  e        CHAR(5)  NOT NULL,                 -- bitiş HH:MM
  KEY idx_entries_group (code, user_id, day),
  CONSTRAINT fk_entries_user  FOREIGN KEY (user_id) REFERENCES users (id)         ON DELETE CASCADE,
  CONSTRAINT fk_entries_group FOREIGN KEY (code)    REFERENCES study_groups (code) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_bin;
