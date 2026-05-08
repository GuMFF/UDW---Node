process.stdout.write('Digite seu nome: ');

process.stdin.on('data', (data) => {
  const nome = data.toString().trim();
  process.stdout.write(`Ola, ${nome}!\n`);
  process.exit(0);
});
