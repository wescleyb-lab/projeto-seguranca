const express = require("express");
const path = require("path");

const { Cidadao, Agente, Bairro, Ocorrencia } = require("./models/classes");

const app = express();
const porta = 3000;//PORTA DO SERVIDOR NODE.JS

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.post("/cadastrar-cidadao", (req, res) => {
    const { nome_cidadao, cpf, email,  telefone, rua, bairro, cidade, data_nascimento } = req.body;

    const cidadao = new Cidadao(nome_cidadao, cpf, email,  telefone, rua, bairro, cidade, data_nascimento);

    cidadao.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar cidadao:", erro);
            return res.send("Erro ao cadastrar cidadao.");
        }
res.redirect("/cadastro-cidadao.html?sucesso=true");
        
    });



});

app.post("/cadastrar-agente", (req, res) => {
    const { nome_agente, cpf, email, telefone, matricula, cargo, turno } = req.body;

    const agente = new Agente (nome_agente, cpf, email, telefone, matricula, cargo, turno);

    agente.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar agente:", erro);
            return res.send("Erro ao cadastrar agente.");
        }
res.redirect("/cadastro-agente.html?sucesso=true");
        
    });

    
});

app.post("/cadastrar-aluno", (req, res) => {
    const { nome, data_nascimento, email, numero_turma } = req.body;

    const professor =new Aluno (nome, data_nascimento, email, numero_turma);

    professor.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar aluno:", erro);
            return res.send("Erro ao cadastrar aluno.");
        }
res.redirect("/cadastro-aluno.html?sucesso=true");
        
    });



});

app.post("/cadastrar-pagamento", (req, res) => {
    const { matricula_professor, horas_trabalhadas, valor_hora, data_pagamento, salario } = req.body;

    const turma = new Pagamento (matricula_professor, horas_trabalhadas, valor_hora, data_pagamento, salario);

    turma.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar pagamento:", erro);
            return res.send("Erro ao cadastrar pagamento.");
        }
res.redirect("/cadastro-pagamento.html?sucesso=true");
        
    });

    
});

app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});