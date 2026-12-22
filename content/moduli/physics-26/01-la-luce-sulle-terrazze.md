---
id: m01
titolo: La luce sulle terrazze
sottotitolo: Capitolo di campo sulle terrazze della città, all'alba, dove la luce della stella arriva dopo mezz'ora di viaggio, per capire che cos'è un'onda elettromagnetica, perché viaggia senza bisogno di un mezzo, che cosa misurano la sua lunghezza d'onda e la sua frequenza, quanta energia trasporta e perché il flusso di una stella cala con il quadrato della distanza
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: campi che si propagano; velocità della luce e costanti del vuoto; spettro elettromagnetico; intensità e vettore di Poynting; legge dell'inverso del quadrato; costante solare e flusso dei pianeti; luminosità delle stelle
fonti: Libro della galassia, capitolo «Onde elettromagnetiche e pressione della luce», paragrafi «Campi che si propagano», «Lo spettro elettromagnetico e le finestre del cielo», «L'energia trasportata e l'intensità» e «L'inverso del quadrato e la costante solare»
c-tl: a*1.496e11/3e8/60
c-wm: flux*1361
c-em: sqrt(2*flux*1361/(3e8*8.854e-12))
c-bm: sqrt(2*flux*1361/(3e8*8.854e-12))/3e8*1e6
c-ds: sqrt(Lstar)
c-pr: flux*1361/3e8*1e6
c-fx: 100*flux
---
## L'alba sulle terrazze {#alba}

Le terrazze di {{colonia}} guardano verso est, e all'alba i coloni che salgono a lavorare nelle serre vedono la stella sorgere sopra il mare. Benedetta Ruggeri ci sale ogni mattina con Chidinma Nnamdi, l'astronoma dell'osservatorio, che le ha proposto un esercizio: capire che cosa arriva, esattamente, quando la luce della stella tocca le terrazze. La risposta di Chidinma è che arriva un'onda, fatta di campi elettrici e magnetici, partita dalla stella circa {{tl|0}} minuti prima. Fra la stella e il pianeta nessuna materia vibra, e la luce attraversa il vuoto da sola.

## Un'onda fatta di campi {#campi}

Un campo elettrico che cambia nel tempo produce un campo magnetico, e un campo magnetico che cambia nel tempo produce un campo elettrico. La seconda affermazione è la legge di Faraday, che fa funzionare i generatori della colonia; la prima è il contributo di Maxwell, la corrente di spostamento. Insieme permettono ai due campi di sostenersi a vicenda e di allontanarsi dalla sorgente: un campo elettrico che oscilla genera un campo magnetico che oscilla, che a sua volta rigenera il campo elettrico un poco più avanti.

In un'onda elettromagnetica che viaggia nel vuoto i due campi sono perpendicolari fra loro e perpendicolari alla direzione di propagazione: l'onda è trasversale. Oscillano in fase, raggiungendo il massimo negli stessi punti e negli stessi istanti, e il rapporto fra le loro ampiezze è fisso:

$$E = cB.$$

Il verso di propagazione è quello del prodotto vettoriale $\vec E \times \vec B$. Benedetta chiede come possa un'onda propagarsi senza un mezzo, visto che il suono, sul pianeta, ha bisogno dell'aria. Chidinma risponde che il suono è un'onda della materia, una successione di compressioni dell'aria, mentre la luce è un'onda dei campi, e i campi esistono anche nel vuoto. Per due secoli i fisici avevano cercato un mezzo invisibile che trasportasse la luce, l'etere, senza mai trovarlo.

::: figura libro-onda
{"w":760,"h":295,"items":[{"t":"arrow","p":[70,150,730,150],"c":"ax","w":1.8,"head":8},{"t":"text","p":[734,168],"s":"x","c":"ax","size":13,"a":"start"},{"t":"poly","pts":[[70,150.0],[74,142.4],[78,134.8],[82,127.4],[86,120.1],[90,113.1],[94,106.4],[98,100.0],[102,94.1],[106,88.6],[110,83.5],[114,79.1],[118,75.1],[122,71.8],[126,69.2],[130,67.1],[134,65.8],[138,65.1],[142,65.1],[146,65.8],[150,67.1],[154,69.2],[158,71.8],[162,75.1],[166,79.1],[170,83.5],[174,88.6],[178,94.1],[182,100.0],[186,106.4],[190,113.1],[194,120.1],[198,127.4],[202,134.8],[206,142.4],[210,150.0],[214,157.6],[218,165.2],[222,172.6],[226,179.9],[230,186.9],[234,193.6],[238,200.0],[242,205.9],[246,211.4],[250,216.5],[254,220.9],[258,224.9],[262,228.2],[266,230.8],[270,232.9],[274,234.2],[278,234.9],[282,234.9],[286,234.2],[290,232.9],[294,230.8],[298,228.2],[302,224.9],[306,220.9],[310,216.5],[314,211.4],[318,205.9],[322,200.0],[326,193.6],[330,186.9],[334,179.9],[338,172.6],[342,165.2],[346,157.6],[350,150.0],[354,142.4],[358,134.8],[362,127.4],[366,120.1],[370,113.1],[374,106.4],[378,100.0],[382,94.1],[386,88.6],[390,83.5],[394,79.1],[398,75.1],[402,71.8],[406,69.2],[410,67.1],[414,65.8],[418,65.1],[422,65.1],[426,65.8],[430,67.1],[434,69.2],[438,71.8],[442,75.1],[446,79.1],[450,83.5],[454,88.6],[458,94.1],[462,100.0],[466,106.4],[470,113.1],[474,120.1],[478,127.4],[482,134.8],[486,142.4],[490,150.0],[494,157.6],[498,165.2],[502,172.6],[506,179.9],[510,186.9],[514,193.6],[518,200.0],[522,205.9],[526,211.4],[530,216.5],[534,220.9],[538,224.9],[542,228.2],[546,230.8],[550,232.9],[554,234.2],[558,234.9],[562,234.9],[566,234.2],[570,232.9],[574,230.8],[578,228.2],[582,224.9],[586,220.9],[590,216.5],[594,211.4],[598,205.9],[602,200.0],[606,193.6],[610,186.9],[614,179.9],[618,172.6],[622,165.2],[626,157.6],[630,150.0],[634,142.4],[638,134.8],[642,127.4],[646,120.1],[650,113.1],[654,106.4],[658,100.0],[662,94.1],[666,88.6],[670,83.5],[674,79.1],[678,75.1],[682,71.8],[686,69.2],[690,67.1],[694,65.8],[698,65.1]],"c":"force","w":2.4},{"t":"poly","pts":[[70.0,150.0],[71.0,152.4],[72.1,154.8],[73.2,157.2],[74.4,159.5],[75.7,161.7],[77.1,163.8],[78.6,165.9],[80.3,167.8],[82.1,169.5],[84.2,171.1],[86.5,172.5],[88.9,173.8],[91.7,174.8],[94.6,175.7],[97.8,176.3],[101.3,176.8],[105.0,177.0],[109.0,177.0],[113.3,176.8],[117.8,176.3],[122.6,175.7],[127.7,174.8],[132.9,173.8],[138.5,172.5],[144.2,171.1],[150.1,169.5],[156.3,167.8],[162.6,165.9],[169.1,163.8],[175.7,161.7],[182.4,159.5],[189.2,157.2],[196.1,154.8],[203.0,152.4],[210.0,150.0],[217.0,147.6],[223.9,145.2],[230.8,142.8],[237.6,140.5],[244.3,138.3],[250.9,136.2],[257.4,134.1],[263.7,132.2],[269.9,130.5],[275.8,128.9],[281.5,127.5],[287.1,126.2],[292.3,125.2],[297.4,124.3],[302.2,123.7],[306.7,123.2],[311.0,123.0],[315.0,123.0],[318.7,123.2],[322.2,123.7],[325.4,124.3],[328.3,125.2],[331.1,126.2],[333.5,127.5],[335.8,128.9],[337.9,130.5],[339.7,132.2],[341.4,134.1],[342.9,136.2],[344.3,138.3],[345.6,140.5],[346.8,142.8],[347.9,145.2],[349.0,147.6],[350.0,150.0],[351.0,152.4],[352.1,154.8],[353.2,157.2],[354.4,159.5],[355.7,161.7],[357.1,163.8],[358.6,165.9],[360.3,167.8],[362.1,169.5],[364.2,171.1],[366.5,172.5],[368.9,173.8],[371.7,174.8],[374.6,175.7],[377.8,176.3],[381.3,176.8],[385.0,177.0],[389.0,177.0],[393.3,176.8],[397.8,176.3],[402.6,175.7],[407.7,174.8],[412.9,173.8],[418.5,172.5],[424.2,171.1],[430.1,169.5],[436.3,167.8],[442.6,165.9],[449.1,163.8],[455.7,161.7],[462.4,159.5],[469.2,157.2],[476.1,154.8],[483.0,152.4],[490.0,150.0],[497.0,147.6],[503.9,145.2],[510.8,142.8],[517.6,140.5],[524.3,138.3],[530.9,136.2],[537.4,134.1],[543.7,132.2],[549.9,130.5],[555.8,128.9],[561.5,127.5],[567.1,126.2],[572.3,125.2],[577.4,124.3],[582.2,123.7],[586.7,123.2],[591.0,123.0],[595.0,123.0],[598.7,123.2],[602.2,123.7],[605.4,124.3],[608.3,125.2],[611.1,126.2],[613.5,127.5],[615.8,128.9],[617.9,130.5],[619.7,132.2],[621.4,134.1],[622.9,136.2],[624.3,138.3],[625.6,140.5],[626.8,142.8],[627.9,145.2],[629.0,147.6],[630.0,150.0],[631.0,152.4],[632.1,154.8],[633.2,157.2],[634.4,159.5],[635.7,161.7],[637.1,163.8],[638.6,165.9],[640.3,167.8],[642.1,169.5],[644.2,171.1],[646.5,172.5],[648.9,173.8],[651.7,174.8],[654.6,175.7],[657.8,176.3],[661.3,176.8],[665.0,177.0]],"c":"force2","w":2.4},{"t":"arrow","p":[105,150,105,89.9],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[105,150,81.7,169.1],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[140,150,140,65.0],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[140,150,107.0,177.0],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[175,150,175,89.9],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[175,150,151.7,169.1],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[245,150,245,210.1],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[245,150,268.3,130.9],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[280,150,280,235.0],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[280,150,313.0,123.0],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[315,150,315,210.1],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[315,150,338.3,130.9],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[385,150,385,89.9],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[385,150,361.7,169.1],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[420,150,420,65.0],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[420,150,387.0,177.0],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[455,150,455,89.9],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[455,150,431.7,169.1],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[525,150,525,210.1],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[525,150,548.3,130.9],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[560,150,560,235.0],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[560,150,593.0,123.0],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[595,150,595,210.1],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[595,150,618.3,130.9],"c":"force2","w":1.3,"head":6},{"t":"arrow","p":[665,150,665,89.9],"c":"force","w":1.3,"head":6},{"t":"arrow","p":[665,150,641.7,169.1],"c":"force2","w":1.3,"head":6},{"t":"text","p":[140,55],"s":"E","c":"force","size":15},{"t":"text","p":[108,198],"s":"B","c":"force2","size":15},{"t":"line","p":[280,50,560,50],"c":"muted","w":1.2},{"t":"line","p":[280,44,280,56],"c":"muted","w":1.2},{"t":"line","p":[560,44,560,56],"c":"muted","w":1.2},{"t":"text","p":[420,40],"s":"λ","c":"muted","size":13},{"t":"arrow","p":[560,262,660,262],"c":"accent","w":2.2,"head":8},{"t":"text","p":[610,282],"s":"propagazione a velocità c","c":"accent","size":11},{"t":"text","p":[150,262],"s":"E ⊥ B ⊥ direzione di propagazione,  E/B = c","c":"ax","size":11,"a":"start"}]}
---
Un'onda elettromagnetica piana che si propaga lungo $x$. Il campo elettrico oscilla nel piano verticale, il campo magnetico nel piano orizzontale; i due campi sono in fase e i loro valori stanno nel rapporto $E/B=c$. Le ampiezze relative sono scelte per la leggibilità.
:::

## La velocità della luce {#velocita}

Dalle equazioni di Maxwell la velocità dell'onda risulta fissata da due costanti che si misurano in laboratorio con condensatori e bobine, la costante dielettrica del vuoto $\varepsilon_0$ e la permeabilità magnetica del vuoto $\mu_0$:

$$c = \frac{1}{\sqrt{\mu_0\varepsilon_0}} = \frac{1}{\sqrt{4\pi \times 10^{-7} \times 8{,}854 \times 10^{-12}}} \approx 3{,}00 \times 10^{8}\ \text{m/s}.$$

Quando Maxwell fece questo conto, nel 1864, trovò un numero vicinissimo alla velocità della luce misurata dagli astronomi e dai fisici, e ne concluse che la luce stessa è un'onda elettromagnetica. Da quella scoperta l'ottica divenne una parte dell'elettromagnetismo.

La luce della stella, che dista dal pianeta circa {{a|2}} volte la distanza fra la Terra e il Sole, impiega circa {{tl|0}} minuti ad arrivare. La stella che Benedetta vede sorgere è la stella di mezz'ora fa.

## Lunghezza d'onda e frequenza {#spettro}

Un'onda che oscilla con frequenza $f$ e viaggia alla velocità $c$ percorre, in un periodo, una lunghezza d'onda

$$\lambda = \frac{c}{f}.$$

La luce visibile ha lunghezze d'onda fra circa 400 nanometri, il violetto, e 700 nanometri, il rosso, e frequenze di alcune centinaia di migliaia di miliardi di hertz. Ma le onde elettromagnetiche sono tutte della stessa natura, e differiscono soltanto per la lunghezza d'onda. Dalle più lunghe alle più corte si chiamano onde radio, microonde, infrarosso, visibile, ultravioletto, raggi X e raggi gamma. Le antenne della stazione meteorologica ricevono onde lunghe decine di centimetri, i forni a microonde delle cucine della colonia usano onde di circa dodici centimetri, gli strumenti medici usano raggi X di una frazione di nanometro.

Una stella emette in tutte queste bande, con un massimo che dipende dalla temperatura della sua superficie. La stella del pianeta, più calda del Sole, ha il massimo d'emissione intorno ai 370 nanometri, appena oltre il violetto, ed emette una parte di ultravioletto molto maggiore di quella del Sole. Per questo le visiere dei coloni filtrano l'ultravioletto con cura.

## Quanta energia porta la luce {#intensita}

Oltre a propagarsi, l'onda trasporta energia. La quantità che conta per chi riceve la luce è l'intensità, l'energia che attraversa ogni secondo un metro quadrato perpendicolare alla direzione di propagazione, misurata in watt per metro quadrato. In ogni istante il flusso d'energia è descritto dal vettore di Poynting,

$$\vec S = \frac{1}{\mu_0}\,\vec E \times \vec B,$$

che punta nel verso di propagazione e ha per modulo la potenza per unità di superficie. La media nel tempo del suo modulo è l'intensità, che per un'onda sinusoidale con ampiezza $E_0$ del campo elettrico vale

$$I = \tfrac12 c\,\varepsilon_0 E_0^2.$$

Al limite dell'atmosfera del pianeta la luce della stella porta circa {{wm|0}} watt per metro quadrato. Se fosse un'unica onda sinusoidale, il suo campo elettrico avrebbe un'ampiezza di circa {{em|0}} volt al metro e il suo campo magnetico di circa {{bm|1}} microtesla. In realtà la luce della stella è la somma di moltissime onde di frequenze e direzioni del campo diverse, ma l'ordine di grandezza dei campi è quello. Il campo elettrico è intenso, paragonabile a quello che si misura sotto una linea elettrica; il campo magnetico è più debole del campo magnetico terrestre.

## L'inverso del quadrato {#quadrato}

La stella emette ogni secondo un'energia fissata, la sua luminosità, che per la stella del pianeta è circa {{Lstar|0}} volte quella del Sole. A distanza $r$ quell'energia attraversa una sfera di superficie $4\pi r^2$, e quindi il flusso, la potenza per unità di superficie, vale

$$F = \frac{L}{4\pi r^2}.$$

Raddoppiare la distanza divide il flusso per quattro, triplicarla per nove. La legge dell'inverso del quadrato è una conseguenza della geometria e della conservazione dell'energia: niente si perde nel vuoto, ma la stessa energia si distribuisce su superfici sempre più grandi.

Alla distanza della Terra dal Sole il flusso del Sole vale circa 1361 watt per metro quadrato, il valore chiamato costante solare. Per una stella dieci volte più luminosa, lo stesso flusso si riceve a una distanza $\sqrt{10}$ volte maggiore, circa {{ds|2}} unità astronomiche. Il pianeta gira un poco più lontano, a circa {{a|2}} unità astronomiche, e riceve quindi circa il {{fx|0}}% del flusso terrestre, cioè {{wm|0}} watt per metro quadrato.

Lo stesso ragionamento spiega perché la zona in cui un pianeta può avere acqua liquida si allontana dalle stelle più luminose. Intorno a una stella dieci volte più luminosa del Sole, un pianeta alla distanza della Terra riceverebbe un flusso dieci volte maggiore, e sarebbe un forno.

## Dal limite dell'atmosfera al suolo {#suolo}

Non tutta la luce che arriva al limite dell'atmosfera raggiunge il suolo. L'aria del pianeta, sottile ma fatta quasi soltanto d'anidride carbonica, assorbe una parte dell'infrarosso in bande precise e diffonde un poco della luce blu, che colora il cielo. A mezzogiorno, con la stella alta e il cielo limpido, sulle terrazze arriva circa l'ottanta o il novanta per cento della luce del limite dell'atmosfera; all'alba, quando la luce attraversa uno strato d'aria molto più lungo, ne arriva una frazione minore, e più rossa. Le serre e i pannelli solari della colonia sono orientati per ricevere i raggi il più possibile perpendicolari, perché una superficie inclinata di un angolo $\theta$ rispetto alla perpendicolare intercetta soltanto la frazione $\cos\theta$ del flusso.

Durante le eclissi la luna del pianeta copre la stella, e in pochi minuti il flusso sulle terrazze crolla. L'osservatorio misura in quei minuti la luce che arriva dai bordi del disco della stella, e da come cala ricava informazioni sull'atmosfera della stella stessa.

## La luce spinge {#spinta}

Chidinma chiude la passeggiata con un'osservazione che Benedetta non si aspettava. La luce trasporta anche quantità di moto: una superficie nera che assorbe la luce della stella riceve una pressione uguale all'intensità divisa per la velocità della luce, circa {{pr|1}} micropascal. È una pressione minuscola, quasi dieci miliardi di volte più piccola di quella dell'aria del pianeta, ma su una vela leggera e grande, lontano dall'atmosfera, basta a spingere un satellite fra i pianeti. Il cantiere della colonia ne sta costruendo una.

## Riassunto {#riassunto}

La luce è un'onda elettromagnetica: un campo elettrico e un campo magnetico perpendicolari, in fase, che si rigenerano a vicenda e viaggiano nel vuoto alla velocità $c = 1/\sqrt{\mu_0\varepsilon_0} \approx 3{,}00 \times 10^{8}$ m/s, con $E = cB$. Lunghezza d'onda e frequenza sono legate da $\lambda = c/f$, e lo spettro va dalle onde radio ai raggi gamma. L'intensità, media del vettore di Poynting, vale $\tfrac12 c\varepsilon_0E_0^2$. Il flusso di una stella cala come $L/(4\pi r^2)$: il pianeta, a circa {{a|2}} unità astronomiche da una stella dieci volte più luminosa del Sole, riceve circa {{wm|0}} W/m². La luce trasporta anche quantità di moto, ed esercita una pressione $I/c$.

## Domande di controllo {#controllo}

::: esercizio La frequenza del verde [base]
Quale frequenza ha la luce verde da 530 nm?
>>> soluzione
$f = c/\lambda = 3{,}00 \times 10^{8}/5{,}30 \times 10^{-7} \approx 5{,}66 \times 10^{14}$ Hz.
:::

::: esercizio Il campo magnetico dell'onda [base]
In un'onda il campo elettrico ha un'ampiezza di 600 V/m. Qual è l'ampiezza del campo magnetico che lo accompagna?
>>> soluzione
$B = E/c = 600/(3{,}00 \times 10^{8}) = 2{,}0 \times 10^{-6}$ T, cioè 2 µT.
:::

::: esercizio La distanza doppia [base]
Quanti watt per metro quadrato riceverebbe un pianeta a una distanza doppia da questa stella?
>>> soluzione
Un quarto del flusso attuale, circa 245 W/m².
:::

::: esercizio Il pannello inclinato [medio]
Un pannello di 2,0 m² riceve la luce della stella con un angolo di 40° rispetto alla perpendicolare, con un'intensità al suolo di 850 W/m². Quanta potenza intercetta?
>>> soluzione
$P = IA\cos\theta = 850 \times 2{,}0 \times 0{,}766 \approx 1{,}3$ kW.
:::

::: esercizio La distanza di Marte [medio]
Il flusso del Sole su Marte, a 1,52 unità astronomiche, quanto vale?
>>> soluzione
$1361/1{,}52^2 \approx 589$ W/m², circa il 43% di quello terrestre.
:::
