# Simulazioni: la console dei test

La pagina SIMULAZIONI del catalogo apre una console a riga di comando dove lo studente sostiene una prova a risposta
multipla con il cronometro, la consegna e la valutazione in centesimi. I quesiti vengono estratti al momento dai
modelli parametrici descritti in `docs/QUIZ_MODELLI.md`, quindi due prove non portano gli stessi numeri.

Il codice sta in cinque file, nessuno dei quali tocca il canvas tranne l'ultimo:

| File | Che cosa fa |
|---|---|
| `src/quiz/modelli.js` | estrae un quesito concreto da un modello e da un seme |
| `src/quiz/simulazione.js` | compone la prova, la corregge e elenca gli errori |
| `src/quiz/terminale.js` | i comandi della console, il cronometro e il referto |
| `src/quiz/testo.js` | riduce le formule a testo per la griglia a spaziatura fissa |
| `src/quiz/vista.js` | dispone le righe sullo schermo e disegna il prompt |

## La prova

La lunghezza segue i test reali: trenta quesiti per una unità, sessanta per una disciplina. Il tempo è la somma dei
secondi dichiarati dai modelli estratti, quindi dipende dai quesiti usciti: una prova di unità dura dai 38 ai 57
minuti, con mediana 51, e una prova di matematica cento minuti. Il cronometro resta scritto sopra il prompt e alla
scadenza la prova si consegna da sé.

La composizione gira a turno fra le unità dell'ambito e, dentro ciascuna, fra i concetti della carta editoriale, così
le prime domande si distribuiscono sulla carta invece di addensarsi su un argomento. A parità di concetto prende il
modello della difficoltà meno rappresentata fino a quel punto. Un ambito con meno modelli della lunghezza chiesta apre
un altro giro: lo stesso modello torna con un altro seme, quindi la domanda è diversa, e nessun modello rientra prima
che tutti gli altri siano passati. Il tetto assoluto è di quattrocento quesiti.

Il punteggio è quello dei test di ammissione: un punto alla risposta corretta, zero all'omessa, meno un quarto
all'errata. Il referto riporta il grezzo, la valutazione in centesimi, il tempo impiegato, la resa per difficoltà e i
concetti dove la prova è andata peggio; `REVIEW` ripercorre i quesiti sbagliati uno per uno con la spiegazione.

## I comandi

`SIM <ambito> [n]` avvia la prova, `A`–`E` registrano la risposta e passano avanti, `SKIP` e `BACK` si muovono fra i
quesiti, `TIME` dice quanto resta, `STOP` consegna, `REVIEW` ripassa gli errori, `SEED <n> [ambito] [quesiti]` ripete
una prova identica, `LAST` ristampa l'ultima valutazione, `SCOPES` elenca gli ambiti, `CLEAR` pulisce lo schermo,
`HELP` elenca tutto. Valgono anche le parole italiane: `AIUTO`, `AMBITI`, `SALTA`, `INDIETRO`, `TEMPO`, `CONSEGNA`,
`RIPASSA`, `ESITO`.

Si scrive con la tastiera; la riga passa per l'area di testo nascosta del sito, la stessa della ricerca e degli
appunti, così un telefono apre la sua tastiera sul prompt. Sotto la console stanno gli stessi comandi come pulsanti,
nell'ordine che serve in quel momento: le cinque lettere e la consegna durante la prova, l'avvio e gli ambiti quando
non ce n'è una in corso. Le frecce e PagSu/PagGiù scorrono il registro, Esc lascia la console. La guida dei tasti (H)
ha la sua voce «Console delle simulazioni».

## Il caricamento delle banche

Le banche pesano 704 kilobyte per la sola matematica e cresceranno con le altre tre discipline, quindi la pagina non
le scarica tutte. La console legge prima il registro `content/quiz-modelli/index.json`, 6452 byte, generato da
`node scripts/quiz-modelli.mjs` insieme a `docs/QUIZ_MODELLI.md`: per ogni banca dichiara unità, pianeta, disciplina,
titolo, percorso, numero di modelli, numero di concetti e riserva. Da quel solo registro `AMBITI` elenca tutte le
unità e le discipline. I file delle banche arrivano al primo comando che ne ha bisogno, soltanto quelli dell'ambito
scelto, e restano in memoria per la sessione (`src/quiz/banche.js`).

## Che cosa resta nel diario

Il diario conserva la prova aperta come ambito, seme, lunghezza, indice e risposte date: i quesiti non vengono
salvati, perché lo stesso seme li ricostruisce uguali, e il diario resta piccolo. Rientrando nella console la prova
riprende dal quesito dove era rimasta, con il tempo che nel frattempo è passato. Gli esiti consegnati finiscono nella
scheda TACCUINO del diario, le ultime dodici prove, ciascuna con ambito, valutazione, conteggi e seme.

L'indirizzo porta `ambito`, `seme` e `quesiti` della prova in corso, quindi un docente può consegnare alla classe lo
stesso compito copiando il collegamento: `#/terminale?ambito=math-c04&seme=1234&quesiti=30` riapre quella prova
identica su qualunque dispositivo.

## I test

`tests/simulazione.test.mjs` (11) controlla composizione, giri, punteggio e ripasso; `tests/terminale.test.mjs` (13) i
comandi, la scadenza del tempo e la ripresa dal diario; `tests/testo.test.mjs` (5) che nessun comando TeX sopravviva
nel testo letto a spaziatura fissa e che ogni consegna stia in poche righe; `tests/vista.test.mjs` (5) la griglia, lo
scorrimento, la riga di stato e i pulsanti; `tests/banche.test.mjs` (5) che si scarichi solo quello che serve;
`tests/console.test.mjs` (5) la scena dentro il sito, i tasti, l'indirizzo e i campi del diario.
