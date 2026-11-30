---
id: m13
titolo: L'umidità che non c'era
sottotitolo: Caso delle serre di Lira, dove per due settimane i sensori del terreno segnalarono un suolo umido e l'irrigazione automatica restò ferma mentre le piante appassivano, ricostruito con i sensori stessi, che sono piccoli condensatori il cui dielettrico è la terra, con l'acqua che ne moltiplica la capacità e con i sali disciolti che li ingannano
tipo: caso
livello: applica
minuti: 35
luogo: sito:serre
concetti: dielettrici; capacità e condensatori; conduttori e gabbia di Faraday
fonti: Libro della galassia, capitolo «Legge di Gauss: gusci, pianeti e condensatori», paragrafi «Potenziale e capacità» e «Dielettrici»; le serre, i nomi e le misure del caso sono di fantasia
---
## Le piante appassite {#piante}

Le serre di Lira sono lunghi capannoni pressurizzati vicino alla costa, a qualche chilometro da {{colonia}}, dove si coltivano ortaggi terrestri in vasche di terriccio. L'acqua arriva alle radici con un impianto a goccia comandato da sensori infilati nel terreno: quando i sensori indicano che il suolo si è asciugato, l'impianto apre le valvole. Dopo il passaggio a una nuova soluzione nutritiva, più concentrata, Corrado Vannucchi, che dirige le serre, notò che le piante di due navate appassivano, mentre i sensori continuavano a indicare un terreno umido, e l'irrigazione restava ferma. Un controllo a mano, con una manciata di terra stretta nel pugno, mostrò un terreno quasi secco. Corrado chiamò Amaranta Celli.

## Un condensatore nella terra {#condensatore}

Amaranta estrasse uno dei sensori e lo mostrò a Corrado. È un'asticella di plastica con due strisce di rame affiancate, isolate da una vernice sottile, collegate a un piccolo circuito che le carica e le scarica alcune decine di milioni di volte al secondo. Le due strisce formano un condensatore, e il terreno intorno ne è il dielettrico. La capacità di un condensatore cresce in proporzione alla costante dielettrica del materiale fra le armature: per un condensatore piano $C = \kappa\varepsilon_0 A/d$, e per due strisce affiancate la formula è diversa, ma la proporzionalità a $\kappa$ resta.

Il trucco del sensore sta nell'acqua. Il terreno secco, fatto di granelli minerali e di aria, ha una costante dielettrica di circa tre o quattro; l'aria di uno, i minerali di quattro o cinque. L'acqua liquida ha una costante dielettrica di circa ottanta, perché le sue molecole sono piccoli dipoli che si orientano nel campo. Un poco d'acqua nei pori basta a far crescere molto la costante dielettrica del terreno, e con essa la capacità del sensore. Il circuito misura la capacità, e una tabella di taratura la traduce in umidità.

## L'indizio {#indizio}

Amaranta notò subito un indizio: i sensori ingannati erano tutti nelle navate irrigate con la nuova soluzione, più ricca di sali. Nelle navate irrigate con la soluzione vecchia, le letture erano corrette. Qualcosa nella soluzione nuova faceva credere ai sensori che il terreno fosse più umido.

## La causa {#causa}

L'acqua con molti sali disciolti conduce l'elettricità: gli ioni del sale si muovono nel campo e portano corrente. Un condensatore ideale, con un dielettrico perfetto, accumula carica sulle armature e la restituisce senza perdite. Un condensatore con un dielettrico che conduce è un condensatore che perde: una parte della corrente che il circuito manda nel sensore attraversa il terreno invece di caricare le armature. Il circuito del sensore, progettato per un dielettrico isolante, interpreta questa corrente in più come una capacità maggiore, e la tabella di taratura la traduce in un'umidità maggiore.

Amaranta lo verificò con una prova semplice. Riempì due vasi con lo stesso terriccio, asciugato in forno e poi bagnato con la stessa quantità d'acqua, distillata in uno e salata come la soluzione nuova nell'altro. Il sensore lesse un'umidità del venti per cento nel primo e del trentatré per cento nel secondo. Nel terreno secco delle navate, i sali concentrati dalla soluzione nuova e dall'evaporazione facevano sembrare umido un terreno ormai asciutto.

## La frequenza {#frequenza}

Amaranta spiegò a Corrado perché alcuni sensori sono più sensibili di altri a questo inganno. La corrente che carica un condensatore cresce con la frequenza alla quale il circuito lo carica e lo scarica, mentre la corrente che attraversa un dielettrico che conduce dipende poco dalla frequenza. Con frequenze di qualche milione di cicli al secondo, la corrente di conduzione pesa molto rispetto a quella di carica; con frequenze di centinaia di milioni, molto meno. I sensori economici delle serre di Lira lavoravano a frequenze relativamente basse. Gli strumenti di laboratorio, che misurano il tempo che un impulso elettrico impiega a percorrere un'asta infilata nel terreno, lavorano a frequenze ancora più alte e risentono poco dei sali.

## I rimedi {#rimedi}

Le serre adottarono tre misure. Nelle due navate colpite l'irrigazione fu ripresa a mano, e le piante si ripresero in pochi giorni. I sensori furono tarati di nuovo con la soluzione nutritiva effettivamente usata, e accanto a ogni gruppo di sensori fu installato un sensore di conducibilità, che misura i sali e permette al programma di correggere la lettura dell'umidità. Infine Corrado ordinò per le navate più delicate sensori che lavorano a frequenze più alte. Amaranta osservò che lo stesso fenomeno limita anche i radar che sondano il sottosuolo e i ghiacci: un terreno salato o un ghiaccio con acqua salata assorbono le onde e ne confondono le misure.

## Riassunto {#riassunto}

I sensori di umidità delle serre di Lira sono condensatori il cui dielettrico è il terreno. L'acqua, con costante dielettrica di circa 80 contro 3 o 4 del terreno secco, ne fa crescere molto la capacità, e il sensore traduce la capacità in umidità. La nuova soluzione nutritiva, più salata, rendeva il terreno conduttore: il sensore, progettato per un dielettrico isolante, scambiava la corrente di conduzione per una capacità maggiore, e segnalava umido un terreno quasi secco. Una prova con due vasi, acqua distillata e acqua salata, confermò l'inganno. La corrente di carica cresce con la frequenza e quella di conduzione no, e i sensori a frequenza più alta risentono meno dei sali. I rimedi furono una nuova taratura, sensori di conducibilità accanto a quelli di umidità e sensori più veloci.

## Domande di controllo {#controllo}

::: esercizio Il sensore all'aria [base]
Un sensore ha una capacità di 20 pF in aria. Quale capacità avrebbe immerso in un materiale con costante dielettrica 4, se il campo stesse tutto nel materiale?
>>> soluzione
$C = 4 \times 20 = 80$ pF.
:::

::: esercizio La miscela [medio]
Un modello semplice stima la costante dielettrica di un terreno come la media pesata sui volumi di quelle dei suoi componenti. Un terreno è fatto per il 55 per cento di minerali con $\kappa = 5$, per il 30 per cento d'aria e per il 15 per cento d'acqua. Quale costante dielettrica ha, e quale avrebbe se l'acqua scendesse al 5 per cento, sostituita dall'aria?
>>> soluzione
Con il 15% d'acqua $\kappa \approx 0{,}55 \times 5 + 0{,}30 \times 1 + 0{,}15 \times 80 \approx 15$; con il 5% $\kappa \approx 2{,}75 + 0{,}40 + 4 \approx 7{,}2$. La capacità del sensore si dimezza.
:::

::: esercizio La corrente di carica [avanzato]
Un condensatore di 50 pF caricato e scaricato a una frequenza $f$ con una tensione oscillante di ampiezza $V$ porta una corrente di ampiezza $2\pi fCV$. Quanto vale con $V = 1$ V a 10 MHz e a 100 MHz? Se la corrente di conduzione nel terreno salato vale 2 mA, in quale caso pesa di più?
>>> soluzione
A 10 MHz $2\pi \times 10^{7} \times 5 \times 10^{-11} \times 1 \approx 3{,}1$ mA, a 100 MHz circa 31 mA. Con 2 mA di conduzione, a 10 MHz la conduzione è paragonabile alla corrente di carica e inganna il sensore; a 100 MHz pesa meno del dieci per cento.
:::
