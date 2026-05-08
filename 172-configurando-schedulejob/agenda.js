const schedule = require('node-schedule');

schedule.scheduleJob('*/10 * * * * *', () => {
  const agora = new Date().toLocaleTimeString();
  console.log(`Execucao agendada: ${agora}`);
});

console.log('Job configurado para rodar a cada 10 segundos.');
