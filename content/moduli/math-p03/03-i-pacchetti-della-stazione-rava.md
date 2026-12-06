---
id: m03
titolo: I pacchetti della Stazione Rava
sottotitolo: Capitolo di approfondimento sui polinomi come strumenti per l'informazione, a partire dai dati e dal codice d'accesso di una stazione automatica; l'algoritmo di Euclide fra polinomi, un campo con quattro elementi, l'interpolazione di Lagrange, ciò che un numero finito di campioni lascia indeterminato, un segreto diviso fra cinque persone e un codice che corregge un valore alterato
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:stazione
concetti: MCD di polinomi e campi finiti; interpolazione di Lagrange; condivisione di un segreto; codici correttori di Reed–Solomon; inversi modulari e divisori dello zero
fonti: Matematica di base, dispensa del corso, argomento avanzato P03 «Complessi, aritmetica e polinomi», paragrafi «Lo stesso algoritmo dentro i polinomi», «Dai valori osservati a una legge», «Dai valori di un polinomio ai suoi coefficienti», «Dati finiti e famiglie indistinguibili sui campioni», «L'interpolazione sopravvive in un campo finito», «Un segreto recuperabile da tre persone», «Dimostrare che due parti non rivelano il segreto», «La stessa ridondanza può correggere un errore» e «Perdite note, alterazioni e ipotesi della garanzia»; la stazione e i suoi tecnici sono di fantasia
---
## Una stazione che lavora da sola {#stazione}

La Stazione meteorologica Rava è automatica. I tecnici della colonia {{colonia}} la raggiungono una volta al mese, e per il resto del tempo la stazione registra e trasmette. Le sue misure raccontano un pianeta quasi senza atmosfera: una pressione al suolo di {{pBar|3}} bar e una temperatura media di {{Tc|0}} gradi, molto vicina a quella che il suolo raggiungerebbe scambiando con lo spazio soltanto radiazione. Remigio Castagnoli, che cura la trasmissione dei dati, porta alla classe di Smeralda Ricciotti due problemi della stazione.

Il primo riguarda l'armadio degli strumenti, chiuso da un codice numerico. Cinque tecnici si alternano nelle visite, e il consiglio della colonia vuole che tre qualunque di loro, insieme, possano aprire l'armadio, mentre due soli, anche d'accordo, devono restare del tutto all'oscuro del codice. Il secondo riguarda i pacchetti di dati che la stazione invia alla colonia: il collegamento radio subisce a volte interferenze, e qualche valore arriva alterato senza che si sappia quale. Smeralda annuncia che entrambi i problemi si risolvono con i polinomi, purché si scelga bene l'insieme in cui prendere i coefficienti.

## Euclide fra i polinomi {#euclide}

Fra gli interi l'algoritmo di Euclide riduce la grandezza del resto; fra i polinomi con coefficienti in un campo riduce il grado. Se $P=DQ+R$, i divisori comuni di $P$ e $D$ coincidono con quelli di $D$ e $R$, perché si può sempre sottrarre il multiplo $DQ$. Con $P=x^3-1$ e $D=x^2-1$ la prima divisione dà
$$x^3-1=x\,(x^2-1)+(x-1),$$
e poi $x^2-1=(x+1)(x-1)$, con resto nullo. Il massimo comun divisore, scelto con coefficiente direttivo 1, è $x-1$, e la prima uguaglianza fornisce già una relazione di Bézout: $x-1=P-x\,D$. Se due polinomi sono primi fra loro, la risalita dà $UP+VD=1$, con $U$ e $V$ polinomi, e $U$ fa da inverso di $P$ quando si calcola modulo $D$, esattamente come accadeva modulo un intero.

Dalila Giacomazzi chiede un esempio di campo diverso da quelli già noti. Smeralda prende i polinomi con coefficienti in $\mathbb F_2$, le classi modulo 2, e li riduce modulo $h=x^2+x+1$. I resti possibili hanno grado minore di 2: $0$, $1$, $x$ e $x+1$. Modulo 2 sottrarre equivale a sommare, quindi da $x^2+x+1\equiv0$ segue $x^2\equiv x+1$. Allora $x\,(x+1)=x^2+x\equiv1$: le due classi sono una l'inversa dell'altra. E $(x+1)^2=x^2+2x+1=x^2+1\equiv x$, perché $2x$ è zero. Ogni classe non nulla ha un inverso, e si ottiene un campo con quattro elementi. Le potenze di $x$ percorrono $1$, $x$, $x+1$ e ritornano a 1. In generale, ridurre modulo un polinomio irriducibile, cioè privo di fattori di grado positivo più basso, produce un campo; ridurre modulo un polinomio che si fattorizza produce divisori dello zero, come ridurre modulo un numero composto.

## Da tre valori a una legge {#lagrange}

Remigio mostra tre valori registrati dalla stazione in tre istanti, codificati come 0, 1 e 2: i numeri 1, 2 e 7. Esiste un polinomio di grado al più 2 che passa per i tre punti? Si potrebbe scrivere $p(x)=ax^2+bx+c$ e risolvere un sistema. Smeralda preferisce una costruzione che funziona per qualunque numero di punti. Per ogni ascissa cerca un polinomio che valga 1 in quella ascissa e 0 nelle altre:
$$L_0=\frac{(x-1)(x-2)}{2},\qquad L_1=-x\,(x-2),\qquad L_2=\frac{x\,(x-1)}{2}.$$
Ciascuno è un prodotto di fattori che si annullano nelle altre ascisse, diviso per il valore che quel prodotto assume nella propria. La combinazione $L_0+2L_1+7L_2$ vale 1 in 0, 2 in 1 e 7 in 2; sviluppando si ottiene $2x^2-x+1$. Dalila controlla: $p(0)=1$, $p(1)=2-1+1=2$, $p(2)=8-2+1=7$. È la formula di interpolazione di Lagrange: con $d+1$ ascisse distinte e i rispettivi valori, la somma dei valori moltiplicati per i polinomi $L_j$ dà un polinomio di grado al più $d$ che li assume tutti.

Il polinomio è unico. Se due polinomi di grado al più $d$ coincidessero in $d+1$ ascisse distinte, la loro differenza, di grado al più $d$, avrebbe $d+1$ radici. Ogni radice produce un fattore di primo grado, e i gradi si sommano: un polinomio non nullo di grado al più $d$ ha al più $d$ radici. La differenza è quindi il polinomio nullo.

## Ciò che i campioni lasciano aperto {#famiglie}

Dalila chiede quanto varrà la grandezza nell'istante 3. Smeralda risponde con una domanda: quanto vale nell'istante 3 il polinomio
$$p_t(x)=2x^2-x+1+t\,x\,(x-1)(x-2)?$$
Il termine aggiunto si annulla in 0, 1 e 2, quindi $p_t$ riproduce i tre dati per ogni valore di $t$; in 3, invece, vale $16+6t$, e può assumere qualunque valore. Tutti i polinomi che riproducono i dati hanno questa forma, con un polinomio qualsiasi al posto di $t$, perché la loro differenza da $p$ si annulla nelle tre ascisse ed è divisibile per $x(x-1)(x-2)$. Il limite sul grado sceglie un solo rappresentante della famiglia, ma è un'ipotesi in più rispetto ai dati. Remigio aggiunge che per le misure della stazione, affette da errori, si preferiscono di solito modelli che passano vicino ai punti senza attraversarli tutti, e che una previsione lontana dall'intervallo osservato dipende quasi interamente da queste scelte.

## Un polinomio in un campo finito {#finito}

La costruzione di Lagrange usa somme, prodotti e inversi di differenze diverse da zero, e fa a meno di qualunque ordine dei numeri e di qualunque distanza. Funziona quindi anche nel campo $\mathbb F_{17}$ delle classi modulo 17. Smeralda prende $P(x)=5+3x+2x^2$ e calcola i valori nelle ascisse da 1 a 5, riducendo modulo 17: $P(1)=10$, $P(2)=19\equiv2$, $P(3)=32\equiv15$, $P(4)=49\equiv15$, $P(5)=70\equiv2$. Valori uguali in ascisse diverse sono ammessi: Lagrange richiede ascisse distinte, mentre le ordinate possono ripetersi.

Con i soli punti di ascissa 1, 2 e 4, il valore in zero si ricostruisce senza calcolare gli altri coefficienti:
$$P(0)=10\cdot\frac{(-2)(-4)}{(1-2)(1-4)}+2\cdot\frac{(-1)(-4)}{(2-1)(2-4)}+15\cdot\frac{(-1)(-2)}{(4-1)(4-2)}.$$
Le tre frazioni valgono $8/3$, $-2$ e $1/3$. Modulo 17 l'inverso di 3 è 6, perché $18\equiv1$, e i tre pesi diventano 14, 15 e 6. Il risultato è $140+30+90=260=15\cdot17+5$, cioè 5: il termine noto di $P$.

## Un codice per cinque tecnici {#segreto}

Ora Smeralda risolve il problema dell'armadio con la costruzione proposta da Adi Shamir nel 1979. Sia $s$ il codice, un elemento di $\mathbb F_{17}$ in questo esempio piccolo. Si scelgono a caso, indipendentemente fra loro e dal codice, due coefficienti $a$ e $b$, e si forma $P(x)=s+ax+bx^2$. Il tecnico numero $j$, per $j$ da 1 a 5, riceve la coppia $(j;P(j))$. Con $s=5$, $a=3$ e $b=2$ le parti sono quelle appena calcolate: $(1;10)$, $(2;2)$, $(3;15)$, $(4;15)$ e $(5;2)$. Il punto di ascissa zero non viene consegnato a nessuno, perché la sua ordinata è il codice stesso.

Tre tecnici qualunque hanno tre valori in ascisse distinte e possono interpolare l'unico polinomio di grado al più 2, e quindi calcolare $P(0)=s$: i tecnici 1, 2 e 4 ritrovano 5 con i pesi 14, 15 e 6. Se due tecnici sono assenti, gli altri tre aprono comunque l'armadio.

Due soli tecnici, invece, restano all'oscuro. Dalila lo verifica con le parti $(1;10)$ e $(2;2)$. Per un codice ipotetico $s$, i coefficienti dovrebbero soddisfare $a+b=10-s$ e $2a+4b=2-s$. Sottraendo dalla seconda il doppio della prima si ottiene $2b=s-18\equiv s-1$, e poiché l'inverso di 2 modulo 17 è 9 si ricava $b=9\,(s-1)$ e poi $a=10-s-b$. Con $s=5$ si ritrovano $b=2$ e $a=3$; con $s=0$ si trovano $b=8$ e $a=2$, e il polinomio $2x+8x^2$ dà proprio 10 in 1 e $36\equiv2$ in 2. Per ognuno dei diciassette codici possibili esiste esattamente una coppia di coefficienti compatibile con le due parti. Se i coefficienti sono stati scelti uniformemente, ogni codice spiega le due parti con la stessa probabilità, e la loro lettura lascia le probabilità dei codici come erano prima. La riservatezza discende dalla casualità della costruzione, e nessuna capacità di calcolo, per quanto grande, permette a due parti di fare meglio.

## Un valore alterato nel pacchetto {#correzione}

Il secondo problema usa la stessa idea in un'altra direzione. Remigio rappresenta tre simboli di un messaggio come coefficienti di un polinomio di grado al più 2 e trasmette i suoi valori in cinque ascisse: la parola inviata per $P=5+3x+2x^2$ è $(10,2,15,15,2)$. Due polinomi diversi di grado al più 2 coincidono al più in due ascisse, quindi due parole valide differiscono in almeno tre posizioni. Il numero di posizioni in cui due parole differiscono si chiama distanza di Hamming; qui la distanza minima fra parole valide è 3.

Dopo una notte di interferenze la colonia riceve $(10,2,16,15,2)$. Remigio interpola i valori nelle posizioni 1, 2 e 4 e ritrova $P$; il suo valore in 5 coincide con quello ricevuto, mentre in 3 dovrebbe essere 15 invece di 16. Il polinomio concorda con quattro dei cinque valori. Un secondo polinomio di grado al più 2 che concordasse con quattro valori ricevuti avrebbe almeno tre posizioni in comune con $P$, perché due gruppi di quattro posizioni su cinque ne condividono almeno tre, e coinciderebbe quindi con $P$. La correzione è unica. È il principio dei codici di Reed–Solomon, pubblicati da Irving Reed e Gustave Solomon nel 1960. In generale, con $k$ coefficienti e $n$ valori la distanza minima è $n-k+1$, e si possono correggere fino a $\lfloor (n-k)/2\rfloor$ simboli alterati in posizioni sconosciute.

Dalila nota che con cinque valori di un polinomio di grado 2 si potrebbero anche recuperare due valori perduti, se si sapesse quali sono: resterebbero tre ascisse corrette. Un valore perduto in una posizione nota costa meno di un valore alterato in una posizione ignota. Con $s$ posizioni perdute e note e $t$ alterazioni da correggere, la garanzia richiede $2t+s<n-k+1$: ogni errore non localizzato pesa il doppio di una cancellazione.

Smeralda chiude con un avvertimento. La costruzione di Shamir protegge il codice se le parti presentate sono quelle ricevute e se la casualità è stata generata bene; tre persone che presentano un valore falso ricostruiscono un numero sbagliato. Riservatezza, correzione degli errori e autenticità dei dati sono proprietà diverse, e ciascuna va dimostrata per la costruzione che si adotta.

## Domande di controllo {#controllo}

::: esercizio Una parabola per tre punti [base]
Trova con Lagrange il polinomio di grado al più 2 che vale 1 in 0, 2 in 1 e 2 in 2.
>>> soluzione
$1\cdot L_0+2L_1+2L_2=\tfrac12(x-1)(x-2)-2x(x-2)+x(x-1)=-\tfrac12x^2+\tfrac32x+1$. Verifica: $p(1)=-\tfrac12+\tfrac32+1=2$, $p(2)=-2+3+1=2$.
:::

::: esercizio Altri tre tecnici [medio]
I tecnici 3, 4 e 5 hanno le parti $(3;15)$, $(4;15)$ e $(5;2)$ in $\mathbb F_{17}$. Verifica che i pesi per il valore in zero sono $10$, $-15$ e $6$ e ricostruisci il codice.
>>> soluzione
$L_3(0)=\frac{(-4)(-5)}{(3-4)(3-5)}=10$, $L_4(0)=\frac{(-3)(-5)}{(4-3)(4-5)}=-15$, $L_5(0)=\frac{(-3)(-4)}{(5-3)(5-4)}=6$. Allora $15\cdot10-15\cdot15+2\cdot6=150-225+12=-63\equiv-63+68=5$.
:::

::: esercizio Due alterazioni [avanzato]
Con cinque valori di un polinomio di grado al più 2, perché due simboli alterati in posizioni sconosciute possono ingannare la correzione?
>>> soluzione
La distanza minima è 3. Una parola ricevuta con due alterazioni può trovarsi a distanza 1 da un'altra parola valida, che la correzione sceglierebbe come la più vicina: la garanzia $2t<n-k+1$ richiede $4<3$, falso.
:::
