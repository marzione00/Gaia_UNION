---
unit: sistemi-lineari-1
titolo: Equazioni lineari e insieme delle soluzioni
sottotitolo: Rette, combinazioni e i tre esiti possibili
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Miscela di due soluzioni
In un laboratorio ci sono due soluzioni di acqua e alcol, una al $20\%$ e una al $50\%$. Servono $9$ litri al $30\%$. Quanti litri si prendono dalla prima e quanti dalla seconda?
:::

Le incognite sono due: $x$ litri della prima soluzione, $y$ della seconda. Le richieste sono altrettante. La prima riguarda il volume, $x+y=9$. La seconda riguarda l'alcol: $0{,}2x+0{,}5y$ deve fare il $30\%$ di $9$, cioè $2{,}7$ litri. Moltiplicando per dieci si evita la virgola e resta $2x+5y=27$.

Ciascuna richiesta, da sola, ammette infinite risposte: nove litri in tutto si ottengono con $4$ e $5$, con $8$ e $1$, con $6{,}5$ e $2{,}5$. La domanda è quali coppie rispettano tutte e due le condizioni insieme.

## L'idea in parole {#idea}

::: idea Ogni equazione scarta dei punti
Una coppia di numeri è un punto del piano. Un'equazione lineare conserva i punti di una retta e scarta tutti gli altri. Risolvere un sistema significa trovare i punti sopravvissuti a ogni scarto: quelli che le rette hanno in comune.
:::

È il modo in cui si localizza un telefono o si interpreta una mappa del tesoro. Un indizio dice «sei su questa strada», un altro dice «sei su quest'altra», e l'incrocio risponde. Ogni indizio restringe la zona, e nessuno la restringe da solo a un punto.

L'analogia ha due limiti.

- Gli indizi di una mappa sono scritti da qualcuno che conosce la risposta, quindi si accordano. Le equazioni possono contraddirsi, e allora nessun punto le soddisfa.
- Una mappa ha due dimensioni. Con tre incognite ogni equazione è un piano nello spazio, con dieci incognite il disegno sparisce, mentre il calcolo resta lo stesso.

C'è anche un secondo modo di leggere lo stesso problema, e conviene averli presenti entrambi. Nel secondo modo $x$ e $y$ sono dosi. Un litro della prima soluzione porta $1$ litro di volume e, nella scala scelta, $2$ parti di alcol: è il vettore $(1,2)$. Un litro della seconda è il vettore $(1,5)$. Si cercano le dosi con cui sommare i due vettori per arrivare a $(9,27)$. Le rette sono le righe del sistema, i vettori sono le sue colonne.

## L'esperimento guidato {#esperimento}

Il laboratorio parte dal sistema $2x+y=5$, $x-y=1$, scritto come tabella: i coefficienti a sinistra della barra, i termini noti a destra. Ogni riga ha la sua retta.

::: previsione Invarianza dell'insieme delle soluzioni
Alla seconda riga si aggiunge la prima moltiplicata per $-\tfrac12$. Che cosa resta uguale nel disegno?
( ) Tutte e due le rette, perché l'operazione è lecita.
( ) La seconda retta, che cambia soltanto scrittura.
(x) La prima retta e il punto d'incontro.
( ) Soltanto l'inclinazione della seconda retta.
>>> esito
La seconda riga diventa $0,\,-\tfrac32,\,-\tfrac32$, cioè $y=1$: la seconda retta ruota attorno al punto comune fino a mettersi orizzontale. Il punto $(2,1)$ resta, perché chi soddisfa due equazioni soddisfa anche la loro combinazione. Quando la retta è orizzontale, una delle due incognite si legge a vista.
:::

::: laboratorio gauss
{"matrice":[[2,1,5],[1,-1,1]]}
---
Applica la mossa proposta con $k=-1/2$ e guarda la retta arancione. Poi continua con «Prossima mossa»: alla fine le due rette sono una verticale e una orizzontale, e il punto è scritto nell'ultima colonna.
:::

Il disegno mostra il senso di tutto il metodo che verrà. Risolvere un sistema significa sostituirlo con un altro, più comodo, che ha gli stessi punti in comune. Le rette cambiano a ogni mossa; la risposta era già lì dall'inizio.

## Il formalismo {#formalismo}

::: definizione Equazione e sistema lineare
Un'**equazione lineare** nelle incognite $x_1,\dots,x_n$ ha la forma $a_1x_1+a_2x_2+\dots+a_nx_n=b$, con $a_1,\dots,a_n$ e $b$ numeri dati. Un **sistema lineare** è un elenco di equazioni lineari nelle stesse incognite. Una **soluzione** è una $n$-upla di numeri che le soddisfa tutte.
:::

La parola *lineare* esclude prodotti fra incognite, potenze, radici: $xy=3$ e $x^2+y=1$ restano fuori. I numeri del sistema si raccolgono in una matrice e in un vettore, e il sistema diventa una sola uguaglianza, $A\vect{x}=\vect{b}$. Per il problema iniziale

$$\begin{pmatrix}1&1\\2&5\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}9\\27\end{pmatrix}.$$

::: lettura Lo stesso sistema letto per colonne
{"w":460,"h":278,"items":[{"t":"axes","o":[46,250],"x":[390,"volume"],"y":[232,"alcol"],"sx":34,"sy":8,"xt":[[3,"3"],[6,"6"],[9,"9"]],"yt":[[12,"12"],[27,"27"]]},{"t":"circle","p":[80,234,3.2],"c":"force","parte":"x"},{"t":"circle","p":[114,218,3.2],"c":"force","parte":"x"},{"t":"circle","p":[148,202,3.2],"c":"force","parte":"x"},{"t":"circle","p":[182,186,3.2],"c":"force","parte":"x"},{"t":"circle","p":[216,170,3.2],"c":"force","parte":"x"},{"t":"arrow","p":[46,250,250,154],"c":"force","parte":"x"},{"t":"arrow","p":[250,154,352,34],"c":"force2","parte":"y"},{"t":"circle","p":[284,114,3.2],"c":"force2","parte":"y"},{"t":"circle","p":[318,74,3.2],"c":"force2","parte":"y"},{"t":"arrow","p":[46,250,80,234],"c":"force3","w":3.6,"parte":"a"},{"t":"text","p":[64,222],"s":"(1, 2)","size":14,"c":"force3","parte":"a"},{"t":"arrow","p":[250,154,284,114],"c":"force4","w":3.6,"parte":"c"},{"t":"text","p":[314,130],"s":"(1, 5)","size":14,"c":"force4","parte":"c"},{"t":"text","p":[134,188],"s":"6 ×","size":15,"c":"force","parte":"x"},{"t":"text","p":[276.4,86],"s":"3 ×","size":15,"c":"force2","parte":"y"},{"t":"circle","p":[352,34,6],"c":"accent","parte":"b"},{"t":"text","p":[350,22],"s":"(9, 27)","size":15,"c":"accent","parte":"b"}]}
---
$$\parte{x}{x}\,\parte{a}{\begin{pmatrix}1\\2\end{pmatrix}}+\parte{y}{y}\,\parte{c}{\begin{pmatrix}1\\5\end{pmatrix}}=\parte{b}{\begin{pmatrix}9\\27\end{pmatrix}}$$

Nel disegno la scala verticale è compressa, per far entrare tutto.
[a] $\begin{pmatrix}1\\2\end{pmatrix}$ : un litro della prima soluzione, cioè la prima colonna della matrice
[c] $\begin{pmatrix}1\\5\end{pmatrix}$ : un litro della seconda soluzione, la seconda colonna
[x] $x$ : quante volte si prende la prima colonna, qui $6$
[y] $y$ : quante volte si prende la seconda, qui $3$
[b] $\begin{pmatrix}9\\27\end{pmatrix}$ : il bersaglio, volume e alcol richiesti
:::

::: definizione Combinazione lineare
Una **combinazione lineare** dei vettori $\vect{a}_1,\dots,\vect{a}_n$ è una somma $x_1\vect{a}_1+\dots+x_n\vect{a}_n$, con $x_1,\dots,x_n$ numeri. Il sistema $A\vect{x}=\vect{b}$ ha soluzione esattamente quando $\vect{b}$ è una combinazione lineare delle colonne di $A$.
:::

Due rette nel piano si incontrano, sono parallele oppure coincidono. Gli esiti possibili sono dunque tre, e restano tre con qualunque numero di equazioni e di incognite.

| Per righe | Per colonne | Soluzioni |
|---|---|---|
| le rette si incontrano in un punto | $\vect{b}$ si raggiunge in un modo solo | una |
| le rette coincidono | $\vect{b}$ si raggiunge in infiniti modi | infinite |
| le rette sono parallele e distinte | $\vect{b}$ resta fuori portata | nessuna |

Con tre incognite il disegno cambia oggetti e conserva il ragionamento. Ogni equazione è un piano. Due piani si incontrano di solito lungo una retta, e un terzo piano taglia quella retta in un punto: è il caso della soluzione unica. Se il terzo piano contiene la retta le soluzioni sono infinite; se le corre accanto, parallelo, sono zero. Il caso impossibile può presentarsi anche quando i piani si incontrano a due a due, come le tre facce laterali di una tenda: ogni coppia ha una retta in comune, e nessun punto appartiene a tutti e tre.

La lettura per colonne ha un vantaggio quando le equazioni sono molte. Un sistema di cento equazioni in due incognite è difficile da immaginare come cento rette. Per colonne resta una domanda sola: il vettore $\vect{b}$, che ha cento numeri, sta nel piano formato dalle combinazioni di due vettori? In genere la risposta è negativa, e la stazione dedicata alle [proiezioni](unit:ortogonalita-e-minimi-quadrati-1) mostra come cercare allora il punto più vicino.

## Le dimostrazioni {#dimostrazione}

::: legge Numero delle soluzioni
Un sistema lineare che ha due soluzioni diverse ne ha infinite.
:::

**Dimostrazione.** Siano $\vect{p}$ e $\vect{q}$ due soluzioni diverse di $A\vect{x}=\vect{b}$. Per ogni numero $t$ consideriamo $\vect{x}_t=\vect{p}+t(\vect{q}-\vect{p})$, un punto della retta che passa per $\vect{p}$ e $\vect{q}$. Il prodotto per $A$ rispetta somme e multipli, quindi

$$A\vect{x}_t=A\vect{p}+t(A\vect{q}-A\vect{p})=\vect{b}+t(\vect{b}-\vect{b})=\vect{b}.$$

Ogni $\vect{x}_t$ è una soluzione. Poiché $\vect{q}-\vect{p}\neq\vect{0}$, valori diversi di $t$ danno punti diversi, e le soluzioni sono infinite. $\square$

::: legge Invarianza delle soluzioni per combinazione
Sostituendo in un sistema l'equazione $E_i$ con $E_i+kE_j$, dove $j\neq i$ e $k$ è un numero qualsiasi, le soluzioni restano le stesse.
:::

**Dimostrazione.** Chi soddisfa $E_i$ ed $E_j$ soddisfa anche $E_i+kE_j$, perché a uguaglianze si aggiungono uguaglianze: nessuna soluzione si perde. Viceversa, dal sistema nuovo si torna al vecchio con una mossa dello stesso tipo, aggiungendo a $E_i+kE_j$ l'equazione $E_j$ moltiplicata per $-k$. Lo stesso ragionamento, percorso al contrario, mostra che nessuna soluzione si è aggiunta. $\square$

## Esempi svolti {#esempi}

::: esempio Sistema di una miscela
Risolvere $x+y=9$, $2x+5y=27$.

**Una combinazione che elimina $x$.** Dalla seconda equazione si toglie il doppio della prima: $2x+5y-2(x+y)=27-18$, cioè $3y=9$ e $y=3$.

**L'altra incognita.** Dalla prima, $x=9-3=6$.

**Il controllo.** Sei litri al $20\%$ contengono $1{,}2$ litri di alcol, tre litri al $50\%$ ne contengono $1{,}5$. In tutto $2{,}7$ litri su $9$: il $30\%$.

**La lettura per colonne.** $6\,(1,2)+3\,(1,5)=(6+3,\;12+15)=(9,27)$.
:::

::: esempio Discussione di un sistema con parametri
Quante soluzioni ha il sistema $x+2y=3$, $2x+ky=c$, al variare di $k$ e $c$?

**La combinazione.** Togliendo dalla seconda il doppio della prima resta $(k-4)\,y=c-6$.

**Se $k\neq 4$** si può dividere: $y=\dfrac{c-6}{k-4}$, e poi $x=3-2y$. La soluzione è una sola, qualunque sia $c$. Le rette hanno pendenze diverse e si incontrano.

**Se $k=4$ e $c=6$** resta $0=0$, sempre vera. La seconda equazione è il doppio della prima, le rette coincidono e le soluzioni sono $(3-2t,\;t)$ per ogni $t$.

**Se $k=4$ e $c\neq 6$** resta $0=c-6$, falsa. Le rette sono parallele e nessun punto va bene.
:::

## Gli errori tipici {#errori}

::: errore Conteggio delle equazioni come criterio
«Due equazioni e due incognite, quindi una soluzione». Il conteggio dà soltanto un'aspettativa. Le equazioni $x+2y=3$ e $2x+4y=6$ sono due sulla carta e una sola nella sostanza; con $2x+4y=7$ al posto della seconda le soluzioni spariscono.
:::

::: errore Identità $0=0$ letta come soluzione nulla
Quando il calcolo arriva a $0=0$ qualcuno conclude $x=0$ e $y=0$. L'uguaglianza $0=0$ dice che un'equazione era superflua e parla di infinite soluzioni, sempre che le altre siano compatibili. A segnalare l'assenza di soluzioni è invece un'uguaglianza falsa, come $0=1$.
:::

::: errore Verifica di una sola equazione
La coppia $(4,5)$ soddisfa $x+y=9$, e chi si ferma alla prima verifica la accetta. Una soluzione deve passare tutte le equazioni: nella seconda $(4,5)$ dà $8+25=33$, lontano da $27$.
:::

## Esercizi {#esercizi}

::: esercizio Sistema dei biglietti di un museo [base]
Un museo ha venduto $50$ biglietti fra interi, a $8$ euro, e ridotti, a $5$ euro, incassando $310$ euro. Quanti erano gli interi?
>>> soluzione
**Le equazioni.** Con $x$ interi e $y$ ridotti: $x+y=50$ e $8x+5y=310$.
---
**La combinazione.** Dalla seconda si toglie cinque volte la prima: $3x=310-250=60$, quindi $x=20$.
---
**Il controllo.** $20$ interi e $30$ ridotti: $160+150=310$ euro.
:::

::: esercizio Classificazione di tre sistemi [base]
Senza trovare le soluzioni, di' quante ne hanno i sistemi: a) $3x-y=2$, $6x-2y=4$; b) $3x-y=2$, $6x-2y=5$; c) $3x-y=2$, $x+y=2$.
>>> soluzione
**Il confronto.** In a) e b) la seconda riga dei coefficienti è il doppio della prima: le rette hanno la stessa direzione.
---
**Il termine noto decide.** In a) anche $4$ è il doppio di $2$: le rette coincidono, infinite soluzioni. In b) il doppio di $2$ è $4$, mentre c'è $5$: rette parallele, nessuna soluzione.
---
**L'ultimo.** In c) le righe $(3,-1)$ e $(1,1)$ non sono proporzionali, quindi le rette si incontrano in un punto solo, $(1,1)$.
:::

::: esercizio Coefficienti di una combinazione lineare [medio]
Il vettore $(4,7)$ è una combinazione lineare di $(1,2)$ e $(2,3)$? Con quali coefficienti? E di $(1,2)$ e $(2,4)$?
>>> soluzione
**Il sistema.** Si cerca $x(1,2)+y(2,3)=(4,7)$, cioè $x+2y=4$ e $2x+3y=7$.
---
**La soluzione.** Togliendo dalla seconda il doppio della prima: $-y=-1$, quindi $y=1$ e $x=2$. Infatti $2(1,2)+(2,3)=(4,7)$.
---
**Il secondo caso.** Il vettore $(2,4)$ è il doppio di $(1,2)$: le combinazioni sono tutte multiple di $(1,2)$. Poiché $(4,7)$ ha il secondo numero diverso dal doppio del primo, resta fuori portata.
:::

::: esercizio Concorrenza di tre rette [medio]
Per quale valore di $c$ le tre rette $x+y=5$, $x-y=1$ e $2x+3y=c$ passano per uno stesso punto?
>>> soluzione
**Le prime due.** Sommandole si ha $2x=6$, quindi $x=3$ e $y=2$.
---
**La terza.** Il punto $(3,2)$ deve stare anche sulla terza retta: $c=2\cdot 3+3\cdot 2=12$.
---
**La lettura.** Con $c=12$ il sistema di tre equazioni in due incognite ha una soluzione. Con ogni altro valore ne ha zero: le tre rette formano un triangolo, e nessun punto sta su tutte e tre.
:::

::: esercizio Differenza di due soluzioni [avanzato]
Le terne $(1,2,0)$ e $(3,1,1)$ sono soluzioni di uno stesso sistema $A\vect{x}=\vect{b}$. Trova altre due soluzioni, e una soluzione non nulla di $A\vect{x}=\vect{0}$.
>>> soluzione
**La differenza.** Sia $\vect{d}=(3,1,1)-(1,2,0)=(2,-1,1)$. Allora $A\vect{d}=\vect{b}-\vect{b}=\vect{0}$: è la soluzione richiesta di $A\vect{x}=\vect{0}$.
---
**La retta delle soluzioni.** Ogni $(1,2,0)+t(2,-1,1)$ risolve il sistema.
---
**Due esempi.** Con $t=2$ si ottiene $(5,0,2)$, con $t=-1$ si ottiene $(-1,3,-1)$. La matrice $A$ è rimasta sconosciuta: è bastata la linearità.
:::

## Hai capito? {#domande}

::: domanda Numero possibile di soluzioni
Un sistema lineare può avere esattamente due soluzioni?
( ) Sì, se le equazioni sono due. | Il numero di equazioni conta poco. Due soluzioni diverse individuano una retta intera di soluzioni.
(x) Mai: con due ne ha infinite. | Tutti i punti della retta che passa per le due soluzioni risolvono il sistema. Due soluzioni esatte sono tipiche delle equazioni di secondo grado.
( ) Sì, quando le rette sono parallele. | Rette parallele e distinte hanno zero punti in comune, e rette coincidenti ne hanno infiniti.
:::

::: domanda Interpretazione per righe e per colonne
Il sistema $A\vect{x}=\vect{b}$ è senza soluzioni. Che cosa si può dire delle colonne di $A$?
(x) Nessuna loro combinazione lineare dà $\vect{b}$. | È la lettura per colonne: risolvere il sistema significa scrivere $\vect{b}$ come combinazione delle colonne.
( ) Sono tutte uguali a zero. | Colonne nulle renderebbero impossibile il sistema per ogni $\vect{b}$ diverso da zero, ma bastano colonne proporzionali fra loro.
( ) Sono più numerose delle righe. | Il numero di colonne, da solo, decide poco: $x+y=1$, $x+y=2$ ha due colonne e due righe ed è impossibile.
:::

::: domanda Effetto di un'operazione elementare
A una riga si aggiunge un multiplo di un'altra. Quale effetto ha sul sistema?
( ) Cambia le soluzioni, perché cambia le rette. | Le rette cambiano davvero, e il loro punto comune resta lo stesso.
( ) Toglie un'equazione. | Il numero di righe resta uguale. Una riga può diventare tutta zeri, quando era una combinazione delle altre.
(x) Conserva esattamente le soluzioni. | La mossa si può annullare con una mossa dello stesso tipo, quindi nessuna soluzione si perde e nessuna si aggiunge.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Per righe, ogni equazione è una retta o un piano, e le soluzioni sono i punti comuni.
- Per colonne, si cercano le dosi con cui combinare le colonne di $A$ per ottenere $\vect{b}$.
- Le soluzioni sono zero, una o infinite.
- Aggiungere a una riga un multiplo di un'altra cambia le rette e conserva le soluzioni.
- $0=0$ segnala un'equazione superflua, $0=1$ un sistema impossibile.
:::

**Prima di questa lezione**: le equazioni di primo grado e la retta nel piano, nella prima galassia.

**Dopo questa lezione**: [Riduzione a gradini, rango e parametri liberi](unit:sistemi-lineari-2), dove la tabella prende una forma che dice da sola quante sono le soluzioni.

**Per approfondire**: G. Strang, *Introduction to Linear Algebra*, il capitolo iniziale sulla lettura per righe e per colonne.
