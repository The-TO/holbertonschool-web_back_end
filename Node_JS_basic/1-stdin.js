// 1. On pose la question dès le lancement du programme
process.stdout.write('Welcome to Holberton School, what is your name?\n');

// 2. Dès que des données arrivent sur l'entrée standard, on les lit
process.stdin.on('readable', () => {
  const chunk = process.stdin.read();

  // read() renvoie null quand il n'y a plus rien à lire
  if (chunk !== null) {
    // chunk contient déjà le "\n" tapé par l'utilisateur
    process.stdout.write(`Your name is: ${chunk}`);
  }
});

// 3. Quand l'entrée standard se ferme (fin du pipe ou Ctrl+D)
process.stdin.on('end', () => {
  process.stdout.write('This important software is now closing\n');
});
