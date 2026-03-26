const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.status(200).send('Hello World! Unit Test Berhasil.');
});

module.exports = app;