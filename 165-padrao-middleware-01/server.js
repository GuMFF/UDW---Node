const express = require('express');

const app = express();

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get('/clientes', (req, res) => {
  res.json({ ok: true, aula: 165 });
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
