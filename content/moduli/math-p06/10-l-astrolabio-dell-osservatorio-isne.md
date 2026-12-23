---
id: m10
titolo: L'astrolabio dell'osservatorio Isne
sottotitolo: Lo strumento è un astrolabio piano costruito per il cielo del pianeta, che trasporta la sfera celeste su un disco con la proiezione stereografica; i cerchi che restano cerchi, gli angoli conservati e le aree deformate, i tropici con raggi reciproci, la rotazione del cielo come trasformazione di Möbius e il polo che va all'infinito
tipo: strumento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: trasformazioni di Möbius e birapporto; piano proiettivo e punti all'infinito; geometria sferica e formula di Girard
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», paragrafi «Un punto aggiunto al piano complesso» e «Cerchi generalizzati, angoli e birapporti»; Whipple Museum of the History of Science, Cambridge, scheda «Ptolemy on Astrolabes»; B. Casselman, «Stereographic Projection», AMS Feature Column, febbraio 2014; l'astrolabio dell'osservatorio è di fantasia
---
## Un disco d'ottone per il cielo del pianeta {#astrolabio}

L'osservatorio Isne fu costruito dalla prima spedizione, e da qui si misurarono la durata dell'anno del pianeta, 863 giorni terrestri, e la sua distanza dalla stella, 1,81 unità astronomiche. Quando la colonia {{colonia}} costruì un osservatorio proprio, il telescopio fu trasferito, e la cupola, abbandonata, crollò. Fra i resti Ubaldo Tramontin ha recuperato un disco d'ottone inciso, con una rete forata che gli ruota sopra: un astrolabio piano costruito da un astronomo della spedizione per il cielo del pianeta. Domitilla Ciampolini lo porta in classe.

L'astrolabio è uno strumento antico. La sua base matematica è la proiezione stereografica, descritta nel «Planisferio» di Claudio Tolomeo, nel secondo secolo, e forse nota già prima. L'astrolabio piano fu lo strumento astronomico più diffuso del Medioevo, soprattutto nel mondo islamico: serviva a trovare l'ora dall'altezza di una stella, a prevedere il sorgere e il tramonto degli astri, a risolvere problemi di geometria sferica con un disegno piano.

## La proiezione stereografica {#proiezione}

Domitilla spiega come il disco rappresenta la sfera celeste. Si immagina la sfera di raggio 1 e il piano dell'equatore celeste. Da ogni punto della sfera si traccia la retta che lo congiunge al polo sud celeste, e si segna dove questa retta attraversa il piano. Il punto $(x,y,z)$ della sfera va nel punto del piano
$$w=\frac{x+iy}{1+z},$$
scritto come numero complesso. Il polo nord va nel centro del disco, l'equatore celeste nel cerchio di raggio 1, e un parallelo celeste che dista un angolo $\theta$ dal polo nord va nel cerchio di raggio $\tan(\theta/2)$. Il polo sud resta senza immagine nel piano: i punti della sfera vicini a esso vanno sempre più lontano dal centro del disco, e al polo sud si fa corrispondere il punto all'infinito aggiunto al piano complesso.

La proiezione ha due proprietà che rendono possibile lo strumento. Manda ogni cerchio della sfera in un cerchio del piano, oppure in una retta, se il cerchio passa per il polo sud. E conserva gli angoli fra le curve. Distanze e aree invece cambiano. Una piccola regione vicino al polo nord appare ridotta a metà in ogni direzione, una regione sull'equatore conserva la sua scala, una regione verso sud si ingrandisce. Gisella Frassinelli osserva che per questo il disco si ferma poco oltre l'equatore: le stelle troppo vicine al polo sud finirebbero fuori dall'ottone.

## Tropici con raggi reciproci {#tropici}

Sull'astrolabio sono incisi tre cerchi concentrici: l'equatore e i due tropici, i paralleli celesti che la stella raggiunge nei solstizi. L'asse del pianeta è inclinato di 25,5 gradi, e i tropici distano dal polo nord $90-25{,}5=64{,}5$ gradi e $90+25{,}5=115{,}5$ gradi. I loro raggi sul disco sono
$$\tan32{,}25^\circ\approx0{,}631,\qquad \tan57{,}75^\circ\approx1{,}585,$$
in unità del raggio dell'equatore. Gisella nota che il prodotto dei due raggi è 1, e Domitilla spiega perché: gli angoli $32{,}25$ e $57{,}75$ gradi sono complementari, e la tangente di un angolo è il reciproco di quella del complementare. Sul disco il tropico del nord e quello del sud sono l'uno l'immagine dell'altro per l'inversione nel cerchio dell'equatore.

Il cammino annuo della stella fra le stelle, l'eclittica, è un cerchio massimo della sfera inclinato di 25,5 gradi sull'equatore. Sul disco diventa un cerchio, tangente al tropico del nord da una parte e a quello del sud dall'altra: il suo diametro va dal punto a distanza 0,631 da una parte del centro al punto a distanza 1,585 dalla parte opposta, e quindi misura circa 2,216: il raggio è circa 1,108 e il centro è spostato di circa 0,477 dal centro del disco. Ubaldo ritrova queste misure sulla rete forata, dove l'eclittica è un anello eccentrico.

## Il cielo che ruota {#rotazione}

Durante la notte la sfera celeste sembra ruotare attorno all'asse dei poli. Sull'astrolabio la rotazione si ottiene girando la rete forata attorno al perno centrale: ogni punto del disco si muove secondo $w\mapsto e^{i\varphi}w$, una moltiplicazione per un numero complesso di modulo uno. È una trasformazione di Möbius molto semplice. Domitilla mostra che vale molto di più: ogni rotazione della sfera, attorno a un asse qualunque, corrisponde sul piano a una trasformazione di Möbius della forma
$$w\mapsto\frac{aw+b}{-\bar b\,w+\bar a},\qquad |a|^2+|b|^2=1.$$
Una rotazione di mezzo giro attorno a un asse dell'equatore, per esempio, scambia i due poli, e sul disco manda il centro nel punto all'infinito: con $a=0$ e $b=i$ la formula dà proprio $w\mapsto1/w$. Le trasformazioni di Möbius mandano cerchi in cerchi e conservano gli angoli, come la proiezione: per questo una rotazione del cielo resta, sul disco, un'operazione fra cerchi.

Gisella prova con quattro stelle. Il birapporto delle loro immagini sul disco, calcolato con le coordinate complesse, resta lo stesso in qualunque momento della notte, perché ogni rotazione del cielo è una trasformazione di Möbius e le trasformazioni di Möbius conservano il birapporto. Una rotazione della sfera attorno a un asse diverso da quello dei poli cambia le distanze sul disco; il birapporto resta lo stesso.

## Il sorgere di una stella {#orizzonte}

Sul disco sotto la rete è inciso l'orizzonte dell'osservatorio, che sulla sfera è un cerchio massimo inclinato e sul disco è un cerchio eccentrico. Per sapere quando sorge una stella, si gira la rete finché la stella, forata nella rete, tocca il cerchio dell'orizzonte, e si legge sul bordo l'angolo di rotazione, che si traduce in ora del giorno: un giorno del pianeta dura 28,7 ore, e un giro completo della rete corrisponde a un giorno sidereo. Domitilla fa notare che l'operazione risolve un problema di geometria sferica, l'intersezione di un parallelo celeste con l'orizzonte, senza alcun calcolo trigonometrico: la proiezione ha trasformato cerchi della sfera in cerchi del piano, e la loro intersezione si vede a occhio.

Ubaldo confronta la precisione. Con le tacche dell'ottone l'angolo di rotazione si legge a mezzo grado, cioè a circa due minuti e mezzo di tempo, perché un giro di 360 gradi vale circa 28,6 ore. Per i coltivatori, che vogliono sapere quando la stella sorgerà sulle serre, è più che sufficiente.

## Che cosa resta {#bilancio}

La proiezione stereografica trasporta la sfera celeste su un disco conservando i cerchi e gli angoli, e sacrificando distanze e aree. Il polo da cui si proietta va nel punto all'infinito del piano complesso. Le rotazioni del cielo diventano trasformazioni di Möbius, che conservano il birapporto, e i problemi della sfera, come il sorgere di una stella, diventano intersezioni di cerchi sul piano. Per questo, per molti secoli, un disco d'ottone ha sostituito le tavole di trigonometria sferica.

## Domande di controllo {#controllo}

::: esercizio Un parallelo sul disco [base]
Un parallelo celeste dista 45 gradi dal polo nord. Quale raggio ha sul disco, in unità del raggio dell'equatore?
>>> soluzione
$\tan22{,}5^\circ=\sqrt2-1\approx0{,}414$.
:::

::: esercizio I tropici di un altro pianeta [medio]
Su un pianeta con l'asse inclinato di 30 gradi, quali sono i raggi dei due tropici sul disco, e qual è il loro prodotto?
>>> soluzione
$\tan30^\circ=1/\sqrt3\approx0{,}577$ e $\tan60^\circ=\sqrt3\approx1{,}732$; il prodotto è 1.
:::

::: esercizio La scala vicino al polo [medio]
Un punto della sfera a quota $z$ ha sul disco un fattore di scala lineare $1/(1+z)$. Calcola il fattore al polo nord, sull'equatore e sul tropico del sud del pianeta, dove $z=-\sin25{,}5^\circ$.
>>> soluzione
Al polo nord $z=1$ e il fattore è $1/2$; sull'equatore $z=0$ e il fattore è 1; sul tropico del sud $z\approx-0{,}431$ e il fattore è circa $1/0{,}569\approx1{,}76$. Le aree si moltiplicano per il quadrato: da un quarto a circa tre volte.
:::
