module.exports = function criarServico(opcoes = {}) {
  const prefixo = opcoes.prefixo ?? '[app]';

  return {
    log(mensagem) {
      console.log(`${prefixo} ${mensagem}`);
    },
  };
};
