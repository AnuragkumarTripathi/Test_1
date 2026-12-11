const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send(`
    <h1>First deployment throw CICD </h1>
    <p>update coode 1</p>
  `);
});

app.get('/error', (req, res) => {
  process.exit(1);
});

app.listen(8081);
