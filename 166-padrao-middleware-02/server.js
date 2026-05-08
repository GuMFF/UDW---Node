const express = require('express');

const app = express();

const passo1 = (req, res, next) => {
  req.etapas = ['passo1'];
  next();
};

const passo2 = (req, res, next) => {
  req.etapas.push('passo2');
  next();
};

const passo3 = (req, res) => {
  req.etapas.push('passo3');
  res.json({ etapas: req.etapas });
};

app.get('/pipeline', passo1, passo2, passo3);

app.listen(3001, () => {
  console.log('Servidor rodando em http://localhost:3001');
});
