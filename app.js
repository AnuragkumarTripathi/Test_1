const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send(`
    <h1>Hello 45678987654345678765434 </h1>
    <p>there Jenkins00765673876543456789</p>
  `);
});

app.get('/error', (req, res) => {
  process.exit(1);
});

app.listen(8081);
