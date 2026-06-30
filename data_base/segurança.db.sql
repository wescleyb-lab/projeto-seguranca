CREATE DATABASE seguranca_pública
;

USE seguranca_pública;

CREATE TABLE cidadao (
    id_cidadao INT AUTO_INCREMENT PRIMARY KEY ,
    nome_cidadao VARCHAR(50) NOT NULL,
    cpf VARCHAR(14) NOT NULL,
    email VARCHAR(50),
    telefone VARCHAR(15),
    rua VARCHAR(15),
    bairro VARCHAR(15),
    cidade VARCHAR(15),
    data_nascimento DATE

);

CREATE TABLE agente (
    id_agente INT AUTO_INCREMENT PRIMARY KEY,
    nome_agente VARCHAR (30) NOT NULL,
    cpf VARCHAR(14) NOT NULL,
    email VARCHAR(30),
    telefone VARCHAR(15),
    matricula VARCHAR(15) NOT NULL,
    cargo VARCHAR(30),
    turno VARCHAR(15)

);

CREATE TABLE bairro (
    id_bairro INT AUTO_INCREMENT PRIMARY KEY,
    nome_bairro VARCHAR(30) NOT NULL,
    zona VARCHAR(100) NOT NULL,
    populacao_estimada INT,
    observacoes TEXT

);

CREATE TABLE ocorrencia (
   id_ocorrencia INT AUTO_INCREMENT PRIMARY KEY,
   id_cidadao INT,
    id_agente INT,
   id_bairro INT,
    tipo_ocorrencia VARCHAR(30),
    descricao TEXT,
    data_hora DATETIME,
    statu VARCHAR(30),
    
     FOREIGN KEY (id_cidadao) REFERENCES cidadao(id_cidadao),
     FOREIGN KEY (id_agente) REFERENCES agente(id_agente),
     FOREIGN KEY (id_bairro) REFERENCES bairro(id_bairro)
    
    );