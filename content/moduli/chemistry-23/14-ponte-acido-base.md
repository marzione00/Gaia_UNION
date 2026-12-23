---
id: m14
titolo: Nernst e Henderson-Hasselbalch
sottotitolo: Il ponte fra il potenziale e il pH
tipo: ponte
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: equazione di Nernst; potenziale standard di riduzione; forza elettromotrice; titolazione redox; ossidante; riducente
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11ª edizione, Oxford University Press, 2018, capitolo 6C; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9ª edizione, Cengage, 2014, capitoli 9 e 16; M. Pourbaix, Atlas of Electrochemical Equilibria in Aqueous Solutions, NACE, 1974; R. H. Petrucci e altri, General Chemistry, 11ª edizione, Pearson, 2017, paragrafi 17-2 e 20-5; Libro della galassia, capitolo «Ossidazione, riduzione ed elettrochimica», sezione «L’equazione di Nernst»
---

## Due equazioni, una forma {#forma}

Il pianeta precedente ha stabilito l'equazione che dà il pH di un tampone:

$$\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} .$$

Questo pianeta ha stabilito l'equazione che dà il potenziale di una coppia redox:

$$E = E^\circ - \frac{0{,}0592}{n}\log\frac{[\text{rid}]}{[\text{oss}]} .$$

Le due hanno la stessa struttura: una costante caratteristica della coppia, più il logaritmo del rapporto fra le due forme, con un coefficiente.

La corrispondenza è punto per punto, e il quaderno degli elettrodi la riporta in tabella.

| Acido-base | Redox |
|---|---|
| protone scambiato | elettrone scambiato |
| acido | forma ossidata |
| base coniugata | forma ridotta |
| $\mathrm{p}K_a$ | $E^\circ$ |
| pH | potenziale |
| tampone | coppia redox in entrambe le forme |
| capacità tamponante | capacità redox |
| titolazione acido-base | titolazione redox |
| punto di semiequivalenza, dove $\mathrm{pH} = \mathrm{p}K_a$ | punto di semiequivalenza, dove $E = E^\circ$ |
| indicatore acido-base | indicatore redox |

## Il tampone redox {#tampone}

La corrispondenza più utile è quella del tampone.

Una soluzione che contiene entrambe le forme di una coppia redox mantiene il proprio potenziale quando le si aggiunge un ossidante o un riducente, esattamente come un tampone acido-base mantiene il pH. La ragione è la stessa: l'aggiunta converte una forma nell'altra invece di restare libera.

La capacità redox si definisce nello stesso modo, come la quantità di ossidante necessaria ad alzare il potenziale di una certa quantità, e ha il massimo dove le due forme sono equimolari, cioè al potenziale standard.

L'uso pratico è lo stesso. Quando un processo richiede un potenziale stabile, si aggiunge una coppia redox in entrambe le forme. Il bagno di lisciviazione della miniera di {{colonia}} contiene ferro ferrico e ferroso insieme, in rapporto nove a uno, e il loro compito è tenere il potenziale del bagno attorno a più 0,83 volt, che è il valore a cui i solfuri si ossidano senza che l'oro dei fanghi passi in soluzione.

## La titolazione redox {#titolazione}

La corrispondenza si estende alle titolazioni, e la struttura della curva è la stessa.

Titolando una soluzione di ione ferroso con permanganato, il potenziale percorre una curva con tre regioni. Prima dell'equivalenza, la soluzione contiene entrambe le forme del ferro, quindi è un tampone redox e il potenziale è governato da quella coppia. Al punto di semiequivalenza, le due forme sono equimolari e il potenziale eguaglia il potenziale standard della coppia ferro, cioè più 0,77 volt. Al punto di equivalenza il potenziale salta, perché il ferro ferroso si esaurisce. Dopo, il potenziale è governato dalla coppia del manganese.

L'altezza del salto dipende dalla differenza fra i potenziali standard delle due coppie, come l'altezza del salto in una titolazione acido-base dipende dalla forza dell'acido. Per il ferro con il permanganato, la differenza vale $1{,}51 - 0{,}77 = 0{,}74$ volt, e il salto è netto.

Il potenziale al punto di equivalenza si calcola con una media pesata dei due potenziali standard, con i pesi dati dai numeri di elettroni:

$$E_{\text{eq}} = \frac{n_1 E^\circ_1 + n_2 E^\circ_2}{n_1 + n_2} .$$

Per il ferro con il permanganato in ambiente acido: $(1 \times 0{,}77 + 5 \times 1{,}51)/6 = 1{,}39$ volt. La formula vale quando la reazione non coinvolge ioni idrogeno in modo asimmetrico; altrimenti serve un trattamento più completo.

## Gli indicatori redox {#indicatori}

L'analogia copre anche gli indicatori.

Un indicatore acido-base è un acido debole le cui due forme hanno colori diversi, e vira nell'intervallo $\mathrm{p}K_a \pm 1$.

Un indicatore redox è una coppia redox le cui due forme hanno colori diversi, e vira nell'intervallo $E^\circ \pm 0{,}0592/n$. Per un indicatore a due elettroni l'intervallo è di circa sei centesimi di volt, molto stretto.

La difenilammina solfonata, con potenziale standard più 0,85 volt, è l'indicatore che il laboratorio usa per le titolazioni con dicromato: la soluzione passa dal verde al violetto, e il potenziale dell'indicatore cade dentro il salto della curva.

## Dove l'analogia si rompe {#rompe}

Tre differenze meritano di essere segnate, perché l'analogia presa troppo alla lettera inganna.

La prima riguarda la velocità. Le reazioni acido-base sono quasi sempre rapidissime, perché consistono nel trasferimento di un protone; le reazioni redox possono essere lentissime, perché richiedono la riorganizzazione dei legami attorno agli atomi che cambiano stato. Un tampone redox può richiedere ore per equilibrarsi, e un tampone acido-base microsecondi.

La seconda riguarda il numero di elettroni. Il protone è uno solo, mentre le redox ne scambiano da uno a sei, e il numero compare al denominatore del coefficiente: il potenziale di una coppia a sei elettroni è sei volte meno sensibile alle concentrazioni di quello di una coppia a un elettrone.

La terza riguarda l'elettrodo. Il pH si misura con un elettrodo selettivo, che risponde solo agli ioni idrogeno; il potenziale redox si misura con un elettrodo inerte, che risponde a tutte le coppie presenti. Un potenziale redox misurato in una soluzione complessa è un valore misto, difficile da attribuire, e il modulo sui limiti lo tratta.

## Domande {#esercizi}

::: esercizio La corrispondenza [base]
Quale grandezza redox corrisponde al pKa, e quale al pH?
>>> soluzione
Il potenziale standard corrisponde al pKa, perché è il valore caratteristico della coppia; il potenziale corrisponde al pH, perché è la grandezza che la soluzione assume.
:::

::: esercizio Il tampone redox [medio]
Perché un bagno di lisciviazione contiene ferro ferrico e ferroso insieme?
>>> soluzione
Per tamponare il potenziale: la presenza di entrambe le forme fa sì che l'aggiunta di ossidanti o riducenti converta una forma nell'altra invece di spostare il potenziale, mantenendolo al valore voluto.
:::

::: esercizio Il potenziale all'equivalenza [avanzato]
Calcola il potenziale al punto di equivalenza per la titolazione dello ione ferroso con cerio quadrivalente, con potenziali standard 0,77 e 1,44 volt, entrambi a un elettrone.
>>> soluzione
$E_{\text{eq}} = (1 \times 0{,}77 + 1 \times 1{,}44)/2 = 1{,}105$ volt, cioè la media semplice perché i due numeri di elettroni coincidono.
:::

::: esercizio La differenza decisiva [avanzato]
Qual è la differenza più importante fra un tampone acido-base e uno redox?
>>> soluzione
La velocità di equilibrazione. Le reazioni acido-base trasferiscono un protone e sono rapidissime; le redox richiedono la riorganizzazione dei legami e possono essere lentissime, quindi un tampone redox può impiegare ore a rispondere a una perturbazione.
:::
