const express = require('express');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/dados', (req, res) => {
  res.json({ recebido: req.body });
});

app.listen(3004, () => {
  console.log('API rodando em http://localhost:3004');
});
