---
id: m01
titolo: La crescita esponenziale e il tempo di raddoppio
sottotitolo: Scissione binaria, tasso specifico e lettura semilogaritmica
tipo: capitolo
livello: base
minuti: 60
luogo: colonia
concetti: scissione binaria; tempo di raddoppio; tasso specifico di crescita; crescita esponenziale; scala semilogaritmica
fonti: J. R. Morris et al., Biology: How Life Works, 2ª ed., §46.1; registro delle colture di {{colonia}}; Libro della galassia, capitolo «Crescita delle popolazioni microbiche», sezione La crescita esponenziale
c-gr: g/9.81
c-dayh: dayH
---

{{colonia}} conta cellule ogni giorno, perché il trattamento dei reflui dipende da popolazioni mantenute in crescita attiva, e il registro delle colture apre con le grandezze che questo modulo definisce.

## La divisione e il raddoppio {#divisione}

| Elemento | Contenuto |
|---|---|
| modo di riproduzione | scissione binaria |
| risultato di una divisione | due cellule figlie |
| tempo di generazione | intervallo fra due divisioni successive |
| conseguenza su molte generazioni | popolazione proporzionale a una potenza di due |

La quarta riga contiene il fatto che rende la crescita microbica diversa da ogni altra: ogni cellula prodotta diventa a sua volta produttrice, quindi l'aumento è proporzionale alla popolazione già presente.

| Generazioni | Cellule a partire da una |
|---|---|
| 0 | 1 |
| 5 | 32 |
| 10 | 1 024 |
| 20 | 1 048 576 |
| 30 | 1 073 741 824 |

L'ultima riga supera il miliardo dopo trenta divisioni, e con un tempo di generazione di due ore questo corrisponde a sessanta ore, cioè a meno di un giorno e mezzo locale di {{dayh|2}} ore ciascuno.

## Le due forme della legge {#forme}

| Forma | Espressione | Quando si usa |
|---|---|---|
| per generazioni | $N=N_0 2^{t/g}$ | divisioni sincrone |
| continua | $N=N_0 e^{rt}$ | popolazione reale |
| relazione fra le due | $r=\ln 2/g$ | sempre |

La terza riga consente di passare da una grandezza all'altra, e il registro delle colture riporta entrambe perché il tempo di raddoppio si comunica più facilmente e il tasso specifico entra nelle equazioni.

| Tempo di raddoppio | Tasso specifico |
|---|---|
| 20 minuti | 2,10 all'ora |
| 1 ora | 0,693 |
| 2 ore | 0,347 |
| 24 ore | 0,0289 |

Le quattro righe coprono l'intervallo delle colture di laboratorio, e il programma lavora di norma intorno alla terza, con un tempo di raddoppio di due ore nei reattori del trattamento.

## La lettura semilogaritmica {#semilog}

| Grandezza in ascissa | Grandezza in ordinata | Forma della curva |
|---|---|---|
| tempo | numero di cellule | esponenziale, illeggibile su più decadi |
| tempo | logaritmo del numero di cellule | retta, con pendenza proporzionale al tasso |

La seconda riga descrive la rappresentazione che il programma usa sempre, perché una popolazione che passa da diecimila a un miliardo copre cinque decadi e su scala lineare mostra solo l'ultima.

| Grandezza ricavata dal grafico | Come si ottiene |
|---|---|
| tasso specifico | pendenza della retta moltiplicata per il logaritmo naturale di dieci |
| tempo di raddoppio | tempo in cui l'ordinata aumenta di 0,301 |
| inizio della fase esponenziale | punto in cui la curva diventa rettilinea |
| fine della fase esponenziale | punto in cui la curva si incurva |

La seconda riga offre il metodo più rapido per stimare il tempo di raddoppio a occhio, perché il logaritmo decimale di due vale 0,301 e basta misurare l'intervallo corrispondente a quel salto.

## Un conto sul reattore {#conto}

| Grandezza | Valore |
|---|---|
| popolazione iniziale dopo l'inoculo | 1,0×10⁴ cellule per millilitro |
| tasso specifico misurato | 0,35 all'ora |
| durata della fase esponenziale | 20 ore |
| popolazione finale calcolata | 1,10×10⁷ per millilitro |

L'ultima riga discende dalla legge continua con i valori delle tre righe precedenti, e il valore misurato nel reattore vale 9,4×10⁶, inferiore del quattordici per cento.

| Spiegazione dello scarto | Contributo |
|---|---|
| fase di latenza iniziale | circa 40 minuti |
| cellule inoculate non vitali | il 5 per cento |
| incertezza del conteggio su piastra | il 15 per cento |

La prima riga spiega gran parte della differenza, perché quaranta minuti di latenza corrispondono a un terzo di generazione e riducono la popolazione finale di un fattore 1,26.

## Perché il tasso conta più della biomassa {#tasso}

| Obiettivo del trattamento | Grandezza rilevante |
|---|---|
| degradare i reflui in arrivo | velocità di consumo del substrato |
| velocità di consumo | proporzionale alla biomassa attiva e al tasso |
| biomassa accumulata in fase stazionaria | elevata, con tasso prossimo a zero |
| scelta operativa | mantenere la coltura in fase esponenziale |

La terza riga descrive la condizione che il programma evita, perché una vasca piena di cellule ferme tratta meno refluo di una vasca meno popolata ma in crescita attiva.

| Condizione del reattore | Biomassa | Tasso | Refluo trattato al giorno locale |
|---|---|---|---|
| fase esponenziale controllata | 4,1×10⁶ per millilitro | 0,35 all'ora | 1 420 litri |
| fase stazionaria | 2,8×10⁸ | 0,01 | 310 litri |

L'ultima riga mostra una biomassa settanta volte maggiore e una capacità di trattamento quattro volte e mezzo inferiore, e Ismael Ouedraogo cita questo confronto ogni volta che qualcuno propone di lasciare riempire le vasche.

## Che cosa fissa il tempo di generazione {#fissa}

| Fattore | Effetto sul tempo di generazione |
|---|---|
| temperatura | minimo intorno all'ottimo, crescente ai due estremi |
| concentrazione del nutrimento limitante | decrescente fino alla saturazione |
| composizione del terreno | più breve con nutrienti già pronti |
| specie | intervallo da venti minuti a diversi giorni |
| storia precedente delle cellule | influisce sulla latenza invece che sul tasso |

L'ultima riga contiene una distinzione che il registro delle colture richiama spesso, perché una coltura proveniente da un digiuno prolungato parte più tardi senza crescere più lentamente una volta partita.

| Terreno del reattore | Tempo di generazione |
|---|---|
| refluo tal quale | 3,4 ore |
| refluo con aggiunta di azoto | 2,1 |
| refluo con azoto e fosforo | 1,9 |
| terreno ricco di laboratorio | 1,2 |

Le quattro righe coprono un fattore tre, e il programma lavora di norma con la seconda, perché l'aggiunta di fosforo costa più del guadagno che produce.

## Il limite del modello esponenziale {#limite}

| Ipotesi del modello | Verificata nel reattore |
|---|---|
| tasso costante nel tempo | solo durante la fase esponenziale |
| nutrimento illimitato | solo finché resta in eccesso |
| nessun accumulo di prodotti sfavorevoli | solo all'inizio |
| tutte le cellule capaci di dividersi | approssimativamente |

Le prime tre righe hanno in comune una scadenza: valgono per un intervallo limitato, e l'intero modulo descrive quell'intervallo.

| Durata della validità | Reattore del trattamento | Coltura di laboratorio |
|---|---|---|
| fase di latenza | da 30 a 60 minuti | da 20 a 40 minuti |
| fase esponenziale | da 18 a 24 ore | da 6 a 10 ore |
| inizio dello scostamento | intorno a 10⁷ cellule per millilitro | intorno a 10⁸ |

L'ultima riga differisce di un fattore dieci fra le due colonne, perché il refluo contiene meno nutrimento del terreno di laboratorio e la crescita si arresta prima.

## Il conteggio come parte della misura {#conteggio}

| Metodo | Che cosa conta | Tempo richiesto |
|---|---|---|
| conteggio su piastra | cellule capaci di formare colonie | da 1 a 2 giorni |
| conteggio al microscopio | tutte le cellule | 30 minuti |
| torbidità | biomassa complessiva | 2 minuti |
| citometria a flusso | cellule una alla volta | 10 minuti |

La terza riga descrive il metodo che il programma usa per seguire una curva in tempo reale, e le altre servono a tararlo, perché la torbidità misura biomassa invece di numero.

| Grandezza nel reattore | Conteggio su piastra | Torbidità convertita |
|---|---|---|
| inizio della fase esponenziale | 1,0×10⁴ | 1,2×10⁴ |
| metà | 3,1×10⁵ | 3,4×10⁵ |
| fine | 9,4×10⁶ | 1,4×10⁷ |

L'ultima riga mostra uno scarto del quarantanove per cento, superiore a quello delle righe precedenti, e Thorsen lo attribuisce alle cellule che hanno smesso di dividersi mantenendo volume e quindi torbidità.

## Il contenitore come condizione locale {#contenitore}

| Ambiente | Volume | Nutrimento disponibile |
|---|---|---|
| reattore del trattamento | 1 400 litri | refluo in arrivo, continuo |
| coltura discontinua di laboratorio | 0,25 litri | fissato all'inizio |
| vasca delle serre pressurizzate | 220 litri | reintegrato a ogni ciclo |
| galleria allagata della miniera | circa 9 000 metri cubi | minerali e materia organica residua |

L'ultima riga è l'unico ambiente di {{pianeta}} che il programma non ha progettato, e la sua capacità portante resta ignota perché il nutrimento proviene dall'alterazione delle rocce invece che da un'aggiunta misurabile.

| Conseguenza dell'assenza di atmosfera | Contenuto |
|---|---|
| nessuna popolazione all'aperto | la superficie è priva di acqua liquida |
| ogni coltura in volume chiuso | capacità portante calcolabile |
| contaminazione limitata ai contenitori | tranne nelle gallerie |

L'ultima riga contiene l'eccezione che motiva la sorveglianza, perché le gallerie hanno acqua liquida e temperatura moderata e costituiscono l'unico ambiente in cui una popolazione introdotta potrebbe crescere fuori dai contenitori.

## Il conto che nessuna coltura esegue {#conto-limite}

| Ipotesi | Valore |
|---|---|
| tempo di generazione | 20 minuti |
| durata | un giorno terrestre |
| generazioni | 72 |
| cellule a partire da una | 4,7×10²¹ |
| massa, a un picogrammo per cellula | circa 4 700 tonnellate |

L'ultima riga mostra l'esito di una crescita esponenziale mantenuta per un solo giorno, e il registro delle colture la riporta perché nessuna coltura si comporta così, mentre la legge che lo prevede è corretta.

| Fattore che arresta la crescita | Momento dell'intervento |
|---|---|
| esaurimento del nutrimento limitante | il più frequente nei reattori |
| accumulo di prodotti del metabolismo | nelle fermentazioni |
| esaurimento dell'accettore di elettroni | nelle vasche poco aerate |
| spazio disponibile | solo nelle colture su superficie solida |

La prima riga è il caso ordinario del trattamento, e il modulo sulla crescita logistica ne descrive la conseguenza quantitativa.

## Due grandezze da non confondere {#confondere}

| Grandezza | Che cosa descrive | Unità |
|---|---|---|
| tasso specifico di crescita | aumento relativo per unità di tempo | inverso del tempo |
| velocità di crescita | aumento assoluto per unità di tempo | cellule per unità di tempo |
| tempo di raddoppio | tempo per passare da una popolazione al suo doppio | tempo |

La seconda riga dipende dalla popolazione presente, mentre la prima e la terza ne sono indipendenti, e il registro delle colture richiede di indicare sempre quale delle tre si sta riportando.

| Esempio nel reattore | Popolazione | Tasso specifico | Velocità |
|---|---|---|---|
| inizio della fase esponenziale | 1,0×10⁴ | 0,35 all'ora | 3,5×10³ all'ora |
| metà | 3,1×10⁵ | 0,35 | 1,1×10⁵ |
| fine | 9,4×10⁶ | 0,35 | 3,3×10⁶ |

Le tre righe mostrano un tasso costante e una velocità che aumenta di tre ordini di grandezza, e questa è esattamente la proprietà che definisce la crescita esponenziale.

## Il ceppo dei reattori {#ceppo}

| Caratteristica | Valore |
|---|---|
| origine | coltura liofilizzata portata dalla spedizione |
| generazioni trascorse dall'arrivo | oltre quattromila |
| tasso massimo iniziale | 0,28 all'ora |
| tasso massimo attuale | 0,42 |
| interpretazione | selezione spontanea sul refluo locale |

La quarta riga eccede la terza del cinquanta per cento, e il registro delle colture attribuisce il miglioramento all'adattamento del ceppo invece che a modifiche del protocollo.

| Verifica dell'adattamento | Contenuto |
|---|---|
| coltura di riferimento conservata liofilizzata | tasso 0,28 all'ora |
| coltura attuale | 0,42 |
| coltura attuale su terreno di laboratorio standard | 0,44 |
| coltura di riferimento su terreno standard | 0,43 |

Le ultime due righe coincidono entro l'incertezza, e questo mostra che l'adattamento riguarda il refluo locale invece di un aumento generale della velocità di crescita.

## Domande {#esercizi}

::: esercizio Dal raddoppio al tasso [base]
Un organismo raddoppia ogni tre ore. Quanto vale il suo tasso specifico?
>>> soluzione
$r=\ln 2/g=0{,}693/3=0{,}231$ all'ora.
:::

::: esercizio Trenta generazioni [medio]
Perché trenta divisioni bastano a passare da una cellula a oltre un miliardo?
>>> soluzione
Perché la popolazione raddoppia a ogni generazione, quindi dopo trenta vale $2^{30}$, cioè circa 1,07 miliardi: la crescita è proporzionale alla popolazione già presente, e questo produce un aumento esponenziale invece che costante.
:::

::: esercizio Tasso e biomassa [avanzato]
Perché il trattamento dei reflui richiede una coltura in fase esponenziale invece di una vasca densa?
>>> soluzione
Perché la velocità di consumo del substrato è il prodotto della biomassa attiva per il tasso specifico. In fase stazionaria la biomassa è grande e il tasso quasi nullo, quindi il prodotto è piccolo; in fase esponenziale controllata la biomassa è settanta volte minore e il tasso trentacinque volte maggiore, e il risultato è una capacità di trattamento superiore di un fattore quattro e mezzo. Una vasca densa accumula cellule invece di lavoro svolto.
:::
