---
id: m11
titolo: Lo strumento che pesa il calore un grado alla volta
sottotitolo: Come il calorimetro differenziale a scansione dell'avamposto di {{pianeta}} confronta un campione con un riferimento vuoto mentre tutti e due vengono scaldati, e come dalla curva che ne esce si leggono fusioni, cristallizzazioni, decomposizioni e la purezza di un solido
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: entalpia dei cambiamenti di stato; capacità termica e calore specifico; entalpia e variazione di entalpia; calorimetro a pressione costante; reazioni esotermiche ed endotermiche
fonti: G. W. H. Höhne, W. F. Hemminger, H.-J. Flammersheim, Differential Scanning Calorimetry, 2ª edizione, Springer, 2003, capitoli 2 e 6; ASTM E793-06, Standard Test Method for Enthalpies of Fusion and Crystallization by Differential Scanning Calorimetry; IUPAC, Compendium of Chemical Terminology (Gold Book), voce «differential scanning calorimetry»; Libro della galassia, capitolo «Termochimica e calorimetria», sezione «Entalpia e cambiamenti di stato»
---
## A che cosa serve {#scopo}

Nel laboratorio dell'avamposto di {{pianeta}}, accanto alla bomba calorimetrica, c'è uno strumento piccolo come una scatola da scarpe, con due alloggiamenti metallici sotto un coperchio a vite. È un calorimetro differenziale a scansione, e risponde a una domanda diversa da quella della bomba. Dice a quale temperatura una sostanza cambia, e quanta energia quel cambiamento richiede.

Kiran Mehta lo usa per i materiali della colonia: le cere delle guarnizioni, i polimeri delle tubazioni, i sali che accumulano calore nei serbatoi, i farmaci del laboratorio. Tiago Ferreira ci porta la classe perché, dice, è lo strumento che mostra meglio che cosa sia un'entalpia di transizione.

## Il principio {#principio}

Nei due alloggiamenti si mettono due capsule d'alluminio: una contiene qualche milligrammo di campione, l'altra è vuota e fa da riferimento. Lo strumento le scalda tutte e due secondo un programma, per esempio dieci gradi al minuto, e misura quanta potenza deve fornire a ciascuna per tenerle alla stessa temperatura.

Finché il campione resta inalterato, la differenza di potenza è piccola e costante, perché serve soltanto a scaldare la massa in più, ed è proporzionale al suo calore specifico. Quando il campione fonde, assorbe calore senza scaldarsi, e lo strumento deve fornirgli una potenza molto maggiore per tenerlo al passo con il riferimento: sulla curva compare un picco. Quando il campione cristallizza o si decompone liberando calore, succede il contrario, e il picco punta dall'altra parte.

$$\text{area del picco} = \Delta H \times \text{massa del campione}$$

L'area, misurata in joule, divisa per la massa dà l'entalpia specifica della transizione; moltiplicata per la massa molare dà quella molare.

## Che cosa si legge su una curva {#curva}

| Fenomeno | Verso del picco | Che cosa si misura |
|---|---|---|
| fusione | endotermico | temperatura di fusione, entalpia di fusione |
| cristallizzazione | esotermico | temperatura di cristallizzazione, entalpia |
| evaporazione | endotermico | entalpia di vaporizzazione |
| transizione fra forme cristalline | di solito endotermico | temperatura e entalpia della transizione |
| decomposizione | variabile | temperatura d'inizio, calore di decomposizione |
| transizione vetrosa di un polimero | gradino, senza picco | temperatura di transizione, variazione di calore specifico |

La transizione vetrosa è l'unica che appare come un gradino invece che come un picco, perché riguarda il calore specifico invece dello stato: sopra quella temperatura le catene del polimero acquistano libertà di movimento. Imani Okoro la usa per scegliere le guarnizioni: una guarnizione che attraversa la sua transizione vetrosa nelle notti del pianeta diventa rigida e perde tenuta.

## Un esempio: la cera delle guarnizioni {#cera}

Kiran analizza dieci milligrammi di una cera di ricambio. La curva mostra un picco endotermico che comincia a 54 gradi, con il massimo a 58 e un'area di 1,95 joule. L'entalpia di fusione è quindi $1{,}95/0{,}010 = 195$ joule per grammo, e la temperatura d'inizio della fusione, 54 gradi, è il dato che interessa all'impianto: la guarnizione va montata dove la temperatura resta sotto quel valore.

Un secondo campione, prelevato da una partita diversa, mostra un picco che comincia a 49 gradi e si allarga su otto gradi invece che su quattro. La differenza indica un'impurezza: un solido puro fonde in un intervallo stretto, mentre le impurezze abbassano e allargano la fusione. Lo strumento permette anche di stimare la purezza dalla forma del picco, con un'analisi che sfrutta proprio l'abbassamento del punto di fusione.

## I sali che accumulano calore {#sali}

L'uso più recente, nella colonia, riguarda i serbatoi di accumulo termico. Alcuni sali idrati fondono intorno ai trenta o quaranta gradi assorbendo molto calore, e risolidificano restituendolo: un chilogrammo che fonde con un'entalpia di 200 joule per grammo immagazzina 200 kilojoule, quanto 1,6 chilogrammi d'acqua scaldati di trenta gradi, in meno di metà del volume.

Il calorimetro differenziale serve a sceglierli. Misura la temperatura di fusione, l'entalpia, e soprattutto verifica che il sale rifonda uguale dopo molti cicli: alcuni idrati, sciogliendosi nella propria acqua di cristallizzazione, si separano in due fasi e dopo venti cicli accumulano la metà. Kiran sottopone ogni candidato a cinquanta cicli di fusione e solidificazione, e confronta la prima curva con l'ultima.

## Cautele {#cautele}

Lo strumento ha insidie che il quaderno del laboratorio elenca. La massa del campione va pesata al microgrammo, perché l'entalpia si ottiene dividendo per essa. Il contatto fra capsula e piastra deve essere buono, e una capsula deformata dà picchi spostati di qualche grado. La velocità di scansione cambia la forma dei picchi: più è alta, più i picchi si spostano verso temperature maggiori, e i valori vanno confrontati soltanto a parità di velocità. Le capsule vanno chiuse ermeticamente per i campioni che evaporano, e forate per quelli che si decompongono liberando gas, altrimenti la capsula scoppia dentro lo strumento. Infine la taratura si verifica con metalli puri di cui si conoscono con precisione fusione ed entalpia, come l'indio, che fonde a 156,6 gradi con 28,6 joule per grammo.

## Perché serve anche al laboratorio farmaceutico {#farmaceutico}

L'uso che Kiran considera più prezioso riguarda i farmaci. Molte sostanze organiche cristallizzano in forme diverse, con lo stesso contenuto chimico e reticoli differenti, e le forme hanno punti di fusione, solubilità e velocità di dissoluzione diversi. Una compressa preparata con la forma sbagliata può sciogliersi troppo lentamente nel corpo e risultare inefficace.

Il calorimetro differenziale riconosce le forme perché ciascuna fonde a una temperatura propria, e perché il passaggio dall'una all'altra, quando avviene scaldando, compare sulla curva come un piccolo picco prima della fusione. Nel laboratorio di {{colonia}} ogni lotto di principio attivo viene analizzato prima del confezionamento: la curva deve coincidere con quella di riferimento, e una forma diversa, o una miscela di forme, si vede subito.

Tiago fa notare agli studenti che lo strumento, in questo caso, misura il calore per rispondere a una domanda che riguarda l'identità di un solido. È un esempio di una strategia frequente in chimica analitica, cioè usare una grandezza fisica misurabile con precisione come impronta di una struttura che non si vede.

## Domande {#esercizi}

::: esercizio L'entalpia dal picco [medio]
Un campione di 8,4 milligrammi dà un picco di fusione con area 2,30 joule. Qual è l'entalpia di fusione per grammo? E per mole, se la massa molare è 180 grammi per mole?
>>> soluzione
$2{,}30/0{,}0084 \approx 274$ joule per grammo, cioè circa 49 kilojoule per mole.
:::

::: esercizio L'accumulo in un sale [medio]
Quanti chilogrammi di un sale che fonde con 180 joule per grammo servono per accumulare 20 megajoule?
>>> soluzione
$20 \times 10^3/180 \approx 111$ chilogrammi.
:::
