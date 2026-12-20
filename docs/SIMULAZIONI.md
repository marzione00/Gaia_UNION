# Simulazioni: la console dei test

La voce SIMULAZIONI della barra del sito apre la scelta della prova e poi una console a riga di comando dove lo
studente sostiene una prova a risposta multipla con il cronometro, la consegna e la valutazione in centesimi. Alla console si arriva da quattro
parti: la barra del sito su ogni pagina, il menù del telefono, la prima scelta del benvenuto e il pulsante della
scheda di una unità, che apre subito la prova su quell'unità. I quesiti vengono estratti al momento dai
modelli parametrici descritti in `docs/QUIZ_MODELLI.md`, quindi due prove non portano gli stessi numeri.

Il codice sta in otto file, nessuno dei quali tocca il canvas tranne `vista.js`:

| File | Che cosa fa |
|---|---|
| `src/quiz/modelli.js` | estrae un quesito concreto da un modello e da un seme |
| `src/quiz/simulazione.js` | compone la prova, la corregge e elenca gli errori |
| `src/quiz/scelta.js` | tiene la scelta di una disciplina e delle sue unità, e ne ricava l'ambito della prova |
| `src/quiz/terminale.js` | i comandi della console, il cronometro e il referto |
| `src/quiz/testo.js` | riduce le formule a testo per la griglia a spaziatura fissa |
| `src/quiz/vista.js` | dispone le righe sullo schermo e disegna il prompt |
| `src/quiz/banche.js` | legge il registro e scarica soltanto le banche dell'ambito chiesto |
| `src/quiz/pioggia.js` | tiene lo stato della pioggia di glifi dietro il registro |

## La scelta della prova

La pagina si apre sulla scelta. In alto stanno le quattro discipline, ciascuna con il numero delle unità che hanno
una banca; una disciplina senza banche resta spenta e dice che è in preparazione. Sotto stanno le unità della
disciplina in vista, nell'ordine del catalogo, ciascuna con una casella: all'inizio sono prese tutte, e un tocco
toglie o rimette una unità. Dalla scelta nasce l'ambito della prova. Con tutte le unità prese l'ambito è il nome
della disciplina, quindi la prova è quella complessiva della materia; con una sola è il codice di quell'unità; con
alcune è l'elenco dei loro codici separati da virgole, come `math-c01,math-c04`, e la prova pesca a turno soltanto
da quelle. Una riga sopra le caselle dice quale delle tre prove partirà e quanti quesiti avrà.

In fondo, AVVIA LA PROVA la fa partire, TUTTE e NESSUNA prendono o lasciano l'intera disciplina, AVANZATI aggiunge le
unità avanzate già prese e TERMINALE torna ai comandi scritti. La scelta resta in memoria finché la pagina è aperta:
il pulsante SCEGLI LA PROVA o il comando `SCEGLI` la riapre come era. Una prova in corso la chiude. Sul telefono le
unità stanno a pagine di sei e i pulsanti in fondo su due righe.

## La prova

Le prove sono due, e la console lo dice all'avvio, nei suoi primi due pulsanti e in due comandi che le spiegano per
esteso. `SIM <codice unità>`, per esempio `SIM math-c04`, prova una sola unità con venti quesiti presi dai suoi
modelli; `UNITA` elenca i codici e rimanda ad `AMBITI` per averli tutti. `SIM <disciplina>`, per esempio `SIM fisica`,
è la prova complessiva: quaranta quesiti presi a turno da tutte le unità di quella materia, e `DISCIPLINE` elenca le
materie con quante unità e quanti modelli portano. `SIM tutto` mescola le discipline. Alla prova di una sola unità si
arriva anche dalla sua scheda, dove il pulsante PROVA DI QUESTA UNITÀ la avvia già puntata su quell'unità. Chi vuole
una prova più lunga aggiunge il numero: `SIM <ambito> <quanti>`, fino alla riserva dell'ambito.

La prova non ha scadenza. Il cronometro sopra il prompt conta da quanto si è alla prova, la barra dice a che punto si
è arrivati, e `STOP` consegna quando lo studente decide. Resta il tempo indicativo, cioè la somma dei secondi
dichiarati dai modelli estratti: la console lo annuncia all'avvio, `TEMPO` lo ripete accanto al tempo già speso e il
referto confronta i due. Per una unità di matematica sono dai 25 ai 38 minuti, con mediana 33; per una di fisica dai
26 ai 46, con mediana 39, perché un problema di fisica chiede più tempo di un calcolo algebrico; per una disciplina
intera sono 62 minuti in matematica e 75 in fisica.

La composizione gira a turno fra le unità dell'ambito e, dentro ciascuna, fra i concetti della carta editoriale, così
le prime domande si distribuiscono sulla carta invece di addensarsi su un argomento. A parità di concetto prende il
modello della difficoltà meno rappresentata fino a quel punto. Un ambito con meno modelli della lunghezza chiesta apre
un altro giro: lo stesso modello torna con un altro seme, quindi la domanda è diversa, e nessun modello rientra prima
che tutti gli altri siano passati. Il tetto assoluto è di quattrocento quesiti.

Il punteggio è quello dei test di ammissione: un punto alla risposta corretta, zero all'omessa, meno un quarto
all'errata. Il referto riporta il grezzo, la valutazione in centesimi, il tempo impiegato, la resa per difficoltà e i
concetti dove la prova è andata peggio; `REVIEW` ripercorre i quesiti sbagliati uno per uno con la spiegazione.

## Argomenti di base e argomenti avanzati

La dispensa «Matematica di base» ha due parti: il corso principale, con gli undici capitoli e le appendici A e B, e
gli argomenti avanzati P01-P12. Le prove seguono la stessa divisione. Chiedere una disciplina o «tutto» porta
soltanto le unità del corso principale; `AVANZATI` le aggiunge, `AVANZATI NO` le toglie, e il pulsante sotto la
console fa lo stesso. Chiedere un'unità avanzata per nome, come `SIM math-p04`, vale come sceglierla, quindi
risponde comunque.

La scelta vale dalla prova seguente, resta nel diario fra una visita e l'altra e viaggia nell'indirizzo, così un
compito che include gli avanzati si ripete uguale su un altro dispositivo. Ogni banca dichiara il proprio livello,
`base` o `avanzato`, e il registro lo riporta: le banche avanzate non si scaricano nemmeno, finché non le si
include. Un singolo modello può dichiarare `avanzato` per restare fuori dentro un'unità di base, il che servirà
alle discipline dove la divisione non corre lungo i capitoli.

## I comandi

`UNITA` e `DISCIPLINE` spiegano le due prove, `SIM <ambito> [n]` ne avvia una, `A`–`E` registrano la risposta e
passano avanti, `SKIP` e `BACK` si muovono fra i quesiti, `TIME` dice da quanto si è alla prova, `STOP` consegna,
`REVIEW` ripassa gli errori, `SEED <n> [ambito] [quesiti]` ripete una prova identica, `LAST` ristampa l'ultima
valutazione, `SCOPES` elenca gli ambiti, `CLEAR` pulisce lo schermo, `HELP` elenca tutto. Valgono anche le parole
italiane: `AIUTO`, `AMBITI`, `SALTA`, `INDIETRO`, `TEMPO`, `CONSEGNA`, `RIPASSA`, `ESITO`.

## La console sullo schermo

Il pannello tiene una colonna di lettura invece di allargarsi a tutto lo schermo, al massimo 104 caratteri, e usa due
corpi del carattere a spaziatura fissa: 18 pixel da 760 pixel di larghezza in su, 15 sotto, così un telefono conserva
una quarantina di colonne. In cima sta una striscia con l'ambito e l'argomento a sinistra, il numero del quesito, le
risposte date e il cronometro a destra, e una barra sottile che cresce con i quesiti affrontati. Quando la riga non
ci sta, l'intestazione si accorcia da sé.

Il quesito sullo schermo sta dentro una fascia più chiara con una barra di colore a sinistra, e le righe scritte prima
restano in secondo piano, così l'occhio trova subito dove rispondere. Ogni alternativa ha la sua lettera in una
pastiglia nel margine: grigia per il registro, cerchiata per il quesito in corso, piena quando è la risposta
registrata.

Si scrive con la tastiera; la riga passa per l'area di testo nascosta del sito, la stessa della ricerca e degli
appunti, così un telefono apre la sua tastiera sul prompt. Le alternative del quesito in corso si scelgono anche con
un tocco: ogni riga della console che porta una lettera è un pulsante, e la risposta registrata resta segnata finché
si torna indietro con `INDIETRO`. Sotto la console stanno gli stessi comandi come pulsanti, nell'ordine che serve in
quel momento: le cinque lettere e la consegna durante la prova, l'avvio, gli ambiti e gli argomenti avanzati quando
non ce n'è una in corso. Le frecce e PagSu/PagGiù scorrono il registro, Esc lascia la console. La guida dei tasti (H)
ha la sua voce «Console delle simulazioni».

## L'aspetto della console

Lo sfondo del pannello porta una pioggia di caratteri verdi che scende colonna per colonna, come nei terminali del
cinema: i glifi si accendono in cima alla loro colonna, sbiadiscono mentre scendono e si spengono in fondo. La pioggia
resta nello spazio vuoto, perché ogni cella confronta la propria colonna con la lunghezza della riga scritta a quella
altezza e si cancella dove il testo arriva, mentre la fascia del quesito in corso la esclude del tutto; il registro
resta quindi leggibile a ogni larghezza. Sopra la scena passa una trama di righe scure alte due pixel, nello stile
del fosforo di uno schermo a tubo, e accanto all'intestazione un punto rosso pulsa finché la prova è aperta.

Le righe nuove arrivano come da una telescrivente, circa 1400 caratteri al secondo distribuiti sulle righe ancora da
scrivere, quindi una conferma breve compare subito e un referto intero si stende in meno di un secondo. Il referto
della prova sta dentro una cornice, verde da sessanta centesimi in su e ambra sotto quella soglia.

La pioggia e la telescrivente si fermano da sé quando il sistema chiede movimento ridotto e quando il sito è in
pausa, e la console torna al disegno essenziale senza perdere un comando. Sulla grafica leggera la pioggia resta,
diradata a una colonna ogni due, perché costa poche decine di glifi di testo.

## Il caricamento delle banche

Le banche pesano 1,8 megabyte per matematica, fisica e la prima unità di chimica, e cresceranno con il resto della
chimica e con la biologia, quindi la pagina non le scarica tutte. La console legge prima il registro
`content/quiz-modelli/index.json`, 18295 byte, generato da
`node scripts/quiz-modelli.mjs` insieme a `docs/QUIZ_MODELLI.md`: per ogni banca dichiara unità, pianeta, disciplina,
titolo, percorso, numero di modelli, numero di concetti e riserva. Da quel solo registro `AMBITI` elenca tutte le
unità e le discipline. I file delle banche arrivano al primo comando che ne ha bisogno, soltanto quelli dell'ambito
scelto, e restano in memoria per la sessione (`src/quiz/banche.js`).

## Che cosa resta nel diario

Il diario conserva la prova aperta come ambito, seme, lunghezza, indice e risposte date: i quesiti non vengono
salvati, perché lo stesso seme li ricostruisce uguali, e il diario resta piccolo. Rientrando nella console la prova
riprende dal quesito dove era rimasta, e il cronometro conta anche il tempo passato fuori. Gli esiti consegnati finiscono nella
scheda TACCUINO del diario, le ultime dodici prove, ciascuna con ambito, valutazione, conteggi e seme.

L'indirizzo porta `ambito`, `seme` e `quesiti` della prova in corso, quindi un docente può consegnare alla classe lo
stesso compito copiando il collegamento: `#/terminale?ambito=math-c04&seme=1234&quesiti=30` riapre quella prova
identica su qualunque dispositivo.

## I test

`tests/simulazione.test.mjs` (11) controlla composizione, giri, punteggio e ripasso; `tests/terminale.test.mjs` (13) i
comandi, il cronometro che sale e la ripresa dal diario; `tests/testo.test.mjs` (5) che nessun comando TeX sopravviva
nel testo letto a spaziatura fissa e che ogni consegna stia in poche righe; `tests/vista.test.mjs` (7) la griglia, lo
scorrimento, la riga di stato, i pulsanti e i rettangoli delle alternative; `tests/banche.test.mjs` (6) che si scarichi solo quello che serve;
`tests/console.test.mjs` (8) la scena dentro il sito, i tasti, l'indirizzo, i campi del diario e la divisione fra
argomenti di base e avanzati.
