# Simulazioni: la console dei test

La voce SIMULAZIONI della barra del sito apre la scelta della prova e poi una console a riga di comando dove lo
studente sostiene una prova a risposta multipla con il cronometro, la consegna e la valutazione in centesimi. Alla console si arriva da quattro
parti: la barra del sito su ogni pagina, il menù del telefono, la carta «Mettiti alla prova» dell'ingresso e il pulsante della
scheda di una unità, che apre subito la prova su quell'unità. I quesiti vengono estratti al momento dai
modelli parametrici descritti in `docs/generati/QUIZ_MODELLI.md`, quindi due prove non portano gli stessi numeri.

Il codice sta in questi file, nessuno dei quali tocca il canvas tranne `vista.js` e `figura.js`:

| File | Che cosa fa |
|---|---|
| `src/quiz/modelli.js` | estrae un quesito concreto da un modello e da un seme |
| `src/quiz/simulazione.js` | compone la prova, la corregge e elenca gli errori |
| `src/quiz/scelta.js` | tiene la scelta di una disciplina e delle sue unità, e ne ricava l'ambito della prova |
| `src/quiz/terminale.js` | i comandi della console, il cronometro, il referto e la correzione |
| `src/quiz/testo.js` | riduce le formule a testo per la griglia a spaziatura fissa |
| `src/quiz/vista/` | dispone le righe sullo schermo, disegna il prompt, la barra di stato e la mappa della prova |
| `src/quiz/banche.js` | legge il registro e scarica soltanto le banche dell'ambito chiesto |
| `src/quiz/mappa.js` | tiene lo stato di ogni quesito della prova per la mappa accanto al registro |
| `src/quiz/referto/` | compone, impagina e scrive il risultato della simulazione in PDF |
| `src/quiz/padronanza.js` | tiene gli esiti recenti di ogni concetto, sceglie i modelli del recupero e il modulo da studiare |
| `src/quiz/figura.js` | calcola la figura di un quesito e la disegna sullo schermo, nel PDF e in SVG |
| `src/quiz/metriche.js` | le larghezze dei caratteri standard del PDF, generate da `tools/figure/metriche_pdf.py` |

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
italiane: `AIUTO`, `AMBITI`, `SALTA`, `INDIETRO`, `TEMPO`, `CONSEGNA`, `RIPASSA`, `ESITO`, `STAMPA`.

Dalla 2.5.0 `VAI <n>` porta al quesito n durante la prova; a prova chiusa `CORREZIONE` riporta nel registro ogni
quesito con l'esito, la risposta data, il motivo per cui è sbagliata, quella esatta e la spiegazione, e
`CORREZIONE <n>` fa lo stesso per un solo quesito. `PDF` (o `STAMPA`) scarica il risultato stampabile e `MAPPA` apre la mappa della
prova sugli schermi che non hanno spazio per tenerla accanto al registro.

Dalla 2.7.0 `STUDIA <n>` apre il modulo che spiega il concetto n dell'ultimo elenco, `PADRONANZA` elenca i concetti da
riprendere in tutte le prove fatte e `RECUPERO` avvia la prova di ripasso. Sono pulsanti anche questi, e ogni riga di
un concetto debole si tocca.

## La padronanza dei concetti

Ogni quesito dichiara i concetti della carta che mette alla prova. Alla consegna il diario aggiunge un esito a ciascuno,
uno se la risposta è esatta e zero se è errata oppure omessa, e tiene soltanto gli ultimi sei: la misura segue lo studio
recente. Sotto il 60 per cento il concetto è da riprendere; dall'80 per cento in su, con almeno tre esiti, è acquisito;
negli altri casi è avviato. Il diario ricorda anche i modelli sbagliati, che escono dall'elenco alla prima risposta
esatta. La prova di recupero prende prima quelli, dal più sbagliato, e poi un altro modello per ciascun concetto debole,
fino a venti quesiti. I numeri cambiano, quindi si ripete il ragionamento.

Il modulo da studiare si trova nell'indice dei moduli: fra quelli che dichiarano il concetto vince un capitolo di base in
cui il concetto viene presto.

## Le figure dei quesiti

Un modello può portare una `figura`, scritta in `tools/quiz/figure_quiz.py` con espressioni nelle sue variabili: i numeri
estratti decidono pendenze, angoli ed etichette. La stessa descrizione si disegna con i triangoli del sito, con i
percorsi vettoriali del PDF e in SVG nella versione leggera. Nel registro resta la descrizione a parole.

## La prova per la classe

`leggera.html#/docente` prepara una prova da consegnare: unità, numero dei quesiti, argomenti avanzati, seme e da una a
quattro versioni con semi consecutivi. Ne escono il collegamento alla versione leggera e quello alla console, un codice
QR, un foglio per versione e le soluzioni a parte, che si stampano dal browser. «Tutta la disciplina» prende le unità di
base; quelle avanzate si aggiungono con la loro casella. A mano si scelgono al più sessanta unità, il limite degli
indirizzi.

Il collegamento porta `v`, l'impronta dei quesiti composti. Quando una banca cambia e i quesiti con lei, la pagina avvisa
chi lo apre. Chi conosce ambito, seme e lunghezza ricostruisce la prova, e la correzione compare alla consegna: per una
verifica con voto convengono i fogli stampati senza codice QR.

I quesiti dipendono soltanto da ambito, seme, lunghezza e argomenti avanzati. `src/quiz/banche.js` restituisce le banche
nell'ordine del registro, qualunque sia quello di arrivo, e dichiara quelle mancanti, senza le quali la prova non parte.

## La versione leggera

`leggera.html`, con i file di `src/leggera/`, offre in HTML le stesse unità: elenco, moduli, capitoli, prove, ripasso e
pagina del docente. Usa lo stesso diario, quindi una prova fatta lì entra nella storia e nella padronanza del sito 3D.
Le risposte di una prova aperta restano nella scheda del browser, e una prova consegnata si rilegge tornando da un modulo
oppure ricaricando, senza essere contata due volte.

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
quel momento: le cinque lettere e la consegna durante la prova; a prova chiusa una nuova prova, la correzione, il PDF,
il ripasso e l'esito; l'avvio e gli argomenti avanzati quando non ce n'è una. Esc lascia la console. La guida dei
tasti (H) ha la sua voce «Console delle simulazioni».

## Rivedere tutto quello che si è fatto

Il registro tiene l'intera sessione, fino a ottomila righe: una prova di sessanta quesiti con la sua correzione
completa ci sta più volte. Si scorre con la rotella, trascinando il registro con il dito o con il mouse, con ↑ e ↓
una riga per volta, con PagSu e PagGiù una schermata per volta, e con Inizio e Fine, a riga del comando vuota, ai due
capi. A destra del registro una barra di scorrimento dice quanta parte se ne vede e dove; il suo cursore si afferra e
si trascina. Lontano dal fondo compare una pastiglia, «ultime righe», che riporta all'ultima riga scritta. Ogni nuovo
comando riporta comunque la finestra in fondo, dove arriva la risposta. Il registro si spezza in righe una sola volta:
a ogni fotogramma la console aggiunge soltanto le righe nuove, così migliaia di righe non rallentano il disegno.

In fondo alla console una barra di stato, come quella di un multiplexer di terminale, porta il marchio, la finestra in
uso (console, prova con il numero del quesito, esito), l'ambito con il seme e, a destra, la posizione nel registro
(«in fondo · 271 righe», oppure «↑ righe 179-197 di 269») con l'ora.

## La mappa della prova

Da 1180 pixel di larghezza in su la mappa sta accanto al registro; sotto quella soglia il pulsante MAPPA la apre sopra
il registro e un tocco su una casella la richiude. In testa c'è il cronometro della prova, a prova chiusa la
valutazione in centesimi; sotto, una barra fatta di un segmento per quesito e il conto delle risposte. La griglia ha
una casella per quesito: durante la prova distingue il quesito sullo schermo, quelli con una risposta, quelli saltati
e quelli ancora da vedere, e un tocco porta al quesito con `VAI`; a prova chiusa ogni casella è verde, rossa o ambra
secondo l'esito, e un tocco stampa la correzione di quel quesito. Le caselle partono grandi e si stringono soltanto
quando la prova è lunga. In basso il pannello confronta il tempo trascorso con quello indicativo di un test di
ammissione, oppure, a prova chiusa, mostra gli esiti per difficoltà. Senza una prova il pannello elenca le ultime
prove del diario e i comandi utili.

## Il risultato della simulazione in PDF

A prova chiusa il pulsante PDF, o il comando, scarica un file `GAIA-risultato-<ambito>-seme-<seme>.pdf`, intitolato «Risultato della simulazione» in formato A4.
La prima pagina porta la testata, i dati della prova (ambito, data, quesiti, tempo impiegato e indicativo, argomenti,
regola del punteggio, seme), la valutazione con la barra degli esiti, gli esiti per difficoltà, i concetti da
riprendere e il modo di ripetere la stessa prova, con l'indirizzo che la riapre come collegamento attivo. Seguono
tutti i quesiti: per ciascuno l'esito, il testo, le cinque alternative con la risposta data in rosso e quella esatta
in verde, il motivo dell'errore e la spiegazione. Un quesito resta intero sulla sua pagina quando ci sta, e ogni
pagina ha il suo numero.

Il PDF è vettoriale e scritto da `src/quiz/referto/` senza librerie: catalogo, pagine, flussi di disegno
compressi, collegamenti e tabella dei riferimenti. Il progetto non porta file di caratteri e non disegna con il
Canvas 2D, quindi il file usa i caratteri standard che ogni lettore PDF possiede: Helvetica e Helvetica grassetto
per il testo, Symbol per le lettere greche, le radici, le frecce e le relazioni. Gli esponenti e i pedici della
scrittura semplice (10⁻³, H₂O) si ricompongono in corpo minore, alzati o abbassati, e i pochi segni che nessuno dei
tre caratteri possiede hanno una scrittura sostitutiva (ℝ diventa R, ⇌ diventa ↔). Le larghezze dei glifi vengono
dai file AFM di Adobe, in `src/quiz/metriche.js`, così l'impaginazione misura il testo come lo disegnerà il lettore.
Il testo resta vero testo, che si cerca e si copia. Il risultato di una prova di venti quesiti occupa otto pagine e meno di trenta
kilobyte.

## L'aspetto della console

Dalla 2.5.0 la console ha l'aspetto di uno schermo a fosfori, al posto della pioggia di caratteri delle versioni
2.2.0-2.4.0. Arrivando sulla pagina lo schermo si accende come un tubo catodico: una linea luminosa si allarga al
centro e il quadro si apre in alto e in basso in otto decimi di secondo. Una banda di ritraccia appena più chiara
scende piano sul registro ogni sette secondi, gli angoli sono vignettati, e la riga del comando porta un velo verde.
Sopra la scena passa una trama di righe scure alte due pixel, e accanto all'intestazione un punto rosso pulsa finché
la prova è aperta.

Le righe nuove arrivano come da una telescrivente, circa 1400 caratteri al secondo distribuiti sulle righe ancora da
scrivere, quindi una conferma breve compare subito e un referto intero si stende in meno di un secondo. Il referto
della prova sta dentro una cornice, verde da sessanta centesimi in su e ambra sotto quella soglia.

L'accensione, la banda di ritraccia, la vignettatura e la telescrivente si fermano da sé quando il sistema chiede
movimento ridotto, e la console torna al disegno essenziale senza perdere un comando.

## Il caricamento delle banche

Le banche pesano 4 megabyte per le quattro discipline, quindi la pagina non
le scarica tutte. La console legge prima il registro
`content/quiz-modelli/index.json`, 34830 byte, generato da
`node scripts/indici/quiz-modelli.mjs` insieme a `docs/generati/QUIZ_MODELLI.md`: per ogni banca dichiara unità, pianeta, disciplina,
titolo, percorso, numero di modelli, numero di concetti e riserva. Da quel solo registro `AMBITI` elenca tutte le
unità e le discipline. I file delle banche arrivano al primo comando che ne ha bisogno, soltanto quelli dell'ambito
scelto, e restano in memoria per la sessione (`src/quiz/banche.js`).

## Che cosa resta nel diario

Il diario conserva la prova aperta come ambito, seme, lunghezza, indice e risposte date: i quesiti non vengono
salvati, perché lo stesso seme li ricostruisce uguali, e il diario resta piccolo. Rientrando nella console la prova
riprende dal quesito dove era rimasta, e il cronometro conta anche il tempo passato fuori. Gli esiti consegnati finiscono nella
scheda TACCUINO del diario, le ultime sessanta prove, ciascuna con ambito, valutazione, conteggi e seme.

L'indirizzo porta `ambito`, `seme` e `quesiti` della prova in corso, quindi un docente può consegnare alla classe lo
stesso compito copiando il collegamento: `#/terminale?ambito=math-c04&seme=1234&quesiti=30` riapre quella prova
identica su qualunque dispositivo. Dalla 2.7.0 vale anche per chi ha altre banche già in memoria o preferisce includere
gli avanzati: conta l'indirizzo.

## I test

`tests/quiz/simulazione.test.mjs` (11) controlla composizione, giri, punteggio e ripasso; `tests/quiz/terminale.test.mjs` (15) i
comandi, il cronometro che sale, la ripresa dal diario, `VAI` e la correzione completa; `tests/quiz/testo.test.mjs` (6) che
nessun comando TeX sopravviva nel testo letto a spaziatura fissa, nemmeno scritto per nome, e che ogni consegna stia in
poche righe; `tests/quiz/vista.test.mjs` (12) la griglia, lo scorrimento con la sua barra e la pastiglia, la barra di stato,
i pulsanti, la mappa e i rettangoli delle alternative; `tests/quiz/mappa.test.mjs` (3) gli stati delle caselle e la loro
griglia; `tests/quiz/referto.test.mjs` (4) il contenuto del risultato in PDF, l'impaginazione dentro i margini, i caratteri
standard che scrivono ogni simbolo delle banche e la struttura del file PDF con il suo testo; `tests/quiz/banche.test.mjs` (6) che si scarichi solo quello che serve;
`tests/quiz/console.test.mjs` (8) la scena dentro il sito, i tasti, l'indirizzo, i campi del diario e la divisione fra
argomenti di base e avanzati. Dalla 2.7.0 `tests/quiz/padronanza.test.mjs` e `tests/quiz/figura.test.mjs` controllano la misura dei
concetti e le figure, `tests/app/leggera.test.mjs` la prova condivisa, l'impronta, i fogli, il codice QR e il diario fra due
schede. `tools/collaudo/leggera.py` percorre la versione leggera in Chromium e `tools/collaudo/webkit.py` in WebKit.
