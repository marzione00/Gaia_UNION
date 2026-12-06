---
id: m08
titolo: I quaderni impolverati dell'avamposto Vamar
sottotitolo: Sei errori trovati nei quaderni di un avamposto spento dalle tempeste di polvere: un'ellisse che non esiste, un punto di controllo creduto sulla curva, due trasformazioni scambiate di ordine, un punto di una cubica raddoppiato moltiplicando le coordinate, un conteggio di Eulero eseguito prima dell'incollaggio e un'area dichiarata infinita insieme al perimetro
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: coniche e forme quadratiche; curve di Bézier e algoritmo di de Casteljau; gruppi di simmetria e gruppo diedrale; curve ellittiche e legge di gruppo; formula di Eulero e caratteristica; frattali e dimensione di similitudine
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», paragrafi «Il termine misto indica assi nascosti», «Una successione di interpolazioni», «Otto modi di conservare un quadrato», «Moltiplicare un punto, condividere un segreto», «Una superficie con un foro cambia il conteggio» e «Ripetere una costruzione a scale sempre minori», e problemi AV-P06.01 e AV-P06.12; i quaderni dell'avamposto sono di fantasia
---
## Pannelli coperti di polvere {#avamposto}

L'avamposto Vamar fu abbandonato ventisei anni fa. Per mesi le tempeste di polvere coprirono i pannelli solari, finché gli impianti si spensero e i ricercatori tornarono alla colonia {{colonia}}. Gli strumenti sono ancora al loro posto, coperti dalla polvere fine della mesa. Domitilla Ciampolini ottiene il permesso di visitarlo con la classe, e Gisella Frassinelli trova in un armadio sigillato i quaderni di una ricercatrice di allora, che nelle lunghe sere delle tempeste studiava geometria. Accanto a molti calcoli giusti ci sono sei errori. Domitilla propone di analizzarli, perché ciascuno nasce da un'abitudine che sembra ragionevole.

## Primo errore: un'ellisse che non esiste {#ellisse}

Il primo quaderno contiene l'equazione $x^2+4y^2-2x+8y+7=0$ con la nota: «discriminante $B^2-4AC=-16$, negativo: è un'ellisse», seguita dal disegno di un'ellisse inventata. Il discriminante descrive soltanto la parte di secondo grado, e dice che, se la figura esiste, è del tipo dell'ellisse. Completando i quadrati si ottiene $(x-1)^2+4(y+1)^2=5-7=-2$: una somma di quadrati non può essere negativa, e il luogo è vuoto. Con il termine noto 5 al posto di 7 il luogo sarebbe il solo punto $(1,-1)$, con un termine noto minore di 5 un'ellisse vera. Gisella annota una regola: il discriminante classifica la forma, il completamento dei quadrati decide l'esistenza.

## Secondo errore: un punto di controllo creduto sulla curva {#controllo-curva}

Nel secondo quaderno la ricercatrice progetta il profilo di una tettoia con una curva di Bézier di controlli $P_0=(0,0)$, $P_1=(1,2)$ e $P_2=(3,0)$, in metri, e scrive: «la tettoia raggiunge l'altezza massima di 2 metri nel punto $(1,2)$». La curva è $B(t)=(2t+t^2,\,4t-4t^2)$, e la sua altezza massima, per $t=1/2$, è di un metro, nel punto $(5/4,1)$. Il punto di controllo indica la direzione verso cui la curva si piega, e la curva lo raggiunge soltanto in casi particolari. Una curva di Bézier passa sempre per il primo e per l'ultimo punto di controllo, e in generale per nessuno degli altri. Dal triangolo di controllo si ricava invece una garanzia: la curva resta dentro il triangolo, quindi la tettoia non supera mai i 2 metri. La ricercatrice ha scambiato un limite superiore per il valore raggiunto.

## Terzo errore: l'ordine delle trasformazioni {#ordine}

Il terzo quaderno descrive la posa di piastrelle decorate: «ruotare di un quarto di giro e poi riflettere nell'asse orizzontale è lo stesso che riflettere e poi ruotare». Gisella prova sul vertice $(1,1)$: con la rotazione $r(x,y)=(-y,x)$ e la riflessione $s(x,y)=(x,-y)$, ruotando e poi riflettendo si arriva a $(-1,-1)$, riflettendo e poi ruotando si torna a $(1,1)$. Nel gruppo delle simmetrie del quadrato l'ordine conta, e vale invece $srs=r^{-1}$, cioè una riflessione inverte il verso della rotazione. Le traslazioni commutano fra loro, e da questa esperienza nasce l'abitudine sbagliata.

## Quarto errore: un punto raddoppiato a occhio {#raddoppio}

Nel quarto quaderno la ricercatrice prova lo scambio di chiavi su una curva ellittica modulo 17, $y^2=x^3+2x+2$, con il punto $P=(5,1)$, e scrive: «$2P=(10,2)$». Ha moltiplicato per due le coordinate. Gisella controlla se il punto sta sulla curva: $10^3+20+2=1022\equiv2$, mentre $2^2=4$. Il punto non appartiene alla curva. La scrittura $2P$ indica la somma di $P$ con sé stesso secondo la regola della tangente: pendenza $(3\cdot25+2)/2\equiv13$, e $2P=(6,3)$. Il simbolo della moltiplicazione inganna, perché la somma dei punti di una cubica non ha nulla a che vedere con la somma delle coordinate.

## Quinto errore: un conteggio prima dell'incollaggio {#incollaggio}

Il quinto quaderno è il più interessante. La ricercatrice disegna un quadrato diviso in una griglia di tre per tre, con una diagonale in ogni casella, e vuole incollarne i lati opposti per ottenere un toro. Conta 16 vertici, 33 spigoli e 18 triangoli, e scrive: «$16-33+18=1$: la formula di Eulero è sbagliata». Domitilla individua due errori sovrapposti. Il primo è il conteggio: dopo l'incollaggio i punti del bordo si identificano a coppie e i quattro angoli diventano un solo punto, e si contano 9 vertici, 27 spigoli e 18 triangoli. Il secondo è l'attesa: la formula $V-E+F=2$ vale per le superfici che si deformano in una sfera, e il toro ha caratteristica $9-27+18=0$. Il numero 1 ottenuto dalla ricercatrice è corretto per il quadrato prima dell'incollaggio, che è un disco con il suo bordo. I tre oggetti, sfera, disco e toro, hanno caratteristiche 2, 1 e 0.

## Sesto errore: un'area infinita {#koch}

L'ultimo quaderno contiene il fiocco di neve di Koch, costruito sui lati di un triangolo equilatero sostituendo a ogni passo il terzo centrale di ogni segmento con due lati di un triangolo più piccolo. La ricercatrice calcola correttamente che il perimetro si moltiplica per $4/3$ a ogni passo e cresce senza limite, e conclude: «quindi anche l'area è infinita». Gisella calcola l'area. Indicata con $A_0$ quella del triangolo iniziale, il primo passo aggiunge tre triangoli di area $A_0/9$, e ogni passo successivo aggiunge quattro volte più triangoli, ciascuno nove volte più piccolo. Gli incrementi formano una serie geometrica di ragione $4/9$, e l'area totale è
$$A_0+\frac{A_0/3}{1-4/9}=\frac85A_0.$$
Una curva di lunghezza infinita può racchiudere un'area finita: il bordo si ripiega a scale sempre più piccole senza allontanarsi dal triangolo iniziale.

## Da dove vengono gli errori {#origine}

La classe raggruppa gli errori. Il primo e il quinto nascono dal fermarsi a un indizio: il discriminante per la figura, un conteggio senza identificazioni per la superficie. Il secondo e il quarto nascono da una notazione che suggerisce più di quanto dice: un punto di controllo che sembra un punto della curva, un $2P$ che sembra un prodotto. Il terzo e il sesto trasferiscono a un ambiente nuovo una regola valida in un altro: la commutatività delle traslazioni, il legame fra perimetro e area dei poligoni. Gisella aggiunge che ogni errore della ricercatrice si sarebbe scoperto con un controllo indipendente: completare i quadrati, calcolare un punto della curva di Bézier, provare le due trasformazioni su un vertice, sostituire il punto nella cubica, contare di nuovo i vertici sull'oggetto incollato, sommare la serie delle aree. Domitilla propone tre domande da porsi: quale informazione ho usato davvero? Che cosa significa questo simbolo in questo contesto? La regola che sto applicando vale anche qui?

## Domande di controllo {#controllo}

::: esercizio Il valore che decide [base]
Per quali valori di $c$ l'equazione $x^2+4y^2-2x+8y+c=0$ descrive un'ellisse? Indica centro e semiassi per $c=1$.
>>> soluzione
Si ha $(x-1)^2+4(y+1)^2=5-c$, quindi serve $c<5$. Per $c=1$ il centro è $(1,-1)$, il semiasse orizzontale 2 e quello verticale 1.
:::

::: esercizio Un punto sulla cubica [base]
Verifica che $(6,3)$ sta sulla curva $y^2=x^3+2x+2$ modulo 17, e che $(10,2)$ no.
>>> soluzione
$6^3+12+2=230=13\cdot17+9$, e $3^2=9$. Invece $10^3+20+2=1022\equiv2$, mentre $2^2=4$.
:::

::: esercizio Due composizioni a confronto [medio]
Scrivi le matrici di $r(x,y)=(-y,x)$ e di $s(x,y)=(x,-y)$ e calcola i prodotti che corrispondono a «prima $s$, poi $r$» e a «prima $r$, poi $s$». Quali trasformazioni si ottengono?
>>> soluzione
$r=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ e $s=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$. Prima $s$ e poi $r$ dà $rs=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, la riflessione nella diagonale $y=x$; prima $r$ e poi $s$ dà $sr=\begin{pmatrix}0&-1\\-1&0\end{pmatrix}$, la riflessione nella diagonale $y=-x$.
:::

::: esercizio L'area dopo due passi [medio]
Calcola l'area del fiocco di Koch dopo due passi e quella che resta da aggiungere nel limite.
>>> soluzione
Gli incrementi sono $A_0/3$ e $4A_0/27$, quindi l'area dopo due passi è $40A_0/27$. Mancano $(8/5-40/27)A_0=16A_0/135$.
:::
