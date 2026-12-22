---
id: m12
titolo: I bit di controllo del relitto Mois
sottotitolo: Nella memoria di una navetta precipitata, otto righe di stato dei sensori dei motori di frenata, ciascuna con un bit di parità, e una riga di controllo per colonne; la parità come invariante, l'errore singolo scoperto e corretto, l'errore doppio che la parità di riga non vede e la coerenza fisica che lo smaschera
tipo: dati
livello: applica
minuti: 35
luogo: sito:relitto
concetti: algebra booleana; invariante; condizione necessaria e condizione sufficiente; controllo esaustivo su un dominio finito
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafi «Dalla logica a un circuito che somma» e «Un'impossibilità che si legge attraverso un invariante»; il registro e i suoi valori sono di fantasia
---
## La memoria della navetta {#memoria}

Il Naufragium Mois è una navetta precipitata sei anni fa mentre scendeva verso la colonia {{colonia}}, per un guasto ai motori di frenata. L'aria densa del pianeta ne rallentò la caduta, e lo scafo arrivò al suolo spezzato in due ma intero nelle sue parti. Riportarla in orbita costerebbe troppo: per farlo bisognerebbe superare la velocità di fuga del pianeta, circa quattordici chilometri e mezzo al secondo. La memoria di volo, però, è stata recuperata. Nazzareno Pagliarani ne ha estratto un blocco di dati degli ultimi secondi della discesa, e lo porta in classe perché sei anni di aria salata hanno danneggiato alcuni bit.

Ogni riga del blocco descrive lo stato di sette sensori dei motori di frenata in un istante: 1 se il sensore segnala un motore funzionante, 0 se segnala un guasto. All'ottavo posto c'è un bit di parità, scelto in modo che ogni riga contenga un numero pari di 1. Alla fine del blocco c'è una riga di controllo: il suo bit in ogni colonna è scelto in modo che anche ogni colonna contenga un numero pari di 1.

## I dati {#dati}

Le righe lette dalla memoria sono queste:

| riga | sensori 1–7 | parità | numero di 1 |
|---|---|---|---|
| 1 | 1111111 | 1 | 8 |
| 2 | 1111111 | 1 | 8 |
| 3 | 1111110 | 0 | 6 |
| 4 | 1110010 | 1 | 5 |
| 5 | 1101010 | 0 | 4 |
| 6 | 0101001 | 1 | 4 |
| 7 | 0101000 | 0 | 2 |
| 8 | 0100000 | 1 | 2 |
| controllo | 0001110 | 1 | 4 |

## La parità come invariante {#parita}

Cesira Bellincioni ricorda che la parità di una riga è la disgiunzione esclusiva di tutti i suoi bit: $b_1\oplus b_2\oplus\dots\oplus b_8$ vale 0 quando i bit uguali a 1 sono in numero pari, e 1 quando sono in numero dispari. Alla scrittura ogni riga è stata completata in modo che la parità totale fosse 0. Finché nessun bit cambia, la parità resta 0: è un invariante della trasmissione. Un bit che cambia, da 0 a 1 o da 1 a 0, cambia la parità, perché aggiunge o toglie un 1.

Taoni conta gli 1 di ogni riga. Le righe 1, 2, 3, 5, 6, 7 e 8 ne hanno un numero pari; la riga 4 ne ha cinque, un numero dispari. La riga 4 contiene sicuramente un errore. Delle altre si può dire soltanto che, se contengono errori, ne contengono un numero pari: la parità corretta è una condizione necessaria perché una riga sia integra, e da sola non è sufficiente.

## Trovare il bit sbagliato {#correggere}

La parità di riga segnala un bit cambiato nella riga 4 e tace su quale sia. Per trovarlo serve la riga di controllo. Taoni somma, colonna per colonna, i bit delle otto righe e della riga di controllo, e guarda se ogni colonna ha un numero pari di 1. Le colonne 1, 4 e 7 risultano dispari; le altre sono pari.

La colonna 4 incrocia la riga 4 in un solo bit, che nella memoria vale 0. È quello il bit cambiato: invertendolo, la riga 4 diventa $1111010$ con parità 1, sei 1 in tutto, e la colonna 4 torna pari. Un errore singolo, con un controllo per righe e uno per colonne, si trova e si corregge. Nazzareno spiega che la stessa idea, raffinata, sta nei codici che correggono gli errori nelle memorie dei calcolatori e nelle trasmissioni dalle sonde.

## Due colonne senza una riga {#doppio}

Restano le colonne 1 e 7, dispari, senza una riga dispari che le incroci. Cesira chiede che cosa possa averle prodotte. Un solo bit cambiato renderebbe dispari anche la sua riga. Due bit cambiati nella stessa riga, uno nella colonna 1 e uno nella colonna 7, lasciano invece pari la riga e rendono dispari le due colonne. La parità rivela che qualcosa è andato storto e lascia aperta la questione della riga.

Taoni cerca un altro indizio, nei dati stessi. In una discesa di pochi secondi un motore guasto resta guasto, perché nessuno lo ripara, e il suo sensore continua a segnalare 0. Lungo ogni colonna, quindi, una volta comparso uno 0 non dovrebbe ricomparire un 1. Taoni scorre le colonne. Nella colonna 7 compare uno 0 alla riga 3, e la riga 6 ha di nuovo un 1. Nella colonna 1 tutte le righe hanno 1 fino alla 5, la riga 6 ha 0, poi le righe 7 e 8 hanno 0: il passaggio è coerente. Ma la riga 6 è l'unica in cui un sensore guasto torna a funzionare.

Invertendo i bit delle colonne 1 e 7 nella riga 6 si ottiene $1101000$ con parità 1: la riga resta pari, le colonne 1 e 7 tornano pari, e il sensore 7 resta guasto dalla riga 3 in poi. Nella colonna 1 lo 0 compare allora alla riga 7, e il sensore 1 resta guasto fino alla fine. Taoni nota che la correzione si fonda su un'ipotesi fisica, la monotonia dei guasti, e su quella soltanto: la parità da sola non avrebbe permesso di sceglierla.

## La discesa ricostruita {#discesa}

Con le due correzioni il blocco racconta una storia coerente. All'inizio i sette sensori segnalano motori funzionanti. Il sensore 7 segnala un guasto dalla terza riga, il 5 dalla quarta, il 3 dalla quinta, il 6 dalla sesta, l'1 dalla settima e il 4 dall'ottava: nell'ultima riga, $0100000$, funziona soltanto il sensore 2. I motori di frenata si sono spenti uno dopo l'altro, come aveva stabilito l'inchiesta, e l'aria densa ha rallentato la caduta abbastanza da lasciare lo scafo riconoscibile.

## Che cosa resta {#bilancio}

Un bit di parità rende pari il numero di 1 di ogni riga, e la parità, cioè la disgiunzione esclusiva di tutti i bit, è un invariante finché nessun bit cambia. Una riga con parità dispari contiene sicuramente un errore; una riga con parità pari può contenerne un numero pari, perché la parità corretta è necessaria e non sufficiente. Un controllo per righe e uno per colonne localizzano e correggono un errore singolo. Un errore doppio nella stessa riga si rivela soltanto nelle colonne, e per correggerlo serve un'informazione in più sui dati, come la monotonia dei guasti.

## Domande di controllo {#controllo}

::: esercizio Il bit di parità [medio]
Quale bit di parità va aggiunto ai sette bit $1011001$? E a $0000000$?
>>> soluzione
$1011001$ ha quattro 1: parità 0. $0000000$ ne ha zero: parità 0.
:::

::: esercizio Tre bit cambiati [medio]
Se in una riga cambiano tre bit, la parità di riga se ne accorge? E con quattro?
>>> soluzione
Ogni bit cambiato inverte la parità: con tre cambi la parità risulta dispari e l'errore è scoperto; con quattro torna pari e l'errore passa inosservato.
:::

::: esercizio La riga di controllo [medio]
Ricava la riga di controllo per le due righe con parità $1100110$ e $1010101$, compreso il suo bit di parità, e verifica che anch'essa ha un numero pari di 1.
>>> soluzione
Le righe complete sono $11001100$ e $10101010$. Colonna per colonna la parità dà $01100110$, che ha quattro 1.
:::
