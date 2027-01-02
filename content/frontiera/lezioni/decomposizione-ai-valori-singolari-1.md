---
unit: decomposizione-ai-valori-singolari-1
titolo: Valori e vettori singolari
sottotitolo: Ogni matrice allunga lungo direzioni perpendicolari e poi ruota
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Direzione di massimo allungamento
Uno scorrimento inclina le figure senza cambiarne l'area. Alcune frecce si allungano, altre si accorciano. Lo scorrimento non è una matrice simmetrica, e il teorema spettrale tace. Esistono comunque due direzioni speciali, e in che cosa sono speciali?
:::

Gli autovettori qui deludono: lo scorrimento $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ ne ha una sola direzione, e una matrice rettangolare ne è del tutto priva, perché l'arrivo e la partenza sono spazi diversi. Conviene cambiare domanda. Invece di cercare frecce che mantengono la propria direzione, si cercano frecce perpendicolari che restano perpendicolari dopo la trasformazione. Queste esistono sempre, per ogni matrice, e portano alla scomposizione più utile di tutta l'algebra lineare.

## L'idea in parole {#idea}

::: idea Ruotare, allungare, ruotare
Una matrice trasforma il cerchio di raggio uno in un'ellisse. Gli assi dell'ellisse sono perpendicolari, e vengono da due frecce del cerchio che erano anch'esse perpendicolari. Qualunque matrice fa quindi tre cose semplici, una dopo l'altra: gira il cerchio in modo da portare quelle due frecce sugli assi, allunga o accorcia lungo gli assi, gira il risultato nella posizione finale. Le due lunghezze dell'ellisse dicono quanto la matrice è capace di ingrandire e di schiacciare.
:::

Un fornaio che schiaccia una pallina di impasto con il mattarello ottiene un ovale. La pallina era uguale da ogni parte; l'ovale ha una direzione lunga e una corta, decise da come è stato mosso il mattarello.

L'analogia ha due limiti.

- L'impasto si allarga in modo irregolare. Una matrice trasforma il cerchio in un'ellisse esatta, oppure in un segmento o in un punto.
- Guardando l'ovale si vedono gli assi e si ignora da quali punti della pallina provengano. La matrice conserva questa informazione, ed è metà della scomposizione.

## L'esperimento guidato {#esperimento}

::: previsione Immagine del cerchio sotto uno scorrimento
Lo scorrimento $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ conserva le aree. Che cosa diventa il cerchio di raggio uno?
( ) Un cerchio, perché l'area è la stessa.
(x) Un'ellisse, con i semiassi che hanno prodotto $1$.
( ) Un'ellisse con i semiassi lungo $x$ e lungo $y$.
( ) Una figura con due punte, a forma di foglia.
>>> esito
L'area di un'ellisse è $\pi$ per il prodotto dei semiassi, e deve restare $\pi$: il prodotto è $1$. I semiassi sono circa $1{,}618$ e $0{,}618$, il rapporto aureo e il suo inverso, e gli assi sono inclinati. In generale il prodotto dei due semiassi è $|\det A|$.
:::

::: laboratorio trasformazioni
{"vista":"assi","matrice":[[1,1],[0,1]],"angolo":10}
---
A sinistra due frecce perpendicolari sul cerchio, a destra le loro immagini sull'ellisse. Gira la coppia finché anche le immagini formano un angolo retto, e leggi le due lunghezze.
:::

L'angolo retto a destra compare a circa $58°$, e in quel momento una delle due immagini è l'asse lungo dell'ellisse, l'altra l'asse corto. Le due richieste, «immagini perpendicolari» e «allungamento massimo», individuano la stessa coppia: è il fatto centrale della lezione. Prova poi una matrice simmetrica, per esempio $\begin{pmatrix}2&1\\1&2\end{pmatrix}$: le frecce speciali puntano nella stessa direzione delle loro immagini, e si ritrovano gli autovettori.

## Il formalismo {#formalismo}

::: definizione Valori e vettori singolari
Sia $A$ una matrice $m\times n$. Un numero $\sigma\ge 0$ è un **valore singolare** di $A$ se esistono due vettori di lunghezza uno, $\vect{v}$ in $\mathbb{R}^n$ e $\vect{u}$ in $\mathbb{R}^m$, con $A\vect{v}=\sigma\vect{u}$ e $A^{\mathsf T}\vect{u}=\sigma\vect{v}$. I due vettori si dicono **singolari**, destro e sinistro.
:::

Il vettore destro $\vect{v}$ sta sul cerchio di partenza, il sinistro $\vect{u}$ indica la direzione dell'asse di arrivo, $\sigma$ è la lunghezza del semiasse. L'ordine tradizionale è dal più grande al più piccolo: $\sigma_1\ge\sigma_2\ge\dots\ge 0$.

::: lettura Due frecce sul cerchio, due assi dell'ellisse
{"w":460,"h":212,"items":[{"t":"line","p":[10.1,118,161.9,118],"c":"muted","w":1},{"t":"line","p":[86,191.6,86,44.4],"c":"muted","w":1},{"t":"line","p":[230,118,418.6,118],"c":"muted","w":1},{"t":"line","p":[322,191.6,322,44.4],"c":"muted","w":1},{"t":"poly","pts":[[132.0,118.0],[131.8,114.0],[131.3,110.0],[130.4,106.1],[129.2,102.3],[127.7,98.6],[125.8,95.0],[123.7,91.6],[121.2,88.4],[118.5,85.5],[115.6,82.8],[112.4,80.3],[109.0,78.2],[105.4,76.3],[101.7,74.8],[97.9,73.6],[94.0,72.7],[90.0,72.2],[86.0,72.0],[82.0,72.2],[78.0,72.7],[74.1,73.6],[70.3,74.8],[66.6,76.3],[63.0,78.2],[59.6,80.3],[56.4,82.8],[53.5,85.5],[50.8,88.4],[48.3,91.6],[46.2,95.0],[44.3,98.6],[42.8,102.3],[41.6,106.1],[40.7,110.0],[40.2,114.0],[40.0,118.0],[40.2,122.0],[40.7,126.0],[41.6,129.9],[42.8,133.7],[44.3,137.4],[46.2,141.0],[48.3,144.4],[50.8,147.6],[53.5,150.5],[56.4,153.2],[59.6,155.7],[63.0,157.8],[66.6,159.7],[70.3,161.2],[74.1,162.4],[78.0,163.3],[82.0,163.8],[86.0,164.0],[90.0,163.8],[94.0,163.3],[97.9,162.4],[101.7,161.2],[105.4,159.7],[109.0,157.8],[112.4,155.7],[115.6,153.2],[118.5,150.5],[121.2,147.6],[123.7,144.4],[125.8,141.0],[127.7,137.4],[129.2,133.7],[130.4,129.9],[131.3,126.0],[131.8,122.0]],"close":true,"c":"ax","w":2},{"t":"poly","pts":[[368.0,118.0],[371.8,114.0],[375.3,110.0],[378.3,106.1],[381.0,102.3],[383.1,98.6],[384.8,95.0],[386.1,91.6],[386.8,88.4],[387.1,85.5],[386.8,82.8],[386.1,80.3],[384.8,78.2],[383.1,76.3],[381.0,74.8],[378.3,73.6],[375.3,72.7],[371.8,72.2],[368.0,72.0],[363.8,72.2],[359.3,72.7],[354.5,73.6],[349.5,74.8],[344.2,76.3],[338.8,78.2],[333.3,80.3],[327.7,82.8],[322.0,85.5],[316.3,88.4],[310.7,91.6],[305.2,95.0],[299.8,98.6],[294.5,102.3],[289.5,106.1],[284.7,110.0],[280.2,114.0],[276.0,118.0],[272.2,122.0],[268.7,126.0],[265.7,129.9],[263.0,133.7],[260.9,137.4],[259.2,141.0],[257.9,144.4],[257.2,147.6],[256.9,150.5],[257.2,153.2],[257.9,155.7],[259.2,157.8],[260.9,159.7],[263.0,161.2],[265.7,162.4],[268.7,163.3],[272.2,163.8],[276.0,164.0],[280.2,163.8],[284.7,163.3],[289.5,162.4],[294.5,161.2],[299.8,159.7],[305.2,157.8],[310.7,155.7],[316.3,153.2],[322.0,150.5],[327.7,147.6],[333.3,144.4],[338.8,141.0],[344.2,137.4],[349.5,133.7],[354.5,129.9],[359.3,126.0],[363.8,122.0]],"close":true,"c":"ax","w":2},{"t":"arrow","p":[86,118,110.2,78.9],"c":"force","w":3.2,"parte":"v"},{"t":"arrow","p":[86,118,125.1,142.2],"c":"force2","w":3.2,"parte":"w"},{"t":"arrow","p":[322,118,385.3,78.9],"c":"force","w":3.2,"parte":"u"},{"t":"arrow","p":[322,118,336.9,142.2],"c":"force2","w":3.2,"parte":"z"},{"t":"text","p":[114.2,68.9],"s":"v₁","size":17,"i":true,"c":"force","parte":"v"},{"t":"text","p":[142.1,150.2],"s":"v₂","size":17,"i":true,"c":"force2","parte":"w"},{"t":"text","p":[413.3,74.9],"s":"σ₁ u₁","size":17,"i":true,"c":"force","parte":"s"},{"t":"text","p":[362.9,158.2],"s":"σ₂ u₂","size":17,"i":true,"c":"force2","parte":"s"},{"t":"arrow","p":[176,66,232,66],"c":"accent","w":2.8},{"t":"text","p":[204,54],"s":"A","size":19,"i":true,"c":"accent"}]}
---
$$A\,\parte{v}{\vect{v}_1}=\parte{s}{\sigma_1}\,\parte{u}{\vect{u}_1},\qquad A\,\parte{w}{\vect{v}_2}=\parte{s}{\sigma_2}\,\parte{z}{\vect{u}_2}$$

[v] $\vect{v}_1$ : la freccia del cerchio che viene allungata di più
[w] $\vect{v}_2$ : quella perpendicolare, che viene allungata di meno
[u] $\vect{u}_1$ : la direzione dell'asse lungo
[z] $\vect{u}_2$ : la direzione dell'asse corto
[s] $\sigma_1,\sigma_2$ : le lunghezze dei due semiassi
:::

La definizione vale senza cambiamenti in ogni dimensione. Una matrice $3\times 3$ trasforma la sfera in un ellissoide con tre semiassi; una $1000\times 20$ porta la sfera di uno spazio a venti dimensioni in un ellissoide che ne ha al massimo venti, immerso in uno spazio che ne ha mille. Nessuno può disegnarlo, e i suoi semiassi si calcolano come nel piano.

I valori singolari si calcolano passando per una matrice simmetrica già incontrata, quella delle equazioni normali.

::: legge Relazione con gli autovalori di $A^{\mathsf T}A$
I vettori singolari destri sono gli autovettori di $A^{\mathsf T}A$, e i valori singolari sono le radici quadrate dei suoi autovalori: $\sigma_i=\sqrt{\lambda_i(A^{\mathsf T}A)}$. Inoltre $\sigma_1$ è il massimo di $\lVert A\vect{x}\rVert$ sui vettori di lunghezza uno.
:::

Il massimo allungamento $\sigma_1$ si chiama **norma** della matrice e si scrive $\lVert A\rVert$. Vale sempre $\lVert A\vect{x}\rVert\le\sigma_1\lVert\vect{x}\rVert$, e questo limite serve ogni volta che si vuole sapere quanto un errore possa crescere attraversando un calcolo.

| | Autovalori | Valori singolari |
|---|---|---|
| per quali matrici | quadrate | tutte |
| esistono sempre? | possono essere complessi, o mancare gli autovettori | sempre, reali e mai negativi |
| che cosa descrivono | direzioni che restano se stesse | allungamento massimo e minimo |
| utili per | applicare la matrice molte volte | capire che cosa fa una volta |
| se $A$ è simmetrica | $\lambda_i$ | $|\lambda_i|$ |

::: approfondimento Crescita transitoria e autovalori
Autovalori e valori singolari possono raccontare storie opposte. La matrice $\begin{pmatrix}0{,}5&10\\0&0{,}5\end{pmatrix}$ ha un solo autovalore, $0{,}5$: applicandola cento volte ogni vettore svanisce. Eppure il suo primo valore singolare supera $10$, quindi al primo passo una freccia può diventare dieci volte più lunga. Un sistema può dunque essere stabile a lungo andare e pericoloso subito, come un'influenza che passa da sola dopo una febbre altissima. Chi progetta ponti, aerei o reti elettriche guarda entrambe le liste.
:::

## Le dimostrazioni {#dimostrazione}

**La coppia speciale esiste.** $A^{\mathsf T}A$ è simmetrica, e $\vect{x}^{\mathsf T}A^{\mathsf T}A\vect{x}=\lVert A\vect{x}\rVert^2\ge 0$: è semidefinita positiva. Per il teorema spettrale ha una base ortonormale di autovettori $\vect{v}_1,\dots,\vect{v}_n$, con autovalori $\lambda_1\ge\dots\ge\lambda_n\ge 0$.

**Le immagini sono perpendicolari.** $(A\vect{v}_i)\cdot(A\vect{v}_j)=\vect{v}_i^{\mathsf T}A^{\mathsf T}A\vect{v}_j=\lambda_j\,\vect{v}_i\cdot\vect{v}_j$. Per $i\neq j$ è zero; per $i=j$ dà $\lVert A\vect{v}_i\rVert^2=\lambda_i$.

**Le due uguaglianze della definizione.** Poniamo $\sigma_i=\sqrt{\lambda_i}$ e, se $\sigma_i>0$, $\vect{u}_i=\tfrac1{\sigma_i}A\vect{v}_i$, che ha lunghezza uno. Allora $A\vect{v}_i=\sigma_i\vect{u}_i$, e $A^{\mathsf T}\vect{u}_i=\tfrac1{\sigma_i}A^{\mathsf T}A\vect{v}_i=\tfrac{\lambda_i}{\sigma_i}\vect{v}_i=\sigma_i\vect{v}_i$. $\square$

**Il cerchio diventa un'ellisse.** Sia $\vect{x}=\cos t\,\vect{v}_1+\sin t\,\vect{v}_2$ un punto del cerchio, con $n=2$. L'immagine è $\sigma_1\cos t\,\vect{u}_1+\sigma_2\sin t\,\vect{u}_2$: le sue coordinate lungo gli assi perpendicolari $\vect{u}_1,\vect{u}_2$ soddisfano $\tfrac{X^2}{\sigma_1^2}+\tfrac{Y^2}{\sigma_2^2}=1$. $\square$

## Esempi svolti {#esempi}

::: esempio Valori singolari di uno scorrimento
Calcolare i valori singolari di $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$.

**La matrice simmetrica.** $A^{\mathsf T}A=\begin{pmatrix}1&1\\1&2\end{pmatrix}$, con traccia $3$ e determinante $1$.

**Gli autovalori.** $\lambda=\tfrac{3\pm\sqrt5}{2}$, circa $2{,}618$ e $0{,}382$.

**I valori singolari.** $\sigma_1=\tfrac{\sqrt5+1}2\approx 1{,}618$ e $\sigma_2=\tfrac{\sqrt5-1}2\approx 0{,}618$: i loro quadrati sono proprio $\tfrac{3\pm\sqrt5}2$. Il prodotto è $\tfrac{5-1}4=1$, cioè $\det A$.
:::

::: esempio Calcolo per una matrice di ordine due
Trovare valori e vettori singolari di $A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$.

**La matrice simmetrica.** $A^{\mathsf T}A=\begin{pmatrix}25&20\\20&25\end{pmatrix}$: autovalori $45$ lungo $(1,1)$ e $5$ lungo $(1,-1)$.

**I valori.** $\sigma_1=3\sqrt5\approx 6{,}71$ e $\sigma_2=\sqrt5\approx 2{,}24$. Prodotto $15=\det A$.

**Le immagini.** $A(1,1)=(3,9)$ e $A(1,-1)=(3,-1)$: perpendicolari, perché $9-9=0$. Gli assi dell'ellisse sono lungo $(1,3)$ e $(3,-1)$.

**Il confronto.** Gli autovalori sono $3$ e $5$. La freccia che viene allungata di più, $(1,1)$, supera entrambi: diventa $6{,}71$ volte più lunga.
:::

::: esempio Applicazione dallo spazio al piano
Per $A=\begin{pmatrix}1&0&1\\0&1&1\end{pmatrix}$ trovare i valori singolari e la direzione che sparisce.

**La strada breve.** Conviene la matrice più piccola: $AA^{\mathsf T}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, con autovalori $3$ e $1$. Quelli diversi da zero sono gli stessi di $A^{\mathsf T}A$.

**I valori.** $\sigma_1=\sqrt3$, $\sigma_2=1$. La sfera dello spazio diventa un'ellisse piena, con semiassi $\sqrt3$ e $1$.

**Che cosa sparisce.** Il nucleo è la retta di $(1,1,-1)$: è la terza direzione singolare, con $\sigma=0$. Le altre due, perpendicolari a essa, sono $(1,1,2)$ e $(1,-1,0)$.
:::

## Gli errori tipici {#errori}

::: errore Autovalori scambiati per valori singolari
Coincidono soltanto per matrici simmetriche con autovalori maggiori o uguali a zero. Per lo scorrimento gli autovalori sono $1$ e $1$, i valori singolari $1{,}618$ e $0{,}618$.
:::

::: errore Radice quadrata omessa
Gli autovalori di $A^{\mathsf T}A$ sono i quadrati dei valori singolari. Un controllo veloce: il prodotto dei $\sigma_i$ deve essere $|\det A|$, e la somma dei quadrati deve essere la somma dei quadrati di tutti gli elementi di $A$.
:::

::: errore Colonne scambiate per assi dell'ellisse
Le colonne sono le immagini di $\vect{e}_1$ ed $\vect{e}_2$, due punti qualsiasi dell'ellisse. Diventano gli assi soltanto quando sono perpendicolari fra loro.
:::

## Esercizi {#esercizi}

::: esercizio Valori singolari di matrici diagonali [base]
Trova i valori singolari di $\begin{pmatrix}3&0\\0&-2\end{pmatrix}$ e di una rotazione.
>>> soluzione
**La diagonale.** $A^{\mathsf T}A$ ha $9$ e $4$: $\sigma_1=3$, $\sigma_2=2$. Il segno meno finisce nel vettore sinistro, $\vect{u}_2=(0,-1)$.
---
**La rotazione.** $R^{\mathsf T}R=I$: entrambi valgono $1$. Il cerchio resta un cerchio.
:::

::: esercizio Valori e vettori singolari completi [base]
Trova i valori singolari di $\begin{pmatrix}2&2\\-1&1\end{pmatrix}$ e verifica con il determinante.
>>> soluzione
**La matrice simmetrica.** $A^{\mathsf T}A=\begin{pmatrix}5&3\\3&5\end{pmatrix}$, autovalori $8$ e $2$.
---
**I valori.** $2\sqrt2$ e $\sqrt2$, con prodotto $4$. Infatti $\det A=2+2=4$.
:::

::: esercizio Norma di Frobenius [medio]
Dimostra che la somma dei quadrati degli elementi di $A$ è uguale a $\sigma_1^2+\sigma_2^2+\dots$.
>>> soluzione
**La diagonale.** L'elemento $(j,j)$ di $A^{\mathsf T}A$ è $\sum_ia_{ij}^2$, la somma dei quadrati della colonna $j$.
---
**La traccia.** Sommando su $j$ si ottiene la somma dei quadrati di tutti gli elementi.
---
**Gli autovalori.** La traccia è anche la somma degli autovalori, cioè $\sum\sigma_i^2$.
:::

::: esercizio Amplificazione di un errore relativo [medio]
Un calcolo applica $A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$ a un vettore noto con un errore lungo al massimo $0{,}01$. Quanto può essere grande l'errore sul risultato? E quanto piccolo, come minimo, se l'errore iniziale è esattamente $0{,}01$?
>>> soluzione
**Il massimo.** $\sigma_1\cdot0{,}01=3\sqrt5\cdot0{,}01\approx 0{,}067$, quando l'errore è lungo $(1,1)$.
---
**Il minimo.** $\sigma_2\cdot0{,}01\approx 0{,}022$, quando è lungo $(1,-1)$.
:::

::: esercizio Confronto fra autovalori e valori singolari [avanzato]
Dimostra che per ogni autovalore reale $\lambda$ di una matrice quadrata si ha $\sigma_n\le|\lambda|\le\sigma_1$.
>>> soluzione
**L'autovettore.** Sia $\vect{x}$ di lunghezza uno con $A\vect{x}=\lambda\vect{x}$. Allora $\lVert A\vect{x}\rVert=|\lambda|$.
---
**I limiti.** Sulla sfera $\lVert A\vect{x}\rVert^2=\vect{x}^{\mathsf T}A^{\mathsf T}A\vect{x}$ sta fra il più piccolo e il più grande autovalore di $A^{\mathsf T}A$, cioè fra $\sigma_n^2$ e $\sigma_1^2$.
---
**La conclusione.** Prendendo le radici, $\sigma_n\le|\lambda|\le\sigma_1$. Per $\begin{pmatrix}3&0\\4&5\end{pmatrix}$ sia $3$ sia $5$ stanno fra $2{,}24$ e $6{,}71$.
:::

## Hai capito? {#domande}

::: domanda Significato di un valore singolare nullo
Una matrice $2\times 2$ ha $\sigma_1=4$ e $\sigma_2=0$. Che cosa diventa il cerchio?
( ) Un cerchio di raggio $4$. | Servirebbero due valori uguali a $4$.
(x) Un segmento lungo $8$. | L'asse corto si riduce a zero, e quello lungo va da $-4$ a $4$.
( ) Un punto. | Accadrebbe con entrambi i valori nulli, cioè per la matrice zero.
:::

::: domanda Proprietà dei vettori singolari destri
Che cosa distingue i vettori singolari destri dalle altre coppie di frecce perpendicolari?
( ) Mantengono la propria direzione. | Questa è la proprietà degli autovettori.
(x) Le loro immagini sono ancora perpendicolari. | Per una matrice generica con due valori singolari diversi e non nulli, succede soltanto a quella coppia.
( ) Mantengono la propria lunghezza. | La lunghezza cambia, e diventa $\sigma_1$ e $\sigma_2$.
:::

::: domanda Valori singolari della trasposta
Come sono i valori singolari di $A^{\mathsf T}$ rispetto a quelli di $A$?
(x) Gli stessi, a parte eventuali zeri in più o in meno. | Nella definizione $A$ e $A^{\mathsf T}$ hanno ruoli simmetrici: si scambiano $\vect{u}$ e $\vect{v}$.
( ) Gli inversi. | Sarebbe il caso di $A^{-1}$, quando esiste.
( ) Dipende dalla matrice. | L'uguaglianza vale per ogni matrice.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Ogni matrice trasforma il cerchio in un'ellisse: i semiassi sono i valori singolari.
- Esistono sempre frecce perpendicolari con immagini perpendicolari.
- $\sigma_i=\sqrt{\lambda_i(A^{\mathsf T}A)}$; il più grande è l'allungamento massimo.
- Il prodotto è $|\det A|$, la somma dei quadrati è quella di tutti gli elementi.
- Gli autovalori parlano del lungo periodo, i valori singolari di un passo solo.
:::

**Prima di questa lezione**: [Il teorema spettrale](unit:teorema-spettrale-e-forme-quadratiche-2) e [Applicazioni lineari e matrici](unit:applicazioni-lineari-1).

**Dopo questa lezione**: [Fattorizzazione e approssimazione di rango ridotto](unit:decomposizione-ai-valori-singolari-2).

**Per approfondire**: L. N. Trefethen e D. Bau, *Numerical Linear Algebra*, le lezioni 4 e 5; G. Strang, *Introduction to Linear Algebra*, il capitolo sui valori singolari.
