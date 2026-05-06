const util = require('./util');
const utilDeNovo = require('./util');

console.log(util.soma(2, 3));
console.log('Mesma referência?', util === utilDeNovo);
