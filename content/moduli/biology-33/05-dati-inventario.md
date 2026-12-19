---
id: m05
titolo: L'inventario dei gas locali
sottotitolo: Che cosa contiene l'atmosfera di un pianeta abitato senza ossigeno
tipo: dati
livello: applica
minuti: 55
luogo: sito:stazione
concetti: biofirma gassosa; tempo di vita; bilancio stazionario; anti-biofirma
fonti: quaderno dei bacini di {{colonia}}, tavole dell'inventario; Libro della galassia, capitolo «Biofirme e falsi positivi», sezioni Il bilancio di un gas e Il disequilibrio chimico
c-gr: g/9.81
c-albp: 100*albedo
c-co2p: 100*co2
---

La stazione di analisi sul bordo del cratere conserva le tavole dell'inventario atmosferico, aggiornate a ogni stagione.

## I componenti principali {#principali}

| Componente | Frazione in volume |
|---|---|
| anidride carbonica | {{co2p|1}} per cento |
| azoto molecolare | il resto, circa il 13,3 per cento |
| argon | 0,21 per cento |
| vapore acqueo | variabile, da 60 a 900 parti per milione |

La massa molare media risultante vale 41,8 grammi per mole, e l'altezza di scala 5,33 chilometri.

## Le specie minori {#minori}

| Specie | Abbondanza | Tempo di vita | Flusso necessario |
|---|---|---|---|
| metano | 12 parti per milione | circa 240 anni | 0,05 parti per milione all'anno |
| monossido di carbonio | 0,9 | circa 6 anni | 0,15 |
| idrogeno molecolare | 2,1 | circa 180 anni | 0,012 |
| protossido di azoto | 0,08 | circa 90 anni | 0,0009 |
| ossigeno molecolare | sotto 1 | non applicabile | nessuno |
| ozono | sotto il limite | non applicabile | nessuno |

La seconda riga merita attenzione: il monossido di carbonio ha un tempo di vita breve perché viene consumato dai microrganismi dei bacini, e senza quel consumo si accumulerebbe.

## Il monossido di carbonio come indizio {#monossido}

La fotolisi dell'anidride carbonica produce monossido di carbonio in continuo, e su un pianeta privo di consumatori quel gas si accumula fino ad abbondanze elevate, come accade su Marte. Su {{pianeta}} l'abbondanza resta a 0,9 parti per milione, valore basso rispetto alla produzione fotochimica stimata, e la differenza richiede un consumo.

| Grandezza | Valore |
|---|---|
| produzione fotochimica stimata | 0,15 parti per milione all'anno |
| abbondanza osservata | 0,9 parti per milione |
| tempo di vita che ne segue | circa 6 anni |
| tempo di vita puramente chimico stimato | oltre 300 anni |
| rapporto fra i due | oltre 50 |

L'ultima riga costituisce il dato più interessante dell'inventario: un consumo cinquanta volte più rapido della distruzione chimica richiede un processo che la chimica da sola non fornisce, e le misure sui sedimenti lo attribuiscono ai microrganismi.

Il risultato va letto insieme a quello del metano. Un pianeta con vulcanismo che emettesse metano emetterebbe anche monossido di carbonio, quindi l'atmosfera mostrerebbe entrambi in abbondanza; qui il metano è abbondante e il monossido di carbonio scarso, combinazione che corrisponde esattamente al criterio indicato nel 2022 da Maggie Thompson e collaboratori per riconoscere una biosfera senza ossigeno.

## Che cosa un osservatore lontano misurerebbe {#osservatore}

| Grandezza | Valore atteso | Rilevabilità |
|---|---|---|
| banda del metano a 3,3 micrometri | segnale di qualche parte per milione | difficile, molti transiti |
| banda del metano a 7,7 micrometri | simile | difficile |
| banda dell'anidride carbonica a 4,3 micrometri | satura | agevole |
| banda dell'anidride carbonica a 15 micrometri | satura | agevole |
| banda dell'ossigeno a 0,76 micrometri | assente | nessun segnale |
| banda dell'ozono a 9,6 micrometri | assente | nessun segnale |
| banda del monossido di carbonio a 4,7 micrometri | debolissima | fuori portata |

Le ultime tre righe compongono il problema: l'osservatore misurerebbe con facilità l'anidride carbonica, con difficoltà il metano, e resterebbe cieco al monossido di carbonio, cioè proprio alla grandezza che rende la combinazione diagnostica.

Il risultato ha un valore generale che il programma sottolinea nelle relazioni. Il criterio del metano con poco monossido di carbonio richiede la misura di due gas, uno abbondante e uno scarso, e la seconda misura è assai più difficile della prima: un limite superiore sul monossido di carbonio richiede una sensibilità maggiore di quella necessaria per una rilevazione del metano. L'applicazione pratica del criterio resta perciò fuori portata per i pianeti rocciosi temperati con gli strumenti attuali.

## Il confronto con la Terra {#confronto}

| Grandezza | Terra attuale | {{pianeta}} |
|---|---|---|
| ossigeno | 21 per cento | sotto una parte per milione |
| metano | 1,95 parti per milione | 12 |
| monossido di carbonio | circa 0,1 parti per milione | 0,9 |
| anidride carbonica | 0,042 per cento | {{co2p|1}} |
| ozono | presente | assente |
| vita presente | sì | sì |

L'ultima riga rende l'intera tavola un documento sul problema dei falsi negativi: due pianeti abitati con inventari atmosferici completamente diversi, e soltanto uno dei due riconoscibile con i criteri correnti.

## Come l'inventario viene costruito {#costruzione}

L'inventario poggia su tre tecniche di misura che si verificano a vicenda. La gascromatografia separa i componenti di un campione d'aria facendoli passare attraverso una colonna e ne misura le quantità con un rivelatore: fornisce abbondanze assolute con precisioni di qualche parte per cento per le specie sopra una parte per milione. La spettroscopia a infrarossi misura l'assorbimento in una cella di lunghezza nota e raggiunge specie assai più rare, con il vantaggio di identificare la molecola dalla posizione delle sue bande. La spettrometria di massa separa le specie per rapporto fra massa e carica e raggiunge le abbondanze minori, con l'inconveniente delle masse coincidenti.

| Tecnica | Soglia di rilevazione | Vantaggio |
|---|---|---|
| gascromatografia | circa 0,1 parti per milione | abbondanze assolute precise |
| spettroscopia a infrarossi | circa 0,01 | identificazione dalle bande |
| spettrometria di massa | circa 0,001 | sensibilità massima |

Il limite superiore sull'ossigeno, una parte per milione, viene dalla gascromatografia, e la stazione ha in programma di abbassarlo con la spettrometria di massa, che fornirebbe un limite cento volte più stringente.

Il limite sull'ossigeno merita una nota, perché la sua entità ha conseguenze sull'interpretazione. Una parte per milione di ossigeno corrisponde a una pressione parziale di 0,32 microbar, valore che esclude qualunque produzione fotosintetica apprezzabile e lascia aperta la possibilità di una produzione minima bilanciata da un consumo rapido. Abbassare il limite di due ordini di grandezza permetterebbe di distinguere fra l'assenza di fotosintesi ossigenica e la sua presenza in forma marginale.

| Scenario | Ossigeno atteso | Compatibile con il limite attuale? |
|---|---|---|
| nessuna fotosintesi ossigenica | sotto 0,001 parti per milione | sì |
| fotosintesi marginale con consumo rapido | fra 0,01 e 1 | sì |
| fotosintesi diffusa | per cento | no |

La seconda riga resta aperta, e il registro dei bacini la elenca fra le questioni che la stagione successiva dovrebbe chiudere.

## Le specie cercate senza esito {#senza-esito}

L'inventario comprende anche le specie cercate e non trovate, perché i limiti superiori costituiscono informazione quanto le rilevazioni. Il programma ne elenca sei, scelte fra le biofirme candidate discusse in letteratura, con i rispettivi limiti e le tecniche usate.

| Specie | Limite superiore | Tecnica |
|---|---|---|
| ossigeno molecolare | 1 parte per milione | gascromatografia |
| ozono | 0,003 | spettroscopia a infrarossi |
| solfuro di dimetile | 0,002 | spettrometria di massa |
| cloruro di metile | 0,005 | spettrometria di massa |
| fosfina | 0,001 | spettrometria di massa |
| ammoniaca | 0,02 | spettroscopia a infrarossi |

I limiti delle ultime quattro righe risultano assai più stringenti di quello sull'ossigeno, perché la spettrometria di massa raggiunge sensibilità maggiori della gascromatografia per le specie rare.

L'assenza del solfuro di dimetile merita una nota, perché la molecola è stata proposta come biofirma proprio per la scarsità di sorgenti abiotiche. Sulla Terra viene prodotta quasi soltanto dal fitoplancton marino, e su {{pianeta}} i tappeti microbici dei bacini ne producono quantità inferiori alla soglia degli strumenti, quindi il risultato mostra che una biofirma legata a un gruppo tassonomico specifico resta assente là dove quel gruppo manca, e che la sua assenza non dice nulla sulla presenza della vita.

| Biofirma | Legata a | Presente su {{pianeta}}? |
|---|---|---|
| ossigeno | fotosintesi ossigenica | no, il metabolismo manca |
| solfuro di dimetile | fitoplancton marino | no, il gruppo manca |
| metano | metanogenesi | sì, il metabolismo è presente |
| protossido di azoto | cicli microbici dell'azoto | in tracce, origine da stabilire |

La tavola rende visibile una caratteristica delle biofirme che il registro considera decisiva: ciascuna traccia un metabolismo particolare invece della vita in generale, e la sua assenza indica l'assenza di quel metabolismo.

## Domande {#esercizi}

::: esercizio Il monossido di carbonio [base]
Perché l'abbondanza del monossido di carbonio è considerata informativa?
>>> soluzione
Perché la fotolisi dell'anidride carbonica ne produce in continuo, e la sua scarsità richiede un consumo cinquanta volte più rapido della distruzione puramente chimica.
:::

::: esercizio La combinazione diagnostica [medio]
Quale combinazione di gas indica una biosfera senza ossigeno?
>>> soluzione
Molto metano, molta anidride carbonica e poco monossido di carbonio: i vulcani che emettono metano emettono anche monossido di carbonio, mentre i microrganismi lo consumano.
:::

::: esercizio Il criterio e la sua applicabilità [avanzato]
Perché il criterio del metano con poco monossido di carbonio resta difficile da applicare?
>>> soluzione
Perché richiede due misure di difficoltà assai diversa. La rilevazione del metano richiede di misurare una banda di un gas presente a dodici parti per milione, con un segnale di qualche parte per milione nello spettro di trasmissione, già al limite degli strumenti per un pianeta roccioso temperato. Il limite superiore sul monossido di carbonio richiede invece di escludere un gas presente a meno di una parte per milione, quindi una sensibilità superiore di un ordine di grandezza: su {{pianeta}} la banda a 4,7 micrometri resterebbe fuori portata. Il criterio resta quindi valido in linea di principio e inapplicabile in pratica, e la sua applicazione attende strumenti di generazione successiva.
:::

## Fonti {#fonti}

Quaderno dei bacini di {{colonia}}, tavole dell'inventario. Libro della galassia, capitolo «Biofirme e falsi positivi», sezioni Il bilancio di un gas e Il disequilibrio chimico.
