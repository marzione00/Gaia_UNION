---
id: m14
titolo: Quando le equazioni ingannano
sottotitolo: Nelle serre abbandonate di Rane due contatori d'acqua quasi uguali producevano consumi negativi; il caso apre una rassegna dei limiti di equazioni e sistemi, dai sistemi mal condizionati alla formula risolutiva che perde cifre, dalle equazioni senza formula ai dati troppi o troppo pochi
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:serre-abbandonate
concetti: sistemi lineari e posizione delle rette; metodo di Cramer; formula risolutiva e discriminante; relazioni fra coefficienti e radici; insieme soluzione
fonti: Matematica di base, dispensa del corso, capitolo «Equazioni e sistemi», paragrafi «Proporzioni e sistemi», «Relazioni tra coefficienti e radici» e «Ripasso e collegamenti»; norma IEEE 754 per l'aritmetica in virgola mobile
c-fl: flux
---
## I contatori delle Domus vitreae Rane {#contatori}

Le Domus vitreae Rane sono state abbandonate trent'anni fa, dopo che un fungo parassita aveva distrutto tre raccolti di fila. La luce era sufficiente, perché il flusso della stella, {{fl|2}} volte quello che la Terra riceve dal Sole, bastava alle colture. L'acqua invece arrivava da {{colonia}}, e ogni litro era contato. Nei vialetti, fra i vetri caduti, le specie coltivate un tempo si sono riprodotte da sole e sono tornate selvatiche.

Romolo Bevilacqua, che da giovane aveva lavorato qui, accompagna Livia Righini fra le rovine e le mostra due contatori d'acqua montati su due tubazioni miste. Ogni tubazione serviva sia il settore dei legumi sia quello dei cereali, in proporzioni quasi uguali. I tecnici di allora volevano ricavare il consumo di ciascun settore dalle due letture, e scrivevano un sistema. Con le proporzioni dell'impianto, indicando con $x$ e $y$ i consumi giornalieri in metri cubi, le letture di un giorno davano
$$\begin{cases}x+y=2\\x+1{,}001\,y=2{,}001,\end{cases}$$
con soluzione $x=1$, $y=1$. Il giorno dopo il secondo contatore segnò 2,002, un millesimo in più, dentro l'incertezza dello strumento. Il sistema diede $x=0$ e $y=2$. Un giorno ancora, con 2,000 sul secondo contatore, risultò $x=2$, $y=0$. In altre giornate comparvero consumi negativi. Romolo ricorda che i tecnici smontarono i contatori convinti che fossero guasti; i contatori funzionavano, e il guasto era nel sistema.

## Primo limite: i sistemi mal condizionati {#condizionamento}

Le due equazioni descrivono due rette quasi parallele: la prima ha pendenza $-1$, la seconda $-1/1{,}001$. Il punto in cui si incontrano è definito con grande incertezza, perché basta spostare di poco una delle due rette per far scorrere l'intersezione lontano. Il determinante lo segnala: $D=1\cdot1{,}001-1\cdot1=0{,}001$, un numero molto piccolo rispetto ai coefficienti, vicini a 1. Nella regola di Cramer il determinante sta al denominatore, e un denominatore piccolo amplifica ogni errore dei numeratori. In questo caso un errore di un millesimo sui dati produce un errore di un'unità sulla soluzione: un fattore mille.

Un sistema così si dice mal condizionato. Il problema è nella domanda, e nessun metodo di risoluzione lo cura: due contatori che misurano quasi la stessa miscela danno quasi la stessa informazione. La soluzione pratica è cambiare le misure, per esempio montando un contatore su un tubo che serve un solo settore. Romolo racconta che nelle Domus vitreae Orasol, costruite dopo, i contatori sono stati montati proprio così.

## Riconoscere un sistema fragile {#riconoscere}

Romolo chiede come si possa riconoscere in anticipo un sistema mal condizionato, prima di montare i contatori. Una prima indicazione viene dal determinante confrontato con i coefficienti: un determinante di un millesimo, con coefficienti vicini a 1, è un segnale d'allarme. Una seconda viene dalla geometria: se le rette hanno pendenze quasi uguali, l'intersezione è incerta. Una terza viene da una prova pratica, che chiunque può fare: si cambia di poco un dato, entro l'incertezza degli strumenti, e si osserva quanto cambia la soluzione. Se una variazione di un millesimo sposta la soluzione di un'unità, il sistema amplifica gli errori di un fattore mille, e i risultati vanno presi con estrema cautela.

## Secondo limite: la formula che perde cifre {#cifre}

Una formula corretta può dare risultati sbagliati quando si calcola con un numero limitato di cifre. Si consideri l'equazione $x^2-10^8x+1=0$, che descrive un fenomeno con due scale molto diverse. Le radici sono vicine a $10^8$ e a $10^{-8}$. Con la formula risolutiva, la radice piccola è
$$x=\frac{10^8-\sqrt{10^{16}-4}}2,$$
una differenza fra due numeri quasi uguali. Un calcolatore in precisione doppia, con circa sedici cifre significative, ottiene $7{,}45\cdot10^{-9}$ invece di $1{,}00\cdot10^{-8}$: un errore del 25%. In precisione singola, con sette cifre, l'equazione analoga $x^2-10^4x+1=0$ dà una radice piccola esattamente nulla.

La cura viene dalle relazioni fra coefficienti e radici. Il prodotto delle radici vale $c/a=1$, quindi la radice piccola è il reciproco di quella grande, che la formula calcola bene perché somma due numeri positivi. Con questo passaggio il calcolatore restituisce $10^{-8}$ con tutte le cifre corrette. Le formule algebricamente equivalenti non sono equivalenti per un calcolatore, e la scelta fra loro fa parte della soluzione.

## Terzo limite: le equazioni senza formula {#formula}

Le equazioni lineari e di secondo grado hanno formule risolutive, quelle di terzo e quarto grado anche, molto più complicate. Per le equazioni polinomiali di grado cinque o superiore una formula generale con radicali non esiste, come dimostrarono Ruffini e Abel. Molte equazioni della fisica, poi, escono del tutto dal mondo dei polinomi. Un'equazione come $\cos x=x$, in cui l'incognita compare sia dentro una funzione sia fuori, resiste a ogni manipolazione algebrica.

In tutti questi casi l'insieme soluzione esiste, e si può calcolare con la precisione voluta usando metodi numerici, come la bisezione o il metodo di Newton. Sapere che una soluzione esiste, quante sono e dove stanno è spesso più importante della formula: un grafico, il teorema degli zeri e un controllo dei segni danno queste informazioni anche quando la formula manca.

## Quarto limite: troppe o troppo poche equazioni {#numero}

Un sistema con più incognite che equazioni indipendenti ha infinite soluzioni, e per sceglierne una serve un criterio esterno: il costo minimo, la soluzione più semplice, un vincolo fisico. Un sistema con più equazioni che incognite, invece, di solito è impossibile, perché le misure reali hanno errori e tre rette con dati misurati non passano quasi mai per lo stesso punto. Se Romolo avesse avuto tre contatori per due settori, le tre equazioni sarebbero state incompatibili, e la domanda giusta sarebbe stata un'altra: quale coppia di consumi rende più piccoli gli scarti complessivi. È il problema dei minimi quadrati, che porta a un nuovo sistema, con tante equazioni quante incognite.

In entrambi i casi il sistema, preso alla lettera, dà una risposta inutile: infinite soluzioni o nessuna. La matematica offre una domanda migliore, e il problema reale suggerisce quale.

## Il limite delle risposte esatte {#esatte}

Romolo osserva che nelle serre nessuno aveva bisogno di consumi con sei cifre. Un sistema ben condizionato, risolto con due cifre corrette, bastava a decidere quanta acqua ordinare. La lezione di Rane è che la precisione di un risultato dipende da tre cose insieme: la precisione dei dati, il condizionamento del problema e il modo in cui si calcola. Un risultato esatto in senso algebrico, ottenuto da dati incerti attraverso un sistema fragile, può essere privo di valore pratico, mentre una stima ottenuta da un problema ben posto può guidare decisioni sicure.

## Che cosa resta {#bilancio}

Equazioni e sistemi funzionano bene quando le domande sono ben poste: dati abbastanza indipendenti, calcoli con abbastanza cifre, formule adatte alle grandezze in gioco. Il determinante piccolo avverte che la soluzione è fragile; le relazioni fra coefficienti e radici salvano le cifre che la formula perderebbe; i metodi numerici risolvono ciò che le formule non raggiungono; i minimi quadrati trasformano dati contraddittori in una risposta ragionevole. Il caso dei contatori di Rane insegna che un risultato assurdo, come un consumo negativo, va preso sul serio: dice qualcosa sulla domanda prima ancora che sugli strumenti.

## Domande di controllo {#controllo}

::: esercizio Un sistema fragile [avanzato]
Risolvi $x+y=2$, $x+1{,}001\,y=2{,}003$ e confronta con la soluzione ottenuta per il termine noto 2,001. Quanto vale il determinante?
>>> soluzione
Sottraendo la prima equazione dalla seconda: $0{,}001\,y=0{,}003$, quindi $y=3$ e $x=-1$. Con 2,001 si aveva $x=y=1$: due millesimi di differenza nei dati spostano la soluzione di due unità. Il determinante vale $0{,}001$.
:::

::: esercizio La radice piccola [avanzato]
L'equazione $x^2-1000x+1=0$ ha una radice vicina a 1000. Usa il prodotto delle radici per trovare l'altra con quattro cifre significative.
>>> soluzione
La radice grande è $(1000+\sqrt{999\,996})/2\approx999{,}999$. Il prodotto delle radici è 1, quindi la radice piccola vale circa $1/999{,}999\approx1{,}000\cdot10^{-3}$. Con la formula diretta si sottrarrebbero due numeri vicini a 1000, perdendo cifre.
:::

::: esercizio Tre contatori [avanzato]
Tre contatori danno le equazioni $x+y=2$, $x-y=0$ e $x+2y=3{,}1$. Il sistema ha soluzione? Che cosa suggeriresti di fare?
>>> soluzione
Le prime due danno $x=y=1$; la terza darebbe $1+2=3$, diverso da 3,1: il sistema è impossibile. Lo scarto è piccolo e compatibile con un errore di misura; conviene cercare la coppia che rende minima la somma dei quadrati degli scarti nelle tre equazioni, invece di scartare una misura a caso.
:::
