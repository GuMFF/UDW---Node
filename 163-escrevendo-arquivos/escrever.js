const fs = require('fs');
const path = require('path');

const destino = path.join(__dirname, 'saida.txt');

fs.writeFileSync(destino, 'Texto gerado pelo Node.js\n', 'utf8');
console.log('Arquivo criado:', destino);
