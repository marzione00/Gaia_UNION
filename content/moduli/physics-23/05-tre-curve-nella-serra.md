---
id: m05
titolo: Tre curve nella serra
sottotitolo: Esperimento sul bancone delle serre, dove un alimentatore regolabile, un amperometro e un voltmetro tracciano la curva fra tensione e corrente di un resistore, di una lampadina a incandescenza e di un diodo luminoso delle lampade di coltivazione, per vedere fin dove arriva la legge di Ohm
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre
concetti: legge di Ohm e resistenza; resistività e sua dipendenza dalla temperatura; potenza ed effetto Joule; corrente elettrica e densità di corrente
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», paragrafi «Resistenza e resistività» e «Potenza ed effetto Joule»; i valori misurati sono di fantasia
---
## Il bancone delle lampade {#bancone}

Nelle serre di Paora, sotto le cupole geodetiche coperte di brina all'esterno, le piante crescono alla luce di lunghe barre di diodi luminosi rossi e blu. Pietro Sartori ha avuto il permesso di usare il bancone delle riparazioni per un esperimento: un alimentatore con la tensione regolabile da zero a dodici volt, un amperometro in serie, un voltmetro in parallelo al componente da studiare. Vuole tracciare la curva caratteristica di tre componenti, la relazione fra la tensione ai loro capi e la corrente che li attraversa: un resistore da 47 Ω, la lampadina da 12 V e 5 W di una vecchia torcia e un diodo luminoso rosso smontato da una barra guasta, protetto da un resistore in serie.

## Il resistore {#resistore}

| Tensione (V) | 1,0 | 2,0 | 3,0 | 4,0 | 5,0 |
|---|---|---|---|---|---|
| Corrente (mA) | 21 | 43 | 64 | 85 | 106 |

I punti stanno su una retta che passa per l'origine. Il rapporto fra tensione e corrente vale in ogni misura circa 47 Ω, entro l'incertezza dell'ultima cifra. Il resistore è ohmico. La potenza dissipata alla tensione massima, $5{,}0 \cdot 0{,}106 \approx 0{,}53$ W, è di poco superiore al mezzo watt per cui il resistore è costruito, e dopo qualche minuto Pietro lo sente tiepido sotto le dita: a correnti più alte si scalderebbe, e la sua resistenza cambierebbe un poco.

## La lampadina {#lampadina}

| Tensione (V) | 0,1 | 1,0 | 2,0 | 4,0 | 6,0 | 8,0 | 10,0 | 12,0 |
|---|---|---|---|---|---|---|---|---|
| Corrente (A) | 0,038 | 0,19 | 0,24 | 0,30 | 0,34 | 0,37 | 0,40 | 0,42 |

Questa volta la curva si piega: la corrente cresce sempre più lentamente al crescere della tensione. Il rapporto $V/I$ vale 2,6 Ω a 0,1 V, quando il filamento è freddo e la lampadina è spenta, e quasi 29 Ω a 12 V, quando il filamento brilla. La resistenza è cresciuta di circa undici volte.

Il filamento è di tungsteno, e la resistività del tungsteno cresce con la temperatura come quella di tutti i metalli. Con il coefficiente del tungsteno, circa 0,0045 per grado, la relazione lineare $\rho = \rho_0[1 + \alpha(T - T_0)]$ dà un aumento di temperatura

$$\Delta T \approx \frac{11 - 1}{0{,}0045} \approx 2200\ \text{K},$$

cioè un filamento a circa 2500 kelvin. Il valore è dell'ordine giusto, anche se la relazione lineare, ricavata per temperature moderate, va presa con cautela così lontano dal suo intervallo. La lampadina è un resistore, ma un resistore che cambia mentre lo si misura: a ogni tensione il filamento raggiunge una temperatura diversa, e la legge di Ohm, che richiede temperatura costante, vale per ciascun punto preso da solo.

La resistenza bassa a freddo ha una conseguenza pratica. Nell'istante dell'accensione la lampadina assorbe una corrente circa undici volte maggiore di quella di regime, $12/2{,}6 \approx 4{,}6$ A, finché il filamento non si scalda. È il momento in cui le lampadine a incandescenza si bruciano più spesso.

## Il diodo luminoso {#diodo}

| Tensione sul diodo (V) | 1,50 | 1,70 | 1,80 | 1,90 | 2,00 | 2,10 |
|---|---|---|---|---|---|---|
| Corrente (mA) | 0,0 | 0,1 | 1,2 | 6,5 | 15 | 26 |

Il diodo è il componente più lontano dalla legge di Ohm. Fino a circa 1,7 V la corrente è quasi nulla; poi cresce rapidissimamente, e piccoli aumenti di tensione la moltiplicano. Il rapporto $V/I$ passa da valori enormi a meno di cento ohm in pochi decimi di volt, e parlare di una resistenza del diodo ha poco senso. Invertendo i collegamenti, con il polo positivo sul lato opposto, la corrente resta nulla fino a parecchi volt: il diodo conduce in un verso solo.

Prolungando il tratto quasi rettilineo della curva fino alla corrente zero, Pietro trova una soglia di circa 1,85 V. Il diodo emette luce rossa, di lunghezza d'onda intorno a 660 nanometri, e ogni fotone di quella luce porta un'energia di circa 1,9 elettronvolt. La coincidenza è un indizio: per emettere un fotone, un elettrone che attraversa il diodo deve cedere almeno l'energia del fotone, e per riceverla deve attraversare una differenza di potenziale di almeno 1,9 V. I diodi blu delle stesse barre hanno infatti soglie più alte, intorno ai 2,8 V, come i loro fotoni più energetici. Il legame fra tensione e luce tornerà con i [fotoni](unit:physics-25).

## Il resistore di protezione {#protezione}

La curva del diodo spiega perché la barra delle lampade ha un resistore in serie a ogni gruppo di diodi. Senza resistore, un diodo collegato a una tensione appena superiore alla soglia lascerebbe passare una corrente enorme e si distruggerebbe in un attimo. Il resistore fa da limite: se la tensione d'alimentazione è di 5 V e il diodo ne prende circa 2, sul resistore ne restano 3, e con 150 Ω la corrente si stabilizza intorno a 20 mA, qualunque piccola variazione abbia la soglia del diodo.

## Perché le serre usano i diodi {#efficienza}

Le curve spiegano anche una scelta della colonia. Le prime serre di {{colonia}} erano illuminate con lampade a incandescenza, e le cupole di Paora sono passate ai diodi luminosi. Un filamento a 2500 kelvin emette la maggior parte della sua energia come radiazione infrarossa, che le piante non usano per la fotosintesi, e soltanto pochi percento come luce visibile; il resto riscalda la lampada e l'aria intorno. Un diodo, invece, trasforma direttamente in fotoni l'energia che ogni elettrone cede attraversandolo, e un diodo rosso emette quasi soltanto luce rossa, proprio nella banda che la clorofilla assorbe meglio.

Pietro confronta le due sorgenti con le sue misure. La lampadina, a 12 V, assorbe 5 W e ne trasforma in luce visibile una frazione piccola. Il diodo, a 2,1 V e 26 mA, assorbe circa 55 mW, e i diodi moderni di questo tipo restituiscono come luce una parte rilevante di quella potenza. A parità di luce utile per le piante, le barre di diodi consumano una frazione dell'energia delle vecchie lampade, e scaldano molto meno le cupole: una differenza che conta, in un borgo dove ogni watt va prodotto dal reattore o dai pannelli.

::: esercizio La potenza del diodo [base]
Quale potenza assorbe il diodo a 1,90 V, e quale potenza dissipa il resistore di protezione da 150 Ω se la corrente è di 20 mA?
>>> soluzione
Il diodo assorbe $1{,}90 \cdot 0{,}0065 \approx 12$ mW; il resistore $RI^2 = 150 \cdot 0{,}020^2 = 60$ mW.
:::

## Riassunto {#riassunto}

La curva fra tensione e corrente di un resistore metallico a temperatura costante è una retta per l'origine: il resistore è ohmico. Quella di una lampadina a incandescenza si piega, perché il filamento si scalda e la sua resistenza cresce di circa undici volte fra freddo e caldo, il segno di una temperatura di circa 2500 kelvin. Quella di un diodo luminoso si allontana del tutto da una retta: il diodo conduce in un verso solo, oltre una soglia che corrisponde all'energia dei fotoni che emette. La legge di Ohm è una proprietà di alcuni materiali in certe condizioni.

## Domande di controllo {#controllo}

::: esercizio La resistenza della lampadina [base]
Quanto vale la resistenza della lampadina a 4,0 V, e quale potenza assorbe?
>>> soluzione
$R = 4{,}0/0{,}30 \approx 13$ Ω; $P = 4{,}0 \cdot 0{,}30 = 1{,}2$ W.
:::

::: esercizio Il resistore del diodo [medio]
Quale resistore serve per alimentare a 20 mA un diodo blu con una soglia di 2,9 V da una tensione di 5,0 V?
>>> soluzione
Sul resistore restano 2,1 V: $R = 2{,}1/0{,}020 \approx 105$ Ω, in pratica 100 Ω.
:::

::: esercizio La corrente d'accensione [medio]
Perché un fusibile scelto per la corrente di regime di una lampadina può bruciarsi all'accensione, e come lo si evita?
>>> soluzione
A freddo la resistenza è circa undici volte minore e la corrente d'accensione undici volte maggiore. Si usano fusibili ritardati, che sopportano brevi sovracorrenti.
:::
