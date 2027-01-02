---
unit: matrici-e-determinanti-3
titolo: Calcolo di determinanti e inverse
sottotitolo: Sviluppo di Laplace, eliminazione, Gauss-Jordan e regola di Cramer
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Costo di due algoritmi per il determinante
Un programma calcola il determinante di una matrice $20\times 20$ sviluppandolo lungo la prima riga, come si impara nei primi esercizi. Un altro usa l'eliminazione. Il primo, su un calcolatore che esegue un miliardo di moltiplicazioni al secondo, impiegherebbe circa settantasette anni. Il secondo finisce in qualche milionesimo di secondo. Com'è possibile, se il risultato è lo stesso?
:::

Lo sviluppo sostituisce un determinante di ordine $20$ con venti di ordine $19$, ognuno di quelli con diciannove di ordine $18$, e così via: i pezzi si moltiplicano fino a $20!$, un numero di diciannove cifre. L'eliminazione trasforma invece la matrice, senza mai dividerla in copie. Conoscere più procedimenti serve a scegliere quello adatto: lo sviluppo è comodo con lettere e con molti zeri, l'eliminazione con i numeri.

## L'idea in parole {#idea}

::: idea Semplificare prima, calcolare dopo
Il determinante misura un volume, e certe mosse lo lasciano uguale: far scivolare una faccia di un parallelepipedo parallelamente a se stessa cambia la forma e conserva il volume. Con mosse di questo tipo si raddrizza il solido finché diventa una scatola, e il volume di una scatola è il prodotto dei suoi spigoli.
:::

Un mazzo di carte appoggiato su un tavolo occupa lo stesso volume quando lo si spinge di lato e diventa obliquo. La mossa $R_i\leftarrow R_i+kR_j$ è quella spinta, applicata alle righe di una matrice.

L'analogia ha due limiti.

- Un mazzo ha tre dimensioni. La stessa spinta funziona in ogni dimensione, dove nessuna immagine può accompagnarla.
- Un volume fisico è sempre positivo. Il determinante porta anche un segno, che cambia a ogni scambio di righe: chi dimentica di contarli sbaglia metà delle volte.

## L'esperimento guidato {#esperimento}

Per trovare un'inversa si affianca alla matrice l'identità e si eseguono le mosse sull'intera tabella. Quando a sinistra compare l'identità, a destra c'è l'inversa.

::: previsione Metodo di Gauss-Jordan
La tabella di partenza è $(A\mid I)$ con $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$. Quale numero comparirà in basso a destra, alla fine?
( ) $\tfrac13$, l'inverso di $3$.
(x) $2$
( ) $3$
( ) $1$, perché a destra c'era l'identità.
>>> esito
Il determinante di $A$ è $6-5=1$, e la formula per le matrici $2\times 2$ scambia gli elementi della diagonale: in basso a destra finisce il $2$. L'inversa è $\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$. Prendere gli inversi dei singoli numeri è un errore frequente, e basta un prodotto per accorgersene.
:::

::: laboratorio gauss
{"matrice":[[2,1,1,0],[5,3,0,1]],"termini":false}
---
Le prime due colonne sono $A$, le ultime due l'identità. Premi «Prossima mossa» fino alla forma ridotta e leggi l'inversa nelle ultime due colonne.
:::

Prova poi a rovinare la matrice: cambia il $3$ in $2{,}5$, così che la seconda riga sia due volte e mezzo la prima, e riparti. Alla prima mossa la parte sinistra della seconda riga si azzera del tutto, mentre a destra restano numeri diversi da zero. La tabella sta dicendo che nessuna scelta di incognite può produrre l'identità.

Il motivo per cui funziona è breve. Ogni mossa sulle righe equivale a moltiplicare a sinistra per una matrice. L'insieme delle mosse è quindi una matrice $M$, e la tabella finale è $(MA\mid MI)$. Se a sinistra si legge $MA=I$, allora $M$ è l'inversa, e a destra si legge proprio $M$. Il procedimento avvisa anche quando l'inversa manca: a sinistra compare una riga di zeri, e l'identità diventa irraggiungibile.

## Il formalismo {#formalismo}

::: definizione Cofattore
Sia $A$ una matrice $n\times n$. Il **minore** $M_{ij}$ è il determinante della matrice che resta togliendo la riga $i$ e la colonna $j$. Il **cofattore** è $C_{ij}=(-1)^{i+j}M_{ij}$.
:::

I segni formano una scacchiera che comincia con il più in alto a sinistra.

::: legge Sviluppo di Laplace
Per ogni riga $i$ si ha $\det A=a_{i1}C_{i1}+a_{i2}C_{i2}+\dots+a_{in}C_{in}$. La stessa formula vale lungo ogni colonna.
:::

La riga o la colonna si sceglie, e conviene quella con più zeri, perché ogni zero cancella un addendo intero.

::: lettura Sviluppo lungo la prima riga
{"w":440,"h":166,"items":[{"t":"circle","vuoto":true,"p":[30,50,15],"c":"force","parte":"a"},{"t":"rect","vuoto":true,"p":[50,66,68,82],"c":"accent","r":9,"parte":"m"},{"t":"circle","vuoto":true,"p":[216,50,15],"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[164,66,104,82],"c":"muted","r":9},{"t":"circle","vuoto":true,"p":[402,50,15],"c":"force3","parte":"c"},{"t":"rect","vuoto":true,"p":[314,66,68,82],"c":"muted","r":9},{"t":"text","p":[30,56],"s":"a","size":20,"i":true,"c":"force","parte":"a"},{"t":"text","p":[66,56],"s":"b","size":20,"i":true,"c":"muted"},{"t":"text","p":[102,56],"s":"c","size":20,"i":true,"c":"muted"},{"t":"text","p":[30,94],"s":"d","size":20,"i":true,"c":"muted"},{"t":"text","p":[66,94],"s":"e","size":20,"i":true,"c":"accent","parte":"m"},{"t":"text","p":[102,94],"s":"f","size":20,"i":true,"c":"accent","parte":"m"},{"t":"text","p":[30,132],"s":"g","size":20,"i":true,"c":"muted"},{"t":"text","p":[66,132],"s":"h","size":20,"i":true,"c":"accent","parte":"m"},{"t":"text","p":[102,132],"s":"i","size":20,"i":true,"c":"accent","parte":"m"},{"t":"text","p":[66,24],"s":"+","size":22,"c":"force","parte":"a"},{"t":"text","p":[180,56],"s":"a","size":20,"i":true,"c":"muted"},{"t":"text","p":[216,56],"s":"b","size":20,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[252,56],"s":"c","size":20,"i":true,"c":"muted"},{"t":"text","p":[180,94],"s":"d","size":20,"i":true,"c":"ax"},{"t":"text","p":[216,94],"s":"e","size":20,"i":true,"c":"muted"},{"t":"text","p":[252,94],"s":"f","size":20,"i":true,"c":"ax"},{"t":"text","p":[180,132],"s":"g","size":20,"i":true,"c":"ax"},{"t":"text","p":[216,132],"s":"h","size":20,"i":true,"c":"muted"},{"t":"text","p":[252,132],"s":"i","size":20,"i":true,"c":"ax"},{"t":"text","p":[216,24],"s":"−","size":22,"c":"force2","parte":"b"},{"t":"text","p":[330,56],"s":"a","size":20,"i":true,"c":"muted"},{"t":"text","p":[366,56],"s":"b","size":20,"i":true,"c":"muted"},{"t":"text","p":[402,56],"s":"c","size":20,"i":true,"c":"force3","parte":"c"},{"t":"text","p":[330,94],"s":"d","size":20,"i":true,"c":"ax"},{"t":"text","p":[366,94],"s":"e","size":20,"i":true,"c":"ax"},{"t":"text","p":[402,94],"s":"f","size":20,"i":true,"c":"muted"},{"t":"text","p":[330,132],"s":"g","size":20,"i":true,"c":"ax"},{"t":"text","p":[366,132],"s":"h","size":20,"i":true,"c":"ax"},{"t":"text","p":[402,132],"s":"i","size":20,"i":true,"c":"muted"},{"t":"text","p":[366,24],"s":"+","size":22,"c":"force3","parte":"c"}]}
---
$$\det A=\parte{a}{a}\,\parte{m}{(ei-fh)}-\parte{b}{b}\,(di-fg)+\parte{c}{c}\,(dh-eg)$$

[a] $a$ : il primo elemento della riga, con segno $+$
[m] $ei-fh$ : il suo minore: il determinante di ciò che resta togliendo la prima riga e la prima colonna
[b] $-b$ : il secondo elemento, con segno $-$ perché $1+2$ è dispari
[c] $c$ : il terzo elemento, di nuovo con segno $+$
:::

Con i numeri si usa l'eliminazione. Si porta $A$ in forma triangolare tenendo il conto degli scambi, e si moltiplicano i pivot:

$$\det A=(-1)^{s}\,p_1p_2\cdots p_n,\qquad s=\text{numero di scambi}.$$

| Metodo | Moltiplicazioni, ordine $n$ | $n=5$ | $n=20$ |
|---|---|---|---|
| sviluppo di Laplace | circa $n!$ | $120$ | $2{,}4\cdot 10^{18}$ |
| eliminazione | circa $\tfrac13n^3$ | circa $40$ | circa $2700$ |

::: legge Regola di Cramer
Se $\det A\neq 0$, la soluzione di $A\vect{x}=\vect{b}$ ha componenti $x_j=\dfrac{\det A_j}{\det A}$, dove $A_j$ si ottiene da $A$ sostituendo la colonna $j$ con $\vect{b}$.
:::

La regola di Cramer è elegante e lenta: chiede $n+1$ determinanti dove l'eliminazione risolve tutto con il lavoro di uno solo. Vale la pena di usarla con sistemi $2\times 2$, con coefficienti letterali, oppure quando interessa una sola incognita.

::: approfondimento Inversa esplicita e soluzione di sistemi
Per risolvere $A\vect{x}=\vect{b}$ viene spontaneo calcolare $A^{-1}$ e poi moltiplicare. Con i numeri conviene evitarlo: trovare l'inversa costa circa tre volte l'eliminazione, e gli arrotondamenti si accumulano di più. I programmi di calcolo hanno per questo una funzione apposita, che risolve il sistema senza passare per l'inversa. L'inversa resta utile nei ragionamenti, e quando interessano proprio i suoi elementi, per esempio per sapere quanto cambia ogni incognita al variare di ogni termine noto.
:::

## Le dimostrazioni {#dimostrazione}

**La regola di Cramer.** Sia $\vect{x}$ la soluzione, cioè $\vect{b}=x_1\vect{a}_1+\dots+x_n\vect{a}_n$, dove $\vect{a}_1,\dots,\vect{a}_n$ sono le colonne di $A$. Nella matrice $A_j$ la colonna $j$ è $\vect{b}$. Il determinante è lineare in quella colonna, quindi

$$\det A_j=\sum_{k=1}^{n}x_k\det(\vect{a}_1,\dots,\vect{a}_k,\dots,\vect{a}_n),$$

dove $\vect{a}_k$ sta al posto $j$. Se $k\neq j$ la colonna $\vect{a}_k$ compare due volte, e quel determinante è zero. Resta soltanto il termine con $k=j$, che vale $x_j\det A$. Dividendo per $\det A$ si ha la formula. $\square$

**Lo sviluppo lungo la prima riga, per $n=3$.** Il determinante è lineare nella prima riga, che è $a(1,0,0)+b(0,1,0)+c(0,0,1)$. Basta quindi conoscerlo quando la prima riga è una di queste tre. Con $(1,0,0)$ si azzerano, con mosse sulle altre righe, gli elementi della prima colonna sotto l'$1$: resta il determinante della parte $2\times 2$ in basso a destra, cioè $ei-fh$. Con $(0,1,0)$ si scambiano prima le prime due colonne, e il segno cambia: $-(di-fg)$. Con $(0,0,1)$ servono due scambi, e il segno torna positivo: $dh-eg$. Sommando con i coefficienti $a$, $b$, $c$ si trova la formula. $\square$

## Esempi svolti {#esempi}

::: esempio Determinante per sviluppo e per eliminazione
Calcolare $\det A$ con $A=\begin{pmatrix}2&0&1\\1&3&-1\\4&2&5\end{pmatrix}$.

**Con lo sviluppo.** Lungo la prima riga, dove c'è uno zero: $2(3\cdot 5-(-1)\cdot 2)-0+1(1\cdot 2-3\cdot 4)=2\cdot 17-10=24$.

**Con le mosse.** Si scambiano le prime due righe, e il segno cambia. Poi $R_2\leftarrow R_2-2R_1$ dà $(0,-6,3)$ e $R_3\leftarrow R_3-4R_1$ dà $(0,-10,9)$. Con $R_3\leftarrow R_3-\tfrac53R_2$ l'ultima riga è $(0,0,4)$.

**Il prodotto dei pivot.** $-(1\cdot(-6)\cdot 4)=24$. I due conti si confermano a vicenda.
:::

::: esempio Inversa di una matrice di ordine tre
Invertire $A=\begin{pmatrix}1&1&0\\0&1&1\\1&0&2\end{pmatrix}$ con il metodo di Gauss-Jordan.

**La discesa.** Si parte da $(A\mid I)$. Con $R_3\leftarrow R_3-R_1$ e poi $R_3\leftarrow R_3+R_2$:

$$\left(\begin{array}{rrr|rrr}1&1&0&1&0&0\\0&1&1&0&1&0\\0&0&3&-1&1&1\end{array}\right).$$

**La risalita.** $R_3\leftarrow\tfrac13R_3$, poi $R_2\leftarrow R_2-R_3$, poi $R_1\leftarrow R_1-R_2$. A destra resta

$$A^{-1}=\frac13\begin{pmatrix}2&-2&1\\1&2&-1\\-1&1&1\end{pmatrix}.$$

**Il controllo.** Prima riga di $A$ per le tre colonne: $\tfrac13(2+1,\;-2+2,\;1-1)=(1,0,0)$. Le altre due righe tornano allo stesso modo. Il determinante è il prodotto dei pivot, $1\cdot 1\cdot 3=3$, e spiega il denominatore.
:::

::: esempio Regola di Cramer con parametri
Un partitore elettrico dà il sistema $(R_1+R_2)i_1-R_2i_2=E$, $-R_2i_1+(R_2+R_3)i_2=0$. Interessa soltanto la corrente $i_2$.

**Il determinante.** $(R_1+R_2)(R_2+R_3)-R_2^2=R_1R_2+R_1R_3+R_2R_3$. È una somma di prodotti di resistenze, quindi è sempre positivo: il circuito ha una soluzione unica qualunque siano i valori.

**Cramer sulla seconda colonna.** $\det A_2=(R_1+R_2)\cdot 0-E\cdot(-R_2)=ER_2$, quindi

$$i_2=\frac{E\,R_2}{R_1R_2+R_1R_3+R_2R_3}.$$

**La lettura.** Con le lettere la formula dice più di un numero. Se $R_2=0$ la corrente $i_2$ si annulla, perché il ramo centrale è un corto circuito; se $R_2$ diventa enorme resta $i_2\approx E/(R_1+R_3)$, la corrente di due resistenze in serie. Qui Cramer è lo strumento giusto: poche incognite, lettere al posto dei numeri, una sola risposta cercata.
:::

Il programma confronta i due metodi contando le moltiplicazioni.

```python Due metodi, due costi
from fractions import Fraction

conta = 0

def laplace(A):
    global conta
    if len(A) == 1:
        return A[0][0]
    totale = 0
    for j, a in enumerate(A[0]):
        minore = [r[:j] + r[j + 1:] for r in A[1:]]
        totale += (-1) ** j * a * laplace(minore)
        conta += 1
    return totale

def eliminazione(A):
    global conta
    A, det = [[Fraction(x) for x in r] for r in A], Fraction(1)
    for k in range(len(A)):
        p = next((i for i in range(k, len(A)) if A[i][k]), None)
        if p is None:
            return 0
        if p != k:
            A[k], A[p], det = A[p], A[k], -det      # uno scambio, un cambio di segno
        det *= A[k][k]
        for i in range(k + 1, len(A)):
            m = A[i][k] / A[k][k]
            for j in range(k + 1, len(A)):
                A[i][j] -= m * A[k][j]
                conta += 1
    return det

for n in (3, 6, 8):
    M = [[(i * j + i + 2) % 7 + (i == j) for j in range(n)] for i in range(n)]
    conta = 0; a = laplace(M); ca = conta
    conta = 0; b = eliminazione(M); cb = conta
    print(n, a == b, ca, cb)
>>> uscita
3 True 9 5
6 True 1236 55
8 True 69280 140
```

## Gli errori tipici {#errori}

::: errore Segni dei cofattori
Nello sviluppo lungo la prima riga il secondo addendo ha il segno meno. Sommando i tre prodotti con segno più, per la matrice identica con le prime due righe scambiate si trova $1$ al posto di $-1$.
:::

::: errore Regola di Sarrus oltre l'ordine tre
Lo schema con le diagonali, che si ripete copiando le prime due colonne, vale soltanto per le matrici $3\times 3$. Per una $4\times 4$ gli addendi sono $24$, e le diagonali ne danno $8$.
:::

::: errore Riga moltiplicata senza compensazione
Per evitare le frazioni si scrive spesso $R_2\leftarrow 3R_2-R_1$. La mossa è lecita per risolvere un sistema, mentre il determinante si moltiplica per $3$, e alla fine bisogna dividere. La mossa neutra è $R_2\leftarrow R_2-kR_1$.
:::

## Esercizi {#esercizi}

::: esercizio Scelta della riga per lo sviluppo [base]
Calcola $\det\begin{pmatrix}4&7&-2\\0&3&0\\1&5&6\end{pmatrix}$.
>>> soluzione
**La scelta.** La seconda riga ha due zeri: resta un solo addendo.
---
**Il segno.** Il $3$ sta nel posto $(2,2)$, e $2+2$ è pari: segno $+$.
---
**Il conto.** $3\,(4\cdot 6-(-2)\cdot 1)=3\cdot 26=78$.
:::

::: esercizio Regola di Cramer in due incognite [base]
Risolvi con la regola di Cramer $3x+2y=7$, $x-4y=-7$.
>>> soluzione
**Il denominatore.** $\det A=3\cdot(-4)-2\cdot 1=-14$.
---
**I numeratori.** $\det A_1=7\cdot(-4)-2\cdot(-7)=-14$ e $\det A_2=3\cdot(-7)-7\cdot 1=-28$.
---
**La soluzione.** $x=1$, $y=2$. Controllo: $3+4=7$ e $1-8=-7$.
:::

::: esercizio Determinante di ordine quattro [medio]
Calcola $\det\begin{pmatrix}1&2&0&1\\2&4&1&1\\0&1&3&2\\1&2&1&4\end{pmatrix}$ con l'eliminazione.
>>> soluzione
**Prima colonna.** $R_2\leftarrow R_2-2R_1$ dà $(0,0,1,-1)$, $R_4\leftarrow R_4-R_1$ dà $(0,0,1,3)$.
---
**Uno scambio.** Nella seconda colonna il pivot sta nella terza riga: scambiando la seconda e la terza il segno cambia. Le righe ora sono $(1,2,0,1)$, $(0,1,3,2)$, $(0,0,1,-1)$, $(0,0,1,3)$.
---
**L'ultima mossa.** $R_4\leftarrow R_4-R_3$ dà $(0,0,0,4)$.
---
**Il risultato.** Pivot $1$, $1$, $1$, $4$ e uno scambio: $\det=-4$.
:::

::: esercizio Inversa di una matrice con parametro [medio]
Per quali $t$ la matrice $A=\begin{pmatrix}1&t\\t&1\end{pmatrix}$ è invertibile? Scrivi l'inversa e spiega che cosa succede quando $t$ si avvicina a $1$.
>>> soluzione
**La condizione.** $\det A=1-t^2$, diverso da zero per $t\neq\pm 1$.
---
**L'inversa.** $A^{-1}=\dfrac{1}{1-t^2}\begin{pmatrix}1&-t\\-t&1\end{pmatrix}$.
---
**Vicino a $1$.** Per $t=0{,}99$ il fattore davanti è circa $50$: un piccolo errore sui termini noti viene ingrandito. Il sistema è ancora risolubile, e si dice **mal condizionato**.
:::

::: esercizio Determinante di una matrice tridiagonale [avanzato]
Sia $D_n$ il determinante della matrice $n\times n$ con $2$ sulla diagonale, $-1$ subito sopra e subito sotto, $0$ altrove. Trova una relazione fra $D_n$, $D_{n-1}$, $D_{n-2}$ e calcola $D_n$.
>>> soluzione
**I primi valori.** $D_1=2$ e $D_2=4-1=3$.
---
**Lo sviluppo.** Lungo la prima riga: $D_n=2D_{n-1}-(-1)M_{12}$. Il minore $M_{12}$ ha la prima colonna $(-1,0,\dots,0)$, quindi vale $-D_{n-2}$. Ne segue $D_n=2D_{n-1}-D_{n-2}$.
---
**La successione.** $D_3=6-2=4$, $D_4=8-3=5$. La relazione dice che le differenze $D_n-D_{n-1}$ sono tutte uguali, qui a $1$, quindi $D_n=n+1$.
---
**Il senso.** Questa matrice descrive una fila di masse collegate da molle uguali. È invertibile per ogni $n$: ogni forza applicata produce una e una sola posizione di equilibrio.
:::

## Hai capito? {#domande}

::: domanda Scelta del metodo per matrici grandi
Serve il determinante di una matrice $50\times 50$ di numeri decimali. Come conviene calcolarlo?
( ) Con lo sviluppo lungo la riga che ha più zeri. | Anche con qualche zero il numero di addendi resta enorme: $50!$ ha $65$ cifre.
(x) Con l'eliminazione, moltiplicando i pivot. | Bastano circa $\tfrac13\cdot 50^3\approx 42\,000$ moltiplicazioni.
( ) Con la regola di Cramer. | Cramer serve per i sistemi e chiede a sua volta di calcolare determinanti.
:::

::: domanda Segno del determinante e scambi di righe
Nell'eliminazione sono serviti tre scambi, e i pivot sono $2$, $-1$, $3$. Quanto vale il determinante?
( ) $-6$ | È il prodotto dei pivot. Tre scambi cambiano segno tre volte, quindi una volta in tutto.
(x) $6$ | $(-1)^3\cdot 2\cdot(-1)\cdot 3=6$.
( ) $4$ | I pivot si moltiplicano; $4$ è la loro somma.
:::

::: domanda Riduzione di una matrice singolare
Riducendo $(A\mid I)$ a sinistra compare una riga di zeri. Che cosa significa?
( ) Che c'è stato un errore di calcolo. | Può succedere senza alcun errore: è il modo in cui il procedimento segnala un rango minore di $n$.
( ) Che l'inversa ha una riga di zeri. | Una matrice con una riga nulla ha determinante zero, e l'inversa di una matrice è sempre invertibile.
(x) Che $A$ è priva di inversa. | Le mosse conservano il rango. Con una riga nulla il rango è minore di $n$, e a sinistra l'identità è irraggiungibile.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Lo sviluppo di Laplace conviene con lettere, matrici piccole e molti zeri.
- Con i numeri si triangolarizza: il determinante è il prodotto dei pivot, con un segno per ogni scambio.
- L'inversa si trova riducendo $(A\mid I)$ a $(I\mid A^{-1})$.
- La regola di Cramer serve per ragionare; per calcolare si usa l'eliminazione.
- Ogni risultato si controlla: $AA^{-1}=I$, oppure il determinante in due modi.
:::

**Prima di questa lezione**: [Prodotto, inversa, determinante](unit:matrici-e-determinanti-2) e [Algoritmo di eliminazione di Gauss](unit:sistemi-lineari-3).

**Dopo questa lezione**: [Aree, orientamento e cifrario di Hill](unit:matrici-e-determinanti-4).

**Per approfondire**: G. Golub e C. Van Loan, *Matrix Computations*, sul costo dei procedimenti; C. Meyer, *Matrix Analysis and Applied Linear Algebra*, il capitolo sui determinanti.
