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
