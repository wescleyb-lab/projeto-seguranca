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
res.redirect("/cadastro_cidadao.html?sucesso=true");
        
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
res.redirect("/cadastro_agente.html?sucesso=true");
        
    });

    
});

app.post("/cadastrar-bairro", (req, res) => {
    // 1. Verifique se os nomes dentro das chaves são estes:
    const { nome_bairro, zona, populacao_estimada, observacoes } = req.body;

    // 2. Verifique se a criação da instância está assim:
    // Passamos "null" no primeiro parâmetro porque o id_bairro é gerado automático pelo banco
    const bairro = new Bairro(null, nome_bairro, zona, populacao_estimada, observacoes);

    bairro.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar bairro:", erro);
            return res.send("Erro ao cadastrar bairro.");
        }
        res.redirect("/cadastro_bairro.html?sucesso=true");
    });
});

app.post("/cadastrar-ocorrencia", (req, res) => {
    // 1. Verifique se as variáveis coletadas são EXATAMENTE essas:
    const { id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, statu } = req.body;

    // 2. Verifique se o objeto está sendo criado com "new Ocorrencia":
    const ocorrencia = new Ocorrencia(null, id_cidadao, id_agente, id_bairro, tipo_ocorrencia, descricao, data_hora, statu);

    ocorrencia.cadastrar((erro) => {
        if (erro) {
            console.log("Erro ao cadastrar ocorrência:", erro); // <-- Olhe o que aparece depois disso no terminal!
            return res.send("Erro ao cadastrar ocorrência.");
        }
        res.redirect("/cadastro_ocorrencia.html?sucesso=true");
    });
});

app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});