---
unit: matrici-e-determinanti-2
titolo: Prodotto, inversa, determinante
sottotitolo: Le regole del calcolo con le matrici e quando si può tornare indietro
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Equazione matriciale e inversa
Con i numeri l'equazione $5x=20$ si risolve dividendo per $5$. Un sistema lineare ha la stessa faccia, $A\vect{x}=\vect{b}$. Si può «dividere per $A$»? Quali regole dell'algebra dei numeri restano vere per le matrici, e quali cadono?
:::

Dividere per $5$ significa moltiplicare per $\tfrac15$, il numero che moltiplicato per $5$ dà $1$. La domanda diventa quindi se esista una matrice che, moltiplicata per $A$, dia la matrice identica. Con lo zero la divisione è impossibile, e con le matrici l'eccezione si allarga: esistono matrici diverse da zero che nessun'altra può riportare all'identità.

## L'idea in parole {#idea}

::: idea Si torna indietro se niente è andato perso
L'inversa di una matrice è l'azione che la annulla. Esiste quando punti diversi finiscono in posti diversi, così che dal risultato si possa risalire alla partenza. Se la matrice schiaccia lo spazio su qualcosa di più piccolo, due punti di partenza arrivano nello stesso posto e l'informazione è perduta. Il determinante misura il volume che resta: quando vale zero, tornare è impossibile.
:::

Si può pensare a un messaggio in codice. Una sostituzione che assegna a lettere diverse simboli diversi si decifra; una che assegna lo stesso simbolo alla *a* e alla *o* confonde per sempre «casa» e «cosa».

L'analogia ha due limiti.

- Un codice agisce lettera per lettera. Una matrice mescola tutte le coordinate insieme, e la sua inversa dipende da tutti i suoi elementi.
- Un codice o si decifra o no. Con numeri misurati esiste una zona intermedia: un determinante quasi nullo ammette l'inversa sulla carta, e nel calcolo ingigantisce ogni errore.

## L'esperimento guidato {#esperimento}

::: previsione Annullamento del determinante
La matrice $\begin{pmatrix}2&1\\1&d\end{pmatrix}$ ha $d$ variabile. Per quale valore di $d$ il quadrato unitario si riduce a un segmento?
( ) $d=0$
(x) $d=\tfrac12$
( ) $d=2$
( ) Per nessun valore: basta uno zero in meno.
>>> esito
Il determinante è $2d-1$ e si annulla per $d=\tfrac12$. In quel momento le colonne sono $(2,1)$ e $(1,\tfrac12)$: la seconda è metà della prima, e il parallelogramma perde l'area. Per $d>\tfrac12$ la F conserva il verso, per $d<\tfrac12$ si vede allo specchio. Il passaggio da un verso all'altro avviene attraverso l'area nulla.
:::

::: laboratorio trasformazioni
{"vista":"griglia","matrice":[[2,1],[1,2]],"esempi":false}
---
Abbassa $d$ con il pulsante «−», da $2$ fino a $-1$, e guarda il parallelogramma chiudersi e riaprirsi dall'altra parte. Usa il cursore per rivedere il movimento dall'inizio.
:::

Con $d=\tfrac12$ prova a immaginare la strada del ritorno. I punti $(1,0)$ e $(0,2)$ finiscono entrambi in $(2,1)$: chi vede soltanto $(2,1)$ ignora da quale dei due sia arrivato, e da infiniti altri. Il segmento verde contiene tutte le F possibili, sovrapposte. Con $d=0{,}5$ il ritorno è impossibile, con $d=0{,}51$ è possibile e faticoso: in certe direzioni un millimetro di errore sul risultato corrisponde a più di cento millimetri alla partenza.

## Il formalismo {#formalismo}

Una matrice con $m$ righe e $n$ colonne si dice $m\times n$. Il prodotto $BA$ è definito quando le colonne di $B$ sono tante quante le righe di $A$; se $B$ è $p\times m$ e $A$ è $m\times n$, il risultato è $p\times n$, con elementi

$$(BA)_{ij}=\sum_{k=1}^{m}b_{ik}a_{kj}.$$

| Regola | Numeri | Matrici |
|---|---|---|
| $(CB)A=C(BA)$ | vera | vera |
| $C(A+B)=CA+CB$ | vera | vera |
| $AB=BA$ | vera | in generale falsa |
| se $AB=0$, uno dei due è $0$ | vera | falsa |
| se $AB=AC$ e $A\neq 0$, allora $B=C$ | vera | falsa, vera se $A$ ha l'inversa |

La prima riga, l'**associatività**, è la più preziosa: permette di scrivere $CBA$ senza parentesi e di scegliere l'ordine dei conti più comodo.

::: definizione Matrice inversa
Una matrice quadrata $A$ è **invertibile** se esiste una matrice $A^{-1}$ con $A^{-1}A=AA^{-1}=I$. Se esiste è unica, e si chiama **inversa** di $A$.
:::

Per una matrice $2\times 2$ con $ad-bc\neq 0$ l'inversa si scrive subito.

::: lettura L'inversa di una matrice due per due
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{\parte{D}{ad-bc}}\begin{pmatrix}\parte{s}{d}&\parte{m}{-b}\\\parte{m}{-c}&\parte{s}{a}\end{pmatrix}$$

[D] $ad-bc$ : il determinante: va diverso da zero, perché compare a denominatore
[s] $a,\;d$ : gli elementi della diagonale, che si scambiano di posto
[m] $b,\;c$ : gli altri due, che restano dove sono e cambiano segno
:::

Con l'inversa il sistema $A\vect{x}=\vect{b}$ ha la soluzione unica $\vect{x}=A^{-1}\vect{b}$, per qualunque $\vect{b}$. La domanda iniziale trova qui la sua risposta: si può dividere per $A$ quando $A$ è invertibile, e la divisione va scritta dal lato giusto, a sinistra.

Per matrici più grandi serve un determinante che misuri volumi. Lo si definisce attraverso ciò che un volume orientato deve fare quando si cambiano i lati.

::: definizione Determinante di una matrice $n\times n$
Il **determinante** è l'unica funzione delle righe di una matrice $n\times n$ con queste tre proprietà: vale $1$ sulla matrice identica; cambia segno quando si scambiano due righe; è lineare in ogni riga, quando le altre restano fisse.
:::

Dalle tre proprietà discendono tutte le altre. Le più usate dicono come si comporta il determinante sotto le mosse dell'eliminazione.

| Che cosa si fa alle righe | Che cosa succede a $\det A$ |
|---|---|
| $R_i\leftarrow R_i+kR_j$ | resta uguale |
| $R_i\leftrightarrow R_j$ | cambia segno |
| $R_i\leftarrow kR_i$ | si moltiplica per $k$ |
| due righe uguali, o una riga nulla | vale $0$ |
| matrice triangolare | è il prodotto degli elementi sulla diagonale |

::: approfondimento Formula di Leibniz
Dalle tre proprietà si ricava anche una formula esplicita. Per una matrice $3\times 3$ è una somma di sei prodotti, ciascuno con un elemento per riga e uno per colonna: tre con il segno più e tre con il segno meno, secondo il numero di scambi che servono per rimettere in ordine le colonne. Per $n$ righe gli addendi sono $n!$, uno per ogni permutazione. Con $n=4$ sono $24$, con $n=10$ già più di tre milioni. La formula è utile per ragionare: mostra che il determinante dipende con continuità dagli elementi, e che una matrice di numeri interi ha determinante intero. Per calcolare si usano le mosse sulle righe.
:::

::: legge Condizioni di invertibilità
Per una matrice $A$ quadrata $n\times n$ sono equivalenti: $A$ è invertibile; $\det A\neq 0$; $\operatorname{rg}A=n$; il sistema $A\vect{x}=\vect{0}$ ha la sola soluzione nulla.
:::

Valgono inoltre $\det(BA)=\det B\,\det A$ e, per la **trasposta** $A^{\mathsf T}$, che scambia righe e colonne, $\det A^{\mathsf T}=\det A$. Le regole scritte per le righe valgono quindi anche per le colonne.

## Le dimostrazioni {#dimostrazione}

**L'inversa è unica.** Se $B$ e $C$ sono entrambe inverse di $A$, allora $B=BI=B(AC)=(BA)C=IC=C$. Il passaggio centrale usa l'associatività. $\square$

**Due righe uguali danno zero.** Scambiandole la matrice resta la stessa, mentre il determinante cambia segno. Quindi $\det A=-\det A$, cioè $\det A=0$. $\square$

**Aggiungere un multiplo di un'altra riga conserva il determinante.** Per la linearità nella riga $i$, il determinante della matrice con $R_i+kR_j$ al posto di $R_i$ è $\det A$ più $k$ volte il determinante della matrice che ha $R_j$ sia al posto $i$ sia al posto $j$. Questa ha due righe uguali e vale zero. $\square$

**Invertibile equivale a determinante non nullo.** Portiamo $A$ in forma ridotta $E$ con le operazioni elementari. Ciascuna moltiplica il determinante per un numero diverso da zero, quindi $\det A$ ed $\det E$ sono entrambi nulli oppure entrambi diversi da zero. Se $\operatorname{rg}A=n$ la forma ridotta è $E=I$, e $\det E=1$. Se $\operatorname{rg}A<n$, $E$ ha una riga nulla e $\det E=0$. Quindi $\det A\neq 0$ equivale a $\operatorname{rg}A=n$.

Con $\operatorname{rg}A=n$ ogni sistema $A\vect{x}=\vect{e}_j$ ha una soluzione unica; le $n$ soluzioni, messe in colonna, formano una matrice $B$ con $AB=I$. Anche $BA=I$: infatti $A(BA-I)=(AB)A-A=0$, e ogni colonna di $BA-I$ risolve $A\vect{x}=\vect{0}$, che ha soltanto la soluzione nulla. Viceversa, se $A$ è invertibile, da $A\vect{x}=\vect{0}$ segue $\vect{x}=A^{-1}\vect{0}=\vect{0}$, quindi le incognite libere sono zero e $\operatorname{rg}A=n$. $\square$

## Esempi svolti {#esempi}

::: esempio Inversa e soluzione di un sistema
Trovare l'inversa di $A=\begin{pmatrix}3&5\\1&2\end{pmatrix}$ e risolvere $A\vect{x}=(1,4)$.

**Il determinante.** $3\cdot 2-5\cdot 1=1$.

**L'inversa.** Si scambiano $3$ e $2$, si cambia segno a $5$ e $1$: $A^{-1}=\begin{pmatrix}2&-5\\-1&3\end{pmatrix}$.

**La soluzione.** $\vect{x}=A^{-1}(1,4)=(2-20,\;-1+12)=(-18,11)$. Controllo: $-54+55=1$ e $-18+22=4$.
:::

::: esempio Determinante con operazioni elementari
Calcolare $\det\begin{pmatrix}1&2&3\\2&5&8\\1&0&1\end{pmatrix}$.

**Le mosse.** $R_2\leftarrow R_2-2R_1$ e $R_3\leftarrow R_3-R_1$ conservano il determinante e danno le righe $(0,1,2)$ e $(0,-2,-2)$. Con $R_3\leftarrow R_3+2R_2$ la terza diventa $(0,0,2)$.

**La lettura.** La matrice è triangolare, con $1$, $1$, $2$ sulla diagonale: il determinante è $2$. Il solido costruito sulle tre righe ha volume $2$.
:::

::: esempio Inversa di una composizione
Se $A$ e $B$ sono invertibili, chi è l'inversa di $BA$?

**Il ragionamento.** Chi ha infilato le calze e poi le scarpe si toglie prima le scarpe. Per annullare «prima $A$, poi $B$» si annulla prima $B$: la candidata è $A^{-1}B^{-1}$.

**La verifica.** $(A^{-1}B^{-1})(BA)=A^{-1}(B^{-1}B)A=A^{-1}IA=I$.
:::

::: esempio Potenze della matrice di adiacenza
Tre rifugi sono collegati da sentieri: dal primo si va al secondo e al terzo, dal secondo al terzo, dal terzo al primo. In quanti modi si va da un rifugio a un altro con due tappe esatte?

**La tabella.** Si scrive $1$ nella riga $i$, colonna $j$, quando un sentiero va da $i$ a $j$: $A=\begin{pmatrix}0&1&1\\0&0&1\\1&0&0\end{pmatrix}$.

**Il quadrato.** L'elemento $(A^2)_{ij}=\sum_k a_{ik}a_{kj}$ aggiunge $1$ per ogni rifugio intermedio $k$ raggiungibile da $i$ e collegato a $j$. È proprio il numero di percorsi in due tappe:

$$A^2=\begin{pmatrix}1&0&1\\1&0&0\\0&1&1\end{pmatrix}.$$

**La lettura.** Dal terzo al secondo c'è un percorso di due tappe, passando dal primo; dal secondo al terzo nessuno. Qui la matrice è una tabella di collegamenti, lontana da ogni idea geometrica, e la stessa regola righe per colonne produce comunque la risposta giusta.
:::

## Gli errori tipici {#errori}

::: errore Cancellazione di un fattore non invertibile
Da $AB=AC$ si conclude $B=C$ soltanto se $A$ è invertibile, moltiplicando a sinistra per $A^{-1}$. Con $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ le matrici $B=\begin{pmatrix}1&1\\2&2\end{pmatrix}$ e $C=\begin{pmatrix}1&1\\5&7\end{pmatrix}$ danno lo stesso prodotto.
:::

::: errore Quadrato di una somma di matrici
$(A+B)^2$ è $A^2+AB+BA+B^2$. I due termini centrali si riuniscono in $2AB$ soltanto quando le matrici si scambiano.
:::

::: errore Determinante di un multiplo scalare
Moltiplicare per $k$ tutta la matrice significa moltiplicare per $k$ ogni riga. Quindi $\det(kA)=k^n\det A$: per una matrice $3\times 3$ raddoppiata il determinante diventa otto volte più grande, come il volume di un cubo con lo spigolo doppio.
:::

## Esercizi {#esercizi}

::: esercizio Dimensioni compatibili con il prodotto [base]
$A$ è $2\times 3$, $B$ è $3\times 4$, $C$ è $4\times 2$. Quali prodotti di due matrici esistono e quali dimensioni hanno?
>>> soluzione
**La regola.** Le colonne della prima devono essere tante quante le righe della seconda.
---
**I prodotti.** $AB$ è $2\times 4$, $BC$ è $3\times 2$, $CA$ è $4\times 3$.
---
**Gli altri.** $BA$, $CB$, $AC$ chiedono numeri uguali dove ce ne sono di diversi: $4$ e $2$, $2$ e $3$, $3$ e $4$.
:::

::: esercizio Invertibilità al variare di un parametro [base]
Per quali $k$ la matrice $\begin{pmatrix}k&4\\1&k\end{pmatrix}$ è invertibile?
>>> soluzione
**Il determinante.** $k^2-4$.
---
**La condizione.** Si annulla per $k=2$ e $k=-2$. Per ogni altro valore la matrice è invertibile.
:::

::: esercizio Proprietà del determinante [medio]
Si sa che $\det A=5$, con $A$ di dimensione $3\times 3$. Trova $\det(2A)$, $\det(A^2)$, $\det(A^{-1})$ e il determinante della matrice ottenuta scambiando le prime due righe di $A$.
>>> soluzione
**Il doppio.** Tre righe raddoppiate: $2^3\cdot 5=40$.
---
**Il quadrato.** $\det(A\,A)=5\cdot 5=25$.
---
**L'inversa.** Da $\det(A^{-1})\det A=\det I=1$ segue $\det(A^{-1})=\tfrac15$.
---
**Lo scambio.** Il segno cambia: $-5$.
:::

::: esercizio Inversa da un'equazione polinomiale [medio]
La matrice $A$ soddisfa $A^2-3A+I=0$. Mostra che è invertibile e scrivi $A^{-1}$ senza conoscere $A$.
>>> soluzione
**Isolare l'identità.** $I=3A-A^2=A(3I-A)$.
---
**L'inversa.** Anche $(3I-A)A=3A-A^2=I$, quindi $A^{-1}=3I-A$.
---
**Un esempio.** $\begin{pmatrix}1&1\\1&2\end{pmatrix}$ ha traccia $3$ e determinante $1$, e soddisfa l'equazione. La sua inversa è $\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$, che è proprio $3I-A$.
:::

::: esercizio Determinante di Vandermonde [avanzato]
Mostra che $\det\begin{pmatrix}1&a&a^2\\1&b&b^2\\1&c&c^2\end{pmatrix}=(b-a)(c-a)(c-b)$.
>>> soluzione
**Le mosse.** Togliendo la prima riga dalle altre: $(0,\;b-a,\;b^2-a^2)$ e $(0,\;c-a,\;c^2-a^2)$. Il determinante è lo stesso.
---
**I fattori.** Dalla seconda riga si raccoglie $b-a$, dalla terza $c-a$: restano $(0,1,b+a)$ e $(0,1,c+a)$.
---
**L'ultima mossa.** Sottraendo la seconda dalla terza: $(0,0,c-b)$. La matrice è triangolare, con $1$, $1$, $c-b$ sulla diagonale.
---
**Il senso.** Il determinante si annulla quando due dei tre numeri coincidono. È la matrice del sistema che cerca una parabola per tre punti: con ascisse diverse la soluzione è unica, come nella lezione [Reti, bilanciamento di reazioni, interpolazione](unit:sistemi-lineari-4#dimostrazione).
:::

## Hai capito? {#domande}

::: domanda Posizione dell'inversa nel prodotto
$A$ è invertibile e $AX=B$. Quanto vale $X$?
(x) $A^{-1}B$ | Si moltiplica a sinistra: $A^{-1}AX=X$, e a destra resta $A^{-1}B$.
( ) $BA^{-1}$ | Sarebbe la soluzione di $XA=B$. Moltiplicando a destra, $A$ resta prigioniera a sinistra di $X$.
( ) $\dfrac{B}{A}$ | La scrittura è ambigua, perché confonde $A^{-1}B$ con $BA^{-1}$, che di solito sono diverse.
:::

::: domanda Determinante con righe proporzionali
In una matrice $4\times 4$ la terza riga è il doppio della prima. Che cosa se ne deduce?
( ) Il determinante vale $2$. | Raccogliendo il $2$ restano due righe uguali, e il determinante è $2\cdot 0$.
( ) Il determinante è positivo. | Il segno qui è fuori discussione, perché il valore è zero.
(x) La matrice è priva di inversa. | Con $R_3\leftarrow R_3-2R_1$ compare una riga nulla: determinante zero e rango minore di $4$.
:::

::: domanda Invertibilità di una somma
$A$ e $B$ sono invertibili. Che cosa è vero per $A+B$?
( ) È invertibile, con inversa $A^{-1}+B^{-1}$. | Già con i numeri $\tfrac12+\tfrac13$ è diverso da $\tfrac15$.
(x) Può essere priva di inversa. | Con $B=-A$ la somma è la matrice nulla, benché $A$ e $-A$ siano entrambe invertibili.
( ) È sempre priva di inversa. | Con $A=B=I$ la somma è $2I$, che ha inversa $\tfrac12I$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Il prodotto è associativo e distributivo; in generale $AB\neq BA$.
- L'inversa annulla l'azione di $A$, ed esiste esattamente quando $\det A\neq 0$.
- $(BA)^{-1}=A^{-1}B^{-1}$: si annulla per prima l'ultima azione.
- Aggiungere a una riga un multiplo di un'altra conserva il determinante, uno scambio gli cambia segno.
- $\det(kA)=k^n\det A$.
:::

**Prima di questa lezione**: [Composizione di trasformazioni](unit:matrici-e-determinanti-1) e [Riduzione a gradini, rango e parametri liberi](unit:sistemi-lineari-2).

**Dopo questa lezione**: [Calcolo di determinanti e inverse](unit:matrici-e-determinanti-3), con i procedimenti e il loro costo.

**Per approfondire**: S. Lang, *Algebra lineare*, il capitolo sui determinanti; S. Axler, *Linear Algebra Done Right*, per un punto di vista che li introduce alla fine.
