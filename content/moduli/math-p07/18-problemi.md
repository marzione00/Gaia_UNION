---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, da un conteggio di moduli difettosi a una sorgente codificata a coppie, passando per un passo della passeggiata, una sorgente a cinque stati, un cielo in due giorni, un codice da completare, una somma scritta nei coefficienti, un codice scelto dai pesi, un lotto giudicato con quote iniziali diverse, un lampo di fotoni, un'area da stimare, una soglia generica per le corde, due protocolli da distinguere, un codice tarato al contrario e un cielo con tre stati
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: valore atteso e linearità; varianza e indipendenza; passeggiata aleatoria; polinomi generatori e convoluzione; disuguaglianza di Chebyshev; teorema centrale del limite; catene di Markov e distribuzione stazionaria; aggiornamento bayesiano e probabilità predittiva; autoinformazione ed entropia; codici prefissi e algoritmo di Huffman; disuguaglianza di Kraft e limite dell'entropia; divergenza relativa; paradosso di Bertrand; funzione di distribuzione e densità; metodo Monte Carlo
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», problemi AV-P07.01, AV-P07.03, AV-P07.04 e AV-P07.06; problemi originali scritti per questo pianeta
---
## I dati {#dati}

Alcuni problemi riprendono situazioni incontrate nella colonia {{colonia}} e nei siti vicini: i pannelli del nodo di comando, il cielo delle serre di Isca, i semi di Ercolino Sgambati, gli stati della crosta dell'avamposto Seli, il contatore di fotoni dell'osservatorio Semar, le corde di Bertrand provate nella miniera Soldu. Gli altri sono problemi astratti. Nel modello delle serre un giorno limpido è seguito da uno limpido con probabilità 0,8, un giorno polveroso da uno limpido con probabilità 0,3. I lotti di semi sono buoni, con germoglio di ogni seme con probabilità $3/4$, oppure scadenti, con probabilità $1/4$. I logaritmi sono in base 2, salvo indicazione contraria.

## Come verificare un risultato {#verifica}

Una distribuzione si verifica controllando che le probabilità siano comprese fra 0 e 1 e sommino a uno; una matrice di transizione, che ogni riga sommi a uno. Una distribuzione stazionaria si controlla moltiplicandola per la matrice. Un valore atteso o una varianza ottenuti con i polinomi generatori si confrontano con il calcolo diretto. Un codice prefisso si controlla con la disuguaglianza di Kraft, e la sua lunghezza media deve risultare compresa fra l'entropia e l'entropia più uno. Un aggiornamento bayesiano si verifica ripetendolo con le frequenze naturali su una popolazione immaginata, e una probabilità predittiva deve restare fra le probabilità previste dalle singole ipotesi.

Il livello base chiede di applicare una definizione o una formula. Il livello medio unisce due passaggi, per esempio un aggiornamento e una previsione. Il livello avanzato chiede di scegliere il modello, di controllarne le ipotesi e di discutere il comportamento del risultato al variare dei parametri. Speranza Cavalcanti consiglia di stimare a mente l'ordine di grandezza della risposta prima di ogni calcolo, e di confrontarlo con il risultato finale.

## Livello base {#base}

::: esercizio Moduli difettosi [base]
Un lotto di 25 moduli abitativi contiene ciascun modulo difettoso con probabilità 0,08, indipendentemente dagli altri. Calcola il valore atteso, la varianza e la deviazione standard del numero di moduli difettosi.
>>> soluzione
Il valore atteso è $25\cdot0{,}08=2$, la varianza $25\cdot0{,}08\cdot0{,}92=1{,}84$, la deviazione standard circa $1{,}36$.
:::

::: esercizio Due passi avanti [base]
Un robot avanza o arretra di un metro con uguale probabilità, a ogni ciclo e in modo indipendente. Qual è la probabilità che dopo quattro cicli si trovi due metri avanti rispetto alla partenza?
>>> soluzione
Servono tre avanzamenti e un arretramento: $\binom43/2^4=4/16=1/4$.
:::

::: esercizio Una sorgente a cinque stati [base]
Una sorgente emette cinque simboli con probabilità $\frac14$, $\frac14$, $\frac14$, $\frac18$, $\frac18$. Calcola l'entropia e proponi un codice prefisso che la raggiunga.
>>> soluzione
$H=3\cdot\frac14\cdot2+2\cdot\frac18\cdot3=2{,}25$ bit. Le parole 00, 01, 10, 110, 111 hanno lunghezze uguali alle autoinformazioni, e la lunghezza media è $2{,}25$ bit.
:::

::: esercizio Il cielo fra due giorni [base]
Una catena con due stati $A$ e $B$ ha matrice di transizione con righe $(0{,}9;0{,}1)$ e $(0{,}4;0{,}6)$. Partendo da $A$, qual è la probabilità di trovarsi in $A$ dopo due passi? Qual è la distribuzione stazionaria?
>>> soluzione
$0{,}9\cdot0{,}9+0{,}1\cdot0{,}4=0{,}85$. L'equilibrio dei flussi $0{,}1\,\pi_A=0{,}4\,\pi_B$ dà $\pi_A=0{,}8$ e $\pi_B=0{,}2$.
:::

::: esercizio Un codice da completare [base]
Un codice prefisso binario ha già le parole 0, 100 e 101. Quante altre parole di lunghezza 3 si possono aggiungere? Verifica con Kraft.
>>> soluzione
Restano 110 e 111, due parole. Le lunghezze 1, 3, 3, 3, 3 danno $\frac12+4\cdot\frac18=1$, e l'albero è pieno.
:::

## Livello medio {#medio}

::: esercizio La somma scritta nei coefficienti [medio]
Due variabili indipendenti $X$ e $Y$ assumono i valori 0, 1, 2 con probabilità $\frac12$, $\frac13$, $\frac16$. Trova il polinomio generatore di $X+Y$, la probabilità che la somma valga 2, l'attesa e la varianza, sia con l'indipendenza sia con le derivate.
>>> soluzione
$G_X(z)=(3+2z+z^2)/6$, e $G_{X+Y}=(9+12z+10z^2+4z^3+z^4)/36$. Quindi $P(X+Y=2)=10/36=5/18$. Per una variabile $E[X]=\frac13+\frac26=\frac23$ e $E[X^2]=\frac13+\frac46=1$, da cui $\operatorname{Var}X=\frac59$; per la somma l'attesa è $\frac43$ e la varianza $\frac{10}9$. Con le derivate: $G'(1)=(12+20+12+4)/36=\frac43$, $G''(1)=(20+24+12)/36=\frac{14}9$, e $\frac{14}9+\frac43-\frac{16}9=\frac{10}9$.
:::

::: esercizio Un codice scelto dai pesi [medio]
Una sorgente emette $A$, $B$, $C$, $D$ con probabilità 0,4, 0,3, 0,2, 0,1. Costruisci un codice di Huffman, calcolane la lunghezza media e confrontala con l'entropia. Perché l'uguaglianza è impossibile?
>>> soluzione
Si uniscono 0,1 e 0,2, poi il nodo 0,3 con $B$, infine il nodo 0,6 con $A$. Le lunghezze sono 1, 2, 3, 3, per esempio 0, 10, 110, 111, con media $0{,}4+0{,}6+0{,}6+0{,}3=1{,}9$ bit. L'entropia vale circa $1{,}846$ bit. L'uguaglianza richiederebbe $p_i=2^{-\ell_i}$ per ogni simbolo, cioè probabilità potenze di $\frac12$, e 0,4, 0,3, 0,2, 0,1 non lo sono.
:::

::: esercizio Quote iniziali diverse [medio]
Ercolino giudica un nuovo fornitore più incerto e assegna al lotto buono una probabilità iniziale di $\frac14$. Dopo tre germogli e un fallimento, calcola la probabilità del lotto buono e la probabilità predittiva del prossimo germoglio.
>>> soluzione
Le quote iniziali sono $\frac13$; i dati le moltiplicano per $3^{3-1}=9$, e diventano 3. La probabilità del lotto buono è $\frac34$, e la predittiva $\frac34\cdot\frac34+\frac14\cdot\frac14=\frac58$, compresa fra $\frac14$ e $\frac34$.
:::

::: esercizio Un lampo di fotoni [medio]
In una posa si attendono 900 fotoni. Si registrano 960 fotoni. Quante deviazioni standard vale l'eccesso? Che cosa garantisce Chebyshev, e che cosa suggerisce la curva normale?
>>> soluzione
La deviazione standard è $\sqrt{900}=30$, e l'eccesso vale 2 deviazioni standard. Chebyshev garantisce che uno scarto di almeno 2 deviazioni standard, in una delle due direzioni, ha probabilità al massimo $\frac14$. La curva normale assegna a un eccesso di almeno 2 deviazioni standard verso l'alto una probabilità di circa 0,023.
:::

::: esercizio Un'area da stimare [medio]
Con il metodo Monte Carlo si vuole stimare la frazione $p\approx0{,}3$ di un rettangolo occupata da una figura, con una deviazione standard della stima al massimo 0,01. Quanti punti servono? E per una deviazione standard di 0,001?
>>> soluzione
Serve $p(1-p)/N\le10^{-4}$, cioè $N\ge0{,}21\cdot10^4=2100$. Per 0,001 serve $N\ge210\,000$, cento volte di più.
:::

## Livello avanzato {#avanzato}

::: esercizio Una soglia generica per le corde [avanzato]
In un cerchio di raggio uno, ricava nei tre procedimenti di Bertrand la probabilità che una corda superi una lunghezza $\lambda$, con $0<\lambda<2$. Controlla il caso $\lambda=1$ e il comportamento agli estremi.
>>> soluzione
La corda supera $\lambda$ quando la distanza del punto medio dal centro è minore di $t=\sqrt{1-\lambda^2/4}$. Le probabilità sono $\frac2\pi\arcsin t$, $t$ e $t^2=1-\lambda^2/4$. Per $\lambda=1$ si ottengono $\frac23$, $\frac{\sqrt3}2$ e $\frac34$. Quando $\lambda$ tende a 0, $t$ tende a 1 e le tre probabilità tendono a 1; quando $\lambda$ tende a 2, $t$ tende a 0 e le probabilità tendono a 0.
:::

::: esercizio Due protocolli da distinguere [avanzato]
Si generano $N$ corde indipendenti con distanza uniforme oppure con punto medio uniforme nel disco. Si sceglie il primo procedimento se la frequenza delle corde più lunghe di $\sqrt3$ supera $\frac38$, il secondo altrimenti. Con Chebyshev, trova un $N$ che renda la probabilità di errore al massimo 0,01 in entrambi i modelli.
>>> soluzione
Nel primo modello $p=\frac12$, e l'errore richiede uno scarto di almeno $\frac18$: la probabilità è al massimo $\frac{1/4}{N/64}=\frac{16}N$, che serve minore di 0,01, quindi $N\ge1600$. Nel secondo $p=\frac14$, varianza per prova $\frac3{16}$, e il limite è $\frac{12}N$, che richiede $N\ge1200$. Basta $N=1600$.
:::

::: esercizio Un codice tarato al contrario [avanzato]
Il codice 0, 10, 110, 111 è stato costruito per le probabilità $\frac12$, $\frac14$, $\frac18$, $\frac18$, ma la sorgente emette gli stessi simboli con probabilità $\frac18$, $\frac18$, $\frac14$, $\frac12$. Calcola la lunghezza media, l'entropia e la divergenza, e verifica che la lunghezza media è la loro somma.
>>> soluzione
$L=\frac18+\frac28+\frac34+\frac32=2{,}625$ bit. L'entropia è $\frac74$ bit, perché le probabilità sono le stesse in un altro ordine. La divergenza vale $\frac18\log_2\frac14+\frac18\log_2\frac12+\frac14\log_22+\frac12\log_24=-\frac14-\frac18+\frac14+1=0{,}875$ bit, e $1{,}75+0{,}875=2{,}625$. L'uguaglianza vale perché le lunghezze del codice coincidono con $\log_2(1/q_i)$.
:::

::: esercizio Una sorgente codificata a coppie [avanzato]
Una sorgente binaria emette 0 con probabilità 0,8 e 1 con probabilità 0,2, in modo indipendente. Confronta l'entropia per simbolo con la lunghezza media di un codice di Huffman applicato ai singoli simboli e alle coppie.
>>> soluzione
L'entropia è $h(0{,}2)\approx0{,}722$ bit. Sui singoli simboli servono parole di una cifra, 1 bit per simbolo. Le coppie hanno probabilità 0,64, 0,16, 0,16, 0,04; Huffman unisce 0,04 e 0,16, poi il nodo 0,2 con l'altro 0,16, e assegna lunghezze 1, 2, 3, 3. La media è $0{,}64+0{,}32+0{,}48+0{,}12=1{,}56$ bit per coppia, cioè $0{,}78$ bit per simbolo.
:::

::: esercizio Un cielo con tre stati [avanzato]
Un modello più fine del cielo distingue limpido, velato e polveroso, con righe della matrice di transizione $(0{,}7;0{,}2;0{,}1)$, $(0{,}3;0{,}4;0{,}3)$ e $(0{,}1;0{,}3;0{,}6)$. Trova la distribuzione stazionaria e la durata media di una serie di giorni polverosi.
>>> soluzione
Le equazioni $\pi_L=0{,}7\pi_L+0{,}3\pi_V+0{,}1\pi_P$, $\pi_V=0{,}2\pi_L+0{,}4\pi_V+0{,}3\pi_P$ e $\pi_L+\pi_V+\pi_P=1$ danno $\pi=(\frac{15}{38};\frac{11}{38};\frac{12}{38})$, circa $(0{,}39;0{,}29;0{,}32)$. Una serie polverosa termina ogni giorno con probabilità 0,4, e dura in media $1/0{,}4=2{,}5$ giorni.
:::
