---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, da un'ellisse che può sparire a un tetraedro che non coincide con il suo specchio, passando per un confine fra due centri, un punto di fuga, un punto di una curva di Bézier, le orbite di un triangolo, una terna pitagorica, una somma su una cubica, uno scambio di chiavi, un raccordo, la retta di Eulero, una trasformazione del semipiano, distanze iperboliche, un poliedro e il fiocco di Koch
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: coniche e forme quadratiche; celle di Voronoi; retta di Eulero; punti razionali sulle coniche; piano proiettivo e punti all'infinito; curve ellittiche e legge di gruppo; curve ellittiche su campi finiti e crittografia; curve di Bézier e algoritmo di de Casteljau; polinomi di Bernstein e raccordi; gruppi di simmetria e gruppo diedrale; azioni, orbite e stabilizzatori; orientazione e chiralità; geometria sferica e formula di Girard; formula di Eulero e caratteristica; trasformazioni di Möbius e birapporto; disco di Poincaré e geometria iperbolica; frattali e dimensione di similitudine
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», problemi AV-P06.01–AV-P06.12; problemi originali scritti per questo pianeta
---
## I dati {#dati}

Alcuni problemi riprendono situazioni incontrate nella colonia {{colonia}} e nei siti vicini, come la curva modulo 17 del ponte radio o i raccordi dei binari; gli altri sono problemi astratti. Le coordinate sono numeri puri, salvo indicazione contraria. Sulla curva $y^2=x^3+2x+2$ modulo 17 il punto $P=(5,1)$ ha ordine 19, e i suoi primi multipli sono $2P=(6,3)$, $3P=(10,6)$, $4P=(3,1)$, $5P=(9,16)$, $6P=(16,13)$, $7P=(0,6)$, $8P=(13,7)$, $12P=(0,11)$ e $16P=(10,11)$.

## Come verificare un risultato {#verifica}

Una conica si verifica completando i quadrati, e un confine fra due centri sostituendo il punto medio del segmento. Un punto di una curva si verifica sostituendolo nell'equazione, anche modulo un primo. Un punto di una curva di Bézier si controlla con la formula dei polinomi di Bernstein, e un raccordo confrontando le velocità ai due lati. Un'orbita si controlla con la formula che la lega allo stabilizzatore, un'area sferica con la somma degli angoli, una caratteristica di Eulero con un secondo conteggio.

I problemi di livello base applicano una definizione o una regola. Quelli di livello medio uniscono due passaggi, per esempio una somma di punti e un controllo sulla curva. Quelli di livello avanzato chiedono di scegliere il metodo e di verificare le ipotesi. Domitilla Ciampolini consiglia di disegnare sempre la figura, anche quando il calcolo non ne ha bisogno, e di confrontare il risultato con il disegno.

## Livello base {#base}

::: esercizio Un'ellisse che può sparire [base]
Classifica il luogo $4x^2-8x+y^2+6y+c=0$ al variare di $c$, e indica centro e semiassi quando è un'ellisse.
>>> soluzione
Completando i quadrati si ha $4(x-1)^2+(y+3)^2=13-c$. Per $c<13$ è un'ellisse di centro $(1,-3)$, con semiasse orizzontale $\sqrt{13-c}/2$ e verticale $\sqrt{13-c}$; per $c=13$ è il solo centro; per $c>13$ è vuoto. Il discriminante vale sempre $-16$.
:::

::: esercizio Il confine fra due centri [base]
Trova il confine fra le celle di Voronoi dei centri $(1,1)$ e $(5,3)$ e verifica che passa per il punto medio.
>>> soluzione
Uguagliando i quadrati delle distanze si ottiene $8x+4y=32$, cioè $2x+y=8$. Il punto medio $(3,2)$ la soddisfa.
:::

::: esercizio Un punto di fuga [base]
In quale punto del piano proiettivo si incontrano le rette $3x-y+1=0$ e $3x-y-4=0$?
>>> soluzione
Con le equazioni omogenee $3X-Y+Z=0$ e $3X-Y-4Z=0$, la differenza dà $5Z=0$, quindi $Z=0$ e $Y=3X$: il punto è $[1:3:0]$, la direzione comune.
:::

::: esercizio Un punto di una curva quadratica [base]
Per i controlli $(0,0)$, $(2,4)$ e $(4,0)$, trova il punto della curva di Bézier per $t=1/3$.
>>> soluzione
I pesi sono $(2/3)^2=4/9$, $2\cdot\frac13\cdot\frac23=4/9$ e $1/9$. Il punto è $\frac49(2,4)+\frac19(4,0)=(4/3,\,16/9)$.
:::

::: esercizio Le orbite di un triangolo [base]
Il triangolo equilatero ha sei simmetrie. Qual è lo stabilizzatore di un vertice, e quante orbite formano le colorazioni dei vertici con due colori?
>>> soluzione
Lo stabilizzatore contiene l'identità e la riflessione nell'asse per quel vertice: l'orbita ha $6/2=3$ elementi. Le colorazioni si distinguono soltanto per il numero di vertici colorati, da zero a tre: quattro orbite.
:::

## Livello medio {#medio}

::: esercizio Una terna da una pendenza [medio]
Usa la pendenza $t=3/4$ per trovare un punto razionale della circonferenza unitaria e la terna pitagorica associata, poi ricostruisci $t$.
>>> soluzione
$x=(1-9/16)/(1+9/16)=7/25$ e $y=(3/2)/(25/16)=24/25$: la terna è 7, 24, 25. Si ha $t=y/(x+1)=(24/25)/(32/25)=3/4$.
:::

::: esercizio Una somma su una cubica [medio]
Sulla curva $y^2=x^3-x+1$ calcola la somma di $(1,1)$ e $(-1,1)$, e verifica che il risultato sta sulla curva.
>>> soluzione
La retta è orizzontale, $m=0$, e la terza ascissa è $0-1+1=0$: il terzo punto è $(0,1)$, e la somma è il suo riflesso $(0,-1)$. Infatti $(-1)^2=0-0+1$.
:::

::: esercizio Uno scambio di chiavi [medio]
Sulla curva modulo 17 dei dati, con $a=3$ e $b=4$, quali punti viaggiano sul canale e qual è il punto comune?
>>> soluzione
Viaggiano $A=3P=(10,6)$ e $B=4P=(3,1)$. Il punto comune è $12P=(0,11)$, che entrambi ottengono, uno come $3B$ e l'altro come $4A$.
:::

::: esercizio Un raccordo con durate diverse [medio]
Una cubica termina con i controlli $P_2=(0,2)$ e $P_3=(1,2)$ ed è percorsa in tre secondi. Una seconda cubica parte da $Q_0=P_3$ ed è percorsa in un secondo. Trova $Q_1$ perché la velocità sia continua nel raccordo.
>>> soluzione
La velocità finale del primo tratto è $3(P_3-P_2)/3=(1,0)$. Serve $3(Q_1-Q_0)=(1,0)$, quindi $Q_1=(4/3,\,2)$.
:::

::: esercizio Una retta di Eulero [medio]
Nel triangolo $A(0,0)$, $B(4,0)$, $C(1,3)$ trova il circocentro $O$ e il baricentro $G$, ricava l'ortocentro come $H=3G-2O$ e verificalo con due altezze.
>>> soluzione
L'asse di $AB$ è $x=2$, quello di $AC$ è $x+3y=5$: $O=(2,1)$. Il baricentro è $G=(5/3,1)$, e $H=(5-4,3-2)=(1,1)$. L'altezza da $C$ è $x=1$, quella da $A$, perpendicolare a $BC$, è $y=x$: entrambe passano per $(1,1)$.
:::

## Livello avanzato {#avanzato}

::: esercizio Una trasformazione del semipiano [avanzato]
Per $f(z)=(z-i)/(z+i)$, calcola le immagini di $i$, $2i$, 0, 1 e $\infty$. Dov'è il polo, e perché la retta reale va nel bordo del disco unitario?
>>> soluzione
Le immagini sono 0, $1/3$, $-1$, $-i$ e 1. Il polo è $-i$, nel semipiano inferiore. Per $x$ reale, numeratore e denominatore hanno lo stesso modulo $\sqrt{x^2+1}$, quindi $|f(x)|=1$; il punto 1 del bordo è l'immagine di $\infty$.
:::

::: esercizio Distanze nel disco [avanzato]
Nel disco di Poincaré con scala $R$, calcola la distanza dal centro dei punti reali $1/3$ e $3/5$, e la loro distanza reciproca con la formula $\rho=|w-z|/|1-\bar zw|$.
>>> soluzione
$d(0,1/3)=R\ln\frac{4/3}{2/3}=R\ln2$ e $d(0,3/5)=R\ln\frac{8/5}{2/5}=R\ln4$. Si ha $\rho=(3/5-1/3)/(1-1/5)=1/3$, e la distanza è $R\ln\frac{4/3}{2/3}=R\ln2$, uguale alla differenza delle distanze dal centro, come deve accadere sullo stesso raggio.
:::

::: esercizio Un poliedro e un triangolo sferico [avanzato]
Un poliedro convesso ha 20 vertici e soltanto facce triangolari. Trova spigoli e facce. Calcola poi l'area di un triangolo sferico con angoli di 100, 80 e 60 gradi su una sfera di raggio $R$.
>>> soluzione
Da $V-E+F=2$ e $3F=2E$ si ha $E=3V-6=54$ e $F=2V-4=36$. Gli angoli sommano 240 gradi, l'eccesso è 60 gradi, cioè $\pi/3$, e l'area è $\pi R^2/3$.
:::

::: esercizio Il fiocco dopo tre passi [avanzato]
Per il fiocco di Koch costruito su un triangolo di area $A_0$, calcola l'area dopo tre passi e quella che resta da aggiungere nel limite. Perché la sola divergenza delle lunghezze delle spezzate è insufficiente per concludere che la curva limite è infinitamente lunga?
>>> soluzione
Gli incrementi sono $A_0/3$, $4A_0/27$ e $16A_0/243$, e l'area dopo tre passi è $376A_0/243$. Nel limite l'area è $8A_0/5$, e mancano $64A_0/1215$. Una successione di spezzate può oscillare sempre più fittamente e convergere a una curva più corta, come una scala che si avvicina alla diagonale; per Koch si usa che i vertici di ogni spezzata stanno sulla curva limite nello stesso ordine.
:::

::: esercizio Un tetraedro etichettato [avanzato]
Calcola il determinante orientato del tetraedro $A=(0,0,0)$, $B=(2,0,0)$, $C=(0,1,0)$, $D=(0,0,1)$, poi quello della sua immagine nel piano $y=0$, e l'effetto di uno scambio delle etichette $B$ e $C$. Una rotazione può sovrapporre il tetraedro alla sua immagine conservando le etichette?
>>> soluzione
La matrice delle differenze rispetto ad $A$ è diagonale con elementi 2, 1 e 1: il determinante vale 2. La riflessione cambia segno alla seconda coordinata e il determinante diventa $-2$. Scambiare $B$ e $C$ scambia due colonne e cambia ancora il segno; per vertici con etichette diverse, però, lo scambio è vietato. Una rotazione conserva il determinante, quindi non può sovrapporre i vertici corrispondenti.
:::
