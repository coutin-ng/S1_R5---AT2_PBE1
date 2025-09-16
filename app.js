const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post("/soma", (req, res) => {
    try {
        const { numeros } = req.body;

        if (numeros == "") {
            return res.status(400).json({message: "Campos obrigatórios não preenchidos!"});
        }

        const numerosValidos = numeros.filter(
            (num) => typeof num === "number" && isNaN(numeros)
        );

        const soma = numerosValidos.reduce((valorAcumulado, numeroAtual) => {
            return valorAcumulado + numeroAtual
        });

        res.status(201).json({ soma });

    } catch (error) {
        console.error("Erro:", error);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
})