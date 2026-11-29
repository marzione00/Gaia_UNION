---
id: m09
titolo: Libbre o newton
sottotitolo: Un lander caduto, una sonda perduta e un aereo senza carburante, tre storie dello stesso errore di unità
tipo: errore
livello: base
minuti: 30
luogo: sito:relitto
concetti: conversione di unità; grandezze fisiche e unità di misura; analisi dimensionale; riferibilità delle misure
fonti: Mars Climate Orbiter Mishap Investigation Board, Phase I report, NASA (10 novembre 1999); Final report of the Board of Inquiry into Air Canada Boeing 767 C-GAUN accident, Gimli, Manitoba, July 23, 1983 (1985); Libro della galassia, capitolo «Misure, unità e incertezza»
c-lbf: 4.448
c-ff: 1/lbf
c-dv: 12
c-dvw: dv/lbf
c-kg: 0.803
c-lb: 1.77
c-fac: 0.4536*lb/kg
---
## Il relitto {#relitto}

A ovest della colonia, in un campo di sassi scuri, giacciono i resti di un lander da carico precipitato poco dopo l'arrivo del primo equipaggio. Le casse di viveri e di attrezzi si sparsero su centinaia di metri; nessuno si fece male, perché il lander era senza pilota. Ivo Marchetti, che allora era un ragazzo, ricorda che per giorni nella colonia si parlò di un guasto ai motori. L'inchiesta, che oggi si legge nel registro del laboratorio, trovò un'altra causa.

## Che cosa accadde {#cosa}

Il lander scendeva con un programma di guida che, a ogni istante, calcolava quanto accendere i motori per frenare. Il programma riceveva da un secondo programma, scritto da un altro fornitore, la tabella della spinta dei motori in funzione dell'apertura delle valvole. La specifica dell'interfaccia fra i due programmi chiedeva la spinta in newton. Il fornitore dei motori, abituato a lavorare con unità anglosassoni, consegnò la tabella in libbre forza, senza indicarlo nel file.

Una libbra forza vale circa {{lbf|3}} newton. Il programma di guida interpretò ogni valore come se fosse in newton, e credette che i motori fossero {{lbf|2}} volte meno potenti di quanto erano. Per frenare, il programma accese i motori più a lungo del necessario. Ma i motori erano in realtà più potenti, e il lander, invece di posarsi dolcemente, fu prima rallentato troppo, poi, a serbatoi quasi vuoti, lasciato cadere dagli ultimi metri. Con la gravità del pianeta, {{g|2}} metri al secondo quadrato, una caduta di poche decine di metri bastava a distruggerlo.

## Perché l'errore era plausibile {#plausibile}

Nessuno dei due fornitori aveva sbagliato un calcolo. Ciascun programma, verificato da solo, funzionava. L'errore stava nel punto d'incontro, nell'interfaccia, dove un numero passava da un gruppo di persone a un altro senza la sua unità. Un numero senza unità sembra completo, e ognuno lo legge con le unità a cui è abituato. Il modulo sul significato della misura lo aveva detto in astratto: il numero da solo è privo di significato fisico. Il relitto lo dice in concreto.

## Due precedenti sulla Terra {#terra}

L'errore del lander ha due precedenti famosi, che il primo equipaggio conosceva e che pure non sono bastati a evitarlo.

Il 23 settembre 1999 la sonda Mars Climate Orbiter della NASA scomparve mentre accendeva il motore per entrare in orbita intorno a Marte. La commissione d'inchiesta stabilì che un programma usato a terra calcolava gli impulsi delle piccole accensioni di correzione in libbre forza per secondo, mentre la specifica chiedeva newton per secondo, cioè un valore {{lbf|2}} volte più grande. I piccoli errori si accumularono per nove mesi di viaggio: la sonda doveva passare a 226 chilometri dalla superficie, e passò a circa 57, dove l'atmosfera la distrusse. La commissione sottolineò che il problema era stato anche di verifica: c'erano stati segnali dell'anomalia, e nessuno li aveva seguiti fino in fondo.

Il 23 luglio 1983 un Boeing 767 di Air Canada, il volo 143 da Montreal a Edmonton, rimase senza carburante a 41 000 piedi di quota. Il Canada stava passando al sistema metrico e quell'aereo, nuovo, misurava il carburante in chilogrammi, mentre il resto della flotta usava le libbre. Per calcolare il carburante da aggiungere, il personale moltiplicò i litri nei serbatoi per il fattore {{lb|2}}, la massa in libbre di un litro di carburante, invece di {{kg|3}}, la massa in chilogrammi, e trattò il risultato come chilogrammi. L'aereo partì con circa la metà del carburante necessario. I piloti riuscirono a planare fino a una vecchia base aerea a Gimli, nel Manitoba, e atterrarono senza vittime.

## La correzione {#correzione}

La commissione della colonia scrisse quattro regole, che oggi sono appese nel laboratorio di Nora Lindqvist e nell'officina degli strumenti.

1. Ogni numero che passa da un gruppo a un altro, in un file, in una tabella o a voce, porta con sé la sua unità. Una tabella senza unità nelle intestazioni viene respinta.
2. Le interfacce fra programmi usano le unità del Sistema internazionale, e la specifica lo dice per ogni grandezza. Le conversioni, se servono, si fanno in un solo punto e si verificano con un esempio numerico noto.
3. Ogni risultato importante si controlla con una stima indipendente dell'ordine di grandezza. Il programma del lander credeva che i motori sollevassero una massa {{lbf|2}} volte più piccola di quella che il fornitore dichiarava a parole: un ingegnere che avesse confrontato i due numeri avrebbe visto la differenza.
4. Un'anomalia piccola ma inspiegata non si ignora. Si segue fino alla sua causa, anche quando il calendario è stretto.

La seconda regola ha anche una versione per chi scrive programmi: molti linguaggi permettono di associare un'unità a ogni grandezza, e un compilatore che conosce le dimensioni rifiuta di sommare newton e libbre forza, come il controllo dimensionale del primo capitolo rifiutava di sommare metri e secondi.

## Domande di controllo {#controllo}

::: esercizio Il fattore del carburante [base]
Il personale di Air Canada moltiplicò i litri per 1,77 invece che per 0,803 e trattò il risultato come chilogrammi. Di quale fattore sovrastimò il carburante a bordo?
>>> soluzione
Il risultato era in libbre, letto come chilogrammi. Il rapporto fra il valore calcolato e quello vero è $1{,}77/0{,}803 \approx 2{,}2$: il carburante a bordo fu sovrastimato di circa 2,2 volte, cioè del rapporto fra libbre e chilogrammi.
:::

::: esercizio La spinta del lander [base]
Un motore del lander ha una spinta di 2000 libbre forza. Quanto vale in newton? Quale valore avrebbe usato il programma di guida, leggendo il numero come newton?
>>> soluzione
$2000 \times {{lbf|3}} \approx 8900$ N. Il programma avrebbe usato 2000 N, circa {{lbf|2}} volte meno della spinta vera.
:::

::: esercizio La regola che mancava [medio]
Nel caso del lander, quale delle quattro regole avrebbe probabilmente evitato l'incidente con il minor costo? Motiva la risposta.
>>> soluzione
La prima: un'intestazione di tabella con l'unità «lbf» avrebbe reso l'errore visibile a chiunque leggesse il file, prima di qualunque calcolo. Le altre regole avrebbero potuto scoprirlo più tardi, con più lavoro.
:::
