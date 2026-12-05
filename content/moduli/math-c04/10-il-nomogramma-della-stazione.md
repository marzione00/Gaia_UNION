---
id: m10
titolo: Il nomogramma della stazione
sottotitolo: Nella stazione meteorologica automatica una scheda plastificata permette di risolvere equazioni stendendo un righello fra due scale graduate; come funziona un nomogramma per le somme, come se ne costruisce uno per le equazioni di secondo grado e che cosa resta di uno strumento nato a fine Ottocento
tipo: strumento
livello: applica
minuti: 30
luogo: sito:stazione
concetti: formula risolutiva e discriminante; relazioni fra coefficienti e radici; sistemi lineari e posizione delle rette; equazioni lineari
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Il completamento del quadrato» e «Relazioni tra coefficienti e radici»; Maurice d'Ocagne, Procédé nouveau de calcul graphique, Annales des Ponts et Chaussées, 1884; Maurice d'Ocagne, Traité de nomographie, Parigi 1899
---
## Una scheda nella stazione {#scheda}

La Stazione meteorologica Camo lavora da sola: registra la temperatura al suolo, in media 87 gradi, e la pressione, 20,70 bar, e trasmette i dati a {{colonia}}. I tecnici la visitano una volta al mese. Ortensia Balestrieri e Livia Righini accompagnano la visita di dicembre, e nel cassetto del quadro di controllo Livia trova una scheda plastificata, ingiallita, coperta di scale graduate: rette parallele con numeri, una curva con altri numeri, e un righello trasparente legato con un cordino. Una nota dei primi tecnici spiega che serve per i conti quando il calcolatore della stazione è spento.

Ortensia riconosce un nomogramma, uno strumento di calcolo grafico che ebbe grande diffusione fra la fine dell'Ottocento e la metà del Novecento. Lo inventò l'ingegnere francese Maurice d'Ocagne, che nel 1884 pubblicò negli Annales des Ponts et Chaussées un nuovo procedimento di calcolo grafico e nel 1899 raccolse la teoria in un trattato. Il principio è sempre lo stesso: i valori noti si leggono su due scale, si stende un righello fra i due punti, e il risultato si legge dove il righello taglia una terza scala.

## Il nomogramma di una somma {#somma}

La prima parte della scheda risolve somme. Ci sono tre rette verticali parallele: la scala $A$ a sinistra, la scala $B$ a destra, la scala $C$ esattamente in mezzo. Su $A$ e $B$ i numeri sono segnati con la stessa spaziatura, per esempio un centimetro per grado. Su $C$ le tacche sono distanti mezzo centimetro per grado. Stendendo il righello dal valore $a$ su $A$ al valore $b$ su $B$, il punto in cui taglia $C$ ha un'altezza pari alla media delle altezze dei due estremi, perché sta a metà strada: è la proprietà del segmento che congiunge i punti medi dei lati obliqui di un trapezio. Con la scala dimezzata, quella media si legge come la somma $a+b$.

La stazione usa questa parte per un conto ricorrente. La temperatura di equilibrio radiativo del pianeta, quella che avrebbe senza atmosfera che trattiene il calore, è di 69 gradi; l'effetto serra la alza di 18. Livia stende il righello fra 69 sulla scala $A$ e 18 sulla scala $B$, e sulla scala centrale legge 87: la temperatura media al suolo. Se l'effetto serra cambiasse, lo stesso righello darebbe la nuova temperatura senza calcoli.

Il nomogramma della somma risolve anche l'equazione inversa. Per sapere quale effetto serra produrrebbe una temperatura al suolo di 95 gradi, si stende il righello fra 69 su $A$ e 95 su $C$, e lo si prolunga fino a $B$: si legge 26. La stessa figura risolve $69+x=95$, un'equazione lineare, senza trasformazioni algebriche. In generale un nomogramma rappresenta un'equazione in tre variabili, e risolve rispetto a quella che si sceglie di leggere.

## Il nomogramma di un'equazione di secondo grado {#secondo}

La seconda parte della scheda è più sorprendente. Due rette verticali portano i coefficienti $p$ e $q$ dell'equazione $z^2+pz+q=0$, la prima a sinistra con la scala di $p$, la seconda a destra con la scala di $q$. Fra le due corre una curva graduata con i valori di $z$. Per risolvere un'equazione si stende il righello fra il valore di $p$ e quello di $q$, e si leggono i numeri della curva nei punti dove il righello la taglia: sono le radici.

Ortensia spiega come è costruita la curva. Si pone la scala di $p$ sulla retta $x=0$, con il punto di valore $p$ all'altezza $y=p$, e la scala di $q$ sulla retta $x=1$, con il punto di valore $q$ all'altezza $y=q$. La retta che congiunge i due punti ha equazione $y=p+(q-p)\,x$. Si cerca, per ogni numero $z$, un punto $(x_z,y_z)$ che stia su quella retta proprio quando $z^2+pz+q=0$. Il calcolo porta a
$$x_z=\frac1{1+z},\qquad y_z=-\frac{z^2}{1+z},$$
per ogni $z$ diverso da $-1$. Infatti, sostituendo, la condizione di allineamento $y_z=p(1-x_z)+q\,x_z$ diventa, moltiplicata per $1+z$, l'equazione $-z^2=pz+q$, cioè $z^2+pz+q=0$. La curva si disegna una volta sola, calcolando i punti per molti valori di $z$, e poi serve per tutte le equazioni.

Livia prova con $z^2-5z+6=0$. Stende il righello fra $-5$ sulla scala di $p$ e $6$ sulla scala di $q$: taglia la curva nei punti segnati 2 e 3. Con $z^2-4z+4=0$ il righello sfiora la curva in un solo punto, segnato 2: il discriminante è nullo e la radice è doppia. Con $z^2+z+3=0$ il righello passa lontano dalla curva: nessuna radice reale, discriminante negativo. Il numero delle intersezioni fra una retta e una curva è un'immagine del segno del discriminante.

## Graduare la curva {#graduare}

Livia vuole capire come i primi tecnici abbiano disegnato la curva, e calcola qualche punto. Per $z=1$ si ha $x=1/2$ e $y=-1/2$; per $z=2$, $x=1/3$ e $y=-4/3$; per $z=3$, $x=1/4$ e $y=-9/4$. Al crescere di $z$ i punti si avvicinano alla scala di $p$ e scendono sempre più in basso. Per i valori negativi la curva sta dall'altra parte: con $z=-2$ si ha $x=-1$ e $y=4$, a sinistra della scala di $p$. Il valore $z=-1$ è escluso, perché annulla il denominatore. Una curva graduata si costruisce dunque punto per punto, con una tabella di valori, e una volta disegnata trasforma ogni equazione della famiglia in un gesto con il righello.

## Che cosa sa fare la scheda, e che cosa no {#limiti}

La precisione di un nomogramma dipende dalla grandezza del disegno e dalla cura della lettura: due o tre cifre significative, raramente di più. Ogni scheda vale per una sola equazione, o per una famiglia, e costruirla richiede un lavoro di calcolo molto maggiore di quello che fa risparmiare in una singola risoluzione. Il vantaggio stava nell'uso ripetuto: un ingegnere che doveva risolvere cento volte la stessa formula con dati diversi stendeva cento volte il righello, senza errori di calcolo. I nomogrammi furono usati per dimensionare tubazioni e travi, per la balistica, per la navigazione e per la medicina, finché i calcolatori elettronici li sostituirono quasi ovunque.

Restano due lezioni. La prima è che un'equazione in tre variabili si può pensare come una figura in cui ogni allineamento è una soluzione. La seconda è che uno strumento senza corrente continua a funzionare quando tutto il resto si spegne, e per questo i primi tecnici lo avevano lasciato nel cassetto.

Ortensia aggiunge che molti strumenti di oggi conservano l'idea del nomogramma senza mostrarla: un grafico con due scale e un cursore, sullo schermo di un tablet, fa ciò che faceva il righello sulla scheda plastificata.

## Domande di controllo {#controllo}

::: esercizio La scala dimezzata [medio]
Spiega perché, nel nomogramma della somma, la scala centrale deve avere tacche con metà della spaziatura delle scale laterali. Che cosa si leggerebbe se avesse la stessa spaziatura?
>>> soluzione
Il punto centrale del righello sta all'altezza media degli estremi, $(a+b)/2$ in centimetri. Perché quel punto porti il numero $a+b$, la scala centrale deve contare un'unità ogni mezzo centimetro. Con la stessa spaziatura delle laterali si leggerebbe la media $(a+b)/2$ invece della somma.
:::

::: esercizio Il righello e le radici [medio]
Usando le relazioni fra coefficienti e radici, prevedi dove il righello steso fra $p=-7$ e $q=10$ taglia la curva del nomogramma di secondo grado.
>>> soluzione
Le radici di $z^2-7z+10=0$ hanno somma 7 e prodotto 10: sono 2 e 5. Il righello taglia la curva nei punti segnati 2 e 5. Il discriminante, $49-40=9$, è positivo e conferma due intersezioni.
:::

::: esercizio Un punto della curva [medio]
Calcola le coordinate del punto della curva che porta il valore $z=1$, e verifica che il righello steso fra $p=-3$ e $q=2$ passa per quel punto.
>>> soluzione
Con $z=1$ si ha $x=1/2$ e $y=-1/2$. La retta fra $(0,-3)$ e $(1,2)$ ha equazione $y=-3+5x$, e per $x=1/2$ dà $y=-1/2$: il punto è sulla retta. Infatti 1 è radice di $z^2-3z+2=0$.
:::
