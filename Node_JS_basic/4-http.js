const http = require('http');

const PORT = 1245;

// createServer reçoit une fonction appelée à CHAQUE requête
const app = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello Holberton School!');
});

app.listen(PORT);

module.exports = app;
