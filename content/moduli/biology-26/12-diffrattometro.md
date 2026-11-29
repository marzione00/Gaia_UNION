---
id: m12
titolo: Il diffrattometro che riconobbe le argille
sottotitolo: Biografia di uno strumento, dai cristalli di von Laue al laboratorio di Curiosity e al relitto vicino alla colonia
tipo: strumento
livello: base
minuti: 30
luogo: sito:relitto
concetti: argille, solfati e carbonati; rocce sedimentarie e minerali dell'acqua; acqua liquida e abitabilità
fonti: W. Friedrich, P. Knipping, M. Laue, Interferenz-Erscheinungen bei Röntgenstrahlen, Sitzungsberichte der Bayerischen Akademie der Wissenschaften (1912) 303-322; W. L. Bragg, The diffraction of short electromagnetic waves by a crystal, Proceedings of the Cambridge Philosophical Society 17 (1913) 43-57; D. L. Bish e altri, X-ray diffraction results from Mars Science Laboratory: mineralogy of Rocknest at Gale crater, Science 341 (2013) 1238932; D. T. Vaniman e altri, Mineralogy of a mudstone at Yellowknife Bay, Gale crater, Mars, Science 343 (2014) 1243480
c-lam: 1.790
c-d1: 10
c-t1: 2*asin(lam/(2*d1))*180/3.14159265
c-d2: 3.34
c-t2: 2*asin(lam/(2*d2))*180/3.14159265
c-d3: 7.56
c-t3: 2*asin(lam/(2*d3))*180/3.14159265
---
## Uno strumento nel relitto {#relitto}

Nel relitto di un lander precipitato a qualche chilometro da {{colonia}}, la squadra di recupero ha trovato intatta una scatola grigia grande come un forno a microonde. È un diffrattometro a raggi X portatile, lo strumento che riconosce i minerali dalla disposizione dei loro atomi. Jonas Leino lo ha riparato e lo usa per analizzare i cristalli della conca. Ogni volta che lo accende ricorda ai suoi studenti che quello strumento ha una storia di più di cento anni.

## Monaco, 1912 {#laue}

All'inizio del Novecento i fisici sapevano che i raggi X, scoperti da Wilhelm Röntgen nel 1895, erano una radiazione penetrante, ma non sapevano se fossero onde o particelle. A Monaco Max von Laue ebbe un'idea: se i raggi X erano onde con lunghezza d'onda molto piccola, un cristallo, con i suoi atomi disposti in file regolari a distanze di pochi decimilionesimi di millimetro, avrebbe dovuto comportarsi per loro come un reticolo di diffrazione per la luce. Nel 1912 Walter Friedrich e Paul Knipping fecero passare un fascio di raggi X attraverso un cristallo di solfato di rame e trovarono sulla lastra fotografica, intorno al punto centrale, una figura regolare di macchie. I raggi X erano onde, e i cristalli erano davvero reticoli di atomi. Von Laue ricevette il premio Nobel per la fisica nel 1914.

## Cambridge, 1913 {#bragg}

L'anno dopo William Lawrence Bragg, un giovane fisico di Cambridge, e suo padre William Henry Bragg trasformarono la scoperta in un metodo. Il figlio mostrò che la figura di diffrazione si poteva interpretare come una serie di riflessioni dei raggi X sui piani di atomi del cristallo. Due raggi riflessi da piani paralleli vicini si rinforzano soltanto se la differenza dei loro percorsi è un numero intero di lunghezze d'onda. La condizione, nota come legge di Bragg, si scrive

$$n\lambda = 2d\,\sin\theta ,$$

dove $\lambda$ è la lunghezza d'onda dei raggi X, $d$ la distanza fra i piani di atomi, $\theta$ l'angolo fra il fascio e i piani, $n$ un numero intero. Misurando gli angoli a cui compaiono i raggi riflessi si ricavano le distanze fra i piani, e da queste la struttura del cristallo. Padre e figlio ricevettero insieme il premio Nobel per la fisica nel 1915; il figlio aveva venticinque anni, ed è ancora oggi il più giovane vincitore di un premio Nobel per la fisica.

## Le polveri {#polveri}

Un cristallo singolo, grande e perfetto, è raro in natura. Nel 1916 Peter Debye e Paul Scherrer, e l'anno seguente, indipendentemente, Albert Hull, mostrarono che si può usare anche una polvere fine, in cui milioni di piccoli cristalli sono orientati a caso. Per ogni famiglia di piani esiste sempre qualche cristallo con l'orientazione giusta, e i raggi riflessi formano coni che sulla lastra appaiono come anelli. Ogni minerale produce una serie caratteristica di anelli, una sorta di impronta digitale. La diffrazione delle polveri divenne il metodo standard dei mineralogisti per identificare i minerali delle rocce, e lo è ancora.

## Il laboratorio di Curiosity {#chemin}

Portare un diffrattometro su Marte richiedeva di risolvere due problemi. Gli strumenti di laboratorio sono grandi e pesanti, e richiedono una preparazione accurata del campione, che deve essere una polvere fine con i cristalli orientati a caso. Il gruppo di David Blake, al centro di ricerca Ames della NASA, sviluppò per anni uno strumento compatto, chiamato CheMin, in cui un piccolo tubo a raggi X illumina il campione e un sensore elettronico, simile a quello delle fotocamere, registra gli anelli di diffrazione. Per rimescolare i grani della polvere, la cella del campione viene fatta vibrare rapidamente, come un diapason.

CheMin, a bordo di Curiosity, fece nell'ottobre 2012 la prima analisi per diffrazione di raggi X su un altro pianeta, su un campione di sabbia della zona chiamata Rocknest. Pochi mesi dopo analizzò la polvere trapanata nel fango della baia di Yellowknife e trovò che circa un quinto del campione era una smectite, un'argilla. Il picco principale dell'argilla compariva a una distanza fra i piani di circa 10 angstrom, un valore che indica uno strato d'argilla ripiegato, che ha perso l'acqua fra i suoi fogli. Era la prova mineralogica che il fango si era formato in un lago con acqua neutra e poco salata, uno dei pilastri della conclusione che il cratere Gale era stato abitabile.

## Come lo usa Jonas {#uso}

Il diffrattometro del relitto usa, come CheMin, un tubo al cobalto, che emette raggi X con lunghezza d'onda di {{lam|3}} angstrom. Con la legge di Bragg Jonas calcola a quale angolo deve comparire il picco principale di ciascun minerale che cerca. Per il gesso, con una distanza fra i piani di {{d3|2}} angstrom, il doppio dell'angolo di Bragg vale circa {{t3|1}} gradi; per il quarzo, con {{d2|2}} angstrom, circa {{t2|1}} gradi; per un'argilla con {{d1|0}} angstrom, circa {{t1|1}} gradi. Lo spettro dei cristalli della conca mostra un picco fortissimo vicino a {{t3|0}} gradi: è gesso, come le prove con l'unghia avevano suggerito.

Lo strumento ha anche limiti. Riconosce i minerali cristallini, ma non le sostanze amorfe, come il vetro vulcanico o le argille mal cristallizzate, che non producono anelli netti e appaiono soltanto come una gobba diffusa nello spettro. Nel fango di Yellowknife Bay, una parte importante del campione era proprio materiale amorfo, la cui composizione è stata ricavata per differenza confrontando i dati di CheMin con le analisi chimiche degli altri strumenti. Nessuno strumento basta da solo: la diffrazione dice come sono disposti gli atomi, l'analisi chimica dice quali atomi ci sono.

## Domande di controllo {#controllo}

::: esercizio La legge di Bragg [base]
Con raggi X di lunghezza d'onda 1,54 angstrom, a quale angolo $\theta$ compare il primo ordine di riflessione da piani distanti 3,34 angstrom?
>>> soluzione
$\sin\theta = 1{,}54/(2 \times 3{,}34) \approx 0{,}231$, quindi $\theta \approx 13{,}3°$ e il doppio dell'angolo vale circa 26,7°.
:::

::: esercizio Cristallino o amorfo [medio]
Perché un vetro vulcanico produce nello spettro di diffrazione una gobba larga invece di picchi netti?
>>> soluzione
In un vetro mancano i piani regolari di atomi ripetuti a distanza fissa; esistono distanze tipiche fra atomi vicini, con un ordine che si estende soltanto a corto raggio. La condizione di Bragg è soddisfatta in modo sfumato per un intervallo di angoli, e l'intensità si distribuisce in una gobba larga.
:::
