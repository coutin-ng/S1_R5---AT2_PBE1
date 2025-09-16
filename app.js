const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post("/soma", (req, res) => {
    try {
        const { numeros } = req.body;

        for (let i = 0; i < numeros.length; i++) {

            if (!numeros[i] || isNaN(numeros[i])) {
                return res.status(400).json({ message: "Soma não realizada!" });
            }
        }
        const soma = numeros.reduce((valorAcumulado, numeroAtual) => {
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