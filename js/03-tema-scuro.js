// Traccia 03 · Il tema scuro
// La consegna è nel README, alla voce "03 · Il tema scuro".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina.

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  mi servono il pulsante e il body
  2 - quando si preme il pulsante il tema della pagina diventa scuro e la scritta dentro al pulsante diventa Tema chiaro; ripremendo il pulsante tornano come prima
  3 - se la pagina è scura scrivo sul pulsante Tema chiaro, altrimenti scrivo Tema scuro
*/

// # Il tuo codice
const pulsanteTema = document.getElementById('pulsante-tema');

console.log(pulsanteTema);

const corpoPagina = document.body;

console.log(corpoPagina);

pulsanteTema.addEventListener('click', function () {
  console.log('Pulsante cliccato');
  corpoPagina.classList.toggle('tema-scuro');
  console.log(corpoPagina.classList.contains('tema-scuro'));
  if (corpoPagina.classList.contains('tema-scuro')) {
    pulsanteTema.innerText = 'Tema chiaro';
  } else {
    pulsanteTema.innerText = 'Tema scuro';
  }
});

