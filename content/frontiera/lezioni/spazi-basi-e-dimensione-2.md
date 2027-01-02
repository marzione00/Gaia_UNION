---
unit: spazi-basi-e-dimensione-2
titolo: Spazi vettoriali, basi, dimensione
sottotitolo: Le regole comuni a frecce, polinomi, segnali e tabelle
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Struttura comune di vettori e polinomi
Due frecce si sommano mettendole in fila. Due polinomi si sommano raccogliendo i termini simili. Due suoni si sommano quando due strumenti suonano insieme. Sono oggetti lontanissimi, e per ciascuno si può chiedere quanti ingredienti servano a costruirli tutti. Conviene risolvere il problema tre volte, oppure una volta sola?
:::

La matematica sceglie la seconda strada. Isola le poche regole che la somma e il prodotto per un numero rispettano in tutti e tre i casi, e ragiona soltanto con quelle. Ogni teorema dimostrato così vale per le frecce, per i polinomi, per i suoni, e per oggetti che nessuno ha ancora immaginato. Il prezzo è un linguaggio più astratto, che gli esempi rendono familiare.

## L'idea in parole {#idea}

::: idea Contano le operazioni, conta poco la natura degli oggetti
Uno spazio vettoriale è un insieme in cui si possono fare combinazioni lineari senza mai uscirne, con le regole dell'algebra che ci si aspetta. Una base è un gruppo di elementi con cui ogni altro si scrive in un modo e uno solo. Scelta una base, ogni oggetto diventa una lista di numeri, e i calcoli tornano a essere quelli già noti.
:::

Succede lo stesso con gli scacchi: i pezzi possono essere di legno, di vetro, oppure punti luminosi su uno schermo. La partita dipende dalle mosse permesse, e chi conosce le mosse sa giocare con qualunque scacchiera.

L'analogia ha due limiti.

- Le regole degli scacchi sono una convenzione. Quelle di uno spazio vettoriale sono scelte perché somme e multipli si comportano davvero così in moltissime situazioni.
- I pezzi degli scacchi sono in numero finito, con i vettori si lavora in insiemi infiniti. A renderli maneggevoli è la base, che spesso contiene pochi elementi.

## L'esperimento guidato {#esperimento}

::: previsione Dimensione dello spazio delle parabole
I polinomi di grado al massimo $2$ formano uno spazio. Quanti numeri servono per individuarne uno, e quale gruppo di polinomi è una base?
( ) Due numeri, il massimo grado e il coefficiente davanti; base $x,\;x^2$.
(x) Tre numeri; per esempio $1,\;x-1,\;(x-1)^2$ è una base.
( ) Tre numeri, e l'unica base è $1,\;x,\;x^2$.
( ) Infiniti numeri, uno per ogni valore di $x$.
>>> esito
Un polinomio $a+bx+cx^2$ è individuato dai tre coefficienti. La base più comoda è $1,x,x^2$, e ce ne sono infinite altre. Con $1,\,x-1,\,(x-1)^2$ i coefficienti sono il valore, la pendenza e metà della curvatura nel punto $x=1$: una descrizione più utile, se interessa quel punto.
:::

::: laboratorio gauss
{"matrice":[[1,-1,1,3],[0,1,-2,4],[0,0,1,1]],"termini":true}
---
Il laboratorio converte $3+4x+x^2$ nella base $1,\,x-1,\,(x-1)^2$. Le prime tre colonne contengono i tre elementi della nuova base, l'ultima il polinomio, tutti scritti rispetto a $1,x,x^2$. Riduci e leggi le tre coordinate.
:::

Si trova $8,\,6,\,1$, cioè $3+4x+x^2=8+6(x-1)+(x-1)^2$. Lo si controlla in due modi. Sviluppando: $8+6x-6+x^2-2x+1=3+4x+x^2$. Oppure con le derivate: per $x=1$ il valore è $1+4+3=8$ e la pendenza $2\cdot 1+4=6$. La matrice ha lavorato su polinomi senza sapere che cosa fossero, perché le bastavano le coordinate.

## Il formalismo {#formalismo}

::: definizione Spazio vettoriale
Uno **spazio vettoriale** reale è un insieme $V$ con una somma e un prodotto per i numeri reali, i cui risultati restano in $V$, tali che: la somma è commutativa e associativa, ha un elemento nullo $\vect{0}$ e ogni $\vect{v}$ ha un opposto $-\vect{v}$; inoltre $1\vect{v}=\vect{v}$, $a(b\vect{v})=(ab)\vect{v}$, $a(\vect{v}+\vect{w})=a\vect{v}+a\vect{w}$, $(a+b)\vect{v}=a\vect{v}+b\vect{v}$.
:::

Sono esempi $\mathbb{R}^n$, i polinomi $\mathcal{P}_n$ di grado al massimo $n$, le matrici $m\times n$, le successioni, le funzioni definite su un intervallo.

::: definizione Sottospazio
Un sottoinsieme $U$ di $V$ è un **sottospazio** se contiene $\vect{0}$ e se, presi due suoi elementi $\vect{u},\vect{w}$ e un numero $c$, contiene anche $\vect{u}+\vect{w}$ e $c\,\vect{u}$.
:::

Un sottospazio è a sua volta uno spazio vettoriale. Le rette e i piani di $\mathbb{R}^3$ lo sono quando passano per l'origine; le soluzioni di un sistema omogeneo lo sono sempre.

::: definizione Base e dimensione
Una **base** di $V$ è un gruppo ordinato di vettori indipendenti che genera $V$. Se $V$ ha una base con $n$ elementi, $n$ si chiama **dimensione** di $V$ e si scrive $\dim V=n$. Lo spazio che contiene soltanto $\vect{0}$ ha dimensione $0$.
:::

Perché la definizione di dimensione abbia senso, tutte le basi devono avere lo stesso numero di elementi. È la legge centrale della lezione.

::: legge Invarianza della dimensione
Se $V$ è generato da $n$ vettori, ogni gruppo di più di $n$ vettori di $V$ è dipendente. Di conseguenza due basi di $V$ hanno lo stesso numero di elementi.
:::

::: lettura Un oggetto e la sua lista di coordinate
{"w":460,"h":234,"items":[{"t":"text","p":[104,26],"s":"oggetto","size":14,"c":"muted"},{"t":"text","p":[252,26],"s":"base","size":14,"c":"muted"},{"t":"text","p":[384,26],"s":"coordinate","size":14,"c":"muted"},{"t":"rect","vuoto":true,"p":[20,42,168,46],"c":"accent","r":9,"parte":"v"},{"t":"text","p":[104,61],"s":"freccia","size":12.5,"c":"muted"},{"t":"text","p":[104,79],"s":"(3, 3)","size":15,"c":"accent","parte":"v"},{"t":"arrow","p":[194,68,322,68],"c":"force","w":2.6,"parte":"b"},{"t":"text","p":[254,59],"s":"b₁, b₂","size":14,"i":true,"c":"force","parte":"b"},{"t":"rect","vuoto":true,"p":[328,42,112,46],"c":"force2","r":9,"parte":"c"},{"t":"text","p":[384,71],"s":"2, 1","size":16,"c":"force2","parte":"c"},{"t":"rect","vuoto":true,"p":[20,104,168,46],"c":"accent","r":9,"parte":"v"},{"t":"text","p":[104,123],"s":"polinomio","size":12.5,"c":"muted"},{"t":"text","p":[104,141],"s":"3 + 4x + x²","size":15,"c":"accent","parte":"v"},{"t":"arrow","p":[194,130,322,130],"c":"force","w":2.6,"parte":"b"},{"t":"text","p":[254,121],"s":"1, x, x²","size":14,"i":true,"c":"force","parte":"b"},{"t":"rect","vuoto":true,"p":[328,104,112,46],"c":"force2","r":9,"parte":"c"},{"t":"text","p":[384,133],"s":"3, 4, 1","size":16,"c":"force2","parte":"c"},{"t":"rect","vuoto":true,"p":[20,166,168,46],"c":"accent","r":9,"parte":"v"},{"t":"text","p":[104,185],"s":"suono","size":12.5,"c":"muted"},{"t":"text","p":[104,203],"s":"0,5 sin t + 2 sin 2t","size":15,"c":"accent","parte":"v"},{"t":"arrow","p":[194,192,322,192],"c":"force","w":2.6,"parte":"b"},{"t":"text","p":[254,183],"s":"sin t, sin 2t","size":14,"i":true,"c":"force","parte":"b"},{"t":"rect","vuoto":true,"p":[328,166,112,46],"c":"force2","r":9,"parte":"c"},{"t":"text","p":[384,195],"s":"0,5; 2","size":16,"c":"force2","parte":"c"}]}
---
$$\parte{v}{\vect{v}}=\parte{c}{c_1}\parte{b}{\vect{b}_1}+\parte{c}{c_2}\parte{b}{\vect{b}_2}+\dots+\parte{c}{c_n}\parte{b}{\vect{b}_n}\quad\longleftrightarrow\quad\parte{c}{(c_1,c_2,\dots,c_n)}$$

[v] $\vect{v}$ : l'oggetto: una freccia, un polinomio, un segnale
[b] $\vect{b}_i$ : gli elementi della base, scelti una volta per tutte
[c] $c_i$ : le coordinate, uniche: con esse si calcola come in $\mathbb{R}^n$
:::

| Spazio | Una base | Dimensione |
|---|---|---|
| $\mathbb{R}^n$ | $\vect{e}_1,\dots,\vect{e}_n$ | $n$ |
| $\mathcal{P}_n$ | $1,x,\dots,x^n$ | $n+1$ |
| matrici $m\times n$ | un $1$ in un posto e $0$ altrove | $mn$ |
| soluzioni di $A\vect{x}=\vect{0}$, $n$ incognite | una soluzione per ogni incognita libera | $n-\operatorname{rg}A$ |
| tutti i polinomi | $1,x,x^2,\dots$ | infinita |

Quando si conosce la dimensione $n$, metà del lavoro è già fatta: $n$ vettori indipendenti generano per forza tutto lo spazio, e $n$ vettori che generano lo spazio sono per forza indipendenti. Basta quindi controllare una delle due proprietà.

::: approfondimento Spazi vettoriali su altri campi
Nella definizione i coefficienti sono numeri reali, e in nessun passaggio conta davvero che lo siano: serve soltanto poter sommare, moltiplicare e dividere per numeri diversi da zero. Si possono quindi usare i numeri complessi, come fa la meccanica quantistica, oppure un'aritmetica con due soli numeri, $0$ e $1$, in cui $1+1=0$. In questo secondo caso i vettori sono parole di bit, la somma è la differenza bit per bit, e uno spazio di dimensione $k$ contiene esattamente $2^k$ elementi. Basi, dimensione e teoremi restano quelli di questa lezione. I codici che correggono gli errori di trasmissione nascono così.
:::

## Le dimostrazioni {#dimostrazione}

**Più di $n$ vettori sono dipendenti.** Siano $\vect{g}_1,\dots,\vect{g}_n$ i generatori e $\vect{v}_1,\dots,\vect{v}_m$ dei vettori di $V$ con $m>n$. Ogni $\vect{v}_j$ si scrive $\vect{v}_j=\sum_{i}a_{ij}\vect{g}_i$, per certi numeri $a_{ij}$. Cerchiamo coefficienti $x_1,\dots,x_m$ per cui $\sum_j x_j\vect{v}_j=\vect{0}$. Sostituendo,

$$\sum_j x_j\vect{v}_j=\sum_i\Bigl(\sum_j a_{ij}x_j\Bigr)\vect{g}_i.$$

Basta che ogni parentesi sia zero. È un sistema omogeneo con $n$ equazioni e $m>n$ incognite: i pivot sono al massimo $n$, quindi almeno un'incognita è libera e il sistema ha soluzioni diverse da quella nulla. Una di queste dà la combinazione cercata. $\square$

**Due basi hanno lo stesso numero di elementi.** Siano $B$ e $C$ due basi, con $n$ ed $m$ elementi. $B$ genera e $C$ è indipendente, quindi $m\le n$. Scambiando i ruoli, $n\le m$. Dunque $m=n$. $\square$

**In dimensione $n$, $n$ vettori indipendenti sono una base.** Se non generassero $V$, esisterebbe un vettore fuori dal loro spazio generato, e aggiungendolo si avrebbero $n+1$ vettori indipendenti. Ma $V$ è generato da $n$ vettori, e la prima parte lo vieta. $\square$

## Esempi svolti {#esempi}

::: esempio Verifica delle proprietà di sottospazio
Quali di questi insiemi di $\mathbb{R}^2$ sono sottospazi: la retta $y=2x$, la retta $y=2x+1$, il primo quadrante?

**La retta per l'origine.** Sommando $(a,2a)$ e $(b,2b)$ si ha $(a+b,\,2(a+b))$, ancora sulla retta; i multipli anche. È un sottospazio di dimensione $1$.

**La retta spostata.** Le manca $\vect{0}$, quindi si scarta subito.

**Il quadrante.** Contiene $\vect{0}$ e le somme, e però $-1\cdot(1,1)=(-1,-1)$ ne esce. Basta una combinazione che scappa per dire di no.
:::

::: esempio Polinomi con una radice assegnata
Trovare una base dei polinomi $p$ di $\mathcal{P}_2$ con $p(2)=0$.

**È un sottospazio.** Se $p(2)=0$ e $q(2)=0$, anche $(p+q)(2)=0$ e $(cp)(2)=0$.

**La condizione.** Con $p=a+bx+cx^2$ si chiede $a+2b+4c=0$: un'equazione in tre incognite, quindi due parametri liberi. Con $b=1,c=0$ si trova $x-2$; con $b=0,c=1$ si trova $x^2-4$.

**Il risultato.** La dimensione è $2$, una meno di $\mathcal{P}_2$: ogni condizione lineare indipendente toglie una dimensione.
:::

::: esempio Dimensione delle matrici simmetriche
Una matrice $2\times 2$ è **simmetrica** se coincide con la sua trasposta, cioè $\begin{pmatrix}a&b\\b&d\end{pmatrix}$. Che dimensione hanno?

**La scomposizione.** $a\begin{pmatrix}1&0\\0&0\end{pmatrix}+b\begin{pmatrix}0&1\\1&0\end{pmatrix}+d\begin{pmatrix}0&0\\0&1\end{pmatrix}$, con coefficienti liberi: dimensione $3$.

**In generale.** Per matrici $n\times n$ si scelgono la diagonale e la parte sopra: $n+\tfrac{n(n-1)}{2}=\tfrac{n(n+1)}{2}$ numeri.
:::

::: esempio Dipendenza lineare di tre funzioni
Le funzioni $1$, $\cos 2t$ e $\sin^2 t$ sono indipendenti?

**Il sospetto.** Tre grafici diversi fanno pensare a tre ingredienti. La trigonometria ricorda però che $\cos 2t=1-2\sin^2 t$.

**La relazione.** $1\cdot 1-1\cdot\cos 2t-2\cdot\sin^2 t=0$ per ogni $t$. È una combinazione nulla con coefficienti diversi da zero: le tre funzioni sono dipendenti, e generano uno spazio di dimensione $2$.

**Attenzione al «per ogni».** Fra funzioni, essere uguale a zero significa esserlo per tutti i valori di $t$. Le funzioni $t$ e $t^2$ coincidono per $t=1$, e sono indipendenti lo stesso.
:::

## Gli errori tipici {#errori}

::: errore Sottospazio confuso con sottoinsieme
Un cerchio, un segmento, una parabola sono sottoinsiemi del piano, e le loro combinazioni ne escono. Un sottospazio è chiuso rispetto a somme e multipli, e per questo è dritto e passa per l'origine.
:::

::: errore Dimensione confusa con numero di componenti
Un piano per l'origine in $\mathbb{R}^3$ ha dimensione $2$, benché i suoi vettori abbiano tre componenti. La dimensione conta i parametri liberi.
:::

::: errore Unicità attribuita alla base
Unico è il numero degli elementi. Le basi sono infinite, e scegliere quella adatta è spesso il passo decisivo: gli autovettori, le funzioni seno e coseno, le basi ortonormali sono tutte scelte di questo tipo.
:::

## Esercizi {#esercizi}

::: esercizio Sottospazi di $\mathbb{R}^3$ [base]
Quali insiemi di $\mathbb{R}^3$ sono sottospazi: $x+y+z=0$; $x+y+z=1$; $xy=0$?
>>> soluzione
**Il primo.** Sì: è l'insieme delle soluzioni di un'equazione omogenea, un piano per l'origine.
---
**Il secondo.** No: gli manca il vettore nullo.
---
**Il terzo.** No: contiene $(1,0,0)$ e $(0,1,0)$, e la somma $(1,1,0)$ ha $xy=1$.
:::

::: esercizio Dimensione di spazi di matrici [base]
Trova la dimensione delle matrici $3\times 3$ diagonali, di quelle triangolari superiori e di quelle simmetriche.
>>> soluzione
**Diagonali.** Tre numeri liberi: $3$.
---
**Triangolari superiori.** Diagonale e parte sopra: $3+3=6$.
---
**Simmetriche.** Scelta la parte triangolare superiore, il resto è obbligato: ancora $6$.
:::

::: esercizio Base e coordinate su un piano [medio]
Trova una base del piano $2x-y+3z=0$ e le coordinate di $(1,5,1)$ rispetto a essa.
>>> soluzione
**I parametri.** Da $y=2x+3z$: $(x,\,2x+3z,\,z)=x(1,2,0)+z(0,3,1)$.
---
**La base.** $(1,2,0)$ e $(0,3,1)$ sono indipendenti e generano il piano.
---
**Le coordinate.** $(1,5,1)$ appartiene al piano, perché $2-5+3=0$. Con $x=1$ e $z=1$: $(1,2,0)+(0,3,1)=(1,5,1)$, coordinate $(1,1)$.
:::

::: esercizio Base di uno spazio di polinomi [medio]
I polinomi $1+x$, $x+x^2$, $1+x^2$ sono una base di $\mathcal{P}_2$? Scrivi $1$ come loro combinazione.
>>> soluzione
**Il determinante delle coordinate.** $\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}$ ha determinante $1(1-0)-0+1(1-0)=2$: le colonne sono indipendenti.
---
**La base.** Tre elementi indipendenti in uno spazio di dimensione $3$: è una base.
---
**La combinazione.** $\tfrac12(1+x)-\tfrac12(x+x^2)+\tfrac12(1+x^2)=1$.
:::

::: esercizio Intersezione di due piani [avanzato]
$U$ e $W$ sono sottospazi di $\mathbb{R}^3$, entrambi di dimensione $2$. Dimostra che hanno in comune almeno una retta.
>>> soluzione
**I vettori.** Sia $\vect{u}_1,\vect{u}_2$ una base di $U$ e $\vect{w}_1,\vect{w}_2$ una base di $W$. Sono quattro vettori di $\mathbb{R}^3$, quindi dipendenti.
---
**La relazione.** Esistono numeri, qualcuno diverso da zero, con $a_1\vect{u}_1+a_2\vect{u}_2+b_1\vect{w}_1+b_2\vect{w}_2=\vect{0}$.
---
**Il vettore comune.** $\vect{v}=a_1\vect{u}_1+a_2\vect{u}_2=-(b_1\vect{w}_1+b_2\vect{w}_2)$ sta in $U$ e in $W$.
---
**È diverso da zero.** Se fosse nullo, l'indipendenza delle due basi darebbe $a_1=a_2=b_1=b_2=0$, contro la scelta. Tutti i multipli di $\vect{v}$ formano la retta comune.
:::

## Hai capito? {#domande}

::: domanda Criterio di base per dimensione
In uno spazio di dimensione $5$ si trovano cinque vettori indipendenti. Che cosa resta da controllare perché siano una base?
( ) Che generino lo spazio. | È già garantito: se un vettore restasse fuori, aggiungendolo si avrebbero sei vettori indipendenti.
( ) Che siano perpendicolari. | Una base può avere angoli qualsiasi.
(x) Niente. | Il numero giusto e l'indipendenza bastano insieme.
:::

::: domanda Polinomi di grado fissato
I polinomi di grado esattamente $2$ formano uno spazio vettoriale?
(x) No, perché $x^2+(1-x^2)=1$ ha grado $0$. | La somma di due elementi esce dall'insieme, che inoltre è privo del polinomio nullo.
( ) Sì, di dimensione $3$. | Ha dimensione $3$ lo spazio dei polinomi di grado al massimo $2$.
( ) Sì, di dimensione $1$, con base $x^2$. | I multipli di $x^2$ formano uno spazio, e però $x^2+x$ ha grado $2$ e ne resta fuori.
:::

::: domanda Vincoli lineari e dimensione
In $\mathcal{P}_3$ si considerano i polinomi con $p(0)=0$ e $p(1)=0$. Che dimensione ha questo sottospazio?
( ) $1$ | Lo spazio di partenza ha dimensione $4$, una in più del grado.
(x) $2$ | Due condizioni indipendenti tolgono due dimensioni a $4$. Una base è $x(x-1)$, $x^2(x-1)$.
( ) $3$ | Una sola condizione lascerebbe dimensione $3$; qui sono due.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Uno spazio vettoriale è un insieme chiuso rispetto alle combinazioni lineari, con le regole consuete.
- Una base genera tutto ed è fatta di vettori indipendenti; ogni oggetto diventa la lista delle sue coordinate.
- Tutte le basi di uno spazio hanno lo stesso numero di elementi, la dimensione.
- In dimensione $n$, $n$ vettori indipendenti sono già una base.
- Ogni condizione lineare indipendente abbassa la dimensione di uno.
:::

**Prima di questa lezione**: [Combinazioni lineari e indipendenza](unit:spazi-basi-e-dimensione-1).

**Dopo questa lezione**: [Costruzione e cambiamento di base](unit:spazi-basi-e-dimensione-3), con i procedimenti per ogni caso.

**Per approfondire**: S. Axler, *Linear Algebra Done Right*, i primi due capitoli; P. Halmos, *Finite-Dimensional Vector Spaces*.
