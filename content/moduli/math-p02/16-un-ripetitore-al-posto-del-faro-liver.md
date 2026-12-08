---
id: m16
titolo: Un ripetitore al posto del faro Liver
sottotitolo: Davanti alle rovine di un vecchio faro radio, la colonia discute dove installare un ripetitore per i luoghi abitati della valle; tre criteri che danno tre posizioni diverse, la mediana, la media e il centro dell'intervallo, il vincolo della portata che taglia le scelte possibili e la domanda su quale distanza debba contare di più
tipo: societa
livello: base
minuti: 30
luogo: sito:faro
concetti: mediana e media come scelte ottime; norme e distanze; regioni ammissibili e convessità; grandezze, unità e scale
fonti: Matematica di base, dispensa del corso, argomento avanzato P02 «Vettori, matrici, dati e vincoli», paragrafi «Tre modi di misurare lo stesso spostamento», «Una sede centrale: mediana oppure media» e «Il segmento che rimane dentro»; le posizioni e la portata del ripetitore sono di fantasia
---
## Le rovine del faro {#faro}

Il Pharus Liver guidava le navi della prima spedizione verso il luogo dove sarebbe sorta la colonia {{colonia}}. È crollato sei anni fa: la colonia aveva acceso il proprio faro, e nessuno lo ha più riparato. Dalla sua base alla colonia ci sono 1,5 km, che le onde radio percorrono in circa cinque milionesimi di secondo. Ora il consiglio della colonia deve decidere dove installare un ripetitore radio che colleghi i luoghi abitati della valle, e qualcuno propone di usare proprio le fondamenta del vecchio faro. Romilda Ferracuti porta la discussione in classe, con una cartina.

## I luoghi da collegare {#luoghi}

Per semplificare, la classe dispone i luoghi lungo la strada principale della valle, misurando la distanza dalla colonia in chilometri: la colonia a 0, le serre a 0,4, la miniera di ghiaccio a 1,3, l'avamposto delle meteoriti a 1,7 e la stazione meteorologica a 6,0. Fosca Benvenuti controlla che tutte le posizioni siano nella stessa unità e misurate dallo stesso punto, e osserva che le fondamenta del faro starebbero a 1,5 km.

Romilda chiede: dove conviene mettere il ripetitore? La classe scopre presto che la domanda è incompleta. Conviene secondo quale criterio?

## Tre criteri, tre posizioni {#criteri}

Il primo criterio rende minima la somma delle distanze dal ripetitore a tutti i luoghi, per esempio perché ogni collegamento costa in proporzione alla sua lunghezza. Come per la sede degli attrezzi delle serre, la posizione migliore è la mediana, il valore centrale dei dati ordinati: 1,3 km, alla miniera. La somma delle distanze vale $1{,}3+0{,}9+0+0{,}4+4{,}7=7{,}3$ km.

Il secondo criterio rende minima la somma dei quadrati delle distanze, perché la qualità del segnale peggiora più rapidamente della distanza. La posizione migliore è la media delle posizioni, $(0+0{,}4+1{,}3+1{,}7+6{,}0)/5=1{,}88$ km. La stazione lontana la attira verso di sé più di quanto attiri la mediana.

Il terzo criterio rende minima la distanza dal luogo più lontano, cioè la peggiore delle distanze, perché nessun luogo resti troppo isolato. La posizione migliore è il centro dell'intervallo occupato dai luoghi, $(0+6{,}0)/2=3{,}0$ km, dove la distanza massima è 3 km, per la colonia e per la stazione.

Fosca riconosce le tre norme del capitolo sulle serre: la somma dei valori assoluti, la somma dei quadrati e il massimo. Ognuna risponde a una domanda diversa, e nessuna è sbagliata. La scelta del criterio viene prima della matematica, e la matematica dice soltanto quale posizione corrisponde a ciascun criterio.

## Il vincolo della portata {#portata}

Lamberto Lucchesini aggiunge un'informazione tecnica: il ripetitore che la colonia possiede ha una portata di 3,5 km. Ogni luogo deve stare entro 3,5 km, e ciascuna di queste condizioni seleziona un intervallo di posizioni ammesse. Per la colonia, il ripetitore deve stare fra $-3{,}5$ e $3{,}5$; per la stazione, fra 2,5 e 9,5. L'intersezione di tutti gli intervalli, come l'intersezione dei semipiani nelle serre, è a sua volta un intervallo, convesso: fra 2,5 e 3,5 km.

La proposta del faro, a 1,5 km, cade fuori: dista 4,5 km dalla stazione, oltre la portata. Anche la mediana e la media sono fuori. Dentro l'intervallo ammesso, la somma delle distanze diminuisce avvicinandosi alla mediana, quindi la posizione migliore per il primo criterio diventa l'estremo più vicino, 2,5 km, con una somma di $2{,}5+2{,}1+1{,}2+0{,}8+3{,}5=10{,}1$ km. Il centro dell'intervallo, 3 km, resta ammesso.

Romilda ricorda che la classe ha messo i luoghi su una retta per semplicità. Sulla carta vera i luoghi sono sparsi nel piano, e i tre criteri restano gli stessi. La media diventa il baricentro delle posizioni, facile da calcolare. Il centro della distanza peggiore diventa il centro del cerchio più piccolo che contiene tutti i luoghi. Il punto che rende minima la somma delle distanze, invece, manca di una formula semplice e si trova con procedimenti approssimati. La scelta del criterio, osserva Fosca, decide anche quanto sarà difficile il calcolo.

## Se la stazione fosse più lontana {#sensibilita}

Agenore chiede che cosa succederebbe se la stazione meteorologica venisse spostata più a valle, a 7,0 km. La mediana resterebbe a 1,3 km, perché dipende soltanto dall'ordine dei luoghi, e la stazione resterebbe comunque l'ultima. La media salirebbe di 0,2 km, a 2,08 km. Il centro dell'intervallo si sposterebbe a 3,5 km. Il vincolo della portata cambierebbe di più: la stazione richiederebbe una posizione oltre 3,5 km, la colonia una posizione entro 3,5 km, e l'intersezione si ridurrebbe a un solo punto, 3,5 km, senza alcun margine.

Fosca prova con la stazione a 7,5 km. Le condizioni diventano «almeno 4,0» e «al più 3,5», e l'intersezione è vuota: nessuna posizione soddisfa tutti i vincoli. Romilda osserva che la regione ammessa può restringersi fino a sparire, e che in quel caso nessun criterio di preferenza può aiutare. Servono un ripetitore più potente oppure un secondo ripetitore, e la domanda cambia natura. Lamberto conclude che conviene calcolare anche questo: la distanza massima della stazione per cui il ripetitore attuale basta ancora è 7,0 km, il doppio della portata.

## Quale distanza conta di più {#chi}

La discussione in classe si accende. Fosca osserva che la stazione è automatica e nessuno vi abita, mentre nella colonia vive quasi tutta la popolazione: forse le distanze andrebbero pesate con il numero delle persone. Con pesi uguali alle persone, la mediana pesata cadrebbe nella colonia stessa, e la stazione resterebbe fuori portata. Agenore Mancinelli, che usa i dati della stazione per decidere quando i minatori possono lavorare all'aperto, ricorda che dalla stazione dipende la sicurezza di persone che non vi abitano.

Romilda propone di distinguere due tipi di richieste. Alcune sono vincoli: ogni luogo deve essere collegato, e la portata lo traduce in un intervallo. Altre sono preferenze fra le posizioni ammesse: la somma delle distanze, le persone servite, la distanza peggiore. I vincoli si decidono per primi, perché garantiscono ciò che la comunità considera irrinunciabile; le preferenze scelgono fra ciò che resta. Fosca nota che, in questo caso, i vincoli lasciano un intervallo di un solo chilometro, e che la discussione sulle preferenze riguarda ormai poche centinaia di metri.

## La decisione {#decisione}

Il consiglio della colonia sceglie la posizione di 3 km, al centro dell'intervallo ammesso. È meno conveniente per la somma delle distanze, e in cambio lascia a tutti i luoghi un margine di almeno 0,5 km dalla portata massima, utile se il ripetitore invecchiando perdesse potenza. Le fondamenta del faro Liver restano dove sono. Romilda chiede alla classe di scrivere la motivazione della scelta in una frase, e Fosca scrive: «Abbiamo scelto prima chi doveva essere collegato, poi quanto margine lasciare».

## Che cosa resta {#bilancio}

Dove mettere un servizio comune dipende dal criterio: la mediana rende minima la somma delle distanze, la media la somma dei quadrati, il centro dell'intervallo la distanza peggiore. Ogni criterio corrisponde a una norma e a un'idea diversa di ciò che conta. I vincoli, come una portata massima, tagliano l'insieme delle posizioni ammesse, che resta convesso, e la scelta migliore si cerca dentro di esso. Pesare le distanze con le persone, con i servizi o con la sicurezza è una decisione della comunità, che la matematica rende esplicita e confrontabile.

## Domande di controllo {#controllo}

::: esercizio Senza la stazione [base]
Se si collegassero soltanto i quattro luoghi a 0, 0,4, 1,3 e 1,7 km, quali posizioni darebbero i tre criteri?
>>> soluzione
La mediana è ogni punto fra 0,4 e 1,3 km, la media è $3{,}4/4=0{,}85$ km, il centro dell'intervallo è 0,85 km.
:::

::: esercizio La portata più corta [base]
Con una portata di 2,9 km e i cinque luoghi del modulo, esiste una posizione ammessa? Usa l'intersezione degli intervalli.
>>> soluzione
La colonia richiede una posizione fino a 2,9 km, la stazione da 3,1 km: l'intersezione è vuota. Nessuna posizione collega tutti i luoghi con un solo ripetitore.
:::

::: esercizio La somma delle distanze al faro [base]
Calcola la somma delle distanze dai cinque luoghi alla posizione del faro, a 1,5 km, e confrontala con quella della mediana.
>>> soluzione
$1{,}5+1{,}1+0{,}2+0{,}2+4{,}5=7{,}5$ km, appena più di 7,3 km della mediana; ma la stazione, a 4,5 km, resta fuori portata.
:::
