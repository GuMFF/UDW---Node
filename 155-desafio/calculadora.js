exports.adicionar = (a, b) => a + b;
exports.subtrair = (a, b) => a - b;
exports.multiplicar = (a, b) => a * b;
exports.dividir = (a, b) => {
  if (b === 0) throw new Error('Divisão por zero');
  return a / b;
};
