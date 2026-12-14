import readDatabase from '../utils';

const VALID_MAJORS = ['CS', 'SWE'];

class StudentsController {
  static getAllStudents(request, response) {
    // On lit le nom du fichier AU MOMENT de la requête (demandé par l'énoncé)
    const dbFile = process.argv.length > 2 ? process.argv[2] : '';

    readDatabase(dbFile)
      .then((fields) => {
        const lines = ['This is the list of our students'];

        // Tri alphabétique insensible à la casse
        const sortedFields = Object.keys(fields).sort(
          (a, b) => a.toLowerCase().localeCompare(b.toLowerCase()),
        );

        sortedFields.forEach((field) => {
          const names = fields[field];
          lines.push(`Number of students in ${field}: ${names.length}. List: ${names.join(', ')}`);
        });

        response.status(200).send(lines.join('\n'));
      })
      .catch(() => {
        response.status(500).send('Cannot load the database');
      });
  }

  static getAllStudentsByMajor(request, response) {
    const { major } = request.params;

    if (!VALID_MAJORS.includes(major)) {
      response.status(500).send('Major parameter must be CS or SWE');
      return;
    }

    const dbFile = process.argv.length > 2 ? process.argv[2] : '';

    readDatabase(dbFile)
      .then((fields) => {
        const names = fields[major] || [];
        response.status(200).send(`List: ${names.join(', ')}`);
      })
      .catch(() => {
        response.status(500).send('Cannot load the database');
      });
  }
}

export default StudentsController;
