---
id: m04
titolo: Il sentiero fra i camini di Osda
sottotitolo: Un sentiero che serpeggia fra pinnacoli di roccia e incontra più volte lo stesso torrente diventa l'immagine del segno di un polinomio: uno zero semplice è un guado che porta sull'altra sponda, uno zero doppio un tratto che tocca l'acqua e torna indietro, uno zero triplo un guado lungo, e attraversare due volte nello stesso punto riporta sulla sponda di partenza
tipo: analogia
livello: base
minuti: 30
luogo: raro:camini
concetti: cambiamento di segno e parità della molteplicità; molteplicità di uno zero; zeri di un polinomio; tabella dei segni; grafico qualitativo di un polinomio
fonti: Matematica di base, dispensa del corso, approfondimento «Dagli zeri alla struttura di un polinomio», paragrafo «Molteplicità e cambiamento di segno», ed esercizi svolti A.01 e A.02
---
## I camini e il torrente {#camini}

Gli Obelisci Osda sono dodici pinnacoli di roccia tenera, alti fino a 21 m, ciascuno protetto da un cappello di roccia più dura. Dove il cappello resiste la colonna resta in piedi; dove è caduto, la colonna si è consumata ed è diventata un cono di detriti. Con la temperatura media di questo pianeta, l'acqua che gela nelle fessure le allarga ogni inverno. Fra i camini scorre un torrente tortuoso, e un sentiero segnato dai ricercatori dell'avamposto lo incontra più volte.

Graziella Ingrassia porta qui la classe di {{colonia}} per un motivo preciso. Ilde Vaccari, alla lezione sul fondale del porto, ha capito la regola della molteplicità e fatica a ricordarla: quando il grafico attraversa l'asse e quando lo tocca soltanto? Graziella propone di legarla a qualcosa che si possa percorrere a piedi.

## Le due sponde {#sponde}

Lungo il sentiero, che si percorre in una sola direzione, la classe annota a ogni passo da quale parte del torrente si trova: sulla sponda sinistra, guardando a valle, o sulla destra. Graziella chiede di dare un segno alle due sponde, più alla sinistra e meno alla destra, e di immaginare un numero che misura la distanza dal torrente con quel segno. Dove il sentiero tocca l'acqua il numero vale zero.

L'analogia traduce ogni parte del problema. La posizione lungo il sentiero corrisponde alla variabile $x$; il numero con il segno corrisponde al valore del polinomio $P(x)$; la sponda corrisponde al segno di $P$; i punti in cui il sentiero tocca l'acqua corrispondono agli zeri. Studiare il segno di un polinomio significa sapere, tratto per tratto, su quale sponda si cammina.

## Il guado, la svolta e il guado lungo {#zeri}

Il sentiero incontra il torrente in tre modi. Nel primo, un guado di pietre porta da una sponda all'altra: prima il sentiero era a sinistra, dopo è a destra. È lo zero semplice, dove il polinomio cambia segno. Nel secondo, il sentiero scende fino all'acqua, la sfiora, e risale sulla stessa sponda: il numero arriva a zero e torna positivo. È lo zero doppio, dove il polinomio si annulla senza cambiare segno. Nel terzo, il sentiero entra nel torrente e lo risale per qualche metro, camminando sulle pietre del letto, prima di uscire sulla sponda opposta: c'è un cambio di sponda, come nel guado, ma il sentiero resta a lungo vicino all'acqua. È lo zero triplo, dove il polinomio cambia segno e il grafico, vicino allo zero, si appiattisce sull'asse.

## Attraversare due volte {#parita}

Ilde chiede perché il doppio non cambi sponda. Graziella risponde con il sentiero: attraversare il torrente una volta porta sull'altra sponda, attraversarlo due volte riporta su quella di partenza. Uno zero doppio è come due guadi nello stesso punto: il fattore $(x-a)$ compare due volte, e ciascuna volta il suo segno cambia; due cambiamenti si annullano. Uno zero triplo è come tre guadi: due si annullano e il terzo resta, e alla fine la sponda è cambiata.

La regola che Ilde cercava è quindi una regola di parità. Con molteplicità dispari si cambia sponda, con molteplicità pari si torna sulla stessa. Per sapere da quale sponda si parte, basta guardare un tratto qualsiasi: in fondo al sentiero, molto lontano, la sponda è decisa dal termine principale.

## Una mappa da leggere {#mappa}

Graziella disegna sul taccuino una mappa per il polinomio $P(x)=(x+3)(x-1)^2(x-4)^3$. Il sentiero incontra il torrente in $-3$ con un guado semplice, in 1 con un tocco doppio, in 4 con un guado triplo. Il termine principale è $x^6$, positivo per $|x|$ grande: all'inizio del sentiero, molto a sinistra, e alla fine, molto a destra, si cammina sulla sponda del più. Ilde ricostruisce la sequenza da destra: oltre 4 sponda positiva; il guado triplo in 4 porta sulla negativa; il tocco doppio in 1 lascia sulla negativa; il guado semplice in $-3$ riporta sulla positiva. Il controllo con un valore, $P(0)=3\cdot1\cdot(-64)=-192$, conferma la sponda negativa fra $-3$ e 4.

La soluzione di $P(x)\le0$ si legge sulla mappa: tutti i tratti sulla sponda negativa, più i punti in cui il sentiero tocca l'acqua: $[-3;4]$. Il tocco in 1 cade dentro un tratto già negativo e non aggiunge nulla.

## Una seconda mappa {#seconda}

Prima di ripartire Graziella propone un sentiero più insidioso: $P(x)=-(x+2)^2(x-1)(x-5)$. Il termine principale è $-x^4$, negativo, e quindi agli estremi del sentiero si cammina sulla sponda del meno. Ilde procede da destra: oltre 5 sponda negativa; il guado semplice in 5 porta sulla positiva; il guado semplice in 1 riporta sulla negativa; il tocco doppio in $-2$ lascia sulla negativa. Il polinomio è positivo soltanto fra 1 e 5, e un valore conferma: $P(3)=-25\cdot2\cdot(-2)=100$. Ilde nota che il segno del coefficiente principale capovolge tutta la mappa, e che il tocco in $-2$ lascia, ancora una volta, sulla stessa sponda.

## Dove l'analogia cede {#limiti}

Ilde trova subito un primo limite. Un sentiero vero è incapace di attraversare due volte il torrente esattamente nello stesso punto: lo zero doppio è un'idealizzazione, perché un sentiero reale che scende all'acqua e risale ha un solo punto più basso, al posto di due guadi sovrapposti. L'analogia spiega la regola del segno, ma descrive male la forma: vicino a uno zero doppio il grafico di un polinomio è tangente all'asse, come una parabola sul suo vertice, e vicino a uno zero triplo si appiattisce in un modo preciso che il sentiero suggerisce soltanto.

Il secondo limite riguarda i valori. Il sentiero dice su quale sponda si cammina e tace sulla distanza dall'acqua; la tabella dei segni ha lo stesso limite, e per l'altezza della gobba fra due zeri servono altri calcoli. Infine il sentiero ha un inizio e una fine, mentre un polinomio è definito su tutta la retta: le sponde all'inizio e alla fine dell'analogia corrispondono al comportamento lontano, che il termine principale decide.

## Che cosa resta {#bilancio}

Il segno di un polinomio lungo la retta si può immaginare come la sponda su cui cammina chi segue un sentiero che incontra un torrente. Uno zero di molteplicità dispari porta sull'altra sponda, uno zero di molteplicità pari tocca l'acqua e lascia sulla stessa: attraversare due volte riporta al punto di partenza. La sponda iniziale e quella finale sono decise dal termine principale. L'analogia spiega il segno, e lascia ad altri strumenti la forma esatta del grafico e i valori. Prima di ripartire Ilde ripercorre il sentiero contando ad alta voce i guadi.

## Domande di controllo {#controllo}

::: esercizio La mappa di un polinomio [base]
Per $P(x)=(x+1)^2(x-2)$, indica su quale sponda si cammina nei tratti $x<-1$, $-1<x<2$ e $x>2$.
>>> soluzione
Il termine principale è $x^3$: a destra di 2 sponda positiva. Il guado semplice in 2 porta sulla negativa; il tocco doppio in $-1$ lascia sulla negativa. Segni: negativo per $x<-1$, negativo fra $-1$ e 2, positivo per $x>2$.
:::

::: esercizio Tre guadi [base]
Un polinomio ha zeri $-2$, con molteplicità 3, e 5, con molteplicità 1, e coefficiente principale positivo. Su quale sponda si trova per $x$ fra $-2$ e 5?
>>> soluzione
Grado 4, positivo agli estremi. A destra di 5 positivo; il guado in 5 porta sul negativo: fra $-2$ e 5 il polinomio è negativo. Il guado triplo in $-2$ riporta sul positivo a sinistra.
:::

::: esercizio Il tocco che conta [base]
Risolvi $(x-3)^2(x+1)\le0$ e indica il ruolo dello zero doppio.
>>> soluzione
Per $x\neq3$ il segno è quello di $x+1$, negativo o nullo per $x\le-1$. In $x=3$ il polinomio vale zero e soddisfa la disuguaglianza: soluzione $(-\infty;-1]\cup\{3\}$. Qui il tocco doppio aggiunge un punto isolato.
:::

::: esercizio Il coefficiente negativo [base]
Per $P(x)=-(x-3)(x+1)^2$, indica il segno nei tratti $x<-1$, $-1<x<3$ e $x>3$.
>>> soluzione
Grado 3, coefficiente principale negativo: a destra di 3 il segno è negativo. Il guado in 3 porta sul positivo; il tocco doppio in $-1$ lascia sul positivo. Segni: positivo per $x<-1$, positivo fra $-1$ e 3, negativo per $x>3$.
:::
