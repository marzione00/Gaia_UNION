---
id: m07
titolo: Tre prove sotto l'arco di Alcor
sottotitolo: All'ombra di un arco di roccia, tre dimostrazioni con il conteggio e con l'algebra: la simmetria e la regola di Tartaglia per i coefficienti binomiali, la somma di una riga del triangolo come numero dei sottoinsiemi, e la varianza come media dei quadrati meno il quadrato della media
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: combinazioni; binomio e triangolo di Tartaglia; varianza e deviazione standard; media, mediana e moda; principio del prodotto
fonti: Matematica di base, dispensa del corso, capitolo «Combinatoria, probabilità e statistica», paragrafi «Ordine e ripetizione», con il sottoparagrafo «Il binomio ritrovato attraverso il conteggio», e «Centro e dispersione»; Blaise Pascal, Traité du triangle arithmétique, Parigi 1665
---
## Sassi sotto l'arco {#sassi}

L'Arco di Alcor è largo 34 metri e alto 20, scavato dall'acqua e dal vento in uno strato tenero sotto uno più resistente. Annunziata Varchi vi porta la classe di {{colonia}} in una giornata di vento, e all'ombra dell'arco distribuisce un sacchetto di sassi colorati. Le formule della combinatoria, dice, si possono dimostrare in due modi: con l'algebra, manipolando i fattoriali, oppure contando la stessa cosa in due modi diversi. Il secondo metodo spiega anche perché le formule sono vere.

## Prima prova: simmetria e regola di Tartaglia {#tartaglia}

**Enunciato.** Per ogni coppia di interi $0\le k\le n$ vale $\binom nk=\binom n{n-k}$, e per $1\le k\le n-1$ vale
$$\binom nk=\binom{n-1}{k-1}+\binom{n-1}k.$$

**Dimostrazione.** Il numero $\binom nk$ conta i gruppi di $k$ sassi scelti fra $n$ sassi distinti. Per la simmetria, basta osservare che scegliere i $k$ sassi da prendere equivale a scegliere gli $n-k$ sassi da lasciare: a ogni gruppo preso corrisponde uno e un solo gruppo lasciato, il suo complemento, e viceversa. I due insiemi di gruppi sono quindi in corrispondenza uno a uno, e hanno lo stesso numero di elementi.

Per la regola di Tartaglia, fissiamo un sasso, il sasso rosso. I gruppi di $k$ sassi si dividono in due famiglie senza elementi comuni. Quelli che contengono il sasso rosso si ottengono scegliendo gli altri $k-1$ sassi fra gli $n-1$ restanti, in $\binom{n-1}{k-1}$ modi. Quelli che non lo contengono si ottengono scegliendo tutti i $k$ sassi fra gli $n-1$ restanti, in $\binom{n-1}k$ modi. Ogni gruppo sta in una sola delle due famiglie, e il totale è la somma.

Ippolito Gualandi controlla con i fattoriali per $n=5$ e $k=2$: $\binom52=10$, e $\binom41+\binom42=4+6=10$. Annunziata nota che la prova algebrica esiste, con un denominatore comune fra le due frazioni di fattoriali, ma che la prova con il conteggio mostra subito da dove viene la regola che costruisce il triangolo, ogni numero uguale alla somma dei due sopra di esso.

## Seconda prova: la somma di una riga {#riga}

**Enunciato.** Per ogni intero $n\ge0$,
$$\sum_{k=0}^{n}\binom nk=\binom n0+\binom n1+\cdots+\binom nn=2^n.$$

**Dimostrazione.** Contiamo in due modi i sottoinsiemi di un insieme di $n$ sassi, compreso l'insieme vuoto e l'insieme intero. Primo modo: per costruire un sottoinsieme si decide, sasso per sasso, se metterlo dentro o lasciarlo fuori; sono $n$ decisioni con due possibilità ciascuna, e per il principio del prodotto i sottoinsiemi sono $2^n$. Secondo modo: si contano separatamente i sottoinsiemi con 0, 1, 2, …, $n$ elementi, che sono rispettivamente $\binom n0$, $\binom n1$, …, $\binom nn$, e si sommano, perché i gruppi con un numero diverso di elementi sono distinti. Le due espressioni contano gli stessi oggetti, e quindi sono uguali.

Una compagna di Ippolito chiede se esista una prova con l'algebra. Annunziata la mostra in una riga: nello sviluppo del binomio $(a+b)^n=\sum\binom nk a^{n-k}b^k$ basta porre $a=b=1$. Le due prove danno lo stesso risultato per strade diverse, e Annunziata ne aggiunge una conseguenza per la probabilità: lanciando $n$ monete equilibrate, le sequenze possibili sono $2^n$, tutte equiprobabili, e la probabilità di ottenere esattamente $k$ teste è $\binom nk/2^n$.

## Terza prova: la varianza per scorciatoia {#varianza}

**Enunciato.** Per $n$ dati $x_1,\dots,x_n$ con media $\bar x$, gli scarti dalla media sommano a zero, e la varianza è la media dei quadrati meno il quadrato della media:
$$\sum_{i=1}^{n}(x_i-\bar x)=0,\qquad\sigma^2=\frac1n\sum_{i=1}^{n}x_i^2-\bar x^2.$$

**Dimostrazione.** Per la prima uguaglianza: $\sum(x_i-\bar x)=\sum x_i-n\bar x$, e $\sum x_i=n\bar x$ per la definizione della media; la differenza è zero. Per la seconda sviluppiamo il quadrato in ogni termine della varianza:
$$\sigma^2=\frac1n\sum(x_i^2-2\bar x\,x_i+\bar x^2)=\frac1n\sum x_i^2-2\bar x\cdot\frac1n\sum x_i+\bar x^2.$$
Il termine centrale contiene di nuovo la media: $\frac1n\sum x_i=\bar x$, quindi vale $-2\bar x^2$, e sommato all'ultimo termine dà $-\bar x^2$. Resta la formula dell'enunciato.

Ippolito la prova sui dati 2, 4, 4, 6. La media è 4, la media dei quadrati è $(4+16+16+36)/4=18$, e la varianza è $18-16=2$, come con gli scarti. Annunziata avverte che la scorciatoia, comoda a mano, può dare errori di arrotondamento con una calcolatrice quando i dati sono grandi e molto vicini fra loro: la differenza fra due numeri grandi e quasi uguali perde cifre significative. Per questo i programmi di calcolo usano di solito la definizione con gli scarti.

La formula ha anche una conseguenza: poiché la varianza è maggiore o uguale a zero, la media dei quadrati è sempre maggiore o uguale al quadrato della media, con l'uguaglianza soltanto quando tutti i dati sono uguali.

## Un'altra strada: i fattoriali {#fattoriali}

Ippolito chiede se la regola di Tartaglia si possa verificare anche senza contare gruppi. Annunziata scrive i due addendi con i fattoriali, per $1\le k\le n-1$:
$$\binom{n-1}{k-1}+\binom{n-1}{k}=\frac{(n-1)!}{(k-1)!\,(n-k)!}+\frac{(n-1)!}{k!\,(n-1-k)!}.$$
Per sommare le due frazioni serve il denominatore comune $k!\,(n-k)!$. Nella prima frazione si moltiplicano numeratore e denominatore per $k$, nella seconda per $n-k$:
$$\frac{(n-1)!\,k+(n-1)!\,(n-k)}{k!\,(n-k)!}=\frac{(n-1)!\,n}{k!\,(n-k)!}=\frac{n!}{k!\,(n-k)!}=\binom nk.$$
La verifica algebrica è corta e sicura, e lascia nascosto il motivo per cui la regola vale. La prova con i sassi lo mostra: ogni gruppo di $k$ sassi contiene il sasso segnato oppure no, e le due famiglie si contano separatamente. Annunziata osserva che le due strade si sostengono a vicenda: l'algebra controlla che il conteggio non abbia dimenticato casi, il conteggio spiega che cosa l'algebra sta dicendo.

## Che cosa resta {#bilancio}

Contare la stessa cosa in due modi è un metodo di dimostrazione: la simmetria dei coefficienti binomiali viene dal complemento, la regola di Tartaglia dalla divisione dei gruppi in due famiglie, la somma di una riga dal conteggio dei sottoinsiemi. Le stesse formule si ottengono con l'algebra dei fattoriali o dello sviluppo del binomio, e le prove con il conteggio ne spiegano il significato. La varianza è la media dei quadrati meno il quadrato della media, perché gli scarti dalla media sommano a zero; la scorciatoia va usata con prudenza quando i dati sono grandi e vicini. Prima di ripartire, la classe rimette i sassi nel sacchetto: sette sassi, $2^7=128$ sottoinsiemi possibili.

## Domande di controllo {#controllo}

::: esercizio Una riga del triangolo [avanzato]
Verifica la regola di Tartaglia per $n=6$ e $k=3$, e la somma della sesta riga.
>>> soluzione
$\binom63=20=\binom52+\binom53=10+10$. La riga è 1, 6, 15, 20, 15, 6, 1, con somma $64=2^6$.
:::

::: esercizio Sottoinsiemi con almeno un elemento [avanzato]
Quanti sottoinsiemi non vuoti ha un insieme di 10 elementi? Quanti hanno un numero pari di elementi?
>>> soluzione
I sottoinsiemi con almeno un elemento sono $2^{10}-1=1023$. Per i pari, lo sviluppo di $(1-1)^{10}=0$ mostra che le somme dei coefficienti di posto pari e di posto dispari sono uguali: ciascuna vale $2^{10}/2=512$, compreso l'insieme vuoto fra i pari.
:::

::: esercizio La scorciatoia [avanzato]
Calcola la varianza di 1, 2, 3, 4, 5 con la scorciatoia e controlla con gli scarti.
>>> soluzione
Media 3, media dei quadrati $55/5=11$, varianza $11-9=2$. Con gli scarti: $(4+1+0+1+4)/5=2$.
:::
