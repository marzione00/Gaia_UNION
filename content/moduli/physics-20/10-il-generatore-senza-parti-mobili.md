---
id: m10
titolo: Il generatore senza parti mobili
sottotitolo: Strumento studiato sul generatore a radioisotopi di una sonda caduta, un motore termico senza pistoni né turbine che trasforma in elettricità il calore del plutonio con l'effetto Seebeck, sul suo rendimento confrontato con quello di Carnot, sul calore di scarto che le alette devono smaltire e sul lento declino della sua potenza
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: motori termici e rendimento; ciclo di Carnot; produzione di entropia e qualità dell'energia; secondo principio
fonti: Libro della galassia, capitolo «Termodinamica e rendimento», paragrafo «Cicli, motori, frigoriferi e pompe di calore»; NASA, scheda tecnica del generatore MMRTG (2020)
c-ec: (1-400/800)*100
c-fr: 6/((1-400/800)*100)*100
c-dec: 100*2^(-20/87.7)
c-sc: 2000-110
---
## La sonda Rase {#sonda}

La Sonda Rase è un lander scientifico arrivato sul pianeta molti anni prima della colonia, con un piccolo braccio robotico e una stazione meteorologica. Si posò male, su un pendio di sabbia, e le sue ruote non riuscirono mai a muoversi; ma per anni continuò a trasmettere dati dal punto in cui era ferma, alimentata da un generatore che non aveva bisogno della luce della stella. Quando la colonia la ritrovò, il generatore era ancora tiepido.

Tendai Moyo vi porta Fatou Ndiaye per mostrarle un motore termico molto diverso da quelli della centrale: un cilindro scuro con lunghe alette, senza un solo pezzo che si muova.

## Il calore del plutonio {#plutonio}

Il cuore del generatore è una pila di piccoli blocchi di ossido di plutonio-238, un isotopo radioattivo che decade emettendo particelle alfa. Le particelle si fermano subito nel materiale stesso e lo scaldano. Il plutonio-238 ha un tempo di dimezzamento di circa 88 anni, e la sua potenza termica cala lentamente: è una sorgente di calore stabile per decenni.

Generatori di questo tipo alimentano da quasi cinquant'anni le sonde terrestri che lavorano lontano dal Sole o in luoghi bui. Le due sonde Voyager, lanciate nel 1977, hanno ancora a bordo i loro generatori a radioisotopi, che alimentano gli strumenti rimasti accesi ai confini del sistema solare. Il generatore usato dai rover marziani più recenti contiene circa 4,8 chili di ossido di plutonio, che all'inizio producono circa 2000 watt di calore; la potenza elettrica, all'inizio della missione, è di circa 110 watt. Il generatore della Sonda Rase ha una taglia simile.

## L'effetto Seebeck {#seebeck}

Il calore diventa elettricità grazie a un effetto scoperto nel 1821 dal fisico tedesco Thomas Johann Seebeck. Se due conduttori diversi sono saldati insieme in due punti, e le due saldature sono a temperature diverse, nel circuito nasce una tensione elettrica. È lo stesso principio delle termocoppie usate come termometri; qui le coppie sono centinaia, fatte di semiconduttori scelti per dare tensioni più alte, collegate in serie.

Una saldatura di ogni coppia sta a contatto con la sorgente calda, il plutonio; l'altra con le alette, che cedono calore all'ambiente. Le cariche elettriche, spinte dalla differenza di temperatura, si muovono dal lato caldo a quello freddo e fanno girare la corrente nel circuito esterno. Il generatore è un motore termico a tutti gli effetti: riceve calore da una sorgente calda, ne trasforma una parte in lavoro elettrico e cede il resto a una sorgente fredda.

## Il rendimento {#rendimento}

Il rendimento del generatore è di circa il 6 per cento: dei 2000 watt di calore, soltanto 110 diventano elettricità. Fatou trova il numero deludente, e chiede se dipenda dalla temperatura delle saldature.

Tendai risponde che in parte sì. Per fissare le idee, se la saldatura calda fosse a circa 800 K e quella fredda a circa 400 K, il rendimento di Carnot sarebbe del {{ec|0}} per cento, e il generatore ne otterrebbe circa il {{fr|0}} per cento. Il resto della perdita è dovuto al materiale: nei semiconduttori il calore passa anche per semplice conduzione dal lato caldo a quello freddo, senza produrre corrente, e la corrente stessa dissipa energia scaldando i conduttori. Sono processi irreversibili, che producono entropia. Trovare materiali che conducano bene l'elettricità e male il calore è la sfida principale di chi progetta questi generatori.

Il vantaggio del generatore sta altrove. È privo di parti mobili che si consumano, fa a meno della luce della stella e funziona di giorno e di notte, al caldo e al freddo, per decenni. Per una sonda lontana conta più l'affidabilità del rendimento.

## Le alette {#alette}

Dei 2000 watt di calore, circa {{sc|0}} devono essere smaltiti dalle alette. Nello spazio le alette irraggiano verso il cielo freddo; su un pianeta con atmosfera cedono calore anche per convezione. Sul pianeta della colonia l'aria è così sottile che la convezione porta via pochissimo, e le alette della sonda lavorano quasi soltanto per irraggiamento, come i radiatori della centrale. Il secondo principio è inflessibile: un motore termico che non riesca a smaltire il suo calore di scarto si scalda finché la differenza di temperatura fra le saldature scompare, e con essa la corrente.

## Un convertitore più efficiente {#asrg}

Fatou chiede se non si possa mettere un motore Stirling al posto delle coppie di semiconduttori. Tendai risponde che sulla Terra ci si è provato. Fra il 2000 e il 2013 la NASA sviluppò un generatore a radioisotopi con un motore Stirling, che avrebbe dovuto ottenere la stessa potenza elettrica con circa un quarto del plutonio, grazie a un rendimento molto più alto. Il programma fu sospeso prima del volo, anche per i dubbi sull'affidabilità di parti mobili che devono funzionare senza manutenzione per decenni.

La scelta mostra un compromesso tipico della progettazione. Un convertitore più efficiente avvicina il generatore al limite di Carnot e risparmia combustibile prezioso; un convertitore senza parti mobili spreca più calore, ma non si rompe. Per una sonda che nessuno potrà mai riparare, il secondo pesa spesso più del primo.

## Il declino {#declino}

La potenza del generatore cala nel tempo per due ragioni. La prima è il decadimento del plutonio: dopo vent'anni, la potenza termica è scesa a circa il {{dec|0}} per cento di quella iniziale. La seconda è l'invecchiamento delle coppie di semiconduttori, che a temperature alte si degradano lentamente. Per i generatori dei rover marziani la potenza elettrica cala di qualche per cento ogni anno, più di quanto farebbe il solo decadimento.

La Sonda Rase trasmise i suoi ultimi dati quando la potenza scese sotto il minimo necessario alla radio. Il calore del plutonio, però, continua: il generatore è ancora tiepido, e lo resterà per secoli.

## Riassunto {#riassunto}

Un generatore a radioisotopi trasforma in elettricità il calore del decadimento del plutonio-238 con l'effetto Seebeck, scoperto nel 1821: due conduttori diversi con le saldature a temperature diverse generano una tensione. È un motore termico senza parti mobili, che riceve calore da una sorgente calda, produce lavoro elettrico e cede il resto alle alette. Il suo rendimento, circa il 6 per cento, è una frazione modesta di quello di Carnot, perché nei semiconduttori il calore passa anche per conduzione e la corrente dissipa energia. Il suo pregio è l'affidabilità per decenni, senza bisogno di luce. La potenza cala con il decadimento del plutonio e con l'invecchiamento dei materiali.

## Domande di controllo {#controllo}

::: esercizio Il calore delle alette [base]
Un generatore riceve 2000 W dal plutonio e fornisce 110 W elettrici. Quanta potenza termica cedono le alette?
>>> soluzione
$2000 - 110 = 1890$ W.
:::

::: esercizio Il dimezzamento [medio]
Con un tempo di dimezzamento di 88 anni, quale frazione della potenza termica iniziale resta dopo 44 anni?
>>> soluzione
$2^{-44/88} = 2^{-1/2} \approx 0{,}71$: circa il 71 per cento.
:::

::: esercizio Il generatore al freddo [medio]
Perché lo stesso generatore produrrebbe un poco più di elettricità su un pianeta freddo che su uno caldo?
>>> soluzione
Su un pianeta freddo le alette, e quindi le saldature fredde, stanno a una temperatura più bassa. La differenza di temperatura fra le saldature cresce, e con essa sia il rendimento di Carnot sia la tensione prodotta.
:::
