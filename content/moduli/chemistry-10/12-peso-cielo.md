---
id: m12
titolo: Quanto pesa il cielo
sottotitolo: Una stima, fatta fra le dune a mezzaluna della costa di {{pianeta}}, della massa d'aria sopra ogni metro quadrato e di tutta l'atmosfera del pianeta, del numero delle sue molecole e della quantità di anidride carbonica che contiene, confrontate con la Terra
tipo: stima
livello: applica
minuti: 40
luogo: raro:barcane
concetti: pressione e sue unità; densità e massa molare dei gas; pressioni parziali e frazioni molari; legge di Avogadro e volume molare; ordini di grandezza
fonti: K. E. Trenberth, L. Smith, The mass of the atmosphere: a constraint on global analyses, Journal of Climate 18 (2005) 864-875; J. M. Wallace, P. V. Hobbs, Atmospheric Science: An Introductory Survey, 2ª edizione, Academic Press, 2006, capitolo 1; Libro della galassia, capitolo «Gas e stato aeriforme», sezioni «La pressione» e «Le miscele di gas»
c-col: pPa/g
c-col1: pPa/g/1000
c-sup: 4*pi*(R*1000)^2
c-matm: pPa/g*4*pi*(R*1000)^2
c-nmol: pPa/g*4*pi*(R*1000)^2/0.0285
c-mco2: pPa/g*4*pi*(R*1000)^2*co2*44/28.5
---
## Il vento sulle dune {#dune}

Sulla costa a sud di {{colonia}} il vento modella dune a mezzaluna, le barcane, che avanzano lentamente con le punte rivolte sottovento. Ingibjörg Eiríksdóttir vi accompagna un gruppo di studenti per installare un anemometro. Mentre lavorano, la sabbia scorre sulle tute rigide spinta da un vento di tre metri al secondo, che nell'aria densa spinge come un vento forte terrestre. Una studentessa chiede quanto pesi tutta quell'aria. Ingibjörg risponde con una stima in quattro passi.

## Primo passo: la colonna d'aria {#colonna}

La pressione al suolo è il peso dell'aria che sta sopra ogni metro quadrato, diviso per l'area. Su un metro quadrato di {{pianeta}}, con una pressione di circa {{pBar|1}} bar, cioè {{pPa|0}} pascal, e una gravità di {{g|2}} metri al secondo quadrato, la massa della colonna d'aria vale

$$m = \frac{P}{g} ,$$

cioè circa {{col|0}} chilogrammi, {{col1|0}} tonnellate. Sulla Terra la stessa colonna pesa circa dieci tonnellate: su {{pianeta}} ogni metro quadrato di suolo sostiene la massa di circa diciassette colonne d'aria terrestri. La pressione è sedici volte quella terrestre, e la gravità un po' minore aggiunge il resto, perché per sostenere la stessa pressione serve più massa.

## Secondo passo: tutta l'atmosfera {#totale}

Moltiplicando per la superficie del pianeta, una sfera di raggio {{R|0}} chilometri e area $4\pi R^2 \approx {{sup}}$ metri quadrati, si ottiene la massa dell'intera atmosfera: circa {{matm}} chilogrammi. L'atmosfera terrestre ne ha circa $5{,}1\cdot10^{18}$: quella di {{pianeta}} è circa quindici volte più massiccia. Il calcolo trascura che l'aria sopra le montagne è più corta, e che la gravità diminuisce un poco con la quota, ma per un ordine di grandezza basta.

## Terzo passo: le molecole {#molecole}

Con una massa molare media di circa 28,5 grammi per mole, come quella misurata dai palloni sonda, quella massa corrisponde a circa {{nmol}} moli, cioè, moltiplicando per il numero di Avogadro, a circa $1{,}6\cdot10^{45}$ molecole. È un numero che sfugge all'immaginazione: se ogni molecola fosse un granello di sabbia di un millimetro, tutte insieme formerebbero un cubo largo più di un miliardo di chilometri, circa otto volte la distanza fra la Terra e il Sole.

## Quarto passo: l'anidride carbonica {#co2}

L'aria contiene il 2,9 per cento di anidride carbonica in moli. In massa la percentuale è un po' più alta, perché le molecole di anidride carbonica, 44 grammi per mole, sono più pesanti della media: circa il 4,5 per cento. L'atmosfera di {{pianeta}} contiene quindi circa {{mco2}} chilogrammi di anidride carbonica. L'atmosfera terrestre, con circa 420 parti per milione, ne contiene circa $3\cdot10^{15}$: mille volte meno. È questa enorme quantità di anidride carbonica, insieme all'aria densa che la trattiene, a dare al pianeta il suo forte effetto serra.

## Quinto passo: il vento e la stanza {#vento}

Mentre il gruppo rientra, Ingibjörg aggiunge due stime più vicine all'esperienza. La densità dell'aria esterna vale, con l'equazione di stato,

$$\rho = \frac{PM}{RT} \approx \frac{1{,}6\cdot10^{6} \times 0{,}0285}{8{,}314 \times 293} \approx 19\ \text{kg/m}^3 ,$$

quasi sedici volte quella dell'aria terrestre al livello del mare. Il vento spinge un ostacolo con una pressione proporzionale a $\tfrac{1}{2}\rho v^2$: con tre metri al secondo, circa 84 pascal. Sulla Terra, per la stessa spinta, servirebbe un vento di circa dodici metri al secondo, quello che fa ondeggiare i rami grossi degli alberi. Per questo le dune della costa si muovono anche con venti che a un terrestre sembrerebbero brezze: la sabbia sente la spinta, che dipende dalla densità, più della velocità.

La seconda stima riguarda una stanza di sessanta metri cubi. Riempita d'aria esterna, conterrebbe più di una tonnellata di gas, circa 1100 chilogrammi; riempita con l'aria della colonia, a un bar, ne contiene circa 72. La differenza spiega perché le camere stagne di {{colonia}} hanno pompe robuste: per svuotarne una di soli dieci metri cubi bisogna spostare quasi duecento chilogrammi di gas.

## Che cosa si impara {#lezione}

La stima mostra quanto lontano porti una sola misura, la pressione al suolo. Insieme alla gravità e al raggio del pianeta, dà la massa dell'atmosfera; insieme alla massa molare, il numero delle molecole; insieme alla composizione, la massa di ciascun gas. Le stesse operazioni, ripetute con i dati delle sonde, permettono di confrontare l'atmosfera di un pianeta con quella di un altro senza mai pesarle davvero.

## Che cosa trascura la stima {#trascura}

Prima di chiudere il quaderno, Ingibjörg elenca le semplificazioni. Ha trattato il pianeta come una sfera liscia, mentre montagne e fondali cambiano la pressione al suolo da un luogo all'altro: sopra un altopiano la colonna è più corta, sopra una fossa oceanica, al posto dell'aria, c'è acqua. Ha usato la gravità del suolo per tutta la colonna, mentre a cento chilometri di quota la gravità è un poco minore: per un'atmosfera che si concentra quasi tutta nei primi trenta chilometri, l'errore è di pochi millesimi. Ha trascurato il vapore acqueo, che cambia la massa molare media di qualche millesimo. Nessuna di queste semplificazioni cambia l'ordine di grandezza, ed è proprio questa la forza di una stima: pochi numeri sicuri, combinati con leggi semplici, danno un risultato affidabile entro qualche per cento, e mostrano subito quali dati servirebbero per migliorarlo.

## Domande {#esercizi}

::: esercizio La colonna terrestre [medio]
Calcola la massa della colonna d'aria su un metro quadrato della Terra, con una pressione di 101 325 pascal e una gravità di 9,81 metri al secondo quadrato.
>>> soluzione
$m = 101\,325/9{,}81 \approx 10\,300$ chilogrammi, poco più di dieci tonnellate.
:::

::: esercizio L'anidride carbonica sopra un metro quadrato [medio]
Quanti chilogrammi di anidride carbonica stanno nella colonna d'aria sopra un metro quadrato di {{pianeta}}, con una frazione in massa del 4,5 per cento?
>>> soluzione
$0{,}045 \times {{col|0}} \approx 8000$ chilogrammi: circa otto tonnellate di anidride carbonica sopra ogni metro quadrato, contro circa 6,6 chilogrammi sulla Terra.
:::
