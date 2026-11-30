---
id: m10
titolo: Il ponte del termometro
sottotitolo: Strumento studiato alla stazione meteorologica, dove la temperatura dell'aria si misura con un filo di platino e un ponte di Wheatstone, sul principio del ponte di resistenze, sul termometro che sfrutta la resistività che cambia con la temperatura, sul riscaldamento dovuto alla corrente di misura e sui fili di collegamento che falsano la lettura
tipo: strumento
livello: applica
minuti: 35
luogo: sito:stazione
concetti: resistività e sua dipendenza dalla temperatura; leggi di Kirchhoff; partitore di tensione; resistori in serie e in parallelo; potenza ed effetto Joule; legge di Ohm e resistenza
fonti: Libro della galassia, capitolo «Circuiti e legge di Ohm», paragrafi «Resistenza e resistività», «Resistori in serie e in parallelo» e «Le leggi di Kirchhoff»; per i termometri a resistenza di platino, la norma internazionale IEC 60751
c-rt: 100*(1+0.00385*Tc)
---
## Il palo della stazione {#palo}

La stazione meteorologica Orael è un piccolo modulo sigillato su un rilievo della pianura, con un palo d'acciaio alto dieci metri carico di sensori. A due metri dal suolo, dentro uno schermo di lamelle bianche che lo protegge dalla luce diretta della stella, c'è il termometro dell'aria: un filo di platino sottilissimo avvolto su un supporto di ceramica, lungo pochi millimetri. Ingvild Haugen deve sostituirlo dopo una tempesta di sabbia, e Pietro Sartori la aiuta a tarare quello nuovo.

## Un termometro fatto di resistenza {#platino}

La resistività dei metalli cresce con la temperatura, e il platino lo fa in modo particolarmente regolare e riproducibile, senza ossidarsi né alterarsi negli anni. Il sensore della stazione è costruito in modo da avere una resistenza di 100 Ω esatti a zero gradi, e per questo si chiama Pt100. Nell'intervallo di temperature del pianeta la sua resistenza segue con buona approssimazione

$$R(T) \approx R_0\,(1 + \alpha T), \qquad R_0 = 100\ \Omega,\quad \alpha = 0{,}00385\ ^\circ\text{C}^{-1},$$

con $T$ in gradi Celsius. Alla temperatura media del pianeta, {{Tc|0}} gradi, il sensore vale circa {{rt|1}} Ω. Ogni grado cambia la resistenza di 0,385 Ω, e per misurare la temperatura al decimo di grado bisogna misurare la resistenza a meno di quattro centesimi di ohm. Per temperature lontane da zero la norma che definisce questi sensori aggiunge alla formula lineare un piccolo termine quadratico: a $-80$ gradi, una temperatura che le notti dell'altopiano raggiungono, la formula lineare sbaglia di quasi un ohm, più di due gradi.

## Il ponte di Wheatstone {#ponte}

Misurare con quella precisione una resistenza con un amperometro e un voltmetro sarebbe difficile: entrambi gli strumenti hanno errori percentuali, e la misura dipenderebbe dalla stabilità della sorgente. Il ponte di resistenze risolve il problema con un confronto. Lo descrisse Samuel Hunter Christie nel 1833, e Charles Wheatstone lo rese famoso dieci anni dopo.

Il ponte è fatto di quattro resistori disposti su due rami in parallelo, alimentati dalla stessa tensione. Il primo ramo ha i resistori $R_1$ e $R_2$ in serie, il secondo $R_3$ e il sensore $R_x$. Ciascun ramo è un partitore di tensione, e un voltmetro sensibile collega i due punti di mezzo. Quando i due partitori dividono la tensione nella stessa proporzione, i punti di mezzo hanno lo stesso potenziale e il voltmetro segna zero: il ponte è in equilibrio. La condizione è

$$\frac{R_1}{R_2} = \frac{R_3}{R_x}, \qquad R_x = R_3\,\frac{R_2}{R_1}.$$

Il pregio del metodo sta nel fatto che la tensione di alimentazione si semplifica: se cambia, cambiano allo stesso modo i potenziali dei due punti di mezzo, e l'equilibrio resta. Il voltmetro, poi, deve soltanto riconoscere lo zero, un compito molto più facile che misurare un valore con precisione. La misura si riduce al confronto con tre resistori campione, costruiti con leghe la cui resistenza cambia pochissimo con la temperatura e tenuti al caldo dentro il modulo.

## Il ponte fuori equilibrio {#squilibrio}

Il ponte della stazione lavora in un modo più comodo. I tre resistori fissi valgono 100 Ω, e il ponte è in equilibrio a zero gradi. Quando la temperatura cambia, il sensore si allontana da 100 Ω e il voltmetro misura una piccola tensione di squilibrio. Applicando a ciascun ramo la regola del partitore, per piccole variazioni la tensione vale

$$V_{\text{out}} \approx \frac{V_s}{4}\,\frac{\Delta R}{R_0},$$

dove $V_s$ è la tensione d'alimentazione. Con 5 V e un grado di differenza, $\Delta R = 0{,}385$ Ω e $V_{\text{out}} \approx 4{,}8$ mV. Il sistema di acquisizione della stazione legge quella tensione e la trasforma in temperatura, con una correzione per la non linearità che nasce quando $\Delta R$ non è più piccola rispetto a $R_0$.

## Il riscaldamento del sensore {#autoriscaldamento}

Per misurare la resistenza bisogna farci passare una corrente, e la corrente scalda il sensore per effetto Joule. Con 1 mA nel sensore la potenza dissipata è $RI^2 \approx 10^{-4}$ W, un decimo di milliwatt. Sulla Terra l'aria in movimento porta via quel calore con facilità, e il sensore si scalda di qualche centesimo di grado. Nell'aria del pianeta, una trentina di volte meno densa, la convezione è molto più debole, e lo stesso decimo di milliwatt alza la temperatura del filo di un tratto non trascurabile. Ingvild ha quindi regolato il circuito perché la corrente passi nel sensore soltanto per pochi millisecondi a ogni misura, una volta al secondo, riducendo di molto la potenza media.

## I fili di collegamento {#fili}

L'ultimo nemico della misura sono i fili che collegano il sensore, in cima al palo, al ponte dentro il modulo. Due fili di rame sottili lunghi dieci metri hanno insieme una resistenza di circa un ohm, che si somma a quella del sensore e corrisponde a un errore di oltre due gradi e mezzo. Per di più, quella resistenza cambia con la temperatura dell'aria lungo il palo.

La soluzione è il collegamento a quattro fili. Due fili portano la corrente di misura al sensore, altri due, collegati direttamente ai capi del sensore, portano la tensione a un voltmetro con una resistenza d'ingresso altissima. Nei fili del voltmetro scorre una corrente trascurabile, e la caduta di tensione lungo di essi è quasi nulla: il voltmetro misura la tensione ai capi del solo sensore, e la resistenza dei fili di corrente esce dal conto. Lo stesso principio, introdotto da William Thomson per le resistenze piccolissime, si usa in tutti i laboratori di misura.

## La taratura {#taratura}

Prima di montare il sensore nuovo sul palo, Ingvild lo controlla nel laboratorio della stazione. Riempie un recipiente isolato di ghiaccio tritato e acqua, ottenuti fondendo la brina raccolta sulle cupole delle serre di {{colonia}}, e ci immerge il sensore: il ghiaccio fondente a pressione ordinaria sta a zero gradi con grande precisione, ed è il punto di riferimento della scala. Il ponte legge 100,03 Ω invece di 100,00. La differenza, tre centesimi di ohm, corrisponde a meno di un decimo di grado, e Ingvild la annota come correzione da sottrarre a tutte le letture.

Per controllare anche la pendenza della curva serve un secondo punto, lontano dal primo. Ingvild usa un piccolo bagno termostatato a $-40$ gradi, controllato da un termometro di riferimento tarato sulla Terra, e verifica che il sensore segua la formula della norma entro la tolleranza dichiarata. Soltanto allora il sensore sale sul palo, e il registro della stazione riporta, accanto al suo numero di serie, la data della taratura e le due correzioni.

::: esercizio La correzione [base]
Il ponte legge 87,40 Ω. Con la correzione di $-0{,}03$ Ω e la formula lineare, quale temperatura indica il sensore?
>>> soluzione
La resistenza corretta è 87,37 Ω, e $T = (87{,}37/100 - 1)/0{,}00385 \approx -32{,}8$ °C.
:::

## Riassunto {#riassunto}

Il termometro a resistenza di platino sfrutta la crescita regolare della resistività del platino con la temperatura: il Pt100 vale 100 Ω a zero gradi e cambia di 0,385 Ω per grado. Il ponte di Wheatstone confronta la resistenza ignota con tre resistori campione: all'equilibrio i due partitori dividono la tensione nella stessa proporzione, e la misura non dipende dalla tensione d'alimentazione. Fuori equilibrio la tensione di squilibrio è proporzionale alla variazione di resistenza. La corrente di misura scalda il sensore, tanto più nell'aria sottile del pianeta, e i fili di collegamento si eliminano dalla misura con il collegamento a quattro fili.

## Domande di controllo {#controllo}

::: esercizio La resistenza a dieci gradi [base]
Quale resistenza ha un Pt100 a 10 °C e a −40 °C, con la formula lineare?
>>> soluzione
$100(1 + 0{,}0385) = 103{,}85$ Ω e $100(1 - 0{,}154) = 84{,}6$ Ω.
:::

::: esercizio Il ponte in equilibrio [base]
In un ponte con $R_1 = 200$ Ω, $R_2 = 100$ Ω e $R_3 = 180$ Ω il voltmetro segna zero. Quanto vale $R_x$?
>>> soluzione
$R_x = R_3 R_2/R_1 = 180 \cdot 100/200 = 90$ Ω.
:::

::: esercizio L'errore dei fili [medio]
Con un collegamento a due fili, i fili aggiungono 1,2 Ω alla resistenza misurata. Quale errore di temperatura producono?
>>> soluzione
$1{,}2/0{,}385 \approx 3{,}1$ gradi in più.
:::
