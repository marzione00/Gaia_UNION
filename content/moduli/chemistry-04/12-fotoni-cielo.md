---
id: m12
titolo: Quanti fotoni cadono dal cielo?
sottotitolo: Una stima a mezzogiorno sulla cima di un inselberg di {{pianeta}}, dalla potenza della stella alle moli di fotoni, fino allo zucchero che una foglia può produrre
tipo: stima
livello: applica
minuti: 35
luogo: raro:inselberg
concetti: energia di una mole di fotoni; fotoni ed energia di Planck; radiazione del corpo nero e legge di Wien; ordini di grandezza
fonti: J. M. Frantz, G. Ritchie, Exploring the limits of crop productivity: beyond the limits of tipburn in lettuce, Journal of the American Society for Horticultural Science 129 (2004) 331-338; K. J. McCree, Test of current definitions of photosynthetically active radiation against leaf photosynthesis data, Agricultural Meteorology 10 (1972) 443-453; Libro della galassia, capitolo «Livelli atomici e spettri», sezione «La luce come flusso di fotoni»
c-ph1: S/3.31e-19
c-mol: S/2.111e-19/6.022e23*1e6
c-par: mol*0.21
---
## La domanda {#domanda}

L'inselberg è un rilievo isolato di granito che emerge dalla pianura a sud di {{colonia}}, e dalla sua cima la stella si vede sorgere e tramontare senza ostacoli. Andoni Iturbe vi sale con un gruppo di studenti per una domanda che sembra impossibile: quanti fotoni cadono ogni secondo su un metro quadrato di roccia? E quanto zucchero potrebbe produrne una foglia? La risposta non richiede strumenti speciali, soltanto qualche dato noto, la relazione di Planck e il coraggio di arrotondare. È una stima: lo scopo è ottenere l'ordine di grandezza giusto e capire da quali ipotesi dipende.

## Primo passo: la potenza {#potenza}

Alla distanza di {{pianeta}} dalla stella, sopra l'atmosfera, ogni metro quadrato perpendicolare ai raggi riceve circa {{S|0}} watt. È il dato di partenza, ricavato dalla luminosità della stella e dalla distanza; per la Terra il valore corrispondente è di circa 1361 watt.

## Secondo passo: l'energia di un fotone {#energia-media}

Per passare dai watt ai fotoni serve l'energia di un fotone tipico. Una prima scelta, grossolana, è un fotone giallo arancio, intorno a 600 nanometri, che porta circa $3{,}3\cdot10^{-19}$ joule. Dividendo la potenza per questa energia si ottengono circa {{ph1}} fotoni al secondo per metro quadrato.

La stima si può raffinare. La luce della stella, simile a quella di un corpo nero a {{teff|0}} kelvin, contiene molti fotoni infrarossi poco energetici, e l'energia media di un fotone di corpo nero vale circa $2{,}70\,k_BT$, cioè circa $2{,}11\cdot10^{-19}$ joule, l'energia di un fotone di circa 940 nanometri. Con questo valore i fotoni diventano circa $4{,}1\cdot10^{21}$ al secondo. La prima stima era bassa di un fattore 1,6, un errore accettabile per un ordine di grandezza; ma il confronto insegna che la scelta del fotone tipico conta, e che in uno spettro largo il fotone medio è più rosso del colore che si vede.

## Terzo passo: in moli {#moli}

Contare miliardi di miliardi di fotoni è scomodo, e la mole torna utile anche qui. Dividendo per la costante di Avogadro, quattromila miliardi di miliardi di fotoni al secondo diventano circa {{mol|0}} micromoli al secondo per metro quadrato. Alle piante ne serve soltanto una parte, quelli fra 400 e 700 nanometri, che formano la radiazione fotosinteticamente attiva. Per uno spettro come quello della stella sono circa il 21 per cento del totale, cioè circa {{par|0}} micromoli al secondo per metro quadrato, sopra l'atmosfera e con la stella allo zenit. La frazione di energia nello stesso intervallo è maggiore, circa il 36 per cento, perché quei fotoni sono più energetici della media.

## Quarto passo: al suolo {#suolo}

L'atmosfera densa di {{pianeta}} diffonde una parte della luce, soprattutto blu, e ne rimanda una parte verso lo spazio; il resto arriva al suolo in parte direttamente, in parte come luce diffusa dal cielo. La stazione meteorologica, a mezzogiorno con il cielo sereno, misura intorno a mille micromoli al secondo per metro quadrato di radiazione fotosinteticamente attiva. Durante il giorno la stella sale e scende, e l'intensità media su tutte le ore di luce vale circa due terzi di quella di mezzogiorno. Con circa sedici ore di luce, un giorno sereno porta al suolo circa

$$1000\un{\mu mol\,m^{-2}\,s^{-1}} \times \frac{2}{3} \times 57\,600\un{s} \simeq 38\un{mol\,m^{-2}}.$$

Il valore è più del doppio di quanto serve alla lattuga delle serre, e spiega perché le lampade servono soltanto nei mesi nuvolosi.

## Quinto passo: dai fotoni allo zucchero {#zucchero}

L'ultimo passo collega la fisica alla chimica della foglia. Nella fotosintesi servono almeno otto fotoni assorbiti per ridurre una molecola di anidride carbonica e liberare una molecola di ossigeno; nelle foglie reali ne servono almeno una decina. Una lattuga che riceve diciassette moli di fotoni al giorno per metro quadrato e ne assorbe l'85 per cento può fissare al massimo circa

$$\frac{17 \times 0{,}85}{10} \simeq 1{,}4\un{mol}$$

di anidride carbonica al giorno per metro quadrato. Ogni mole fissata diventa circa 30 grammi di carboidrato, con la formula minima $\mathrm{CH_2O}$: in tutto circa 43 grammi al giorno.

Le misure reali sono più basse. Jonathan Frantz e Glen Ritchie, con lattughe in condizioni quasi ideali, hanno misurato circa 19 grammi di sostanza secca al giorno per metro quadrato con 57,6 moli di fotoni, cioè circa un terzo di grammo per mole. Con diciassette moli si ottengono circa 5,6 grammi, quasi otto volte meno del limite stimato. La differenza ha ragioni precise: la pianta respira e consuma parte degli zuccheri che produce, una parte dei fotoni arriva quando le foglie sono già sature di luce, una parte dell'energia si perde in reazioni collaterali. Il limite calcolato resta utile, perché dice che nessuna tecnica di coltivazione potrà mai superarlo.

## Che cosa insegna la stima {#bilancio}

La catena di questo modulo passa dai watt ai fotoni, dai fotoni alle moli, dalle moli di fotoni alle moli di anidride carbonica e infine ai grammi. Ogni passaggio usa una relazione già incontrata e un'ipotesi da dichiarare: il fotone tipico, la frazione utile, la trasparenza dell'atmosfera, il numero di fotoni per molecola. Cambiando un'ipotesi la stima si sposta, ma resta nello stesso ordine di grandezza; ed è proprio questa robustezza a renderla affidabile.

## Domande {#esercizi}

::: esercizio Sulla Terra [base]
Ripeti il primo passo per la Terra, con 1361 watt per metro quadrato e un fotone tipico di 600 nanometri. Quanti fotoni al secondo per metro quadrato si ottengono?
>>> soluzione
$1361/3{,}3\cdot10^{-19} \approx 4{,}1\cdot10^{21}$ fotoni al secondo: con la stessa ipotesi grossolana, circa una volta e mezza quelli di {{pianeta}}.
:::

::: esercizio Il quaderno delle serre [medio]
Nei mesi nuvolosi le serre ricevono otto moli per metro quadrato al giorno. Quanti grammi di sostanza secca al giorno per metro quadrato ci si può aspettare, usando il rendimento misurato da Frantz e Ritchie? Quanti con diciassette moli?
>>> soluzione
Con circa 0,33 grammi per mole: circa 2,6 grammi con otto moli e circa 5,6 grammi con diciassette.
:::
