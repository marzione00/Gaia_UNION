---
unit: matrici-e-determinanti-1
titolo: Composizione di trasformazioni
sottotitolo: Le matrici come azioni, il prodotto come sequenza, il determinante come area
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ordine di rotazione e riflessione
Una figura disegnata su un foglio trasparente viene ruotata di $90°$ e poi ribaltata rispetto alla linea orizzontale. Un amico, con un foglio uguale, fa le stesse due cose nell'ordine opposto. I due fogli coincidono? E si può sapere il risultato senza eseguire i movimenti?
:::

Bastano due fogli per scoprire che il risultato è diverso. Il fatto che l'ordine conti è familiare: infilare le scarpe e poi le calze è un'altra cosa rispetto alla sequenza abituale. Meno familiare è che esista un calcolo, il **prodotto di matrici**, che prende le due azioni e restituisce quella complessiva, ordine compreso.

La regola del prodotto, «righe per colonne», appare spesso arbitraria la prima volta. In questa lezione nasce dalla domanda sui due fogli.

## L'idea in parole {#idea}

::: idea Una matrice è un'azione, e basta guardarne due frecce
Una trasformazione che conserva le rette, il parallelismo e l'origine è decisa da dove finiscono due frecce, $\vect{e}_1=(1,0)$ ed $\vect{e}_2=(0,1)$. Le loro immagini, scritte in colonna, sono la matrice. Moltiplicare due matrici significa eseguire le due azioni una dopo l'altra, e scrivere dove finiscono le due frecce alla fine.
:::

La rotazione di $90°$ in senso antiorario manda $(1,0)$ in $(0,1)$ e $(0,1)$ in $(-1,0)$. Il ribaltamento rispetto all'asse orizzontale lascia fermo $(1,0)$ e manda $(0,1)$ in $(0,-1)$. Le due matrici sono dunque

$$R=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad S=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$

Una matrice si può pensare come una ricetta e il prodotto come il menù che le mette in fila: prima il soffritto, poi la cottura. Chi legge soltanto il menù ottiene lo stesso piatto di chi segue le due ricette separate.

L'analogia ha due limiti.

- Certe ricette si possono scambiare senza danni, altre no. Con le matrici succede la stessa cosa, e un calcolo dice con esattezza quali coppie si possono scambiare.
- Una frittata non torna uovo. Molte matrici invece si annullano con un'altra matrice, l'inversa, e il determinante dirà quali.

## L'esperimento guidato {#esperimento}

::: previsione Immagine di una figura sotto due trasformazioni
Il laboratorio applica alla lettera F due trasformazioni in fila, nei due ordini possibili. Con la rotazione di $90°$ e la riflessione rispetto all'asse $x$, che cosa si vedrà?
( ) Due figure uguali, perché le due azioni sono le stesse.
(x) Due figure diverse, una opposta all'altra rispetto all'origine.
( ) Una figura diritta e una allo specchio.
( ) Due figure con aree diverse.
>>> esito
Le due F sono entrambe allo specchio, perché in entrambi i casi c'è una riflessione sola, e hanno la stessa area. Stanno però da parti opposte dell'origine: il primo ordine dà la riflessione rispetto alla retta $y=-x$, il secondo rispetto a $y=x$. Le stesse azioni, in ordine diverso, danno trasformazioni diverse.
:::

::: laboratorio trasformazioni
{"vista":"composizione","matrice":[[0,-1],[1,0]],"seconda":[[1,0],[0,-1]]}
---
La F tratteggiata grigia è quella di partenza, quella azzurra il passaggio intermedio, quella verde il risultato. Prova altre coppie e cerca due trasformazioni che si possano scambiare. Un suggerimento: la riduzione a metà.
:::

La riduzione a metà si scambia con tutte le altre: rimpicciolire e poi ruotare, o ruotare e poi rimpicciolire, porta nello stesso posto. Anche due allungamenti lungo gli stessi assi si possono scambiare. Appena una delle due azioni cambia gli assi lungo cui agisce l'altra, l'ordine diventa importante. Conviene provare anche con due scorrimenti orizzontali, che si sommano e quindi si scambiano senza conseguenze.

## Il formalismo {#formalismo}

::: definizione Prodotto di una matrice per un vettore
Se $\vect{a}_1$ e $\vect{a}_2$ sono le colonne di $A$, allora $A\begin{pmatrix}x\\y\end{pmatrix}=x\,\vect{a}_1+y\,\vect{a}_2$: la combinazione lineare delle colonne con coefficienti $x$ e $y$.
:::

La definizione traduce l'idea delle due frecce. Il vettore $(x,y)$ è $x\vect{e}_1+y\vect{e}_2$, e una trasformazione lineare rispetta somme e multipli, quindi lo manda in $x$ volte l'immagine della prima freccia più $y$ volte l'immagine della seconda.

::: definizione Prodotto di matrici
Il prodotto $BA$ è la matrice dell'azione «prima $A$, poi $B$». La sua colonna $j$ è $B$ applicata alla colonna $j$ di $A$. L'elemento nella riga $i$ e nella colonna $j$ è

$$(BA)_{ij}=b_{i1}a_{1j}+b_{i2}a_{2j}+\dots$$

cioè la riga $i$ di $B$ moltiplicata, elemento per elemento, per la colonna $j$ di $A$.
:::

L'ordine di scrittura può confondere: in $BA\vect{x}$ agisce per prima la matrice più vicina al vettore, quella a destra, come in $f(g(x))$ si calcola prima $g$. Per i due fogli

$$SR=\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}0&-1\\1&0\end{pmatrix}=\begin{pmatrix}0&-1\\-1&0\end{pmatrix},\qquad RS=\begin{pmatrix}0&1\\1&0\end{pmatrix}.$$

Accanto a dove vanno le frecce c'è una seconda informazione da leggere in una matrice: di quanto cambiano le aree. Il quadrato di lati $\vect{e}_1$ ed $\vect{e}_2$, che ha area $1$, diventa il parallelogramma con lati le due colonne.

::: approfondimento Traslazioni e coordinate omogenee
Una matrice lascia sempre l'origine dov'è, perché la combinazione delle colonne con coefficienti nulli è il vettore nullo. Lo spostamento di una figura verso destra di tre unità è quindi fuori dalla portata di una matrice $2\times 2$, benché sia il movimento più semplice di tutti. La grafica al calcolatore aggira l'ostacolo aggiungendo una coordinata, come racconta la lezione sulle [applicazioni lineari](unit:applicazioni-lineari-4). Restano fuori anche le deformazioni che curvano le rette, come una lente o un'onda: lontano da un punto una matrice le descrive male, mentre vicino a un punto ne è la migliore approssimazione, ed è così che le derivate in più variabili diventano matrici.
:::

::: lettura L'area del parallelogramma
{"w":360,"h":250,"items":[{"t":"axes","o":[60,214],"x":[232,"x"],"y":[176,"y"],"sx":46,"sy":46,"xt":[[1,"1"],[3,"3"]],"yt":[[1,"1"],[2,"2"]]},{"t":"poly","pts":[[60,214],[198,168],[244,76],[106,122]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"line","p":[198,168,244,76],"c":"muted","dash":true},{"t":"line","p":[106,122,244,76],"c":"muted","dash":true},{"t":"arrow","p":[60,214,198,168],"c":"force","parte":"u"},{"t":"text","p":[228,176],"s":"(3, 1)","size":15,"c":"force","parte":"u"},{"t":"arrow","p":[60,214,106,122],"c":"force2","parte":"v"},{"t":"text","p":[102,108],"s":"(1, 2)","size":15,"c":"force2","parte":"v"},{"t":"text","p":[152.0,150.0],"s":"area 5","size":16,"c":"accent","parte":"s"}]}
---
$$\det\begin{pmatrix}\parte{u}{a}&\parte{v}{b}\\\parte{u}{c}&\parte{v}{d}\end{pmatrix}=\parte{r}{ad}-\parte{q}{bc}$$

Nel disegno la prima colonna è $(3,1)$ e la seconda $(1,2)$.
[u] $(a,c)$ : la prima colonna, dove finisce $\vect{e}_1$; qui $(3,1)$
[v] $(b,d)$ : la seconda colonna, dove finisce $\vect{e}_2$; qui $(1,2)$
[r] $ad$ : il prodotto sulla diagonale principale, qui $3\cdot 2=6$
[q] $bc$ : il prodotto sull'altra diagonale, qui $1\cdot 1=1$
[s] area : la differenza, $6-1=5$
:::

::: definizione Determinante di una matrice $2\times 2$
Il **determinante** di $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ è il numero $ad-bc$. Il suo valore assoluto è il fattore per cui si moltiplicano tutte le aree. Il segno è positivo se la trasformazione conserva il verso di rotazione, negativo se lo inverte, come fa uno specchio.
:::

| Determinante | Che cosa succede alla figura |
|---|---|
| $1$ | l'area resta uguale, il verso anche |
| $-1$ | l'area resta uguale, la figura si vede allo specchio |
| $\tfrac14$ | ogni area si riduce a un quarto |
| $0$ | la figura si schiaccia su una retta o su un punto |

Una proprietà discende dal significato, senza calcoli. Se $A$ moltiplica le aree per $\det A$ e poi $B$ le moltiplica per $\det B$, l'azione complessiva le moltiplica per il prodotto dei due numeri: $\det(BA)=\det B\,\det A$.

## Le dimostrazioni {#dimostrazione}

::: legge Area del parallelogramma
Il parallelogramma di lati $(a,c)$ e $(b,d)$, con $a,b,c,d$ positivi e $ad>bc$, ha area $ad-bc$.
:::

**Dimostrazione.** Il parallelogramma sta dentro il rettangolo di vertici $(0,0)$ e $(a+b,\,c+d)$, di area $(a+b)(c+d)=ac+ad+bc+bd$. Ciò che avanza si divide in pezzi semplici: due triangoli rettangoli di cateti $a$ e $c$, in tutto $ac$; due triangoli di cateti $b$ e $d$, in tutto $bd$; due rettangoli di lati $b$ e $c$, in tutto $2bc$. Sottraendo:

$$ac+ad+bc+bd-ac-bd-2bc=ad-bc.\qquad\square$$

::: legge Determinante di un prodotto
Per matrici $2\times 2$ vale $\det(BA)=\det B\,\det A$.
:::

**Dimostrazione.** Con $B=\begin{pmatrix}p&q\\r&s\end{pmatrix}$ e $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ si ha $BA=\begin{pmatrix}pa+qc&pb+qd\\ra+sc&rb+sd\end{pmatrix}$. Il determinante è $(pa+qc)(rb+sd)-(pb+qd)(ra+sc)$. Sviluppando, i termini $prab$ e $qscd$ compaiono con segni opposti e si cancellano. Restano $psad+qrbc-psbc-qrad$, cioè $(ps-qr)(ad-bc)$. $\square$

## Esempi svolti {#esempi}

::: esempio Confronto fra i due ordini
Dove finisce il punto $(2,1)$ con «prima rotazione, poi riflessione»? E con l'ordine opposto?

**Un passo alla volta.** La rotazione manda $(2,1)$ in $2(0,1)+1(-1,0)=(-1,2)$. La riflessione cambia segno alla seconda coordinata: $(-1,-2)$.

**Con il prodotto.** $SR\begin{pmatrix}2\\1\end{pmatrix}=2\begin{pmatrix}0\\-1\end{pmatrix}+1\begin{pmatrix}-1\\0\end{pmatrix}=\begin{pmatrix}-1\\-2\end{pmatrix}$, lo stesso punto in un colpo solo.

**L'altro ordine.** $RS\begin{pmatrix}2\\1\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}$. I due risultati sono opposti, come le due F del laboratorio.
:::

::: esempio Prodotto riga per colonna
Calcolare $BA$ con $B=\begin{pmatrix}2&1\\0&3\end{pmatrix}$ e $A=\begin{pmatrix}1&4\\2&-1\end{pmatrix}$, e controllare il determinante.

**Prima colonna.** $B$ applicata a $(1,2)$: $1(2,0)+2(1,3)=(4,6)$.

**Seconda colonna.** $B$ applicata a $(4,-1)$: $4(2,0)-(1,3)=(7,-3)$. Quindi $BA=\begin{pmatrix}4&7\\6&-3\end{pmatrix}$.

**Il controllo.** $\det B=6$, $\det A=-1-8=-9$, e il prodotto è $-54$. Direttamente: $4\cdot(-3)-7\cdot 6=-12-42=-54$.
:::

::: esempio Inversa di uno scorrimento
Lo scorrimento $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ sposta ogni punto verso destra del doppio della sua altezza. Quale matrice lo annulla?

**A parole.** Per tornare indietro si sposta ogni punto verso sinistra della stessa quantità. L'altezza dei punti è rimasta uguale, quindi la quantità si legge ancora: $B=\begin{pmatrix}1&-2\\0&1\end{pmatrix}$.

**Con il prodotto.** Le colonne di $A$ sono $(1,0)$ e $(2,1)$. $B$ le manda in $(1,0)$ e in $2(1,0)+1(-2,1)=(0,1)$: le due frecce sono tornate al loro posto, cioè $BA=I$.

**Che cosa serve per poter tornare.** Una proiezione schiaccia molti punti nello stesso posto, e nessuna matrice può sapere da dove venivano. Lo scorrimento ha determinante $1$, la proiezione $0$: la differenza sta lì.
:::

## Gli errori tipici {#errori}

::: errore Prodotto elemento per elemento
La somma di matrici si fa elemento per elemento, e viene spontaneo moltiplicare allo stesso modo. Per $R$ e $S$ si otterrebbe la matrice nulla, che manda tutto nell'origine: è chiaro che una rotazione seguita da uno specchio fa altro. Si moltiplica riga per colonna.
:::

::: errore Ordine di scrittura delle composizioni
«Prima $A$, poi $B$» si scrive $BA$. Chi scrive $AB$ calcola la sequenza opposta. Un rimedio semplice è immaginare il vettore a destra e chiedersi quale matrice lo tocca per prima.
:::

::: errore Determinante di una somma
Si ha $\det(BA)=\det B\,\det A$, e per la somma una regola simile manca. Con $A=B=I$ si ottiene $\det(A+B)=\det(2I)=4$, mentre $\det A+\det B=2$.
:::

## Esercizi {#esercizi}

::: esercizio Interpretazione geometrica di una matrice [base]
Che cosa fa $\begin{pmatrix}3&0\\0&\tfrac13\end{pmatrix}$ alle due frecce e alle aree?
>>> soluzione
**Le frecce.** $(1,0)$ diventa $(3,0)$, tre volte più lunga; $(0,1)$ diventa $(0,\tfrac13)$, tre volte più corta.
---
**Le aree.** Il determinante è $3\cdot\tfrac13=1$: ogni area resta uguale, anche se la figura cambia forma.
:::

::: esercizio Prodotti di due scorrimenti [base]
Calcola $AB$ e $BA$ con $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ e $B=\begin{pmatrix}2&0\\0&1\end{pmatrix}$.
>>> soluzione
**$AB$.** Le colonne di $B$ sono $(2,0)$ e $(0,1)$: $A$ le manda in $(2,0)$ e $(1,1)$, quindi $AB=\begin{pmatrix}2&1\\0&1\end{pmatrix}$.
---
**$BA$.** Le colonne di $A$ sono $(1,0)$ e $(1,1)$: $B$ le manda in $(2,0)$ e $(2,1)$, quindi $BA=\begin{pmatrix}2&2\\0&1\end{pmatrix}$.
---
**Il confronto.** Le due matrici sono diverse. Hanno lo stesso determinante, $2$, com'è inevitabile.
:::

::: esercizio Potenze di una rotazione di 90 gradi [medio]
Con $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ calcola $R^2$ e $R^4$. Quanto vale $R^{2026}$?
>>> soluzione
**$R^2$.** Due quarti di giro sono mezzo giro: $R^2=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}=-I$. Il calcolo riga per colonna lo conferma.
---
**$R^4$.** $(-I)(-I)=I$: dopo un giro completo ogni vettore è tornato al suo posto.
---
**La potenza grande.** $2026=4\cdot 506+2$, quindi $R^{2026}=(R^4)^{506}R^2=-I$.
:::

::: esercizio Divisori dello zero [medio]
Trova due matrici $2\times 2$ diverse da zero il cui prodotto sia la matrice nulla. Perché con i numeri è impossibile?
>>> soluzione
**L'idea.** Serve una prima azione che porti tutto dentro una retta e una seconda che schiacci proprio quella retta.
---
**Un esempio.** $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ proietta sull'asse $x$, $B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$ sull'asse $y$. Infatti $BA=\begin{pmatrix}0&0\\0&0\end{pmatrix}$.
---
**I numeri.** Un numero diverso da zero ha sempre un inverso, che permette di semplificare. Queste matrici hanno determinante nullo e sono prive di inversa.
:::

::: esercizio Centro dell'algebra delle matrici [avanzato]
Quali matrici $C=\begin{pmatrix}p&q\\r&s\end{pmatrix}$ soddisfano $CA=AC$ per ogni matrice $A$?
>>> soluzione
**Prima prova.** Con $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ si ha $CA=\begin{pmatrix}p&0\\r&0\end{pmatrix}$ e $AC=\begin{pmatrix}p&q\\0&0\end{pmatrix}$. Devono coincidere, quindi $q=r=0$.
---
**Seconda prova.** Con $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ si ha $CA=\begin{pmatrix}0&p\\0&0\end{pmatrix}$ e $AC=\begin{pmatrix}0&s\\0&0\end{pmatrix}$, quindi $p=s$.
---
**La risposta.** Restano le matrici $pI$, gli ingrandimenti uguali in ogni direzione. Queste si scambiano davvero con tutte: $(pI)A=pA=A(pI)$.
:::

## Hai capito? {#domande}

::: domanda Composizione nell'ordine richiesto
Si vuole prima raddoppiare le lunghezze orizzontali con $D$ e poi ruotare con $R$. Quale prodotto descrive la sequenza?
(x) $RD$ | Agisce per prima la matrice a contatto con il vettore: in $RD\vect{x}$ è $D$.
( ) $DR$ | Così si ruota per prima cosa, e l'allungamento orizzontale colpisce la figura già girata.
( ) È indifferente, perché il determinante è lo stesso. | Il determinante dei due prodotti coincide, le matrici no: la figura finale è diversa.
:::

::: domanda Significato di un determinante nullo
Una matrice $2\times 2$ ha determinante zero. Quale affermazione è vera?
( ) È la matrice nulla. | La proiezione $\begin{pmatrix}1&0\\0&0\end{pmatrix}$ ha determinante zero e lascia fermi tutti i punti dell'asse $x$.
(x) Le sue colonne stanno sulla stessa retta. | Il parallelogramma ha area nulla quando i due lati hanno la stessa direzione, oppure uno di essi è nullo.
( ) Lascia ogni area uguale. | Per conservare le aree serve $\lvert\det A\rvert=1$.
:::

::: domanda Composizione di due riflessioni
Si applicano due riflessioni una dopo l'altra. Che cosa si può dire del risultato?
( ) È ancora una riflessione. | Una riflessione ha determinante $-1$, mentre qui il determinante è $(-1)(-1)=1$.
( ) È sempre l'identità. | Lo è quando i due specchi coincidono. Con specchi diversi si ottiene una rotazione.
(x) Conserva il verso delle figure. | Il determinante è $1$: il secondo specchio rimette a posto ciò che il primo aveva rovesciato.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Le colonne di una matrice sono le immagini di $(1,0)$ e $(0,1)$.
- $BA$ significa prima $A$, poi $B$, e in generale $BA\neq AB$.
- Il determinante dice di quanto si moltiplicano le aree; il segno dice se la figura si vede allo specchio.
- Determinante zero significa che una dimensione è andata persa.
- $\det(BA)=\det B\,\det A$.
:::

**Prima di questa lezione**: i vettori nel piano e [Equazioni lineari e insieme delle soluzioni](unit:sistemi-lineari-1).

**Dopo questa lezione**: [Prodotto, inversa, determinante](unit:matrici-e-determinanti-2), con matrici di ogni dimensione.

**Per approfondire**: G. Strang, *Introduction to Linear Algebra*, i capitoli sul prodotto e sui determinanti; la serie video *Essence of Linear Algebra* di 3Blue1Brown.
