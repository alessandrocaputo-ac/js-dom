// Traccia 02 · I libri in saldo
// La consegna è nel README, alla voce "02 · I libri in saldo".

// # I dati: sono già pronti, non cambiarli.
// I dati sono già nella pagina: sono i libri della lista.

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  i libri con la classe in-saldo e il paragrafo con id conteggio-saldi
  2 - ai libri in saldo do la classe evidenziato, che li colora anche di giallo
  3 - riporto nel paragrafo quanti libri sono in saldo
*/

// # Il tuo codice
const libriInSaldo = document.querySelectorAll('.in-saldo');
console.log(libriInSaldo);

const conteggioSaldi = document.getElementById('conteggio-saldi');
console.log(conteggioSaldi);

libriInSaldo.forEach((libro) => {
  console.log(libro);
  libro.classList.add(`evidenziato`);
});

console.log(libriInSaldo.length);

conteggioSaldi.innerText = `Libri in saldo: ${libriInSaldo.length}`;