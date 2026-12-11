const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send(`
    <h1>Hello there deployement test 12345 </h1>
    <p>how are you</p>
  `);
});

app.get('/error', (req, res) => {
  process.exit(1);
});

app.listen(8081);
