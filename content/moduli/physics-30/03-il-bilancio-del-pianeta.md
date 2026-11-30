---
id: m03
titolo: Il bilancio del pianeta
sottotitolo: Capitolo di campo nella stazione di Rari, dove due radiometri puntati uno verso la stella e uno verso il ghiaccio misurano l'energia che arriva e quella che riparte, per capire come la legge di Stefan-Boltzmann dà la potenza di una stella, quanto ne arriva al pianeta, quale temperatura il pianeta avrebbe senza atmosfera, quanto conta il ghiaccio che riflette e quanto vale l'effetto serra di un'aria sottile di anidride carbonica
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:stazione
concetti: legge di Stefan-Boltzmann; temperatura, raggio e luminosità delle stelle; temperatura di equilibrio dei pianeti; effetto serra
fonti: Libro della galassia, capitolo «Radiazione termica e luce delle stelle», paragrafi «La legge di Stefan-Boltzmann», «Temperatura, raggio e luminosità delle stelle» e «La temperatura di equilibrio dei pianeti»
c-rs: sqrt(Lstar)/(7760/5772)^2
c-ss: flux*1361
c-teq: (flux*1361*(1-albedo)/(4*5.67e-8))^0.25
c-teq0: (flux*1361/(4*5.67e-8))^0.25
c-teq3: (flux*1361*0.7/(4*5.67e-8))^0.25
c-gh: T-(flux*1361*(1-albedo)/(4*5.67e-8))^0.25
c-dh: dayH
c-q4: flux*1361/4
c-qa: flux*1361/4*(1-albedo)
c-qs: 5.67e-8*T^4
---
## I due radiometri {#radiometri}

La stazione di Rari sorge su un dosso di roccia fra il borgo di {{colonia}} e la distesa di ghiaccio, ed è il punto in cui il pianeta tiene la contabilità della sua energia. Sul tetto due radiometri lavorano giorno e notte: uno guarda verso l'alto e misura la radiazione che arriva dalla stella e dal cielo, l'altro guarda verso il basso e misura quella che il ghiaccio riflette ed emette. Elin Gustafsson vi porta Samuele Vianello per mostrargli i registri di un anno intero. Prima di guardarli, gli propone di prevedere i numeri con tre leggi.

## La potenza di una stella {#potenza}

La prima legge è quella di Stefan-Boltzmann: un corpo nero a temperatura $T$ emette per unità di superficie la potenza $\sigma T^4$. Il fisico austriaco Josef Stefan la ricavò nel 1879 dalle misure, e il suo allievo Ludwig Boltzmann la dedusse nel 1884 dalla termodinamica della radiazione. Una stella irraggia quasi come un corpo nero sferico di raggio $R$, e la sua potenza totale, la luminosità, vale

$$L = 4\pi R^2\sigma T^4.$$

La temperatura che compare nella formula si chiama temperatura efficace: è quella del corpo nero che emette la stessa potenza per unità di superficie della stella. La fotosfera del Sole, a 5772 kelvin, emette circa 63 milioni di watt per metro quadrato, e moltiplicando per la superficie della sfera solare si ottiene una luminosità di $3{,}83 \times 10^{26}$ watt.

Per confrontare una stella con il Sole conviene scrivere la legge in rapporti:

$$\frac{L}{L_\odot} = \left(\frac{R}{R_\odot}\right)^2\left(\frac{T}{T_\odot}\right)^4.$$

La stella del pianeta ha una temperatura di circa 7760 kelvin e una luminosità di circa {{Lstar|0}} volte quella del Sole. Il rapporto delle temperature, elevato alla quarta, vale circa 3,3: per irraggiare dieci volte più del Sole, la stella deve avere una superficie circa tre volte più grande, e un raggio di circa {{rs|2}} raggi solari.

## Quanto ne arriva {#flusso}

La seconda legge è geometrica. La potenza della stella si distribuisce su sfere sempre più grandi, e alla distanza $d$ ogni metro quadrato perpendicolare ai raggi riceve

$$S = \frac{L}{4\pi d^2}.$$

Alla distanza della Terra dal Sole questo flusso vale circa 1361 watt per metro quadrato, la costante solare. Il pianeta riceve dalla sua stella circa {{ss|0}} watt per metro quadrato: dieci volte la luminosità del Sole, divisa per il quadrato di una distanza circa tre volte e mezzo maggiore. Il radiometro rivolto verso l'alto, a mezzogiorno e con la stella alta, misura un valore di poco inferiore, perché l'atmosfera sottile assorbe e diffonde una piccola parte della luce.

## La temperatura senza atmosfera {#equilibrio}

La terza legge è un bilancio. Un pianeta senza sorgenti interne di calore riceve energia dalla stella e la riemette nell'infrarosso. Intercetta la luce con la sua sezione, un disco di area $\pi R_p^2$, e ne riflette nello spazio una frazione $A$, chiamata albedo; irraggia invece da tutta la superficie sferica, di area $4\pi R_p^2$, se la rotazione e l'aria distribuiscono il calore fra il giorno e la notte. Uguagliando la potenza assorbita e quella emessa, il raggio del pianeta si semplifica e resta la temperatura di equilibrio:

$$T_{\text{eq}} = \left[\frac{S\,(1 - A)}{4\sigma}\right]^{1/4}.$$

Il fattore quattro viene dal rapporto fra la superficie della sfera e quella del disco: in media ogni metro quadrato del pianeta riceve un quarto del flusso che arriva perpendicolare. Per la Terra, con un'albedo di circa 0,30, la formula dà circa 255 kelvin, diciotto gradi sotto zero.

Il pianeta ha un'albedo di circa 0,57, molto alta, perché il ghiaccio e la brina di anidride carbonica riflettono più di metà della luce. Con questo valore la temperatura di equilibrio vale circa {{teq|0}} kelvin. Samuele nota che, se il pianeta fosse nero come il carbone, con albedo zero, salirebbe a circa {{teq0|0}} kelvin. Il ghiaccio, da solo, raffredda il pianeta di una cinquantina di gradi.

## Il ghiaccio che si difende {#ghiaccio}

Elin fa notare a Samuele un circolo che i climatologi conoscono bene. Un pianeta più freddo forma più ghiaccio, il ghiaccio aumenta l'albedo, l'albedo più alta raffredda ancora il pianeta. Un pianeta più caldo perde ghiaccio, scopre roccia scura, assorbe più luce e si scalda ancora. Se l'albedo del pianeta scendesse da 0,57 a 0,30, quella della Terra, la temperatura di equilibrio salirebbe a circa {{teq3|0}} kelvin, quasi trenta gradi in più. Il ghiaccio rende il clima del pianeta sensibile a ogni cambiamento della sua superficie, e per questo la stazione di Rari registra anche la polvere che si deposita sulla distesa.

## L'effetto serra di un'aria sottile {#serra}

Ora Elin apre i registri. La temperatura media della superficie, misurata dai radiometri durante un anno, vale circa {{T|0}} kelvin, circa {{gh|0}} gradi più della temperatura di equilibrio. La differenza è l'effetto serra. L'anidride carbonica è quasi trasparente alla luce della stella, che cade soprattutto nel visibile e nell'ultravioletto vicino, e lascia arrivare la luce al suolo. Il suolo emette nell'infrarosso, intorno ai tredici micrometri, e in quella regione l'anidride carbonica ha una banda di assorbimento intensa, intorno ai quindici micrometri. Una parte della radiazione del suolo viene assorbita dall'aria e rimandata in parte verso il basso, e il suolo deve essere più caldo per smaltire la stessa potenza verso lo spazio.

Sul pianeta l'atmosfera è sottile, una quarantina di volte meno densa di quella terrestre, e l'effetto serra vale una decina di gradi. Sulla Terra, con il vapore acqueo e l'anidride carbonica di un'atmosfera più densa, vale circa 33 gradi: la temperatura media della superficie è di circa 288 kelvin. Marte, con un'atmosfera ancora più sottile di quella del pianeta, ha una temperatura media di circa 210 kelvin, vicina a quella di equilibrio. Venere è il caso estremo: le sue nubi riflettono più di tre quarti della luce del Sole, e la sua temperatura di equilibrio sarebbe di circa 227 kelvin; la sua atmosfera densa di anidride carbonica produce invece un effetto serra di circa cinquecento kelvin, e la superficie arriva a circa 737.

## Il conto in watt {#conto}

Samuele traduce il bilancio in watt per metro quadrato di superficie, mediati su tutto il pianeta e su tutto l'anno. Dalla stella arrivano in media circa {{q4|0}} watt per metro quadrato, un quarto del flusso perpendicolare. Il ghiaccio e l'aria ne rimandano nello spazio più di metà, e il pianeta ne assorbe circa {{qa|0}}. In equilibrio la stessa potenza deve ripartire verso lo spazio come radiazione infrarossa. Il radiometro rivolto verso il basso, però, dice che il suolo, alla sua temperatura media, emette circa {{qs|0}} watt per metro quadrato, più di quanti il pianeta ne assorba. La differenza corrisponde alla radiazione che l'anidride carbonica intercetta e rimanda verso il basso, e il radiometro rivolto verso l'alto la registra, di notte, come un debole bagliore infrarosso del cielo.

## Un giorno lungo {#giorno}

La formula della temperatura di equilibrio suppone che il calore si distribuisca bene fra il giorno e la notte. Sul pianeta il giorno dura {{dh|1}} ore, e l'aria sottile trasporta poco calore: i radiometri mostrano che il ghiaccio, a mezzogiorno, è decine di gradi più caldo che all'alba. Se il calore non si distribuisse affatto, e ogni punto illuminato irraggiasse soltanto la luce che riceve, il punto sotto la stella raggiungerebbe una temperatura data dalla stessa formula senza il fattore quattro, e il lato in ombra si raffredderebbe molto di più. La temperatura media che si ottiene in quel caso è più bassa, perché la quarta potenza fa pesare di più le zone calde nell'emissione. La realtà del pianeta sta fra i due estremi, e la temperatura di equilibrio resta un punto di riferimento, utile per stimare quanto l'atmosfera e la superficie cambino le cose.

## Riassunto {#riassunto}

La luminosità di una stella vale $L = 4\pi R^2\sigma T^4$, e in rapporti con il Sole $L/L_\odot = (R/R_\odot)^2(T/T_\odot)^4$: la stella del pianeta, dieci volte più luminosa del Sole a 7760 K, ha un raggio di circa 1,75 raggi solari. Il flusso alla distanza $d$ vale $L/(4\pi d^2)$, circa 1140 W/m² per il pianeta. Un pianeta che ridistribuisce il calore ha temperatura di equilibrio $[S(1-A)/(4\sigma)]^{1/4}$: con l'albedo alta del ghiaccio, 0,57, circa 216 K, una cinquantina di gradi meno che con albedo nulla. Il ghiaccio amplifica i cambiamenti del clima. La temperatura media misurata, circa 226 K, supera quella di equilibrio di una decina di gradi: è l'effetto serra dell'anidride carbonica sottile, contro i 33 K della Terra e i circa 500 K di Venere.

## Domande di controllo {#controllo}

::: esercizio La luminosità di Sirio [base]
Sirio A ha un raggio di 1,71 raggi solari e una temperatura di 9850 K. Quante volte è più luminosa del Sole?
>>> soluzione
$L/L_\odot = 1{,}71^2 \times (9850/5772)^4 \approx 2{,}92 \times 8{,}48 \approx 25$.
:::

::: esercizio Il pianeta più lontano [medio]
Se il pianeta fosse il doppio più lontano dalla stella, con la stessa albedo, quale sarebbe la sua temperatura di equilibrio?
>>> soluzione
Il flusso diventerebbe quattro volte più piccolo, e la temperatura, che va come $S^{1/4}$, si dividerebbe per $\sqrt 2$: circa $216/1{,}41 \approx 153$ K.
:::

::: esercizio La temperatura sotto la stella [avanzato]
Un punto di ghiaccio con albedo 0,57 riceve a mezzogiorno il flusso pieno della stella, 1140 W/m², e lo riemette tutto senza distribuirlo. Quale temperatura raggiunge? E un punto di roccia scura con albedo 0,10?
>>> soluzione
Per il ghiaccio $T = [1140 \times 0{,}43/5{,}67 \times 10^{-8}]^{1/4} \approx 305$ K; per la roccia $[1140 \times 0{,}90/5{,}67 \times 10^{-8}]^{1/4} \approx 366$ K. Nella realtà il ghiaccio si ferma prima, perché a quelle temperature sublima o fonde e consuma energia.
:::

::: esercizio La temperatura di Marte [medio]
Marte riceve dal Sole circa 586 W/m² e ha un'albedo di circa 0,25. Quale temperatura di equilibrio ha, e come si confronta con la sua temperatura media di circa 210 K?
>>> soluzione
$T_{\text{eq}} = [586 \times 0{,}75/(4 \times 5{,}67 \times 10^{-8})]^{1/4} \approx 210$ K: l'atmosfera sottile di Marte produce un effetto serra di pochi kelvin.
:::
