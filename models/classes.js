const mysql = require("mysql2");

const conexao = mysql.createConnection({
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password: "alunolab",
    database: "seguranca_publica"
});

class Cidadao {
    constructor(nome_cidadao, cpf, email, telefone, rua, bairro, cidade, data_nascimento) {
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
            INSERT INTO cidadao (nome_cidadao, cpf, email, telefone, rua, bairro, cidade, data_nascimento)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        // CORREÇÃO AQUI: Removidos os "= telefone" e "= rua" de dentro do array
        conexao.query(
            sql, 
            [
                this.nome_cidadao, 
                this.cpf, 
                this.email, 
                this.telefone, 
                this.rua, 
                this.bairro, 
                this.cidade, 
                this.data_nascimento
            ], 
            callback
        );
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
        // CORREÇÃO 1: Alterado de 'alunos' para 'agente' para bater com seu banco de dados
        const sql = `
            INSERT INTO agente (nome_agente, cpf, email, telefone, matricula, cargo, turno)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        // CORREÇÃO 2: Adicionado o 'this.' antes de cada propriedade dentro do array
        conexao.query(
            sql, 
            [
                this.nome_agente, 
                this.cpf, 
                this.email, 
                this.telefone, 
                this.matricula, 
                this.cargo, 
                this.turno
            ], 
            callback
        );
    }
}

class Bairro {
    // O id_bairro pode continuar no construtor caso você o use em listagens futuras
    constructor(id_bairro, nome_bairro, zona, populacao_estimada, observacoes) {
        this.id_bairro = id_bairro;
        this.nome_bairro = nome_bairro;
        this.zona = zona;
        this.populacao_estimada = populacao_estimada;
        this.observacoes = observacoes;
    }

    cadastrar(callback) {
        // CORREÇÃO 1: Alterado para 'bairro' e removido o 'id_bairro' (que é AUTO_INCREMENT)
        const sql = `
            INSERT INTO bairro (nome_bairro, zona, populacao_estimada, observacoes)
            VALUES (?, ?, ?, ?)
        `;

        // CORREÇÃO 2: Passando exatamente os 4 valores correspondentes às interrogações, incluindo observacoes
        conexao.query(
            sql, 
            [
                this.nome_bairro, 
                this.zona, 
                this.populacao_estimada, 
                this.observacoes
            ], 
            callback
        );
    }
}

class Ocorrencia {
    // O id_ocorrencia pode continuar no construtor para uso em listagens ou buscas futuras
    constructor(id_ocorrencia, id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, statu) {
        this.id_ocorrencia = id_ocorrencia;
        this.id_cidadao = id_cidadao;
        this.id_agente = id_agente;
        this.id_bairro = id_bairro;
        this.tipo_ocorrencia = tipo_ocorrencia;
        this.descricao = descricao;
        this.data_hora = data_hora;
        this.statu = statu;  //Mantido como statu aqui para casar com o req.body do seu server.js
    }

    cadastrar(callback) {
        // CORREÇÃO 1: Nome da tabela alterado para 'ocorrencia'
        // CORREÇÃO 2: Removido id_ocorrencia (AUTO_INCREMENT)
        // CORREÇÃO 3: Coluna final ajustada para 'status' (conforme o banco de dados)
        const sql = `
            INSERT INTO ocorrencia (id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, status)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        // Passando exatamente os 7 parâmetros correspondentes às interrogações
        conexao.query(
            sql, 
            [
                this.id_cidadao, 
                this.id_agente, 
                this.id_bairro, 
                this.tipo_ocorrencia, 
                this.descricao, 
                this.data_hora, 
                this.statu
            ], 
            callback
        );
    }
}
module.exports = {
    Cidadao,
    Agente,
    Bairro,
    Ocorrencia
};