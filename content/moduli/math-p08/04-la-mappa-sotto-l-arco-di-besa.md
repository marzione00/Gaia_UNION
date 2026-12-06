---
id: m04
titolo: La mappa sotto l'arco di Besa
sottotitolo: Analogia fra una contrazione e una mappa stesa sul terreno che rappresenta; il punto della mappa che coincide con il luogo raffigurato, la sua ricerca per passi successivi, la rapidità della convergenza e le condizioni senza le quali l'immagine smette di funzionare
tipo: analogia
livello: base
minuti: 35
luogo: raro:arco
concetti: orbite e punti fissi; contrazioni e stime dell'errore; stabilità e derivata nel punto fisso
fonti: Matematica di base, dispensa del corso, argomento avanzato P08 «Iterazioni, stabilità e precisione numerica», paragrafi «Orbite, punti fissi e costruzione a ragnatela» e «Un intero intervallo che si contrae»; la mappa e le distanze sono di fantasia
---
## Una piana sotto l'arco {#arco}

L'arco di Besa si apre su una piana a qualche chilometro dalla colonia {{colonia}}: è largo 44 metri e alto 33, scavato dall'acqua e dal vento in uno strato di roccia tenera sotto uno più resistente. Sotto il proprio peso la roccia è compressa lungo la curva, e l'arco resiste finché la sua forma segue la linea delle spinte. Benvenuta Lazzarotto porta qui la classe con una mappa della piana, disegnata in scala 1 a 500 su un foglio di un metro per ottanta centimetri: il foglio rappresenta un rettangolo di terreno di 500 metri per 400, che contiene l'arco e i dintorni.

Benvenuta stende la mappa sul terreno, sotto l'arco, orientata in modo qualunque, e fa una domanda alla classe: esiste un punto della mappa che si trova esattamente sopra il punto del terreno che rappresenta?

## Una mappa è una contrazione {#contrazione}

Soravi, studente che viene dal {{villaggio}}, osserva che la domanda definisce una funzione. A ogni punto $x$ del rettangolo di terreno si associa il punto della mappa che lo rappresenta, e poi il punto del terreno che sta sotto quel punto della mappa; si chiami $g(x)$ questo secondo punto. Il punto cercato è un punto fisso di $g$. Benvenuta aggiunge due osservazioni. La prima: la mappa giace dentro il rettangolo che rappresenta, quindi $g$ manda il rettangolo in sé stesso. La seconda: due punti del terreno distanti $d$ sono rappresentati sulla mappa da due punti distanti $d/500$, e quindi
$$|g(x)-g(y)|=\frac1{500}|x-y|.$$
La funzione $g$ è una contrazione con fattore $q=1/500$. Il teorema delle contrazioni garantisce allora che esiste un solo punto fisso, e che lo si raggiunge da qualunque punto di partenza ripetendo $g$.

## Cercare il punto per passi {#ricerca}

La classe trasforma il teorema in una procedura. Soravi si mette in piedi accanto al pilastro sinistro dell'arco. Sulla mappa individua il punto che rappresenta la sua posizione e cammina fino al punto del terreno che si trova sotto di esso: è $g(x_0)$. Ripete l'operazione dalla nuova posizione e ottiene $g(x_1)$. Partendo da circa 30 metri dal punto cercato, dopo il primo passo si trova a circa 6 centimetri, dopo il secondo a circa un decimo di millimetro. Il terzo passo richiederebbe una precisione che la carta non possiede.

Benvenuta collega la procedura alle stime del capitolo sulle contrazioni. Dopo $n$ passi la distanza dal punto fisso è al massimo $q^n$ volte la distanza iniziale, e la stima a posteriori, con il fattore $q/(1-q)$, vale qui circa $1/499$: la distanza fra due posizioni successive, divisa per 499, è un limite garantito per l'errore. Con una mappa in scala 1 a 2, invece, il fattore di contrazione sarebbe $\frac12$, e ogni passo dimezzerebbe soltanto la distanza: per arrivare al centimetro partendo da 30 metri servirebbero dodici passi.

## La mappa dentro la mappa {#immagine}

Una compagna di Soravi propone un modo di vedere il punto senza camminare. La mappa rappresenta tutto il terreno, compresa la mappa stessa, che vi giace sopra; quindi sulla mappa dovrebbe comparire, in scala 1 a 500, un rettangolino che rappresenta la mappa. Quel rettangolino, a sua volta, contiene un rettangolino ancora più piccolo, e così via. I rettangoli annidati si restringono ogni volta di 500 volte e si stringono attorno a un solo punto: il punto fisso. Benvenuta riconosce nell'immagine l'argomento della dimostrazione: le immagini successive dell'intero rettangolo, $g(I)$, $g(g(I))$ e le seguenti, hanno dimensioni che decrescono come le potenze di $q$, e la loro intersezione contiene un solo punto.

Romualdo Pezzimenti, che accompagna la classe, aggiunge una variante. Se la mappa fosse stampata in scala 1 a 1, grande quanto il terreno e girata di un certo angolo, la funzione $g$ conserverebbe le distanze: sarebbe una rotazione, con un punto fisso nel centro di rotazione ma senza alcuna convergenza, perché ogni passo farebbe girare Soravi attorno a quel punto alla stessa distanza. Il fattore $q<1$ è ciò che produce l'avvicinamento.

## Dove l'immagine cede {#limiti}

Benvenuta elenca le condizioni che l'immagine nasconde. La prima riguarda il contenimento. Se la mappa venisse stesa in parte fuori dal rettangolo che rappresenta, per esempio al di là di una scarpata ai margini della piana, alcuni punti della mappa starebbero sopra terreno non rappresentato, e la funzione $g$ non sarebbe più definita ovunque. Il punto fisso potrebbe cadere fuori dalla mappa. È la richiesta che una funzione mandi l'intervallo in sé stesso.

La seconda riguarda la regolarità del terreno. La piana non è perfettamente piatta, e una mappa disegnata in proiezione orizzontale rappresenta le distanze lungo i pendii con una scala leggermente diversa. Finché le deformazioni sono piccole, il fattore di contrazione resta vicino a $1/500$, e il teorema vale con un $q$ un po' diverso. Se la mappa fosse spiegazzata, alcuni tratti si piegherebbero su altri: un punto fisso esisterebbe ancora per un teorema più generale, quello di Brouwer, ma potrebbe essere più di uno, e la procedura per passi perderebbe la garanzia di convergenza.

La terza riguarda la precisione. La carta ha uno spessore, il disegno ha tratti larghi qualche decimo di millimetro, e Soravi individua le posizioni sulla mappa con un errore di qualche millimetro. Dopo due passi l'errore dovuto alla procedura è più piccolo degli errori della misura, e continuare a iterare non migliora il risultato. Romualdo osserva che lo stesso accade nei calcolatori: quando l'errore della contrazione scende sotto quello degli arrotondamenti, altri passi sono inutili.

## Che cosa resta {#bilancio}

La mappa stesa sul terreno rende concreto il teorema delle contrazioni: un unico punto fisso, raggiungibile da ogni posizione iniziale, con un errore che si riduce a ogni passo del fattore di scala. Le condizioni che rendono valida l'immagine, una mappa interamente dentro il territorio, una scala uniforme e minore di uno, una precisione sufficiente, corrispondono alle ipotesi del teorema: una funzione che manda un insieme chiuso in sé stesso, un fattore di contrazione minore di uno e un'aritmetica capace di rappresentare le distanze in gioco.

## Domande di controllo {#controllo}

::: esercizio Una mappa più grande [base]
Con una mappa in scala 1 a 100 e una posizione iniziale a 40 metri dal punto fisso, a quale distanza ci si trova dopo uno e dopo due passi?
>>> soluzione
Dopo un passo a 40 centimetri, dopo due a 4 millimetri.
:::

::: esercizio La stima a posteriori [base]
Con la scala 1 a 500, due posizioni successive distano 12 centimetri. Quale errore massimo garantisce la stima a posteriori?
>>> soluzione
Il fattore è $q/(1-q)=1/499$, quindi l'errore è al massimo $12/499\approx0{,}024$ centimetri, circa un quarto di millimetro.
:::

::: esercizio Quanti passi con una scala modesta [medio]
Con una mappa in scala 1 a 3 e una posizione iniziale a 27 metri dal punto fisso, quanti passi servono per arrivare a meno di un centimetro?
>>> soluzione
Dopo $n$ passi la distanza è $27/3^n$ metri. Serve $3^n>2700$; poiché $3^7=2187$ e $3^8=6561$, servono 8 passi.
:::
