const express = require("express");
const app = express();
const PORT = 8081;

let media = 0;

app.use(express.json());

app.post("/alunos", (req, res) => {
    try {
        const { nome, notas } = req.body;

        if (!nome || !notas) {
            return res.status(400).json({message: "Campos obrigatórios não preenchidos!"});
        }
        for (let i = 0; i < notas.length; i++) {
            
            if (notas[i] < 0 || notas[i] > 10 || isNaN(notas[i])) {
                return res.status(400).json({message: "Notas inválidas!"});
            }
            
        }

        const soma = notas.reduce((valorAcumulado, notaAtual) => {
            return valorAcumulado + notaAtual});

        media = soma / notas.length;

        if (media > 6) {
            res.status(201).json( {nome, media, message: "Aprovado(a)!"});
        }

        res.status(201).json( {nome, media, message: "Reprovado(a)!"});

    } catch (error) {
        console.error("Erro:", error);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
})