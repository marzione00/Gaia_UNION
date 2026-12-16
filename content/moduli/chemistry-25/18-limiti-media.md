---
id: m18
titolo: Dove la media inganna
sottotitolo: I limiti delle grandezze medie nella descrizione di un polimero
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:sorgente
concetti: massa molare media numerale; massa molare media ponderale; indice di polidispersione; grado di polimerizzazione; cristallinità; equazione di Carothers
fonti: P. J. Flory, Principles of Polymer Chemistry, Cornell University Press, 1953, capitolo 8; R. J. Young, P. A. Lovell, Introduction to Polymers, 3ª edizione, CRC Press, 2011, capitolo 3; G. Odian, Principles of Polymerization, 4ª edizione, Wiley, 2004, capitolo 1; F. W. Billmeyer, Textbook of Polymer Science, 3ª edizione, Wiley, 1984, capitolo 6; Libro della galassia, capitolo «Polimeri e materiali», sezione «Catene lunghe da reazioni quasi complete»
---

## Il problema generale {#generale}

Un polimero si descrive con tre numeri, due medie e un indice, e l'intero capitolo li ha usati.

Questo modulo elenca i casi in cui quei tre numeri lasciano fuori l'informazione che decide il comportamento del materiale, e il registro delle catene li raccoglie perché ciascuno è costato un errore.

## Primo limite: due distribuzioni, stessi numeri {#primo}

Due campioni possono avere identiche medie e identico indice, e distribuzioni molto diverse.

Il caso che il registro riporta riguarda una miscela.

| Campione | Composizione | $\bar{M}_n$ | $\bar{M}_w$ | Indice |
|---|---|---|---|---|
| A | distribuzione continua | 25 000 | 50 000 | 2,00 |
| B | metà a 5 000, metà a 95 000 | 9 500 | 50 000 | 5,26 |
| C | 76,9 % a 20 000, 23,1 % a 150 000 | 25 000 | 50 000 | 2,00 |

Il campione C ha medie e indice identici a quelli di A, pur essendo una miscela di due popolazioni distinte, e si comporta in modo diverso. Fonde in due intervalli, cristallizza in due stadi e, in lavorazione, mostra una dipendenza della viscosità dalla velocità che A non ha.

Il campione B mostra l'effetto opposto: la media ponderale coincide con quella di A, la numerale vale poco più di un terzo e l'indice è due volte e mezzo più grande.

La lezione è che l'indice misura la larghezza della distribuzione, lasciando fuori la sua forma. Una distribuzione bimodale e una continua con la stessa larghezza danno indici simili.

## Secondo limite: la coda corta {#coda}

La media numerale è dominata dalle catene corte, e una piccola frazione di oligomeri la abbassa molto.

Il calcolo lo mostra. Un campione con $\bar{M}_n$ pari a 50 000, a cui si aggiunge il due per cento in massa di oligomeri di massa 500, ha una nuova media numerale pari a

$$\bar{M}_n = \frac{1}{0{,}98/50\,000 + 0{,}02/500} = 16\,800 ,$$

cioè un terzo scarso, mentre la media ponderale scende appena, da 50 000 a 49 010 se l'indice iniziale era uno.

Il due per cento di oligomeri, di cui le proprietà meccaniche si accorgono appena, riduce la media numerale a un terzo. Un confronto fra lotti basato su quella media confonde la quantità di oligomeri con la lunghezza delle catene.

## Terzo limite: la coda lunga {#lunga}

L'effetto simmetrico riguarda la media ponderale, che è dominata dalle catene lunghe.

Lo stesso campione a 50 000, con l'aggiunta dello 0,5 per cento in massa di catene da un milione, ha media ponderale

$$\bar{M}_w = 0{,}995 \times 50\,000 + 0{,}005 \times 10^6 = 54\,750 ,$$

cioè nove per cento più alta, mentre la numerale resta praticamente invariata.

Lo 0,5 per cento di catene lunghissime, invisibile alla media numerale, cambia la viscosità del fuso in modo sproporzionato, perché la viscosità scala con la massa ponderale elevata a 3,4.

## Quarto limite: la media non dice dove sono i rami {#rami}

Due campioni con lo stesso numero medio di ramificazioni per catena possono avere i rami distribuiti in modo opposto: uno con pochi rami su tutte le catene, l'altro con molti rami su poche catene e nessuno sulle altre.

Il primo cristallizza poco e in modo uniforme, il secondo separa una frazione molto cristallina da una quasi amorfa.

Il registro riporta che la distinzione costò al reparto un lotto di film, prodotto con un materiale che aveva composizione media corretta e distribuzione del comonomero sbagliata: le zone ricche di comonomero formavano punti deboli, e il film si lacerava a carichi bassi.

## Quinto limite: l'equazione di Carothers presuppone l'uguale reattività {#carothers}

Il modulo sulla dimostrazione ha elencato le ipotesi, e questa è la più spesso violata.

Il caso concreto riguarda una policondensazione con un monomero a reattività asimmetrica, in cui il primo gruppo reagisce dieci volte più in fretta del secondo.

In quel caso, a conversione complessiva del novantanove per cento, l'equazione di Carothers predirebbe un grado di polimerizzazione pari a cento, e il valore misurato era quarantuno.

La ragione è che la conversione complessiva nasconde due conversioni diverse: i gruppi veloci erano reagiti al 99,8 per cento e i lenti al 98,2, e sono i secondi a determinare quanto le catene si allungano.

## Che cosa misurare in più {#piu}

Il registro chiude con l'elenco delle misure che colmano le lacune, ciascuna accanto al limite che affronta.

| Limite | Misura che lo colma |
|---|---|
| forma della distribuzione | cromatografia con la curva completa, invece delle sole medie |
| coda corta | estrazione dei solubili a freddo |
| coda lunga | reologia a bassa frequenza |
| distribuzione dei rami | frazionamento per cristallizzazione |
| reattività asimmetrica | analisi dei gruppi terminali |

Aurora Benedetti annota in margine la regola che ne ricava: le medie servono a confrontare lotti dello stesso materiale fatto nello stesso modo, e servono poco a confrontare materiali diversi.

## Il valore che resta {#valore}

Dopo cinque limiti, il registro difende comunque le medie.

Sono rapide da misurare, confrontabili fra laboratori, e per un materiale prodotto con un processo stabile catturano la variazione che conta, perché il processo fissa la forma della distribuzione e lascia variare la sua posizione.

La raccomandazione del reparto è quindi di usare le medie come controllo di routine e di ricorrere alle misure dell'elenco quando una proprietà del prodotto esce dalla specifica mentre le medie sono a posto.

Quel disaccordo fra prodotto e medie è il segnale che l'informazione mancante conta, e il registro riporta che negli undici anni dell'impianto è successo cinque volte.

## Domande {#esercizi}

::: esercizio La distribuzione bimodale [medio]
Perché l'indice di polidispersione non distingue una distribuzione bimodale da una continua?
>>> soluzione
Perché misura la larghezza complessiva della distribuzione, come rapporto fra due medie, e due distribuzioni di forma diversa possono avere la stessa larghezza.
:::

::: esercizio Il due per cento di oligomeri [avanzato]
Calcola la media numerale di un campione da 50 000 a cui si aggiunge il due per cento in massa di oligomeri da 500.
>>> soluzione
$\bar{M}_n = 1/(0{,}98/50\,000 + 0{,}02/500) = 1/(1{,}96\times10^{-5} + 4{,}0\times10^{-5}) = 16\,800$ circa, cioè un terzo scarso del valore iniziale.
:::

::: esercizio La coda lunga e la viscosità [avanzato]
Perché lo 0,5 per cento di catene da un milione cambia la viscosità in modo sproporzionato?
>>> soluzione
Perché la viscosità del fuso scala con la massa ponderale elevata a 3,4, e quelle catene alzano la media ponderale del nove per cento, il che corrisponde a un aumento di viscosità di circa il trentaquattro per cento.
:::

::: esercizio Le due conversioni [avanzato]
Perché una reattività asimmetrica fa fallire l'equazione di Carothers?
>>> soluzione
Perché la conversione complessiva media due conversioni diverse, e il grado di polimerizzazione è determinato dalla minore, cioè da quella dei gruppi lenti. L'equazione, applicata alla media, sovrastima la lunghezza.
:::
