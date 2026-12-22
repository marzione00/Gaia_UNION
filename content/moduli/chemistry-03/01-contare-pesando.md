---
id: m01
titolo: Contare pesando
sottotitolo: Masse atomiche relative, costante di Avogadro, mole e massa molare, con il ghiaccio scavato a {{colonia}} come primo esempio
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: contare pesando; costante di Avogadro; la mole come unità del Sistema internazionale; quantità di sostanza; massa molare; conversioni fra massa, moli e particelle; cifre significative nei calcoli molari
fonti: BIPM, The International System of Units (SI Brochure), 9ª edizione, 2019, definizione della mole; T. Prohaska e altri, Standard atomic weights of the elements 2021 (IUPAC Technical Report), Pure and Applied Chemistry 94 (2022) 573-600; P. Atkins, L. Jones, L. Laverman, Chemical Principles. The Quest for Insight, 7ª edizione, W. H. Freeman, 2016, capitolo «Fundamentals»; Libro della galassia, capitolo «Mole e quantità di sostanza»
c-mw: 2*1.008+15.999
c-n1: 1000/mw
c-nm: n1*6.02214076e23
c-nh: 2*n1
c-mo: n1/2*31.998
c-mh: n1*2.016
c-mg: 18.015/6.02214076e23
c-nd: 0.05/mw*6.02214076e23
---
## Il registro dell'impianto {#registro}

Il registro dell'impianto di estrazione di {{colonia}} ha una colonna sola per il ghiaccio: i chilogrammi caricati ogni giorno nei fusori. Amara Okonkwo, che dirige l'elettrolisi, ne ha bisogno di un'altra. Per sapere quanto ossigeno uscirà dalle celle, le serve il numero di molecole d'acqua, perché l'elettrolisi scompone le molecole una per una: due molecole d'acqua danno due molecole di idrogeno e una di ossigeno, qualunque sia la loro massa. La bilancia misura chilogrammi; la reazione conta molecole. Questo capitolo spiega come si passa dagli uni alle altre, e perché la grandezza che lo permette, la quantità di sostanza, ha un'unità propria nel Sistema internazionale: la mole.

## L'idea di contare pesando {#idea}

Chi vende chiodi a peso non li conta uno per uno. Pesa un chiodo campione, pesa il sacco, e divide. Il metodo funziona perché tutti i chiodi del sacco hanno la stessa massa, e perché la massa del sacco è abbastanza grande da essere misurata con precisione. Gli atomi soddisfano entrambe le condizioni in modo ancora più netto: tutti gli atomi di un dato isotopo hanno la stessa massa, e in qualunque quantità di materia che si possa pesare ce ne sono numeri enormi. Anche quando un elemento è una miscela di isotopi, le proporzioni sono quasi le stesse in ogni campione, e la massa media di un atomo è costante.

Per contare pesando servono quindi due ingredienti: la massa di un atomo o di una molecola e un'unità che renda maneggevoli numeri di particelle enormi. Il primo ingrediente viene dalle masse atomiche relative, il secondo dalla mole.

## Masse atomiche relative {#masse}

Le masse degli atomi si esprimono in modo comodo confrontandole con un dodicesimo della massa di un atomo di carbonio 12, l'unità di massa atomica, chiamata anche dalton. La massa atomica relativa di un elemento è la massa media dei suoi atomi in questa unità, ed è il numero che compare nella tavola periodica: 1,008 per l'idrogeno, 12,011 per il carbonio, 15,999 per l'ossigeno. È un numero puro, perché è un rapporto fra due masse.

La massa relativa di una molecola si ottiene sommando le masse relative dei suoi atomi. Una molecola d'acqua, con due atomi di idrogeno e uno di ossigeno, ha massa relativa $2 \times 1{,}008 + 15{,}999 = {{mw|3}}$. Una molecola di ossigeno, $\mathrm{O_2}$, ha massa 31,998; una di idrogeno, $\mathrm{H_2}$, ha massa 2,016. Una molecola d'acqua pesa dunque circa nove volte una molecola di idrogeno e un po' più della metà di una molecola di ossigeno.

## La mole e la costante di Avogadro {#mole}

La mole è l'unità della quantità di sostanza, una delle sette grandezze di base del Sistema internazionale. Dal 20 maggio 2019 la sua definizione è fissata attraverso un numero esatto: una mole contiene esattamente $6{,}02214076\cdot10^{23}$ entità elementari. Le entità vanno specificate di volta in volta: possono essere atomi, molecole, ioni, elettroni o altre particelle. Il numero di entità per mole si chiama costante di Avogadro,

$$N_A = 6{,}02214076\cdot10^{23}\un{mol^{-1}} ,$$

e la quantità di sostanza $n$ di un campione che contiene $N$ entità è $n = N/N_A$.

Il valore della costante non è arbitrario. Fino al 2019 la mole era definita come la quantità di sostanza che contiene tante entità quanti sono gli atomi in 12 grammi di carbonio 12. Il numero fissato nel 2019 è il valore misurato con quella definizione, con tutte le cifre allora note, così che le vecchie e le nuove misure restano compatibili. La conseguenza più utile è che una mole di una sostanza ha una massa in grammi praticamente uguale alla massa relativa delle sue entità: una mole di carbonio 12 pesa 12 grammi entro poche parti su un miliardo.

::: figura libro-ponte
{"w":620,"h":200,"items":[
{"t":"text","p":[95,45],"s":"bilancia","c":"muted","size":12},
{"t":"text","p":[310,45],"s":"reazioni","c":"muted","size":12},
{"t":"text","p":[525,45],"s":"particelle","c":"muted","size":12},
{"t":"rect","p":[20,70,150,60],"c":"body","s":"massa m","size":15},
{"t":"rect","p":[235,70,150,60],"c":"body","s":"quantità n","size":15},
{"t":"rect","p":[450,70,150,60],"c":"body","s":"numero N","size":15},
{"t":"arrow","p":[172,84,233,84],"c":"force","w":2.4,"s":": M","v":false,"i":false,"at":"mid","off":[0,-10],"size":13},
{"t":"arrow","p":[233,116,172,116],"c":"force2","w":2.4,"s":"× M","v":false,"i":false,"at":"mid","off":[0,24],"size":13},
{"t":"arrow","p":[387,84,448,84],"c":"force","w":2.4,"s":"× N","sub":"A","v":false,"i":false,"at":"mid","off":[-3,-10],"size":13},
{"t":"arrow","p":[448,116,387,116],"c":"force2","w":2.4,"s":": N","sub":"A","v":false,"i":false,"at":"mid","off":[-3,24],"size":13},
{"t":"text","p":[95,160],"s":"g","c":"ax","size":13},
{"t":"text","p":[310,160],"s":"mol","c":"ax","size":13},
{"t":"text","p":[525,160],"s":"numero puro","c":"ax","size":13}
]}
---
Il ponte fra la bilancia e le particelle. Per passare dalla massa alla quantità di sostanza si divide per la massa molare; per passare dalla quantità di sostanza al numero di entità si moltiplica per la costante di Avogadro. I percorsi inversi usano le operazioni inverse.
:::

## La massa molare {#massa-molare}

La massa molare $M$ di una sostanza è la massa di una mole delle sue entità. Si misura in grammi per mole, e il suo valore numerico coincide con la massa relativa: l'acqua ha massa molare {{mw|3}} grammi per mole, l'ossigeno molecolare 31,998, l'idrogeno molecolare 2,016. La massa molare collega la massa di un campione alla sua quantità di sostanza:

$$n = \frac{m}{M} .$$

È la formula che Amara aggiunge al registro. Un chilogrammo di ghiaccio contiene

$$n = \frac{1000\un{g}}{{{mw|3}}\un{g/mol}} \approx {{n1|2}}\un{mol}$$

di molecole d'acqua, cioè circa {{nm}} molecole. Poiché ogni molecola contiene due atomi di idrogeno, nello stesso chilogrammo ci sono {{nh|1}} moli di atomi di idrogeno. Bisogna sempre dire di quali entità si parla: «{{n1|1}} moli» di che cosa? Di molecole d'acqua, di atomi di idrogeno o di atomi di ossigeno sono tre quantità diverse dello stesso campione.

::: figura libro-entita
{"w":580,"h":220,"items":[
{"t":"circle","p":[85,95,20],"c":"muted","s":"O","size":13},
{"t":"circle","p":[60,121,12],"c":"body","s":"H","size":11},
{"t":"circle","p":[110,121,12],"c":"body","s":"H","size":11},
{"t":"text","p":[85,170],"s":"1 mol di molecole H₂O","c":"ax","size":13},
{"t":"arrow","p":[150,105,240,105],"c":"muted","w":2,"s":"contiene","v":false,"at":"mid","off":[0,-12],"size":12},
{"t":"circle","p":[272,68,12],"c":"body","s":"H","size":11},
{"t":"circle","p":[302,68,12],"c":"body","s":"H","size":11},
{"t":"text","p":[328,73],"s":"2 mol di atomi H","c":"ax","size":13,"a":"start"},
{"t":"circle","p":[287,138,19],"c":"muted","s":"O","size":13},
{"t":"text","p":[328,143],"s":"1 mol di atomi O","c":"ax","size":13,"a":"start"},
{"t":"text","p":[290,205],"s":"massa: 2 · 1,008 g + 15,999 g = 18,015 g","c":"force","size":13}
]}
---
Una mole di molecole d'acqua contiene due moli di atomi di idrogeno e una mole di atomi di ossigeno: in tutto tre moli di atomi. Le masse si sommano nello stesso modo e danno la massa molare dell'acqua.
:::

## Dalla massa alle particelle e ritorno {#conversioni}

Le conversioni fra massa, moli e numero di particelle si fanno sempre passando per le moli: la massa molare collega la massa alle moli, la costante di Avogadro collega le moli alle particelle. Lo schema è

$$m \;\xrightarrow{\;\div M\;}\; n \;\xrightarrow{\;\times N_A\;}\; N ,$$

e si percorre al contrario moltiplicando per $M$ e dividendo per $N_A$.

Due esempi dal registro mostrano la strada in entrambe le direzioni. La massa di una sola molecola d'acqua è la massa molare divisa per la costante di Avogadro: circa {{mg}} grammi. Una goccia d'acqua di cinque centesimi di grammo contiene invece circa {{nd}} molecole. Fra questi due numeri c'è la distanza fra il mondo delle molecole e quello delle bilance, e la mole serve proprio a percorrerla senza perdersi negli esponenti.

## Quanto è grande una mole {#grandezza}

Il numero di Avogadro sfugge all'intuizione, ed Elio Sartori, l'insegnante della scuola, ha una collezione di confronti per renderlo concreto. Una mole di secondi dura circa diciannove milioni di miliardi di anni, oltre un milione di volte l'età dell'universo. Una mole di granelli di sabbia fine, ciascuno di un decimo di millimetro, avrebbe un volume di circa trecento miliardi di metri cubi, abbastanza da coprire una regione di centocinquanta chilometri di lato con uno strato spesso più di dieci metri. Una mole di molecole d'acqua, invece, sta in un cucchiaio: diciotto grammi, circa diciotto millilitri.

Il contrasto fra questi esempi è il punto. Il numero di Avogadro è enorme perché le molecole sono piccolissime, e la mole è scelta proprio perché una mole di molecole comuni abbia una massa di qualche grammo o decina di grammi, la scala delle bilance di laboratorio. Una mole è una quantità di materia maneggevole; è il numero delle sue particelle a essere smisurato.

## Il ghiaccio sporco {#purezza}

Il ghiaccio dei crateri non è acqua pura. Il registro dell'impianto riporta che un chilogrammo di ghiaccio grezzo contiene in media il 6% in massa di polvere di regolito e qualche millesimo di altre sostanze volatili intrappolate. Per contare le molecole d'acqua bisogna prima togliere queste impurità dal conto: un chilogrammo di ghiaccio grezzo contiene circa 940 grammi d'acqua, cioè circa 52,2 moli invece di 55,5. La differenza, oltre il 5%, si ripercuote su tutte le previsioni di produzione, e trascurarla porterebbe a promettere ossigeno che le celle non produrranno. Il laboratorio di Bastien Leclerc controlla ogni settimana la composizione del ghiaccio di ciascun fronte di scavo, pesando un campione prima e dopo averlo fuso e filtrato.

## La mole nelle formule e nelle reazioni {#formule}

Una formula chimica si legge in due modi: come rapporto fra atomi in una molecola e come rapporto fra moli di atomi in una mole di sostanza. La formula $\mathrm{H_2O}$ dice che una molecola d'acqua contiene due atomi di idrogeno e uno di ossigeno, e anche che una mole d'acqua contiene due moli di atomi di idrogeno e una mole di atomi di ossigeno. Allo stesso modo un'equazione chimica bilanciata si legge in molecole o in moli:

$$2\,\mathrm{H_2O} \rightarrow 2\,\mathrm{H_2} + \mathrm{O_2} .$$

Due moli d'acqua danno due moli di idrogeno e una mole di ossigeno. Le {{n1|2}} moli d'acqua di un chilogrammo di ghiaccio danno quindi altrettante moli di idrogeno e metà moli di ossigeno: circa {{mh|0}} grammi di idrogeno e {{mo|0}} grammi di ossigeno. La somma, mille grammi, è la massa di partenza, come richiede la conservazione della massa: un buon controllo di ogni calcolo di questo tipo.

## Quante cifre {#cifre}

I calcoli con le moli usano numeri con molte cifre, e conviene decidere quante tenerne. La costante di Avogadro è esatta; le masse atomiche sono note con quattro o cinque cifre significative; le masse misurate in laboratorio di solito con tre o quattro. La precisione del risultato è limitata dal dato meno preciso: se la massa del ghiaccio è nota come «circa un chilogrammo», scrivere che contiene 55,508 moli d'acqua è un eccesso di zelo. Il registro di Amara usa quattro cifre, perché le bilance dell'impianto pesano il ghiaccio entro un decimo di chilogrammo su carichi di qualche centinaio.

## Domande di controllo {#controllo}

::: esercizio Moli di che cosa [base]
Un campione contiene 2,00 moli di molecole d'ossigeno $\mathrm{O_2}$. Quante moli di atomi di ossigeno contiene? Qual è la sua massa?
>>> soluzione
Ogni molecola contiene due atomi, quindi le moli di atomi sono 4,00. La massa è $2{,}00 \times 31{,}998 \approx 64{,}0$ grammi, la stessa qualunque entità si scelga di contare.
:::

::: esercizio Il ghiaccio di una giornata [medio]
In una giornata l'impianto fonde 350 chilogrammi di ghiaccio. Quante moli di ossigeno molecolare può produrre l'elettrolisi completa? Quale massa?
>>> soluzione
Le moli d'acqua sono $350\,000/{{mw|3}} \approx 19\,430$; le moli di $\mathrm{O_2}$ sono la metà, circa 9710, con una massa di circa 311 chilogrammi. Controllo: l'ossigeno è circa 8/9 della massa dell'acqua.
:::
