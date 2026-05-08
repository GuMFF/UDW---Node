const urlBase = 'http://localhost:3000';
const rotas = ['/clientes', '/pipeline', '/tarefas'];

console.log('Use o Postman para testar sua API.');
console.log('Base URL:', urlBase);
console.log('Sugestoes de rotas:');
rotas.forEach((rota) => console.log(`${urlBase}${rota}`));
