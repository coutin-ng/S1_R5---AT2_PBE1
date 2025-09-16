const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.use(express.json());

app.post("/usuarios/novo", (req, res) => {
    try {
        const { usuarios: { nome, email, senha } } = req.body;

        if (nome.length < 3 || !nome) {
            return res.status(400).json({ message: `Erro: Nome inválido` });
        }
        if (!email.includes("@") || !email) {
            return res.status(400).json({ message: `Erro: Email inválido` });
        }
        if (senha.length < 4 || !senha) {
            return res.status(400).json({ message: `Erro: Senha inválida` });
        }
        let usuarios = [];
        const arquivoJson = "./usuarios.json";
        const novoUsuario = { nome, email, senha };

        if (fs.existsSync(arquivoJson)) {
            usuarios = JSON.parse(fs.readFileSync(arquivoJson, "utf-8"));
            usuarios.push(novoUsuario);
            fs.writeFileSync(arquivoJson, JSON.stringify(usuarios, null, 2), "utf-8");
        } else {
            usuarios.push(novoUsuario);
            fs.writeFileSync(arquivoJson, JSON.stringify(usuarios, null, 2), "utf-8");
        }

        res.status(201).json({ message: `Registro realizado com sucesso!`, usuario: novoUsuario });

    } catch (error) {
        console.error("Erro:", error);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
})