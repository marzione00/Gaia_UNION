---
id: m08
titolo: La bacheca dell'avamposto Verva
sottotitolo: Nell'avamposto abbandonato dopo una mareggiata, la bacheca dei problemi del mese conserva sei soluzioni sbagliate; una regola dedotta da pochi casi, un'induzione senza caso iniziale, un passo che fallisce una volta, un conteggio che dimentica un vincolo, la densità scambiata per un ostacolo all'elenco e un invariante preso per una garanzia
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: principio di induzione; controllo esaustivo su un dominio finito; numeri di Catalan; insiemi numerabili; invariante; condizione necessaria e condizione sufficiente
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafi «Una dimostrazione che accompagna il successore», «Un'impossibilità che si legge attraverso un invariante», «Parentesi, cammini e alberi: i numeri di Catalan» e «Mettere in fila tutte le frazioni»; la bacheca e le soluzioni sono di fantasia
---
## La bacheca dei problemi {#bacheca}

L'Excubitorium Verva fu abbandonato ventun anni fa, dopo che una mareggiata ne allagò i piani bassi e il sale corrose gli impianti. Ai piani alti gli strumenti sono rimasti al loro posto, sotto la polvere scura dell'altopiano vulcanico. In un corridoio c'è ancora una bacheca: ogni mese qualcuno del personale vi appendeva un problema di matematica, e chi voleva aggiungeva la propria soluzione su un foglietto. Cesira Bellincioni ha fotografato sei soluzioni rimaste appese e le porta alla classe della colonia {{colonia}}, con una domanda per ciascuna: dove sta l'errore?

## Prima soluzione: la regola dei cerchi {#cerchi}

Il problema chiedeva in quante regioni si divide un cerchio quando si segnano $n$ punti sulla circonferenza e si tracciano tutte le corde che li uniscono, con punti scelti in modo che tre corde non passino mai per uno stesso punto interno. La soluzione appesa conta le regioni per $n=1,2,3,4,5$: 1, 2, 4, 8, 16. E conclude che le regioni sono $2^{n-1}$.

Taoni disegna il caso $n=6$ con cura e conta 31 regioni, una in meno di 32. La formula corretta, che si dimostra contando incroci e corde, è $\binom n4+\binom n2+1$: per $n=6$ dà $15+15+1=31$. Cinque controlli riusciti avevano suggerito una regola, e la regola era falsa. I casi controllati erano un campione di un insieme infinito, e un campione non è una dimostrazione.

## Seconda soluzione: un passo senza inizio {#inizio}

Il problema chiedeva di decidere se $n^2+n$ sia pari o dispari. La soluzione dimostra il passo: se $n^2+n$ è dispari, allora $(n+1)^2+(n+1)=(n^2+n)+2(n+1)$ è dispari, perché si aggiunge un numero pari. E conclude, per induzione, che $n^2+n$ è sempre dispari.

Il passo è corretto. Manca il caso iniziale: per $n=1$ si ha $1^2+1=2$, pari. In realtà $n^2+n=n(n+1)$ è il prodotto di due interi consecutivi, uno dei quali è pari, quindi è sempre pari. Il passo induttivo trasporta la verità da un caso al successivo, e senza un primo caso vero viaggia a vuoto.

## Terza soluzione: il passo che salta {#salta}

La soluzione più divertente dimostra che tutte le provette di un gruppo contengono colture della stessa specie. Per un gruppo di una sola provetta è ovvio. Supponendo l'enunciato vero per i gruppi di $n$ provette, si prende un gruppo di $n+1$: tolta la prima provetta, le altre $n$ sono della stessa specie; tolta l'ultima, anche le prime $n$ lo sono; e poiché i due sottogruppi hanno provette in comune, tutte sono della stessa specie.

Taoni trova il punto. Per passare da $n=1$ a $n=2$, i due sottogruppi sono la seconda provetta e la prima, senza alcuna provetta in comune. Il passo fallisce proprio lì, e la catena si spezza al primo anello. Il passo induttivo va dimostrato per ogni $n$, compresi i primi, dove gli argomenti generali spesso si inceppano.

## Quarta soluzione: un vincolo dimenticato {#vincolo}

Il problema chiedeva quante scritture corrette si possono formare con tre coppie di parentesi. La soluzione ragiona così: si scrivono sei simboli, e bisogna scegliere quali tre sono parentesi aperte, quindi le scritture sono $\binom63=20$.

Il conteggio dimentica il vincolo che rende corretta una scrittura: in ogni tratto iniziale le aperture devono essere almeno tante quante le chiusure. I venti casi comprendono scritture come $)(()()$ o $())(()$, che chiudono una parentesi quando nessuna è aperta. Le scritture corrette sono cinque, il numero di Catalan $C_3$. Il principio di riflessione mostra che i casi da togliere sono esattamente quindici. Un conteggio va controllato contro la definizione degli oggetti, ogni volta che una condizione rischia di restare fuori dal calcolo.

## Quinta soluzione: troppo fitte per un elenco {#fitte}

Il problema chiedeva se le frazioni positive si possano mettere in un elenco che le contenga tutte. La soluzione risponde di no: fra due frazioni ce n'è sempre un'altra, quindi non esiste una frazione successiva, e un elenco è impossibile.

L'argomento confonde due proprietà. È vero che i razionali sono densi e che manca una frazione successiva nell'ordine di grandezza. Un elenco, però, è libero di ignorare l'ordine di grandezza, e la visita per diagonali della tabella $p/q$ raggiunge ogni frazione dopo un numero finito di passi. I razionali sono densi e numerabili insieme. L'impossibilità di un elenco, che vale per i reali, richiede un argomento diverso, come quello diagonale di Cantor.

## Sesta soluzione: l'invariante come garanzia {#garanzia}

Il problema chiedeva se una striscia di sei caselle, dalla quale sono state tolte la seconda e la quinta, si possa coprire con tessere grandi due caselle adiacenti. La soluzione colora le caselle alternando bianco e nero, osserva che le quattro caselle rimaste sono due bianche e due nere, e conclude che la copertura è possibile, perché ogni tessera copre una bianca e una nera.

Le caselle rimaste sono la prima, la terza, la quarta e la sesta. La prima e la sesta sono isolate: nessuna casella adiacente è rimasta libera accanto a loro, e nessuna tessera può coprirle. La copertura è impossibile, benché i colori siano bilanciati. Il bilancio dei colori è un invariante, e dà una condizione necessaria: se i colori fossero sbilanciati, la copertura sarebbe impossibile. Da solo non garantisce che la copertura esista. Per dimostrare la possibilità serve una costruzione.

## Da dove vengono gli errori {#origine}

Cesira raggruppa i sei errori. Il primo prende pochi casi per una dimostrazione. Il secondo e il terzo usano l'induzione a metà, senza caso iniziale o con un passo che fallisce. Il quarto conta oggetti diversi da quelli richiesti. Il quinto scambia una proprietà dell'ordine per una proprietà della quantità. Il sesto legge una condizione necessaria come se fosse sufficiente. Taoni osserva che ogni soluzione sbagliata conteneva un pezzo di ragionamento corretto, il passo induttivo, il conteggio dei colori, la densità, e che l'errore stava nel collegare quel pezzo alla conclusione. Prima di lasciare l'avamposto, la classe appende alla bacheca sei foglietti nuovi, uno sotto ciascuna soluzione.

## Domande di controllo {#controllo}

::: esercizio Sette punti sul cerchio [base]
Con la formula $\binom n4+\binom n2+1$ calcola le regioni per $n=7$ e confrontale con $2^{6}$.
>>> soluzione
$\binom74+\binom72+1=35+21+1=57$, mentre $2^6=64$.
:::

::: esercizio Il caso iniziale [base]
Per l'affermazione «$n^2+n$ è pari», dimostra il caso iniziale e il passo induttivo.
>>> soluzione
Per $n=1$: $2$ è pari. Se $n^2+n$ è pari, $(n+1)^2+(n+1)=(n^2+n)+2(n+1)$ è somma di due pari, quindi pari.
:::

::: esercizio Una striscia diversa [base]
Una striscia di otto caselle perde la seconda e la settima. Le sei caselle rimaste si possono coprire con tessere da due?
>>> soluzione
Restano 1, 3, 4, 5, 6, 8. La prima e l'ottava sono isolate, quindi la copertura è impossibile, anche se i colori sono bilanciati (1, 3, 5 da una parte e 4, 6, 8 dall'altra).
:::
