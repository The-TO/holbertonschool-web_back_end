const fs = require('fs');

/**
 * Lit le CSV de façon asynchrone et affiche les étudiants par filière.
 * @param {string} path - Chemin vers le fichier CSV.
 * @returns {Promise<void>}
 */
function countStudents(path) {
  return new Promise((resolve, reject) => {
    // fs.readFile ne bloque pas : il appelle la callback quand c'est fini
    fs.readFile(path, 'utf8', (err, data) => {
      if (err) {
        // Dans une Promise, "lancer une erreur" = rejeter la Promise
        reject(new Error('Cannot load the database'));
        return;
      }

      const lines = data.split('\n').filter((line) => line.trim() !== '');
      const students = lines.slice(1);
      console.log(`Number of students: ${students.length}`);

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
        console.log(`Number of students in ${field}: ${names.length}. List: ${names.join(', ')}`);
      }

      // Tout s'est bien passé : on tient la promesse
      resolve();
    });
  });
}

module.exports = countStudents;
