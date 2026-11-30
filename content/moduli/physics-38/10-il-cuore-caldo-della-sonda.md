---
id: m10
titolo: Il cuore caldo della sonda
sottotitolo: Strumento studiato accanto ai resti di una sonda atmosferica caduta, il cui generatore a radioisotopi è ancora tiepido, per capire come il decadimento alfa del plutonio-238 diventa calore e poi elettricità, perché queste batterie alimentano da mezzo secolo le sonde lontane dal Sole e come la loro potenza residua dice quanti anni hanno
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: decadimento alfa ed effetto tunnel; legge del decadimento e tempo di dimezzamento; dose di radiazione e protezione
fonti: Libro della galassia, capitolo «Nuclei, decadimenti e datazioni», paragrafi «Il decadimento alfa e l'effetto tunnel» e «La legge del decadimento radioattivo»; la sonda e le sue misure sono di fantasia
c-mpu: 250/0.57
c-pe: 250*0.06
c-pm: 250*2^(-35/87.7)
c-fr: 100*2^(-35/87.7)
c-nh: dayH/2
---
## La sonda Tenel {#tenel}

La sonda Tenel fu lanciata da {{colonia}} per studiare l'atmosfera del pianeta. Trentatré anni fa perse il contatto e scese con i soli retrorazzi, perché l'aria era troppo rada per un paracadute; durante la discesa misurò pressione e temperatura fino al suolo, dove registrò 51 ettopascal e 49 gradi. Giace da allora su un pianoro sassoso, con la carenatura annerita. Gualtiero Sormani vi torna con Arnaldo Sabatini per recuperare la parte più preziosa: il generatore a radioisotopi che la alimentava. Il contatore di Arnaldo, avvicinato al cilindro alettato del generatore, crepita appena più del fondo. Toccato con un guanto, il cilindro è tiepido anche nell'ombra, dopo decenni.

## Un nucleo che scalda {#plutonio}

Il cuore del generatore sono alcune pastiglie di ossido di plutonio-238, chiuse in capsule di metallo resistente. Il plutonio-238 decade emettendo particelle alfa di circa 5,5 MeV, con un tempo di dimezzamento di 87,7 anni. Le particelle alfa si fermano entro pochi centesimi di millimetro dentro l'ossido stesso, e tutta la loro energia diventa calore: ogni grammo di plutonio-238 produce circa 0,57 watt. Il decadimento è quasi privo di raggi gamma penetranti, e per questo basta una schermatura sottile per proteggere gli strumenti e le persone. Gualtiero spiega che è questa combinazione a rendere il plutonio-238 quasi unico: un tempo di dimezzamento abbastanza lungo da durare decenni, abbastanza breve da produrre molto calore per grammo, e una radiazione facile da fermare.

Il calore va poi trasformato in elettricità. Attorno alle capsule sono disposte decine di termocoppie, coppie di semiconduttori diversi saldati insieme. Quando una giunzione è calda e l'altra fredda, ai capi compare una tensione, l'effetto scoperto da Thomas Seebeck nel 1821. Il lato caldo tocca le capsule, il lato freddo le alette esterne, che irradiano il calore residuo nello spazio o nell'aria. Il rendimento è basso, circa il 6 per cento, ma il generatore non ha parti in movimento e funziona per decenni senza manutenzione.

## Mezzo secolo di sonde {#sonde}

Gualtiero ricorda le sonde terrestri che dipendono da questi generatori. Le due Voyager, lanciate nel 1977, portano ciascuna tre generatori con circa 4,5 chilogrammi di plutonio ciascuno; al lancio fornivano in tutto circa 470 watt elettrici. Quasi cinquant'anni dopo, nello spazio interstellare, trasmettono ancora, mentre la potenza cala di circa quattro watt all'anno, per il decadimento del plutonio e per l'invecchiamento delle termocoppie, e i tecnici spengono gli strumenti uno a uno. Lontano dal Sole i pannelli solari diventano inutili, e un generatore a radioisotopi è l'unica fonte che funzioni.

Sul pianeta il problema era diverso. La stella è forte, ma la notte dura circa {{nh|1}} ore, la polvere del canyon copre i pannelli e una sonda che scende nell'atmosfera ha poco spazio. La sonda Tenel portava un generatore piccolo: circa 250 watt di calore all'inizio, cioè circa {{mpu|0}} grammi di plutonio-238, e circa {{pe|0}} watt elettrici, abbastanza per gli strumenti e la radio.

## La potenza che rimane {#potenza}

Gualtiero vuole sapere quanto calore produca ancora il generatore, per decidere se possa alimentare una stazione automatica. Lo porta in laboratorio, ne estrae il blocco delle capsule e lo chiude in un calorimetro: un contenitore isolato, attraversato da un circuito d'acqua di cui si misurano la portata e l'aumento di temperatura. Il calore misurato è di circa {{pm|0}} watt, il {{fr|0}}% di quello iniziale.

Il resto è la legge del decadimento. La potenza termica è proporzionale al numero di nuclei che decadono ogni secondo, e quindi al numero di nuclei rimasti:
$$\frac{P}{P_0}=2^{-t/T_{1/2}}\quad\Rightarrow\quad t=T_{1/2}\,\log_2\frac{P_0}{P}.$$
Con un rapporto di {{fr|1}}% si ottiene un'età di circa 35 anni. Arnaldo osserva che la sonda perse il contatto trentatré anni fa, e che il combustibile fu preparato un paio d'anni prima del lancio. Gualtiero conferma: il generatore è un orologio che misura il tempo trascorso dalla preparazione del combustibile, e il registro della colonia lo conferma.

Gualtiero aggiunge perché ha misurato il calore e non la corrente. La potenza elettrica cala più in fretta di quella termica, perché le termocoppie, scaldate per decenni, si degradano: dopo trentacinque anni il generatore dà meno elettricità di quanta ne prevederebbe il solo decadimento. Il calore, invece, dipende soltanto dai nuclei.

## Una seconda vita {#riuso}

Con circa {{pm|0}} watt di calore, il generatore può ancora alimentare per qualche decennio una piccola stazione di misura, con una decina di watt elettrici se le termocoppie vengono sostituite. Gualtiero decide di montarlo in una stazione sismica sul fondo del canyon, dove la polvere copre i pannelli in pochi giorni. Prima di chiudere il laboratorio, Clotilde Bonacossa controlla le capsule: nessuna perdita, e una dose a un metro di qualche microsievert all'ora, dovuta ai pochi raggi gamma e ai neutroni prodotti dalle impurità e dalle reazioni nell'ossido. Le capsule restano chiuse, e il plutonio continua a decadere, mezzo watt per grammo, come ha fatto da quando è nato.

## Altri generatori, altri isotopi {#isotopi}

Non tutti i generatori usano il plutonio-238. Fra gli anni Settanta e Ottanta l'Unione Sovietica costruì circa un migliaio di generatori allo stronzio-90 per alimentare fari e radiofari lungo le coste artiche, in luoghi dove nessuno poteva cambiare una batteria. Lo stronzio-90, un prodotto di fissione con un tempo di dimezzamento di 28,8 anni, decade per emissione beta, e suo figlio, l'ittrio-90, emette elettroni ancora più energetici: servono schermature pesanti, e i generatori abbandonati dopo la fine dell'Unione Sovietica sono diventati un problema di sicurezza, risolto in gran parte con programmi internazionali di recupero.

L'Agenzia spaziale europea sta sviluppando generatori all'americio-241, un isotopo che si ricava dalle scorie del ritrattamento del combustibile nucleare. Ha un tempo di dimezzamento di 432 anni e produce, per grammo, circa un quinto del calore del plutonio-238; in cambio dura molto più a lungo ed è più facile da ottenere. La scelta dell'isotopo, conclude Gualtiero, è sempre un compromesso fra quanto calore serve, per quanto tempo e con quanta schermatura.

## Domande di controllo {#controllo}

::: esercizio Il plutonio della sonda [base]
Il generatore produceva 250 W di calore all'inizio. Quanti grammi di plutonio-238 conteneva, se un grammo produce 0,57 W? Quanta potenza elettrica dava con un rendimento del 6%?
>>> soluzione
$250/0{,}57\approx{{mpu|0}}$ g. La potenza elettrica era circa $250\times0{,}06\approx{{pe|0}}$ W.
:::

::: esercizio L'età dal calore [medio]
Il calore residuo misurato è di {{pm|0}} W. Quanti anni sono passati dalla preparazione del combustibile, con $T_{1/2}=87{,}7$ anni?
>>> soluzione
$t=87{,}7\times\log_2(250/{{pm|0}})\approx87{,}7\times0{,}40\approx35$ anni.
:::

::: esercizio Le Voyager [medio]
Se soltanto il decadimento riducesse la potenza, di quanto calerebbe in un anno la potenza termica di un generatore che ne produce 2400 W? Perché la potenza elettrica delle Voyager cala più in fretta di quanto il decadimento da solo preveda?
>>> soluzione
La frazione che decade in un anno vale $1-2^{-1/87{,}7}\approx0{,}0079$: circa 19 W termici all'anno per generatore. Con un rendimento del 6% sono circa 1,1 W elettrici, e per tre generatori circa 3,4 W. Il calo osservato, circa 4 W all'anno, è maggiore perché anche le termocoppie invecchiano e perdono rendimento.
:::
