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

::: figura calcolo-math-p06
{"w":560,"h":350,"items":[{"t":"poly","pts":[[43.64,304.04],[48.19,293.21],[52.98,282.7],[58.01,272.5],[63.26,262.62],[68.74,253.05],[74.42,243.81],[80.32,234.89],[86.41,226.29],[92.7,218.02],[99.17,210.08],[105.83,202.47],[112.65,195.18],[119.65,188.24],[126.81,181.62],[134.12,175.34],[141.58,169.4],[149.18,163.81],[156.91,158.55],[164.78,153.64],[172.76,149.07],[180.86,144.85],[189.07,140.98],[197.38,137.47],[205.78,134.3],[214.28,131.49],[222.85,129.04],[231.5,126.95],[240.22,125.21],[249.0,123.84],[257.84,122.84],[266.73,122.2],[275.66,121.92],[284.62,122.02],[293.62,122.49],[302.64,123.33],[311.67,124.55],[320.72,126.14],[329.77,128.12],[338.81,130.47],[347.85,133.21],[356.86,136.33],[365.86,139.84],[374.83,143.73],[383.75,148.02],[392.64,152.69],[401.48,157.76],[410.26,163.23],[418.98,169.09],[427.63,175.35],[436.21,182.02],[444.7,189.08],[453.11,196.55],[461.42,204.43],[469.62,212.71],[477.72,221.41],[485.71,230.51],[493.57,240.03],[501.3,249.97],[508.9,260.32],[516.36,271.09]],"c":"force2","w":3},{"t":"poly","pts":[[43.64,304.04],[132.27,84.4],[368.64,51.45],[516.36,271.09]],"c":"muted","w":1.8},{"t":"circle","p":[43.64,304.04,4.5],"c":"muted"},{"t":"circle","p":[132.27,84.4,4.5],"c":"muted"},{"t":"circle","p":[368.64,51.45,4.5],"c":"muted"},{"t":"circle","p":[516.36,271.09,4.5],"c":"muted"},{"t":"poly","pts":[[79.09,216.18],[226.82,71.22],[427.73,139.31]],"c":"force3","w":1.8},{"t":"circle","p":[79.09,216.18,4.5],"c":"force3"},{"t":"circle","p":[226.82,71.22,4.5],"c":"force3"},{"t":"circle","p":[427.73,139.31,4.5],"c":"force3"},{"t":"poly","pts":[[138.18,158.2],[307.18,98.46]],"c":"accent","w":1.8},{"t":"circle","p":[138.18,158.2,4.5],"c":"accent"},{"t":"circle","p":[307.18,98.46,4.5],"c":"accent"},{"t":"circle","p":[205.78,134.3,6.5],"c":"force"},{"t":"text","p":[209.78,158.3],"s":"B(0,4)","c":"force","size":13,"a":"middle"},{"t":"text","p":[47.64,325.04],"s":"P₀","c":"ax","size":15,"a":"middle","i":false},{"t":"text","p":[120.27,76.4],"s":"P₁","c":"ax","size":15,"a":"middle","i":false},{"t":"text","p":[380.64,43.45],"s":"P₂","c":"ax","size":15,"a":"middle","i":false},{"t":"text","p":[516.36,291.09],"s":"P₃","c":"ax","size":15,"a":"middle","i":false}]}
---
L'algoritmo di de Casteljau per $t=0{,}4$ su quattro punti di controllo. Ogni segmento si divide nello stesso rapporto, 0,4 e 0,6: tre punti, poi due, poi uno, che sta sulla curva. La curva resta dentro il poligono convesso dei controlli.
:::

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
