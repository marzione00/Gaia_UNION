---
id: m12
titolo: Quanto è acida la pioggia sotto il pennacchio
sottotitolo: Una stima, fatta sul bordo del lago di lava di {{pianeta}}, dell'acidità della pioggia prodotta dall'anidride carbonica dell'atmosfera e da una traccia di diossido di zolfo, che mostra quanto pesa la forma di una molecola
tipo: stima
livello: applica
minuti: 40
luogo: raro:lava
concetti: forma e polarità; somma vettoriale dei dipoli; ordini di grandezza; legami multipli ed elettroni spaiati
fonti: R. Sander, Compilation of Henry's law constants (version 5.0.0) for water as solvent, Atmospheric Chemistry and Physics 23 (2023) 10901-12440; J. H. Seinfeld, S. N. Pandis, Atmospheric Chemistry and Physics, 3ª edizione, Wiley, 2016, capitolo 7; C. Oppenheimer, P. Francis, J. Stix, Depletion rates of sulfur dioxide in tropospheric volcanic plumes, Geophysical Research Letters 25 (1998) 2671-2674; Libro della galassia, capitolo «Geometria molecolare e VSEPR», sezione «Forma e polarità»
c-co2p: 100*co2
c-pco2: pBar*co2
---
## Il lago di lava {#lago}

Sul fondo di un cratere a pozzo profondo una decina di metri, a qualche ora da {{colonia}}, ribolle un lago di lava largo una trentina di metri. Dalla sua superficie si alza un pennacchio continuo di vapore e di gas, che il vento porta verso sud. Obiageli Ezeh vi si reca ogni mese con uno spettrometro ultravioletto che, puntato attraverso il pennacchio, misura quanto diossido di zolfo vi passa: in media una ventina di tonnellate al giorno, cioè qualche mole al secondo. Una parte di quel gas finisce nella pioggia dei villaggi agricoli a valle, e il consiglio chiede quanto possa diventare acida quella pioggia. Obiageli risponde con una stima.

## Le ipotesi {#ipotesi}

La stima si basa su tre ipotesi semplificatrici. Le gocce di pioggia sono in equilibrio con l'aria che attraversano. La quantità di gas che si scioglie è proporzionale alla sua pressione parziale, secondo la legge di Henry, con le costanti misurate a 25 gradi. Una parte del gas disciolto reagisce con l'acqua e libera ioni idrogeno, secondo una costante di equilibrio nota. La temperatura delle nubi di {{pianeta}}, più alta di 25 gradi negli strati bassi, ridurrebbe un poco la solubilità; per un ordine di grandezza le costanti a 25 gradi bastano.

## La pioggia senza vulcano {#anidride}

L'atmosfera di {{pianeta}} contiene il {{co2p|1}} per cento di anidride carbonica a una pressione di circa {{pBar|1}} bar: la pressione parziale del gas vale circa {{pco2|3}} bar, più di duecento volte quella della Terra. Con una costante di Henry di 0,034 moli per litro e per bar, una goccia d'acqua ne scioglie circa 0,003 moli per litro. Una piccola parte reagisce con l'acqua formando ioni idrogeno e ioni bicarbonato, con una costante di $4{,}5\cdot10^{-7}$; la concentrazione di ioni idrogeno vale circa la radice del prodotto fra costante e concentrazione disciolta:

$$[\mathrm{H^+}] \approx \sqrt{4{,}5\cdot10^{-7} \times 0{,}003} \approx 3{,}7\cdot10^{-5}\ \text{mol/L} ,$$

cioè un pH di circa 4,4. Su {{pianeta}}, quindi, anche la pioggia lontana dai vulcani è acida, molto più di quella terrestre, che per la sola anidride carbonica ha un pH di circa 5,6. L'anidride carbonica, apolare e poco solubile, compensa con la quantità: ce n'è moltissima.

## La pioggia sotto il pennacchio {#diossido}

Sotto il pennacchio, a qualche chilometro dal lago, il diossido di zolfo si è diluito fino a circa una parte per milione dell'aria, cioè una pressione parziale di circa due milionesimi di bar: oltre quarantamila volte meno dell'anidride carbonica. La sua costante di Henry, però, vale circa 1,2 moli per litro e per bar, trentacinque volte di più, e la frazione che reagisce con l'acqua è molto maggiore, con una costante di $1{,}3\cdot10^{-2}$. La concentrazione disciolta vale circa $1{,}2 \times 2\cdot10^{-6} = 2{,}4\cdot10^{-6}$ moli per litro, e

$$[\mathrm{H^+}] \approx \sqrt{1{,}3\cdot10^{-2} \times 2{,}4\cdot10^{-6}} \approx 1{,}8\cdot10^{-4}\ \text{mol/L} ,$$

un pH di circa 3,75. Una traccia di gas polare, presente in quantità quarantamila volte minore, rende la pioggia cinque volte più acida di tutta l'anidride carbonica dell'atmosfera.

## Da dove viene la differenza {#differenza}

Due fattori moltiplicano l'effetto del diossido di zolfo. Il primo è la solubilità: la molecola piegata, con un momento dipolare di 1,63 debye, interagisce con le molecole d'acqua molto più dell'anidride carbonica lineare e apolare. Il secondo è la reazione con l'acqua: il diossido di zolfo disciolto cede ioni idrogeno con una costante trentamila volte maggiore. Anche questa differenza ha a che fare con la struttura delle molecole, e sarà ripresa nei capitoli sugli acidi. La stima mostra il peso del primo fattore: con la solubilità dell'anidride carbonica, la traccia di diossido di zolfo produrrebbe da sola un pH di circa 4,5, e abbasserebbe quello della pioggia ordinaria di appena un decimo di unità.

## La forma nascosta nelle costanti {#costanti}

Il consiglio chiede da dove vengano i numeri usati nella stima. Obiageli spiega che le costanti di Henry si misurano in laboratorio, sciogliendo il gas in acqua a pressione nota, e che i loro valori riassumono in un solo numero tutte le interazioni fra la molecola disciolta e l'acqua che la circonda. Una molecola piegata e polare come il diossido di zolfo orienta attorno a sé le molecole d'acqua, che le rivolgono gli idrogeni verso gli ossigeni e l'ossigeno verso lo zolfo; una molecola lineare e apolare come l'anidride carbonica vi trova soltanto attrazioni deboli. La forma, in questo senso, è già contenuta nelle costanti, e la stima la usa senza nominarla.

## Quanto vale la stima {#incertezze}

Obiageli elenca nel registro le ragioni per cui la stima va presa con cautela. Il diossido di zolfo disciolto si ossida in poche ore ad acido solforico, molto più forte, e la pioggia reale sotto un pennacchio può essere più acida della stima, con pH vicini a 3 o anche meno. La concentrazione del gas nel pennacchio varia con il vento di un fattore dieci da un giorno all'altro. Le gocce di nube, molto più piccole delle gocce di pioggia, raggiungono l'equilibrio rapidamente, mentre le gocce grandi possono attraversare il pennacchio troppo in fretta. Per un ordine di grandezza, però, la conclusione regge: sotto il pennacchio la pioggia ha un pH fra 3 e 4, contro circa 4,4 nel resto del pianeta.

## Il consiglio {#consiglio}

Il consiglio decide di spostare le coltivazioni più sensibili fuori dalla direzione dominante del vento e di raccogliere l'acqua piovana per le serre soltanto nei giorni in cui il pennacchio va altrove, controllando il pH di ogni raccolta. La stima, fatta in un'ora con tre costanti e due radici quadrate, ha guidato una decisione che riguarda il cibo di tutta la colonia.

## Domande {#esercizi}

::: esercizio Il flusso del lago [base]
Il lago emette venti tonnellate di diossido di zolfo al giorno. Quante moli al secondo sono, con una massa molare di 64,07 grammi per mole?
>>> soluzione
$2\cdot10^{7}/64{,}07 \approx 3{,}1\cdot10^{5}$ moli al giorno, cioè circa $3{,}1\cdot10^{5}/86\,400 \approx 3{,}6$ moli al secondo.
:::

::: esercizio Dieci volte di più [medio]
Se il vento portasse sul villaggio un pennacchio dieci volte più concentrato, con una pressione parziale di diossido di zolfo di $2\cdot10^{-5}$ bar, quale pH avrebbe la pioggia secondo la stessa stima?
>>> soluzione
La concentrazione disciolta sale a $2{,}4\cdot10^{-5}$, e $[\mathrm{H^+}] \approx \sqrt{1{,}3\cdot10^{-2} \times 2{,}4\cdot10^{-5}} \approx 5{,}6\cdot10^{-4}$: un pH di circa 3,25, mezza unità più basso.
:::
