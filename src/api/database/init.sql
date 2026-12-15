-- Script d'inicialitzacio de la base de dades `kanban_idi`
-- Adaptat a partir de src/database/schema.sql (sense CREATE SCHEMA / USE).

SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS `Usuari` (
  `user_id` INT NOT NULL AUTO_INCREMENT,
  `nom` VARCHAR(45) NOT NULL,
  `password` VARCHAR(100) NOT NULL,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `uq_usuari_nom` (`nom`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

CREATE TABLE IF NOT EXISTS `Projecte` (
  `projectId` INT NOT NULL AUTO_INCREMENT,
  `idUser` INT NULL,
  `nomProj` VARCHAR(45) NULL,
  `dataCreacio` DATE NOT NULL,
  `dataFinal` DATE NULL,
  `descripcio` VARCHAR(100) NULL,
  PRIMARY KEY (`projectId`),
  INDEX `user_id_idx` (`idUser`),
  CONSTRAINT `fk_projecte_usuari`
    FOREIGN KEY (`idUser`)
    REFERENCES `Usuari` (`user_id`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

CREATE TABLE IF NOT EXISTS `Columna` (
  `columnId` INT NOT NULL AUTO_INCREMENT,
  `idProject` INT NOT NULL,
  `nomColumn` VARCHAR(45) NULL,
  PRIMARY KEY (`columnId`),
  INDEX `projectId_idx` (`idProject`),
  CONSTRAINT `fk_columna_projecte`
    FOREIGN KEY (`idProject`)
    REFERENCES `Projecte` (`projectId`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

CREATE TABLE IF NOT EXISTS `ProjecteMembre` (
  `userId` INT NOT NULL,
  `projectId` INT NOT NULL,
  PRIMARY KEY (`userId`, `projectId`),
  INDEX `project_id_idx` (`projectId`),
  CONSTRAINT `fk_projecte_membre_usuari`
    FOREIGN KEY (`userId`)
    REFERENCES `Usuari` (`user_id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_projecte_membre_projecte`
    FOREIGN KEY (`projectId`)
    REFERENCES `Projecte` (`projectId`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

CREATE TABLE IF NOT EXISTS `Tasca` (
  `tascaId` INT NOT NULL AUTO_INCREMENT,
  `idColumn` INT NOT NULL,
  `nomTasca` VARCHAR(45) NULL,
  `descripcio` VARCHAR(100) NULL,
  `dataCreacio` DATE NOT NULL,
  `dataPrevistaFinalitzacio` DATE NULL,
  `dataRealFinalitzacio` DATE NULL,
  `dataMod` DATE NULL,
  `idUser` INT NULL,
  `prioritat` ENUM('baixa', 'mitjana', 'alta') NOT NULL DEFAULT 'mitjana',
  PRIMARY KEY (`tascaId`),
  INDEX `id_columna_idx` (`idColumn`),
  INDEX `id_user_idx` (`idUser`),
  CONSTRAINT `fk_tasca_columna`
    FOREIGN KEY (`idColumn`)
    REFERENCES `Columna` (`columnId`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_tasca_usuari`
    FOREIGN KEY (`idUser`)
    REFERENCES `Usuari` (`user_id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

SET FOREIGN_KEY_CHECKS = 1;
