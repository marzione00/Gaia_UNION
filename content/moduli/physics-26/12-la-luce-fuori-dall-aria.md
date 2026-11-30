---
id: m12
titolo: La luce fuori dall'aria
sottotitolo: Dati del registro conservato al campo della prima spedizione, che misurò la luce diretta della stella a diverse altezze sull'orizzonte durante una mattina limpida e una mattina polverosa, e analisi che ricava con il metodo di Langley il flusso della stella fuori dall'atmosfera e la trasparenza dell'aria senza mai lasciare il suolo
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: costante solare e flusso dei pianeti; finestre dell'atmosfera; intensità e vettore di Poynting; legge dell'inverso del quadrato
fonti: Libro della galassia, capitolo «Onde elettromagnetiche e pressione della luce», paragrafi «L'inverso del quadrato e la costante solare» e «Lo spettro elettromagnetico e le finestre del cielo»; i dati del registro sono di fantasia
c-wm: flux*1361
---
## Il registro {#registro}

Nel campo della prima spedizione, conservato come museo dai coloni di {{colonia}}, c'è una cassa con gli strumenti dei primi mesi: un radiometro per la luce diretta, montato su un treppiede con un motore che lo tiene puntato sulla stella, e un registro con le misure. La spedizione voleva sapere quanta luce arrivasse dalla stella prima dell'atmosfera, per dimensionare i pannelli solari, ma non aveva un satellite. Benedetta Ruggeri e Joaquín Paredes ricostruiscono dal registro come ci riuscì.

## L'idea {#idea}

La luce diretta della stella, attraversando l'atmosfera, perde una frazione fissa per ogni strato d'aria che incontra. Se lo strato attraversato in verticale riduce il flusso di un fattore $e^{-\tau}$, dove $\tau$ è lo spessore ottico dell'atmosfera, un raggio che arriva inclinato di un angolo $z$ rispetto alla verticale attraversa un cammino più lungo, circa $m = 1/\cos z$ volte quello verticale. Il numero $m$ si chiama massa d'aria. Il flusso diretto misurato al suolo vale quindi

$$I = I_0\,e^{-\tau m},$$

dove $I_0$ è il flusso fuori dall'atmosfera. Passando ai logaritmi,

$$\ln I = \ln I_0 - \tau m.$$

Il logaritmo del flusso misurato è una funzione lineare della massa d'aria. Misurando la luce a diverse altezze della stella in una mattina stabile, i punti cadono su una retta; la sua pendenza è lo spessore ottico, e il suo prolungamento fino a $m = 0$, cioè a un cammino nell'aria nullo, dà il flusso fuori dall'atmosfera. È il metodo che l'astronomo americano Samuel Langley usò alla fine dell'Ottocento per stimare la costante solare dal suolo.

## I dati di una mattina limpida {#limpida}

| Angolo dalla verticale | Massa d'aria $m$ | Flusso diretto (W/m²) | $\ln I$ |
|---|---|---|---|
| 70,5° | 3,00 | 724 | 6,585 |
| 66,4° | 2,50 | 764 | 6,639 |
| 60,0° | 2,00 | 800 | 6,685 |
| 48,2° | 1,50 | 844 | 6,738 |
| 36,9° | 1,25 | 862 | 6,759 |
| 24,6° | 1,10 | 877 | 6,777 |

## La retta {#retta}

Benedetta mette in grafico $\ln I$ in funzione di $m$. I sei punti stanno su una retta con scarti di pochi millesimi. La pendenza vale circa $-0{,}100$, e quindi lo spessore ottico dell'aria in verticale, quel giorno, era $\tau \approx 0{,}100$: un raggio verticale perdeva $1 - e^{-0{,}1} \approx 9{,}5\%$ della sua energia attraversando l'atmosfera. L'intercetta vale circa 6,886, e

$$I_0 = e^{6{,}886} \approx 979\ \text{W/m}^2.$$

È il valore che i satelliti della colonia avrebbero poi misurato direttamente sopra l'atmosfera, circa {{wm|0}} watt per metro quadrato. Con un radiometro su un treppiede e una mattina di pazienza, la spedizione aveva pesato la luce della stella fuori dall'aria.

## I dati di una mattina polverosa {#polverosa}

Qualche settimana dopo, una tempesta lontana aveva sollevato polvere fine. Il registro riporta tre misure:

| Massa d'aria $m$ | Flusso diretto (W/m²) |
|---|---|
| 3,00 | 571 |
| 2,00 | 683 |
| 1,25 | 783 |

I logaritmi, 6,347, 6,526 e 6,663, stanno ancora su una retta, ma più ripida: la pendenza dà uno spessore ottico di circa 0,18, quasi il doppio della mattina limpida. Prolungata a $m = 0$, la retta arriva ancora a circa 980 watt per metro quadrato. La polvere cambia la trasparenza dell'aria, mentre la luce della stella fuori dall'atmosfera resta la stessa: il metodo funziona perché separa le due cose.

## Le condizioni del metodo {#condizioni}

Joaquín elenca a Benedetta le condizioni che il metodo richiede, e che il registro della spedizione rispetta con cura. L'atmosfera deve restare la stessa durante tutte le misure: una nuvola o un aumento della polvere a metà mattina piegherebbe la retta. Per questo le misure sono state fatte nelle prime ore dopo l'alba, quando la massa d'aria cambia rapidamente e l'aria è calma. Il radiometro deve misurare soltanto la luce diretta, con un tubo stretto che esclude il cielo intorno alla stella. E la formula $m = 1/\cos z$ vale per un'atmosfera piatta: oltre gli 80 gradi dalla verticale la curvatura del pianeta e la rifrazione dell'aria la rendono inesatta, e la spedizione si fermò prima.

C'è un'ultima sottigliezza. Lo spessore ottico cambia con la lunghezza d'onda, perché l'aria diffonde il blu più del rosso, e un radiometro che misura tutte le lunghezze d'onda insieme somma esponenziali diversi, la cui somma è solo approssimativamente un esponenziale. Per misure precise si usano filtri e si applica il metodo a ogni banda separatamente.

## A che cosa servì {#pannelli}

Con il flusso fuori dall'atmosfera e lo spessore ottico in mano, la spedizione poté prevedere la luce diretta a ogni ora del giorno e in ogni stagione, conoscendo soltanto l'altezza della stella. Il registro contiene, nelle pagine seguenti, una tabella dell'energia raccolta in un giorno da un metro quadrato di pannello orientato verso la stella, costruita sommando ora per ora i flussi previsti dalla formula. I numeri servirono a decidere quanti pannelli portare dalla nave al primo nucleo di moduli abitativi e quante batterie servissero per la notte.

Joaquín fa notare a Benedetta che lo stesso metodo è ancora in uso alla stazione meteorologica, applicato ogni mattina limpida a un fotometro con sei filtri. Le rette di Langley di ogni banda dicono quanta polvere c'è nell'aria e di che dimensioni, perché i granelli grandi attenuano tutti i colori allo stesso modo e quelli piccoli attenuano di più il blu.

## Riassunto {#riassunto}

La luce diretta della stella cala come $I_0e^{-\tau m}$, dove $m = 1/\cos z$ è la massa d'aria e $\tau$ lo spessore ottico. Il logaritmo del flusso è lineare in $m$: la pendenza dà $\tau$ e l'intercetta a $m = 0$ dà il flusso fuori dall'atmosfera. Nella mattina limpida del registro $\tau \approx 0{,}10$ e $I_0 \approx 979$ W/m²; in una mattina polverosa $\tau \approx 0{,}18$ e l'intercetta resta la stessa. Il metodo di Langley richiede un'atmosfera stabile, la sola luce diretta e angoli non troppo vicini all'orizzonte, e diventa preciso applicato a bande strette.

## Domande di controllo {#controllo}

::: esercizio La massa d'aria [base]
Quanto vale la massa d'aria con la stella a 75° dalla verticale?
>>> soluzione
$m = 1/\cos 75° \approx 3{,}86$.
:::

::: esercizio La previsione [medio]
Con $I_0 = 979$ W/m² e $\tau = 0{,}100$, quale flusso diretto si misura con la stella a 45° dalla verticale?
>>> soluzione
$m = 1/\cos 45° \approx 1{,}414$, e $I = 979\,e^{-0{,}1414} \approx 850$ W/m².
:::

::: esercizio La pendenza polverosa [medio]
Verifica lo spessore ottico della mattina polverosa con il primo e l'ultimo punto della tabella.
>>> soluzione
$\tau = (6{,}663 - 6{,}347)/(3{,}00 - 1{,}25) = 0{,}316/1{,}75 \approx 0{,}18$.
:::

::: esercizio Lo zenit nella polvere [avanzato]
Quale frazione della luce diretta perde un raggio verticale nella mattina polverosa, e quale con la stella a 70° dalla verticale?
>>> soluzione
In verticale $1 - e^{-0{,}18} \approx 16\%$. A 70° la massa d'aria è $1/\cos 70° \approx 2{,}92$, e la perdita è $1 - e^{-0{,}18 \times 2{,}92} \approx 41\%$.
:::

::: esercizio L'energia di mezzogiorno [medio]
Un pannello perpendicolare alla luce diretta riceve 870 W/m² per due ore attorno a mezzogiorno. Quanta energia raccoglie un metro quadrato con un rendimento del 22%?
>>> soluzione
$870 \times 7200 \times 0{,}22 \approx 1{,}38 \times 10^{6}$ J, circa 0,38 kWh.
:::
