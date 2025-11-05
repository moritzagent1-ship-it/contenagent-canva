const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('✅ ContentAgent ist online – Canva-Verbindung aktiv!');
});

module.exports = app;