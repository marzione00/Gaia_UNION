---
id: m11
titolo: La camera pulita e il conteggio delle spore
sottotitolo: Filtri, sovrapressione e tamponi
tipo: strumento
livello: applica
minuti: 55
luogo: sito:stazione
concetti: camera pulita; carico biologico; sterilizzazione; protezione planetaria
fonti: registro della collezione di {{colonia}}, manuale della camera pulita; Libro della galassia, capitolo «Panspermia e protezione planetaria», sezione La protezione planetaria
c-albp: 100*albedo
c-gr: g/9.81
---

La stazione principale ospita la camera pulita, e la visita tecnica si tiene nel corridoio di osservazione che la affianca.

## Com'è fatta {#fatta}

| Elemento | Funzione |
|---|---|
| filtri ad alta efficienza | trattengono oltre il 99,97 per cento delle particelle di 0,3 micrometri |
| sovrapressione interna | impedisce l'ingresso di aria non filtrata |
| flusso laminare dall'alto | allontana le particelle sollevate dalle superfici |
| tute integrali con respirazione separata | isolano gli operatori |
| anticamera con doccia d'aria | rimuove le particelle dalle tute |

La seconda riga descrive il principio che distingue una camera pulita da una semplice stanza filtrata: la pressione interna supera quella esterna di una quindicina di pascal, quindi le perdite vanno verso l'esterno.

## Le classi di pulizia {#classi}

| Classe | Particelle di almeno 0,5 micrometri per metro cubo |
|---|---|
| ISO 5 | 3 520 |
| ISO 6 | 35 200 |
| ISO 7 | 352 000 |
| ISO 8 | 3 520 000 |
| aria ordinaria di un locale abitato | da 10 a 100 milioni |

La scala procede per fattori dieci, e l'ultima riga mostra che una camera ISO 7 contiene fra trenta e trecento volte meno particelle di una stanza ordinaria.

La camera della stazione è classificata ISO 7 nel volume principale e ISO 5 sotto le cappe a flusso laminare, dove avviene il montaggio delle parti destinate all'esterno dei velivoli. La classificazione va verificata ogni stagione con un contatore di particelle, perché le prestazioni dei filtri calano con l'accumulo.

## Il conteggio del carico biologico {#conteggio}

| Passo | Operazione |
|---|---|
| 1 | strofinare un tampone sterile su un'area nota, tipicamente 25 centimetri quadrati |
| 2 | immergere il tampone in acqua sterile e agitare |
| 3 | riscaldare la sospensione a 80 gradi per 15 minuti |
| 4 | distribuire su terreno di coltura e incubare 72 ore |
| 5 | contare le colonie e riportare al totale della superficie |

Il terzo passo costituisce la particolarità del metodo: il riscaldamento uccide le cellule vegetative e lascia le spore, quindi il conteggio misura le spore resistenti invece del totale dei microrganismi.

| Grandezza | Valore locale |
|---|---|
| punti campionati per velivolo | 40 |
| area complessiva campionata | 1 000 centimetri quadrati |
| superficie esterna del velivolo | 38 metri quadrati |
| frazione campionata | 0,26 per cento |
| requisito adottato | 30 spore in tutto |

La quarta riga definisce il problema statistico del metodo: il conteggio misura una frazione minima della superficie, e l'estrapolazione al totale introduce un'incertezza che domina il risultato.

## Il problema dell'estrapolazione {#estrapolazione}

Con quaranta tamponi su una superficie di trentotto metri quadrati, il conteggio misura una parte su quattrocento. Se i tamponi danno in tutto due colonie, la densità stimata vale 0,002 spore per centimetro quadrato e il totale sulla superficie vale 760 spore, assai sopra il requisito; se danno zero colonie, il totale stimato vale zero e l'incertezza resta enorme, perché un conteggio nullo su una frazione minima non esclude numeri elevati.

| Colonie contate sui 40 tamponi | Totale stimato | Limite superiore al 95 per cento |
|---|---|---|
| 0 | 0 | 1 140 |
| 1 | 380 | 1 800 |
| 2 | 760 | 2 390 |
| 5 | 1 900 | 3 990 |

La prima riga mostra il paradosso: un conteggio nullo è compatibile con oltre mille spore sulla superficie, quindi il requisito di trenta spore non si può verificare con il campionamento soltanto.

La soluzione adottata, come nelle missioni terrestri, combina il campionamento con la sterilizzazione a secco. Le parti esterne vengono riscaldate a 125 gradi per trenta ore, trattamento che riduce il carico biologico di almeno quattro ordini di grandezza, e il campionamento serve a verificare che il carico iniziale rientri nell'intervallo per cui quel fattore basta. Il requisito di trenta spore viene quindi garantito dal processo invece che dalla misura, e la misura ne verifica le condizioni di validità.

## La sterilizzazione a secco {#secco}

Il trattamento termico adottato segue la procedura messa a punto per i lander destinati a cercare la vita: centoventicinque gradi per trenta ore in atmosfera secca. La scelta del calore secco invece di quello umido dipende dai materiali, perché il vapore danneggia l'elettronica e le superfici ottiche, e la temperatura resta sotto il limite che le parti dei velivoli sopportano.

| Parametro | Valore | Motivo |
|---|---|---|
| temperatura | 125 gradi | sotto il limite dei materiali |
| durata | 30 ore | quattro ordini di grandezza di riduzione |
| umidità | sotto il 5 per cento | il calore secco non danneggia l'elettronica |
| tempo di riduzione di dieci volte a questa temperatura | circa 7 ore | misurato sui ceppi di prova |

L'ultima riga permette di calcolare la riduzione complessiva: trenta ore contengono poco più di quattro tempi di riduzione, quindi il carico scende di un fattore maggiore di diecimila.

Il parametro che governa il processo è il tempo di riduzione di dieci volte, che per le spore più resistenti dipende dalla temperatura in modo fortissimo. Un aumento di dieci gradi lo riduce di circa un fattore cinque, quindi a centotrentacinque gradi bastano sei ore per lo stesso effetto: la scelta dei centoventicinque gradi deriva dal compromesso fra durata del trattamento e sopportabilità dei materiali.

| Temperatura | Tempo di riduzione di dieci volte | Durata per quattro riduzioni |
|---|---|---|
| 105 gradi | 175 ore | 700 ore |
| 115 | 35 | 140 |
| 125 | 7 | 28 |
| 135 | 1,4 | 5,6 |

Le quattro righe coprono due ordini di grandezza su trenta gradi, e mostrano perché una variazione modesta della temperatura cambi completamente la durata del processo.

Oluwaseun Bamidele annota che la verifica del trattamento avviene con indicatori biologici: fiale contenenti un numero noto di spore di un ceppo di riferimento vengono collocate nei punti più freddi del forno e coltivate dopo il ciclo. Se nessuna fiala produce crescita, la riduzione richiesta è stata raggiunta nei punti sfavorevoli, quindi a maggior ragione altrove.

## Il flusso laminare {#laminare}

Il principio su cui una camera pulita funziona merita una descrizione fisica, perché la filtrazione dell'aria da sola non basterebbe. Le particelle che contano non arrivano in prevalenza dall'esterno, bensì vengono prodotte dentro la camera: gli operatori rilasciano scaglie di pelle e fibre, le attrezzature producono polvere di attrito, e i movimenti sollevano quanto si è depositato. Un ambiente filtrato con aria immobile accumulerebbe perciò particelle fino a raggiungere la concentrazione di una stanza ordinaria.

| Sorgente di particelle | Contributo tipico |
|---|---|
| operatore in tuta integrale, fermo | 100 particelle al minuto |
| operatore che si muove lentamente | 10 000 al minuto |
| operatore senza tuta, in camice | un milione al minuto |
| attrezzature in funzione | variabile, fino a 100 000 al minuto |

La differenza fra la prima e la terza riga spiega il costo delle tute integrali, che riducono di quattro ordini di grandezza la sorgente principale.

Il flusso laminare risolve il problema dell'accumulo trasportando le particelle verso l'uscita prima che si depositino. L'aria entra dall'alto attraverso un soffitto filtrante e scende con velocità di circa mezzo metro al secondo, uniforme su tutta la sezione, ed esce da griglie sul pavimento: ogni particella prodotta viene trascinata verso il basso e rimossa in pochi secondi invece di diffondersi per la stanza. La condizione per il funzionamento è che il flusso resti laminare, cioè privo di vortici, perché un vortice ricircola le particelle invece di rimuoverle.

| Grandezza del flusso | Valore | Conseguenza |
|---|---|---|
| velocità di discesa | 0,45 metri al secondo | ricambio completo in 8 secondi |
| numero di ricambi orari | 450 | diluizione continua |
| numero di Reynolds sulla sezione | sotto 2 000 | regime laminare |
| velocità massima per restare laminari | circa 0,6 metri al secondo | limite superiore del progetto |

La quarta riga spiega perché aumentare la velocità dell'aria oltre un certo valore peggiori le prestazioni invece di migliorarle, risultato controintuitivo che il manuale riporta in testa al capitolo sulla manutenzione.

Gli ostacoli al flusso costituiscono il problema pratico principale. Ogni oggetto posto sotto la cappa produce una scia a valle, dove il flusso si separa e ricircola, e in quella scia le particelle restano invece di uscire: il manuale prescrive quindi di non collocare mai un pezzo in lavorazione dietro un altro oggetto rispetto alla direzione del flusso. La stessa regola vale per gli operatori, le cui braccia devono restare a valle del pezzo, e per questa ragione le postazioni della camera della stazione sono disposte in modo che l'operatore lavori dall'alto invece che di lato.

| Errore di disposizione | Effetto misurato sulla concentrazione locale |
|---|---|
| pezzo dietro un contenitore | aumento di 20 volte |
| braccio dell'operatore sopra il pezzo | aumento di 50 volte |
| pezzo al bordo della cappa | aumento di 8 volte |
| disposizione corretta | concentrazione di riferimento |

Le prime due righe mostrano che un errore di disposizione annulla il vantaggio di una classe di pulizia, e Oluwaseun Bamidele le cita come la ragione per cui la formazione degli operatori conta più della qualità dei filtri.

## Domande {#esercizi}

::: esercizio La sovrapressione [base]
Perché la camera pulita è mantenuta a pressione maggiore di quella esterna?
>>> soluzione
Perché le perdite vadano verso l'esterno: con la pressione interna maggiore di una quindicina di pascal, l'aria non filtrata non può entrare dalle fessure.
:::

::: esercizio Il riscaldamento del tampone [medio]
Perché la sospensione viene riscaldata a 80 gradi prima della coltura?
>>> soluzione
Per uccidere le cellule vegetative e lasciare le spore: il conteggio misura così le spore resistenti, che sono la grandezza su cui i requisiti di protezione planetaria sono formulati.
:::

::: esercizio Perché il campionamento non basta [avanzato]
Perché il requisito di trenta spore non si verifica con i tamponi?
>>> soluzione
Perché quaranta tamponi coprono mille centimetri quadrati su una superficie di trentotto metri quadrati, cioè una parte su quattrocento, e l'estrapolazione moltiplica per quel fattore sia il conteggio sia la sua incertezza. Un conteggio nullo su quella frazione resta compatibile con oltre mille spore sulla superficie complessiva, quindi la misura non può dimostrare il rispetto di un requisito di trenta. La verifica viene allora affidata al processo: le parti esterne subiscono una sterilizzazione a secco a 125 gradi per trenta ore, che riduce il carico biologico di almeno quattro ordini di grandezza, e il campionamento serve a confermare che il carico prima del trattamento rientri nell'intervallo per cui quella riduzione è sufficiente.
:::

## Fonti {#fonti}

Registro della collezione di {{colonia}}, manuale della camera pulita. Libro della galassia, capitolo «Panspermia e protezione planetaria», sezione La protezione planetaria.
