// servidor.js
import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser"
import cors from 'cors'
import { createUsuario, getUsuarios } from './apis/UserController.js'
dotenv.config(); // carrega as variáveis do arquivo .env
const host = "127.7.6.4"// ip do servidor
const PORTA = process.env.PORT || 3000; // acessa variável do .env
const servidor = express();// servidor express
// Middleware para garantir que o servidor aceite as requisilões
servidor.use(cors({
    origin: "http://localhost:5173",// dominio configurado para receber dados
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}))
servidor.use(express.json()); // permite receber JSON no corpo das requisições
// Rota: Usuário
servidor.route("/user")
    .get((req, res) => {
        let usuarios = null
        getUsuarios()
            .then(resposta => {
                res.json({ mensagem: "Listar os usuários", user: resposta });
                
            })
            .catch(err => console.error(err))

        


    })
    .post((req, res) => {
        //res.json(createUsuario(req,res));
        const retorno = createUsuario(req)
        res.json({ mensagem: "Empresa criada", dados: "Dados Enviados:" + req.body, "dados Retornados": retorno });
    })
    .put((req, res) => {
        res.json({ mensagem: "Usuário atualizado", dados: req.body });
    })
    .delete((req, res) => {
        res.json({ mensagem: "Usuário deletado" });
    });

//Rota: Empresa
servidor.route("/enterprise")
    .get((req, res) => {
        res.json({ mensagem: "Listar todas as empresas" });
    })
    .post((req, res) => {
        res.json({ mensagem: "Empresa criada", dados: req.body });
    })
    .put((req, res) => {
        res.json({ mensagem: "Empresa atualizada", dados: req.body });
    })
    .delete((req, res) => {
        res.json({ mensagem: "Empresa deletada" });
    });

//Rota: Histórico
servidor.route("/history")
    .get((req, res) => {
        res.json({ mensagem: "Listar histórico de ações" });
    })
    .post((req, res) => {
        res.json({ mensagem: "Novo histórico registrado", dados: req.body });
    });

// Sinais
servidor.route("/signals")
    .get((req, res) => {
        res.json({ mensagem: "Listar sinais" });
    })
    .post((req, res) => {
        res.json({ mensagem: "Sinal criado", dados: req.body });
    })
    .put((req, res) => {
        res.json({ mensagem: "Sinal atualizado", dados: req.body });
    })
    .delete((req, res) => {
        res.json({ mensagem: "Sinal deletado" });
    });


servidor.listen(PORTA, host, (erro) => {
    if (erro) console.log(erro);

    console.log(`Servidor LIGA rodando http://${host}:${PORTA}`);
});



