---
id: m01
titolo: La piazza ellittica della colonia
sottotitolo: Capitolo di base sulle figure lette con le coordinate, a partire dal progetto di una piazza e di tre pozzi in una città adattata; gli assi nascosti di una conica e la matrice simmetrica, il discriminante e il termine noto, le celle di Voronoi, la retta di Eulero, i punti razionali di una circonferenza e i punti all'infinito del piano proiettivo
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: coniche e forme quadratiche; celle di Voronoi; retta di Eulero; punti razionali sulle coniche; piano proiettivo e punti all'infinito
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», capitoli «Coordinate che rivelano una figura» e «Punti razionali e direzioni aggiunte al piano», paragrafi «Il termine misto indica assi nascosti», «La distanza disegna territori: le celle di Voronoi», «Tre centri allineati: la retta di Eulero», «Una retta razionale attraversa una conica» e «Le direzioni diventano punti all'infinito», e problemi AV-P06.01 e AV-P06.02; la piazza e i pozzi della colonia sono di fantasia
---
## Una piazza inclinata {#piazza}

La colonia {{colonia}} sta costruendo una piazza coperta fra quattro blocchi d'acciaio, e Ubaldo Tramontin, il topografo, ne ha disegnato il contorno. Nel file del progetto la piazza è descritta, nelle coordinate della griglia della città misurate in decametri, dall'equazione
$$5x^2+4xy+2y^2=9.$$
Domitilla Ciampolini porta la classe a vedere il cantiere e chiede che forma abbia la piazza. Gisella Frassinelli nota il termine $4xy$, che nelle ellissi dei libri di scuola non compare, e sospetta che la figura sia storta rispetto alla griglia.

Domitilla raccoglie la parte di secondo grado in una matrice simmetrica:
$$Q=\begin{pmatrix}5&2\\2&2\end{pmatrix},\qquad 5x^2+4xy+2y^2=\begin{pmatrix}x&y\end{pmatrix}Q\begin{pmatrix}x\\y\end{pmatrix}.$$
Il termine misto $4xy$ si divide in due contributi uguali, $2xy$ e $2yx$, che finiscono fuori dalla diagonale. La classe verifica che le direzioni $(2,1)$ e $(-1,2)$, perpendicolari fra loro, sono speciali: $Q$ moltiplica la prima per 6 e la seconda per 1. Sono gli autovettori della matrice, con autovalori 6 e 1. Dividendo i due vettori per la loro lunghezza, $\sqrt5$, si ottengono nuovi assi, e le coordinate lungo di essi sono
$$u=\frac{2x+y}{\sqrt5},\qquad v=\frac{-x+2y}{\sqrt5}.$$
Sostituendo e sviluppando, i termini misti si cancellano e resta $6u^2+v^2=9$. La piazza è un'ellisse con centro nell'origine, semiasse di $\sqrt{3/2}\approx1{,}22$ decametri nella direzione $(2,1)$ e semiasse di 3 decametri nella direzione $(-1,2)$: circa 12 metri per 30. Gisella osserva che il coefficiente più grande, 6, corrisponde al semiasse più corto: per tenere costante la somma, la coordinata che pesa di più può variare di meno. La rotazione degli assi conserva lunghezze e angoli, e quindi la piazza è davvero larga 24 metri e lunga 60; il termine misto diceva soltanto che la griglia della città è inclinata rispetto ai suoi assi. Per il preventivo della copertura serve l'area. Un'ellisse $\lambda u^2+\mu v^2=k$ ha semiassi $\sqrt{k/\lambda}$ e $\sqrt{k/\mu}$, e quindi area $\pi k/\sqrt{\lambda\mu}$. Il prodotto degli autovalori è il determinante di $Q$, $5\cdot2-2\cdot2=6$, e l'area si legge dalla matrice senza ruotare gli assi: $9\pi/\sqrt6\approx11{,}5$ decametri quadrati, circa 1150 metri quadrati. Ubaldo controlla con il prodotto dei semiassi, $\pi\cdot12{,}2\cdot30$ metri quadrati, e ottiene lo stesso numero.

## Il discriminante e il termine noto {#discriminante}

Ubaldo ha nel file altri progetti con equazioni di secondo grado, e la classe vuole un modo rapido per riconoscerli. Per l'equazione generale $Ax^2+Bxy+Cy^2+Dx+Ey+F=0$ il determinante della matrice della parte quadratica è $AC-B^2/4$, e il discriminante $B^2-4AC$ ne è un multiplo negativo. Se il determinante è positivo, i due autovalori hanno lo stesso segno; se è negativo, hanno segni opposti; se è zero, uno almeno è nullo. Da qui viene la classificazione in ellissi, iperboli e parabole.

Domitilla avverte che il discriminante descrive la parte quadratica e non basta a decidere la figura. I termini di primo grado si eliminano spostando l'origine nel centro, e dopo la rotazione restano due quadrati e una costante. Le equazioni $u^2+v^2=1$, $u^2+v^2=0$ e $u^2+v^2=-1$ hanno la stessa parte quadratica e lo stesso discriminante; la prima è una circonferenza, la seconda un solo punto, la terza nessun punto reale. La classe lo verifica su un progetto di aiuola, $x^2+4y^2-2x+8y+c=0$. Completando i quadrati si ottiene $(x-1)^2+4(y+1)^2=5-c$: con $c<5$ è un'ellisse di centro $(1,-1)$, con $c=5$ si riduce al centro, con $c>5$ non c'è aiuola. Il discriminante vale sempre $-16$. Quando il determinante è zero, dopo la rotazione resta un solo quadrato, $\lambda u^2+du+ev+f=0$: se $e$ è diverso da zero si ricava $v$ e si ottiene una parabola, altrimenti restano due rette parallele, una retta contata due volte oppure nessun punto.

## Territori attorno a tre pozzi {#voronoi}

La colonia preleva acqua dal sottosuolo con tre pozzi, che nelle coordinate di Ubaldo, ora in chilometri, stanno in $A=(-2,0)$, $B=(2,0)$ e $C=(0,3)$. Il regolamento assegna ogni punto del territorio al pozzo più vicino, per le riparazioni e le emergenze. Per due pozzi $P$ e $Q$, la condizione di essere più vicini a $P$ che a $Q$ si può elevare al quadrato, perché le distanze sono positive, e dopo aver cancellato il termine $|z|^2$ diventa una disuguaglianza di primo grado: un semipiano, delimitato dall'asse del segmento $PQ$.

Fra $A$ e $B$ la frontiera è la retta $x=0$. Fra $A$ e $C$ è la retta $4x+6y=5$, fra $B$ e $C$ la retta $-4x+6y=5$. Le tre frontiere si incontrano nel punto $V=(0,5/6)$, che dista allo stesso modo dai tre pozzi. Il territorio di ciascun pozzo è l'intersezione dei semipiani che lo favoriscono, e si chiama cella di Voronoi; è convessa, perché è intersezione di semipiani. Il territorio di $A$ è dato da $x\le0$ e $4x+6y\le5$, quello di $B$ da $x\ge0$ e $-4x+6y\le5$, quello di $C$ dalla regione superiore. I punti delle frontiere sono alla stessa distanza da due pozzi, e il regolamento deve stabilire una regola per i pareggi.

Gisella obietta che fra i pozzi c'è una mesa, e che nessuno la attraversa a piedi. Ubaldo conferma: le celle descrivono la distanza in linea d'aria, e se ostacoli o strade cambiano i tempi di percorrenza, le celle cambiano. Il diagramma traduce in geometria un'ipotesi, quella che la distanza euclidea sia il criterio giusto. Domitilla aggiunge un'osservazione utile per i calcoli. Nella distanza al quadrato $|z-P|^2=|z|^2-2P\cdot z+|P|^2$ il primo termine è lo stesso per tutti i pozzi; scegliere il pozzo più vicino equivale quindi a scegliere il più piccolo fra i valori delle funzioni di primo grado $-2P\cdot z+|P|^2$. Una divisione costruita con cerchi e distanze si riduce così a confronti fra piani, che un calcolatore esegue rapidamente anche con centinaia di centri.

## Tre centri sulla stessa retta {#eulero}

Il punto $V$ ha una proprietà notevole: è equidistante dai tre pozzi, quindi è il circocentro del triangolo $ABC$. Domitilla propone di confrontarlo con gli altri centri del triangolo. Il baricentro è la media dei vertici, $G=(0,1)$. L'ortocentro, intersezione delle altezze, si trova con l'altezza da $C$, cioè $x=0$, e con quella da $A$, perpendicolare a $BC$: è $H=(0,4/3)$. I tre punti stanno sulla retta $x=0$, e le distanze $OG=1/6$ e $GH=1/3$ sono in rapporto 1 a 2.

La simmetria del triangolo rende facile l'esempio, e Domitilla mostra che il fatto vale per ogni triangolo. Si prende come origine il circocentro $O$ e si indicano con $a$, $b$, $c$ i vettori dei vertici, tutti di lunghezza uguale al raggio $R$. Si considera il punto $H$ di vettore $h=a+b+c$. Il vettore da $A$ a $H$ è $b+c$, il lato $BC$ ha direzione $c-b$, e il loro prodotto scalare è $|c|^2-|b|^2=0$: $AH$ è perpendicolare a $BC$. Lo stesso calcolo vale per gli altri vertici, quindi $H$ è l'ortocentro. Il baricentro ha vettore $(a+b+c)/3$, cioè $h/3$. I tre punti sono allineati, sulla retta di Eulero, con $OG:GH=1:2$. Nel triangolo equilatero i tre centri coincidono e la retta non è determinata; viceversa, se circocentro e baricentro coincidono, il triangolo è equilatero. La formula dà anche una costruzione: noti il circocentro e il baricentro, l'ortocentro sta sulla semiretta da $O$ verso $G$, a distanza tripla di $OG$. Ubaldo la usa come controllo dei disegni: se l'ortocentro tracciato con le altezze cade lontano dal punto previsto, una delle tre costruzioni contiene un errore.

## Punti razionali su un cerchio {#razionali}

Gisella chiede quali punti della circonferenza $x^2+y^2=1$ abbiano coordinate razionali. Domitilla traccia la retta di pendenza $t$ per il punto $P=(-1,0)$, che incontra la circonferenza in un secondo punto
$$\left(\frac{1-t^2}{1+t^2},\ \frac{2t}{1+t^2}\right).$$
Se $t$ è razionale, il punto è razionale; viceversa ogni punto razionale diverso da $P$ dà una pendenza razionale $t=y/(x+1)$. Con $t=1/2$ si ottiene $(3/5,4/5)$, e moltiplicando per 5 il triangolo di lati 3, 4 e 5; con $t=2/3$ si ottiene $(5/13,12/13)$, e il triangolo di lati 5, 12 e 13. Il metodo funziona per ogni conica a coefficienti razionali di cui si conosca già un punto razionale. Il punto iniziale è una vera ipotesi: la circonferenza $x^2+y^2=3$ non ha punti razionali, perché togliendo i denominatori si avrebbe $a^2+b^2=3c^2$, e poiché i quadrati lasciano resto 0 o 1 nella divisione per 3, tre dividerebbe $a$, $b$ e poi $c$, contro la scelta di interi senza divisori comuni.

## Rette parallele che si incontrano {#proiettivo}

Nella parametrizzazione manca il punto $P$ stesso, che corrisponderebbe a una retta verticale, di pendenza infinita. Domitilla introduce le coordinate omogenee. Un punto del piano proiettivo è una terna $[X:Y:Z]$ con almeno un elemento diverso da zero, considerata uguale a ogni suo multiplo diverso da zero. Con $Z\ne0$ si divide per $Z$ e si ritrova il punto $(x,y)$; le terne con $Z=0$ sono punti all'infinito, uno per ogni direzione. La retta $ax+by+c=0$ diventa $aX+bY+cZ=0$, e due rette parallele si incontrano nel punto $[b:-a:0]$, che dipende dalla loro direzione: le strade parallele della griglia della città convergono in un unico punto all'infinito, come nei disegni in prospettiva.

Scrivendo la pendenza come rapporto $t=m/n$ e conservando la coppia $[m:n]$, la parametrizzazione diventa $[m:n]\mapsto[n^2-m^2:2mn:n^2+m^2]$, e per $n=0$ dà $[-1:0:1]$, proprio il punto $P$. Le coniche si distinguono anche per come incontrano la retta all'infinito: la circonferenza $X^2+Y^2=Z^2$ non ha punti reali all'infinito, l'iperbole $XY=Z^2$ ne ha due, nelle direzioni degli asintoti, la parabola $YZ=X^2$ uno solo. Gisella conclude che ellisse, iperbole e parabola sono la stessa curva vista da punti diversi, e Domitilla precisa: lo sono per le trasformazioni proiettive, che spostano la retta all'infinito; per le distanze euclidee restano diverse.

## Domande di controllo {#controllo}

::: esercizio Gli assi di un'altra aiuola [base]
Per $2x^2+2xy+2y^2=3$, scrivi la matrice $Q$ e verifica che le direzioni $(1,1)$ e $(1,-1)$ sono autovettori. Quali sono i semiassi?
>>> soluzione
$Q=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, che moltiplica $(1,1)$ per 3 e $(1,-1)$ per 1. Negli assi propri l'equazione è $3u^2+v^2=3$: semiasse 1 lungo $(1,1)$ e $\sqrt3$ lungo $(1,-1)$.
:::

::: esercizio Il confine fra due pozzi [base]
Trova l'equazione della frontiera fra i pozzi $(0,0)$ e $(4,2)$ e verifica che passa per il punto medio.
>>> soluzione
Dalla condizione $x^2+y^2=(x-4)^2+(y-2)^2$ si ottiene $8x+4y=20$, cioè $2x+y=5$. Il punto medio $(2,1)$ la soddisfa.
:::

::: esercizio Una retta di Eulero [medio]
Nel triangolo $A(0,0)$, $B(6,0)$, $C(0,8)$, trova circocentro, baricentro e ortocentro e verifica il rapporto $OG:GH$.
>>> soluzione
Il triangolo è rettangolo in $A$: l'ortocentro è $A$, il circocentro è il punto medio dell'ipotenusa, $O=(3,4)$, e il baricentro è $G=(2,8/3)$. Si ha $G-O=(-1,-4/3)$ e $H-G=(-2,-8/3)$, il doppio: $OG:GH=1:2$.
:::

::: esercizio Il punto di una pendenza [medio]
Usa la pendenza $t=2/5$ per trovare un punto razionale della circonferenza unitaria e la terna pitagorica corrispondente, poi ricostruisci $t$ dal punto.
>>> soluzione
$x=(1-4/25)/(1+4/25)=21/29$ e $y=(4/5)/(29/25)=20/29$. La terna è 20, 21, 29. Si ha $t=y/(x+1)=(20/29)/(50/29)=2/5$.
:::
