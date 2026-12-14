const express = require('express');
const fs = require('fs');

const PORT = 1245;
const DB_FILE = process.argv.length > 2 ? process.argv[2] : '';
const app = express();

/**
 * Lit le CSV et renvoie le rapport sous forme de texte.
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

app.get('/', (req, res) => {
  res.type('text/plain');
  res.send('Hello Holberton School!');
});

app.get('/students', (req, res) => {
  const title = 'This is the list of our students';
  res.type('text/plain');

  countStudents(DB_FILE)
    .then((report) => {
      res.send(`${title}\n${report}`);
    })
    .catch((error) => {
      res.send(`${title}\n${error.message}`);
    });
});

app.listen(PORT);

module.exports = app;
