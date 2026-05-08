const express = require('express');

const app = express();
app.use(express.json());

let seq = 1;
const tarefas = [];

app.get('/tarefas', (req, res) => {
  res.json(tarefas);
});

app.post('/tarefas', (req, res) => {
  const titulo = (req.body.titulo || '').trim();
  if (!titulo) return res.status(400).json({ erro: 'Titulo obrigatorio' });
  const tarefa = { id: seq++, titulo, feita: false };
  tarefas.push(tarefa);
  return res.status(201).json(tarefa);
});

app.delete('/tarefas/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = tarefas.findIndex((t) => t.id === id);
  if (idx < 0) return res.status(404).json({ erro: 'Nao encontrada' });
  const removida = tarefas.splice(idx, 1)[0];
  return res.json(removida);
});

app.listen(3005, () => {
  console.log('API rodando em http://localhost:3005');
});
