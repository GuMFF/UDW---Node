const fs = require('fs');
const path = require('path');

const arquivo = path.join(__dirname, 'exemplo.txt');

const conteudo = fs.readFileSync(arquivo, 'utf8');
console.log(conteudo);
