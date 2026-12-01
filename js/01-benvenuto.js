// Traccia 01 · Il benvenuto della libreria
// La consegna è nel README, alla voce "01 · Il benvenuto della libreria".

// # I dati: sono già pronti, non cambiarli.
const nomeNegozio = 'Libreria Pagine Sparse';
const orarioApertura = '9:30';

/*
  STEPS
  1 - Preparazione: quali elementi della pagina mi servono?
  mi servono l'h1 (nome-negozio) e il p (messaggio-benvenuto)
  2 - cambio il nome del titolo in "Libreria Pagine Sparse"
  3 - scrivo all'interno del paragrafo l'orario di apertura in grassetto
*/

// # Il tuo codice

const titoloNegozio = document.getElementById('nome-negozio');
console.log(titoloNegozio);

const messaggioBenvenuto = document.getElementById('messaggio-benvenuto');
console.log(messaggioBenvenuto);

titoloNegozio.innerText = nomeNegozio;

messaggioBenvenuto.innerHTML = `Oggi apriamo alle <strong>${orarioApertura}</strong>`;