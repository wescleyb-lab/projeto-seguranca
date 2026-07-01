CREATE DATABASE IF NOT EXISTS seguranca_publica;
USE seguranca_publica;

CREATE TABLE cidadao (
    id_cidadao INT AUTO_INCREMENT PRIMARY KEY,
    nome_cidadao VARCHAR(100) NOT NULL, -- Aumentado de 50 para 100
    cpf VARCHAR(14) NOT NULL,
    email VARCHAR(100),                 -- Aumentado de 50 para 100
    telefone VARCHAR(20),               -- Aumentado para suportar nono dígito + DDD + parênteses
    rua VARCHAR(100),                   -- Aumentado de 15 para 100 (Evita erro de texto longo)
    bairro VARCHAR(50),                 -- Aumentado de 15 para 50
    cidade VARCHAR(50),                 -- Aumentado de 15 para 50
    data_nascimento DATE
);

CREATE TABLE agente (
    id_agente INT AUTO_INCREMENT PRIMARY KEY,
    nome_agente VARCHAR(100) NOT NULL,  -- Aumentado de 30 para 100
    cpf VARCHAR(14) NOT NULL,
    email VARCHAR(100),                 -- Aumentado de 30 para 100
    telefone VARCHAR(20),
    matricula VARCHAR(30) NOT NULL,     -- Aumentado de 15 para 30
    cargo VARCHAR(50),                  -- Aumentado de 30 para 50
    turno VARCHAR(20)
);

CREATE TABLE bairro (
    id_bairro INT AUTO_INCREMENT PRIMARY KEY,
    nome_bairro VARCHAR(50) NOT NULL,   -- Aumentado de 30 para 50
    zona VARCHAR(50) NOT NULL,          -- Diminuído de 100 para 50 (Ex: "Zona Norte")
    populacao_estimada INT,
    observacoes TEXT
);

CREATE TABLE ocorrencia (
    id_ocorrencia INT AUTO_INCREMENT PRIMARY KEY,
    id_cidadao INT,
    id_agente INT,
    id_bairro INT,
    tipo_ocorrencia VARCHAR(50),        -- Aumentado de 30 para 50
    descricao TEXT,
    data_hora DATETIME,
    status VARCHAR(30),                 -- Corrigido de 'statu' para 'status'
    
    FOREIGN KEY (id_cidadao) REFERENCES cidadao(id_cidadao),
    FOREIGN KEY (id_agente) REFERENCES agente(id_agente),
    FOREIGN KEY (id_bairro) REFERENCES bairro(id_bairro)
);