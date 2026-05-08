const express = require('express');

const app = express();
app.use(express.json());

const tarefas = [];

app.get('/tarefas', (req, res) => {
  res.json(tarefas);
});

app.post('/tarefas', (req, res) => {
  const nova = { id: Date.now(), titulo: req.body.titulo || 'sem titulo' };
  tarefas.push(nova);
  res.status(201).json(nova);
});

app.listen(3002, () => {
  console.log('API rodando em http://localhost:3002');
});
