---
id: m02
titolo: Gli archi delle serre di Orali
sottotitolo: Capitolo applicativo su curve e simmetrie, a partire dagli archi dei telai e dalle piastrelle del pavimento di una serra; le curve di Bézier costruite con l'algoritmo di de Casteljau, i polinomi di Bernstein, la suddivisione e i raccordi, l'arco di cerchio razionale, poi il gruppo diedrale del quadrato, le azioni, le orbite e gli stabilizzatori
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:serre
concetti: curve di Bézier e algoritmo di de Casteljau; polinomi di Bernstein e raccordi; gruppi di simmetria e gruppo diedrale; azioni, orbite e stabilizzatori
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», capitoli «Disegnare una curva muovendo pochi punti» e «Simmetrie come operazioni e come azioni», paragrafi «Una successione di interpolazioni», «I polinomi di Bernstein e il controllo della forma», «Suddividere senza alterare e raccordare senza spigoli», «Recuperare esattamente un arco di cerchio», «Le trasformazioni formano strutture algebriche», «Otto modi di conservare un quadrato» e «Seguire un oggetto sotto tutte le trasformazioni», e problemi AV-P06.05 e AV-P06.06; i telai e le piastrelle della serra sono di fantasia
---
## Archi disegnati con tre punti {#archi}

Nelle serre di Orali dodici coltivatori producono il cibo della colonia {{colonia}}. La stella dà a questa distanza meno della metà della luce che la Terra riceve dal Sole, e lampade rosse e blu completano l'illuminazione; l'anno dura così a lungo che le serre seguono stagioni proprie. Eufemia Scarselli, una delle coltivatrici, sta progettando una nuova campata, coperta da archi d'acciaio curvati in officina. Il programma della piegatrice lavora senza equazioni. Chiede pochi punti di controllo, e da quelli ricava la curva. Domitilla Ciampolini porta la classe a vedere come funziona.

Eufemia sceglie tre punti, in metri, $P_0=(0,0)$, $P_1=(1,2)$ e $P_2=(3,0)$: l'arco parte da $P_0$, arriva in $P_2$, e $P_1$ indica verso dove deve piegarsi. Per ogni valore del parametro $t$ fra 0 e 1, il programma interpola prima sui due segmenti del triangolo di controllo,
$$A(t)=(1-t)P_0+tP_1,\qquad C(t)=(1-t)P_1+tP_2,$$
e poi fra i due punti ottenuti, con lo stesso parametro:
$$B(t)=(1-t)A(t)+tC(t)=(1-t)^2P_0+2t(1-t)P_1+t^2P_2.$$
Gisella Frassinelli calcola il punto per $t=1/2$: $A=(1/2,1)$, $C=(2,1)$, e il loro punto medio $B=(5/4,1)$. L'arco passa a un metro d'altezza, mentre il punto di controllo è a due: il punto di controllo orienta la curva senza appartenerle. In coordinate l'arco è $B(t)=(2t+t^2,\,4t-4t^2)$, un polinomio di secondo grado nato dalla ripetizione di una sola operazione, la scelta di un punto su un segmento. Eufemia sposta $P_1$ di mezzo metro verso l'alto per alzare l'arco. Per ogni $t$ il punto della curva si sposta di $2t(1-t)$ volte lo spostamento del controllo: nulla agli estremi, che restano fermi, e al più metà al centro, dove l'arco sale di 25 centimetri.

## L'algoritmo di de Casteljau {#decasteljau}

Con più punti di controllo si procede allo stesso modo: si interpola su ogni segmento del poligono di controllo, poi sui segmenti fra i punti ottenuti, e così via, finché resta un solo punto, che appartiene alla curva. È l'algoritmo di de Casteljau. Sviluppando la ricorrenza si trova
$$B(t)=\sum_{i=0}^n\binom ni(1-t)^{n-i}t^iP_i,$$
e i pesi $\binom ni(1-t)^{n-i}t^i$ si chiamano polinomi di Bernstein. Per $t$ fra 0 e 1 sono tutti non negativi, e la loro somma è $\big((1-t)+t\big)^n=1$.

Da queste due proprietà Domitilla ricava due garanzie utili in officina. La prima: ogni punto della curva è una media pesata dei punti di controllo, quindi la curva resta dentro il più piccolo poligono convesso che li contiene. Se tutti i controlli stanno sotto il colmo della serra, l'arco intero sta sotto. La seconda: poiché i pesi sommano a uno, trasformare la curva con una traslazione, una rotazione o un cambio di scala dà lo stesso risultato che trasformare i punti di controllo e ricostruire la curva. Eufemia può progettare un arco e poi scalarlo per una campata più larga spostando soltanto tre punti. Gisella nota che i pesi coincidono con le probabilità della distribuzione binomiale, e Domitilla conferma: la curva è la media dei punti di controllo pesata con quelle probabilità.

## Dividere e raccordare {#raccordi}

L'algoritmo serve anche a tagliare una curva in due tratti senza cambiarla. Per l'arco quadratico tagliato al parametro $s$, i controlli del primo tratto sono $P_0$, $A(s)$, $B(s)$, quelli del secondo $B(s)$, $C(s)$, $P_2$. Gisella verifica che il primo tratto, percorso con un nuovo parametro $u$ fra 0 e 1, coincide con $B(su)$, e il secondo con $B(s+(1-s)u)$: la suddivisione cambia la descrizione e lascia identica la curva, senza alcuna approssimazione. I due nuovi triangoli di controllo sono più vicini all'arco, e ripetendo il taglio si ottengono poligoni sempre più aderenti alla curva, che la piegatrice usa per guidare l'utensile.

Il problema più delicato è il raccordo fra due tratti. Derivando i polinomi di Bernstein si trova che la velocità della curva agli estremi è $B'(0)=n(P_1-P_0)$ e $B'(1)=n(P_n-P_{n-1})$: i primi e gli ultimi lati del poligono di controllo danno le tangenti. Due archi cubici, con controlli $P_0,\dots,P_3$ e $Q_0,\dots,Q_3$, si uniscono senza salti se $P_3=Q_0$, e senza spigoli se le derivate coincidono, cioè se $P_3-P_2=Q_1-Q_0$: i punti $P_2$, $P_3$, $Q_1$ sono allineati, con il punto comune al centro. Se i due segmenti sono soltanto paralleli e concordi, con lunghezze diverse, la tangente è la stessa e cambia la velocità del parametro: si parla di continuità geometrica, distinta dalla continuità della derivata.

Eufemia porta un caso concreto. Il carrello che irrora le piante scorre lungo la guida in due tratti: il primo percorso in due secondi, il secondo in uno. Se il primo termina con $P_2=(1,1)$ e $P_3=(2,1)$, la sua velocità finale è $3(P_3-P_2)/2=(3/2,0)$ metri al secondo, perché il parametro avanza della metà a ogni secondo. Per avere la stessa velocità all'inizio del secondo tratto serve $3(Q_1-Q_0)=(3/2,0)$, cioè $Q_1=(5/2,1)$. Con $Q_1=(3,1)$ la guida sarebbe liscia, e il carrello raddoppierebbe di colpo la velocità nel raccordo.

## Un quarto di cerchio esatto {#razionale}

Il colmo della serra deve essere un quarto di circonferenza, e Gisella chiede quali punti di controllo usare. Domitilla mostra che nessuna curva polinomiale lo produce esattamente. Se $x(t)^2+y(t)^2=1$ su un intervallo, con $x$ e $y$ polinomi non entrambi costanti, il termine di grado più alto della somma dei quadrati avrebbe coefficiente positivo, mentre il secondo membro è costante. Il limite riguarda la classe delle funzioni ammesse; la precisione del disegno è un'altra questione.

Basta però una frazione. Assegnando un peso a ogni punto di controllo e dividendo per la somma dei pesi si ottiene una curva di Bézier razionale. Con $P_0=(1,0)$, $P_1=(1,1)$, $P_2=(0,1)$ e pesi 1, $1/\sqrt2$ e 1, posto $u=1-t$ e $v=t$, le coordinate sono
$$x=\frac{u^2+\sqrt2\,uv}{u^2+\sqrt2\,uv+v^2},\qquad y=\frac{v^2+\sqrt2\,uv}{u^2+\sqrt2\,uv+v^2},$$
e si verifica che $x^2+y^2=1$. Per $t=1/2$ la curva passa per $(1/\sqrt2,1/\sqrt2)$, mentre la curva polinomiale con gli stessi controlli passa per $(3/4,3/4)$, fuori dalla circonferenza. La piegatrice della colonia accetta i pesi, e il colmo risulta un arco di cerchio esatto.

## Le simmetrie di una piastrella {#simmetrie}

Il pavimento della campata sarà coperto di piastrelle quadrate, e Eufemia vuole decorarle colorando alcuni vertici. Prima di contare le decorazioni diverse, Domitilla chiede quali trasformazioni lasciano invariato un quadrato centrato nell'origine. Sono quattro rotazioni, di 0, 90, 180 e 270 gradi, e quattro riflessioni, nei due assi e nelle due diagonali. L'elenco è completo, perché un vertice può andare in uno dei quattro vertici, un vertice adiacente in uno dei due adiacenti all'immagine, e queste due scelte determinano la trasformazione.

Con $r$, la rotazione di un quarto di giro, e $s$, la riflessione nell'asse orizzontale, si ha $r(x,y)=(-y,x)$ e $s(x,y)=(x,-y)$. Gisella prova l'ordine delle operazioni sul vertice $(1,1)$: applicando prima $s$ e poi $r$ si torna a $(1,1)$, applicando prima $r$ e poi $s$ si arriva a $(-1,-1)$. L'ordine conta. Le otto trasformazioni, con la composizione, formano un gruppo non commutativo, il gruppo diedrale del quadrato. Le relazioni $r^4=1$, $s^2=1$ e $srs=r^{-1}$ bastano per ridurre ogni composizione a una delle forme $r^k$ o $r^ks$; l'ultima dice che una riflessione inverte il verso di una rotazione. Nel piano complesso $r$ è la moltiplicazione per $i$ e $s$ la coniugazione. La stessa mancanza di commutatività compare già sulla retta: una traslazione $T_h$ di $h$ metri lungo la guida, seguita dalla riflessione $S$ che scambia i due lati della campata, dà un risultato diverso dalla stessa coppia in ordine inverso, e vale $S\circ T_h\circ S=T_{-h}$. Una riflessione inverte il verso di una traslazione come inverte quello di una rotazione.

## Orbite e stabilizzatori {#orbite}

Un gruppo agisce su un insieme quando ogni suo elemento trasforma gli oggetti dell'insieme rispettando la composizione. Le simmetrie del quadrato agiscono sui vertici, sulle diagonali, sulle colorazioni. L'orbita di un oggetto è l'insieme delle sue immagini; lo stabilizzatore è l'insieme delle trasformazioni che lo lasciano fermo. Per un gruppo finito vale
$$|\text{orbita}|=\frac{|G|}{|\text{stabilizzatore}|}:$$
due trasformazioni danno la stessa immagine esattamente quando differiscono per un elemento dello stabilizzatore, e il gruppo si divide in blocchi tutti della stessa grandezza.

Per un vertice lo stabilizzatore contiene l'identità e la riflessione nella diagonale che lo attraversa, e l'orbita ha $8/2=4$ elementi. Per una diagonale lo stabilizzatore ha quattro elementi, e le diagonali sono $8/4=2$. Eufemia applica l'idea alle decorazioni. Con un solo vertice colorato, le quattro posizioni formano un'unica orbita: c'è una sola decorazione, a meno di rotazioni e riflessioni. Con due vertici colorati le scelte sono sei, e si dividono in due orbite, quattro coppie di vertici adiacenti e due di vertici opposti. La distanza fra i vertici colorati, che ogni simmetria conserva, impedisce di passare da un'orbita all'altra. Le decorazioni diverse sono quindi due, e la serra potrà alternarle. Gisella completa il conteggio per tutte le colorazioni dei quattro vertici con due colori: nessun vertice colorato, uno, due adiacenti, due opposti, tre, quattro. Sono sei orbite, a fronte di sedici colorazioni se le piastrelle si considerano fisse; il numero degli oggetti diversi dipende dal gruppo che si sceglie di far agire.

## Domande di controllo {#controllo}

::: esercizio Un punto dell'arco [base]
Con i controlli $P_0=(0,0)$, $P_1=(1,2)$, $P_2=(3,0)$, trova con l'algoritmo di de Casteljau il punto dell'arco per $t=1/4$ e verificalo con la formula $B(t)=(2t+t^2,\,4t-4t^2)$.
>>> soluzione
$A=(1/4,1/2)$ e $C=(3/2,3/2)$; interpolando ancora con $t=1/4$ si ottiene $B=(9/16,3/4)$. La formula dà $(1/2+1/16,\,1-1/4)=(9/16,3/4)$.
:::

::: esercizio La velocità agli estremi [base]
Per l'arco quadratico con i controlli dell'esercizio precedente, calcola i vettori velocità in $t=0$ e in $t=1$.
>>> soluzione
$B'(0)=2(P_1-P_0)=(2,4)$ e $B'(1)=2(P_2-P_1)=(4,-4)$. Derivando la formula si ha $B'(t)=(2+2t,\,4-8t)$, che dà gli stessi valori.
:::

::: esercizio Un'orbita di decorazioni [medio]
Colorando tre vertici di una piastrella quadrata, quante decorazioni diverse si ottengono a meno di simmetrie? Verifica con la formula dell'orbita.
>>> soluzione
Le scelte sono quattro, e ciascuna è determinata dal vertice lasciato bianco; le rotazioni le scambiano tutte, quindi formano un'unica orbita. Lo stabilizzatore di una scelta contiene l'identità e la riflessione nella diagonale del vertice bianco: $8/2=4$ elementi nell'orbita.
:::

::: esercizio Una composizione da ridurre [medio]
Usando le relazioni $r^4=1$, $s^2=1$ e $srs=r^{-1}$, riduci $sr^3s$ e $r^2sr$ a una delle forme $r^k$ o $r^ks$.
>>> soluzione
$sr^3s=(srs)^3=r^{-3}=r$. Inoltre $sr=r^{-1}s$, quindi $r^2sr=r^2r^{-1}s=rs$.
:::
