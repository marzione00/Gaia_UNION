---
id: m17
titolo: Relazione sulla massa atomica del magnesio
sottotitolo: Dalle correnti di ioni di uno spettro alle abbondanze isotopiche e alla massa media, con la consegna per la relazione e la griglia di valutazione
tipo: relazione
livello: approfondisci
minuti: 90
luogo: sito:abbandonato
concetti: spettrometria di massa; abbondanza isotopica; massa atomica media; isotopi; unità di massa atomica
fonti: J. Meija e altri, Isotopic compositions of the elements 2013 (IUPAC Technical Report), Pure and Applied Chemistry 88 (2016) 293-306; M. Wang e altri, The AME 2020 atomic mass evaluation, Chinese Physics C 45 (2021) 030003; JCGM 100:2008, Evaluation of measurement data. Guide to the expression of uncertainty in measurement, BIPM, 2008; Libro della galassia, capitolo «Atomi, isotopi e massa media», paragrafi «Lo spettrometro di massa» e «La massa atomica media»
c-i24: 157.3
c-i25: 20.03
c-i26: 22.11
c-r25: i25/i24*1.003
c-r26: i26/i24*1.006
c-s: 1+r25+r26
c-x24: 1/s*100
c-x25: r25/s*100
c-x26: r26/s*100
c-mm: (23.985042+r25*24.985837+r26*25.982593)/s
c-d1: (23.985042+r25*1.002*24.985837+r26*25.982593)/(1+r25*1.002+r26)
c-um: abs(d1-mm)*sqrt(2)
c-dev: (mm-24.305)*1000
---
## Il contesto {#contesto}

In un vecchio edificio abbandonato ai margini di {{colonia}}, che i primi coloni usavano come laboratorio prima che le cupole fossero pronte, Matteo Brizzi ha ritrovato un registro con una serie di misure di magnesio, fatte su un campione di olivina, il minerale verde dei basalti del pianeta. Il registro contiene le correnti di ioni misurate dallo spettrometro e i fattori di taratura del giorno, ma nessun calcolo. Ingrid Solheim propone di farne un esercizio di scrittura scientifica: ricavare dai dati grezzi le abbondanze dei tre isotopi del magnesio e la massa atomica media del campione, stimarne l'incertezza e confrontare il risultato con il valore di riferimento terrestre.

## I dati del registro {#dati}

| Massa | Corrente di ioni (pA) | Fattore di taratura |
|---:|---:|---:|
| 24 | {{i24|1}} | riferimento |
| 25 | {{i25|2}} | 1,003 |
| 26 | {{i26|2}} | 1,006 |

Le correnti di ioni sono proporzionali al numero di ioni di ciascun isotopo che arrivano al rivelatore. I fattori di taratura correggono la discriminazione dello strumento, cioè la sua tendenza a registrare gli ioni più pesanti con un'efficienza leggermente diversa da quelli leggeri. Sono stati ricavati lo stesso giorno misurando un materiale di riferimento con abbondanze certificate: il rapporto vero fra magnesio 25 e magnesio 24 è risultato 1,003 volte il rapporto misurato, quello fra magnesio 26 e magnesio 24 1,006 volte.

Le masse dei tre nuclidi, dalla valutazione internazionale delle masse atomiche, sono 23,985042, 24,985837 e 25,982593 unità.

## Il metodo {#metodo}

Il calcolo procede in tre passi. Prima si formano i rapporti fra le correnti degli isotopi minori e quella del magnesio 24, e li si moltiplica per i fattori di taratura:

$$R_{25} = \frac{I_{25}}{I_{24}}\,K_{25}, \qquad R_{26} = \frac{I_{26}}{I_{24}}\,K_{26} .$$

Poi si ricavano le abbondanze, che devono sommare a uno:

$$x_{24} = \frac{1}{1 + R_{25} + R_{26}}, \qquad x_{25} = R_{25}\,x_{24}, \qquad x_{26} = R_{26}\,x_{24} .$$

Infine la massa media è la somma delle masse pesate con le abbondanze. Con i dati del registro si ottengono rapporti di {{r25|5}} e {{r26|5}}, abbondanze del {{x24|2}}%, {{x25|2}}% e {{x26|2}}%, e una massa media di {{mm|4}} unità.

## Una stima dell'incertezza {#incertezza}

Il registro indica che ogni rapporto fra correnti è riproducibile entro circa lo 0,2%. Per vedere quanto pesa questa incertezza sulla massa media, si può ripetere il calcolo aumentando di 0,2% uno dei due rapporti e osservando di quanto cambia il risultato; aumentando $R_{25}$ la massa media passa a {{d1|5}}. Considerando che entrambi i rapporti sono incerti in modo simile e indipendente, l'incertezza sulla massa media risulta di circa {{um|5}} unità, cioè due decimillesimi. Il valore trovato differisce da quello di riferimento terrestre, 24,305, di circa {{dev|1}} millesimi di unità: una differenza maggiore dell'incertezza stimata.

## Quanto può variare il magnesio {#variazioni}

Per la discussione serve un ordine di grandezza. Nei materiali terrestri il rapporto fra magnesio 26 e magnesio 24 varia per effetto del frazionamento di qualche parte per mille al massimo, fra le acque, le rocce e gli organismi. Una variazione di una parte per mille di quel rapporto sposta la massa media di circa due decimillesimi di unità. Per spostarla di tre millesimi servirebbe un frazionamento di oltre dieci parti per mille, molto più grande di quanto si osservi nei basalti terrestri.

Esiste però un caso noto di anomalie più forti. In alcune inclusioni chiare di certi meteoriti, i minerali più antichi del sistema solare, il magnesio 26 è in eccesso perché vi è stato prodotto dal decadimento dell'alluminio 26, un isotopo radioattivo con un tempo di dimezzamento di circa settecentomila anni, presente all'inizio del sistema solare e oggi scomparso. Le anomalie, scoperte negli anni Settanta, sono la prova che l'alluminio 26 era ancora attivo quando quei minerali si formarono. Per un'olivina di un basalto di {{pianeta}}, formatasi molto dopo, anomalie simili sarebbero inattese: anche questo argomento suggerisce di cercare prima un errore nei dati.

## La consegna {#consegna}

Scrivi una relazione di circa tre pagine che contenga:

- uno scopo, formulato come domanda: la massa atomica media del magnesio di questa olivina coincide con quella terrestre?
- la descrizione del principio dello spettrometro di massa e del significato delle correnti di ioni, in mezza pagina al massimo;
- i dati grezzi e i fattori di taratura in una tabella, con le unità;
- il calcolo dei rapporti corretti, delle abbondanze e della massa media, con tutti i passaggi;
- la stima dell'incertezza della massa media, spiegando il metodo usato;
- una discussione della differenza fra il valore trovato e quello terrestre, che consideri almeno tre spiegazioni possibili: un errore nei fattori di taratura, un'incertezza sottostimata, una reale differenza di composizione isotopica del magnesio del pianeta;
- una conclusione che dica quale misura aggiuntiva permetterebbe di scegliere fra le spiegazioni.

## La griglia di valutazione {#griglia}

| Criterio | Che cosa si guarda | Punti |
|---|---|---:|
| Scopo e struttura | Domanda chiara, sezioni in ordine, testo leggibile da chi non ha visto il registro | 3 |
| Principio dello strumento | Spiegazione corretta e sintetica del legame fra corrente di ioni e abbondanza | 3 |
| Calcoli | Rapporti, abbondanze e massa media corretti e verificabili, con un numero di cifre coerente | 5 |
| Incertezza | Metodo dichiarato, risultato plausibile, distinzione fra incertezza casuale e correzione sistematica | 4 |
| Discussione | Almeno tre spiegazioni, ciascuna valutata con argomenti | 3 |
| Conclusione | Proposta di una misura che discrimini fra le spiegazioni | 2 |

Il totale è di venti punti. Ingrid aggiunge una nota per chi scrive: una differenza di tre millesimi di unità sulla massa del magnesio sarebbe un risultato scientificamente notevole, perché i processi naturali spostano le abbondanze del magnesio molto meno. Prima di sostenerla, una buona relazione deve aver escluso con cura le spiegazioni banali.

## Domande di controllo {#controllo}

::: esercizio Senza taratura [medio]
Ricalcola la massa media ignorando i fattori di taratura. Di quanto cambia il risultato? Che cosa dice questo sull'importanza della taratura?
>>> soluzione
Senza i fattori i rapporti sono circa 0,12734 e 0,14056, le abbondanze circa 78,87%, 10,04% e 11,09%, e la massa media circa 24,3070. La differenza rispetto al valore corretto, circa 1,3 millesimi di unità, è oltre sei volte l'incertezza casuale: senza taratura il risultato sarebbe dominato da un errore sistematico, che la ripetizione delle misure non rivelerebbe.
:::
