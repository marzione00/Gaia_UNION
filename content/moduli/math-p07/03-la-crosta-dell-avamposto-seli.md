---
id: m03
titolo: La crosta dell'avamposto Seli
sottotitolo: Capitolo di approfondimento sull'informazione, a partire dai rapporti che un avamposto di ricerca invia alla colonia per ponte radio; il bit e i codici di lunghezza fissa, l'autoinformazione e l'entropia, i codici prefissi con l'algoritmo di Huffman, la disuguaglianza di Kraft, il limite inferiore dato dall'entropia e la divergenza relativa
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:avamposto
concetti: bit e codici di lunghezza fissa; autoinformazione ed entropia; codici prefissi e algoritmo di Huffman; disuguaglianza di Kraft e limite dell'entropia; divergenza relativa
fonti: Matematica di base, dispensa del corso, argomento avanzato P07 «Probabilità, informazione e fenomeni collettivi», paragrafi «Le parole binarie e il prezzo di una distinzione», «Un messaggio raro e l'informazione che porta», «Decodificare senza separatori» e «Un limite che nessun albero può oltrepassare», e problema AV-P07.04; C. E. Shannon, «A Mathematical Theory of Communication», Bell System Technical Journal 27 (1948); D. A. Huffman, «A Method for the Construction of Minimum-Redundancy Codes», Proceedings of the IRE 40 (1952); i rapporti dell'avamposto e le loro frequenze sono di fantasia
---
## Quante cifre servono per uno stato {#bit}

L'avamposto Seli sorge a poco più di due chilometri dalla colonia {{colonia}}, sul bordo di una salina. Cinque ricercatori studiano la crosta di sale, l'evaporazione e una specie endemica che vive negli strati superficiali. Gioconda Ferraresi, che guida le misure sulla crosta, registra ogni minuto lo stato di un riquadro di prova e manda i dati alla colonia attraverso l'antenna dell'avamposto. Feliciano Zambelli, che gestisce i calcolatori del nodo di comando, deve decidere come scrivere quei dati in cifre binarie. Speranza Cavalcanti e Zelinda Rocchetti seguono la discussione dalla sala radio.

Gioconda distingue quattro stati: crosta asciutta, crosta umida, pozza affiorante, crosta fratturata. Il modo più semplice di trasmetterli assegna a ogni stato una parola di due cifre, 00, 01, 10 e 11. Con $k$ cifre si scrivono $2^k$ parole diverse, e per distinguere $N$ stati con parole della stessa lunghezza serve $2^k\ge N$, cioè $k\ge\log_2N$. La lunghezza minima è quindi il primo intero non inferiore a $\log_2N$, che si indica con $\lceil\log_2N\rceil$. Per quattro stati bastano due cifre; per cinque ne servono tre, e tre parole restano inutilizzate. Ogni cifra binaria corrisponde a una scelta fra due possibilità, e questa unità si chiama bit.

Un giorno locale dura {{dayH|1}} ore, quindi l'avamposto produce 1608 registrazioni al giorno. Con due bit ciascuna, il rapporto quotidiano occupa 3216 bit. Feliciano osserva che i quattro stati capitano con frequenze molto diverse, e chiede se si possa approfittarne.

## L'informazione di un esito raro {#autoinformazione}

Dai registri di una stagione Gioconda ricava le frequenze: la crosta è asciutta metà del tempo, umida un quarto, con una pozza affiorante un ottavo, fratturata l'ottavo rimanente. Speranza introduce una misura della sorpresa che un esito porta. A un esito di probabilità $p$ si associa l'autoinformazione
$$I=\log_2\frac1p\ \text{bit}.$$
Un esito certo ha informazione zero; un esito di probabilità $1/2$ porta un bit, come il lancio di una moneta; un esito di probabilità $1/8$ porta tre bit. Per esiti indipendenti le probabilità si moltiplicano e le informazioni si sommano, perché il logaritmo trasforma prodotti in somme. Nell'avamposto, la crosta asciutta porta un bit, quella umida due, la pozza e la frattura tre ciascuna.

Zelinda obietta che la frattura le sembra la notizia più importante. Speranza distingue i due piani: l'autoinformazione dipende dal modello probabilistico, e misura quanto un esito era inatteso. L'importanza pratica è un'altra cosa. Un allarme che suona ogni giorno porta poca informazione anche se riguarda un pericolo serio, e un evento banale ma raro ne porta molta.

## L'entropia di una sorgente {#entropia}

La media delle autoinformazioni, pesata con le probabilità, si chiama entropia:
$$H=\sum_{i=1}^m p_i\log_2\frac1{p_i}.$$
Per le frequenze dell'avamposto si ottiene
$$H=\tfrac12\cdot1+\tfrac14\cdot2+\tfrac18\cdot3+\tfrac18\cdot3=\tfrac74\ \text{bit}.$$
È meno dei due bit che servirebbero per quattro stati equiprobabili: sapere che la crosta è asciutta metà del tempo riduce l'incertezza media. L'entropia vale zero per una sorgente che emette sempre lo stesso simbolo e raggiunge il massimo, $\log_2m$, quando gli $m$ esiti sono equiprobabili.

Per due soli esiti di probabilità $p$ e $1-p$ l'entropia è
$$h(p)=-p\log_2p-(1-p)\log_2(1-p).$$
Vale un bit per $p=1/2$ e scende verso zero agli estremi: con $p=0{,}1$ si ha $h\approx0{,}469$ bit, con $p=0{,}2$ circa $0{,}722$. Gioconda nota che un sensore di fratture che segnala un evento in un caso su dieci produce meno di mezzo bit di informazione per lettura, anche se ogni lettura occupa una cifra intera.

## Parole che si leggono senza separatori {#prefissi}

Feliciano propone parole di lunghezza variabile: 0 per la crosta asciutta, 10 per quella umida, 110 per la pozza, 111 per la frattura. Nessuna parola è l'inizio di un'altra, e un codice con questa proprietà si chiama codice prefisso. Il ricevitore legge le cifre una alla volta e riconosce la fine di ogni parola appena l'ha letta, senza aspettare le cifre successive e senza separatori. La sequenza 011010111 si divide in un solo modo, 0, 110, 10, 111: asciutta, pozza, umida, frattura.

La lunghezza media del codice è
$$L=\tfrac12\cdot1+\tfrac14\cdot2+\tfrac18\cdot3+\tfrac18\cdot3=\tfrac74,$$
uguale all'entropia. Il rapporto quotidiano scende da 3216 a circa 2814 bit, un risparmio di un ottavo. Zelinda prova un codice più corto, 0, 01, 10, e scopre che la sequenza 010 si può leggere come 0 seguito da 10 oppure come 01 seguito da 0: un codice in cui una parola è l'inizio di un'altra può rendere ambigua la lettura.

Le parole di un codice prefisso binario corrispondono alle foglie di un albero in cui ogni nodo si divide in due rami, etichettati 0 e 1. La parola di un simbolo è la sequenza delle etichette lungo il cammino dalla radice alla sua foglia, e la lunghezza della parola è la profondità della foglia.

## L'albero costruito dal basso {#huffman}

In un'altra stagione Gioconda aggiunge un quinto stato, la crosta coperta di polvere, e le frequenze diventano 0,35 per la crosta asciutta, 0,25 per quella umida, 0,20 per la polvere, 0,15 per la pozza e 0,05 per la frattura. Per trovare il codice prefisso di lunghezza media minima Feliciano usa il procedimento che David Huffman pubblicò nel 1952. Si uniscono i due simboli meno probabili in un nodo che ha per peso la somma dei loro pesi, e si ripete finché resta un solo nodo.

Il primo passo unisce 0,05 e 0,15 in un nodo di peso 0,20. Restano 0,35, 0,25, 0,20 e 0,20; si uniscono i due pesi 0,20 in un nodo di peso 0,40. Restano 0,35, 0,25 e 0,40; si uniscono 0,25 e 0,35 in un nodo di peso 0,60. L'ultimo passo unisce 0,40 e 0,60 nella radice. La crosta asciutta, quella umida e la polvere ricevono parole di due cifre, la pozza e la frattura parole di tre cifre, e la lunghezza media è
$$L=0{,}35\cdot2+0{,}25\cdot2+0{,}20\cdot2+0{,}15\cdot3+0{,}05\cdot3=2{,}2\ \text{bit}.$$
L'entropia di questa sorgente vale circa $2{,}12$ bit, e un codice di lunghezza fissa ne richiederebbe tre.

L'ottimalità si dimostra con due osservazioni. In un codice ottimo un simbolo più probabile ha una parola lunga al massimo quanto quella di un simbolo meno probabile, perché in caso contrario scambiarli accorcerebbe la media; inoltre i due simboli meno probabili possono essere scelti come foglie sorelle alla profondità massima. Unendoli si ottiene un problema con un simbolo in meno, la cui lunghezza media differisce da quella originale per la somma dei due pesi, e l'induzione sul numero dei simboli completa l'argomento.

## La disuguaglianza di Kraft {#kraft}

Speranza chiede quali lunghezze siano possibili per un codice prefisso. Una parola di lunghezza $\ell$ si può pensare come l'intervallo dei numeri binari in $[0,1)$ che cominciano con quelle cifre, di ampiezza $2^{-\ell}$. In un codice prefisso gli intervalli delle diverse parole sono disgiunti, perché nessuna parola è l'inizio di un'altra, e quindi la somma delle ampiezze è al massimo uno:
$$\sum_i2^{-\ell_i}\le1.$$
È la disuguaglianza di Kraft. Le lunghezze 1, 2, 3, 3 del codice dell'avamposto danno $\frac12+\frac14+\frac18+\frac18=1$; le lunghezze 1, 1, 2 darebbero $\frac54$, e nessun codice prefisso con tre parole può averle. Vale anche il viceversa: per ogni scelta di lunghezze che soddisfa la disuguaglianza esiste un codice prefisso con quelle lunghezze, che si costruisce assegnando gli intervalli in ordine di lunghezza crescente.

## Un limite che nessun codice supera {#limite}

Dalla disuguaglianza di Kraft segue che la lunghezza media di qualunque codice prefisso è almeno l'entropia. Si pone $K=\sum_i2^{-\ell_i}\le1$ e $q_i=2^{-\ell_i}/K$, che è una distribuzione di probabilità. La disuguaglianza $\ln z\le z-1$, applicata a $z=q_i/p_i$ e sommata con pesi $p_i$, dà $\sum_ip_i\log_2(q_i/p_i)\le0$, e da questa
$$L-H=\sum_ip_i\log_2\frac{p_i}{q_i}-\log_2K\ \ge0.$$
L'uguaglianza vale soltanto se $K=1$ e $p_i=2^{-\ell_i}$ per ogni simbolo, come accade nell'avamposto, dove tutte le probabilità sono potenze di $1/2$.

Un limite superiore viene dalle lunghezze $\ell_i=\lceil\log_2(1/p_i)\rceil$, che soddisfano la disuguaglianza di Kraft perché $2^{-\ell_i}\le p_i$. Il codice che le usa ha $L<H+1$: per la sorgente a cinque stati le lunghezze sono 2, 2, 3, 3 e 5, con media $2{,}5$, sotto il limite di $3{,}12$ e sopra il valore $2{,}2$ di Huffman. Per avvicinarsi all'entropia si codificano blocchi di simboli. Il sensore di fratture con probabilità 0,9 e 0,1 richiede un bit per lettura, contro un'entropia di $0{,}469$; codificando coppie di letture, con probabilità 0,81, 0,09, 0,09 e 0,01, Huffman assegna parole di lunghezza 1, 2, 3 e 3, e la media scende a $1{,}29$ bit per coppia, cioè $0{,}645$ bit per lettura. Con blocchi di $n$ letture il limite diventa $H+1/n$ per lettura.

## Il prezzo di un modello sbagliato {#divergenza}

Con l'arrivo della stagione calda, Gioconda nota che i quattro stati originari diventano quasi equiprobabili, mentre il codice 0, 10, 110, 111 è ancora tarato sulle vecchie frequenze. La lunghezza media diventa $\frac14(1+2+3+3)=\frac94$ bit, contro un'entropia di 2 bit. La differenza è la divergenza relativa fra la distribuzione vera $p$ e quella $q$ per cui il codice era stato costruito:
$$D(p\,\|\,q)=\sum_ip_i\log_2\frac{p_i}{q_i}=\tfrac14\left(\log_2\tfrac12+\log_21+\log_22+\log_22\right)=\tfrac14.$$
La divergenza è sempre maggiore o uguale a zero e si annulla soltanto se le due distribuzioni coincidono; per questo misura il costo, in bit per simbolo, di un modello sbagliato. Feliciano decide di ricalcolare il codice a ogni cambio di stagione.

## Domande di controllo {#controllo}

::: esercizio Parole per sei stati [base]
Quante cifre binarie servono, con un codice di lunghezza fissa, per sei stati? Quante parole restano inutilizzate?
>>> soluzione
Serve $2^k\ge6$, quindi $k=3$. Delle otto parole se ne usano sei, e due restano libere.
:::

::: esercizio Una sequenza da decodificare [base]
Con il codice 0, 10, 110, 111 per asciutta, umida, pozza e frattura, decodifica 1101000111.
>>> soluzione
La lettura è 110, 10, 0, 0, 111: pozza, umida, asciutta, asciutta, frattura.
:::

::: esercizio Lunghezze ammissibili [medio]
Esiste un codice prefisso binario con lunghezze 2, 2, 2, 3, 3? E con lunghezze 1, 2, 2, 3?
>>> soluzione
Nel primo caso $\frac34+\frac14=1$, e il codice esiste, per esempio 00, 01, 10, 110, 111. Nel secondo $\frac12+\frac12+\frac18=\frac98>1$, e nessun codice prefisso ha quelle lunghezze.
:::

::: esercizio Il costo del codice vecchio [avanzato]
Le frequenze diventano $\frac14$, $\frac12$, $\frac18$, $\frac18$ per asciutta, umida, pozza e frattura, con il codice 0, 10, 110, 111. Calcola la lunghezza media, l'entropia e la divergenza.
>>> soluzione
$L=\frac14+1+\frac38+\frac38=2$ bit. L'entropia è la stessa del caso originale, $\frac74$, perché le probabilità sono le stesse in un altro ordine. La divergenza vale $L-H=\frac14$ bit, come si verifica anche dalla formula: $\frac14\log_2\frac12+\frac12\log_22=\frac14$.
:::
