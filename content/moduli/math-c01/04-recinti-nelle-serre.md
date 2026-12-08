---
id: m04
titolo: Recinti nelle serre
sottotitolo: Analogia guidata fra i bancali di una serra della colonia, dove le piante sono raggruppate in recinti che si sovrappongono, per vedere insiemi, intersezioni, unioni e implicazioni come regioni di un disegno e per capire in quali punti l'immagine del recinto smette di funzionare
tipo: analogia
livello: base
minuti: 25
luogo: sito:serre
concetti: insiemi e intervalli; unione, intersezione e differenza; condizioni necessarie e sufficienti
fonti: Matematica di base, dispensa del corso, capitolo «Linguaggio e ragionamento matematico», paragrafi «Insiemi e intervalli» e «Una conclusione deve seguire dalle ipotesi»; J. Venn, On the Diagrammatic and Mechanical Representation of Propositions and Reasonings, Philosophical Magazine 10, 1880
---
## I bancali delle Domus vitreae Verri {#bancali}

Nelle Domus vitreae Verri quattro coltivatori producono una parte del cibo di {{colonia}}. La stella, di tipo K, dà a questa distanza circa la metà dell'energia che la Terra riceve dal Sole, e file di lampade rosse e blu integrano la luce che manca. Cristoforo Zanardi, il più anziano dei coltivatori, organizza i bancali con cordini colorati tesi fra paletti: un cordino rosso delimita le piante che hanno bisogno di luce supplementare, un cordino blu quelle che ricevono acqua arricchita di sali. I due recinti si sovrappongono in un angolo della serra.

Matilde Ferrabosco porta lì la classe per una lezione sugli insiemi, e Cristoforo si presta volentieri. «Il recinto rosso è un insieme», dice Matilde, «e ogni pianta dentro il cordino ne è un elemento». Per un'ora la serra diventa un diagramma.

## Dove l'immagine funziona {#funziona}

Un insieme è una collezione di oggetti ben definita: per ogni oggetto deve essere possibile dire se appartiene o no all'insieme. Il recinto lo rende visibile, perché una pianta è dentro il cordino oppure fuori. Chiamiamo $L$ l'insieme delle piante con luce supplementare e $S$ quello delle piante con acqua salina.

L'angolo dove i cordini si sovrappongono contiene le piante che hanno entrambe le cure: è l'intersezione $L\cap S$. Tutte le piante racchiuse da almeno un cordino formano l'unione $L\cup S$. Le piante dentro il cordino rosso e fuori dal blu formano la differenza $L\setminus S$. Le piante della serra fuori da entrambi i cordini formano il complementare dell'unione rispetto all'insieme di tutte le piante della serra, che in questo contesto fa da universo.

Il disegno rende evidenti alcune proprietà che altrimenti richiederebbero un ragionamento. Le piante fuori dall'unione sono esattamente quelle fuori dal rosso e fuori dal blu; quelle fuori dall'intersezione sono quelle fuori dal rosso oppure fuori dal blu. Sono le due leggi di De Morgan per gli insiemi:
$$\overline{L\cup S}=\overline{L}\cap\overline{S},\qquad \overline{L\cap S}=\overline{L}\cup\overline{S}.$$
Dario Pescarolo le verifica contando: nella serra ci sono 120 piante, 45 nel recinto rosso, 38 nel blu, 12 nell'angolo comune. Nell'unione ce ne sono $45+38-12=71$, perché le 12 piante comuni sarebbero altrimenti contate due volte, e fuori da entrambi i recinti ne restano $120-71=49$.

Questo tipo di disegno, con regioni chiuse che si sovrappongono, porta il nome del logico inglese John Venn, che lo propose in un articolo del 1880, anche se disegni simili erano stati usati prima da Leonhard Euler.

## Recinti dentro recinti {#inclusione}

Cristoforo ha teso un terzo cordino, verde, attorno alle piantine di un mese: tutte ricevono luce supplementare, e il cordino verde sta interamente dentro il rosso. Matilde usa questo recinto per tradurre in immagine l'implicazione. «Se una pianta è nel recinto verde, allora è nel recinto rosso»: l'inclusione $V\subseteq L$ è la forma insiemistica dell'implicazione «essere una piantina di un mese implica ricevere luce supplementare».

Il disegno mostra subito quali conclusioni sono lecite. Una pianta nel verde è certamente nel rosso: la condizione «essere nel verde» è sufficiente per «essere nel rosso». Una pianta fuori dal rosso è certamente fuori dal verde: è la contronominale. Una pianta nel rosso, invece, può stare fuori dal verde, perché il rosso è più grande: essere nel rosso è necessario per essere nel verde, e insufficiente. Due recinti con lo stesso bordo rappresenterebbero due insiemi uguali, e allora ciascuna condizione sarebbe necessaria e sufficiente per l'altra.

## Tre recinti e otto zone {#tre}

Cristoforo aggiunge un terzo cordino, giallo, per le piante trattate con un fertilizzante sperimentale. Ora i recinti sono tre, e la serra si divide in otto zone: le piante possono stare dentro o fuori da ciascun recinto, e $2\cdot2\cdot2=8$. Ogni zona corrisponde a una riga di una tavola di verità con tre proposizioni, e il diagramma con tre cerchi sovrapposti è disegnato proprio in modo da mostrarle tutte, comprese quella centrale, dove i tre recinti si sovrappongono, e quella esterna.

Contare le piante nell'unione dei tre recinti richiede una correzione più elaborata. Sommando le piante dei tre recinti, quelle che stanno in due recinti vengono contate due volte, e quelle che stanno in tutti e tre tre volte. Si sottraggono allora le tre intersezioni a due a due, ma così le piante della zona centrale vengono sottratte tre volte, e devono essere aggiunte di nuovo una volta:
$$|L\cup S\cup G|=|L|+|S|+|G|-|L\cap S|-|L\cap G|-|S\cap G|+|L\cap S\cap G|.$$
È il principio di inclusione ed esclusione, e si generalizza a un numero qualsiasi di insiemi, alternando somme e sottrazioni. Il capitolo sulla combinatoria lo usa per contare configurazioni che soddisfano più condizioni insieme.

## Dove l'immagine smette di funzionare {#limiti}

L'analogia ha punti deboli, e Matilde chiede alla classe di trovarli.

Il primo riguarda il bordo. Un cordino ha uno spessore, e una pianta appoggiata proprio sul cordino crea una discussione. In matematica il bordo di un intervallo è un numero preciso, e la convenzione decide: $[2,5]$ contiene i suoi estremi, $(2,5)$ li esclude. Nessun cordino reale distingue fra un recinto chiuso e uno aperto, mentre la retta dei numeri lo fa con un pallino pieno o vuoto.

Il secondo riguarda il numero degli elementi. Una serra contiene un numero finito di piante, che si possono contare. Un intervallo di numeri reali ne contiene infiniti, e fra due elementi qualsiasi ne esistono sempre altri. Il conteggio di Dario, con le 12 piante comuni sottratte una volta, funziona per insiemi finiti; per gli intervalli si confrontano lunghezze, e la lunghezza di un singolo punto è zero.

Il terzo riguarda l'insieme vuoto. Un recinto che non contiene piante è soltanto un cordino teso sul terreno, e qualcuno potrebbe dire che non esiste. In matematica l'insieme vuoto $\varnothing$ è un insieme a pieno titolo, e serve: l'intersezione di due insiemi disgiunti è vuota, e un'equazione senza soluzioni ha come insieme soluzione $\varnothing$.

Il quarto riguarda gli elementi stessi. Una pianta occupa una sola serra alla volta, mentre un numero appartiene contemporaneamente a moltissimi insiemi: 6 è pari, è multiplo di 3, è un naturale, è un reale. Gli insiemi matematici sono descrizioni di proprietà, più che luoghi fisici che si escludono a vicenda.

## Che cosa resta {#bilancio}

L'immagine del recinto aiuta a ricordare le operazioni fondamentali: l'intersezione come zona comune, l'unione come territorio complessivo, la differenza come parte riservata, l'inclusione come recinto dentro un altro recinto, cioè come implicazione. Smette di funzionare sui bordi, che in matematica sono decisi da una convenzione precisa; sugli insiemi infiniti, dove si misura invece di contare; sull'insieme vuoto, che è un oggetto legittimo; sull'appartenenza multipla, che per i numeri è la regola. Cristoforo, alla fine della lezione, toglie il cordino verde: le piantine sono cresciute, e il loro insieme è diventato vuoto.

## Domande di controllo {#controllo}

::: esercizio Contare con i recinti [base]
In una serra di 90 piante, 34 ricevono luce supplementare, 29 acqua salina, e 41 non ricevono nessuna delle due cure. Quante piante ricevono entrambe le cure?
>>> soluzione
Le piante nell'unione sono $90-41=49$. Da $34+29-x=49$ si ricava $x=14$. Chi somma $34+29=63$ e conclude che le piante comuni sono $63-49=14$ fa lo stesso conto in un altro ordine; chi dimentica di sottrarre le piante fuori dai recinti ottiene un valore negativo, segno di un errore.
:::

::: esercizio Recinti e implicazioni [base]
Il recinto verde sta dentro il rosso. Una pianta è fuori dal verde: che cosa si può dire della sua appartenenza al rosso?
>>> soluzione
Nulla di certo: può essere nel rosso, nella parte che non contiene il verde, oppure fuori da entrambi. Concludere che è fuori dal rosso significa usare la contraria dell'implicazione, che non è equivalente all'implicazione stessa.
:::
