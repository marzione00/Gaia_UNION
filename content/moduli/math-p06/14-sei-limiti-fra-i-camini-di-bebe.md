---
id: m14
titolo: Sei limiti fra i camini di Bebe
sottotitolo: Sei punti in cui i metodi del pianeta smettono di funzionare o promettono meno di quanto sembra: celle di Voronoi con una distanza diversa, curve di Bézier sotto una prospettiva, una cubica con un nodo, un oggetto senza specchi eppure achirale, un poliedro con un foro e una scala che non diventa la sua diagonale
tipo: limiti
livello: approfondisci
minuti: 40
luogo: raro:camini
concetti: celle di Voronoi; polinomi di Bernstein e raccordi; curve ellittiche e legge di gruppo; orientazione e chiralità; formula di Eulero e caratteristica; frattali e dimensione di similitudine
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», paragrafi «La distanza disegna territori: le celle di Voronoi», «I polinomi di Bernstein e il controllo della forma», «Dalla seconda intersezione alla terza», «Etichette identiche e simmetrie improprie», «Una superficie con un foro cambia il conteggio» e «Una dimensione che segue il rapporto di scala», e problemi AV-P06.08 e AV-P06.12
---
## Quattordici pinnacoli {#camini}

A nord della colonia {{colonia}} si alzano quattordici pinnacoli di roccia tenera, alti fino a 18 metri, ciascuno coperto da un cappello di roccia più dura. Un pinnacolo dura quanto il suo cappello: perso il cappello, la roccia tenera si sgretola in pochi anni e lascia un mucchio conico di frammenti. La sabbia trasportata dal vento salta a pochi decimetri dal suolo, e là le colonne si consumano di più: molte hanno la base più sottile della cima. Domitilla Ciampolini porta la classe fra i camini per l'ultima lezione sul pianeta, e propone di cercare i punti deboli dei metodi studiati, come la base sottile di una colonna.

## Primo limite: una distanza diversa {#voronoi}

Le celle di Voronoi sono convesse perché il confine fra due centri, con la distanza in linea d'aria, è una retta. Ubaldo Tramontin, che accompagna la classe, mostra che fra i pinnacoli nessuno cammina in linea retta. Se la distanza che conta è il tempo di cammino, un pinnacolo fra due centri allunga i percorsi che lo aggirano, e le celle si deformano: i confini si piegano, e una cella può perfino diventare non convessa, perché un punto dietro il pinnacolo, vicino in linea d'aria a un centro, si raggiunge prima dall'altro. Anche con la distanza misurata lungo le strade di una griglia, sommando gli spostamenti orizzontali e verticali, i confini diventano spezzate e possono comprendere intere regioni equidistanti. La convessità e i confini rettilinei sono proprietà della distanza euclidea; il problema di assegnare un territorio può richiederne un'altra.

## Secondo limite: una curva vista in prospettiva {#prospettiva}

Una curva di Bézier si trasforma bene con le trasformazioni affini: traslare, ruotare, scalare o deformare linearmente i punti di controllo equivale a trasformare la curva, perché i pesi di Bernstein sommano a uno. Gisella Frassinelli chiede se lo stesso valga per una fotografia in prospettiva dei pinnacoli. Domitilla risponde di no. Una trasformazione proiettiva divide le coordinate per una quantità che cambia da punto a punto, e una media pesata con pesi fissi diventa una media con pesi diversi. L'immagine della curva differisce in generale dalla curva costruita sulle immagini dei controlli. Per disegni in prospettiva servono le curve di Bézier razionali, con pesi che si trasformano insieme ai punti. Anche la garanzia dell'inviluppo convesso ha un limite: la curva resta dentro il poligono dei controlli, e questo non impedisce a una curva di grado alto di formare un cappio dentro il poligono.

## Terzo limite: una cubica con un nodo {#nodo}

La somma dei punti con corde e tangenti richiede che la curva $y^2=x^3+ax+b$ abbia $4a^3+27b^2\ne0$. Gisella prova a ignorare la condizione con $y^2=x^3-3x+2$, per la quale $4\cdot(-27)+27\cdot4=0$. Il secondo membro si scompone in $(x-1)^2(x+2)$, e nel punto $(1,0)$ la curva si incrocia formando un nodo: due rami passano per lo stesso punto con tangenti diverse. In quel punto la formula della tangente richiede di dividere $3x^2+a=0$ per $2y=0$, e la tangente è indeterminata. Togliendo il nodo, i punti rimanenti formano ancora un gruppo, ma di natura diversa, molto più semplice, e per la crittografia del ponte radio sarebbero inutili. La condizione sui coefficienti fa parte della definizione, come il cappello fa parte del camino.

## Quarto limite: nessuno specchio, nessuna chiralità {#chiralita}

Un oggetto con un piano di simmetria è achirale, perché la riflessione in quel piano lo sovrappone alla sua immagine. Gisella chiede se valga il contrario: un oggetto senza piani di simmetria è chirale? Domitilla scrive la trasformazione
$$S(x,y,z)=(-y,x,-z),$$
un quarto di giro attorno all'asse verticale seguito da una riflessione nel piano orizzontale. Ha determinante $-1$, il suo quadrato è la rotazione di mezzo giro e la sua quarta potenza è l'identità. Applicata al punto $(1,0,1)$, produce l'orbita $(1,0,1)$, $(0,1,-1)$, $(-1,0,1)$, $(0,-1,-1)$. Un oggetto formato da quattro atomi in quei punti, insieme ad altri quattro atomi di tipo diverso nell'orbita di un secondo punto scelto in modo opportuno, è privo di piani di simmetria, e tuttavia è conservato da $S$, che inverte l'orientazione. L'oggetto è achirale. Il criterio corretto è l'esistenza di una simmetria qualunque di determinante $-1$; cercare soltanto specchi piani può portare a dichiarare chirale un oggetto che non lo è.

## Quinto limite: un poliedro con un foro {#foro}

La formula $V-E+F=2$ vale per i poliedri convessi, e più in generale per quelli che si possono deformare in una sfera. Tarquinio Benincasa porta un telaio quadrato, come una cornice, costruito con sedici facce piane: quattro trapezi in alto, quattro in basso, quattro all'esterno e quattro all'interno. Gisella conta sedici vertici, trentadue spigoli e sedici facce: $16-32+16=0$. La cornice ha un foro, e la sua superficie si deforma in un toro, mai in una sfera. La dimostrazione con la formula di Girard usava la proiezione dal centro su una sfera, impossibile per una cornice, perché alcune semirette dal centro non incontrano la superficie e altre la incontrano due volte. Il numero $V-E+F$ resta un invariante della superficie, e il suo valore dipende dal numero dei fori.

## Sesto limite: una scala che non diventa diagonale {#scala}

Gisella guarda l'ombra a gradini di una cresta e propone un esperimento. Si costruisce una scala da un vertice all'altro di un quadrato di lato 1, con $n$ gradini uguali, ciascuno con un tratto orizzontale e uno verticale lungo $1/n$. Al crescere di $n$ la scala si avvicina alla diagonale quanto si vuole. La lunghezza della scala, però, è sempre 2, mentre la diagonale misura $\sqrt2$. La lunghezza delle approssimazioni non converge alla lunghezza del limite. Per questo la prova che la curva di Koch ha lunghezza infinita richiede più della crescita delle lunghezze delle spezzate. Usa il fatto che i vertici di ogni spezzata stanno sulla curva limite, nello stesso ordine, così che le spezzate sono corde della curva, e la lunghezza di una curva è il massimo delle somme delle sue corde.

Anche la formula della dimensione di similitudine ha un'ipotesi nascosta. Con due copie ridotte a un terzo darebbe $\log2/\log3$, ma se le due trasformazioni sono identiche, entrambe $x\mapsto x/3$, l'unico insieme che soddisfa la costruzione è il punto 0, di dimensione zero. Contare due volte la stessa copia lascia invariato l'insieme, e la formula vale quando le copie si sovrappongono al più sui bordi.

## Che cosa resta {#bilancio}

Ogni metodo del pianeta poggia su un'ipotesi. Le celle convesse sulla distanza euclidea, la trasformazione dei controlli sulle trasformazioni affini, la somma dei punti sulla regolarità della cubica, la ricerca di specchi su una definizione incompleta di simmetria, la formula di Eulero sulla forma della superficie, le lunghezze e le dimensioni dei limiti su argomenti che le approssimazioni da sole non danno. Riconoscere l'ipotesi permette di usare il metodo con fiducia, come un cappello di roccia dura permette al pinnacolo di restare in piedi.

## Domande di controllo {#controllo}

::: esercizio La quarta potenza [base]
Per $S(x,y,z)=(-y,x,-z)$ calcola $S^2$ e $S^4$, e il determinante di $S$.
>>> soluzione
$S^2(x,y,z)=(-x,-y,z)$, una rotazione di mezzo giro attorno all'asse verticale; $S^4$ è l'identità. La matrice di $S$ ha righe $(0,-1,0)$, $(1,0,0)$, $(0,0,-1)$, con determinante $-1$.
:::

::: esercizio Una cubica singolare [medio]
Verifica che la curva $y^2=x^3$ ha $4a^3+27b^2=0$ e descrivi che cosa accade nell'origine.
>>> soluzione
Qui $a=b=0$, e l'espressione vale zero. Nell'origine i due rami $y=\pm x^{3/2}$ si toccano con tangente orizzontale comune e formano una cuspide; la tangente non individua un terzo punto con la regola consueta.
:::

::: esercizio Una scala più fine [medio]
Una scala con 100 gradini va da $(0,0)$ a $(3,4)$. Quanto è lunga, e quanto è lunga la diagonale che approssima?
>>> soluzione
La somma dei tratti orizzontali è 3 e quella dei verticali è 4: la scala è lunga 7, qualunque sia il numero dei gradini. La diagonale è lunga 5.
:::
