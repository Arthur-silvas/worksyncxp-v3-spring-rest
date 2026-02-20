-- MySQL Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

CREATE SCHEMA IF NOT EXISTS `worksyncxp-db` DEFAULT CHARACTER SET utf8 ;
USE `worksyncxp-db` ;

CREATE TABLE IF NOT EXISTS `worksyncxp-db`.`cargos` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `cargo` VARCHAR(20) NOT NULL,
  `funcao` VARCHAR(150) NOT NULL,
  `nivel_acesso` VARCHAR(100) NOT NULL COMMENT 'Vária de acordo com a função de cada funcionário.',
  PRIMARY KEY (`id`))
ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS `worksyncxp-db`.`funcionarios` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `nome` VARCHAR(60) NOT NULL,
  `data_nasc` DATE NOT NULL,
  `rg` VARCHAR(10) NOT NULL,
  `cpf` VARCHAR(14) NOT NULL,
  `telefone` VARCHAR(15) NOT NULL,
  `endereco` VARCHAR(250) NOT NULL,
  `email` VARCHAR(120) NOT NULL,
  `registro_exame` TEXT NOT NULL,
  `cargo_id` INT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_permissoes_funcionario_idx` (`cargo_id` ASC) VISIBLE,
  CONSTRAINT `fk_cargo_funcionarios`
    FOREIGN KEY (`cargo_id`)
    REFERENCES `worksyncxp-db`.`cargos` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE)
ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS `worksyncxp-db`.`registro_horas` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `funcionario_id` INT NOT NULL,
  `data_registro` DATE NOT NULL,
  `hora_entrada` TIME NOT NULL,
  `hora_saida` TIME NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_funcionarios_registroH_idx` (`funcionario_id` ASC) VISIBLE,
  CONSTRAINT `fk_funcionario_registroHoras`
    FOREIGN KEY (`funcionario_id`)
    REFERENCES `worksyncxp-db`.`funcionarios` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE)
ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS `worksyncxp-db`.`ferias_licencas` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `funcionario_id` INT NOT NULL,
  `tipo_Ferias_licenca` VARCHAR(8) NOT NULL COMMENT 'servirá para identificar qual tipo de afastamento do funcionários, seja ele para tirar férias, ou para quando esta de licença.',
  `data_inicio` DATE NOT NULL,
  `data_fim` DATE NOT NULL,
  `aprovacao` TINYINT NOT NULL COMMENT 'servirá para identificar se as férias estão aprovadas ou não com TRUE e FALSE.\n',
  PRIMARY KEY (`id`),
  INDEX `fk_funcionarios_feriasLiecenca_idx` (`funcionario_id` ASC) VISIBLE,
  CONSTRAINT `fk_funcionario_feriasLiecencas`
    FOREIGN KEY (`funcionario_id`)
    REFERENCES `worksyncxp-db`.`funcionarios` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE)
ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS `worksyncxp-db`.`relatorios` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `funcionario_id` INT NOT NULL,
  `data_geracao` DATETIME NOT NULL,
  `descricao` TEXT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_funcionarios_relatorio_idx` (`funcionario_id` ASC) VISIBLE,
  CONSTRAINT `fk_funcionario_relatorios`
    FOREIGN KEY (`funcionario_id`)
    REFERENCES `worksyncxp-db`.`funcionarios` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE)
ENGINE = InnoDB;

CREATE TABLE IF NOT EXISTS `worksyncxp-db`.`logs` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `funcionario_id` INT NOT NULL,
  `acao_funcionario` TEXT NOT NULL,
  `data_hora` DATETIME NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_funcionarios_logs_idx` (`funcionario_id` ASC) VISIBLE,
  CONSTRAINT `fk_funcionario_logs`
    FOREIGN KEY (`funcionario_id`)
    REFERENCES `worksyncxp-db`.`funcionarios` (`id`)
    ON DELETE CASCADE
    ON UPDATE CASCADE)
ENGINE = InnoDB;


SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;

-- Cargos	

INSERT cargos (cargo, funcao, nivel_acesso) VALUES
	('Desenvolverdor', 'Trabalha no desenvolvimento e manutenção de sistemas, aplicativos ou soluções tecnológicas da empresa.', 'Permissão para modificar componentes técnicos, como banco de dados e sistemas.'),
	('Gerente','Supervisiona equipes e departamentos, tomando decisões estratégicas para alcançar os objetivos da empresa.','Acesso total às informações de equipe, relatórios e sistemas gerenciais.'),
    ('Gestor(a)','Atua na coordenação de áreas específicas, como projetos, operações ou setores, garantindo a execução eficiente das atividades.','Acesso a dados de projetos, relatórios de desempenho e ferramentas de monitoramento.'),
    ('Secretário(a)', 'Fornecem suporte administrativo e operacional aos departamentos, especialmente em questões relacionadas a recursos humanos.','Acesso ao banco de dados de funcionários, incluindo informações pessoais e profissionais.'),
    ('Funcionário', 'Realizam as tarefas operacionais ou técnicas dentro de suas áreas de atuação, contribuindo diretamente para os objetivos da empresa.','Acesso apenas aos próprios dados no sistema, como informações de cadastro e banco de horas.'),
    ('Provisório', 'Cargo provisório até definição do gerente', 'basico');

INSERT funcionarios (nome, data_nasc, rg, cpf, telefone, endereco, email, registro_exame, cargo_id) VALUES
	('Danilo de Jesus Almeida', '1992-04-26','345345345', '83919283741', '12345-1234', 'Rua dos expedicionários 930', 'DaniloAlmeida@email.com','Exame admissional realizado em janeiro de 2023 no Laboratório São Lucas.', 2),
    ('Gabriel Fonseca de Lima', '1989-11-17','782563907', '56413789565', '87662-1237', 'Av. Fernando Lopes, 478', 'GabrieLFonseca@email.com','xame periódico realizado em novembro de 2022 no Centro Médico Saúde Total.', 3),
    ('Felipe Anderson da Silva', '1993-07-10', '856745989', '79354816204', '94321-0986', 'Rua do Sol, 616', 'FelipeSilva@email.com','Exame admissional realizado em julho de 2023 na Clínica Diagnósticos Modernos.',5),
    ('Henrique Mendes Paiva', '1990-10-02','234234235','75648932016','90876-5431','Av. dos Pássaros, 919', 'HenriqueMendes@email.com','Exame periódico realizado em dezembro de 2022 no Hospital Central.', 5),
    ('Mariana Pereira', '1991-09-05', '901901902', '47023618594', '99876-5211', 'Rua da Fraternidade, 818', 'MarianaPereira@email.com','Exame admissional realizado em março de 2023 no Laboratório Vida Boa.', 2);


-- Férias ou licença

INSERT ferias_licencas (funcionario_id, tipo_Ferias_licenca, data_inicio, data_fim, aprovacao) VALUES
	(1, 'Férias', '2025-01-01', '2025-01-30', TRUE),
	(2, 'Licença', '2024-10-01', '2024-10-10', TRUE),
	(3, 'Férias', '2025-02-15', '2024-03-15', TRUE),
	(4, 'Férias', '2024-11-01', '2024-12-01', FAlSE),
    (5, 'Licença', '2024-12-15', '2024-12-20', TRUE);

-- Logs

INSERT logs (funcionario_id, acao_funcionario, data_hora) VALUES 
    (3, 'requisção de férias', '2024-10-23 15:30'),
    (1, 'requisção de férias dado o vencimento de uma', '2024-09-11 16:22'),
    (5, 'Pedido de liçenca dado um acidente de trabalho', '2024-12-11 12:46'),
    (4, 'requisção de férias', '2024-05-18 13:19'),
    (2, 'Pedido de linceça devivo a uma cirurgia', '2024-08-04 16:56');

-- Relatórios	

INSERT relatorios (funcionario_id, data_geracao, descricao) VALUES
	(4,'2024-06-01 14:34:10', 'Requisão de cargo de desenvolverdor posto vaga aberta'),
    (4,'2024-07-06 16:21:46', 'Requição de cargo de desenvolverdor aceita'),
    (5,'2024-12-15 06:48:12', 'Afastamento devido ao um acidente de trabalho durante o percuso para a empresa'),
    (1,'2024-09-11 16:22:23', 'Férias atrasada, férias deverá ser concedida' ),
	(3,'2024-10-23 15:30:31', 'Pedido de antecipação de ferias');

-- Registro Hora


INSERT registro_horas (funcionario_id, data_registro, hora_entrada, hora_saida) VALUES
	(1, '2024-12-06', '08:02', '18:05'),
	(2, '2024-12-06', '09:44', '19:14'),
	(3, '2024-12-06', '07:45', '17:48'),
	(4, '2024-12-06', '08:00', '18:00'),
    (5, '2024-12-06', '10:30', '14:29');	