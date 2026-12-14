const express = require('express');

const PORT = 1245;
const app = express();

// On déclare une route : méthode GET + chemin '/'
app.get('/', (req, res) => {
  res.send('Hello Holberton School!');
});

app.listen(PORT);

module.exports = app;
