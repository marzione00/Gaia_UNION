---
id: m06
titolo: L'energia di un pianeta che gira
sottotitolo: Una stima, fatta alla stazione meteorologica, dell'energia e del momento angolare della rotazione del pianeta, confrontati con il rotore di una turbina e con l'energia che l'umanità consuma in un anno
tipo: stima
livello: applica
minuti: 35
luogo: sito:stazione
concetti: energia cinetica di rotazione; momento d'inerzia; momenti d'inerzia notevoli; momento angolare; rotazione del pianeta; volani e accumulo di energia
fonti: Libro della galassia, capitolo «Rotazione e momento d'inerzia», paragrafi «Momenti d'inerzia notevoli» ed «Energia di rotazione e rotolamento»; Energy Institute, Statistical Review of World Energy 2026, sul consumo mondiale di energia del 2025; F. D. Stacey, P. M. Davis, Physics of the Earth (Cambridge University Press, 2008), sul momento d'inerzia della Terra
c-om: 2*pi/(dayH*3600)*1e5
c-iu: 0.4*M*(R*1000)^2/1e37
c-ip: 0.33*M*(R*1000)^2/1e37
c-kr: 0.5*0.33*M*(R*1000)^2*(2*pi/(dayH*3600))^2/1e29
c-lp: 0.33*M*(R*1000)^2*2*pi/(dayH*3600)/1e33
c-it: 12000*50^2/1e7
c-kt: 0.5*12000*50^2*(15*2*pi/60)^2/1e6
c-kh: 0.5*12000*50^2*(15*2*pi/60)^2/3.6e6
c-ra: 0.5*0.33*M*(R*1000)^2*(2*pi/(dayH*3600))^2/6e20/1e6
c-dt: dayH*3600*6e20/(2*0.5*0.33*M*(R*1000)^2*(2*pi/(dayH*3600))^2)*1e6
c-mm: M/1e24
c-sc: 0.5*12000*50^2*(15*2*pi/60)^2/3.6e6*3600/(20000/24)
---
## Una domanda alla stazione {#domanda}

La stazione meteorologica sulla piana a nord di {{colonia}} misura il vento per la centrale eolica: anemometri a coppette su tre tralicci, un registro che annota velocità e direzione ogni dieci minuti. Henrik Aalto ci porta una classe per mostrare come si decide dove montare una nuova turbina, e una studentessa gli fa una domanda lontana dal vento: le turbine girano, il pianeta gira; quanta energia c'è nella rotazione del pianeta?

Henrik propone di stimarla insieme, con i pochi dati che la stazione conosce a memoria. Servono la massa del pianeta, il suo raggio, la durata del giorno e un'idea di come la massa è distribuita all'interno.

## I dati {#dati}

Il pianeta ha una massa di circa {{mm|2}} × 10²⁴ kg e un raggio di circa {{R|0}} km. Il giorno dura {{dayH|1}} ore, e la velocità angolare di rotazione vale $2\pi$ diviso la durata del giorno in secondi, circa {{om|2}} centomillesimi di radiante al secondo. A rigore il giorno che conta è quello misurato rispetto alle stelle, un poco più corto del giorno solare, ma per una stima la differenza è trascurabile.

## Il momento d'inerzia di un pianeta {#inerzia}

Se il pianeta fosse una sfera omogenea, il suo momento d'inerzia varrebbe $\tfrac25 MR^2$, circa {{iu|1}} × 10³⁷ kg·m². Un pianeta roccioso, però, ha un nucleo di ferro più denso del mantello, e la massa concentrata verso il centro abbassa il momento d'inerzia. Per la Terra il rapporto fra il momento d'inerzia e $MR^2$ vale circa 0,33, misurato dalla precessione dell'asse e dalle orbite dei satelliti. Henrik assume lo stesso valore per il pianeta, che ha una densità simile: il momento d'inerzia diventa circa {{ip|1}} × 10³⁷ kg·m².

## Il conto {#conto}

L'energia cinetica di rotazione vale $\tfrac12 I \omega^2$:

$$ K \approx \tfrac12 \times 0{,}33\, M R^2\, \omega^2 \approx {{kr|1}} \times 10^{29}\ \text{J} . $$

Il momento angolare vale $I\omega$, circa {{lp|1}} × 10³³ kg·m²/s. Per la Terra, con un giorno più lungo e una massa e un raggio un poco maggiori, l'energia di rotazione vale circa $2 \times 10^{29}$ J.

## I confronti {#confronti}

Il numero è difficile da immaginare, e Henrik lo confronta con due grandezze più familiari. La prima è il rotore di una delle grandi turbine della centrale: tre pale lunghe cinquanta metri, di circa dodici tonnellate ciascuna, che girano a quindici giri al minuto. Trattando ogni pala come un'asta omogenea che ruota attorno a un estremo, con momento d'inerzia $\tfrac13 m L^2$, il rotore ha un momento d'inerzia di circa {{it|1}} × 10⁷ kg·m² e un'energia di rotazione di circa {{kt|0}} MJ, cioè circa {{kh|0}} kWh. È la stima di un valore massimo, perché le pale vere hanno la massa concentrata verso il mozzo, dove sono più spesse.

La seconda grandezza è l'energia che l'umanità consuma. Nel 2025, secondo la rassegna statistica dell'Energy Institute, il consumo mondiale di energia primaria ha superato per la prima volta i seicento exajoule, $6 \times 10^{20}$ J. L'energia di rotazione del pianeta basterebbe per circa {{ra|0}} milioni di anni di quel consumo.

## Quanto si allungherebbe il giorno {#giorno}

Henrik spinge la stima un passo oltre. Se una tecnologia immaginaria estraesse dalla rotazione del pianeta l'intero consumo annuo dell'umanità, di quanto si allungherebbe il giorno? Poiché l'energia è proporzionale al quadrato della velocità angolare, una piccola variazione relativa dell'energia produce una variazione relativa della velocità angolare grande la metà, e la durata del giorno cresce nella stessa proporzione:

$$ \frac{\Delta T}{T} \approx \frac{\Delta K}{2K} . $$

Con i numeri della stima, il giorno si allungherebbe di circa {{dt|0}} microsecondi all'anno. Le maree, sulla Terra, allungano il giorno di circa due millesimi di secondo al secolo, venti microsecondi all'anno: una civiltà che vivesse di energia tratta dalla rotazione agirebbe sul giorno con un effetto dello stesso ordine di grandezza di quello che le maree hanno sulla Terra. La studentessa nota che le turbine della colonia, per fortuna, prendono la loro energia dal vento, che la stella alimenta scaldando l'atmosfera in modo diseguale; la rotazione del pianeta decide soltanto da che parte i venti girano.

## Il vento e la rotazione {#vento}

La studentessa chiede ancora se le turbine, frenando il vento, frenino anche il pianeta. Henrik risponde con il momento angolare. Il pianeta e la sua atmosfera formano un sistema su cui la stella esercita soltanto un momento piccolissimo, quello delle maree; il momento angolare totale del sistema resta quindi costante. Le turbine, il vento e la superficie si scambiano momento angolare fra loro, con forze interne al sistema, e qualunque cosa le turbine prendano all'aria finisce, attraverso i loro tralicci, nella roccia. La somma non cambia.

Gli scambi interni, però, si vedono. Sulla Terra, quando i grandi venti d'alta quota rinforzano in inverno, l'atmosfera guadagna momento angolare e la Terra solida ne perde, girando un poco più lentamente; quando i venti si calmano, la restituzione accelera la rotazione. Le misure della durata del giorno con gli orologi atomici e i radiotelescopi mostrano queste variazioni stagionali, dell'ordine di un millesimo di secondo. Su {{pianeta}}, con un'atmosfera molto più sottile, l'effetto dovrebbe essere più piccolo, e misurarlo richiederebbe strumenti che la colonia ancora sta costruendo.

## Le incertezze {#incertezze}

La stima ha due punti deboli. Il fattore 0,33 è preso dalla Terra; per un pianeta con un nucleo più grande o più piccolo potrebbe valere 0,30 o 0,36, con un errore di una decina di punti percentuali sull'energia. La massa e il raggio, invece, sono noti con precisione dalle misure orbitali. L'ordine di grandezza, $10^{29}$ joule, è dunque solido, e il confronto con l'energia dell'umanità ha un margine di molti ordini di grandezza.

## Domande di controllo {#controllo}

::: esercizio La sfera omogenea [base]
Di quanto cambierebbe la stima dell'energia di rotazione se il pianeta fosse una sfera omogenea?
>>> soluzione
Il fattore passerebbe da 0,33 a 0,40, e l'energia crescerebbe nella stessa proporzione, di circa il 21 %.
:::

::: esercizio Il rotore e la colonia [medio]
Se la colonia consumasse 20 MWh al giorno, per quanti secondi l'energia di rotazione di un rotore della stima basterebbe a coprire il consumo?
>>> soluzione
La colonia consuma in media circa 830 kW, cioè 20 MWh divisi per 24 ore. Il rotore contiene circa {{kh|0}} kWh, che a quella potenza coprono il consumo per circa {{sc|0}} s. Un rotore è un pessimo accumulatore, e per questo la colonia usa volani progettati allo scopo.
:::

::: esercizio Un giorno più corto [avanzato]
Su un pianeta identico ma con un giorno di metà durata, come cambierebbero l'energia e il momento angolare di rotazione?
>>> soluzione
La velocità angolare raddoppia: il momento angolare raddoppia, l'energia, proporzionale al quadrato, quadruplica.
:::
