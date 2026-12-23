---
id: m07
titolo: Il lotto con le catene corte
sottotitolo: Un errore di stechiometria in una policondensazione
tipo: errore
livello: applica
minuti: 40
luogo: sito:serre
concetti: polimerizzazione per condensazione; equazione di Carothers; grado di polimerizzazione; massa molare media numerale; monomero
fonti: W. H. Carothers, Polymers and Polyfunctionality, Transactions of the Faraday Society 32 (1936) 39-49; G. Odian, Principles of Polymerization, 4ª edizione, Wiley, 2004, capitolo 2; P. J. Flory, Principles of Polymer Chemistry, Cornell University Press, 1953, capitolo 3; Libro della galassia, capitolo «Polimeri e materiali», sezione «Errori frequenti»
---

## L'episodio {#episodio}

Il registro delle catene riporta l'episodio alla pagina trentatré, con la firma di Aurora Benedetti e la data del settimo anno.

Le serre avevano ordinato cinquecento chilogrammi di poliestere per le reti di sostegno delle colture rampicanti. Il materiale fu prodotto sulla linea di policondensazione, e all'arrivo le reti si strappavano sotto il peso delle piante.

La prova di trazione diede un carico di rottura di 14 megapascal, contro i 55 della specifica.

## La diagnosi {#diagnosi}

La caratterizzazione richiese mezza giornata.

La massa molare media numerale valeva 4 800, contro i 22 000 attesi. Il grado di polimerizzazione corrispondente era di 25 unità invece di 115.

La composizione era corretta, la cristallinità normale per quel grado, e nessuna impurezza rilevabile.

Il problema era quindi la lunghezza delle catene, e per una policondensazione la lunghezza dipende da due cose: la conversione e la stechiometria.

## Il conto {#conto}

La conversione misurata, dal titolo dei gruppi terminali, valeva 0,994, cioè il 99,4 per cento. L'equazione di Carothers con quella conversione darebbe

$$\bar{X}_n = \frac{1}{1-0{,}994} = 167 ,$$

cioè un grado di polimerizzazione di 167 invece dei 25 osservati.

La conversione era quindi buona, e il problema stava nella stechiometria.

La versione dell'equazione di Carothers che tiene conto di uno squilibrio fra i monomeri è questa:

$$\bar{X}_n = \frac{1+r}{1+r-2rp} ,$$

dove $r$ è il rapporto fra le moli dei gruppi funzionali, sempre scritto in modo che sia minore o uguale a uno, e $p$ la conversione del monomero in difetto.

A conversione completa, cioè $p = 1$, la formula si riduce a

$$\bar{X}_n = \frac{1+r}{1-r} ,$$

che dà il grado massimo raggiungibile con quello squilibrio.

Invertendo per $\bar{X}_n = 25$ si ottiene $r = 24/26 = 0{,}923$, cioè uno squilibrio del 7,7 per cento fra i due monomeri.

## Dove stava l'errore {#dove}

Il controllo delle pesate rivelò la causa.

Il diacido usato era stato prelevato da un fusto conservato nel magazzino non climatizzato. L'acido assorbe umidità, e il fusto, aperto da tre mesi, ne conteneva il 7,2 per cento in massa.

La pesata era stata fatta sul prodotto umido, quindi la quantità effettiva di diacido era inferiore del 7,2 per cento a quella voluta, e lo squilibrio risultante coincide quasi con quello calcolato dal grado di polimerizzazione: il mezzo punto che manca viene dalla conversione, che era rimasta poco sotto il completo.

L'acqua in più, oltre a falsare la pesata, sposta indietro l'equilibrio della condensazione, e la linea aveva dovuto distillarla prima di raggiungere la conversione voluta.

## Perché il margine è così stretto {#stretto}

L'aspetto che il registro sottolinea è la sensibilità della policondensazione allo squilibrio.

La tabella mostra il grado massimo raggiungibile in funzione dello squilibrio, a conversione completa.

| Squilibrio | $r$ | Grado massimo |
|---|---|---|
| 0 | 1,000 | infinito |
| 0,1 % | 0,999 | 1 999 |
| 0,5 % | 0,995 | 399 |
| 1 % | 0,990 | 199 |
| 2 % | 0,980 | 99 |
| 5 % | 0,950 | 39 |
| 7,7 % | 0,923 | 25 |

Uno squilibrio dell'uno per cento limita il grado a 199, la metà di quello che consente il mezzo per cento; uno del cinque per cento lo riduce ancora a un quinto.

Il confronto con la polimerizzazione per addizione è netto: lì uno squilibrio fra i reagenti cambia la resa senza toccare la lunghezza delle catene, perché ogni catena cresce da sola. Nella condensazione la lunghezza è un risultato collettivo, e un gruppo terminale in eccesso blocca una catena per sempre.

## La forma generale dell'errore {#forma}

Il registro enuncia l'errore così: pesare un reagente senza conoscerne il titolo effettivo.

La forma si presenta in tre varianti.

L'umidità assorbita, come nell'episodio, che riguarda tutti i reagenti igroscopici e in particolare gli acidi dicarbossilici e le ammine.

Il solvente di cristallizzazione, che molti reagenti contengono in quantità variabile secondo come sono stati essiccati.

La decomposizione parziale, che riduce il titolo senza cambiare l'aspetto.

In tutti e tre i casi la pesata è corretta e la quantità di reagente attivo è un'altra.

## Che cosa cambiò {#cambio}

Tre modifiche permanenti.

La prima riguarda il magazzino: i reagenti per la policondensazione sono conservati in un armadio climatizzato con essiccante, e i fusti aperti hanno una data di scadenza di trenta giorni.

La seconda riguarda il controllo: ogni lotto di diacido viene titolato prima dell'uso, e la pesata si corregge per il titolo misurato. La titolazione richiede venti minuti.

La terza riguarda la verifica in corso: la viscosità del fuso viene misurata a metà polimerizzazione e confrontata con la curva attesa, così che uno squilibrio si scopra prima della fine del lotto invece che alla consegna.

Aurora annota che la terza modifica è quella che ha salvato due lotti successivi, e che le prime due servono a non averne bisogno.

## Domande {#esercizi}

::: esercizio La sensibilità [base]
Quale grado massimo di polimerizzazione consente uno squilibrio dell'uno per cento fra i monomeri?
>>> soluzione
$\bar{X}_n = (1+r)/(1-r) = 1{,}99/0{,}01 = 199$. Uno squilibrio piccolo limita severamente la lunghezza.
:::

::: esercizio La differenza fra i meccanismi [medio]
Perché uno squilibrio fra i reagenti è molto più grave in una condensazione che in un'addizione?
>>> soluzione
Perché nella condensazione la lunghezza è un risultato collettivo, e un gruppo terminale in eccesso blocca una catena definitivamente; nell'addizione ogni catena cresce per conto proprio e lo squilibrio cambia solo la resa.
:::

::: esercizio L'umidità nel fusto [medio]
Perché l'umidità assorbita dal diacido produce uno squilibrio?
>>> soluzione
Perché la pesata include l'acqua, quindi la quantità effettiva di diacido è inferiore a quella voluta della stessa percentuale. L'acqua in più, inoltre, sposta indietro l'equilibrio della condensazione.
:::

::: esercizio La verifica in corso [avanzato]
Perché misurare la viscosità a metà polimerizzazione intercetta l'errore prima della fine?
>>> soluzione
Perché la viscosità cresce con la massa molare media, e una curva di crescita più bassa del previsto segnala che il grado di polimerizzazione sta tendendo a un limite inferiore a quello voluto, cioè che esiste uno squilibrio.
:::
