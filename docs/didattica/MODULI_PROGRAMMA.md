# Il programma dei moduli didattici

Il programma, dalla 1.82.0 alla 1.117.0, dà a ciascuno dei 125 pianeti della galassia una serie di moduli didattici sull'argomento della sua unità, scritti con i numeri di quel pianeta e collocati nei luoghi della sua zona di atterraggio. La richiesta di partenza chiedeva circa 24 600 parole per pianeta, in ventiquattro tipi di modulo raccolti in sei famiglie, con un'autovalutazione attorno al quindici per cento delle parole e nessuna frase ripetuta fra pianeti diversi. Alla chiusura del programma il sito ospita 2365 moduli per 2 849 735 parole; `docs/generati/VARIETA_MODULI.md` misura quanto differiscano fra loro e `docs/didattica/GUIDA_DOCENTE_MODULI.md` spiega come usarli in classe.

| Versione | Contenuto | Documentazione | Test |
|---|---|---|---|
| 1.82.0 | Struttura, lettore, indice e quattro pianeti pilota: 72 moduli e 91 882 parole | `docs/mondo/GRAFICA.md`, «Moduli didattici nei pianeti (1.82.0)», e `docs/didattica/GUIDA_MODULI.md` | `tests/didattica/moduli.test.mjs` |
| 1.83.0 | Fisica, primo lotto, pianeti 27-34: 144 moduli e 177 770 parole | `docs/mondo/GRAFICA.md`, «Moduli di fisica, primo lotto (1.83.0)» | `tests/didattica/moduli.test.mjs` |
| 1.84.0 | Fisica, secondo lotto, pianeti 35-41 e 43: 144 moduli e 178 043 parole | `docs/mondo/GRAFICA.md`, «Moduli di fisica, secondo lotto (1.84.0)» | `tests/didattica/moduli.test.mjs` |
| 1.85.0 | Fisica, terzo lotto, pianeti 44-51: 144 moduli e 178 129 parole | `docs/mondo/GRAFICA.md`, «Moduli di fisica, terzo lotto (1.85.0)» | `tests/didattica/moduli.test.mjs` |
| 1.86.0 | Fisica, quarto lotto, pianeti 112-119: 144 moduli e 177 077 parole | `docs/mondo/GRAFICA.md`, «Moduli di fisica, quarto lotto (1.86.0)» | `tests/didattica/moduli.test.mjs` |
| 1.87.0 | Fisica, quinto lotto, pianeti 120-126: 126 moduli e 155 016 parole | `docs/mondo/GRAFICA.md`, «Moduli di fisica, quinto lotto (1.87.0)» | `tests/didattica/moduli.test.mjs` |
| 1.88.0 | Matematica, primo lotto: 144 moduli e 177 118 parole | `docs/mondo/GRAFICA.md`, «Moduli di matematica, primo lotto (1.88.0)» | `tests/didattica/moduli.test.mjs` |
| 1.89.0 | Matematica, secondo lotto: 144 moduli e 177 219 parole | `docs/mondo/GRAFICA.md`, «Moduli di matematica, secondo lotto (1.89.0)» | `tests/didattica/moduli.test.mjs` |
| 1.90.0 | Matematica, terzo lotto: 144 moduli e 182 062 parole | `docs/mondo/GRAFICA.md`, «Moduli di matematica, terzo lotto (1.90.0)» | `tests/didattica/moduli.test.mjs` |
| 1.91.0 | Biblioteca dei moduli, percorsi tematici, avanzamento e segnali sui pianeti | `docs/mondo/GRAFICA.md`, «Biblioteca dei moduli e segnali sui pianeti (1.91.0)» | `tests/didattica/biblioteca.test.mjs` |
| 1.110.0 | Chimica, primo lotto: 159 moduli e 179 423 parole | `docs/mondo/GRAFICA.md`, «Moduli di chimica, primo lotto (1.110.0)» | `tests/didattica/moduli.test.mjs` |
| 1.111.0 | Chimica, secondo lotto: 160 moduli e 177 180 parole | `docs/mondo/GRAFICA.md`, «Moduli di chimica, secondo lotto (1.111.0)» | `tests/didattica/moduli.test.mjs` |
| 1.112.0 | Chimica, terzo lotto: 160 moduli e 186 043 parole | `docs/mondo/GRAFICA.md`, «Moduli di chimica, terzo lotto (1.112.0)» | `tests/didattica/moduli.test.mjs` |
| 1.113.0 | Biologia, primo lotto, pianeti 76-82: 140 moduli e 158 396 parole | `docs/mondo/GRAFICA.md`, «Moduli di biologia, primo lotto (1.113.0)» | `tests/didattica/moduli.test.mjs` |
| 1.114.0 | Biologia, secondo lotto, pianeti 83-89: 140 moduli e 155 054 parole | `docs/mondo/GRAFICA.md`, «Moduli di biologia, secondo lotto (1.114.0)» | `tests/didattica/moduli.test.mjs` |
| 1.115.0 | Biologia, terzo lotto, pianeti 90-96: 140 moduli e 156 339 parole | `docs/mondo/GRAFICA.md`, «Moduli di biologia, terzo lotto (1.115.0)» | `tests/didattica/moduli.test.mjs` |
| 1.116.0 | Biologia, quarto lotto, pianeti 97-103: 120 moduli e 152 595 parole | `docs/mondo/GRAFICA.md`, «Moduli di biologia, quarto lotto (1.116.0)» | `tests/didattica/moduli.test.mjs` |
| 1.117.0 | Biologia, quinto lotto, pianeti 104-110: 140 moduli e 190 634 parole | `docs/mondo/GRAFICA.md`, «Moduli di biologia, quinto lotto (1.117.0)» | `tests/didattica/moduli.test.mjs` |
| 2.0.0 | Misure di eterogeneità, percorsi tematici nelle quattro discipline, questa pagina, la guida per il docente e il collaudo della serie | `docs/generati/VARIETA_MODULI.md`, `docs/didattica/GUIDA_DOCENTE_MODULI.md` | `tests/didattica/collaudo-moduli.test.mjs` |

## Che cosa contiene un pianeta

Ogni pianeta con moduli ha una carta editoriale e da diciotto a venti moduli. La carta fissa l'angolo da cui l'argomento viene guardato su quel pianeta, le voci che vi lavorano, da dodici a trenta concetti e il filo che lega i moduli fra loro; non viene mostrata al lettore e governa la scrittura di tutto il resto. I moduli durano da cinque a novanta minuti dichiarati, portano un tipo fra ventiquattro e un livello fra tre, e ciascuno occupa un luogo della zona: la colonia, una base, un sito costruito, un luogo raro o un luogo minore.

Tre moduli per pianeta sono capitoli di campo da almeno 1500 parole, uno per livello, e stanno in testa all'elenco; l'ultimo è sempre una banca di problemi con almeno dodici esercizi. Fra i due estremi stanno i moduli medi e brevi: esperimenti da fare con materiali ordinari, letture di dati, dimostrazioni di una formula, analogie, errori frequenti, dialoghi, casi della colonia, stime, strumenti, cronache, glossari, relazioni, limiti e sintesi.

| Parte | Numero per pianeta | Parole |
|---|---:|---:|
| Capitoli di campo | 3 | circa 9600 |
| Moduli medi | da 8 a 10 | circa 9600 |
| Moduli brevi | da 4 a 6 | circa 2000 |
| Banca di problemi | 1 | circa 2600 |

## I numeri del programma

| Disciplina | Pianeti | Moduli | Parole | Esercizi |
|---|---:|---:|---:|---:|
| Matematica | 25 | 450 | 558.372 | 1702 |
| Fisica | 40 | 720 | 890.484 | 2658 |
| Chimica | 25 | 497 | 565.369 | 1639 |
| Biologia | 35 | 698 | 835.510 | 2540 |
| Totale | 125 | 2365 | 2.849.735 | 8539 |

Le trenta aree della galassia hanno tutte almeno un pianeta con moduli. L'autovalutazione occupa 426 892 parole, il quindici per cento del totale, e le sezioni dei moduli sono 19 004.

## Come si legge un modulo

Un modulo si apre in tre modi. Alla base, il pulsante MODULI DEL PIANETA elenca i moduli della zona con il loro luogo, il tipo, il livello e la durata. Durante l'esplorazione, la scheda di un luogo che ospita un modulo offre il pulsante per aprirlo, e sulla superficie i luoghi con moduli ancora da leggere portano una colonna di luce dorata. Dalla voce MODULI del menu, la biblioteca raccoglie tutti i moduli in un'unica pagina.

La biblioteca cerca su titoli, sottotitoli, concetti, pianeti, aree e luoghi ignorando gli accenti, e filtra per disciplina, area, pianeta, famiglia, tipo, livello, durata e stato di lettura. In fondo a ogni modulo la sezione «Lo stesso concetto altrove» propone fino a quattro moduli di altri pianeti che lavorano sugli stessi concetti, e sotto ogni esercizio il pulsante «Da rivedere» lo raccoglie nella scheda «Avanzamento».

## I percorsi tematici

Sedici percorsi tematici attraversano i pianeti seguendo un filo invece di una disciplina: da cinque a dieci tappe ciascuno, con il modulo e il motivo per cui occupa quel posto. Dieci percorsi, scritti con la 1.91.0, uniscono moduli di matematica e di fisica; sei, aggiunti con la 2.0.0, coprono la chimica e la biologia e il passaggio fra le due.

| Percorso | Disciplina | Tappe |
|---|---|---:|
| Dalla molla all'atomo | matematica e fisica | 8 |
| Dalla caduta alle orbite | matematica e fisica | 8 |
| Caso, informazione e calore | matematica e fisica | 8 |
| Misurare e fidarsi dei numeri | matematica e fisica | 8 |
| Crescere e decadere | matematica e fisica | 8 |
| Vettori, matrici e campi | matematica e fisica | 7 |
| Correnti, reti e risonanze | matematica e fisica | 8 |
| La luce, dai raggi alle frange | matematica e fisica | 8 |
| Energia, dalla rampa alla stella | fisica | 8 |
| Dalle stelle al Big Bang | fisica | 8 |
| Dall'atomo alla molecola | chimica | 8 |
| L'equilibrio e la sua rottura | chimica | 7 |
| Il calore e la velocità delle reazioni | chimica | 7 |
| Dalla chimica alla cellula | chimica e biologia | 7 |
| Il tempo della vita | biologia | 7 |
| Cercare la vita altrove | biologia | 8 |

Un percorso si apre dalla pagina PERCORSI o dalla biblioteca, e il pulsante ROTTA lo disegna sulla mappa della galassia come una rotta da percorrere tappa per tappa.

## Le regole che i test controllano

La guida editoriale è in `docs/didattica/GUIDA_MODULI.md` e `tests/didattica/moduli.test.mjs` controlla le regole misurabili con quattordici prove su tutti i pianeti.

| Regola | Soglia |
|---|---|
| Moduli per pianeta | almeno 17 |
| Parole per pianeta | almeno 22 000 |
| Autovalutazione | fra il 12 e il 18 per cento delle parole |
| Tipi diversi per pianeta | almeno 12 |
| Famiglie rappresentate | tutte e 6 |
| Moduli per livello | almeno 3 per ciascuno dei tre livelli |
| Capitoli di campo | esattamente 3, in testa, da almeno 1500 parole |
| Banca di problemi | una, in coda, con almeno 12 esercizi |
| Moduli che nominano il pianeta o la colonia | almeno 8 |
| Frasi ripetute fra pianeti | nessuna frase di almeno 40 caratteri |
| Concetti dei moduli | tutti dichiarati nella carta del pianeta |
| Segnaposti e calcoli | nessun `{{`, `NaN`, `undefined` o `Infinity` nel testo reso |
| Stile | nessuna lineetta lunga e nessuna costruzione contrapposta |
| Indice e documento | `content/moduli/index.json` e `docs/generati/MODULI.md` corrispondono ai file |

I controlli sullo stile nascono dalla guida editoriale, che vieta le lineette lunghe e un elenco di costruzioni a contrasto artificiale, riportate per esteso in `docs/didattica/GUIDA_MODULI.md`. Le stesse espressioni ricorrono nei testi generati da modelli linguistici, e il loro divieto tiene la prosa dei moduli vicina a quella di un manuale.

## Che cosa il programma non fa

Il programma scrive moduli e non sostituisce il percorso guidato dell'unità, che resta la via principale allo stesso argomento e si apre dalle quattro stazioni della base. I moduli sono attività autonome che lo affiancano, con un ordine suggerito e nessun vincolo: la biblioteca li lascia aprire in qualunque sequenza.

I numeri dei moduli vengono dalla carta d'identità del pianeta e dalla sua fisica, quindi descrivono un mondo immaginario con leggi reali. Dove un modulo riporta dati di una missione o di un esperimento terrestre, la fonte è citata in fondo; dove riporta dati della colonia, quei dati sono inventati e coerenti con il pianeta, e le fonti lo dichiarano nominando il registro della colonia.
