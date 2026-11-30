---
id: m05
titolo: L'acino che si allontana
sottotitolo: Esperimento nelle serre della colonia, dove due acini d'uva in equilibrio su una cannuccia sfuggono lentamente a una calamita al neodimio e la stessa calamita raccoglie granelli di ferro dai cereali della mensa, per vedere con gli occhi il diamagnetismo dell'acqua e misurare la distanza che lo separa dal ferromagnetismo
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre
concetti: diamagnetismo; paramagnetismo e legge di Curie; ferromagnetismo e domini
fonti: Libro della galassia, capitolo «Equazioni di Maxwell e magnetismo della materia», paragrafi «Diamagnetismo», «Paramagnetismo e legge di Curie» e «Un'esperienza: uva respinta e cereali attratti»
c-wg: 0.006*g
c-rw: 0.006*g/7.2e-5
---
## Le viti delle serre di Neca {#serre}

Nelle serre di Neca, a pochi chilometri da {{colonia}}, crescono sotto lampade bianche e rosse ortaggi, cereali e una fila di viti che i coltivatori curano come un lusso. Fuori l'aria è a {{Tc|0}} gradi; dentro, a venti gradi e con l'umidità controllata, le viti danno ogni anno qualche chilo d'uva da tavola. Gioele Albertini ne ha chiesto un grappolo per un esperimento, e il responsabile delle serre gliel'ha concesso a condizione di poterlo guardare.

Il materiale è povero: due acini d'uva, una cannuccia di plastica, un bicchiere capovolto, una calamita cilindrica al neodimio di un paio di centimetri, un sacchetto di plastica, una ciotola d'acqua e una manciata dei fiocchi di cereali che la mensa della colonia arricchisce di ferro in polvere. Lo scopo è confrontare due risposte della materia a un campo magnetico, una debolissima e una fortissima, con gli stessi strumenti.

## La cannuccia in equilibrio {#cannuccia}

Gioele infila un acino a ciascuna estremità della cannuccia e la appoggia, nel suo punto di mezzo, sul fondo del bicchiere capovolto, spostandola finché sta in equilibrio orizzontale. La cannuccia può ruotare quasi senza attrito, e qualunque correntina d'aria la fa girare: per questo Gioele lavora sotto una cassetta di plexiglas aperta da un lato e aspetta che la cannuccia si fermi del tutto.

Poi avvicina lentamente la calamita a uno degli acini, fino a due o tre millimetri, senza toccarlo. Per qualche secondo non accade niente di visibile. Poi l'acino comincia ad allontanarsi, con un moto lento e regolare, e la cannuccia ruota. Gioele segue l'acino con la calamita, tenendola sempre a pochi millimetri, e riesce a fargli fare un giro completo. Avvicinando la calamita dall'altra parte, l'acino si allontana nel verso opposto.

## I controlli {#controlli}

Un buon esperimento esclude le spiegazioni alternative. Gioele ripete la prova con la cannuccia vuota, e la cannuccia resta ferma: la plastica, anch'essa diamagnetica, è troppo leggera e lontana dalla calamita per mostrare l'effetto. Poi sostituisce gli acini con due pomodorini delle serre, e il risultato è simile. Infine controlla che la calamita sia priva di cariche elettriche avvicinando la mano alla cannuccia, senza effetti. Resta una sola spiegazione: l'acqua che riempie gli acini è respinta dalla calamita.

L'acqua è **diamagnetica**. Le sue molecole hanno gli elettroni appaiati, con momenti magnetici che si compensano. Un campo esterno modifica di poco il loro moto e induce in ogni molecola un piccolo momento opposto al campo, come previsto dalla legge di Lenz. La **suscettività magnetica** dell'acqua, il rapporto fra la magnetizzazione e il campo, vale circa $-9\times10^{-6}$. Un materiale diamagnetico è spinto dalle zone di campo intenso verso quelle di campo debole, e il campo di una calamita piccola cambia moltissimo nei primi millimetri: per questo l'effetto si vede soltanto da vicino.

## I granelli di ferro {#ferro}

La seconda parte è più rapida. Gioele sbriciola i fiocchi di cereali nella ciotola d'acqua e mescola per qualche minuto, finché diventano una poltiglia. Chiude la calamita nel sacchetto di plastica e la trascina lentamente sul fondo della ciotola. Quando la estrae, sul sacchetto, nel punto più vicino alla calamita, c'è un ciuffo di granelli neri, minuscoli. Togliendo la calamita dal sacchetto, i granelli cadono su un foglio bianco, e una seconda calamita li fa muovere da qualche centimetro di distanza.

Sono granelli di ferro metallico, aggiunti in polvere ai cereali. Il ferro è **ferromagnetico**: i momenti dei suoi atomi sono allineati in domini, e un campo esterno li orienta tutti insieme. La sua suscettività efficace, per granelli piccoli in un campo debole, è di migliaia; quella dell'acqua è di qualche milionesimo con il segno opposto. Fra i due comportamenti ci sono più di otto ordini di grandezza.

## Una stima {#stima}

Gioele vuole un numero. La forza su un piccolo volume $V$ di materiale con suscettività $\chi$, in un campo che cambia lungo $x$, vale circa

$$F=\frac{\chi V}{\mu_0}\,B\,\frac{dB}{dx}.$$

A due millimetri dalla calamita il campo vale qualche decimo di tesla e diminuisce rapidamente, e il prodotto fra campo e gradiente vale circa 20 T²/m. Soltanto la parte più vicina dell'acino, circa mezzo centimetro cubo, sente davvero quel campo. Con $|\chi|=9\times10^{-6}$ la forza vale circa $7\times10^{-5}$ newton. Un acino di 6 grammi, sul pianeta, pesa circa {{wg|3}} newton: la forza magnetica è circa {{rw|0}} volte più piccola del peso. La cannuccia la rende visibile perché il peso è sorretto dal bicchiere, e la rotazione non incontra quasi attrito né alcuna forza di richiamo.

La stima si può confrontare con ciò che Gioele ha visto. Ogni acino sta a 10 centimetri dal perno, e il momento d'inerzia della cannuccia con i due acini vale circa $2mL^2=2\times0{,}006\times0{,}10^2\approx1{,}2\times10^{-4}$ kg·m². Se Gioele segue l'acino con la calamita, la forza di $7\times10^{-5}$ newton agisce di continuo con un braccio di 10 centimetri, e l'accelerazione angolare vale circa 0,06 radianti al secondo quadrato. Partendo da fermo, la cannuccia impiega allora circa sette secondi per ruotare di un quarto di giro. È proprio il moto lento e regolare osservato: l'ordine di grandezza della forza è giusto.

## Una variante paramagnetica {#variante}

Amparo Carrasco, presente all'ultima prova, aggiunge una variante. Al posto degli acini appende alla cannuccia due cubetti di alluminio, un metallo debolmente **paramagnetico**: i suoi elettroni di conduzione hanno momenti che un campo allinea in piccola parte. Amparo avvicina la calamita con un movimento lentissimo e poi la tiene ferma, perché una calamita che si muove in fretta induce nel metallo correnti parassite che, per la legge di Lenz, lo spingono via qualunque sia il suo magnetismo. Con la calamita ferma, il cubetto si avvicina, invece di fuggire, con una lentezza simile a quella dell'uva. Un cubetto di rame, diamagnetico, fugge come l'acino. Diamagnetismo e paramagnetismo deboli si somigliano nell'intensità e differiscono nel verso; il ferromagnetismo sta su un'altra scala.

## La temperatura {#temperatura}

Gioele si chiede se l'esperimento riuscirebbe anche all'aperto, a {{Tc|0}} gradi. L'acino gelerebbe, ma il ghiaccio è diamagnetico quasi quanto l'acqua liquida, e la sua fuga sarebbe simile. Il diamagnetismo nasce da una reazione degli elettroni appaiati, che dipende pochissimo dall'agitazione termica. Il paramagnetismo degli atomi con un momento proprio, come quello di molti sali di ferro e di rame o dell'ossigeno, segue invece la legge di Curie: raffreddando il campione da 293 a {{T|0}} kelvin la sua magnetizzazione crescerebbe di circa il trenta per cento. L'alluminio fa eccezione, perché il suo debole paramagnetismo viene dagli elettroni di conduzione e cambia poco con la temperatura. Il ferro dei cereali, lontanissimo dalla sua temperatura di Curie, si comporterebbe come in serra.

Le calamite al neodimio vanno trattate con rispetto. Due calamite che si attraggono possono pizzicare le dita o scheggiarsi, e vanno tenute lontane da schede magnetiche, schermi e dispositivi medici impiantati.

## Domande di controllo {#controllo}

::: esercizio Il peso dell'acino [base]
Quanto pesa, sul pianeta, un acino di 6,0 g?
>>> soluzione
$P=mg=0{,}0060\times{{g|2}}\approx{{wg|3}}$ N.
:::

::: esercizio La spinta della calamita [medio]
Si stimi la forza diamagnetica su mezzo centimetro cubo d'acqua, con $|\chi|=9\times10^{-6}$, dove $B\,dB/dx=20$ T²/m, e la si confronti con il peso dell'acino dell'esercizio precedente.
>>> soluzione
$F=9\times10^{-6}\times5\times10^{-7}\times20/(1{,}26\times10^{-6})\approx7\times10^{-5}$ N, circa {{rw|0}} volte meno del peso.
:::

::: esercizio Il bismuto [avanzato]
Il bismuto ha una suscettività di circa $-1{,}7\times10^{-4}$. Con la stessa calamita e lo stesso volume, quante volte più forte dell'acqua sarebbe respinto?
>>> soluzione
La forza è proporzionale alla suscettività: $1{,}7\times10^{-4}/9\times10^{-6}\approx19$ volte.
:::
