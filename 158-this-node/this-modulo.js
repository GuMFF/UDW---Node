console.log('this === module.exports:', this === module.exports);

function regular() {
  'use strict';
  console.log('this em função regular (strict, chamada simples):', this);
}

regular();
