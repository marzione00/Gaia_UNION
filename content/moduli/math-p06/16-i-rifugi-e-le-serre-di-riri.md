---
id: m16
titolo: I rifugi e le serre di Riri
sottotitolo: Società e geometria attorno alla scelta di un rifugio per ogni quartiere durante le tempeste di polvere, con le serre abbandonate di Riri trasformate in un terzo rifugio; le celle di Voronoi dei tre rifugi, i confini, la capienza, una gola che allunga i percorsi, i pesi che spostano i confini e la regola discussa in assemblea
tipo: societa
livello: base
minuti: 35
luogo: sito:serre-abbandonate
concetti: celle di Voronoi; retta di Eulero; coniche e forme quadratiche
fonti: Matematica di base, dispensa del corso, argomento avanzato P06 «Geometrie, trasformazioni e simmetrie», paragrafi «La distanza disegna territori: le celle di Voronoi» e «Tre centri allineati: la retta di Eulero»; i rifugi, i quartieri e l'assemblea della colonia sono di fantasia
---
## Serre vuote e tempeste {#serre}

Le serre di Riri furono abbandonate dieci anni fa, dopo che un fungo parassita aveva distrutto tre raccolti di seguito. Con una stella che dà meno della metà dell'energia ricevuta dalla Terra, le colture vivevano sotto le lampade, e la corrente consumata valeva più di quanto le serre producessero. Le grandi sale delle serre hanno però muri spessi e porte stagne, e la colonia {{colonia}} ha deciso di trasformarle in un rifugio per le tempeste di polvere, che d'estate oscurano il cielo per giorni. Con i due rifugi già esistenti, nella sala centrale e nelle officine, i rifugi diventano tre.

L'assemblea della colonia deve stabilire in quale rifugio vada ciascun quartiere quando suona l'allarme. Ubaldo Tramontin propone una regola semplice, e Domitilla Ciampolini porta la classe ad assistere alla discussione, perché la regola è geometria e le obiezioni sono politica.

## Il rifugio più vicino {#celle}

Nelle coordinate di Ubaldo, in chilometri, il rifugio della sala centrale sta in $A=(0;0)$, quello delle officine in $B=(2;0)$, quello delle serre di Riri in $C=(0;1{,}5)$. La regola proposta assegna ogni punto al rifugio più vicino in linea d'aria. Il confine fra due rifugi è l'asse del segmento che li unisce: fra $A$ e $B$ la retta $x=1$, fra $A$ e $C$ la retta $y=0{,}75$, fra $B$ e $C$ la retta $4x-3y=1{,}75$, che si ottiene uguagliando i quadrati delle distanze. Le tre rette si incontrano nel punto $(1;0{,}75)$, equidistante dai tre rifugi, che è il circocentro del triangolo $ABC$; poiché il triangolo è rettangolo in $A$, il circocentro è il punto medio dell'ipotenusa $BC$. Le tre regioni sono le celle di Voronoi dei rifugi.

Gisella Frassinelli calcola dove vanno i sei quartieri della colonia, rappresentati dai loro centri, con il numero di abitanti di ciascuno.

| quartiere | posizione (km) | abitanti | rifugio più vicino |
|---|---|---|---|
| blocchi del pozzo | $(0{,}3;0{,}2)$ | 120 | $A$ |
| blocchi del mercato | $(0{,}8;0{,}5)$ | 90 | $A$ |
| blocchi della fornace | $(1{,}4;0{,}3)$ | 110 | $B$ |
| officine | $(2{,}3;0{,}4)$ | 60 | $B$ |
| serre nuove | $(0{,}2;1{,}1)$ | 80 | $C$ |
| antenne | $(0{,}9;1{,}3)$ | 70 | $C$ |

I rifugi accolgono rispettivamente 210, 170 e 150 persone. Le capienze sono 300 per la sala centrale, 200 per le officine e 150 per le serre di Riri: tutto sembra funzionare, con le serre piene fino all'ultimo posto.

## La gola della fornace {#gola}

Un abitante dei blocchi della fornace prende la parola. Fra il suo quartiere e le officine passa una gola che si attraversa soltanto con un ponte, più a nord; a piedi, con la tuta pressurizzata e la polvere negli occhi, le officine distano 1,4 chilometri di sentiero ripido, mentre la sala centrale ne dista 1,43 in linea retta, su un terreno piano. In linea d'aria le officine sono a 0,67 chilometri, e la regola di Ubaldo le assegna. Per la gente del quartiere il rifugio più vicino è un altro.

Domitilla fa notare che la geometria ha risposto con precisione alla domanda che le è stata posta, quella della distanza in linea d'aria. Se la distanza che conta è il tempo di cammino, le celle cambiano, e i loro confini smettono di essere rette. Ubaldo ricalcola con i tempi di cammino lungo i sentieri, e i blocchi della fornace passano alla sala centrale. Nasce però un altro problema: la sala centrale dovrebbe accogliere $210+110=320$ persone, venti più della sua capienza.

## Pesi che spostano i confini {#pesi}

Ubaldo propone di correggere la regola assegnando a ogni rifugio un peso, che lo rende più o meno attraente. Una possibilità è confrontare, invece delle distanze, le distanze diminuite di una costante diversa per ogni rifugio. Domitilla mostra che allora i confini diventano rami di iperbole, perché i punti per cui la differenza delle distanze da due centri è costante formano un'iperbole con i due centri come fuochi. Un'altra possibilità è confrontare i quadrati delle distanze diminuiti di un peso: i termini di secondo grado si cancellano ancora, e i confini restano rette, spostate parallelamente all'asse. Fra $A$ e $C$, con pesi $w_A$ e $w_C$, il confine diventa
$$y=0{,}75+\frac{w_A-w_C}{3}.$$
Abbassando il peso della sala centrale rispetto alle altre, il suo territorio si restringe, e i quartieri al margine passano ai rifugi vicini.

Gisella osserva che con i pesi si può far tornare qualunque conto, e chiede chi sceglie i pesi. È la domanda che divide l'assemblea. Gli abitanti dei blocchi del mercato temono di essere spostati verso le serre di Riri, più lontane, per far posto a quelli della fornace. Altri ricordano che alcuni anziani non possono camminare per più di qualche centinaio di metri, e che per loro la regola del più vicino è la sola accettabile. Un tecnico propone di ampliare la sala centrale di trenta posti, eliminando il problema invece di spostarlo.

## Una regola che tutti possono controllare {#assemblea}

Alla fine l'assemblea decide tre cose. La regola di base resta quella del rifugio più vicino, misurato con il tempo di cammino lungo i sentieri, perché tutti possono verificarla con una mappa. La sala centrale viene ampliata di trenta posti, per evitare pesi che nessuno sentirebbe giusti. E la mappa delle celle, con i confini e i calcoli, viene appesa nella sala centrale, perché chiunque possa controllare dove deve andare e perché. Per i punti che cadono esattamente su un confine, l'assemblea sceglie la regola più facile da ricordare: si va verso il rifugio più grande. Ogni anno, all'inizio della stagione delle tempeste, la mappa verrà aggiornata con i nuovi blocchi e con i sentieri aperti o chiusi dalle frane.

Domitilla commenta con la classe. La geometria ha reso esplicite le scelte: il tipo di distanza, il trattamento dei pareggi sui confini, l'uso di pesi. Nessuna di queste scelte è dettata dalla matematica, e ciascuna ha conseguenze per persone precise. Una regola espressa con celle e confini ha un pregio democratico: si può discutere, criticare e verificare, a differenza di un elenco di assegnazioni deciso senza spiegazioni.

## Che cosa resta {#bilancio}

Le celle di Voronoi assegnano ogni punto al centro più vicino, con confini rettilinei e vertici nei circocentri, quando la distanza è quella in linea d'aria. Cambiando distanza o capienze cambiano i confini; i pesi li spostano, lasciandoli rette se si confrontano i quadrati delle distanze, piegandoli in iperboli se si confrontano le distanze. Che cosa contare come distanza e chi decide i pesi sono scelte della comunità, che la geometria rende visibili.

## Domande di controllo {#controllo}

::: esercizio Un quartiere sul confine [base]
Un nuovo quartiere sorgerà in $(1;0{,}2)$. Quale rifugio gli assegna la regola in linea d'aria?
>>> soluzione
Dista 1,02 chilometri da $A$ e da $B$, circa: i quadrati delle distanze sono $1+0{,}04$ per entrambi. Sta sul confine fra $A$ e $B$, e serve una regola per i pareggi; da $C$ dista $\sqrt{1+1{,}69}\approx1{,}64$ chilometri.
:::

::: esercizio Il confine con i pesi [base]
Con $w_A=0$ e $w_C=0{,}3$, dove si sposta il confine fra la sala centrale e le serre di Riri?
>>> soluzione
$y=0{,}75+(0-0{,}3)/3=0{,}65$: il confine scende di cento metri, e il territorio delle serre cresce.
:::

::: esercizio Il circocentro dei rifugi [medio]
Verifica che il punto $(1;0{,}75)$ è equidistante da $A$, $B$ e $C$, e calcola baricentro e ortocentro del triangolo dei rifugi. Stanno sulla retta di Eulero?
>>> soluzione
Le distanze al quadrato sono $1+0{,}5625=1{,}5625$ per tutti e tre i rifugi, quindi la distanza è 1,25 chilometri. Il baricentro è $(2/3;0{,}5)$ e l'ortocentro, in un triangolo rettangolo, è il vertice dell'angolo retto, $A$. Il vettore da $O$ a $G$ è $(-1/3;-0{,}25)$ e quello da $G$ ad $H$ è $(-2/3;-0{,}5)$, il doppio: i tre punti sono allineati.
:::
