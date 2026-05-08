let contador = 0;

const intervalo = setInterval(() => {
  contador += 1;
  console.log(`Tick ${contador}`);
  if (contador >= 5) {
    clearInterval(intervalo);
    console.log('Intervalo encerrado.');
  }
}, 1000);

setTimeout(() => {
  console.log('Executou setTimeout apos 2500ms.');
}, 2500);
