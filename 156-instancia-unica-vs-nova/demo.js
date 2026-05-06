const singleton = require('./contador-singleton');
const { criarContador } = require('./contador-fabrica');

const a = require('./contador-singleton');
singleton.incrementar();
a.incrementar();
console.log('Singleton compartilha estado:', singleton.valor, a.valor);

const c1 = criarContador();
const c2 = criarContador();
c1.incrementar();
c2.incrementar();
c2.incrementar();
console.log('Instâncias separadas:', c1.valor, c2.valor);
