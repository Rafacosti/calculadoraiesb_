const express = require('express');
const app = express();
const cors = require('cors');


app.use(cors());


app.use((req, res, next) => {
    console.log("###### Requisição Chegou ######");
    console.log("Tempo: ", new Date().toLocaleString());
    console.log("Método: ", req.method);
    console.log("Rota: ", req.url);
    next();
});


app.get("/hello", (req, res) => {
    res.send("Hello, a API da calculadora está funcionando!");
});


const calculadoraRouter = require('./routes/calculadora');


app.use('/calculadora', calculadoraRouter);


app.listen(3000, () => {
    console.log("API rodando em http://localhost:3000");
});

