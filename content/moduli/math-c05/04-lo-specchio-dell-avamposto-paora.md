---
id: m04
titolo: Lo specchio dell'Excubitorium Paora
sottotitolo: Un glaciologo che misura quanta luce la neve rimanda indietro usa uno specchio per spiegare perché moltiplicare per un numero negativo inverte il verso di una disuguaglianza, e dove l'immagine dello specchio smette di aiutare
tipo: analogia
livello: base
minuti: 25
luogo: sito:avamposto
concetti: ordine e verso della disuguaglianza; trasformazioni che conservano o invertono il verso; disequazioni lineari; intervalli, intersezione e unione
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Ordine, trasformazioni e dominio» e «Dalla condizione alla retta reale»
c-alb: albedo
---
## La luce che torna indietro {#albedo}

L'Excubitorium Paora, a un chilometro e mezzo da {{colonia}}, ospita sei ricercatori che studiano l'albedo della neve e il bilancio dell'energia, e la specie endemica Hexapolulia nivalis. L'albedo è la frazione della luce ricevuta che una superficie rimanda indietro: per il pianeta nel suo insieme vale circa {{alb|2}}, per la neve fresca molto di più, per la roccia scura molto meno. Vanni Brancaleoni, il glaciologo dell'avamposto, passa le giornate fra radiometri puntati verso il cielo e verso il suolo, e confronta la luce che arriva con quella che riparte.

Sveva Chiaramonti porta la classe all'avamposto. Galeazzo Malaspina racconta a Vanni che in classe si è perso su una regola: perché, dividendo per un numero negativo, il verso di una disuguaglianza si inverte? Vanni prende uno specchio da laboratorio e lo appoggia in piedi sul tavolo, perpendicolare a un righello graduato.

## Lo specchio sulla retta {#specchio}

Il righello rappresenta la retta dei numeri, con lo zero esattamente dove lo specchio tocca il tavolo. Vanni posa un dado sul 2 e un altro sul 5, a destra dello specchio. Il dado sul 2 è più vicino allo specchio, quello sul 5 più lontano: $2<5$. Nello specchio le immagini dei due dadi compaiono dall'altra parte, a $-2$ e a $-5$. Ma l'immagine del dado più lontano, quella a $-5$, ora sta più a sinistra: $-5<-2$, cioè $-2>-5$.

Lo specchio ha lasciato invariate le distanze dallo zero e ha cambiato il lato, e cambiando lato ha invertito l'ordine, perché sulla metà sinistra della retta un numero è tanto più piccolo quanto più è lontano dallo zero. Moltiplicare per $-1$ fa esattamente questo: manda ogni numero nel suo opposto, riflettendo la retta rispetto allo zero. Per questo da $a<b$ segue $-a>-b$.

Moltiplicare per un numero negativo qualsiasi, come $-3$, equivale a moltiplicare per 3 e poi per $-1$. La moltiplicazione per 3 allunga la retta senza cambiare l'ordine, come una lente che ingrandisce; la moltiplicazione per $-1$ la riflette. Il risultato complessivo inverte l'ordine. Galeazzo prova con $-3x\ge9$: dividere per $-3$ è moltiplicare per $-\tfrac13$, cioè rimpicciolire e poi riflettere, e il verso si inverte: $x\le-3$.

## Le mosse che non riflettono {#mosse}

Vanni sposta i due dadi entrambi di tre tacche verso destra: ora sono su 5 e su 8, e il primo è ancora a sinistra del secondo. Aggiungere lo stesso numero è uno spostamento rigido della retta, che conserva l'ordine. Poi raddoppia le loro distanze dallo zero, portandoli su 10 e su 16: l'ordine resta. Moltiplicare per un numero positivo è un ingrandimento, che conserva anch'esso l'ordine. Fra le operazioni elementari soltanto la moltiplicazione per un negativo, e quindi la divisione per un negativo, coinvolge lo specchio.

L'immagine spiega anche un caso che a Galeazzo sembrava strano. Moltiplicare per zero schiaccia tutta la retta nello zero, come se lo specchio diventasse un punto: due numeri diversi diventano uguali, e l'ordine si perde. Da $2<5$ si ottiene $0<0$, che è falso. Per questo la moltiplicazione per zero è vietata nelle disequazioni come nelle equazioni, e ancora di più lo è la divisione.

## Gli intervalli allo specchio {#intervalli}

Vanni appoggia sul righello una striscia di carta colorata che copre i numeri fra 1 e 3, con un bordo pieno sull'1 e un bordo tratteggiato sul 3: l'intervallo $[1;3)$. Nello specchio la striscia compare fra $-3$ e $-1$, con il bordo pieno sul $-1$ e quello tratteggiato sul $-3$: l'intervallo $(-3;-1]$. Ogni estremo conserva il proprio tipo, incluso o escluso, ma i due estremi si scambiano di posto. Galeazzo ricorda la catena di disuguaglianze vista in classe: $1\le x<3$ moltiplicata per $-1$ diventa $-3<-x\le-1$, esattamente l'immagine nello specchio.

Sveva conclude la visita con una domanda: che cosa succede se si mettono due specchi uno dopo l'altro? Galeazzo risponde che la seconda riflessione rimette a posto l'ordine, come moltiplicare due volte per $-1$ equivale a moltiplicare per 1. Due inversioni si annullano, e il verso torna quello di partenza.

## Dove lo specchio non arriva {#limiti}

Sveva chiede alla classe di cercare i limiti dell'analogia. Il primo è che lo specchio riflette rispetto allo zero soltanto se lo si mette sullo zero. Moltiplicare per $-1$ riflette sempre rispetto allo zero, mentre uno specchio spostato su un altro punto rappresenterebbe un'altra trasformazione, $x\mapsto2c-x$, che inverte anch'essa l'ordine ma sposta i numeri in modo diverso.

Il secondo limite riguarda le operazioni non lineari. Elevare al quadrato sfugge a tutte e tre le famiglie, spostamento, ingrandimento e riflessione, perché piega la retta nello zero, portando la metà negativa sopra quella positiva, e mescola l'ordine. Fra i numeri positivi lo conserva, fra i negativi lo inverte, e confrontando un negativo con un positivo può fare entrambe le cose. Per questo con le disequazioni irrazionali bisogna controllare i segni prima di elevare al quadrato: lo specchio non basta a prevedere che cosa succede.

Il terzo limite è che lo specchio mostra soltanto numeri noti. In una disequazione con un parametro, come $ax>2$, il segno di $a$ è sconosciuto, e resta da stabilire se lo specchio ci sia. L'immagine allora suggerisce il metodo: separare il caso con lo specchio, $a<0$, da quello senza, $a>0$, e da quello in cui la retta viene schiacciata, $a=0$.

## Un esercizio con lo specchio {#esercizio}

Prima di uscire, Vanni propone un esercizio da fare con lo specchio. Sul righello mette una striscia di carta che copre i numeri maggiori di 2, con il bordo pieno sul 2: la semiretta $[2;+\infty)$. Nello specchio compare una striscia che copre i numeri minori di $-2$, con il bordo pieno sul $-2$: la semiretta $(-\infty;-2]$. Galeazzo la scrive come disequazione: da $x\ge2$, moltiplicando per $-1$, si ottiene $-x\le-2$. La semiretta verso destra è diventata una semiretta verso sinistra, e l'estremo incluso è rimasto incluso. Lo specchio, che manda la destra nella sinistra, manda anche l'infinito positivo nell'infinito negativo.

## Che cosa resta {#bilancio}

Le operazioni che si applicano ai due membri di una disequazione sono trasformazioni della retta. Gli spostamenti e gli ingrandimenti conservano l'ordine; la riflessione rispetto allo zero, cioè la moltiplicazione per $-1$, lo inverte, e con essa la moltiplicazione e la divisione per qualunque numero negativo. Schiacciare la retta nello zero distrugge l'ordine. Lo specchio di Vanni rende visibile la regola dell'inversione e lo scambio degli estremi di un intervallo, e smette di aiutare quando le operazioni piegano la retta o quando il segno di un fattore è ignoto. Prima di ripartire, Galeazzo chiede a Vanni quanta luce rimandi lo specchio: quasi tutta, risponde Vanni, molto più della neve più bianca.

## Domande di controllo {#controllo}

::: esercizio Il dado nello specchio [base]
Due dadi stanno sul $-1$ e sul 4. Dove compaiono le loro immagini nello specchio posto sullo zero, e quale disuguaglianza fra le immagini corrisponde a $-1<4$?
>>> soluzione
Le immagini compaiono su 1 e su $-4$. Poiché $-4<1$, la disuguaglianza fra le immagini è $1>-4$, cioè $-(-1)>-4$: il verso si è invertito, come prevede la moltiplicazione per $-1$.
:::

::: esercizio Riflettere un intervallo [base]
Quale intervallo è l'immagine nello specchio di $(-2;5]$? Scrivi la catena di disuguaglianze corrispondente.
>>> soluzione
L'immagine è $[-5;2)$. Da $-2<x\le5$, moltiplicando per $-1$, si ottiene $2>-x\ge-5$, cioè $-5\le-x<2$. Gli estremi si scambiano di posto e conservano ciascuno il proprio tipo.
:::

::: esercizio Lo specchio e il quadrato [base]
Perché da $-3<2$ non si può concludere né $9<4$ né, in generale, che elevare al quadrato inverte l'ordine?
>>> soluzione
Il quadrato porta $-3$ in 9 e 2 in 4, e $9>4$: qui l'ordine si è invertito. Fra due numeri positivi, però, il quadrato lo conserva, come in $2<3$ e $4<9$. Il quadrato piega la retta invece di rifletterla, e il suo effetto dipende dai segni dei numeri confrontati.
:::
