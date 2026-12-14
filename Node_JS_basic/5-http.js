const http = require('http');
const fs = require('fs');

const PORT = 1245;
// node 5-http.js database.csv -> process.argv[2] vaut 'database.csv'
const DB_FILE = process.argv.length > 2 ? process.argv[2] : '';

/**
 * Lit le CSV et RENVOIE le rapport sous forme de texte (au lieu de l'afficher).
 * @param {string} path - Chemin vers le fichier CSV.
 * @returns {Promise<string>}
 */
function countStudents(path) {
  return new Promise((resolve, reject) => {
    if (!path) {
      reject(new Error('Cannot load the database'));
      return;
    }

    fs.readFile(path, 'utf8', (err, data) => {
      if (err) {
        reject(new Error('Cannot load the database'));
        return;
      }

      const lines = data.split('\n').filter((line) => line.trim() !== '');
      const students = lines.slice(1);
      const report = [`Number of students: ${students.length}`];

      const fields = {};
      students.forEach((line) => {
        const values = line.trim().split(',');
        const firstname = values[0];
        const field = values[values.length - 1];

        if (!fields[field]) {
          fields[field] = [];
        }
        fields[field].push(firstname);
      });

      for (const [field, names] of Object.entries(fields)) {
        report.push(`Number of students in ${field}: ${names.length}. List: ${names.join(', ')}`);
      }

      resolve(report.join('\n'));
    });
  });
}

const app = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain');

  if (req.url === '/') {
    res.statusCode = 200;
    res.end('Hello Holberton School!');
  } else if (req.url === '/students') {
    const title = 'This is the list of our students';

    countStudents(DB_FILE)
      .then((report) => {
        res.statusCode = 200;
        res.end(`${title}\n${report}`);
      })
      .catch((error) => {
        res.statusCode = 200;
        res.end(`${title}\n${error.message}`);
      });
  } else {
    res.statusCode = 404;
    res.end('Not found');
  }
});

app.listen(PORT);

module.exports = app;
