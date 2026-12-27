# Contribuire al codice

## Per cominciare

Serve Node.js 22 o successivo.

```sh
npm start            # il sito dai sorgenti, su http://localhost:8000
npm install          # una volta sola: formato, controlli e costruzione
npm run lint         # formato, regole, collegamenti fra i moduli, file nominati nei documenti
npm test             # i test
```

`npm start`, `npm test` e `npm run check` funzionano anche senza `npm install`. I collaudi nel browser e gli strumenti in `tools/` chiedono Python 3 e Playwright.

## Le regole del codice

Le controlla `npm run lint`; dove basta il formato, `npm run format` corregge da solo.

- **Formato.** Prettier per JavaScript e CSS, ruff per Python: righe di 120 colonne, apici singoli, rientro di quattro spazi.
- **Intestazione.** Ogni modulo di `src/` comincia con un commento che dice a che cosa serve. Un commento nel codice spiega un perché; il che cosa lo dicono i nomi.
- **Misure.** Una funzione resta entro 150 righe proprie, un modulo entro 700. Fanno eccezione cinque cataloghi, elenchi di voci tutte uguali, dichiarati in `eslint.config.js`.
- **Dipendenze.** Nessun giro di importazioni e nessun modulo dimenticato (`scripts/controlli/moduli.mjs`). Il sito pubblicato non usa librerie, a parte MathJax per le formule.
- **Divieti.** Niente Canvas 2D, niente `eval`, nessun file di carattere: la verifica è in `npm run check`. Niente comandi negli attributi (`onclick="…"`) e niente risorse di altri siti: la politica di sicurezza li rifiuta ([ARCHITETTURA.md](ARCHITETTURA.md)), e `tests/app/politica.test.mjs` li trova prima.
- **Lingua dei nomi.** Le parti nate prima della 2.1.0 hanno nomi inglesi, quelle successive italiani. Un file segue la lingua della sua cartella. I testi mostrati nascono sempre in italiano.

Quando una funzione supera il limite conviene dividerla secondo ciò che fa: parti con un nome, che ricevono in un piccolo oggetto i dati comuni, oppure una tabella di funzioni al posto di una lunga catena di condizioni. Quando lo supera un modulo, le parti vanno in una cartella con il suo nome.

## Prima di proporre una modifica

```sh
npm run lint
npm test
npm run check
npm run build && npm run test:http
npm run collaudo                    # nel browser; anche per nome: npm run collaudo -- leggera
```

Se la modifica riordina il codice senza cambiare il sito, il confronto lo dimostra:

```sh
npm run confronta -- main           # il codice di lavoro contro main
```

Registra ciò che il sito disegna, calcola e risponde nelle due versioni (viste, pulsanti, tasti, volo, scene, modelli, laboratori) e mostra la prima differenza. I dettagli dei collaudi sono in [COLLAUDO.md](COLLAUDO.md).

GitHub Actions ripete test, controlli e costruzione a ogni aggiornamento di `main` e pubblica il sito.

## Aggiungere qualcosa

### Una lezione della frontiera

1. Scrivere il sorgente bilingue in `sources/frontiera/lezioni/`, seguendo [la guida della frontiera](didattica/FRONTIERA.md).
2. `python3 tools/lezioni/scrivi.py <lezione>` produce i due testi e aggiorna il registro.
3. `python3 tools/lezioni/anteprima.py lezione <lezione>` la fotografa su computer e telefono.

Il resto degli strumenti è descritto in [tools/lezioni](../tools/lezioni/LEGGIMI.md).

### Un laboratorio della frontiera

1. I conti vanno in un modulo di `src/frontiera/`, come `src/frontiera/probabilita.js`: funzioni pure, con un test in `tests/frontiera/`.
2. La parte che si tocca va in `src/frontiera/laboratori/`, un file per laboratorio, con gli aiuti di `src/frontiera/laboratori/comune.js`.
3. La voce nel suo elenco, in `src/frontiera/laboratori/elenchi/`, gli dà nome, stazione e descrizione.
4. In `tools/collaudo/frontiera_parti/laboratori.py`, o nel file del suo settore, una funzione ne prova i numeri noti e i comandi.

### Una vista del sito 3D

1. Un modulo in `src/app/screens/` esporta la funzione che disegna l'interfaccia della vista.
2. Va registrata in tre posti: la tabella `SCREENS` di `src/app/loop.js`, l'elenco `allowed` di `src/routing.js`, che la fa aprire dall'indirizzo, e i nomi di `src/app/core/names.js`.
3. `src/app/semantic.js` descrive la vista a chi usa un lettore di schermo.
4. I campi di stato che le servono si dichiarano in `src/app/core/state.js`.

### Un capitolo, un modulo, un quesito

Il testo segue la sua guida: [capitoli](didattica/LIBRO.md), [moduli](didattica/GUIDA_MODULI.md), [quiz](didattica/GUIDA_QUIZ.md), [prove](didattica/SIMULAZIONI.md). Dopo ogni aggiunta `npm run indici` riscrive gli indici e i documenti generati; l'elenco completo impiega circa dieci minuti, con una parola si scelgono i generatori che servono (`npm run indici -- quiz`).

### Una traduzione

`npm run traduzioni` elenca i testi dell'interfaccia che mancano in inglese; [lingue/LEGGIMI.md](../lingue/LEGGIMI.md) spiega dove si scrivono. Dopo aver diviso o rinominato un modulo, `node scripts/lingua/sposta.mjs <modulo vecchio> <moduli nuovi>` ne porta con sé le traduzioni.

### Un test

I test stanno in `tests/`, nella cartella del loro argomento, e usano soltanto Node. Conviene provare il comportamento: importare il modulo e chiederne il risultato. Quando serve controllare come le parti sono collegate, `tests/aiuti/sorgenti.mjs` legge i sorgenti senza badare a come sono impaginati o divisi in file.

## Versioni

Il numero di versione è in `package.json` e in `src/app/core/state.js`; un test controlla che coincidano. Le novità si raccontano in `CHANGELOG.md`.
