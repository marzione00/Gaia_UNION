---
id: m10
titolo: Il contatore di fotoni dell'osservatorio Semar
sottotitolo: Uno strumento che conta i singoli fotoni di una stella debole, letto con la probabilità; i conteggi come somme di molte prove indipendenti, la deviazione standard uguale alla radice della media, il guadagno di sommare molte pose, il fondo del cielo che aggiunge rumore e la decisione su un aumento improvviso di luce
tipo: strumento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: varianza e indipendenza; legge dei grandi numeri; teorema centrale del limite; disuguaglianza di Chebyshev
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», paragrafi «Valore atteso e varianza come medie del modello», «Una disuguaglianza che controlla le frequenze» e «La curva normale emerge dopo un cambio di scala»; lo strumento, la stella e i conteggi sono di fantasia
---
## Una cupola crollata {#osservatorio}

L'osservatorio Semar fu costruito dalla prima spedizione e lasciato quando la colonia {{colonia}} ebbe un osservatorio proprio. Da qui furono misurati l'anno del pianeta, 1296 giorni terrestri, e la distanza dalla stella, 2,64 unità astronomiche; Zelinda Rocchetti verifica con la terza legge di Keplero che le due misure indicano una stella di circa una volta e mezza la massa del Sole, coerente con il suo colore bianco giallastro. La cupola è crollata e il telescopio principale è stato portato alla colonia, ma su un pilastro è rimasto un piccolo telescopio con un contatore di fotoni, che Feliciano Zambelli ha rimesso in funzione per le esercitazioni. Speranza Cavalcanti porta qui la classe durante la notte, che con un giorno di {{dayH|1}} ore lascia molte ore di osservazione.

## Come funziona lo strumento {#strumento}

Il contatore non forma un'immagine. Dietro il telescopio un sensore registra ogni fotone che lo colpisce con un piccolo impulso elettrico, e un circuito conta gli impulsi in intervalli di tempo stabiliti. Feliciano punta lo strumento su una stella debole, e il visore mostra numeri che cambiano a ogni secondo: 9, 12, 7, 10, 14, 8. Zelinda chiede perché la stella, che brilla in modo costante, dia conteggi così irregolari.

Speranza spiega che i fotoni arrivano in modo indipendente l'uno dall'altro. Si divida un secondo in mille intervalli brevissimi: in ciascuno il sensore riceve un fotone con una piccola probabilità $p$, e quasi mai due. Il conteggio di un secondo è allora la somma di mille prove indipendenti, con media $1000p$ e varianza $1000p(1-p)$. Con $p$ piccola la varianza è praticamente uguale alla media. Se il conteggio medio è 10, la deviazione standard è circa $\sqrt{10}\approx3{,}2$, e oscillazioni fra 7 e 13 sono normali. È una proprietà della luce, e nessuno strumento perfetto la potrebbe eliminare.

## Il rumore della radice {#radice}

Una lunga serie di misure indica che, nella direzione della stella, il contatore registra in media 10 fotoni al secondo; puntato su un tratto di cielo vicino, privo di stelle visibili, ne registra 6. La differenza, 4 fotoni al secondo, è il contributo della stella; i 6 fotoni di fondo vengono dalla luce diffusa del cielo e dagli impulsi spontanei del sensore.

In una posa di $t$ secondi il conteggio sulla stella ha media $10t$ e deviazione standard $\sqrt{10t}$. Il segnale della stella cresce come $t$, il rumore come $\sqrt t$, e il loro rapporto cresce come $\sqrt t$. Con un secondo il segnale, 4 fotoni, è appena più grande del rumore, circa 3,2. Per un rapporto di 10 serve circa un minuto di posa, per un rapporto di 100 quasi due ore. Zelinda riconosce la legge dei grandi numeri: la frequenza dei fotoni per secondo si stabilizza, mentre il numero totale di fotoni oscilla sempre di più in valore assoluto.

## Sommare molte pose {#somma}

Feliciano preferisce pose brevi, perché un passaggio di nubi di polvere o una vibrazione rovinano soltanto pochi secondi. Somma poi cento pose di un secondo. Le pose sono indipendenti, quindi le medie si sommano, 1000 fotoni, e si sommano anche le varianze, $100\cdot10=1000$, con una deviazione standard di circa 32. Il risultato è identico a quello di una sola posa di cento secondi. Speranza fa notare che la somma delle deviazioni standard, 320, sarebbe sbagliata: le oscillazioni delle singole pose si compensano in parte, e l'indipendenza è proprio ciò che permette di sommare le varianze.

Per pose che non fossero indipendenti, per esempio se il sensore si scaldasse e contasse di più per diversi secondi di fila, la varianza della somma conterrebbe termini di covarianza positivi, e cento pose darebbero meno precisione di quanto il calcolo semplice prometta.

## Il fondo del cielo {#fondo}

Il contributo della stella si ottiene sottraendo il fondo, e anche il fondo va misurato. Se Feliciano dedica cento secondi alla stella e altri cento al cielo vicino, la differenza ha media $1000-600=400$ fotoni e varianza $1000+600=1600$, perché le varianze di misure indipendenti si sommano anche quando le misure si sottraggono. La deviazione standard è 40, e il rapporto fra segnale e rumore è 10. Zelinda osserva che misurare il fondo per lo stesso tempo della stella costa precisione: con un fondo noto esattamente, gli stessi cento secondi darebbero un rapporto di circa 12,6. Speranza suggerisce un compromesso usato dagli astronomi: misurare il fondo a lungo, una volta per tutta la notte, e riusarlo per molte pose brevi.

## Un aumento improvviso {#lampo}

A metà della notte una posa di dieci secondi registra 135 fotoni, contro i 100 attesi. Si tratta di un aumento della luce della stella o di un'oscillazione casuale? La deviazione standard attesa è 10, e l'eccesso vale 3,5 deviazioni standard. La disuguaglianza di Chebyshev garantisce che uno scarto di almeno 3,5 deviazioni standard, in una delle due direzioni, ha probabilità al massimo $1/3{,}5^2\approx0{,}08$. Con cento fotoni attesi la curva normale descrive bene il conteggio, e la probabilità di un eccesso così grande scende a circa due su diecimila.

Feliciano ricorda però che in una notte si registrano migliaia di pose. Su cinquemila pose, ci si attende circa un eccesso di quella grandezza per puro caso. Speranza propone una regola: considerare un aumento reale soltanto se si ripete nelle pose successive. Le tre pose seguenti danno 98, 104 e 101 fotoni, e la classe archivia l'evento come una fluttuazione.

## Che cosa resta {#bilancio}

Il contatore di fotoni rende visibili quasi tutti i concetti della prima parte del percorso. Ogni conteggio è una somma di molte prove indipendenti, con varianza vicina alla media; sommando pose indipendenti si sommano medie e varianze; il rapporto fra segnale e rumore cresce come la radice del tempo; la disuguaglianza di Chebyshev e la curva normale stimano quanto sia sorprendente un conteggio, e il numero di pose decide quante sorprese bisogna aspettarsi.

## Domande di controllo {#controllo}

::: esercizio La deviazione standard di un conteggio [base]
In una posa si attendono 400 fotoni. Qual è la deviazione standard del conteggio? Quale frazione della media rappresenta?
>>> soluzione
$\sqrt{400}=20$, cioè il 5 per cento della media.
:::

::: esercizio Quanto tempo per un rapporto di 20 [base]
Con 10 fotoni al secondo dalla direzione della stella, 4 dei quali dalla stella, e un fondo noto esattamente, quanto deve durare la posa per un rapporto fra segnale e rumore di 20?
>>> soluzione
Serve $4t/\sqrt{10t}=20$, cioè $\sqrt t=5\sqrt{10}$ e $t=250$ secondi.
:::

::: esercizio Il fondo misurato più a lungo [medio]
Feliciano misura la stella per 100 secondi e il fondo per 900 secondi, poi riporta il fondo a 100 secondi dividendo per 9. Quale rapporto fra segnale e rumore ottiene?
>>> soluzione
Il fondo misurato ha varianza 5400; diviso per 9, la varianza diventa $5400/81\approx66{,}7$. La differenza ha varianza $1000+66{,}7\approx1067$, deviazione standard circa 32,7, e rapporto $400/32{,}7\approx12{,}2$.
:::
