const fs = require('fs');
const path = require('path');

const arquivo = path.join(__dirname, 'exemplo.txt');

fs.readFile(arquivo, 'utf8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(data);
});
