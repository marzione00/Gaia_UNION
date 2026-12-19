---
id: m16
titolo: Glossario delle biofirme
sottotitolo: Termini, relazioni e confusioni da evitare
tipo: glossario
livello: base
minuti: 45
luogo: minore:attrezzatura
concetti: biofirma; affidabilità; sopravvivenza; rilevabilità; falso positivo; falso negativo; anti-biofirma; rapporto di verosimiglianza
fonti: quaderno dei bacini di {{colonia}}, glossario di programma; Libro della galassia, capitolo «Biofirme e falsi positivi», sezione Glossario
c-albp: 100*albedo
---

Il deposito di attrezzatura accanto ai laboratori conserva la tavola dei termini, affissa sopra il banco degli analizzatori.

## I termini delle biofirme {#termini}

| Termine | Definizione |
|---|---|
| biofirma | oggetto, sostanza o configurazione che la vita produce e i processi senza vita producono con difficoltà assai maggiore |
| biofirma gassosa | gas accumulato nell'atmosfera per effetto del metabolismo |
| biofirma di superficie | caratteristica della luce riflessa dovuta a organismi |
| biofirma temporale | variazione regolare nel tempo legata a cicli biologici |
| affidabilità | proprietà di un gas che la vita produce in quantità irraggiungibili per i processi abiotici del pianeta |
| sopravvivenza | proprietà di un gas che si accumula fino a un'abbondanza misurabile |
| rilevabilità | proprietà di un gas con bande intense in un intervallo osservabile e libere da sovrapposizioni |
| anti-biofirma | segnale la cui presenza riduce la fiducia nella vita, come un disequilibrio sfruttabile e intatto |

L'ultima riga designa la categoria introdotta nel 2020, e il modulo sul disequilibrio ne riporta l'esempio marziano.

## I termini del bilancio {#bilancio}

| Termine | Definizione |
|---|---|
| tempo di vita | tempo in cui l'abbondanza di un gas si riduce di un fattore pari alla base dei logaritmi naturali in assenza di sorgenti |
| bilancio stazionario | condizione in cui la produzione uguaglia la distruzione |
| flusso | quantità di gas immessa nell'atmosfera per unità di tempo |
| disequilibrio chimico | scostamento della composizione dallo stato di equilibrio termodinamico |
| energia di Gibbs disponibile | differenza fra l'energia di Gibbs dello stato osservato e quella dello stato di equilibrio, per mole |
| autoinibizione | aumento del tempo di vita di un gas al crescere della propria abbondanza |

La sesta riga descrive il fenomeno che rende non lineare il bilancio del metano a grandi abbondanze.

## I termini della valutazione {#valutazione}

| Termine | Definizione |
|---|---|
| falso positivo | segnale che sembra biologico prodotto senza vita |
| falso negativo | pianeta abitato che non mostra biofirme riconoscibili |
| probabilità a priori | fiducia nell'ipotesi prima della misura |
| rapporto di verosimiglianza | rapporto fra la probabilità del dato con l'ipotesi e quella senza |
| significatività | numero di deviazioni standard con cui un segnale supera il rumore |
| dimero | coppia di molecole in collisione che assorbe, con intensità proporzionale al quadrato della pressione |

La quarta riga designa la grandezza che misura la forza di un indizio, e il modulo sul ponte ne riporta l'aritmetica.

## Le relazioni {#relazioni}

| Relazione | Espressione | Dove si usa |
|---|---|---|
| bilancio stazionario | $F=c/\tau$ | flusso necessario a mantenere un gas |
| avvicinamento allo stato stazionario | $c(t)=F\tau(1-\mathrm e^{-t/\tau})$ | tempi di risposta |
| tempo per il novanta per cento | $\tau\ln 10$ | memoria dell'atmosfera |
| teorema di Bayes in forma di rapporto | rapporto a posteriori uguale al rapporto a priori per il rapporto di verosimiglianza | combinazione di indizi |

L'ultima riga è la forma più comoda del teorema, perché più indizi indipendenti si combinano moltiplicando i rispettivi rapporti.

## I numeri da ricordare {#numeri}

| Grandezza | Terra | {{pianeta}} |
|---|---|---|
| metano | 1,95 parti per milione | 12 |
| tempo di vita del metano | 9,1 anni | 240 |
| flusso di metano | circa 600 milioni di tonnellate all'anno | circa 34 |
| ossigeno | 21 per cento | sotto una parte per milione |
| energia di Gibbs disponibile, sola atmosfera | 1,5 joule per mole | circa 4 |
| soglia di rilevazione adottata | cinque deviazioni standard | la stessa |

Le prime tre righe mostrano che un'atmosfera priva di ossigeno sostiene più metano con meno produzione, e il modulo di apertura ne spiega la ragione.

## Termini da non confondere {#confusioni}

| Primo termine | Secondo | Differenza |
|---|---|---|
| biofirma | prova della vita | la prima è un indizio da pesare |
| assenza di biofirme | assenza di vita | la prima vale solo in un contesto noto |
| disequilibrio | disequilibrio biologico | il primo può essere fotochimico |
| rilevazione | attribuzione | la seconda richiede di escludere le alternative |
| affidabilità | rilevabilità | la prima riguarda la sorgente, la seconda lo strumento |
| probabilità a priori | probabilità a posteriori | la seconda include il dato |

La quinta riga contiene la confusione più frequente nelle relazioni, perché un gas affidabile e non rilevabile resta inutile e viene talvolta presentato come promettente.

## Come la tavola è stata costruita {#costruzione}

La tavola è stata compilata nella seconda stagione e riorganizzata nella quarta, quando la sezione sulla valutazione è stata separata da quella sulle biofirme. La separazione riflette una distinzione che il programma considera fondamentale: i termini della prima sezione descrivono il mondo, cioè che cosa un pianeta contenga, mentre quelli della terza descrivono il ragionamento, cioè come si pesino le prove. Confonderli produce l'errore di trattare una probabilità come una proprietà dell'oggetto osservato.

| Sezione | Oggetto dei termini |
|---|---|
| biofirme | caratteristiche di un pianeta |
| bilancio | relazioni fra grandezze fisiche |
| valutazione | strumenti del ragionamento |

La terza riga contiene i termini che gli studenti faticano di più ad assimilare, perché richiedono di distinguere fra una grandezza misurata e una probabilità attribuita.

La tavola dei numeri, aggiunta nella terza stagione, affianca a ciascuna grandezza il valore terrestre e quello locale, e questa scelta ha una ragione didattica precisa. Gli studenti arrivano con l'idea implicita che i valori terrestri siano normali, e il confronto con un secondo pianeta abitato smentisce quell'idea, perché il metano locale è sei volte più abbondante, il suo flusso diciotto volte minore e l'ossigeno assente. Marcelo Figueroa chiede che le due colonne vengano lette insieme ogni volta che una grandezza viene citata.

La sezione delle confusioni è stata costruita dagli errori raccolti nelle relazioni, come nelle tavole degli altri programmi della colonia, e la sua quinta riga, quella fra affidabilità e rilevabilità, è stata aggiunta nella quarta stagione dopo che tre relazioni avevano presentato come promettenti gas affidabili e fuori dalla portata degli strumenti.

## Domande {#esercizi}

::: esercizio I tre requisiti [base]
Quali tre proprietà rendono utile una biofirma gassosa?
>>> soluzione
Affidabilità, cioè produzione biologica irraggiungibile per i processi abiotici; sopravvivenza, cioè accumulo fino a un'abbondanza misurabile; rilevabilità, cioè bande intense in un intervallo osservabile.
:::

::: esercizio Affidabilità e rilevabilità [medio]
Perché un gas affidabile può restare inutile?
>>> soluzione
Perché l'affidabilità riguarda la sorgente e la rilevabilità lo strumento: un gas prodotto soltanto dalla vita, con bande deboli oppure sovrapposte ad altre specie, resta fuori dalla portata degli strumenti e quindi privo di valore come indizio.
:::

::: esercizio Perché i numeri locali sono istruttivi [avanzato]
Che cosa insegna il confronto fra i valori terrestri e quelli locali?
>>> soluzione
Che le grandezze di una biofirma dipendono dall'intero sistema invece che dalla sola biosfera. Il metano locale è sei volte più abbondante di quello terrestre e viene prodotto da un flusso diciotto volte minore, perché il tempo di vita è ventisei volte maggiore in un'atmosfera priva di ossigeno. L'ossigeno, che sulla Terra costituisce la biofirma dominante, è qui assente malgrado la presenza della vita. L'energia di Gibbs disponibile è dello stesso ordine di quella della sola atmosfera terrestre e trentaquattro volte minore di quella marziana. Tre grandezze che sulla Terra indicano una biosfera danno qui esiti diversi, e la tavola serve a ricordarlo in ogni relazione.
:::

## Fonti {#fonti}

Quaderno dei bacini di {{colonia}}, glossario di programma. Libro della galassia, capitolo «Biofirme e falsi positivi», sezione Glossario.
