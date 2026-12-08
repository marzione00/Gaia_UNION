---
id: m18
titolo: Problemi
sottotitolo: Quindici problemi su tre livelli, dalla riduzione dei monomi ai prodotti notevoli, dalla scomposizione alla regola di Ruffini, dalle frazioni algebriche alla molteplicità degli zeri, con un profilo misurato nella zona del pianeta
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: monomi e grado; monomi simili e riduzione; polinomi e grado; operazioni fra monomi e polinomi; proprietà distributiva; prodotti notevoli; raccoglimento totale e parziale; scomposizione con i prodotti notevoli; trinomio di secondo grado; divisione fra polinomi; teorema del resto; regola di Ruffini; radici razionali di un polinomio; frazioni algebriche e dominio; operazioni fra frazioni algebriche; zeri e molteplicità; legge di annullamento del prodotto; identità e verifica per sviluppo
fonti: Matematica di base, dispensa del corso, capitolo «Algebra», paragrafi «Ripasso e collegamenti» e «Quesiti a scelta multipla»; problemi originali scritti per questo pianeta
c-dmax: 0.01*17.5^2
---
## I dati {#dati}

Un problema usa il modello del profilo della Scaturigo Rinmi, nella zona di {{colonia}}: lungo un diametro, a distanza $x$ metri dal bordo occidentale, la profondità vale circa $0{,}01\,x(35-x)$ metri, per $0\le x\le35$. Gli altri problemi non richiedono dati esterni.

## Come verificare un risultato {#verifica}

In algebra ogni risultato porta con sé il proprio controllo. Una scomposizione si verifica sviluppando il prodotto; un quoziente di Ruffini si verifica moltiplicando per il divisore e aggiungendo il resto; uno zero si verifica sostituendolo. Un controllo numerico con un valore come 2 o 3, evitando 0 e 1, scopre quasi sempre un errore di segno o un doppio prodotto dimenticato; per un'identità di grado $n$, $n+1$ valori distinti la dimostrano. Per una frazione algebrica, il dominio va scritto prima di semplificare e confrontato con la risposta finale.

## Livello base {#base}

::: esercizio Ridurre e classificare [base]
Riduci $4a^2b-3ab^2+2a^2b-ab^2$ e indicane il grado complessivo.
>>> soluzione
I termini simili sono $4a^2b$ e $2a^2b$, che danno $6a^2b$, e $-3ab^2$ e $-ab^2$, che danno $-4ab^2$. Il risultato è $6a^2b-4ab^2$, e ciascun termine ha grado 3: il polinomio è di terzo grado. Chi somma $a^2b$ con $ab^2$ tratta come simili due monomi con parti letterali diverse.
:::

::: esercizio Due prodotti [base]
Sviluppa $(3x-2)(x+4)$ e $(2x+5)^2$.
>>> soluzione
$(3x-2)(x+4)=3x^2+12x-2x-8=3x^2+10x-8$. $(2x+5)^2=4x^2+20x+25$: il doppio prodotto è $2\cdot2x\cdot5$. Il controllo con $x=2$ dà $4\cdot6=24$ contro $12+20-8=24$, e $81$ contro $16+40+25=81$.
:::

::: esercizio Due scomposizioni [base]
Scomponi $5x^2-20$ e $x^2+10x+25$.
>>> soluzione
$5x^2-20=5(x^2-4)=5(x-2)(x+2)$: prima il raccoglimento, poi la differenza di quadrati. $x^2+10x+25=(x+5)^2$, perché 25 e $x^2$ sono quadrati e $10x=2\cdot x\cdot5$.
:::

::: esercizio Valutare con Ruffini [base]
Calcola $P(2)$ per $P(x)=x^3-2x^2+3x-4$ con lo schema di Ruffini, e confronta con la sostituzione diretta.
>>> soluzione
La riga delle somme è 1, 0, 3, 2: il resto, 2, è $P(2)$. Direttamente: $8-8+6-4=2$. Il quoziente della divisione per $x-2$ è $x^2+3$, e infatti $(x-2)(x^2+3)+2$ ricostruisce $P(x)$.
:::

::: esercizio Semplificare con il dominio [base]
Semplifica $\dfrac{x^2-1}{x^2+x}$.
>>> soluzione
Il denominatore è $x(x+1)$, e il dominio esclude 0 e $-1$. Il numeratore è $(x-1)(x+1)$, e cancellando il fattore comune si ottiene $\frac{x-1}{x}$ con $x\neq0$ e $x\neq-1$. La seconda condizione va conservata anche se il fattore è sparito.
:::

## Livello medio {#medio}

::: esercizio Separare il termine centrale [medio]
Scomponi $2x^2-7x+3$.
>>> soluzione
Si cercano due numeri con somma $-7$ e prodotto $2\cdot3=6$: sono $-1$ e $-6$. Allora $2x^2-x-6x+3=x(2x-1)-3(2x-1)=(x-3)(2x-1)$. Gli zeri sono 3 e $\tfrac12$.
:::

::: esercizio Il resto senza divisione [medio]
Trova il resto della divisione di $x^5-3x+1$ per $x-2$.
>>> soluzione
Per il teorema del resto è $P(2)=32-6+1=27$. Chi sostituisce $x=-2$ confonde il divisore $x-2$ con $x+2$.
:::

::: esercizio Gli zeri razionali [medio]
Scomponi $x^3-7x+6$.
>>> soluzione
I candidati sono $\pm1,\pm2,\pm3,\pm6$. $P(1)=1-7+6=0$. Ruffini con 1, con i coefficienti 1, 0, −7, 6, dà il quoziente $x^2+x-6=(x+3)(x-2)$. Quindi $x^3-7x+6=(x-1)(x-2)(x+3)$. Dimenticare il coefficiente nullo di $x^2$ produrrebbe un quoziente sbagliato.
:::

::: esercizio Una differenza di frazioni [medio]
Calcola $\dfrac{1}{x-1}-\dfrac{1}{x+1}$ e indica il dominio.
>>> soluzione
Il dominio esclude 1 e $-1$. Il denominatore comune è $(x-1)(x+1)=x^2-1$, e il numeratore è $(x+1)-(x-1)=2$: il risultato è $\frac{2}{x^2-1}$. Il segno meno davanti alla seconda frazione cambia il segno di tutto il suo numeratore, e chi scrive $x+1-x-1$ trova zero.
:::

::: esercizio Un'identità con il triangolo [medio]
Sviluppa $(x+2)^4$ con il triangolo di Tartaglia e controlla con $x=1$.
>>> soluzione
I coefficienti sono 1, 4, 6, 4, 1, e le potenze di 2 sono 1, 2, 4, 8, 16: $x^4+8x^3+24x^2+32x+16$. Con $x=1$: $3^4=81$ e $1+8+24+32+16=81$.
:::

## Livello avanzato {#avanzato}

::: esercizio Una differenza di cubi di binomi [avanzato]
Dimostra che $(a+b)^3-(a-b)^3=2b(3a^2+b^2)$.
>>> soluzione
$(a+b)^3=a^3+3a^2b+3ab^2+b^3$ e $(a-b)^3=a^3-3a^2b+3ab^2-b^3$. Nella differenza si cancellano $a^3$ e $3ab^2$, e restano $6a^2b+2b^3=2b(3a^2+b^2)$. Il raccoglimento finale di $2b$ mostra che la differenza è nulla quando $b=0$, come deve essere.
:::

::: esercizio Il parametro giusto [avanzato]
Per quale valore di $k$ il polinomio $x^3+kx^2-4x+4$ è divisibile per $x-2$?
>>> soluzione
Per il teorema di Ruffini serve $P(2)=0$: $8+4k-8+4=0$, cioè $4k=-4$ e $k=-1$. Con $k=-1$ il quoziente è $x^2+x-2=(x+2)(x-1)$, e il polinomio è $(x-2)(x+2)(x-1)$.
:::

::: esercizio Tre valori, un polinomio [avanzato]
Un polinomio di grado al più 2 vale 1 in 0, 3 in 1 e 7 in 2. Trovalo, e spiega perché è unico.
>>> soluzione
Con $ax^2+bx+c$: $c=1$, $a+b=2$, $4a+2b=6$; quindi $a=1$, $b=1$ e il polinomio è $x^2+x+1$. È unico per il principio di identità: un altro polinomio di grado al più 2 con gli stessi tre valori differirebbe dal primo per un polinomio di grado al più 2 con tre zeri, cioè per il polinomio nullo.
:::

::: esercizio La profondità della sorgente [avanzato]
Con il modello della Scaturigo Rinmi, trova il punto più profondo e la profondità massima, scrivendo il polinomio in forma completata.
>>> soluzione
$0{,}01x(35-x)=0{,}01(35x-x^2)=-0{,}01\big((x-17{,}5)^2-306{,}25\big)$, perché $(x-17{,}5)^2=x^2-35x+306{,}25$. Il quadrato è minimo, e nullo, per $x=17{,}5$: la profondità massima è $0{,}01\cdot306{,}25\approx{{dmax|2}}$ metri, al centro della conca, come suggerisce la simmetria del prodotto $x(35-x)$.
:::

::: esercizio Il segno e la molteplicità [avanzato]
Studia il segno di $P(x)=(x-1)^3(x+2)^2$.
>>> soluzione
Il fattore $(x+2)^2$ non è mai negativo e si annulla soltanto in $-2$; il fattore $(x-1)^3$ ha il segno di $x-1$. Quindi $P(x)<0$ per $x<1$ con $x\neq-2$, $P(x)=0$ in $-2$ e in 1, $P(x)>0$ per $x>1$. Lo zero $-2$, di molteplicità pari, lascia invariato il segno; lo zero 1, di molteplicità dispari, lo cambia.
:::
