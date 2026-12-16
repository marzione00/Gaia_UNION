---
id: m18
titolo: Dove contare pesando smette di bastare
sottotitolo: Polimeri con catene di lunghezza diversa, isotopi arricchiti, solidi senza formula fissa e cellule con poche molecole: i limiti dell'approccio molare
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:serre-abbandonate
concetti: contare pesando; massa molare; quantità di sostanza; formula minima; ordini di grandezza; costante di Avogadro
fonti: IUPAC, Dispersity in polymer science (IUPAC Recommendations 2009), Pure and Applied Chemistry 81 (2009) 351-353; T. Prohaska e altri, Standard atomic weights of the elements 2021 (IUPAC Technical Report), Pure and Applied Chemistry 94 (2022) 573-600; R. Milo, R. Phillips, Cell Biology by the Numbers, Garland Science, 2015; Libro della galassia, capitolo «Mole e quantità di sostanza»
c-mn: (100*10000+100*50000)/200
c-mw: (100*10000^2+100*50000^2)/(100*10000+100*50000)
c-d: mw/mn
c-md2o: 2*2.014+15.999
c-err: (md2o/18.015-1)*100
c-nc: 1e-9*1e-15*6.02214076e23
c-p0: exp(-nc)*100
---
## Le serre abbandonate {#serre}

Nelle serre abbandonate della prima fase della colonia, a qualche centinaio di metri dalle cupole attuali, restano teli di plastica ingialliti, tubi di irrigazione induriti e vasche con residui di soluzioni nutritive evaporate. Bastien Leclerc vi accompagna gli studenti del corso avanzato per una lezione insolita. Tutti i moduli precedenti hanno mostrato quanto sia utile contare pesando; questa volta l'obiettivo è trovare i casi in cui il metodo funziona male o perde significato. Le serre abbandonate ne offrono diversi, e ciascuno insegna qualcosa sulle ipotesi nascoste dietro la mole.

## Primo limite: molecole di lunghezze diverse {#polimeri}

I teli delle serre sono di polietilene, un polimero formato da lunghe catene di unità $\mathrm{CH_2}$. In un campione di polietilene le catene hanno lunghezze diverse: alcune contengono poche migliaia di unità, altre decine di migliaia. Che cosa significa allora «la massa molare del polietilene»?

Si consideri un campione semplificato con cento catene di massa molare 10 000 grammi per mole e cento di 50 000. La massa molare media in numero, cioè la massa totale divisa per il numero di catene, è

$$M_n = \frac{\sum N_i M_i}{\sum N_i} = {{mn|0}}\un{g/mol} .$$

Ma le catene lunghe contengono la maggior parte della massa: in questo campione, cinque sesti. Molte proprietà del materiale, come la resistenza meccanica o la viscosità del fuso, dipendono soprattutto dalle catene lunghe, e per descriverle si usa la massa molare media in peso, che pesa ogni catena con la sua massa:

$$M_w = \frac{\sum N_i M_i^2}{\sum N_i M_i} \approx {{mw|0}}\un{g/mol} .$$

Il rapporto fra le due, la dispersità, vale circa {{d|2}}. Per un polimero «la» massa molare è un'espressione ambigua: esistono medie diverse, adatte a usi diversi, e una quantità in moli di catene di polietilene ha senso soltanto se si specifica quale media si usa. Il conteggio delle unità $\mathrm{CH_2}$, invece, resta preciso, perché le unità sono tutte uguali: un chilogrammo di polietilene contiene circa 71,3 moli di unità, qualunque sia la lunghezza delle catene.

## Secondo limite: isotopi che non sono quelli di sempre {#isotopi}

La massa molare dell'acqua, 18,015 grammi per mole, vale per l'acqua con la composizione isotopica naturale. Nelle vasche delle serre abbandonate si è accumulata, per evaporazione, acqua leggermente arricchita in isotopi pesanti, ma l'effetto è di parti su diecimila. Il caso estremo è l'acqua pesante, $\mathrm{D_2O}$, che la colonia conserva in piccole quantità come tracciante: la sua massa molare è circa {{md2o|2}} grammi per mole. Chi pesasse acqua pesante usando la massa molare dell'acqua comune sbaglierebbe il numero di moli di circa l'{{err|0}}%.

Lo stesso problema riguarda i materiali arricchiti artificialmente, come il silicio 28 delle sfere metrologiche o il litio impoverito di litio 6 di alcuni reagenti commerciali. In tutti questi casi la massa molare della tavola periodica è sbagliata, e va calcolata dalla composizione isotopica reale. La IUPAC indica per molti elementi un intervallo di masse atomiche proprio per ricordare che la composizione isotopica naturale varia.

## Terzo limite: solidi senza formula fissa {#solidi}

Alcuni solidi non hanno una composizione costante. L'ossido di ferro che si forma ad alta temperatura, la wüstite, ha meno ferro di quanto richiederebbe la formula $\mathrm{FeO}$, e la sua composizione varia con le condizioni di formazione fra circa $\mathrm{Fe_{0,84}O}$ e $\mathrm{Fe_{0,95}O}$. Le argille delle vasche abbandonate scambiano continuamente ioni con l'acqua che le bagna, e la loro formula dipende dalla storia del campione. Per questi materiali una «mole di composto» va definita caso per caso, di solito come una mole di unità di formula con la composizione misurata, e la massa molare cambia da un campione all'altro.

## Quarto limite: pochi oggetti {#pochi}

L'ultimo limite è il più profondo. Contare pesando presuppone che le entità siano così numerose che le fluttuazioni del loro numero siano trascurabili. In un grammo di qualunque sostanza ci sono miliardi di miliardi di molecole, e la presupposizione è più che giustificata. Nelle cellule le cose vanno diversamente. Una cellula batterica ha un volume di circa un femtolitro, un milionesimo di miliardesimo di litro. Una sostanza alla concentrazione di una nanomole per litro, tipica di molte molecole di regolazione, corrisponde in quel volume a circa {{nc|2}} molecole: in media meno di una.

Che cosa significa una concentrazione di una nanomole per litro in una cellula che contiene zero, una o due molecole? Significa una media su molte cellule, o su un lungo tempo. In una singola cellula, se le molecole si distribuiscono a caso, la probabilità di non averne nessuna è di circa il {{p0|0}}%. Il comportamento della cellula dipende allora da eventi singoli, l'arrivo o la scomparsa di una molecola, e la descrizione con le concentrazioni, che funziona in una provetta, diventa una descrizione statistica. I biologi che studiano la regolazione genica lavorano proprio su questo confine, dove la chimica delle moli lascia il posto al conteggio delle singole molecole.

## Che cosa resta valido {#valido}

Bastien chiude la lezione con una distinzione. In tutti questi casi la mole resta definita: è sempre un numero fisso di entità. Ciò che si incrina è il passaggio dalla massa al numero, perché la massa di un'entità non è più la stessa per tutte le entità, o perché le entità sono troppo poche perché la media abbia senso. Le domande da porsi prima di contare pesando sono quindi due: le entità hanno tutte la stessa massa media, nota? Sono abbastanza numerose? Se la risposta a entrambe è sì, la bilancia conta. Altrimenti serve un metodo diverso, o almeno una definizione più attenta di che cosa si sta contando.

## Domande di controllo {#controllo}

::: esercizio Una sola media [medio]
Per un campione in cui tutte le catene hanno la stessa lunghezza, quanto valgono la massa molare media in numero, quella in peso e la dispersità?
>>> soluzione
Le due medie coincidono con la massa molare comune delle catene, e la dispersità vale esattamente uno. La dispersità maggiore di uno misura quanto le catene differiscono in lunghezza.
:::

::: esercizio Mille cellule [avanzato]
In mille cellule batteriche, con una concentrazione media di una nanomole per litro, quante cellule non contengono nessuna molecola, se il numero di molecole segue la distribuzione di Poisson?
>>> soluzione
Con una media di circa 0,60 molecole per cellula, la probabilità di zero molecole è $e^{-0{,}60} \approx 0{,}55$: circa 550 cellule su mille non contengono la sostanza. In una popolazione così, parlare di concentrazione della singola cellula ha poco senso.
:::
