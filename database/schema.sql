-- Schema Petrolul Squad Manager, Etapele 10-11
-- Rulează automat la prima pornire a containerului de MariaDB
-- (montat în /docker-entrypoint-initdb.d prin docker-compose.yml)
-- Adaptare față de ghid: tasks -> jucatori, categorii -> loturi,
-- prioritate -> post (ENUM), gata -> rezerva (BOOLEAN).

-- Fără această linie, diacriticele se pot salva greșit
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS petrolul
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE petrolul;

DROP TABLE IF EXISTS jucatori;
DROP TABLE IF EXISTS loturi;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- A doua tabelă: lotul din care face parte jucătorul
CREATE TABLE loturi (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

-- Tabela entității. Valorile din ENUM sunt identice cu cele din
-- backend/src/validation.js și frontend/src/constants.js
CREATE TABLE jucatori (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  lot_id INT UNSIGNED NULL,
  nume VARCHAR(60) NOT NULL,
  rezerva BOOLEAN NOT NULL DEFAULT FALSE,
  post ENUM('portar', 'fundas', 'mijlocas', 'atacant') NOT NULL DEFAULT 'mijlocas',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_jucatori_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_jucatori_lot
    FOREIGN KEY (lot_id) REFERENCES loturi (id) ON DELETE SET NULL,
  INDEX idx_jucatori_user (user_id)
);

-- Date inițiale
INSERT INTO loturi (nume) VALUES ('Prima echipă'), ('Echipa a doua'), ('U21');

-- Antrenori demo, parola pentru amândoi: parola123 (hash bcrypt, cost 10)
INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@petrolul.local',
    '$2b$10$0RmkmBiiWuP20JDtEwEB8O2o399cJAt6k9N06CRqpTyqDdO6f.Sda'),
  (2, 'Bogdan Demo', 'bogdan@petrolul.local',
    '$2b$10$0RmkmBiiWuP20JDtEwEB8O2o399cJAt6k9N06CRqpTyqDdO6f.Sda');

-- Jucători diferiți pentru fiecare antrenor, ca separarea datelor să se vadă:
-- Ana are prima echipă, Bogdan are echipa a doua și U21
INSERT INTO jucatori (user_id, lot_id, nume, rezerva, post) VALUES
  (1, 1, 'Lukas Zima', FALSE, 'portar'),
  (1, 1, 'N''Lundulu Dan', FALSE, 'fundas'),
  (1, 1, 'Paul Papp', FALSE, 'fundas'),
  (1, 1, 'Sergiu Hanca', FALSE, 'mijlocas'),
  (1, 1, 'Martins Rodrigo', FALSE, 'atacant'),
  (1, NULL, 'Gheorghe Grozav', FALSE, 'atacant'),
  (2, 2, 'Lucho Vega', TRUE, 'atacant'),
  (2, 3, 'Tutu Mark', TRUE, 'mijlocas');
