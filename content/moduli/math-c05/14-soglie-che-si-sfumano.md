---
id: m14
titolo: Soglie che si sfumano
sottotitolo: Davanti ai seracchi di ghiaccio azzurro che crollano e si riformano, una rassegna dei limiti delle disequazioni: soglie note con incertezza, intervalli che si allargano nei calcoli, medie che rispettano un limite mentre i singoli valori lo violano, fenomeni in cui la soglia dipende dalla storia
tipo: limiti
livello: approfondisci
minuti: 35
luogo: raro:seracchi
concetti: intervalli, intersezione e unione; ordine e verso della disuguaglianza; sistemi di disequazioni; disuguaglianze notevoli; quantità discrete e soluzioni intere
fonti: Matematica di base, dispensa del corso, capitolo «Disequazioni», paragrafi «Dalla condizione alla retta reale» e «Ripasso e collegamenti»
c-pmin: 917*g*11.5/1000
c-pmax: 917*g*12.5/1000
---
## I seracchi di Gisil {#seracchi}

I Seracchi di Gisil sono nove torri e blocchi di ghiaccio, alti fino a 12 metri, staccati dove il ghiacciaio scende su un gradino della roccia e si frattura. Il ghiaccio compatto e senza bolle è azzurro: l'acqua assorbe un poco la luce rossa, e attraverso qualche metro di ghiaccio resta soprattutto la luce blu. Con una temperatura media di {{Tc|0}} gradi il ghiaccio scorre lentamente sotto il proprio peso, come un fluido molto viscoso, e i seracchi crollano e si riformano.

Vanni Brancaleoni deve stabilire per {{colonia}} una distanza di sicurezza dai seracchi, e porta con sé Galeazzo Malaspina. Galeazzo propone di scrivere una disequazione: un serracco crolla quando lo sforzo alla base supera la resistenza del ghiaccio. Vanni approva l'idea e gli mostra, uno dopo l'altro, i motivi per cui la disequazione da sola non basta.

## Primo limite: soglie incerte {#incerte}

Lo sforzo alla base di una colonna di ghiaccio è circa $\rho gh$, con $\rho\approx917$ kg/m³. L'altezza del serracco più alto, misurata con il telemetro, è nota con un'incertezza di mezzo metro: fra 11,5 e 12,5 metri. Lo sforzo sta allora fra circa {{pmin|0}} e {{pmax|0}} chilopascal: un intervallo, invece di un numero. La resistenza del ghiaccio, a sua volta, dipende dalla temperatura, dalle fratture interne e dalla velocità con cui viene caricato, e i glaciologi la conoscono soltanto entro un intervallo largo.

Una disequazione fra due grandezze incerte, $\text{sforzo}<\text{resistenza}$, ha tre esiti possibili invece di due: certamente vera, se il massimo dello sforzo è minore del minimo della resistenza; certamente falsa, nel caso opposto; incerta, se i due intervalli si sovrappongono. Nella zona di sovrapposizione la distinzione fra $<$ e $\le$, così importante nei compiti, perde significato: nessuna misura può stabilire da che parte della soglia si trovi un valore che cade al suo interno.

Galeazzo propone di ridurre la zona incerta misurando meglio l'altezza. Vanni approva, e aggiunge che l'incertezza maggiore sta nella resistenza del ghiaccio, che nessun telemetro misura: per ridurla servirebbero prove di laboratorio su campioni prelevati dal serracco, a temperature diverse. Spesso il modo più efficace per stringere una disequazione incerta è lavorare sulla grandezza meno conosciuta.

## Secondo limite: intervalli che si allargano {#allargano}

Si possono fare calcoli con gli intervalli: la somma di due grandezze comprese fra $a$ e $b$ e fra $c$ e $d$ sta fra $a+c$ e $b+d$. Le regole sono corrette, e per questo i calcolatori le usano per garantire i risultati. Hanno però un difetto. Galeazzo calcola con gli intervalli la differenza fra l'altezza del serracco e se stessa: $[11{,}5;12{,}5]-[11{,}5;12{,}5]$ dà $[-1;1]$, perché le regole non sanno che le due grandezze sono la stessa. Il risultato vero è zero.

Il difetto, chiamato problema della dipendenza, fa allargare gli intervalli a ogni passaggio in cui una grandezza compare più di una volta. Un calcolo lungo può produrre un intervallo così largo da essere inutile, anche se ogni passaggio è corretto. Il rimedio è riscrivere le formule in modo che ogni grandezza incerta compaia una volta sola, quando possibile: un'altra situazione in cui la scelta fra forme equivalenti cambia il risultato.

## Terzo limite: la media rispetta, i singoli no {#media}

Vanni ha registrato la temperatura del ghiaccio alla base del serracco per un anno. La media è $-47$ gradi, sotto la soglia di $-40$ oltre la quale il ghiaccio, secondo i suoi modelli, diventa sensibilmente più plastico. Galeazzo conclude che il ghiaccio è sempre sotto la soglia. Vanni gli mostra il registro: in estate la temperatura sale fino a $-35$ per alcune settimane. La media soddisfa la disequazione, i singoli valori no.

In generale, da una disuguaglianza sulla media non segue nulla sui singoli valori, mentre da una disuguaglianza su tutti i singoli valori segue la stessa disuguaglianza sulla media. Il verso dell'implicazione conta. Le regole di sicurezza si scrivono quindi sui valori estremi, e lasciano da parte quelli medi, quando un singolo superamento basta a causare un danno.

## Quarto limite: la soglia dipende dalla storia {#storia}

Un serracco non crolla appena lo sforzo supera una soglia fissa. Il ghiaccio scorre e si deforma lentamente, le fratture crescono nel tempo, e un blocco che ha retto per mesi può cedere con lo stesso carico di sempre perché una frattura interna ha raggiunto una lunghezza critica. La soglia è una grandezza che cambia con la storia del blocco, più che un numero fisso, come la banda di un termostato dipende dallo stato precedente.

Per questo i glaciologi non affidano la sicurezza a una sola disequazione. Usano margini ampi, osservazioni ripetute e una distanza minima dai seracchi che tiene conto della traiettoria dei blocchi in caduta. Vanni propone una distanza di almeno una volta e mezza l'altezza del serracco più alto, 18 metri, arrotondata a 20 per tenere conto dell'incertezza sull'altezza e dei rimbalzi sul ghiaccio.

## Un quinto limite: troppe condizioni {#troppe}

Con due variabili una regione di vincoli si disegna, e i vertici si trovano a mano. Il regolamento completo della colonia per la sicurezza dei seracchi, però, contiene decine di condizioni su molte grandezze: temperature, distanze, durate delle uscite, numero di persone, velocità del vento. L'insieme delle situazioni ammesse è una regione in uno spazio con tante dimensioni quante sono le grandezze, impossibile da disegnare. Capire se una situazione è ammessa resta facile, perché basta controllare le condizioni una per una; capire se il regolamento è coerente, cioè se esiste almeno una situazione che le rispetta tutte, può richiedere un calcolatore e metodi della programmazione lineare. Vanni ricorda che una volta il regolamento della colonia conteneva due condizioni incompatibili, scoperte soltanto quando un programma provò a cercare una situazione ammessa e non ne trovò nessuna.

## Che cosa resta {#bilancio}

Le disequazioni descrivono bene le soglie quando le grandezze sono note con precisione e la soglia è fissa. Con dati incerti l'esito può essere incerto, e la differenza fra stretto e largo si dissolve. I calcoli con gli intervalli sono sicuri ma possono allargarsi troppo. Una media che rispetta un limite non garantisce i singoli valori. Alcuni fenomeni hanno soglie che dipendono dalla storia. In tutti questi casi la disequazione resta utile come punto di partenza, accompagnata da margini, misure ripetute e giudizio. I cartelli della colonia, davanti ai seracchi, indicano oggi una distanza di 20 metri.

## Domande di controllo {#controllo}

::: esercizio Tre esiti [avanzato]
Lo sforzo alla base di un blocco sta fra 110 e 125 chilopascal, la resistenza stimata fra 120 e 300. La disequazione $\text{sforzo}<\text{resistenza}$ è certamente vera, certamente falsa o incerta?
>>> soluzione
È incerta: il massimo dello sforzo, 125, supera il minimo della resistenza, 120, quindi i due intervalli si sovrappongono fra 120 e 125. Sarebbe certamente vera se lo sforzo massimo fosse sotto 120.
:::

::: esercizio La dipendenza [avanzato]
Con $x$ compreso fra 1 e 3, calcola con le regole degli intervalli $x\cdot(4-x)$, prima moltiplicando gli intervalli di $x$ e di $4-x$, poi usando la forma $4-(x-2)^2$. Quale risultato è più stretto?
>>> soluzione
L'intervallo di $4-x$ è $[1;3]$, e il prodotto di $[1;3]$ per $[1;3]$ dà $[1;9]$. Con la seconda forma, $x-2$ sta in $[-1;1]$, il suo quadrato in $[0;1]$, e $4-(x-2)^2$ in $[3;4]$. Il secondo intervallo è molto più stretto, ed è quello giusto: in quella forma $x$ compare una sola volta.
:::

::: esercizio Media e singoli [avanzato]
Le temperature di tre giorni hanno media $-45$ gradi. Si può concludere che nessuna ha superato $-40$? Si può concludere che almeno una è stata al più $-45$?
>>> soluzione
La prima conclusione è falsa in generale: $-60$, $-45$ e $-30$ hanno media $-45$, e una supera $-40$. La seconda è vera: se tutte fossero sopra $-45$, anche la media lo sarebbe. Da una media si deduce qualcosa sul minimo e sul massimo, e nulla sulla posizione di tutti i valori rispetto a una soglia.
:::
