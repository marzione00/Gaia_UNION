---
id: m03
titolo: Le altre misure della concentrazione e la solubilità
sottotitolo: Percentuali, parti per milione, frazione molare e molalità con le conversioni che passano per la densità, poi le curve di solubilità, le soluzioni soprassature e la legge di Henry per i gas, nel circuito di raffreddamento dell'osservatorio di {{pianeta}}
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:osservatorio
concetti: percentuali in massa e in volume; parti per milione e per miliardo; frazione molare e molalità; curve di solubilità e temperatura; soluzioni soprassature e cristallizzazione; solubilità dei gas e legge di Henry; molarità
fonti: R. Sander, Compilation of Henry's law constants (version 5.0.0) for water as solvent, Atmospheric Chemistry and Physics 23 (2023) 10901-12440; D. R. Lide (a cura di), CRC Handbook of Chemistry and Physics, 85ª edizione, CRC Press, 2004, sezione 8; World Health Organization, Guidelines for Drinking-water Quality, 4ª edizione con addendum, 2022; Libro della galassia, capitolo «Soluzioni e concentrazione», sezioni «Le percentuali», «Parti per milione e parti per miliardo», «Frazione molare e molalità», «Solubilità e soluzioni sature» e «I gas nei liquidi: la legge di Henry»
---
## L'osservatorio e la sua acqua {#osservatorio}

L'osservatorio di {{pianeta}}, su un rilievo a qualche ora da {{colonia}}, ha i rivelatori dei telescopi raffreddati da un circuito d'acqua con un antigelo, che passa in tubi sottili e cede il calore a radiatori esposti al cielo nero. La tecnica responsabile del circuito, ogni mese, ne controlla la composizione: quanto antigelo contiene, quanti sali si sono sciolti dalle tubature, quanto gas è disciolto. Ogni controllo usa una misura diversa della concentrazione, e il modulo le presenta una per una.

## Le percentuali {#percentuali}

La percentuale in massa è la massa di soluto in cento grammi di soluzione. Il circuito dell'osservatorio contiene glicole etilenico al 55 per cento in massa: in cento grammi di liquido, cinquantacinque sono di glicole e quarantacinque d'acqua. Con questa composizione il liquido resta fluido fino a circa quaranta gradi sotto zero, una temperatura che i radiatori raggiungono nella lunga notte del pianeta. La percentuale in volume si usa quando soluto e solvente sono liquidi, come per l'alcol delle bevande: un vino al 12 per cento in volume contiene 12 millilitri di etanolo puro in cento millilitri di vino. Attenzione, però: i volumi dei liquidi non si sommano esattamente, e mescolando 50 millilitri di etanolo e 50 d'acqua si ottengono circa 96 millilitri. In farmacia si usa spesso una terza percentuale, in massa su volume: grammi di soluto in cento millilitri di soluzione, come lo 0,9 per cento della soluzione fisiologica. Per evitare equivoci, una percentuale va sempre accompagnata dal suo tipo.

## Parti per milione e per miliardo {#ppm}

Per le tracce si usano unità più piccole. Una parte per milione, abbreviata ppm, è un grammo di soluto in un milione di grammi di soluzione, cioè un milligrammo per chilogrammo. Per le soluzioni acquose diluite, in cui un litro pesa quasi un chilogrammo, una parte per milione equivale a un milligrammo per litro. Una parte per miliardo è un microgrammo per litro. Le linee guida dell'Organizzazione mondiale della sanità per l'acqua potabile indicano, per esempio, 50 milligrammi per litro di nitrato e 10 microgrammi per litro di piombo: cinquanta parti per milione e dieci parti per miliardo. Per dare un'idea, dieci parti per miliardo corrispondono a un grammo di piombo sciolto in cento tonnellate d'acqua.

::: figura libro-concentrazioni
{"w":660,"h":282,"items":[{"t":"text","p":[420,22],"s":"concentrazione (mol/L, scala logaritmica)","c":"ax","size":12},{"t":"line","p":[250,36,250,252],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[250,268],"s":"10⁻⁸","c":"muted","size":11},{"t":"line","p":[318,36,318,252],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[318,268],"s":"10⁻⁶","c":"muted","size":11},{"t":"line","p":[386,36,386,252],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[386,268],"s":"10⁻⁴","c":"muted","size":11},{"t":"line","p":[454,36,454,252],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[454,268],"s":"10⁻²","c":"muted","size":11},{"t":"line","p":[522,36,522,252],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[522,268],"s":"10⁰","c":"muted","size":11},{"t":"line","p":[590,36,590,252],"c":"muted","w":0.8,"dash":true},{"t":"text","p":[590,268],"s":"10²","c":"muted","size":11},{"t":"text","p":[240,62],"s":"acido cloridrico concentrato","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,50,308.7,18],"c":"force2","r":1},{"t":"text","p":[564.7,64],"s":"12 M","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,96],"s":"cloruro nell'acqua di mare","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,84,263.1,18],"c":"force2","r":1},{"t":"text","p":[519.1,98],"s":"0,55 M","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,130],"s":"soluzione fisiologica","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,118,244.4,18],"c":"force2","r":1},{"t":"text","p":[500.4,132],"s":"0,154 M","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,164],"s":"glucosio nel sangue","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,152,193.8,18],"c":"force2","r":1},{"t":"text","p":[449.8,166],"s":"5 mM","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,198],"s":"nitrati, limite nell'acqua potabile","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,186,166.8,18],"c":"force2","r":1},{"t":"text","p":[422.8,200],"s":"0,8 mM","c":"ax","size":11,"a":"start"},{"t":"text","p":[240,232],"s":"piombo, limite nell'acqua potabile","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,220,23.2,18],"c":"force2","r":1},{"t":"text","p":[279.2,234],"s":"48 nM","c":"ax","size":11,"a":"start"}]}
---
Concentrazioni molari di alcune soluzioni, in scala logaritmica. Dall'acido concentrato al limite di legge per il piombo nell'acqua potabile ci sono più di otto ordini di grandezza.
:::

## Dalle parti per milione alla molarità {#ppm-molarita}

Le due scale si collegano con la massa molare. Cinquanta milligrammi per litro di ione nitrato, $\mathrm{NO_3^-}$, massa molare 62,0 grammi per mole, corrispondono a $0{,}050/62{,}0 \approx 8{,}1\cdot10^{-4}$ moli per litro, meno di una millimole. Dieci microgrammi per litro di piombo, con massa molare 207,2, corrispondono a circa $4{,}8\cdot10^{-8}$ moli per litro, cinquanta nanomoli. Il confronto mostra perché i chimici dell'acqua preferiscono i milligrammi e i microgrammi per litro: i numeri restano maneggevoli, e i limiti di legge si leggono senza potenze di dieci. Quando invece serve la stechiometria, per esempio per calcolare quanto reagente occorre per far precipitare il piombo, conviene passare alle moli. Un'avvertenza riguarda le specie: cinquanta milligrammi per litro «di nitrato» e cinquanta «di azoto nitrico» sono quantità diverse, perché nel secondo caso si conta soltanto la massa dell'azoto, 14,0 grammi per mole, e la stessa acqua contiene più di quattro volte tanto nitrato.

## Frazione molare e molalità {#molalita}

La frazione molare di un componente è il numero di sue moli diviso il numero totale di moli della soluzione; la somma delle frazioni molari vale uno. La molalità è il numero di moli di soluto per chilogrammo di solvente puro, escluso il soluto. Ha un vantaggio importante rispetto alla molarità: dipende soltanto da masse, e quindi non cambia con la temperatura, mentre la molarità cambia, perché il volume della soluzione si dilata scaldandosi. Per questo si usa la molalità quando si studiano le proprietà delle soluzioni a temperature diverse, come l'abbassamento della temperatura di congelamento dell'antigelo.

## Le conversioni {#conversioni}

Per passare da una misura all'altra serve spesso la densità della soluzione, che collega masse e volumi. L'acido cloridrico concentrato del laboratorio, al 37 per cento in massa e con densità 1,18 grammi per millilitro, è un buon esempio. In un litro ci sono 1180 grammi di soluzione, 437 di acido, 743 d'acqua: la molarità è $437/36{,}46 \approx 12{,}0$ M. In cento grammi di soluzione ci sono 37 grammi di acido, cioè 1,015 moli, in 63 grammi d'acqua: la molalità è $1{,}015/0{,}063 \approx 16{,}1$ moli per chilogrammo. Le moli d'acqua in quei 63 grammi sono 3,50: la frazione molare dell'acido vale $1{,}015/(1{,}015 + 3{,}50) \approx 0{,}22$. Tre numeri molto diversi, 12, 16 e 0,22, descrivono la stessa soluzione. Per le soluzioni diluite in acqua, invece, molarità e molalità quasi coincidono, perché un litro di soluzione contiene quasi esattamente un chilogrammo d'acqua.

## Le curve di solubilità {#curve}

La solubilità di un solido dipende dalla temperatura, e il grafico che la riporta si chiama curva di solubilità. Per la maggior parte dei sali la solubilità cresce con la temperatura, ma in modi molto diversi. Il nitrato di potassio passa da circa 32 grammi per cento grammi d'acqua a venti gradi a circa 169 a ottanta: una curva ripida. Il cloruro di sodio passa da 36 a 38: una curva quasi piatta. Il solfato di calcio, il gesso delle miniere di {{pianeta}}, ha un massimo verso i quaranta gradi e poi diminuisce, e alcuni sali, come il solfato di cerio, si sciolgono meno a caldo che a freddo. Le curve permettono di prevedere che cosa accade raffreddando una soluzione: una soluzione di nitrato di potassio satura a ottanta gradi, raffreddata a venti, deposita più dell'ottanta per cento del sale disciolto. È il principio della cristallizzazione frazionata, con cui si purificano molti sali.

::: figura libro-solubilita
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[530,""],"y":[215,""],"sx":5.0,"sy":0.82,"xt":[[0,"0"],[20,"20"],[40,"40"],[60,"60"],[80,"80"],[100,"100"]],"yt":[[50,"50"],[100,"100"],[150,"150"],[200,"200"],[250,"250"]]},{"t":"text","p":[40,26],"s":"solubilità (g per 100 g di acqua)","c":"ax","size":12,"a":"start"},{"t":"text","p":[610,292],"s":"temperatura (°C)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":5.0,"sy":0.82,"pts":[[0,13.3],[10,21.2],[20,31.6],[30,46],[40,63.9],[60,110.1],[80,168.8],[100,243.6]],"c":"force4","w":2.4},{"t":"circle","p":[80.0,239.1,3],"c":"force4"},{"t":"circle","p":[130.0,232.6,3],"c":"force4"},{"t":"circle","p":[180.0,224.1,3],"c":"force4"},{"t":"circle","p":[230.0,212.3,3],"c":"force4"},{"t":"circle","p":[280.0,197.6,3],"c":"force4"},{"t":"circle","p":[380.0,159.7,3],"c":"force4"},{"t":"circle","p":[480.0,111.6,3],"c":"force4"},{"t":"circle","p":[580.0,50.2,3],"c":"force4"},{"t":"text","p":[588.0,54.2],"s":"KNO₃","c":"force4","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":5.0,"sy":0.82,"pts":[[0,28],[10,31.2],[20,34.2],[30,37.2],[40,40.1],[50,42.6],[60,45.8],[80,51.3],[90,53.9],[100,56.3]],"c":"force3","w":2.4},{"t":"circle","p":[80.0,227.0,3],"c":"force3"},{"t":"circle","p":[130.0,224.4,3],"c":"force3"},{"t":"circle","p":[180.0,222.0,3],"c":"force3"},{"t":"circle","p":[230.0,219.5,3],"c":"force3"},{"t":"circle","p":[280.0,217.1,3],"c":"force3"},{"t":"circle","p":[330.0,215.1,3],"c":"force3"},{"t":"circle","p":[380.0,212.4,3],"c":"force3"},{"t":"circle","p":[480.0,207.9,3],"c":"force3"},{"t":"circle","p":[530.0,205.8,3],"c":"force3"},{"t":"circle","p":[580.0,203.8,3],"c":"force3"},{"t":"text","p":[588.0,207.8],"s":"KCl","c":"force3","size":12,"a":"start"},{"t":"plot","o":[80,250],"sx":5.0,"sy":0.82,"pts":[[0,35.7],[20,36.0],[50,37.0],[100,39.2]],"c":"force2","w":2.4},{"t":"circle","p":[80.0,220.7,3],"c":"force2"},{"t":"circle","p":[180.0,220.5,3],"c":"force2"},{"t":"circle","p":[330.0,219.7,3],"c":"force2"},{"t":"circle","p":[580.0,217.9,3],"c":"force2"},{"t":"text","p":[588.0,231.9],"s":"NaCl","c":"force2","size":12,"a":"start"}]}
---
Curve di solubilità in acqua di nitrato di potassio, cloruro di potassio e cloruro di sodio. La solubilità del nitrato di potassio cresce di quasi venti volte fra $0$ e $100\,^\circ\mathrm{C}$; quella del cloruro di sodio cambia di poco.
:::

## Le soluzioni soprassature {#soprassature}

Raffreddando con cura una soluzione satura a caldo, senza scuoterla e senza granelli di polvere, si può ottenere una soluzione che contiene più soluto di quanto la solubilità permetta: una soluzione soprassatura. È uno stato instabile, simile all'acqua sottoraffreddata, perché i cristalli hanno bisogno di un nucleo per cominciare a crescere. Basta un cristallino del soluto, o un urto, perché tutto l'eccesso cristallizzi in pochi secondi. Le borse calde riutilizzabili contengono una soluzione soprassatura di acetato di sodio: piegando una piastrina metallica nella borsa, si avvia la cristallizzazione, che libera calore e scalda la borsa a circa cinquanta gradi.

## I gas nei liquidi {#henry}

Anche i gas si sciolgono nei liquidi, e la loro solubilità segue una legge semplice, trovata da William Henry nel 1803: a temperatura costante, la concentrazione di un gas disciolto è proporzionale alla sua pressione parziale sopra il liquido,

$$c = k_H\,P .$$

Per l'ossigeno in acqua a 25 gradi la costante vale circa $1{,}3\cdot10^{-3}$ moli per litro e per atmosfera. Nell'aria della colonia, con 0,21 atmosfere di ossigeno, l'acqua ne scioglie circa $2{,}7\cdot10^{-4}$ moli per litro, cioè circa 8,7 milligrammi; il valore misurato è 8,3, un poco minore perché nell'aria umida l'ossigeno ha una pressione parziale un po' più bassa. È l'ossigeno che respirano i pesci degli acquari delle serre. Al contrario dei solidi, i gas si sciolgono meno a caldo che a freddo: scaldando l'acqua, il gas esce in bollicine prima ancora che l'acqua bolla. La legge spiega anche le bibite gassate: in bottiglia l'anidride carbonica sta sopra il liquido a qualche bar, e quando si apre il tappo la pressione scende, e il gas in eccesso esce in bolle.

Nel circuito dell'osservatorio questo fatto conta. Il liquido, riempito nella colonia a un bar, contiene azoto e ossigeno disciolti. Quando passa nei punti più caldi del circuito, vicino ai rivelatori, una parte del gas esce in bolle, che si raccolgono nei punti alti e bloccano la circolazione. Per questo il circuito ha valvole di sfiato, e il liquido viene degasato prima del riempimento.

## Che cosa ricordare {#ricordare}

Le percentuali, le parti per milione, la frazione molare e la molalità descrivono la stessa cosa da punti di vista diversi, e si convertono l'una nell'altra con le masse molari e la densità. La solubilità di un solido dipende dalla temperatura secondo la sua curva, e una soluzione raffreddata con cura può restare soprassatura. I gas si sciolgono in proporzione alla loro pressione parziale, e meno a caldo che a freddo. Ogni misura va accompagnata dall'indicazione precisa del suo tipo e della specie contata, per evitare errori che possono valere un fattore quattro o più.

## Domande {#esercizi}

::: esercizio La molalità del glicole [avanzato]
Il circuito contiene glicole etilenico, $\mathrm{C_2H_6O_2}$, massa molare 62,07 grammi per mole, al 55 per cento in massa. Calcola la molalità e la frazione molare del glicole.
>>> soluzione
In cento grammi: 55 grammi di glicole, 0,886 moli, e 45 grammi d'acqua, 2,50 moli. Molalità $0{,}886/0{,}045 \approx 19{,}7$ moli per chilogrammo; frazione molare $0{,}886/(0{,}886 + 2{,}50) \approx 0{,}26$.
:::

::: esercizio L'ossigeno sotto pressione [medio]
Un acquario delle serre è a una pressione di un bar con aria arricchita al 30 per cento d'ossigeno. Quanti milligrammi d'ossigeno si sciolgono in un litro d'acqua a 25 gradi, con una costante di Henry di $1{,}3\cdot10^{-3}$ moli per litro e per atmosfera?
>>> soluzione
La pressione parziale è 0,30 bar, cioè circa 0,296 atmosfere: $c = 1{,}3\cdot10^{-3} \times 0{,}296 \approx 3{,}85\cdot10^{-4}$ moli per litro, cioè circa 12 milligrammi.
:::
