const express = require('express');

const router = express.Router();


function validateNumbers(req, res, next) {
    const { numA, numB } = req.query;
    if (isNaN(Number(numA)) || (numB !== undefined && isNaN(Number(numB)))) {
        return res.status(400).json({ erro: "Parâmetros inválidos. Por favor, use apenas números." });
    }
    next();
}


router.get('/somar', validateNumbers, (req, res) => {
    const numA = Number(req.query.numA);
    const numB = Number(req.query.numB);
    const resultado = numA + numB;
    res.json({ operacao: "soma", a: numA, b: numB, resultado });
});


router.get('/subtrair', validateNumbers, (req, res) => {
    const numA = Number(req.query.numA);
    const numB = Number(req.query.numB);
    const resultado = numA - numB;
    res.json({ operacao: "subtracao", a: numA, b: numB, resultado });
});


router.get('/multiplicar', validateNumbers, (req, res) => {
    const numA = Number(req.query.numA);
    const numB = Number(req.query.numB);
    const resultado = numA * numB;
    res.json({ operacao: "multiplicacao", a: numA, b: numB, resultado });
});


router.get('/dividir', validateNumbers, (req, res) => {
    const numA = Number(req.query.numA);
    const numB = Number(req.query.numB);
    if (numB === 0) {
        return res.status(400).json({ erro: "Não é possível dividir por zero." });
    }
    const resultado = numA / numB;
    res.json({ operacao: "divisao", a: numA, b: numB, resultado });
});


router.get('/aoQuadrado', validateNumbers, (req, res) => {
    const numA = Number(req.query.numA);
    const resultado = numA * numA;
    res.json({ operacao: "aoQuadrado", a: numA, resultado });
});


router.get('/raizQuadrada', validateNumbers, (req, res) => {
    const numA = Number(req.query.numA);
    if (numA < 0) {
        return res.status(400).json({ erro: "Não é possível calcular a raiz quadrada de um número negativo." });
    }
    const resultado = Math.sqrt(numA);
    res.json({ operacao: "raizQuadrada", a: numA, resultado });
});


module.exports = router;

