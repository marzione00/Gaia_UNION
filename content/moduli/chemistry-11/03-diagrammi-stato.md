---
id: m03
titolo: I diagrammi di stato
sottotitolo: Come un solo grafico di pressione e temperatura riassume in quale stato si trovano l'acqua e l'anidride carbonica, con le linee di equilibrio, il punto triplo e il punto critico, e dove si colloca la superficie di {{pianeta}} su ciascuno dei due diagrammi
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:osservatorio
concetti: diagramma di stato dell'acqua; punto triplo; diagramma di stato dell'anidride carbonica; punto critico e fluidi supercritici; sublimazione e brinamento; fusione e sottoraffreddamento
fonti: W. Wagner, A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535; R. Span, W. Wagner, A new equation of state for carbon dioxide, Journal of Physical and Chemical Reference Data 25 (1996) 1509-1596; P. Atkins, J. de Paula, J. Keeler, Atkins' Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 4; Libro della galassia, capitolo «Stati della materia e transizioni», sezioni «Il diagramma di stato dell'acqua» e «L'anidride carbonica e i fluidi supercritici»
c-pmb: pBar*1000
c-frost: 1/(1/194.65-8.314/25200*ln(pBar/1.01325))-273.15
---
## Le calotte viste dall'osservatorio {#calotte}

Dall'osservatorio sulla collina a nord di {{colonia}}, Ruth Achterberg segue con un piccolo telescopio la calotta polare più vicina. In autunno la vede allargarsi di settimana in settimana, bianca e brillante; in primavera la vede ritirarsi, lasciando chiazze scure. Sul muro dell'osservatorio sono appesi due grafici, che Ruth chiama le sue carte geografiche: il diagramma di stato dell'acqua e quello dell'anidride carbonica. Con queste due carte, dice, si spiega quasi tutto ciò che accade sulla superficie del pianeta.

## Che cos'è un diagramma di stato {#diagramma}

Un diagramma di stato riporta la pressione in funzione della temperatura, e divide il piano in regioni: in ciascuna, all'equilibrio, la sostanza si trova in un solo stato. Le linee che separano le regioni sono le condizioni in cui due stati coesistono in equilibrio. La linea fra liquido e vapore è la curva della tensione di vapore, quella che l'equazione di Clausius e Clapeyron descrive; la linea fra solido e vapore è la curva della tensione di vapore del solido, o curva di sublimazione; la linea fra solido e liquido è la curva di fusione.

Le tre linee si incontrano in un punto, il punto triplo, dove solido, liquido e vapore coesistono. La curva della tensione di vapore, invece, ha una fine. Termina nel punto critico, oltre il quale liquido e vapore diventano indistinguibili.

::: figura libro-diagramma-acqua
{"w":660,"h":312,"items":[{"t":"arrow","p":[80,280,80,20],"c":"ax","w":1.6,"head":9},{"t":"arrow","p":[80,280,620,280],"c":"ax","w":1.6,"head":9},{"t":"text","p":[88,28],"s":"pressione","c":"ax","size":12,"a":"start"},{"t":"text","p":[616,300],"s":"temperatura","c":"ax","size":13,"a":"end"},{"t":"poly","pts":[[100.0,278.0],[105.0,277.9],[110.0,277.7],[115.0,277.3],[120.0,276.7],[125.0,275.8],[130.0,274.7],[135.0,273.4],[140.0,271.9],[145.0,270.1],[150.0,268.0],[155.0,265.7],[160.0,263.0],[165.0,260.2],[170.0,257.0],[175.0,253.6],[180.0,249.8],[185.0,245.8],[190.0,241.5],[195.0,236.9],[200.0,232.0]],"c":"force2","w":2.4},{"t":"poly","pts":[[200.0,232.0],[216.0,228.7],[232.0,223.9],[248.0,218.2],[264.0,212.0],[280.0,205.3],[296.0,198.1],[312.0,190.6],[328.0,182.8],[344.0,174.6],[360.0,166.2],[376.0,157.5],[392.0,148.6],[408.0,139.5],[424.0,130.1],[440.0,120.5],[456.0,110.8],[472.0,100.9],[488.0,90.7],[504.0,80.5],[520.0,70.0]],"c":"force2","w":2.4},{"t":"poly","pts":[[200,232],[187.9,30]],"c":"force2","w":2.4},{"t":"circle","p":[200,232,5],"c":"force"},{"t":"circle","p":[520,70,5],"c":"force4"},{"t":"line","p":[80,150,600,150],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[606,146],"s":"1 atm","c":"muted","size":11,"a":"end"},{"t":"circle","p":[195.1,150,4],"c":"ax"},{"t":"text","p":[187.1,142],"s":"0 °C","c":"ax","size":11,"a":"end"},{"t":"circle","p":[389.5,150,4],"c":"ax"},{"t":"text","p":[399.5,168],"s":"100 °C","c":"ax","size":11,"a":"start"},{"t":"text","p":[130,110],"s":"solido","c":"ax","size":12},{"t":"text","p":[330,110],"s":"liquido","c":"ax","size":12},{"t":"text","p":[420,250],"s":"vapore","c":"ax","size":12},{"t":"text","p":[214,250],"s":"punto triplo","c":"force","size":12,"a":"start"},{"t":"text","p":[214,266],"s":"0,01 °C · 0,61 kPa","c":"muted","size":12,"a":"start"},{"t":"text","p":[528,66],"s":"punto critico","c":"force4","size":12,"a":"start"},{"t":"text","p":[528,82],"s":"374 °C · 221 bar","c":"muted","size":12,"a":"start"}]}
---
Diagramma di stato dell'acqua, con proporzioni indicative. Le tre curve separano solido, liquido e vapore e si incontrano nel punto triplo; la curva di vaporizzazione termina nel punto critico. La curva di fusione è inclinata all'indietro, perché il ghiaccio è meno denso dell'acqua.
:::

## Il diagramma dell'acqua {#acqua}

Per l'acqua il punto triplo si trova a 0,01 gradi e 611,657 pascal, poco più di sei millibar; il punto critico a 373,95 gradi e 220,6 bar. A un'atmosfera, una retta orizzontale attraversa il diagramma tagliando la curva di fusione a zero gradi e la curva della tensione di vapore a cento: sono le temperature di fusione e di ebollizione normali.

La curva di fusione dell'acqua ha una particolarità: è inclinata all'indietro. Aumentando la pressione, la temperatura di fusione del ghiaccio diminuisce, di circa 0,0074 gradi per ogni bar. La ragione è che il ghiaccio è meno denso dell'acqua liquida: la pressione favorisce lo stato che occupa meno volume, cioè il liquido. Per quasi tutte le altre sostanze il solido è più denso del liquido, e la curva di fusione è inclinata in avanti. L'inclinazione si calcola con l'equazione di Clapeyron,

$$\frac{dP}{dT} = \frac{\Delta H}{T\,\Delta V} ,$$

dove $\Delta H$ e $\Delta V$ sono l'entalpia e la variazione di volume del passaggio. Per la fusione del ghiaccio $\Delta H = 6{,}01$ kilojoule per mole e $\Delta V = -1{,}63$ centimetri cubi per mole: la pendenza vale circa $-135$ bar per grado. La curva è quasi verticale, e servono pressioni enormi per spostare di poco la temperatura di fusione. A pressioni di migliaia di bar il diagramma si complica: compaiono altre forme cristalline del ghiaccio, più dense, con disposizioni diverse dei legami a idrogeno.

## L'acqua sulla superficie di {{pianeta}} {#superficie}

All'aperto la pressione vale circa {{pmb|0}} millibar, più del triplo della pressione del punto triplo. Su una retta orizzontale a questa pressione, il diagramma dell'acqua mostra tre regioni: ghiaccio sotto zero gradi, liquido fra zero e circa 19 gradi, vapore sopra. Alla temperatura media di {{Tc|0}} gradi l'acqua è ghiaccio. Nelle ore più calde di una giornata estiva, quando il suolo scuro supera di qualche grado lo zero, il ghiaccio potrebbe fondere.

Il diagramma, però, descrive una sostanza pura in un recipiente chiuso. All'aperto il ghiaccio e l'acqua sono a contatto con un'aria che contiene pochissimo vapore acqueo, e la tendenza a evaporare dipende dalla pressione parziale del vapore, molto più bassa della tensione di vapore. Per questo un'eventuale pozza d'acqua evaporerebbe rapidamente, raffreddandosi, e finirebbe per gelare o sparire. Sulla Terra accade lo stesso, ma più lentamente, perché l'aria contiene molto più vapore acqueo. Su Marte, dove la pressione media è di circa sei millibar, vicina a quella del punto triplo, l'acqua liquida pura resisterebbe soltanto in un intervallo di temperature strettissimo, e quasi ovunque il ghiaccio passa direttamente a vapore.

## Il diagramma dell'anidride carbonica {#co2}

Per l'anidride carbonica il punto triplo si trova a $-56{,}6$ gradi e 5,18 bar, e il punto critico a 31,0 gradi e 73,8 bar. Poiché la pressione del punto triplo supera un'atmosfera, a pressione ordinaria l'anidride carbonica liquida è impossibile. Il solido, riscaldato a un'atmosfera, passa direttamente a gas a $-78{,}5$ gradi. È il ghiaccio secco, che fuma senza bagnare. Per avere anidride carbonica liquida servono pressioni di almeno cinque bar; nelle bombole a temperatura ambiente il liquido sta in equilibrio con il suo vapore a circa sessanta bar. A differenza dell'acqua, la curva di fusione dell'anidride carbonica è inclinata in avanti, perché il solido è più denso del liquido.

## L'anidride carbonica sulla superficie {#brinamento}

L'aria di {{pianeta}} è quasi tutta anidride carbonica a circa {{pmb|0}} millibar, una pressione molto inferiore a quella del punto triplo. Su una retta orizzontale a questa pressione, il diagramma dell'anidride carbonica attraversa soltanto due regioni, solido e gas, separate dalla curva di sublimazione a circa {{frost|0}} gradi. Alla temperatura media del pianeta l'anidride carbonica è gas. Ma nella lunga notte polare, quando il suolo si raffredda fino a quella temperatura, l'anidride carbonica dell'aria brina direttamente sul suolo, senza passare per il liquido, e forma le calotte stagionali che Ruth vede crescere in autunno. In primavera la luce della stella la fa sublimare, e il gas torna nell'atmosfera. Poiché la calotta trattiene una parte dell'aria, la pressione al suolo cambia con le stagioni: su Marte varia di circa un quarto nel corso dell'anno.

## Il punto critico e i fluidi supercritici {#critico}

Riscaldando un liquido in un recipiente chiuso, la sua tensione di vapore cresce, il vapore diventa sempre più denso e il liquido, che si dilata, sempre meno denso. Al punto critico le due densità coincidono, la superficie che separa liquido e vapore scompare, e oltre il punto critico esiste un solo stato, il fluido supercritico. Ha una densità simile a quella di un liquido e una viscosità simile a quella di un gas, e penetra facilmente nei materiali porosi. L'anidride carbonica supercritica, sopra 31 gradi e 74 bar, si usa per estrarre la caffeina dai chicchi di caffè e gli aromi dalle piante, senza lasciare residui di solventi. L'atmosfera di Venere, a circa 92 bar e 460 gradi, è anidride carbonica supercritica.

::: figura libro-diagramma-co2
{"w":660,"h":312,"items":[{"t":"arrow","p":[80,280,80,20],"c":"ax","w":1.6,"head":9},{"t":"arrow","p":[80,280,620,280],"c":"ax","w":1.6,"head":9},{"t":"text","p":[88,28],"s":"pressione","c":"ax","size":12,"a":"start"},{"t":"text","p":[616,300],"s":"temperatura","c":"ax","size":13,"a":"end"},{"t":"poly","pts":[[100.0,278.0],[107.5,277.8],[115.0,277.0],[122.5,275.5],[130.0,273.4],[137.5,270.4],[145.0,266.7],[152.5,262.1],[160.0,256.7],[167.5,250.4],[175.0,243.2],[182.5,235.1],[190.0,226.0],[197.5,216.0],[205.0,205.0],[212.5,193.0],[220.0,180.1],[227.5,166.1],[235.0,151.1],[242.5,135.1],[250.0,118.0]],"c":"force2","w":2.4},{"t":"poly","pts":[[250.0,118.0],[257.5,116.9],[265.0,115.2],[272.5,113.2],[280.0,111.1],[287.5,108.8],[295.0,106.3],[302.5,103.7],[310.0,101.0],[317.5,98.2],[325.0,95.3],[332.5,92.3],[340.0,89.2],[347.5,86.0],[355.0,82.8],[362.5,79.5],[370.0,76.1],[377.5,72.7],[385.0,69.2],[392.5,65.6],[400.0,62.0]],"c":"force2","w":2.4},{"t":"poly","pts":[[250,118],[260.6,30]],"c":"force2","w":2.4},{"t":"circle","p":[250,118,5],"c":"force"},{"t":"circle","p":[400,62,5],"c":"force4"},{"t":"line","p":[80,214,600,214],"c":"muted","w":1.2,"dash":true},{"t":"text","p":[606,210],"s":"1 atm","c":"muted","size":11,"a":"end"},{"t":"circle","p":[198.9,214,4],"c":"ax"},{"t":"text","p":[206.9,234],"s":"−78,5 °C: sublimazione","c":"ax","size":11,"a":"start"},{"t":"text","p":[150,90],"s":"solido","c":"ax","size":12},{"t":"text","p":[335,60],"s":"liquido","c":"ax","size":12},{"t":"text","p":[440,200],"s":"vapore","c":"ax","size":12},{"t":"text","p":[234,98],"s":"punto triplo","c":"force","size":12,"a":"end"},{"t":"text","p":[234,114],"s":"−56,6 °C · 5,18 bar","c":"muted","size":12,"a":"end"},{"t":"text","p":[408,40],"s":"punto critico","c":"force4","size":12,"a":"start"},{"t":"text","p":[408,56],"s":"31,0 °C · 73,8 bar","c":"muted","size":12,"a":"start"},{"t":"text","p":[540,110],"s":"fluido supercritico","c":"force3","size":12}]}
---
Diagramma di stato dell'anidride carbonica, con proporzioni indicative. Il punto triplo si trova sopra la pressione atmosferica, e alla pressione di $1\un{atm}$ il solido sublima. Oltre il punto critico la sostanza è un fluido supercritico.
:::

## Come si legge un percorso {#percorsi}

Un diagramma di stato si legge seguendo un percorso. Riscaldare una sostanza a pressione costante significa muoversi lungo una retta orizzontale, e ogni volta che la retta attraversa una linea avviene un passaggio di stato, a temperatura costante finché è completo. Comprimere a temperatura costante significa muoversi lungo una retta verticale. Il diagramma permette quindi di prevedere, per esempio, che il ghiaccio secco su {{pianeta}} si conserva soltanto sotto i {{frost|0}} gradi, o che una bombola di anidride carbonica a venti gradi contiene liquido e vapore insieme, mentre a quaranta contiene soltanto fluido supercritico.

## Le linee come equilibri dinamici {#equilibri}

Ogni linea del diagramma è un equilibrio dinamico, come quello fra un liquido e il suo vapore in un recipiente chiuso. Sulla curva di fusione, per esempio, a ogni istante alcune molecole lasciano il cristallo e altre vi si attaccano, con velocità uguali. Spostandosi di poco dalla linea, l'equilibrio si rompe e uno dei due stati cresce a spese dell'altro, tanto più in fretta quanto più ci si allontana. Per questo i passaggi vicino a una linea sono lenti, e le calotte di {{pianeta}} crescono di qualche centimetro a settimana.

## Un diagramma per ogni sostanza {#altre}

Ogni sostanza ha il suo diagramma, con il punto triplo e il punto critico in posizioni diverse. L'azoto ha il punto triplo a $-210$ gradi e 0,125 bar, il punto critico a $-147$ gradi e 34 bar: alle temperature ordinarie è sempre al di sopra della temperatura critica, e per questo non si può liquefare per sola compressione. Il metano ha il punto triplo a $-182$ gradi e 0,12 bar; su Titano, la luna di Saturno, a $-180$ gradi e un bar e mezzo, il metano forma laghi e piogge, come l'acqua sulla Terra. Conoscere il diagramma di una sostanza significa sapere in quale stato la si troverà su ogni pianeta, a ogni quota e in ogni stagione.

## Che cosa ricordare {#ricordare}

Un diagramma di stato riassume gli stati di equilibrio di una sostanza in funzione di pressione e temperatura. Le linee sono condizioni di coesistenza, il punto triplo è l'unico punto in cui coesistono tre stati, il punto critico è la fine della distinzione fra liquido e vapore. Sotto la pressione del punto triplo manca la regione del liquido, e il solido sublima. È ciò che accade all'anidride carbonica su {{pianeta}}, e quasi all'acqua su Marte.

## Domande {#esercizi}

::: esercizio Il ghiaccio sotto pressione [medio]
Di quanto scende la temperatura di fusione del ghiaccio sotto una pressione di 100 bar, con una pendenza della curva di fusione di $-135$ bar per grado?
>>> soluzione
Di $100/135 \approx 0{,}74$ gradi: il ghiaccio fonde a circa $-0{,}74$ gradi.
:::

::: esercizio Leggere il diagramma [medio]
In quale stato si trova l'anidride carbonica a $-70$ gradi e 10 bar? E a $-70$ gradi e 1 bar? Usa il punto triplo, $-56{,}6$ gradi e 5,18 bar.
>>> soluzione
A $-70$ gradi, sotto la temperatura del punto triplo, l'anidride carbonica è solida a 10 bar, perché la pressione supera quella di sublimazione a quella temperatura, circa 2 bar. A 1 bar è gas, perché la pressione è minore della tensione di vapore del solido.
:::
