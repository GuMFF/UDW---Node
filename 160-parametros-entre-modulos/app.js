const criarServico = require('./configuravel');

const servico = criarServico({ prefixo: '[minha-api]' });
servico.log('conectado');
