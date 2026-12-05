---
id: m07
titolo: Tre prove fra le stromatoliti di Ulcor
sottotitolo: Lungo una riva di cupole costruite strato su strato da tappeti di microrganismi, tre dimostrazioni che separano ciò che funziona da ciò che nessuno può migliorare; il minimo di mosse delle torri di Hanoi, il numero di foglie di un albero di decisioni e un invariante che decide quali configurazioni si raggiungono
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:stromatoliti
concetti: torri di Hanoi e ottimalità; principio di induzione; induzione forte; albero delle decisioni e limite inferiore; invariante; condizione necessaria e condizione sufficiente
fonti: Matematica di base, dispensa del corso, argomento avanzato P01 «Ragionamento, conteggio e infinito», paragrafi «Una dimostrazione che accompagna il successore», con il sottoparagrafo «Una regola ricorsiva può contenere un'intera famiglia», «Un'impossibilità che si legge attraverso un invariante» e «Trovare un numero con poche domande»
---
## Una riva costruita a strati {#riva}

Lungo la riva, alle Stromatoliti di Ulcor, si allineano ventotto cupole di roccia stratificata, la più alta di 1,6 m, alcune in parte sotto l'acqua. Le hanno costruite, in tempi lunghissimi, tappeti di microrganismi che crescono verso la luce, trattengono i granelli di sedimento e fanno depositare carbonato, uno strato sottilissimo dopo l'altro. Adelmo Sabbatini, che all'avamposto studia gli organismi capaci di vivere nell'acqua salata, sorveglia queste cupole: sulla Terra le stromatoliti più vistose che crescono ancora oggi si trovano in lagune molto salate, dove pochi animali le disturbano.

Cesira Bellincioni ha portato qui la classe della colonia {{colonia}} per tre dimostrazioni. Taoni osserva che le cupole crescono come una dimostrazione per induzione, uno strato sopra il precedente. Cesira risponde che oggi le servirà un'altra idea: dimostrare che una procedura è la migliore possibile, cioè che nessuna altra procedura può fare meglio.

## Prima prova: nessuno sposta la torre più in fretta {#hanoi}

Il procedimento ricorsivo delle torri di Hanoi sposta $n$ dischi con $2^n-1$ mosse. Taoni chiede se un procedimento più astuto potrebbe usarne meno.

**Enunciato.** Sia $M_n$ il minimo numero di mosse con cui un procedimento qualsiasi porta una torre di $n$ dischi da un piolo a un altro, rispettando le regole. Allora $M_n=2^n-1$.

**Dimostrazione.** Si ragiona per induzione sul numero dei dischi. Per $n=0$ non serve alcuna mossa, e $M_0=0=2^0-1$. Sia $n\ge1$, e si consideri un procedimento qualsiasi che porti la torre dal piolo $A$ al piolo $C$. Il disco più grande deve muoversi almeno una volta. Prima della sua prima mossa, diciamo da un piolo $X$ a un piolo $Y$, gli altri $n-1$ dischi devono trovarsi tutti sul terzo piolo, perché nessuno di essi può stare sotto il disco grande né sul piolo dove il disco grande sta per arrivare. Portarli lì da $A$ richiede almeno $M_{n-1}$ mosse. Dopo l'ultima mossa del disco grande, gli $n-1$ dischi si trovano tutti sul piolo rimasto libero, diverso dai due coinvolti in quella mossa, e devono raggiungere $C$: servono di nuovo almeno $M_{n-1}$ mosse. I due tratti sono disgiunti, perché fra loro c'è almeno una mossa del disco grande. Quindi $M_n\ge2M_{n-1}+1$, e per l'ipotesi induttiva $M_n\ge2(2^{n-1}-1)+1=2^n-1$. Il procedimento ricorsivo usa esattamente $2^n-1$ mosse, quindi $M_n=2^n-1$.

Cesira sottolinea che la prova separa due domande che spesso si confondono: trovare un procedimento che funziona e dimostrare che nessun altro può fare meglio, rispetto a una misura scelta prima, qui il numero di mosse. La seconda dimostrazione lascia da parte i singoli procedimenti, che sono infiniti, e usa un vincolo che tutti devono rispettare, imposto dal disco più grande.

## Seconda prova: le foglie di un albero {#albero}

All'avamposto la classe ha usato un fatto: con $k$ domande con risposta sì o no si distinguono al più $2^k$ casi. Cesira chiede di dimostrarlo.

**Enunciato.** Un albero in cui ogni nodo interno ha al più due figli, e in cui ogni cammino dalla radice a una foglia attraversa al più $k$ nodi interni, ha al più $2^k$ foglie. Di conseguenza, ogni procedura che individua un oggetto fra $N$ con domande sì o no richiede, nel caso peggiore, almeno $\lceil\log_2N\rceil$ domande.

**Dimostrazione.** Per induzione su $k$. Con $k=0$ l'albero è una sola foglia, e $1=2^0$. Se l'enunciato vale per $k$, un albero di profondità al più $k+1$ è una foglia sola, oppure una radice con uno o due sottoalberi, ciascuno di profondità al più $k$ e quindi con al più $2^k$ foglie: in tutto al più $2\cdot2^k=2^{k+1}$. Una procedura che si conclude sempre entro $k$ domande è un albero di profondità al più $k$, e ogni foglia indica un solo oggetto. Se gli oggetti sono $N$, servono almeno $N$ foglie, quindi $2^k\ge N$, cioè $k\ge\log_2N$, e poiché $k$ è intero, $k\ge\lceil\log_2N\rceil$.

Taoni chiede se il limite si raggiunge sempre. Cesira lo dimostra con l'induzione forte. Con un solo oggetto non serve alcuna domanda. Con $N\ge2$ oggetti si chiede in quale di due gruppi, di $\lceil N/2\rceil$ e $\lfloor N/2\rfloor$ oggetti, si trovi quello cercato; per l'ipotesi, il gruppo più numeroso richiede al più $\lceil\log_2\lceil N/2\rceil\rceil$ domande, e uno più uno fa $\lceil\log_2N\rceil$. Il limite inferiore e la procedura coincidono: la ricerca a metà è ottimale.

## Terza prova: un prodotto che non cambia {#invariante}

Per sorvegliare le cupole Adelmo usa un protocollo a bandierine. Ogni cupola ha una bandierina con una faccia verde e una rossa, e all'inizio della stagione sono tutte verdi. A ogni visita Adelmo esamina due cupole, scelte a piacere, e gira le loro due bandierine. Taoni chiede se, prima o poi, si possa arrivare ad avere una sola bandierina rossa.

**Enunciato.** Si associa $+1$ al verde e $-1$ al rosso. Con mosse che cambiano il segno di esattamente due elementi, a partire da ventotto $+1$ si raggiungono esattamente le configurazioni con un numero pari di $-1$. In particolare, una configurazione con un solo $-1$ è irraggiungibile.

**Dimostrazione.** Il prodotto dei ventotto numeri vale all'inizio $+1$. Una mossa moltiplica due fattori per $-1$, quindi moltiplica il prodotto per $(-1)^2=1$: il prodotto non cambia. È un invariante. Una configurazione con un solo $-1$ ha prodotto $-1$, ed è quindi irraggiungibile. Lo stesso vale per ogni configurazione con un numero dispari di $-1$, perché il prodotto vale $-1$ esattamente quando i $-1$ sono in numero dispari. Viceversa, una configurazione con un numero pari di $-1$ si raggiunge: si raggruppano le cupole con la bandierina rossa a due a due, e si gira ogni coppia con una mossa.

Cesira chiede alla classe di notare la struttura della prova. L'invariante dà una condizione necessaria: una configurazione raggiungibile deve avere prodotto $+1$. Da solo non dimostra che ogni configurazione con prodotto $+1$ sia raggiungibile. Per questo serve la seconda parte, che costruisce le mosse. Soltanto le due parti insieme danno l'equivalenza: raggiungibile se e solo se il numero dei $-1$ è pari.

## Che cosa resta {#bilancio}

Le tre prove hanno la stessa forma. Una procedura dimostra che un risultato si può ottenere con un certo costo; un argomento che vale per tutte le procedure dimostra che nessuna può costare meno. Il disco più grande vincola ogni strategia delle torri di Hanoi, il conteggio delle foglie vincola ogni sequenza di domande, il prodotto dei segni vincola ogni sequenza di mosse. Le dimostrazioni per induzione costruiscono il limite un livello alla volta, come le cupole crescono uno strato alla volta, e un invariante dà una condizione necessaria, che una costruzione esplicita può rendere anche sufficiente.

## Domande di controllo {#controllo}

::: esercizio Il disco che si muove una volta sola [avanzato]
Nel procedimento ottimale per $n$ dischi, quante volte si muove il disco più grande? E il disco più piccolo?
>>> soluzione
Il più grande si muove una volta. Il più piccolo si muove in ogni sottoproblema: $2^{n-1}$ volte, perché il procedimento per $n$ dischi contiene due volte quello per $n-1$ e il disco più piccolo, con un solo disco, si muove una volta.
:::

::: esercizio Domande per cento oggetti [avanzato]
Usando la seconda prova, dimostra che sei domande non bastano per individuare un oggetto fra 100, e descrivi le prime tre domande di una procedura che ne usa sette.
>>> soluzione
Sei domande danno al più $2^6=64<100$ foglie. Con sette si dimezza: prima 50 e 50, poi 25 e 25, poi 13 e 12, e così via; $\lceil\log_2100\rceil=7$.
:::

::: esercizio Bandierine a tre a tre [avanzato]
Se ogni mossa girasse esattamente tre bandierine, quale sarebbe un invariante? Da ventotto bandierine verdi si può arrivare ad averle tutte rosse?
>>> soluzione
Una mossa moltiplica il prodotto per $(-1)^3=-1$: dopo $m$ mosse il prodotto vale $(-1)^m$, e questo legame è l'invariante. Ventotto bandierine rosse hanno prodotto $+1$, quindi richiedono un numero pari di mosse, condizione che si può rispettare. Una costruzione: con quattro bandierine, le quattro mosse che girano ciascuna delle quattro terne possibili girano ogni bandierina tre volte, e le rendono tutte rosse. Ripetendo con sette gruppi di quattro si usano 28 mosse.
:::
