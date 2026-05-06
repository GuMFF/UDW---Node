const objeto = {
  nome: 'exemplo',
  regular: function () {
    console.log('regular:', this.nome);
  },
  arrow: () => {
    console.log('arrow:', this.nome);
  },
};

objeto.regular();
objeto.arrow();
