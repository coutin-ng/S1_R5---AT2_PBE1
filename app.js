const express = require("express");
const app = express();
const PORT = 8081;

let media;

app.use(express.json());

app.post("/alunos", (req, res) => {
    try {
        const { nome, notas } = req.body;

        for (let i = 0; i < notas.length; i++) {

            media = (notas[i]) / notas.length;
        }
        

        if (media > 6) {
            res.status(201).json({ message: `Nome: ${nome}, Média: ${media}, Aprovado(a)` });
        }

        res.status(201).json({ message: `Nome: ${nome}, Média: ${media}, Reprovado(a)` });

    } catch (error) {
        console.error("Erro:", error);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
})