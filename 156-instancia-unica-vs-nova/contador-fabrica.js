function criarContador() {
  let valor = 0;
  return {
    incrementar() {
      valor += 1;
      return valor;
    },
    get valor() {
      return valor;
    },
  };
}

module.exports = { criarContador };
