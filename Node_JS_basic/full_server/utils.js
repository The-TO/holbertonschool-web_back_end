import fs from 'fs';

/**
 * Lit le CSV et renvoie un objet { filière: [prénoms] }.
 * @param {string} filePath - Chemin vers le fichier CSV.
 * @returns {Promise<Object<string, string[]>>}
 */
const readDatabase = (filePath) => new Promise((resolve, reject) => {
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      reject(err);
      return;
    }

    const lines = data.split('\n').filter((line) => line.trim() !== '');
    const fields = {};

    lines.slice(1).forEach((line) => {
      const values = line.trim().split(',');
      const firstname = values[0];
      const field = values[values.length - 1];

      if (!fields[field]) {
        fields[field] = [];
      }
      fields[field].push(firstname);
    });

    resolve(fields);
  });
});

export default readDatabase;
