const express = require('express');

const app = express();
app.use(express.json());

let seq = 1;
const tarefas = [];

app.get('/tarefas', (req, res) => {
  res.json(tarefas);
});

app.put('/tarefas/:id', (req, res) => {
  const id = Number(req.params.id);
  const tarefa = tarefas.find((t) => t.id === id);
  if (!tarefa) return res.status(404).json({ erro: 'Nao encontrada' });
  tarefa.titulo = req.body.titulo ?? tarefa.titulo;
  tarefa.feita = req.body.feita ?? tarefa.feita;
  return res.json(tarefa);
});

app.post('/tarefas', (req, res) => {
  const nova = { id: seq++, titulo: req.body.titulo || 'sem titulo', feita: false };
  tarefas.push(nova);
  res.status(201).json(nova);
});

app.listen(3003, () => {
  console.log('API rodando em http://localhost:3003');
});
