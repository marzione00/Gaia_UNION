---
id: m10
titolo: La termocamera di Mova
sottotitolo: Strumento descritto nell'avamposto di Mova, sul bordo del campo dei geyser, dove una termocamera sorveglia giorno e notte le bocche da cui escono i getti di gas e polvere, per capire come un sensore di minuscoli termometri trasforma la radiazione infrarossa in un'immagine, perché le sue lenti sono di germanio, che cosa c'entra l'emissività con la temperatura letta e quando una termocamera sbaglia
tipo: strumento
livello: applica
minuti: 35
luogo: sito:avamposto
concetti: irraggiamento ed emissività; legge di Wien; legge di Stefan-Boltzmann; corpo nero
fonti: Libro della galassia, capitolo «Radiazione termica e luce delle stelle», paragrafi «Il corpo nero», «La legge di Wien» e «Errori frequenti»
c-tc: Tc
---
## L'occhio sul campo dei geyser {#occhio}

L'avamposto di Mova sorge su uno sperone di roccia sopra un campo di ghiaccio punteggiato di bocche scure, a mezza giornata di rover dal borgo di {{colonia}}. In primavera, da quelle bocche escono getti improvvisi di gas e di polvere, alti decine di metri, e l'avamposto li sorveglia per proteggere le squadre che lavorano sul ghiaccio. Lo strumento principale è una termocamera, una scatola poco più grande di una mano montata su un treppiede orientabile. Elin Gustafsson mostra a Samuele Vianello lo schermo: il ghiaccio, a una ventina di gradi sotto la temperatura media del pianeta, che è di circa {{tc|0}} gradi, è blu scuro; le bocche dei geyser, dove la polvere scura si scalda alla luce della stella, sono macchie arancioni.

## Una luce invisibile {#luce}

La termocamera registra la radiazione infrarossa che ogni corpo emette secondo la sua temperatura. Per un corpo a temperature terrestri, intorno ai trecento kelvin, la legge di Wien colloca il massimo della radiazione intorno ai dieci micrometri; per il ghiaccio del pianeta, a poco più di duecento kelvin, verso i quattordici. Le termocamere comuni lavorano fra otto e quattordici micrometri, una finestra in cui l'atmosfera terrestre è abbastanza trasparente e la radiazione dei corpi a temperatura ambiente è intensa. Fu l'astronomo William Herschel a scoprire, nel 1800, che oltre il rosso dello spettro del Sole c'è una luce invisibile che scalda un termometro: la chiamò radiazione calorifica, e oggi la chiamiamo infrarosso.

## Lenti che non sono di vetro {#germanio}

La prima sorpresa di Samuele è la lente. È grigia e opaca come un metallo, e attraverso di essa l'occhio vede soltanto buio. Elin gli spiega che è di germanio, un semimetallo che assorbe la luce visibile ma è trasparente fra due e quattordici micrometri. Il vetro comune fa il contrario: lascia passare il visibile e assorbe l'infrarosso termico oltre circa cinque micrometri, e una lente di vetro sarebbe per la termocamera una piastra nera. Per la stessa ragione, una termocamera puntata verso una finestra vede il vetro, con la sua temperatura, mentre ciò che sta dietro resta nascosto.

## Una griglia di termometri {#sensore}

Dietro la lente c'è il sensore, chiamato microbolometro: una griglia di centinaia di migliaia di piccole membrane sospese, ciascuna larga una decina di micrometri, rivestite di un materiale la cui resistenza elettrica cambia con la temperatura. La radiazione infrarossa raccolta dalla lente scalda ogni membrana in proporzione alla radiazione che arriva dal punto corrispondente della scena. L'elettronica misura la resistenza di ogni membrana decine di volte al secondo e la trasforma in un'immagine. Le membrane sono così leggere e così isolate termicamente dal supporto che una differenza di temperatura della scena di qualche centesimo di grado produce un segnale misurabile. La termocamera di Mova funziona a temperatura ambiente, mentre i sensori più sensibili, usati in astronomia, lavorano invece a temperature di poche decine di kelvin, per non essere accecati dalla propria radiazione.

## Dalla radiazione alla temperatura {#temperatura}

Il sensore misura la radiazione, e la temperatura va ricavata. Per passare dall'una all'altra, il programma della termocamera inverte la legge di Planck, integrata sulla banda fra otto e quattordici micrometri, e per farlo ha bisogno dell'emissività della superficie. Un corpo nero emette esattamente la radiazione prevista; un corpo con emissività 0,9 ne emette il novanta per cento, e una termocamera tarata per un corpo nero lo leggerebbe più freddo di quanto sia. Per il ghiaccio, la neve, le rocce, la pelle e quasi tutte le vernici l'emissività nell'infrarosso termico sta fra 0,9 e 0,99, e l'errore è piccolo. Per i metalli lucidi, con emissività di pochi centesimi, l'errore è enorme: la termocamera vede soprattutto la radiazione riflessa dall'ambiente, come in uno specchio. Elin mostra a Samuele un portello d'alluminio della stazione: sullo schermo appare freddissimo, perché riflette il cielo, anche se al tatto è tiepido.

La temperatura che la termocamera mostra, quando l'emissività è impostata a uno, si chiama temperatura di brillanza: è la temperatura di un corpo nero che emetterebbe la stessa radiazione. Coincide con la temperatura vera soltanto per un corpo nero.

## L'aria del pianeta {#aria}

Sul pianeta c'è un'ulteriore complicazione. L'anidride carbonica ha una banda di assorbimento intensa centrata intorno ai quindici micrometri, che si allarga fino ai tredici. Per oggetti vicini l'effetto è trascurabile, ma i geyser stanno a due o tre chilometri dall'avamposto, e lungo quel cammino una parte della radiazione fra tredici e quattordici micrometri viene assorbita e sostituita da quella emessa dall'aria, più fredda. La termocamera di Mova ha quindi un filtro che limita la banda a otto-dodici micrometri, e il programma corregge il resto con un modello dell'atmosfera. Senza la correzione, le bocche dei geyser apparirebbero di qualche grado più fredde.

## Che cosa ha visto la termocamera {#getti}

I registri di Mova raccontano come nascono i getti. Settimane prima di un'eruzione, la termocamera vede comparire sotto lo strato di ghiaccio trasparente macchie leggermente più calde, dove la luce della stella attraversa il ghiaccio e scalda il terreno scuro sottostante. Poi, all'improvviso, la macchia diventa una colonna arancione che sale e si allarga, e in pochi minuti ricade come un ventaglio di polvere scura sul ghiaccio. La termocamera, che non distingue la luce dal buio, segue i getti anche di notte, e ha permesso di prevedere molte eruzioni con ore di anticipo.

## Riassunto {#riassunto}

Una termocamera registra la radiazione infrarossa emessa dai corpi, di solito fra 8 e 14 µm, dove cade il massimo di Wien dei corpi a temperatura ambiente; l'infrarosso fu scoperto da Herschel nel 1800. Le lenti sono di germanio, trasparente nell'infrarosso termico, perché il vetro lo assorbe. Il sensore è una griglia di microbolometri, membrane sospese la cui resistenza cambia con la temperatura, sensibili a centesimi di grado. Per passare dalla radiazione alla temperatura serve l'emissività: con emissività uno si ottiene la temperatura di brillanza, che coincide con quella vera per un corpo nero; i metalli lucidi ingannano, perché riflettono l'ambiente. Sul pianeta la banda dell'anidride carbonica intorno ai 15 µm richiede filtri e correzioni per le misure lontane.

## Domande di controllo {#controllo}

::: esercizio Il massimo della pelle [base]
Dove cade il massimo di Wien per la pelle a 307 K?
>>> soluzione
$\lambda_{\max} = 2{,}898 \times 10^{-3}/307 \approx 9{,}4$ µm, dentro la banda della termocamera.
:::

::: esercizio La parete con emissività sbagliata [medio]
Una parete a 290 K con emissività 0,90 viene letta da una termocamera impostata su emissività 1, trascurando la radiazione riflessa. Quale temperatura di brillanza mostra, usando la legge di Stefan-Boltzmann come approssimazione?
>>> soluzione
La radiazione emessa vale $0{,}90\sigma \times 290^4$, e la temperatura di brillanza è quella per cui $\sigma T_b^4$ è uguale: $T_b = 290 \times 0{,}90^{1/4} \approx 290 \times 0{,}974 \approx 282$ K, otto gradi in meno.
:::

::: esercizio Il portello lucido [avanzato]
Un portello d'alluminio a 280 K, con emissività 0,05, riflette il resto della radiazione da un cielo equivalente a un corpo nero a 150 K. Quale temperatura di brillanza mostra la termocamera, sempre con la legge di Stefan-Boltzmann?
>>> soluzione
La radiazione vale $0{,}05\sigma \times 280^4 + 0{,}95\sigma \times 150^4 = \sigma(3{,}07 \times 10^{8} + 4{,}81 \times 10^{8}) = \sigma \times 7{,}88 \times 10^{8}$, e $T_b = (7{,}88 \times 10^{8})^{1/4} \approx 168$ K: il portello tiepido appare più freddo del ghiaccio.
:::

::: esercizio La batteria del rover [medio]
La scatola di una batteria a 280 K ha un'emissività di 0,85. Quale temperatura di brillanza mostra una termocamera impostata su emissività uno, trascurando la radiazione riflessa?
>>> soluzione
$T_b = 280 \times 0{,}85^{1/4} \approx 280 \times 0{,}960 \approx 269$ K, undici gradi meno della temperatura vera.
:::
