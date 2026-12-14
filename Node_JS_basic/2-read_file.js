const fs = require('fs');

/**
 * Lit le CSV de façon synchrone et affiche les étudiants par filière.
 * @param {string} path - Chemin vers le fichier CSV.
 */
function countStudents(path) {
  let data;

  // readFileSync lance une erreur si le fichier n'existe pas
  try {
    data = fs.readFileSync(path, 'utf8');
  } catch (err) {
    throw new Error('Cannot load the database');
  }

  // On découpe en lignes et on retire les lignes vides
  const lines = data.split('\n').filter((line) => line.trim() !== '');

  // La première ligne est l'en-tête (firstname,lastname,age,field)
  const students = lines.slice(1);
  console.log(`Number of students: ${students.length}`);

  // On regroupe les prénoms par filière : { CS: [...], SWE: [...] }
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

  // On affiche une ligne par filière
  for (const [field, names] of Object.entries(fields)) {
    console.log(`Number of students in ${field}: ${names.length}. List: ${names.join(', ')}`);
  }
}

module.exports = countStudents;
