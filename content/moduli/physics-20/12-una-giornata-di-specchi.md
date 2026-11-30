---
id: m12
titolo: Una giornata di specchi
sottotitolo: Dati registrati in una giornata da uno specchio di prova sul bordo di un cratere, con l'irradianza della stella, le temperature della testa calda e del radiatore e la potenza elettrica ora per ora, e analisi che ne ricava il calore ricevuto, il rendimento, il confronto con il limite di Carnot, l'effetto dei radiatori che si scaldano a mezzogiorno e l'energia prodotta nell'intera giornata
tipo: dati
livello: applica
minuti: 40
luogo: raro:cratere
concetti: motori termici e rendimento; ciclo di Carnot; cicli termodinamici; produzione di entropia e qualità dell'energia
fonti: Libro della galassia, capitolo «Termodinamica e rendimento», paragrafo «Cicli, motori, frigoriferi e pompe di calore»; i dati dello specchio di prova sono di fantasia
---
## Lo specchio sul cratere {#cratere}

Il Cratere Mida è una conca circolare larga due chilometri, scavata da un meteorite in un'epoca antica e riempita a metà di sabbia. Sul suo bordo, dove il vento è debole e il cielo sempre limpido, Tendai Moyo ha installato uno specchio di prova: una parabola di dieci metri di diametro, con un motore Stirling di nuova generazione nel fuoco e un radiatore più grande del solito. Prima di costruirne altri per la centrale, vuole sapere come si comporta in una giornata intera.

Lo specchio ha un'area di raccolta di circa 78,5 metri quadrati, e le sue perdite ottiche, fra la riflessione imperfetta e il ricevitore, sono di circa il 15 per cento: il motore riceve l'85 per cento della luce che colpisce la parabola. Il registro di una giornata limpida, con una media per ogni ora, è il seguente.

| ora | irradianza (W/m²) | testa calda (K) | radiatore (K) | potenza elettrica (kW) |
|---|---|---|---|---|
| 7 | 900 | 780 | 318 | 17,8 |
| 8 | 1500 | 900 | 325 | 33,9 |
| 9 | 2000 | 960 | 332 | 48,9 |
| 10 | 2300 | 985 | 338 | 57,5 |
| 11 | 2450 | 993 | 342 | 62,2 |
| 12 | 2500 | 995 | 344 | 63,3 |
| 13 | 2480 | 994 | 345 | 62,7 |
| 14 | 2350 | 990 | 343 | 58,4 |
| 15 | 2050 | 968 | 338 | 49,9 |
| 16 | 1550 | 910 | 330 | 34,9 |
| 17 | 950 | 800 | 322 | 18,9 |

L'ora è quella locale; il giorno del pianeta dura circa {{dayH|0}} ore, e la stella è più alta poco dopo mezzogiorno.

## Il calore e il rendimento {#rendimento}

Fatou Ndiaye analizza i dati colonna per colonna. Il calore che arriva al motore ogni secondo è l'irradianza moltiplicata per l'area e per il fattore ottico. A mezzogiorno vale $0{,}85 \times 2500 \times 78{,}5 \approx 167$ kW. Il rendimento del motore è il rapporto fra la potenza elettrica e quel calore: $63{,}3/167 \approx 0{,}38$, il 38 per cento.

Rifacendo il conto per ogni ora, Fatou trova rendimenti che vanno dal 30 per cento circa al mattino presto e alla sera fino al 38 per cento nelle ore centrali. Il motore lavora meglio quando la luce è intensa.

## Il confronto con Carnot {#carnot}

Per capire il perché, Fatou calcola per ogni ora il rendimento di Carnot, con le temperature registrate. A mezzogiorno, con la testa a 995 K e il radiatore a 344 K, vale $1 - 344/995 \approx 0{,}654$. Alle sette del mattino, con la testa a soli 780 K, vale $1 - 318/780 \approx 0{,}59$.

Il rapporto fra il rendimento reale e quello di Carnot è di circa 0,58 nelle ore centrali e di circa 0,50 all'alba e al tramonto. Il motore perde due volte al mattino: la testa è meno calda, e il limite di Carnot è più basso; e con poco calore in ingresso le perdite fisse, gli attriti e le dispersioni del ricevitore pesano di più rispetto al calore utile.

## Il radiatore di mezzogiorno {#radiatore}

Fatou nota un'altra cosa. La temperatura del radiatore sale durante la mattina, da 318 a 345 K, e scende nel pomeriggio. A mezzogiorno il radiatore deve smaltire più calore, e per irraggiare di più deve essere più caldo; in più, il suolo intorno, scaldato dalla stella, irraggia verso di lui.

Un radiatore più caldo abbassa il limite di Carnot. Se a mezzogiorno il radiatore fosse rimasto a 318 K, come all'alba, il rendimento di Carnot sarebbe stato $1 - 318/995 \approx 0{,}68$ invece di 0,654, e con la stessa frazione del limite il motore avrebbe prodotto circa il 4 per cento in più. Tendai ne conclude che vale la pena di schermare il radiatore dal suolo caldo con una superficie riflettente, e di aumentarne l'area.

## L'energia della giornata {#energia}

Sommando le potenze orarie si ottiene l'energia prodotta nella giornata, perché ogni valore è una media su un'ora: circa 508 kWh. Il calore ricevuto nello stesso tempo è di circa 1400 kWh, e il rendimento medio della giornata è di circa il 36 per cento.

Dei circa 1650 kWh di luce che hanno colpito la parabola, circa 250 si sono persi nell'ottica, circa 900 sono usciti come calore dal radiatore e circa 500 sono diventati elettricità. Il primo principio è rispettato: l'energia entrata è uguale a quella uscita, in forme diverse. Il secondo principio spiega la parte più grande, i 900 kWh di calore di scarto, che nessun motore fra quelle temperature avrebbe potuto evitare del tutto: anche un motore di Carnot perfetto ne avrebbe ceduti circa un terzo del calore ricevuto.

## Specchi o pannelli {#pannelli}

Fatou chiede perché la colonia usi specchi e motori invece dei pannelli fotovoltaici, che trasformano la luce in elettricità senza passare per il calore. Tendai risponde che la colonia usa anche quelli, sui tetti dei moduli, e che la scelta dipende da più fattori.

Un pannello fotovoltaico non è un motore termico, e il limite di Carnot non lo riguarda direttamente. Ha però un suo limite termodinamico: nel 1961 William Shockley e Hans-Joachim Queisser mostrarono che una cella fatta di un solo semiconduttore, illuminata dalla luce del Sole, può trasformare in elettricità al massimo circa un terzo dell'energia che riceve. I fotoni troppo deboli passano senza essere assorbiti, quelli troppo energetici cedono il loro eccesso come calore. I pannelli commerciali arrivano oggi intorno al venti o al venticinque per cento.

Il vantaggio degli specchi è che il calore si può immagazzinare. Un serbatoio di sali fusi, scaldato dagli specchi durante il giorno, può far girare i motori anche dopo il tramonto; l'elettricità dei pannelli, invece, va immagazzinata in batterie, che costano di più. Il vantaggio dei pannelli è la semplicità: nessuna parte mobile, nessun radiatore. Su un pianeta dove la sabbia copre tutto, la colonia ha scelto di avere entrambi.

## Riassunto {#riassunto}

Il registro dello specchio di prova permette di calcolare, ora per ora, il calore che arriva al motore, il suo rendimento e il limite di Carnot fissato dalle temperature della testa calda e del radiatore. Il rendimento reale va dal 30 per cento circa al mattino al 38 per cento a mezzogiorno, e raggiunge circa il 58 per cento del limite di Carnot nelle ore di luce intensa. Al mattino e alla sera il motore perde sia perché la testa è meno calda sia perché le perdite fisse pesano di più. Il radiatore che si scalda a mezzogiorno abbassa il limite di Carnot. Nell'intera giornata il motore produce circa 500 kWh, con un rendimento medio del 36 per cento, e il calore di scarto è la voce più grande del bilancio.

## Domande di controllo {#controllo}

::: esercizio Il rendimento delle nove [base]
Calcola il calore ricevuto dal motore e il suo rendimento alle nove del mattino.
>>> soluzione
$Q = 0{,}85 \times 2000 \times 78{,}5 \approx 133$ kW; $\eta = 48{,}9/133 \approx 0{,}37$.
:::

::: esercizio Carnot alle diciassette [medio]
Calcola il rendimento di Carnot alle diciassette e la frazione che ne ottiene il motore.
>>> soluzione
$\eta_C = 1 - 322/800 \approx 0{,}60$. Il calore ricevuto è $0{,}85 \times 950 \times 78{,}5 \approx 63$ kW, il rendimento $18{,}9/63 \approx 0{,}30$, e la frazione circa 0,50.
:::

::: esercizio Il calore del radiatore [medio]
Quanta potenza termica smaltisce il radiatore a mezzogiorno?
>>> soluzione
Il calore ricevuto meno la potenza elettrica: $167 - 63 \approx 104$ kW.
:::

::: esercizio Lo schermo del radiatore [avanzato]
Uno schermo riflettente tiene il radiatore a 330 K anche a mezzogiorno. Con la stessa frazione di 0,58 del limite di Carnot, quanta potenza elettrica produrrebbe il motore alle dodici?
>>> soluzione
$\eta_C = 1 - 330/995 \approx 0{,}668$; $\eta = 0{,}58 \times 0{,}668 \approx 0{,}387$; $P = 0{,}387 \times 167 \approx 64{,}7$ kW, circa 1,4 kW in più.
:::
