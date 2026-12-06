---
id: m11
titolo: La telemetria della sonda Elpa
sottotitolo: Dialogo davanti alla memoria di una sonda ritrovata, che trasmetteva le misure della discesa con un codice di lunghezza variabile; le differenze fra letture successive come sorgente con poca entropia, il codice di Huffman e la disuguaglianza di Kraft, il prezzo di un errore di trasmissione e il costo di un codice tarato sulla fase sbagliata
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:sonda
concetti: codici prefissi e algoritmo di Huffman; disuguaglianza di Kraft e limite dell'entropia; autoinformazione ed entropia; divergenza relativa; catene di Markov e distribuzione stazionaria
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», paragrafi «Un messaggio raro e l'informazione che porta», «Decodificare senza separatori» e «Un limite che nessun albero può oltrepassare», e problema AV-P07.04; la sonda, il suo sistema di trasmissione e il dialogo sono di fantasia
---
## La scena {#scena}

La sonda Elpa fu lanciata dalla colonia {{colonia}} per studiare l'atmosfera. Perse il contatto dodici anni fa e scese con i soli retrorazzi, perché l'aria era troppo rada per un paracadute; durante la discesa misurò pressione e temperatura fino al suolo, dove registrò {{pBar|3}} bar e {{Tc|0}} gradi. Una squadra ne ha recuperato la memoria, e Feliciano Zambelli, che gestisce i calcolatori del nodo di comando, ha scoperto che le misure venivano trasmesse con un codice di lunghezza variabile. Zelinda Rocchetti lo raggiunge nella sala dei calcolatori, dove i dati della sonda scorrono su uno schermo.

## Il dialogo {#dialogo}

**Zelinda.** La sonda misurava la pressione su sedici livelli. Bastavano quattro bit per lettura. Perché complicarsi la vita con un codice variabile?

**Feliciano.** Perché il ponte radio era lento, e durante la discesa le letture cambiavano poco da un secondo all'altro. I progettisti trasmettevano la differenza fra il livello attuale e il precedente. Nel novanta per cento dei casi era zero, uno o meno uno.

**Zelinda.** Quindi la sonda spediva soltanto le variazioni. Ma una differenza può valere da meno quindici a quindici: le parole possibili raddoppiano.

**Feliciano.** In teoria sì. In pratica le prove di discesa davano zero con probabilità 0,6, più uno e meno uno con probabilità 0,15 ciascuno, più due e meno due con probabilità 0,05 ciascuno. Il resto era così raro che veniva trattato a parte, con un messaggio speciale seguito dal livello completo.

**Zelinda.** Allora l'entropia della differenza è $0{,}6\log_2\frac1{0{,}6}+2\cdot0{,}15\log_2\frac1{0{,}15}+2\cdot0{,}05\log_2\frac1{0{,}05}$. Viene circa 1,7 bit, meno della metà dei quattro bit del livello.

**Feliciano.** È il guadagno che si ottiene sfruttando la dipendenza dal presente. Il livello di adesso dice molto sul livello del secondo dopo, e l'incertezza che resta, una volta noto il presente, è molto minore dell'incertezza sul livello preso da solo.

**Zelinda.** E il codice? Lo hanno costruito con Huffman?

**Feliciano.** Guarda tu stessa. Si uniscono i due 0,05 in un nodo da 0,1, poi il nodo con uno dei due 0,15, poi il risultato con l'altro 0,15, e infine con lo zero. Lo zero riceve una cifra, una delle due differenze di uno ne riceve due, l'altra tre, le differenze di due quattro cifre ciascuna.

**Zelinda.** La lunghezza media è $0{,}6+0{,}3+0{,}45+0{,}2+0{,}2=1{,}75$ bit. Poco sopra l'entropia. E le lunghezze 1, 2, 3, 4, 4 soddisfano Kraft con il segno di uguaglianza: $\frac12+\frac14+\frac18+\frac1{16}+\frac1{16}=1$.

**Feliciano.** Nessun ramo dell'albero resta inutilizzato. Ogni sequenza di cifre si legge come una sequenza di parole, senza avanzi.

**Zelinda.** Allora perché dici che i progettisti hanno avuto problemi?

**Feliciano.** Per due motivi. Il primo è il rumore. Se un solo bit arriva sbagliato, con un codice di lunghezza fissa si perde una lettura. Con un codice variabile il ricevitore può sbagliare il confine fra le parole, e tutte le letture successive slittano. Per di più la sonda trasmetteva differenze: un livello sbagliato si trascina in tutti i livelli ricostruiti dopo.

**Zelinda.** Si potrebbe mandare ogni tanto il livello completo.

**Feliciano.** Lo facevano: ogni sessantaquattro letture la sonda inviava una sequenza di sincronizzazione e il livello assoluto. Il prezzo era qualche bit in più, e la ricompensa era che un errore danneggiava al massimo un blocco. La compressione toglie ridondanza, e la ridondanza è proprio ciò che protegge dagli errori. Un progetto serio decide quanta ridondanza rimettere, e dove.

**Zelinda.** E il secondo motivo?

**Feliciano.** La fase sbagliata. Dopo l'atterraggio la sonda ha continuato a trasmettere dal suolo, dove la pressione era quasi costante. Le differenze erano zero con probabilità 0,95, uno o meno uno con 0,02 ciascuno, due o meno due con 0,005 ciascuno. Il codice era ancora quello della discesa.

**Zelinda.** La lunghezza media diventa $0{,}95+0{,}04+0{,}06+0{,}02+0{,}02=1{,}09$ bit. Ma l'entropia al suolo è molto più bassa, circa 0,37 bit.

**Feliciano.** E nessun codice che assegni una parola a ogni lettura può scendere sotto un bit, perché ogni parola ha almeno una cifra. Per avvicinarsi all'entropia bisognava codificare blocchi di letture, oppure trasmettere la lunghezza delle serie di zeri.

**Zelinda.** Quindi i progettisti hanno perso due volte: una per il codice tarato sulla discesa, una per la parola minima di una cifra.

**Feliciano.** Meno di quanto pensi. Se costruisci l'albero di Huffman per le frequenze del suolo, ottieni di nuovo le lunghezze 1, 2, 3, 4 e 4: lo stesso codice. Con parole di lunghezza intera, qui la taratura sbagliata non costa nulla, e tutta la perdita viene dal limite di una cifra per lettura. La divergenza si vedrebbe con lunghezze ideali, uguali a $\log_2(1/q_i)$ per le frequenze $q_i$ della discesa: al suolo costerebbero in media l'entropia più la divergenza relativa fra le due distribuzioni, circa 0,85 bit, contro gli 0,37 di un codice ideale tarato sul suolo.

**Zelinda.** In ogni caso la sonda spendeva quasi tre volte più bit del necessario.

**Zelinda.** Però dopo l'atterraggio il ponte radio aveva tempo. Forse non importava.

**Feliciano.** Infatti nessuno se ne preoccupò. È una lezione sul progetto: un codice efficiente dipende dalla distribuzione delle misure, che può cambiare durante la missione. Le sonde più recenti ricalcolano il codice a ogni fase, oppure ne usano uno che si adatta alle frequenze osservate.

**Zelinda.** E le misure dell'ultimo giorno?

**Feliciano.** Le abbiamo tutte. La sonda ha registrato la pressione al suolo per ore, prima di spegnersi. Il codice era inefficiente, ma ogni bit è arrivato.

## Che cosa resta {#bilancio}

Il dialogo mette insieme quasi tutto il capitolo sull'informazione. Trasmettere differenze sfrutta la dipendenza fra misure successive, e l'entropia di una differenza è molto più piccola di quella di un livello. Il codice di Huffman si avvicina all'entropia, e la disuguaglianza di Kraft indica quando l'albero è pieno. La compressione rende i messaggi fragili, e la ridondanza va reintrodotta in modo controllato. Un codice tarato su una distribuzione e usato su un'altra paga la divergenza fra le due, e un codice simbolo per simbolo non scende mai sotto una cifra per simbolo.

## Domande di controllo {#controllo}

::: esercizio Il risparmio in discesa [base]
Una discesa dura venti minuti, con una lettura al secondo. Quanti bit servono con quattro bit per lettura e quanti, in media, con il codice di Huffman delle differenze?
>>> soluzione
Le letture sono 1200: servono 4800 bit con il codice fisso e circa $1200\cdot1{,}75=2100$ bit con il codice variabile, senza contare le sequenze di sincronizzazione.
:::

::: esercizio Il costo della sincronizzazione [medio]
Se ogni sessantaquattro letture la sonda aggiunge 20 bit di sincronizzazione e 4 bit per il livello assoluto, quanti bit per lettura spende in media durante la discesa?
>>> soluzione
Ogni blocco costa $64\cdot1{,}75+24=136$ bit, cioè $136/64=2{,}125$ bit per lettura.
:::

::: esercizio Coppie di letture al suolo [avanzato]
Al suolo si considerino soltanto due esiti per la differenza: zero con probabilità 0,95 e diverso da zero con probabilità 0,05. Calcola l'entropia e la lunghezza media di un codice di Huffman applicato a coppie di letture.
>>> soluzione
L'entropia è $h(0{,}05)\approx0{,}286$ bit per lettura. Le coppie hanno probabilità 0,9025, 0,0475, 0,0475 e 0,0025; Huffman assegna lunghezze 1, 2, 3 e 3, con media $0{,}9025+0{,}095+0{,}1425+0{,}0075=1{,}1475$ bit per coppia, cioè circa 0,574 bit per lettura.
:::
