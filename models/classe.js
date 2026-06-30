const mysql = require("mysql2");

const conexao = mysql.createConnection({
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password: "alunolab",
    database: "segurança_pública"
});

class Cidadao{
    constructor(nome_cidadao, cpf, email,  telefone, rua, bairro, cidade, data_nascimento) {
        this.nome_cidadao = nome_cidadao;
        this.cpf = cpf;
        this.email = email;
        this.telefone = telefone;
        this.rua = rua;
        this.bairro = bairro;
        this.cidade = cidade;
        this.data_nascimento = data_nascimento;
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO cidadao (nome_cidadao, cpf, email,  telefone, rua, bairro, cidade, data_nascimento)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [this.nome_cidadao, this.cpf, this.email, this.telefone = telefone, this.rua = rua, this.bairro, this.cidade, this.data_nascimento ], callback);
    }
}

class Agente {
    constructor(nome_agente, cpf, email, telefone, matricula, cargo, turno) {
        this.nome_agente = nome_agente;
        this.cpf = cpf;
        this.email = email;
        this.telefone = telefone;
        this.matricula = matricula;
        this.cargo = cargo;
        this.turno = turno;
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO alunos (nome_agente, cpf, email, telefone, matricula, cargo, turno)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [nome_agente, cpf, email, telefone, matricula, cargo, turno], callback);
    }
}

class Bairro {
    constructor(id_bairro, nome_bairro, zona, populacao_estimada, observacoes) {
        this.id_bairro = id_bairro;
        this.nome_bairro = nome_bairro;
        this.zona = zona;
        this.populacao_estimada = populacao_estimada;
        this.observacoes = observacoes;
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO turmas (id_bairro, nome_bairro, zona, populacao_estimada, observacoes)
            VALUES (?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [this.id_bairro, this.nome_bairro, this.zona, this.populacao_estimada], callback);
    }
}

class Ocorrencia {
    constructor(id_ocorrencia, id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, statu) {
        this.id_ocorrencia = id_ocorrencia;
        this.id_cidadao = id_cidadao;
        this.id_agente = id_agente;
        this.id_bairro = id_bairro;
        this.tipo_ocorrencia = tipo_ocorrencia;
        this.descricao = descricao;
        this.data_hora = data_hora;
        this.statu = statu;
    }

    cadastrar(callback) {
        const sql = `
            INSERT INTO pagamentos (id_ocorrencia, id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, statu)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        conexao.query(sql, [this.id_ocorrencia, this.id_cidadao, this.id_agente, this.id_bairro, this.tipo_ocorrencia, this.descricao, this.data_hora, this.statu], callback);
    }
}

module.exports = {
    Cidadao,
    Agente,
    Bairro,
    Ocorrencia
};