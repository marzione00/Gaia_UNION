---
unit: ortogonalita-e-minimi-quadrati-2
titolo: Prodotto scalare, basi ortonormali, proiezioni
sottotitolo: Le regole dell'angolo retto in qualunque dimensione
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Somiglianza fra documenti
Un motore di ricerca descrive ogni documento con un vettore: una componente per parola, con il numero di volte in cui compare. Un testo breve e uno lungo sullo stesso argomento hanno vettori di lunghezza molto diversa. Come si misura la somiglianza senza farsi ingannare dalla lunghezza?
:::

Si guarda l'angolo. Due documenti che parlano della stessa cosa puntano in direzioni vicine, qualunque sia la loro mole. L'angolo fra due frecce si vede a occhio nel piano; in uno spazio con cinquantamila dimensioni va calcolato, e bisogna essere certi che il calcolo abbia sempre senso. Il prodotto scalare fornisce la formula, e una disuguaglianza garantisce che funzioni ovunque.

## L'idea in parole {#idea}

::: idea Direzioni che non si disturbano
Quando i vettori di una base sono perpendicolari fra loro, ogni coordinata si calcola da sola, senza sapere nulla delle altre. Con una base storta le coordinate sono intrecciate e serve un sistema. Se inoltre i vettori sono lunghi uno, la coordinata è semplicemente il prodotto scalare.
:::

Pensiamo a un banco di manopole. In uno ben progettato ogni manopola regola una sola cosa: volume, bassi, acuti. In uno progettato male ogni manopola ne cambia tre insieme, e per ottenere il suono voluto occorre tornare più volte su ciascuna.

L'analogia ha due limiti.

- Le manopole di un impianto agiscono in modo approssimativamente separato. L'ortogonalità è una separazione esatta, e il suo controllo è un'uguaglianza a zero.
- Un impianto ha poche manopole. Uno spazio di funzioni può avere infinite direzioni ortogonali, e tutte le regole di questa lezione continuano a valere.

## L'esperimento guidato {#esperimento}

::: previsione Coordinate in una base ortonormale
La base $\vect{q}_1=\left(\tfrac35,\tfrac45\right)$, $\vect{q}_2=\left(-\tfrac45,\tfrac35\right)$ è fatta di vettori lunghi uno e perpendicolari. Quali sono le coordinate di $\vect{x}=(5,10)$?
( ) $(5,10)$, perché i vettori sono lunghi uno.
(x) $(11,2)$
( ) $(3,8)$
( ) Si possono trovare soltanto risolvendo un sistema.
>>> esito
Bastano due prodotti scalari: $\vect{q}_1\cdot\vect{x}=3+8=11$ e $\vect{q}_2\cdot\vect{x}=-4+6=2$. Il controllo: $11\left(\tfrac35,\tfrac45\right)+2\left(-\tfrac45,\tfrac35\right)=\left(\tfrac{33-8}{5},\tfrac{44+6}{5}\right)=(5,10)$. Anche le lunghezze tornano: $25+100=125=121+4$.
:::

::: laboratorio minimi
{"vista":"proiezione","a":[3,4],"b":[1,4.5],"t":0.2}
---
Porta $t$ al valore che rende perpendicolare l'errore. Confronta il risultato con $\tfrac{\vect{a}\cdot\vect{b}}{\vect{a}\cdot\vect{a}}$, poi cambia la direzione $\vect{a}$ e ripeti.
:::

Qui $\vect{a}\cdot\vect{b}=3+18=21$ e $\vect{a}\cdot\vect{a}=25$, quindi $t=0{,}84$. Se la freccia $\vect{a}$ fosse lunga uno la divisione sparirebbe, e la proiezione sarebbe il prodotto scalare stesso. Scegliere vettori di lunghezza uno significa fare quella divisione una volta per tutte, quando si costruisce la base.

Prova infine a scegliere $\vect{a}$ e $\vect{b}$ perpendicolari, per esempio $(3,4)$ e $(-4,3)$. Il valore giusto diventa $t=0$: la proiezione è il vettore nullo, e l'errore coincide con $\vect{b}$. Una direzione ortogonale al dato è inutile per descriverlo, mentre una parallela lo descrive per intero. Tutti gli altri casi stanno in mezzo, e il coseno dell'angolo misura dove.

## Il formalismo {#formalismo}

Il prodotto scalare è simmetrico, lineare in ciascun fattore, e $\vect{x}\cdot\vect{x}>0$ per ogni $\vect{x}\neq\vect{0}$. In forma di matrici si scrive $\vect{u}\cdot\vect{v}=\vect{u}^{\mathsf T}\vect{v}$, con $\vect{u}^{\mathsf T}$ riga e $\vect{v}$ colonna.

::: legge Disuguaglianza di Cauchy e Schwarz
Per ogni coppia di vettori $|\vect{u}\cdot\vect{v}|\le\lVert\vect{u}\rVert\,\lVert\vect{v}\rVert$, con uguaglianza soltanto se sono uno multiplo dell'altro.
:::

Il rapporto fra i due membri è quindi compreso fra $-1$ e $1$, e si può leggere come un coseno: l'**angolo** fra $\vect{u}$ e $\vect{v}$, diversi da zero, è definito da $\cos\theta=\dfrac{\vect{u}\cdot\vect{v}}{\lVert\vect{u}\rVert\,\lVert\vect{v}\rVert}$. Nel piano coincide con l'angolo consueto.

::: definizione Base ortonormale
I vettori $\vect{q}_1,\dots,\vect{q}_k$ sono **ortonormali** se $\vect{q}_i\cdot\vect{q}_j=0$ per $i\neq j$ e $\vect{q}_i\cdot\vect{q}_i=1$. Una matrice quadrata $Q$ con colonne ortonormali si dice **ortogonale**, e soddisfa $Q^{\mathsf T}Q=I$, cioè $Q^{-1}=Q^{\mathsf T}$.
:::

Per una matrice ortogonale invertire significa trasporre. Queste matrici conservano lunghezze e angoli: sono le rotazioni e le riflessioni, in ogni dimensione.

::: legge Proiezione su un sottospazio
Sia $U$ un sottospazio con base ortonormale $\vect{q}_1,\dots,\vect{q}_k$. Il punto di $U$ più vicino a $\vect{b}$ è $\hat{\vect{b}}=(\vect{q}_1\cdot\vect{b})\vect{q}_1+\dots+(\vect{q}_k\cdot\vect{b})\vect{q}_k$, e $\vect{b}-\hat{\vect{b}}$ è ortogonale a ogni vettore di $U$.
:::

::: lettura Una proiezione per ogni direzione, poi la somma
{"w":440,"h":284,"items":[{"t":"line","p":[27.2,237.4,302.4,280.4],"c":"muted","w":1.6},{"t":"line","p":[302.4,280.4,418.4,181.8],"c":"muted","w":1.6},{"t":"line","p":[418.4,181.8,143.2,138.8],"c":"muted","w":1.6},{"t":"line","p":[143.2,138.8,27.2,237.4],"c":"muted","w":1.6},{"t":"line","p":[236.8,246.0,292.8,198.4],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[152.0,176.4,292.8,198.4],"c":"muted","w":1.4,"dash":true},{"t":"arrow","p":[96,224,236.8,246.0],"c":"force","w":2.6,"parte":"q"},{"t":"arrow","p":[96,224,152.0,176.4],"c":"force3","w":2.6,"parte":"r"},{"t":"arrow","p":[96,224,292.8,198.4],"c":"accent","w":3.4,"parte":"p"},{"t":"arrow","p":[96,224,292.8,36.4],"c":"force2","w":3,"parte":"b"},{"t":"line","p":[292.8,198.4,292.8,36.4],"c":"ax","w":1.8,"dash":true},{"t":"line","p":[278.8,196.4,278.8,182.4],"c":"ax","w":1.4},{"t":"line","p":[278.8,182.4,292.8,184.4],"c":"ax","w":1.4},{"t":"text","p":[178.8,262.0],"s":"(q₁·b) q₁","size":16,"i":true,"c":"force","parte":"q"},{"t":"text","p":[90.0,190.4],"s":"(q₂·b) q₂","size":16,"i":true,"c":"force3","parte":"r"},{"t":"text","p":[276.8,34.4],"s":"b","size":21,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[338.8,202.4],"s":"proiezione","size":15,"c":"accent","parte":"p"},{"t":"circle","p":[96,224,4],"c":"ax"}]}
---
$$\parte{p}{\hat{\vect{b}}}=(\vect{q}_1\cdot\parte{b}{\vect{b}})\,\parte{q}{\vect{q}_1}+(\vect{q}_2\cdot\parte{b}{\vect{b}})\,\parte{r}{\vect{q}_2}$$

[b] $\vect{b}$ : il vettore da avvicinare, fuori dal piano
[q] $\vect{q}_1$ : la prima direzione del piano, con la sua coordinata
[r] $\vect{q}_2$ : la seconda, perpendicolare alla prima: il suo contributo si aggiunge senza correggere l'altro
[p] $\hat{\vect{b}}$ : la somma, cioè il punto del piano più vicino a $\vect{b}$
:::

La figura mostra perché l'angolo retto semplifica tutto. I due contributi sono i lati di un rettangolo, e ciascuno si trova lasciando cadere una perpendicolare su una sola direzione. Con lati storti il parallelogramma avrebbe la stessa punta, e la lunghezza di un lato dipenderebbe dalla scelta dell'altro: per questo servirebbe un sistema da risolvere tutto insieme.

I vettori ortogonali a tutto $U$ formano a loro volta un sottospazio, il **complemento ortogonale** $U^{\perp}$, con $\dim U+\dim U^{\perp}=n$. Ogni vettore di $\mathbb{R}^n$ si divide in un solo modo in una parte in $U$ e una in $U^{\perp}$.

| | Base qualsiasi | Base ortonormale |
|---|---|---|
| coordinate di $\vect{x}$ | si risolve $P\vect{y}=\vect{x}$ | $y_i=\vect{q}_i\cdot\vect{x}$ |
| lunghezza | dipende dagli angoli fra i vettori | $\lVert\vect{x}\rVert^2=y_1^2+\dots+y_n^2$ |
| inversa del cambiamento di base | $P^{-1}$, da calcolare | $Q^{\mathsf T}$, gratis |
| aggiungere un vettore alla base | tutte le coordinate cambiano | le vecchie restano |

L'ultima riga è quella che conta di più nelle applicazioni. Chi approssima un segnale con dieci onde ortogonali e poi ne aggiunge un'undicesima calcola un numero solo, e tiene gli altri dieci.

::: approfondimento Prodotto scalare fra funzioni
La definizione di prodotto scalare si estende alle funzioni, sostituendo la somma con un integrale: $f\cdot g=\int_a^b f(x)g(x)\,dx$. Le proprietà richieste valgono ancora, quindi valgono la disuguaglianza di Cauchy e Schwarz, il teorema di Pitagora e la formula della proiezione. Sull'intervallo da $0$ a $2\pi$ le funzioni $\sin x,\sin 2x,\sin 3x,\dots$ sono a due a due ortogonali: ogni nota è perpendicolare a tutte le altre. L'analisi di un suono nelle sue frequenze è una proiezione su queste direzioni, e i suoi coefficienti si calcolano uno per volta.
:::

## Le dimostrazioni {#dimostrazione}

**Cauchy e Schwarz.** Se $\vect{u}=\vect{0}$ i due membri sono zero. Altrimenti proiettiamo $\vect{v}$ sulla retta di $\vect{u}$: l'errore $\vect{e}$ è ortogonale alla proiezione, e per Pitagora

$$\lVert\vect{v}\rVert^2=\frac{(\vect{u}\cdot\vect{v})^2}{\lVert\vect{u}\rVert^2}+\lVert\vect{e}\rVert^2\ge\frac{(\vect{u}\cdot\vect{v})^2}{\lVert\vect{u}\rVert^2}.$$

Moltiplicando per $\lVert\vect{u}\rVert^2$ e prendendo la radice si ha la tesi. L'uguaglianza vale quando $\vect{e}=\vect{0}$, cioè quando $\vect{v}$ sta sulla retta di $\vect{u}$. $\square$

**La proiezione su un sottospazio.** Per ogni $j$, $\vect{q}_j\cdot\hat{\vect{b}}=\vect{q}_j\cdot\vect{b}$, perché gli altri addendi sono ortogonali a $\vect{q}_j$. Quindi $\vect{b}-\hat{\vect{b}}$ è ortogonale a ogni $\vect{q}_j$ e, per linearità, a tutto $U$. Se $\vect{u}$ è un altro punto di $U$, la differenza $\hat{\vect{b}}-\vect{u}$ sta in $U$, e per Pitagora $\lVert\vect{b}-\vect{u}\rVert^2=\lVert\vect{b}-\hat{\vect{b}}\rVert^2+\lVert\hat{\vect{b}}-\vect{u}\rVert^2$, che è più grande di $\lVert\vect{b}-\hat{\vect{b}}\rVert^2$ appena $\vect{u}\neq\hat{\vect{b}}$. $\square$

**Vettori ortogonali e non nulli sono indipendenti.** Se $c_1\vect{v}_1+\dots+c_k\vect{v}_k=\vect{0}$, moltiplicando scalarmente per $\vect{v}_j$ resta $c_j\lVert\vect{v}_j\rVert^2=0$, quindi $c_j=0$. $\square$

## Esempi svolti {#esempi}

::: esempio Somiglianza del coseno fra due testi
Si contano le parole «trama», «attori», «musica». Prima recensione $(2,1,0)$, seconda $(6,3,1)$, terza $(0,1,4)$. Quale delle ultime due somiglia di più alla prima?

**Con la seconda.** Prodotto $12+3=15$, lunghezze $\sqrt5$ e $\sqrt{46}$: $\cos\theta=\tfrac{15}{\sqrt{230}}\approx 0{,}989$, un angolo di circa $8{,}5°$.

**Con la terza.** Prodotto $1$, lunghezze $\sqrt5$ e $\sqrt{17}$: $\cos\theta\approx 0{,}108$, circa $84°$.

**Perché l'angolo.** Con le distanze la terza sembrerebbe la più vicina: $\sqrt{4+0+16}\approx 4{,}5$ contro $\sqrt{16+4+1}\approx 4{,}6$. La seconda è lunga, e la distanza la penalizza. L'angolo guarda le proporzioni.
:::

::: esempio Proiezione su un piano
Proiettare $\vect{b}=(1,5,3)$ sul piano generato da $\vect{a}_1=(1,1,0)$ e $\vect{a}_2=(1,-1,1)$.

**Sono ortogonali.** $1-1+0=0$. Basta dividere per le lunghezze al quadrato, $2$ e $3$, senza introdurre radici.

**I coefficienti.** $\tfrac{\vect{a}_1\cdot\vect{b}}{2}=\tfrac62=3$ e $\tfrac{\vect{a}_2\cdot\vect{b}}{3}=\tfrac{1-5+3}{3}=-\tfrac13$.

**Il punto.** $3(1,1,0)-\tfrac13(1,-1,1)=\left(\tfrac83,\tfrac{10}3,-\tfrac13\right)$. L'errore è $\left(-\tfrac53,\tfrac53,\tfrac{10}3\right)=\tfrac53(-1,1,2)$, ortogonale a entrambi.
:::

::: esempio Verifica di una matrice ortogonale
Verificare che $Q=\tfrac13\begin{pmatrix}2&-1&2\\2&2&-1\\-1&2&2\end{pmatrix}$ è ortogonale e risolvere $Q\vect{x}=(3,6,9)$.

**Le colonne.** Lunghezza al quadrato $\tfrac{4+4+1}{9}=1$ per ognuna. Prodotti: $-2+4-2=0$, $4-2-2=0$, $-2-2+4=0$.

**La soluzione.** $\vect{x}=Q^{\mathsf T}(3,6,9)=\tfrac13(6+12-9,\;-3+12+18,\;6-6+18)=(3,9,6)$.

**Il controllo.** Le lunghezze si conservano: $9+36+81=126$ e $9+81+36=126$.
:::

::: esempio Correlazione come coseno
Tre studenti hanno studiato $1,2,3$ ore e preso $2,3,7$ punti in una prova. Quanto vanno insieme le due serie?

**Togliere la media.** Conta lo scostamento dal valore tipico, quindi si sottraggono le medie $2$ e $4$: $\vect{u}=(-1,0,1)$ e $\vect{v}=(-2,-1,3)$. In termini di vettori si è tolta la proiezione su $(1,1,1)$.

**Il coseno.** $\vect{u}\cdot\vect{v}=2+3=5$, lunghezze $\sqrt2$ e $\sqrt{14}$: $\cos\theta=\tfrac{5}{\sqrt{28}}\approx 0{,}945$.

**La lettura.** Questo numero è il coefficiente di correlazione della statistica. La disuguaglianza di Cauchy e Schwarz spiega perché sia sempre compreso fra $-1$ e $1$, e l'ortogonalità dà un significato preciso alla correlazione nulla, in cui i vettori degli scostamenti sono perpendicolari.
:::

## Gli errori tipici {#errori}

::: errore Somma di proiezioni su direzioni oblique
La formula a somma richiede direzioni ortogonali. Con $(1,0)$ e $(1,1)$ e $\vect{b}=(1,1)$ la somma delle due proiezioni è $(1,0)+(1,1)=(2,1)$, mentre il punto più vicino a $\vect{b}$ nel piano è $\vect{b}$ stesso.
:::

::: errore Colonne perpendicolari non normalizzate
Per avere $Q^{-1}=Q^{\mathsf T}$ le colonne devono anche essere lunghe uno. Il nome è tradizionale e un po' ingannevole.
:::

::: errore Transitività attribuita all'ortogonalità
Se $\vect{u}\perp\vect{v}$ e $\vect{v}\perp\vect{w}$, nulla si può dire di $\vect{u}$ e $\vect{w}$: nel piano sarebbero addirittura paralleli.
:::

## Esercizi {#esercizi}

::: esercizio Angoli nello spazio [base]
Trova l'angolo fra $(1,2,2)$ e $(2,1,-2)$, e quello fra $(1,1,0)$ e $(0,1,1)$.
>>> soluzione
**Il primo.** $2+2-4=0$: sono perpendicolari.
---
**Il secondo.** $\cos\theta=\tfrac{1}{\sqrt2\sqrt2}=\tfrac12$, quindi $60°$.
:::

::: esercizio Coordinate tramite prodotti scalari [base]
Con $\vect{q}_1=\tfrac{1}{\sqrt2}(1,1)$ e $\vect{q}_2=\tfrac{1}{\sqrt2}(1,-1)$, trova le coordinate di $(7,1)$ e controlla la lunghezza.
>>> soluzione
**Le coordinate.** $\tfrac{8}{\sqrt2}=4\sqrt2$ e $\tfrac{6}{\sqrt2}=3\sqrt2$.
---
**La lunghezza.** $32+18=50=49+1$.
:::

::: esercizio Complemento ortogonale di un piano [medio]
Trova $U^{\perp}$ per $U=\operatorname{span}\{(1,2,-1),(2,1,1)\}$ e dividi $(3,0,3)$ in una parte in $U$ e una in $U^{\perp}$.
>>> soluzione
**Il complemento.** $x+2y-z=0$ e $2x+y+z=0$. Sommando, $3x+3y=0$, quindi $y=-x$ e $z=-x$: la retta di $\vect{n}=(1,-1,-1)$.
---
**La parte in $U^{\perp}$.** $\vect{n}\cdot(3,0,3)=0$: è nulla.
---
**La conclusione.** $(3,0,3)$ sta già in $U$. Infatti $-(1,2,-1)+2(2,1,1)=(3,0,3)$.
:::

::: esercizio Lunghezza di una somma di vettori [medio]
$\lVert\vect{u}\rVert=3$, $\lVert\vect{v}\rVert=4$. Fra quali valori può variare $\lVert\vect{u}+\vect{v}\rVert$? Quanto vale se $\vect{u}\cdot\vect{v}=6$?
>>> soluzione
**Lo sviluppo.** $\lVert\vect{u}+\vect{v}\rVert^2=9+2\,\vect{u}\cdot\vect{v}+16$.
---
**I limiti.** Per Cauchy e Schwarz $-12\le\vect{u}\cdot\vect{v}\le 12$, quindi il quadrato va da $1$ a $49$ e la lunghezza da $1$ a $7$.
---
**Il caso dato.** $25+12=37$, lunghezza $\sqrt{37}\approx 6{,}08$. L'angolo ha coseno $\tfrac{6}{12}$, cioè $60°$.
:::

::: esercizio Numero massimo di vettori ad angolo ottuso [avanzato]
Dimostra che in $\mathbb{R}^2$ si possono avere tre vettori con angoli a due a due maggiori di $90°$, e che quattro sono troppi.
>>> soluzione
**Tre.** Le direzioni a $0°$, $120°$, $240°$ formano a due a due angoli di $120°$.
---
**Quattro.** Ordinando quattro vettori per direzione, i quattro angoli fra vicini hanno somma $360°$. Se fossero tutti maggiori di $90°$ la somma supererebbe $360°$.
---
**In generale.** In $\mathbb{R}^n$ il massimo è $n+1$. La dimostrazione usa i prodotti scalari negativi al posto degli angoli in fila.
:::

## Hai capito? {#domande}

::: domanda Disuguaglianza di Cauchy-Schwarz
Un programma calcola $\tfrac{\vect{u}\cdot\vect{v}}{\lVert\vect{u}\rVert\lVert\vect{v}\rVert}=1{,}3$. Che cosa si deduce?
( ) Che i due vettori sono molto simili. | Il massimo è $1$, raggiunto dai vettori con la stessa direzione e lo stesso verso.
(x) Che c'è un errore nel calcolo. | Cauchy e Schwarz vietano valori maggiori di $1$ in ogni dimensione.
( ) Che la dimensione è maggiore di tre. | La disuguaglianza vale per ogni dimensione.
:::

::: domanda Aggiunta di una direzione ortonormale
Hai approssimato $\vect{b}$ con la proiezione su $\vect{q}_1,\vect{q}_2$, ortonormali. Aggiungi $\vect{q}_3$, ortonormale agli altri. Che cosa cambia?
( ) Tutti i coefficienti vanno ricalcolati. | Accadrebbe con direzioni storte.
(x) Si aggiunge $(\vect{q}_3\cdot\vect{b})\vect{q}_3$, e l'errore diminuisce o resta uguale. | Il quadrato dell'errore cala esattamente di $(\vect{q}_3\cdot\vect{b})^2$.
( ) L'errore può aumentare. | Un sottospazio più grande contiene il punto di prima, quindi il migliore è almeno altrettanto buono.
:::

::: domanda Proprietà di una matrice ortogonale
$Q$ è ortogonale. Quale affermazione è falsa?
( ) $\lVert Q\vect{x}\rVert=\lVert\vect{x}\rVert$ | È vera: $(Q\vect{x})\cdot(Q\vect{x})=\vect{x}^{\mathsf T}Q^{\mathsf T}Q\vect{x}=\vect{x}\cdot\vect{x}$.
( ) $\det Q=\pm1$ | È vera: da $Q^{\mathsf T}Q=I$ segue $(\det Q)^2=1$.
(x) $Q^{\mathsf T}=Q$ | Vale solo per alcune, come le riflessioni. Per la rotazione di $90°$ la trasposta è la rotazione opposta.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- $|\vect{u}\cdot\vect{v}|\le\lVert\vect{u}\rVert\lVert\vect{v}\rVert$: è ciò che dà senso agli angoli in ogni dimensione.
- In una base ortonormale le coordinate sono prodotti scalari.
- La proiezione su un sottospazio è la somma delle proiezioni sulle direzioni ortogonali di una sua base.
- Per una matrice ortogonale l'inversa è la trasposta, e lunghezze e angoli si conservano.
- Aggiungere una direzione ortogonale lascia intatti i coefficienti già trovati.
:::

**Prima di questa lezione**: [Proiezione ortogonale](unit:ortogonalita-e-minimi-quadrati-1).

**Dopo questa lezione**: [Procedimento di Gram-Schmidt e minimi quadrati](unit:ortogonalita-e-minimi-quadrati-3).

**Per approfondire**: S. Axler, *Linear Algebra Done Right*, il capitolo sugli spazi con prodotto interno; M. Steele, *The Cauchy-Schwarz Master Class*.
