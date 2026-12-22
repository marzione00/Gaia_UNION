---
id: m02
titolo: Il laser delle nubi di ghiaccio
sottotitolo: Capitolo di lavoro alla stazione meteorologica, dove un fascio laser verde misura a che quota galleggiano le nubi di ghiaccio d'anidride carbonica, per capire l'emissione stimolata scoperta da Einstein, perché un laser richiede un'inversione di popolazione e come l'alta atmosfera del pianeta funziona da laser naturale
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: emissione stimolata e laser; maser e laser naturali
fonti: Libro della galassia, capitolo «Onde di materia, atomi e righe spettrali», paragrafi «Laser: luce coerente per emissione stimolata» e «Maser e laser naturali»
c-x: 2.33/(8.617e-5*T)
c-ex: x/2.302585
---
## Un raggio verde nella notte {#raggio}

La stazione meteorologica di Rael sta su un promontorio a est di {{colonia}}, dove la scogliera scende verso la banchisa. Oltre agli anemometri e ai barometri, ha sul tetto un piccolo telescopio rivolto allo zenit e, accanto, un'apertura da cui ogni notte parte un sottile raggio verde. Raimondo Bettinelli, l'ingegnere che cura gli strumenti ottici della stazione, lo chiama il suo radar di luce. Un laser emette impulsi brevissimi, di pochi miliardesimi di secondo, a una lunghezza d'onda di 532 nanometri; il telescopio raccoglie la poca luce che torna indietro, diffusa dalle particelle sospese nell'aria, e un rivelatore misura dopo quanto tempo arriva.

Tobia Merlini, che ha chiesto di passare una notte alla stazione, guarda lo schermo. Ogni impulso produce una traccia: un'eco forte nei primi chilometri, dove l'aria è più densa e polverosa, poi un lungo silenzio, e infine un picco netto dopo circa 470 microsecondi. È l'eco di una nube.

## Il tempo di volo {#volo}

La luce va su e torna giù, e il tempo misurato corrisponde al doppio della quota: $h=ct/2$. Un'eco dopo 470 microsecondi viene da circa 70 chilometri. A quella quota, spiega Raimondo, l'aria del pianeta è così fredda che l'anidride carbonica congela in cristalli minuscoli, formando nubi sottili e luminose, simili a quelle che le sonde hanno osservato nell'alta atmosfera di Marte. Misurare ogni notte la loro quota e il loro spessore dice come cambia la temperatura dell'alta atmosfera con le stagioni.

Perché la misura funzioni servono tre proprietà rare in una sorgente di luce. Il fascio deve essere strettissimo, per illuminare soltanto la porzione di cielo che il telescopio guarda; la luce deve avere un solo colore, così che un filtro sottile possa scartare la luce delle stelle e delle aurore; e l'impulso deve essere brevissimo e intenso. Una lampada non ha nessuna delle tre. Un laser le ha tutte, grazie a un processo che Albert Einstein immaginò nel 1917.

## I tre processi di Einstein {#einstein}

Studiando l'equilibrio fra la materia e la radiazione, Einstein mostrò che un atomo con due livelli di energia $E_1$ ed $E_2$ può scambiare fotoni di energia $hf=E_2-E_1$ in tre modi. Nell'**assorbimento**, un fotone scompare e l'atomo sale da $E_1$ a $E_2$. Nell'**emissione spontanea**, l'atomo eccitato scende a $E_1$ da solo, emettendo un fotone in una direzione e in un istante casuali: è la luce di una lampada, di una fiamma, di una stella. Nell'**emissione stimolata**, un fotone di energia giusta passa vicino a un atomo già eccitato e lo induce a scendere: il nuovo fotone ha la stessa frequenza, la stessa direzione, la stessa fase e la stessa polarizzazione di quello che l'ha provocato. Un fotone ne diventa due, due ne diventano quattro.

L'emissione stimolata è quindi un amplificatore di luce. Ma in un gas qualunque l'amplificazione perde la gara con l'assorbimento, perché i fotoni incontrano molti più atomi nel livello basso, che li assorbono, che atomi nel livello alto, che li moltiplicano. All'equilibrio termico il rapporto fra le popolazioni dei due livelli vale $e^{-(E_2-E_1)/kT}$. Per un salto di 2,33 elettronvolt, l'energia di un fotone verde come quelli del laser, alla temperatura media del pianeta l'esponente vale circa {{x|0}}, e il rapporto è dell'ordine di $10^{-{{ex|0}}}$: in pratica nessun atomo è eccitato.

::: figura libro-laser
{"w":760,"h":280,"items":[{"t":"line","p":[60,80,220,80],"c":"ax","w":2},{"t":"line","p":[60,190,220,190],"c":"ax","w":2},{"t":"text","p":[54,84],"s":"E₂","c":"ax","size":11,"a":"end"},{"t":"text","p":[54,194],"s":"E₁","c":"ax","size":11,"a":"end"},{"t":"poly","pts":[[60.0,135.0],[61.1,137.5],[62.3,139.3],[63.4,140.0],[64.5,139.3],[65.7,137.5],[66.8,135.0],[67.9,132.5],[69.1,130.7],[70.2,130.0],[71.3,130.7],[72.5,132.5],[73.6,135.0],[74.7,137.5],[75.9,139.3],[77.0,140.0],[78.1,139.3],[79.3,137.5],[80.4,135.0],[81.5,132.5],[82.7,130.7],[83.8,130.0],[84.9,130.7],[86.1,132.5],[87.2,135.0],[88.3,137.5],[89.5,139.3],[90.6,140.0],[91.7,139.3],[92.9,137.5],[94.0,135.0],[95.1,132.5],[96.3,130.7],[97.4,130.0],[98.5,130.7],[99.7,132.5],[100.8,135.0],[101.9,137.5],[103.1,139.3],[104.2,140.0],[105.3,139.3],[106.5,137.5],[107.6,135.0],[108.7,132.5],[109.9,130.7],[111.0,130.0],[112.1,130.7],[113.3,132.5],[114.4,135.0],[115.5,137.5],[116.7,139.3],[117.8,140.0],[118.9,139.3],[120.1,137.5],[121.2,135.0],[122.3,132.5],[123.5,130.7],[124.6,130.0],[125.7,130.7],[126.9,132.5],[128.0,135.0]],"c":"accent","w":1.8},{"t":"arrow","p":[126.0,135.0,138,135],"c":"accent","w":1.8,"head":7},{"t":"arrow","p":[150,186,150,86],"c":"force","w":2.2,"head":8},{"t":"circle","p":[150,80,6],"c":"force"},{"t":"text","p":[140,236],"s":"assorbimento","c":"ax","size":11},{"t":"line","p":[310,80,470,80],"c":"ax","w":2},{"t":"line","p":[310,190,470,190],"c":"ax","w":2},{"t":"text","p":[304,84],"s":"E₂","c":"ax","size":11,"a":"end"},{"t":"text","p":[304,194],"s":"E₁","c":"ax","size":11,"a":"end"},{"t":"arrow","p":[400,84,400,184],"c":"force","w":2.2,"head":8},{"t":"circle","p":[400,190,6],"c":"force"},{"t":"poly","pts":[[410.0,128.0],[412.2,129.7],[414.1,130.8],[415.5,130.9],[416.3,129.8],[416.6,127.6],[416.6,124.8],[416.6,122.1],[416.9,119.9],[417.7,118.7],[419.1,118.8],[421.0,119.9],[423.2,121.7],[425.4,123.4],[427.3,124.5],[428.7,124.6],[429.5,123.5],[429.8,121.3],[429.8,118.5],[429.8,115.7],[430.1,113.5],[430.9,112.4],[432.3,112.5],[434.2,113.6],[436.4,115.3],[438.6,117.1],[440.5,118.2],[441.9,118.3],[442.7,117.1],[443.0,114.9],[443.0,112.2],[443.0,109.4],[443.3,107.2],[444.1,106.1],[445.5,106.1],[447.4,107.3],[449.6,109.0],[451.8,110.7],[453.7,111.8],[455.1,111.9],[455.9,110.8],[456.2,108.6],[456.2,105.8],[456.2,103.0],[456.5,100.9],[457.3,99.7],[458.7,99.8],[460.6,100.9],[462.8,102.7],[465.0,104.4],[466.9,105.5],[468.3,105.6],[469.1,104.5],[469.4,102.3],[469.4,99.5],[469.4,96.7],[469.7,94.5],[470.5,93.4],[471.9,93.5],[473.8,94.6],[476.0,96.3]],"c":"accent","w":1.8},{"t":"arrow","p":[474.2,97.2,485,92],"c":"accent","w":1.8,"head":7},{"t":"text","p":[390,236],"s":"emissione spontanea","c":"ax","size":11},{"t":"line","p":[560,80,720,80],"c":"ax","w":2},{"t":"line","p":[560,190,720,190],"c":"ax","w":2},{"t":"text","p":[554,84],"s":"E₂","c":"ax","size":11,"a":"end"},{"t":"text","p":[554,194],"s":"E₁","c":"ax","size":11,"a":"end"},{"t":"poly","pts":[[550.0,135.0],[551.3,137.5],[552.6,139.3],[553.9,140.0],[555.2,139.3],[556.5,137.5],[557.8,135.0],[559.1,132.5],[560.4,130.7],[561.7,130.0],[563.0,130.7],[564.3,132.5],[565.6,135.0],[566.9,137.5],[568.2,139.3],[569.5,140.0],[570.8,139.3],[572.1,137.5],[573.4,135.0],[574.7,132.5],[576.0,130.7],[577.3,130.0],[578.6,130.7],[579.9,132.5],[581.2,135.0],[582.5,137.5],[583.8,139.3],[585.1,140.0],[586.4,139.3],[587.7,137.5],[589.0,135.0],[590.3,132.5],[591.6,130.7],[592.9,130.0],[594.2,130.7],[595.5,132.5],[596.8,135.0],[598.1,137.5],[599.4,139.3],[600.7,140.0],[602.0,139.3],[603.3,137.5],[604.6,135.0],[605.9,132.5],[607.2,130.7],[608.5,130.0],[609.8,130.7],[611.1,132.5],[612.4,135.0],[613.7,137.5],[615.0,139.3],[616.3,140.0],[617.6,139.3],[618.9,137.5],[620.2,135.0],[621.5,132.5],[622.8,130.7],[624.1,130.0],[625.4,130.7],[626.7,132.5],[628.0,135.0]],"c":"accent","w":1.8},{"t":"arrow","p":[626.0,135.0,638,135],"c":"accent","w":1.8,"head":7},{"t":"arrow","p":[650,84,650,184],"c":"force","w":2.2,"head":8},{"t":"circle","p":[650,190,6],"c":"force"},{"t":"poly","pts":[[662.0,124.0],[663.2,126.5],[664.3,128.3],[665.5,129.0],[666.7,128.3],[667.8,126.5],[669.0,124.0],[670.2,121.5],[671.3,119.7],[672.5,119.0],[673.7,119.7],[674.8,121.5],[676.0,124.0],[677.2,126.5],[678.3,128.3],[679.5,129.0],[680.7,128.3],[681.8,126.5],[683.0,124.0],[684.2,121.5],[685.3,119.7],[686.5,119.0],[687.7,119.7],[688.8,121.5],[690.0,124.0],[691.2,126.5],[692.3,128.3],[693.5,129.0],[694.7,128.3],[695.8,126.5],[697.0,124.0],[698.2,121.5],[699.3,119.7],[700.5,119.0],[701.7,119.7],[702.8,121.5],[704.0,124.0],[705.2,126.5],[706.3,128.3],[707.5,129.0],[708.7,128.3],[709.8,126.5],[711.0,124.0],[712.2,121.5],[713.3,119.7],[714.5,119.0],[715.7,119.7],[716.8,121.5],[718.0,124.0],[719.2,126.5],[720.3,128.3],[721.5,129.0],[722.7,128.3],[723.8,126.5],[725.0,124.0],[726.2,121.5],[727.3,119.7],[728.5,119.0],[729.7,119.7],[730.8,121.5],[732.0,124.0]],"c":"accent","w":1.8},{"t":"arrow","p":[730.0,124.0,742,124],"c":"accent","w":1.8,"head":7},{"t":"poly","pts":[[662.0,146.0],[663.2,148.5],[664.3,150.3],[665.5,151.0],[666.7,150.3],[667.8,148.5],[669.0,146.0],[670.2,143.5],[671.3,141.7],[672.5,141.0],[673.7,141.7],[674.8,143.5],[676.0,146.0],[677.2,148.5],[678.3,150.3],[679.5,151.0],[680.7,150.3],[681.8,148.5],[683.0,146.0],[684.2,143.5],[685.3,141.7],[686.5,141.0],[687.7,141.7],[688.8,143.5],[690.0,146.0],[691.2,148.5],[692.3,150.3],[693.5,151.0],[694.7,150.3],[695.8,148.5],[697.0,146.0],[698.2,143.5],[699.3,141.7],[700.5,141.0],[701.7,141.7],[702.8,143.5],[704.0,146.0],[705.2,148.5],[706.3,150.3],[707.5,151.0],[708.7,150.3],[709.8,148.5],[711.0,146.0],[712.2,143.5],[713.3,141.7],[714.5,141.0],[715.7,141.7],[716.8,143.5],[718.0,146.0],[719.2,148.5],[720.3,150.3],[721.5,151.0],[722.7,150.3],[723.8,148.5],[725.0,146.0],[726.2,143.5],[727.3,141.7],[728.5,141.0],[729.7,141.7],[730.8,143.5],[732.0,146.0]],"c":"accent","w":1.8},{"t":"arrow","p":[730.0,146.0,742,146],"c":"accent","w":1.8,"head":7},{"t":"text","p":[640,236],"s":"emissione stimolata","c":"ax","size":11},{"t":"text","p":[380,264],"s":"fotoni disegnati come onde; il punto indica il livello occupato dopo il processo","c":"muted","size":10}]}
---
I tre processi di Einstein per un atomo a due livelli. Nell'assorbimento un fotone scompare e l'atomo sale; nell'emissione spontanea l'atomo scende ed emette un fotone in una direzione qualunque; nell'emissione stimolata un fotone in arrivo provoca la discesa, ed escono due fotoni identici.
:::

## L'inversione {#inversione}

Per ottenere un laser bisogna rovesciare la situazione, con più atomi nel livello alto che in quello basso: è l'**inversione di popolazione**. Scaldare non basta, perché anche a temperatura infinita le popolazioni potrebbero al massimo eguagliarsi. Serve un processo fuori dall'equilibrio, il **pompaggio**, che porta energia agli atomi con lampi di luce, scariche elettriche o reazioni chimiche, e serve un livello che vive abbastanza a lungo da accumulare atomi eccitati, detto **metastabile**.

Il laser di Rael usa un cristallo di granato di ittrio e alluminio drogato con ioni di neodimio, illuminato da diodi laser. Gli ioni salgono a un livello alto e scivolano in pochi miliardesimi di secondo su un livello metastabile, che vive circa un quarto di millisecondo. Il salto da quel livello a uno intermedio, a sua volta quasi vuoto, emette infrarosso a 1064 nanometri; un secondo cristallo ne raddoppia la frequenza, e ne esce il verde a 532. Due specchi, uno dei quali lascia uscire una piccola parte della luce, rimandano i fotoni avanti e indietro nel cristallo: soltanto quelli che viaggiano lungo l'asse vengono amplificati a lungo, e il fascio che esce è stretto e di un solo colore.

## Pochi fotoni di ritorno {#ritorno}

Tobia chiede quanta luce torni indietro. Raimondo risponde con un conto che lo stupisce ogni volta. Un impulso contiene centinaia di milioni di miliardi di fotoni. La nube ne diffonde una piccola parte, in tutte le direzioni, e soltanto la frazione che cade sullo specchio del telescopio, largo mezzo metro, arriva al rivelatore: da 70 chilometri di distanza, qualche decina di fotoni per impulso, a volte meno. Il rivelatore è un fotomoltiplicatore, capace di contare i fotoni uno a uno, e il filtro davanti a lui lascia passare soltanto una finestra di un decimo di nanometro attorno a 532: la luce delle stelle e delle aurore, sparsa su tutti i colori, viene quasi tutta respinta. Il laser spara venti impulsi al secondo, e il programma della stazione somma le eco di migliaia di impulsi prima di disegnare il profilo della notte.

Il raggio è innocuo per chi lo guarda dal suolo, perché sale in verticale e si allarga, ma l'apertura sul tetto ha un interruttore che lo spegne quando un veicolo aereo della colonia passa sopra la stazione. Raimondo mostra a Tobia anche gli occhiali che indossa quando regola il cristallo, con lenti che assorbono il verde e l'infrarosso: un fascio laser riflesso da una superficie lucida può danneggiare la retina in una frazione di secondo.

## Dal maser al laser {#storia}

Il primo amplificatore a emissione stimolata non usava la luce. Nel 1954 Charles Townes, James Gordon e Herbert Zeiger, alla Columbia University di New York, separarono le molecole di ammoniaca nello stato superiore di una transizione a 23,87 gigahertz e le mandarono in una cavità risonante: era il **maser**, dalle iniziali inglesi di amplificazione di microonde per emissione stimolata di radiazione. Il 16 maggio 1960, nei laboratori Hughes in California, Theodore Maiman fece funzionare il primo **laser**, con un cilindretto di rubino pompato da una lampada flash a spirale, che emetteva luce rossa a 694,3 nanometri. Nei decenni successivi i laser sono entrati nei lettori di dischi, nelle fibre ottiche, nella chirurgia degli occhi e negli strumenti di misura come quello di Rael.

## Il laser del pianeta {#naturale}

Raimondo ha una sorpresa per Tobia. Sul tetto c'è anche uno spettrometro infrarosso che osserva l'alta atmosfera all'orizzonte. Nella banda dell'anidride carbonica attorno a 10,4 micrometri, la luce che arriva dagli strati sopra i settanta chilometri è più intensa di quanto permetterebbe la loro temperatura. Lassù la luce della stella pompa le molecole di anidride carbonica in un livello di vibrazione eccitato, e l'aria è così rarefatta che gli urti, che tenderebbero a riportarle all'equilibrio, sono rari: le molecole restano a lungo nel livello alto, e una parte della radiazione esce amplificata per emissione stimolata.

È un laser naturale, e la Terra lo conosce da vicino. Nel 1981 Michael Mumma e i suoi colleghi, osservando Marte con uno spettrometro infrarosso ad altissima risoluzione, trovarono che l'anidride carbonica della sua alta atmosfera amplificava la radiazione a 10,4 micrometri invece di assorbirla; poco dopo lo stesso fenomeno fu visto su Venere. È lo stesso meccanismo dei laser industriali ad anidride carbonica, che tagliano lamiere d'acciaio con fasci infrarossi attorno a 10 micrometri. Tobia osserva che l'atmosfera del suo pianeta è fatta quasi tutta del gas di quei laser.

## Riassunto {#riassunto}

Un atomo scambia fotoni con la radiazione per assorbimento, emissione spontanea ed emissione stimolata; nell'emissione stimolata il nuovo fotone è identico a quello che l'ha provocato, e la luce viene amplificata. All'equilibrio termico il livello alto è sempre meno popolato di quello basso, di un fattore $e^{-\Delta E/kT}$, e l'assorbimento vince. Un laser richiede un'inversione di popolazione, ottenuta pompando energia fuori dall'equilibrio e sfruttando un livello metastabile; due specchi selezionano i fotoni lungo l'asse. Il maser di Townes del 1954 e il laser a rubino di Maiman del 1960 aprirono la strada; le alte atmosfere di anidride carbonica di Marte, di Venere e del pianeta sono laser naturali.

## Domande di controllo {#controllo}

::: esercizio L'eco della nube [base]
Un'eco del laser arriva 470 μs dopo l'impulso. A che quota sta la nube?
>>> soluzione
$h=ct/2=3{,}0\times10^8\times4{,}7\times10^{-4}/2\approx7{,}0\times10^4$ m, cioè circa 70 km.
:::

::: esercizio La popolazione all'equilibrio [medio]
Per due livelli separati da 2,33 eV, alla temperatura di {{T|0}} K, quanto vale l'esponente $\Delta E/kT$? Si usi $k=8{,}617\times10^{-5}$ eV/K.
>>> soluzione
$2{,}33/(8{,}617\times10^{-5}\times{{T|0}})\approx{{x|0}}$; il rapporto fra le popolazioni è circa $10^{-{{ex|0}}}$.
:::

::: esercizio I fotoni di un impulso [avanzato]
Un impulso verde a 532 nm trasporta 0,10 J. Quanti fotoni contiene?
>>> soluzione
Un fotone porta $1240/532\approx2{,}33$ eV, cioè $3{,}73\times10^{-19}$ J; i fotoni sono $0{,}10/3{,}73\times10^{-19}\approx2{,}7\times10^{17}$.
:::

::: esercizio Il filtro della stazione [medio]
Il filtro lascia passare una finestra di 0,10 nm attorno a 532 nm, mentre la luce diffusa del cielo occupa uniformemente, diciamo, i 300 nm del visibile. Di quale fattore il filtro riduce il fondo rispetto a un rivelatore senza filtro?
>>> soluzione
$300/0{,}10=3000$: il fondo si riduce di circa tremila volte, mentre la luce del laser passa quasi tutta.
:::
