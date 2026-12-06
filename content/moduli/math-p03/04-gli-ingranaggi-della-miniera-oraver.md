---
id: m04
titolo: Gli ingranaggi della Miniera Oraver
sottotitolo: Un'analogia per l'aritmetica dei resti; i tamburi di un vaglio che avanzano insieme, le ruote dentate che si incontrano ogni tanto, il massimo comun divisore che decide quali vani un dente può toccare, il teorema cinese del resto e i punti in cui l'immagine meccanica smette di funzionare
tipo: analogia
livello: base
minuti: 35
luogo: sito:miniera
concetti: congruenze e classi di resti; algoritmo di Euclide; identità di Bézout ed equazioni diofantee lineari; teorema cinese del resto
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi «Numeri diversi che lasciano lo stesso resto», «Il MCD attraverso una catena di resti», «Risalire ai coefficienti di Bézout» e «Ricostruire un numero da due resti»; la macchina della miniera è di fantasia
---
## Un vaglio con due tamburi {#tamburi}

Nella Miniera Oraver lavorano quattro persone, che estraggono minerale e terre rare per la colonia {{colonia}}. Il minerale frantumato viene caricato in casse, e un rover porta le casse alla colonia, a meno di un chilometro. Prima del carico ogni cassa passa per un vaglio, una macchina che separa i frammenti per grandezza. Il vaglio ha due tamburi rotanti, segnati a settori: il primo ha 3 settori, il secondo 5. Ogni volta che una cassa passa, entrambi i tamburi avanzano di un settore.

Gaudenzio Spadavecchia, il responsabile della miniera, spiega alla classe di Smeralda Ricciotti che il regolamento impone un'ispezione ogni volta che entrambi i tamburi mostrano il settore 0 nello stesso momento. Dalila Giacomazzi vuole sapere ogni quante casse capita, e se prima o poi compaiano tutte le combinazioni di settori.

## Le posizioni come resti {#resti}

Smeralda propone di numerare le casse da zero. Dopo $t$ casse il primo tamburo mostra il settore $t \bmod 3$, il resto della divisione di $t$ per 3, e il secondo il settore $t \bmod 5$. Il tamburo è l'immagine di una classe di resti: due casse con numeri congruenti modulo 3 lasciano il primo tamburo nella stessa posizione, e il numero dei settori fa da modulo. Gli interi si avvolgono attorno al tamburo come il filo su un rocchetto.

Dalila compila la tabella delle prime quindici casse. Le coppie di settori sono tutte diverse: $(0,0)$, $(1,1)$, $(2,2)$, $(0,3)$, $(1,4)$, $(2,0)$, $(0,1)$ e così via, fino a $(2,4)$ per la cassa 14. Con la cassa 15 ricompare $(0,0)$, e da lì la tabella si ripete. Le combinazioni possibili sono $3\cdot5=15$, e ognuna compare esattamente una volta in ogni giro di quindici casse. L'ispezione cade quindi ogni quindici casse.

Gaudenzio aggiunge un caso pratico. Una cassa è stata registrata con i tamburi in posizione $(2,3)$, ma il numero scritto sul suo cartellino è illeggibile; si sa soltanto che era una delle prime quindici. Dalila scorre la tabella: la cassa è la numero 8. È il teorema cinese del resto visto dentro una macchina. Quando i numeri di settori sono primi fra loro, la coppia delle posizioni individua la cassa all'interno di ogni giro.

Dalila propone di aggiungere un terzo tamburo con 7 settori, primo con 3 e con 5. Le combinazioni diventano $3\cdot5\cdot7=105$, e la macchina torna nella posizione iniziale dopo 105 casse. Smeralda le chiede quale cassa, fra le prime 105, mostri i settori $(2,3,2)$. Dalila cerca fra le casse con resto 2 diviso per 7, cioè 2, 9, 16, 23 e così via, quella che rispetta anche gli altri due resti, e alla quarta prova trova 23: $23=7\cdot3+2=4\cdot5+3=3\cdot7+2$. Smeralda le rivela che è lo stesso indovinello di un antico manuale cinese, con la stessa risposta.

## Due ruote dentate {#ruote}

Nel motore del vaglio due ruote dentate ingranano fra loro: una ha 12 denti, l'altra 18. Un dente della ruota piccola è segnato con la vernice, e così un vano della ruota grande. Quando il dente segnato torna a entrare nel vano segnato?

A ogni dente che passa, il punto di contatto avanza di un posto su entrambe le ruote. Il dente segnato ritorna al suo punto di contatto ogni 12 passi, il vano segnato ogni 18. Si incontrano di nuovo dopo il più piccolo numero che sia multiplo di entrambi, il minimo comune multiplo, 36: la ruota piccola ha compiuto tre giri, quella grande due.

Dalila nota un fatto più curioso. Il dente segnato entra nei vani della ruota grande nelle posizioni 0, 12, 24, e 24 corrisponde al vano 6, perché $24-18=6$. Poi torna a 0. Su 18 vani della ruota grande, il dente segnato ne tocca soltanto tre: 0, 6 e 12. Smeralda collega l'osservazione al massimo comun divisore. Le posizioni toccate sono i multipli di 12 ridotti modulo 18, cioè i numeri della forma $12x+18y$, e per Bézout sono esattamente i multipli di $\gcd(12,18)=6$. Con ruote di 12 e 17 denti, che hanno massimo comun divisore 1, il dente segnato toccherebbe tutti i 17 vani prima di ripetersi. Gaudenzio conferma che chi progetta ingranaggi sceglie spesso numeri di denti primi fra loro, perché ogni dente incontri tutti i vani dell'altra ruota e l'usura si distribuisca.

## Tamburi che si evitano {#evitano}

Smeralda chiede che cosa succederebbe con tamburi di 4 e 6 settori. Dalila scrive la tabella: la coppia $(0,0)$ ritorna dopo 12 casse, il minimo comune multiplo, e in un giro compaiono soltanto 12 delle 24 combinazioni possibili. La coppia $(0,1)$, per esempio, manca sempre. Il motivo è la parità: se $t$ lascia resto 0 diviso per 4 è pari, e allora diviso per 6 lascia un resto pari. I due tamburi condividono il fattore 2 e registrano due volte la stessa informazione, la parità della cassa. Per questo il teorema cinese del resto richiede moduli primi fra loro.

## Dove l'immagine cede {#limiti}

L'immagine dei tamburi rappresenta bene la somma: avanzare di un settore è aggiungere 1, avanzare di sette settori è aggiungere 7. Rappresenta male il prodotto. Moltiplicare per 3 modulo 7 rimescola le posizioni del tamburo in un ordine nuovo, e nessun singolo scatto in avanti lo produce. Gli inversi e i divisori dello zero, che decidono quando una congruenza si può dividere, restano invisibili nella macchina.

C'è poi la grandezza. I moduli usati per proteggere le comunicazioni hanno centinaia di cifre, e nessun tamburo avrebbe abbastanza settori. Infine l'aritmetica dei resti è esatta, mentre una macchina vera slitta, si consuma e perde il passo: se il vaglio saltasse un settore, la tabella di Dalila darebbe la cassa sbagliata senza alcun segnale d'allarme. Gaudenzio ammette che è già successo, e che per questo i cartellini delle casse riportano anche il numero scritto.

## Che cosa resta {#bilancio}

Un tamburo a $n$ settori è un'immagine delle classi modulo $n$: le posizioni sono i resti, e due numeri congruenti lasciano il tamburo nella stessa posizione. Due tamburi che avanzano insieme si ritrovano nella posizione iniziale dopo il minimo comune multiplo dei loro settori, e mostrano tutte le combinazioni soltanto se i numeri di settori sono primi fra loro: è il teorema cinese del resto. Due ruote dentate mostrano il massimo comun divisore come la distanza fra i vani che un dente riesce a toccare. L'immagine aiuta per la somma e per i cicli, e va abbandonata quando entrano in gioco il prodotto, gli inversi e i moduli molto grandi.

## Domande di controllo {#controllo}

::: esercizio Tamburi di 4 e 7 settori [base]
Dopo quante casse due tamburi di 4 e 7 settori tornano entrambi a 0? Compaiono tutte le combinazioni?
>>> soluzione
Dopo $\text{mcm}(4,7)=28$ casse. Poiché 4 e 7 sono primi fra loro, compaiono tutte le $4\cdot7=28$ combinazioni, una per cassa.
:::

::: esercizio Il dente segnato [base]
Due ruote hanno 15 e 25 denti. Quanti vani della ruota grande tocca un dente segnato della ruota piccola?
>>> soluzione
Le posizioni toccate sono i multipli di $\gcd(15,25)=5$ fra 0 e 24: 0, 5, 10, 15 e 20, cioè cinque vani su venticinque.
:::

::: esercizio Una combinazione impossibile [medio]
Con tamburi di 6 e 9 settori, può comparire la coppia $(1,2)$?
>>> soluzione
Serve $t\equiv1 \pmod 6$ e $t\equiv2 \pmod 9$. La prima dà $t\equiv1 \pmod 3$, la seconda $t\equiv2 \pmod 3$: le due condizioni sono incompatibili, e la coppia manca sempre.
:::
