const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('Gateway funcionando');
});

app.listen(8080, () => {
  console.log('Gateway rodando na porta 8080');
});
