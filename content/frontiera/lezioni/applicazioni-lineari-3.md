---
unit: applicazioni-lineari-3
titolo: Matrice associata e cambiamento di base
sottotitolo: Un procedimento per ogni base di partenza e di arrivo
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Riflessione in uno specchio inclinato
Uno specchio piano è disposto lungo la retta $y=\tfrac12x$. Dove appare l'immagine di un oggetto in $(4,-1)$? Si può calcolare con la trigonometria, con le proiezioni, con le perpendicolari. Esiste un modo che eviti quasi tutti i conti?
:::

Il modo esiste, e consiste nel guardare lo specchio dalla direzione giusta. Per una riflessione due direzioni sono speciali: quella dello specchio, che resta ferma, e quella perpendicolare, che si rovescia. In una base fatta di queste due direzioni la matrice ha soltanto $1$ e $-1$ sulla diagonale. Resta da tradurre il risultato nelle coordinate consuete, e la traduzione è sempre la stessa.

## L'idea in parole {#idea}

::: idea Tradurre, agire, ritradurre
La stessa trasformazione ha matrici diverse in basi diverse, come lo stesso fatto ha racconti diversi in lingue diverse. Per usare la descrizione più semplice si procede in tre tempi: si passa alle coordinate comode, si applica la matrice semplice, si torna alle coordinate di partenza.
:::

Chi monta un mobile fissato a una parete storta fa la stessa cosa: lo stacca, lo appoggia su un tavolo in piano, lavora, e lo rimette al suo posto.

L'analogia ha due limiti.

- Spostare un mobile costa fatica ogni volta. Con le matrici i tre tempi si moltiplicano una volta sola, e il risultato è una matrice unica, pronta per tutti i punti.
- Sul tavolo si lavora meglio per abitudine. Una base è comoda per ragioni precise: le sue direzioni devono essere quelle che la trasformazione tratta nel modo più semplice.

## L'esperimento guidato {#esperimento}

::: previsione Matrice in una base adattata
Lo specchio segue la direzione $\vect{b}_1=(2,1)$; la perpendicolare è $\vect{b}_2=(-1,2)$. Un punto ha coordinate $(3,5)$ rispetto a questa base. Quali sono le coordinate dell'immagine, nella stessa base?
( ) $(5,3)$
( ) $(-3,5)$
(x) $(3,-5)$
( ) Servono prima le coordinate consuete.
>>> esito
La parte lungo lo specchio resta $3$, la parte perpendicolare cambia segno: $(3,-5)$. In questa base la matrice della riflessione è $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$, senza alcun calcolo. La difficoltà si è spostata nella traduzione delle coordinate.
:::

::: laboratorio trasformazioni
{"vista":"base","matrice":[[2,-1],[1,2]],"vettore":[4,-1]}
---
Leggi le coordinate dell'oggetto $(4,-1)$ rispetto a $(2,1)$ e $(-1,2)$. Cambia il segno della seconda e cerca il punto con le nuove coordinate, spostando $\vect{v}$: è l'immagine nello specchio.
:::

Le coordinate di $(4,-1)$ sono $1{,}4$ e $-1{,}2$. Con il segno cambiato, $1{,}4\,(2,1)+1{,}2\,(-1,2)=(1{,}6,\;3{,}8)$. Un controllo geometrico conferma: il punto medio fra oggetto e immagine è $(2{,}8,\;1{,}4)$, che sta sullo specchio, e la differenza $(-2{,}4,\;4{,}8)$ è un multiplo di $(-1,2)$, quindi perpendicolare. Due verifiche indipendenti valgono più di un ricalcolo.

Il laboratorio mostra anche che cosa succede con una base meno adatta. Tenendo fermo il punto e scegliendo due frecce qualsiasi, le coordinate cambiano entrambe quando si passa dall'oggetto alla sua immagine, e la regola che le lega smette di essere evidente. Il fenomeno è lo stesso, la descrizione è più confusa. Cercare la base adatta significa cercare il punto di vista da cui la regola si vede a occhio.

Resta una domanda: come si trovano le direzioni comode? Per le trasformazioni descritte a parole si riconoscono dal racconto. Uno specchio ha la propria superficie e la perpendicolare, una proiezione ha il piano su cui si proietta e la direzione dei raggi, una rotazione nello spazio ha il suo asse. Quando la trasformazione è data da una matrice qualsiasi il racconto manca, e il compito di cercarle spetta agli autovettori. In entrambi i casi il lavoro successivo è identico, ed è quello che questa lezione mette in ordine.

## Il formalismo {#formalismo}

Il procedimento generale parte da un'applicazione $T:V\to W$, da una base $\mathcal B=(\vect{b}_1,\dots,\vect{b}_n)$ di $V$ e da una base $\mathcal C=(\vect{c}_1,\dots,\vect{c}_m)$ di $W$.

::: definizione Matrice associata a due basi
La matrice di $T$ rispetto a $\mathcal B$ e $\mathcal C$ ha come colonna $j$ le coordinate di $T(\vect{b}_j)$ nella base $\mathcal C$. Se $\vect{y}$ sono le coordinate di $\vect{v}$ in $\mathcal B$, allora $M\vect{y}$ sono le coordinate di $T(\vect{v})$ in $\mathcal C$.
:::

In pratica si seguono quattro passi.

1. Si prende il primo vettore della base di partenza e gli si applica $T$.
2. Si scrive il risultato nella base di arrivo, risolvendo se serve un sistema.
3. Si mettono le coordinate trovate nella prima colonna.
4. Si ripete per gli altri vettori.

Quando $V=W=\mathbb{R}^n$ e si usa una sola base, con i vettori in colonna in $P$, il legame con la matrice consueta $A$ è una formula.

::: legge Similitudine di matrici
Se $A$ è la matrice di $T$ nelle coordinate consuete, quella nella base delle colonne di $P$ è $M=P^{-1}AP$. Viceversa $A=PMP^{-1}$.
:::

Due matrici legate in questo modo si dicono **simili**.

::: lettura Tradurre, agire, ritradurre
{"w":460,"h":242,"items":[{"t":"rect","vuoto":true,"p":[20,24,136,56],"c":"body","r":9},{"t":"text","p":[88,51],"s":"x","size":20,"i":true,"c":"ax"},{"t":"text","p":[88,70],"s":"consuete","size":12.5,"c":"muted"},{"t":"rect","vuoto":true,"p":[304,24,136,56],"c":"body","r":9},{"t":"text","p":[372,51],"s":"Ax","size":20,"i":true,"c":"ax"},{"t":"text","p":[372,70],"s":"consuete","size":12.5,"c":"muted"},{"t":"rect","vuoto":true,"p":[20,168,136,56],"c":"body","r":9},{"t":"text","p":[88,195],"s":"y","size":20,"i":true,"c":"ax"},{"t":"text","p":[88,214],"s":"comode","size":12.5,"c":"muted"},{"t":"rect","vuoto":true,"p":[304,168,136,56],"c":"body","r":9},{"t":"text","p":[372,195],"s":"My","size":20,"i":true,"c":"ax"},{"t":"text","p":[372,214],"s":"comode","size":12.5,"c":"muted"},{"t":"arrow","p":[162,52,298,52],"c":"accent","w":3,"parte":"A"},{"t":"text","p":[230,42],"s":"A","size":20,"i":true,"c":"accent","parte":"A"},{"t":"arrow","p":[88,86,88,162],"c":"force3","w":3,"parte":"i"},{"t":"text","p":[118,130],"s":"P⁻¹","size":18,"i":true,"c":"force3","parte":"i"},{"t":"arrow","p":[162,196,298,196],"c":"force","w":3,"parte":"M"},{"t":"text","p":[230,186],"s":"M","size":20,"i":true,"c":"force","parte":"M"},{"t":"arrow","p":[372,162,372,86],"c":"force2","w":3,"parte":"P"},{"t":"text","p":[392,130],"s":"P","size":19,"i":true,"c":"force2","parte":"P"}]}
---
$$\parte{A}{A}\vect{x}=\parte{P}{P}\,\parte{M}{M}\,\parte{i}{P^{-1}}\,\vect{x}$$

[i] $P^{-1}$ : il primo passo, il più vicino a $\vect{x}$: dalle coordinate consuete a quelle comode
[M] $M$ : l'azione, scritta nella base in cui è semplice
[P] $P$ : il ritorno alle coordinate consuete
[A] $A$ : la matrice unica che riassume i tre passi
:::

| Quantità | $A$ | $M=P^{-1}AP$ |
|---|---|---|
| determinante | $\det A$ | uguale |
| rango | $\operatorname{rg}A$ | uguale |
| traccia, cioè somma della diagonale | $\operatorname{tr}A$ | uguale |
| autovalori | $\lambda_1,\dots$ | uguali |
| singoli elementi | $a_{ij}$ | in generale diversi |

Le grandezze che restano uguali appartengono alla trasformazione, le altre alla base scelta per descriverla. Quando una formula dà un risultato che cambia con la base, si sta misurando il punto di vista.

::: approfondimento Notazione con le basi di partenza e di arrivo
Nei conti lunghi conviene scrivere accanto a ogni matrice da quale base prende le coordinate e in quale le restituisce. Una matrice $M$ che va da $\mathcal B$ a $\mathcal C$ si può moltiplicare a sinistra soltanto per una che parte da $\mathcal C$. Se le etichette combaciano il prodotto ha senso, se una stona c'è una traduzione dimenticata. È lo stesso controllo che in fisica si fa con le unità di misura: non garantisce il risultato e scopre subito gli scambi. In un robot con sette giunti, dove ogni segmento ha il proprio sistema di coordinate, è l'unico modo per non perdersi.
:::

## Le dimostrazioni {#dimostrazione}

**La formula del cambiamento di base.** Sia $\vect{y}$ la lista delle coordinate di $\vect{x}$ nella base delle colonne di $P$, cioè $\vect{x}=P\vect{y}$. L'immagine è $A\vect{x}=AP\vect{y}$ nelle coordinate consuete. Le sue coordinate nella nuova base si ottengono moltiplicando per $P^{-1}$: sono $P^{-1}AP\vect{y}$. Poiché questo vale per ogni $\vect{y}$, la matrice nella nuova base è $P^{-1}AP$. $\square$

**Il determinante resta uguale.** $\det(P^{-1}AP)=\det(P^{-1})\det A\det P=\det A$, perché $\det(P^{-1})\det P=1$. $\square$

**La traccia resta uguale.** Per due matrici $n\times n$ qualsiasi vale $\operatorname{tr}(XY)=\sum_i\sum_k x_{ik}y_{ki}=\sum_k\sum_i y_{ki}x_{ik}=\operatorname{tr}(YX)$. Con $X=P^{-1}$ e $Y=AP$ si ottiene $\operatorname{tr}(P^{-1}AP)=\operatorname{tr}(APP^{-1})=\operatorname{tr}A$. $\square$

## Esempi svolti {#esempi}

::: esempio Matrice di una riflessione
Scrivere nelle coordinate consuete la riflessione rispetto a $y=\tfrac12x$.

**Gli ingredienti.** $P=\begin{pmatrix}2&-1\\1&2\end{pmatrix}$, $P^{-1}=\tfrac15\begin{pmatrix}2&1\\-1&2\end{pmatrix}$, $M=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.

**Il prodotto.** $PM=\begin{pmatrix}2&1\\1&-2\end{pmatrix}$, e $A=PMP^{-1}=\tfrac15\begin{pmatrix}3&4\\4&-3\end{pmatrix}$.

**I controlli.** $A(2,1)=(2,1)$: lo specchio resta fermo. $A(4,-1)=\tfrac15(8,19)=(1{,}6,\;3{,}8)$, come nel laboratorio. Traccia $0$ e determinante $-1$, gli stessi di $M$.
:::

::: esempio Matrice della derivata fra polinomi
Scrivere la matrice di $D:\mathcal P_3\to\mathcal P_2$ rispetto alle basi $1,x,x^2,x^3$ e $1,x,x^2$.

**Le immagini.** $D(1)=0$, $D(x)=1$, $D(x^2)=2x$, $D(x^3)=3x^2$.

**La matrice.** $\begin{pmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\end{pmatrix}$.

**Una prova.** Per $5-x+4x^3$ le coordinate sono $(5,-1,0,4)$, e il prodotto dà $(-1,0,12)$, cioè $-1+12x^2$: la derivata giusta.
:::

::: esempio Proiezione ortogonale su un piano
Trovare la matrice della proiezione perpendicolare sul piano $x+y+z=0$.

**L'idea.** La direzione $\vect{n}=(1,1,1)$ è perpendicolare al piano. Da ogni vettore si toglie la sua parte lungo $\vect{n}$, che è $\tfrac{x+y+z}{3}\,\vect{n}$.

**Le colonne.** $\vect{e}_1$ va in $(1,0,0)-\tfrac13(1,1,1)=\tfrac13(2,-1,-1)$, e le altre due si ottengono per simmetria.

**La matrice.** $\tfrac13\begin{pmatrix}2&-1&-1\\-1&2&-1\\-1&-1&2\end{pmatrix}$. Traccia $2$, quanto la dimensione del piano: in una base adatta la proiezione ha sulla diagonale $1,1,0$.
:::

::: esempio Proiezione parallela a una direzione obliqua
La luce arriva nella direzione $(1,-2)$ e proietta i punti del piano sulla retta $y=0$. Scrivere la matrice.

**Le direzioni comode.** I punti della retta restano fermi: $\vect{b}_1=(1,0)$. I vettori paralleli ai raggi si riducono a zero: $\vect{b}_2=(1,-2)$. Nella base scelta $M=\begin{pmatrix}1&0\\0&0\end{pmatrix}$.

**La traduzione.** $P=\begin{pmatrix}1&1\\0&-2\end{pmatrix}$ e $P^{-1}=\begin{pmatrix}1&\tfrac12\\0&-\tfrac12\end{pmatrix}$. Il prodotto è $PMP^{-1}=\begin{pmatrix}1&\tfrac12\\0&0\end{pmatrix}$.

**La verifica.** Il punto $(0,2)$ scende lungo il raggio fino a $(0,2)+(1,-2)=(1,0)$, e la matrice dà proprio $(1,0)$. Applicare la proiezione due volte equivale ad applicarla una volta: $M^2=M$, quindi anche $A^2=PM^2P^{-1}=A$. Questa proprietà si vede nella base comoda e vale in tutte.
:::

## Gli errori tipici {#errori}

::: errore Scambio fra $P$ e $P^{-1}$
Il fattore più a destra agisce per primo, e il primo compito è leggere le coordinate comode: accanto a $\vect{x}$ va $P^{-1}$. Un controllo rapido: $A\vect{b}_1$ deve dare ciò che $T$ fa davvero a $\vect{b}_1$.
:::

::: errore Immagini espresse nella base sbagliata
Se la base di arrivo è $\mathcal C$, nelle colonne vanno le coordinate rispetto a $\mathcal C$. Copiare le componenti consuete è corretto soltanto se $\mathcal C$ è la base $\vect{e}_1,\dots,\vect{e}_m$.
:::

::: errore Somiglianza dedotta da determinante e traccia
Matrici simili hanno stesso determinante e stessa traccia. Il viceversa è falso: $I$ e $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ li hanno uguali, e l'unica matrice simile a $I$ è $I$, perché $P^{-1}IP=I$.
:::

## Esercizi {#esercizi}

::: esercizio Matrice nelle basi canoniche [base]
Scrivi la matrice di $T(x,y,z)=(2x-z,\;x+3y)$ nelle basi consuete.
>>> soluzione
**Le immagini.** $T(\vect{e}_1)=(2,1)$, $T(\vect{e}_2)=(0,3)$, $T(\vect{e}_3)=(-1,0)$.
---
**La matrice.** $\begin{pmatrix}2&0&-1\\1&3&0\end{pmatrix}$. Sulle righe si ritrovano i coefficienti delle due formule.
:::

::: esercizio Derivata in una base diversa [base]
Scrivi la matrice della derivata $D:\mathcal P_2\to\mathcal P_2$ nella base $1,\,x-1,\,(x-1)^2$ in partenza e in arrivo.
>>> soluzione
**Le immagini.** $D(1)=0$, $D(x-1)=1$, $D((x-1)^2)=2(x-1)$.
---
**La matrice.** $\begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$, la stessa che si ha con $1,x,x^2$: la derivata ignora gli spostamenti.
:::

::: esercizio Diagonalizzazione in una base assegnata [medio]
Trova la matrice di $A=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$ nella base $(1,1)$, $(2,1)$.
>>> soluzione
**Le immagini.** $A(1,1)=(2,2)=2(1,1)$ e $A(2,1)=(6,3)=3(2,1)$.
---
**Le coordinate.** $(2,0)$ e $(0,3)$.
---
**La matrice.** $M=\begin{pmatrix}2&0\\0&3\end{pmatrix}$. Controllo: traccia $5$ e determinante $6$ per entrambe.
:::

::: esercizio Dilatazione lungo una direzione obliqua [medio]
Una lastra di gomma viene allungata del triplo lungo la direzione $(1,1)$ e resta uguale lungo $(1,-1)$. Scrivi la matrice consueta e trova dove va $(1,0)$.
>>> soluzione
**Gli ingredienti.** $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $P^{-1}=\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $M=\begin{pmatrix}3&0\\0&1\end{pmatrix}$.
---
**Il prodotto.** $PM=\begin{pmatrix}3&1\\3&-1\end{pmatrix}$ e $A=\tfrac12\begin{pmatrix}4&2\\2&4\end{pmatrix}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.
---
**L'immagine.** $(1,0)$ va in $(2,1)$. La lastra si allunga in diagonale, e la freccia orizzontale viene trascinata verso l'alto.
:::

::: esercizio Rotazione attorno a un asse inclinato [avanzato]
Trova la matrice della rotazione di $120°$ attorno alla retta di $(1,1,1)$ che porta $\vect{e}_1$ in $\vect{e}_2$. Quanto vale il suo cubo?
>>> soluzione
**La simmetria.** Le tre frecce formano angoli uguali con l'asse e fra loro. Una rotazione di un terzo di giro le permuta: $\vect{e}_1\to\vect{e}_2\to\vect{e}_3\to\vect{e}_1$.
---
**La matrice.** $R=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$, e $R(1,1,1)=(1,1,1)$: l'asse resta fermo.
---
**Il cubo.** Tre terzi di giro fanno un giro: $R^3=I$.
---
**Un controllo sulla traccia.** In una base con il primo vettore sull'asse, la matrice ha $1$, $\cos120°$, $\cos120°$ sulla diagonale, con somma $1-\tfrac12-\tfrac12=0$. Anche la traccia di $R$ è $0$.
:::

## Hai capito? {#domande}

::: domanda Significato di una matrice diagonale
Nella base $\mathcal B$ la matrice di $T$ è diagonale. Che cosa dicono i vettori di $\mathcal B$?
( ) Che $T$ li lascia tutti fermi. | Succede soltanto se tutti gli elementi della diagonale valgono $1$.
(x) Che $T$ manda ciascuno in un proprio multiplo. | La colonna $j$ ha un solo elemento, al posto $j$: $T(\vect{b}_j)=\lambda_j\vect{b}_j$. Sono autovettori.
( ) Che sono perpendicolari fra loro. | Una matrice diagonale non impone alcun angolo ai vettori della base.
:::

::: domanda Invarianti per somiglianza
Due matrici simili hanno sempre uguale:
( ) La prima colonna. | La prima colonna dipende dalla base.
(x) Il determinante. | $\det(P^{-1}AP)=\det A$: il fattore con cui cambiano le aree appartiene alla trasformazione.
( ) La somma di tutti gli elementi. | Si conserva la somma della diagonale; con $\begin{pmatrix}4&-2\\1&1\end{pmatrix}$ e $\begin{pmatrix}2&0\\0&3\end{pmatrix}$ le somme totali sono $4$ e $5$.
:::

::: domanda Ordine dei fattori nel cambiamento di base
Conosci $M$, la matrice semplice nella base delle colonne di $P$. Come ottieni la matrice consueta?
(x) $PMP^{-1}$ | Prima $P^{-1}$ traduce, poi $M$ agisce, infine $P$ ritraduce.
( ) $P^{-1}MP$ | È il verso opposto: porta dalla matrice consueta a quella nella nuova base.
( ) $MP$ | Porta le coordinate nuove in quelle consuete, dove però $M$ è fuori posto.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Colonna $j$: l'immagine del vettore $j$ della base di partenza, scritta nella base di arrivo.
- La base migliore contiene le direzioni che la trasformazione tratta in modo semplice.
- $A=PMP^{-1}$: tradurre, agire, ritradurre, leggendo da destra.
- Determinante, traccia, rango e autovalori non dipendono dalla base.
- Si controlla sempre applicando la matrice a un vettore di cui si conosce la sorte.
:::

**Prima di questa lezione**: [Nucleo, immagine e teorema del rango](unit:applicazioni-lineari-2) e [Costruzione e cambiamento di base](unit:spazi-basi-e-dimensione-3).

**Dopo questa lezione**: [Coordinate omogenee, immagini, robotica](unit:applicazioni-lineari-4). Per le basi che rendono diagonale una matrice: [Procedimento di diagonalizzazione](unit:autovalori-3).

**Per approfondire**: S. Lang, *Algebra lineare*, il capitolo su matrici e applicazioni lineari; S. Axler, *Linear Algebra Done Right*.
