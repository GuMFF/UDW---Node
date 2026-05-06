let valor = 0;

module.exports = {
  incrementar() {
    valor += 1;
    return valor;
  },
  get valor() {
    return valor;
  },
};
