-- =============================================================
--  Controlo_escolar - Esquema da base de dados (MySQL 8+)
--  Importar: mysql -u root -p < database.sql
-- =============================================================

CREATE DATABASE IF NOT EXISTS controlo_escolar
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE controlo_escolar;

-- -------------------------------------------------------------
-- Províncias / distritos / bairros
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS provincias (
  id       INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nome     VARCHAR(100) NOT NULL,
  distrito VARCHAR(100) DEFAULT NULL,
  bairro   VARCHAR(100) DEFAULT NULL,
  PRIMARY KEY (id),
  KEY idx_provincia_nome (nome)
) ENGINE=InnoDB;

-- -------------------------------------------------------------
-- Escolas
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS escolas (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nome         VARCHAR(150) NOT NULL,
  provincia_id INT UNSIGNED DEFAULT NULL,
  created_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_escola_provincia (provincia_id),
  CONSTRAINT fk_escl_provincia FOREIGN KEY (provincia_id)
    REFERENCES provincias (id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- -------------------------------------------------------------
-- Utilizadores (admin, distrito, escola, professor, aluno, pai)
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  username   VARCHAR(80)  NOT NULL,
  email      VARCHAR(120) NOT NULL,
  genero     VARCHAR(20)  DEFAULT NULL,
  password   VARCHAR(255) NOT NULL,
  role       ENUM('admin','distrito','escola','professor','aluno','pai') NOT NULL DEFAULT 'aluno',
  phone      VARCHAR(30)  DEFAULT NULL,
  avatar     VARCHAR(255) DEFAULT NULL,
  escola_id  INT UNSIGNED DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email),
  KEY idx_users_escola (escola_id),
  CONSTRAINT fk_users_escola FOREIGN KEY (escola_id)
    REFERENCES escolas (id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- -------------------------------------------------------------
-- Alunos (matrícula simples: nome + classe + turma)
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS alunos (
  id        INT UNSIGNED NOT NULL AUTO_INCREMENT,
  escola_id INT UNSIGNED NOT NULL,
  nome      VARCHAR(150) NOT NULL,
  classe    TINYINT UNSIGNED NOT NULL,
  turma     VARCHAR(5) DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_alunos_escola (escola_id),
  CONSTRAINT fk_alunos_escola FOREIGN KEY (escola_id)
    REFERENCES escolas (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- -------------------------------------------------------------
-- Professores (nivel + intervalo de classes)
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS professores (
  id            INT UNSIGNED NOT NULL AUTO_INCREMENT,
  escola_id     INT UNSIGNED DEFAULT NULL,
  user_id       INT UNSIGNED DEFAULT NULL,
  nome          VARCHAR(150) DEFAULT NULL,
  email         VARCHAR(120) DEFAULT NULL,
  nivel         VARCHAR(50)  DEFAULT NULL,
  classe_inicio TINYINT UNSIGNED DEFAULT NULL,
  classe_fim    TINYINT UNSIGNED DEFAULT NULL,
  formacao      VARCHAR(150) DEFAULT NULL,
  classe        TINYINT UNSIGNED DEFAULT NULL,
  ano_letivo    VARCHAR(15)  DEFAULT NULL,
  PRIMARY KEY (id),
  KEY idx_prof_escola (escola_id),
  KEY idx_prof_user (user_id),
  CONSTRAINT fk_prof_escola FOREIGN KEY (escola_id)
    REFERENCES escolas (id) ON DELETE CASCADE,
  CONSTRAINT fk_prof_user FOREIGN KEY (user_id)
    REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- -------------------------------------------------------------
-- Turma (associação aluno <-> classe/nivel/ano letivo)
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS turma (
  id         INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id    INT UNSIGNED NOT NULL,
  classe     TINYINT UNSIGNED DEFAULT NULL,
  nivel      VARCHAR(50) DEFAULT NULL,
  ano_letivo VARCHAR(15) DEFAULT NULL,
  PRIMARY KEY (id),
  KEY idx_turma_user (user_id),
  CONSTRAINT fk_turma_user FOREIGN KEY (user_id)
    REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- -------------------------------------------------------------
-- Eventos
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS eventos (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  titulo      VARCHAR(200) NOT NULL,
  descricao   TEXT,
  data_evento DATE DEFAULT NULL,
  escola_id   INT UNSIGNED DEFAULT NULL,
  PRIMARY KEY (id),
  KEY idx_eventos_escola (escola_id),
  CONSTRAINT fk_eventos_escola FOREIGN KEY (escola_id)
    REFERENCES escolas (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- -------------------------------------------------------------
-- Seed: utilizador admin padrão
--   email: admin@escola.com  |  password: admin123
-- -------------------------------------------------------------
INSERT INTO users (username, email, genero, password, role, phone)
VALUES ('Administrador', 'admin@escola.com', 'M', '$2b$10$YEVddSPVicv.Fd9QmMkNIumUrYB7FyeM10RotR7FOVsxHHfGP7Ljm', 'admin', '840000000')
ON DUPLICATE KEY UPDATE username = VALUES(username);