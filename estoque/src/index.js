const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('Serviço de Estoque funcionando');
});

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.listen(3002, () => {
  console.log('Estoque rodando na porta 3002');
});
