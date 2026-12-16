---
id: m05
titolo: Il registro delle soluzioni di riferimento
sottotitolo: Densità e concentrazione delle salamoie con cui si tarano gli areometri delle serre, lette in una tabella e in un grafico
tipo: dati
livello: applica
minuti: 35
luogo: sito:serre
concetti: densità dei miscugli; miscugli omogenei ed eterogenei; misura della densità di solidi e liquidi; incertezza e cifre significative; densità e temperatura
fonti: W. M. Haynes (a cura di), CRC Handbook of Chemistry and Physics, 97ª edizione, CRC Press, 2016, tabella «Concentrative properties of aqueous solutions», voce cloruro di sodio; ISO 649-1:1981, Laboratory glassware. Density hydrometers for general purposes; Libro della galassia, capitolo «Materia, proprietà e densità», paragrafo «Sostanze pure e miscugli»
c-k: (1.0707-0.9982)/10
c-w1: (1.047-0.9982)/k
c-uw: 0.001/k
c-v10: 100/1.0707
c-vw: 90/0.9982
c-vs: 10/2.165
c-vsum: vw+vs
c-dvol: vsum-v10
c-pc: dvol/vsum*100
c-lin20: 0.9982+20*k
c-dl: (1.1478-lin20)*1000
---
## Perché una tabella di salamoie {#perche}

Nelle serre di {{colonia}} Wanjiru Kamau controlla ogni giorno la concentrazione delle soluzioni nutritive con un areometro, un galleggiante di vetro che affonda di più nei liquidi meno densi. Un areometro, però, va tarato: occorre sapere quale densità corrisponde a ciascuna tacca e, soprattutto, quale concentrazione corrisponde a ciascuna densità. Per questo il laboratorio prepara ogni stagione una serie di soluzioni di riferimento di cloruro di sodio, la cui densità è nota con precisione dalle tabelle, e le misura con un picnometro, un piccolo flacone di vetro con tappo forato che contiene un volume noto con grande accuratezza. Le misure si fanno a 20 gradi in un bagno termostatico, la temperatura alla quale sono riferite le tabelle.

Il registro della campagna più recente riporta questi valori, insieme a quelli del manuale di riferimento.

| Cloruro di sodio, % in massa | Densità misurata (g/mL) | Densità del manuale (g/mL) |
|---:|---:|---:|
| 0 | 0,9983 | 0,9982 |
| 2 | 1,0124 | 1,0125 |
| 4 | 1,0269 | 1,0268 |
| 6 | 1,0412 | 1,0413 |
| 8 | 1,0560 | 1,0559 |
| 10 | 1,0706 | 1,0707 |
| 14 | 1,1010 | 1,1009 |
| 20 | 1,1477 | 1,1478 |
| 26 | 1,1971 | 1,1972 |

La concentrazione è espressa come percentuale in massa: una soluzione al 10% contiene 10 grammi di sale ogni 100 grammi di soluzione, cioè 10 grammi di sale e 90 di acqua.

## Che cosa dice la tabella {#lettura}

La prima osservazione riguarda l'accordo fra le due colonne. Le differenze non superano un decimillesimo di grammo per millilitro, cioè una parte su diecimila. È l'ordine di grandezza dell'incertezza di un buon picnometro, e indica che le soluzioni sono state preparate con cura: una pesata sbagliata del sale di un solo grammo su cento produrrebbe uno scarto di circa sette millesimi, settanta volte più grande.

La seconda osservazione riguarda l'andamento. La densità cresce con la concentrazione, perché il sale sciolto aggiunge massa più di quanto aggiunga volume. Fino al 10% l'aumento è quasi proporzionale: ogni punto percentuale di sale aumenta la densità di circa {{k|5}} grammi per millilitro. Una retta che passa per il punto dell'acqua pura e per quello al 10% si scrive

$$\rho \approx 0{,}9982 + {{k|5}}\, w ,$$

con $w$ la percentuale in massa. Oltre il 10% i punti si allontanano lentamente dalla retta, verso l'alto: al 20% la retta prevede {{lin20|4}}, mentre la densità vera è 1,1478, più alta di circa {{dl|1}} millesimi. La relazione fra densità e concentrazione è quindi leggermente curva, e una taratura accurata usa la tabella completa o un polinomio di secondo grado.

## Dalla densità alla concentrazione {#inversa}

Wanjiru usa la tabella al contrario. Se l'areometro indica 1,047 grammi per millilitro in una salamoia a 20 gradi, la retta dà una concentrazione

$$w \approx \frac{1{,}047 - 0{,}9982}{{{k|5}}} \approx {{w1|2}}\% .$$

Un areometro di buona qualità si legge con un'incertezza di circa un millesimo di grammo per millilitro, cioè circa una tacca. Divisa per la pendenza, questa incertezza diventa circa {{uw|2}} punti percentuali sulla concentrazione: la misura con l'areometro distingue una salamoia al 6,7% da una al 7%, mentre una al 6,8% le appare uguale alla prima. Per un controllo quotidiano basta; per preparare una soluzione di riferimento occorrono la bilancia e il picnometro.

## Un miscuglio che si restringe {#contrazione}

La tabella permette anche un confronto meno ovvio. Cento grammi di soluzione al 10% occupano, a 20 gradi, {{v10|2}} millilitri. I loro ingredienti, presi separatamente, occupavano di più: 90 grammi d'acqua occupano {{vw|2}} millilitri e 10 grammi di sale cristallino, con densità 2,165 grammi per centimetro cubo, ne occupano {{vs|2}}. La somma fa {{vsum|2}} millilitri. Sciogliendo il sale il volume totale è diminuito di circa {{dvol|2}} millilitri, l'{{pc|1}}% del totale.

La contrazione nasce dalle interazioni fra gli ioni e l'acqua. Gli ioni sodio e cloruro attirano le molecole d'acqua vicine, che si dispongono intorno a loro in modo più compatto che nell'acqua pura. Per questo la somma dei volumi dei componenti dà la densità di una soluzione soltanto in prima approssimazione; le soluzioni reali si allontanano dalla regola dei volumi additivi, alcune poco, altre molto. Il modulo di dimostrazione sulla densità delle miscele mostra che cosa prevede la regola e quando la si può usare.

## La temperatura del registro {#temperatura}

Le misure del registro sono state fatte a 20 gradi, mentre nelle serre la soluzione si trova di solito intorno a {{Tc|0}} gradi. A temperatura più alta la soluzione si dilata e la sua densità diminuisce di qualche decimillesimo per ogni grado; per una salamoia al 10% fra 20 e 25 gradi la densità scende di circa un millesimo e mezzo. Se l'areometro è tarato a 20 gradi e la lettura si fa a 25 senza correzione, la concentrazione risulta sottostimata di circa due decimi di punto percentuale. Le tabelle degli areometri riportano per questo le correzioni di temperatura, e le norme sulla vetreria di laboratorio, come la ISO 649, fissano la temperatura di riferimento per cui l'areometro è tarato.

## Le cautele {#cautele}

Tre cautele accompagnano la lettura di un registro di questo tipo. La prima è che i dati valgono per il cloruro di sodio: una soluzione nutritiva contiene nitrati, fosfati e solfati di potassio, calcio e magnesio, e a parità di percentuale in massa ha una densità diversa. L'areometro dice soltanto quanto è densa la soluzione; per tradurre la densità in concentrazione serve una tabella costruita per quella miscela. La seconda è che la densità confonde un sale con l'altro, perché due soluzioni con composizioni molto diverse possono avere la stessa densità. La terza è che il registro riporta misure singole, senza ripetizioni: l'accordo con il manuale fa pensare che l'incertezza sia piccola, ma per stimarla davvero bisognerebbe ripetere almeno alcune misure.

## Domande di controllo {#controllo}

::: esercizio Un areometro al 18% [base]
Usando la tabella, stima la densità di una salamoia al 18% in massa e spiega perché conviene interpolare fra 14 e 20% invece di usare la retta.
>>> soluzione
Fra 14 e 20% la densità cresce di 0,0469 in sei punti percentuali; per il 18% si aggiungono due terzi di questo aumento a 1,1009 e si ottiene circa 1,132, vicino al valore del manuale, 1,1319. La retta tracciata fino al 10% darebbe circa 1,129, troppo bassa, perché la curva si allontana dalla retta alle concentrazioni alte.
:::

::: esercizio Densità e composizione [medio]
Una soluzione nutritiva ha densità 1,0413 a 20 gradi, come la salamoia al 6%. Si può concludere che contiene il 6% in massa di sali disciolti?
>>> soluzione
No, perché sali diversi aumentano la densità in misura diversa per ogni grammo sciolto, a seconda della massa e del volume che i loro ioni occupano in soluzione. La concentrazione si ricava dalla densità soltanto con una tabella costruita per la stessa miscela.
:::
