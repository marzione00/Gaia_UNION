---
unit: teorema-spettrale-e-forme-quadratiche-2
titolo: Il teorema spettrale
sottotitolo: Ogni matrice simmetrica ha una base ortonormale di autovettori
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Direzioni principali di sforzo
Dentro una trave sotto carico ogni piccolo cubo di materiale è compresso, tirato e spinto di taglio. Le forze dipendono da come si orienta il cubo. Gli ingegneri sanno che esiste sempre un orientamento in cui il taglio sparisce e restano soltanto trazioni e compressioni, in tre direzioni perpendicolari. Come fanno a esserne certi senza provare tutti gli orientamenti?
:::

La certezza viene da un teorema sulle matrici simmetriche. Gli sforzi si raccolgono in una matrice $3\times 3$ uguale alla propria trasposta, e ogni matrice di questo tipo possiede un sistema di assi perpendicolari in cui diventa diagonale. Lo stesso teorema spiega gli assi di una valle, le direzioni principali di una nuvola di dati, i modi di vibrare di un ponte e i risultati possibili di una misura in meccanica quantistica.

## L'idea in parole {#idea}

::: idea La salita più ripida è un asse
Prendiamo una forma quadratica e camminiamo su un cerchio di raggio uno attorno all'origine. In qualche punto la quota è massima. Lì la superficie sale esattamente lungo il raggio, senza alcuna spinta laterale, altrimenti basterebbe un passo di lato per guadagnare quota. Quella direzione è un autovettore. Ciò che resta, perpendicolare a essa, è un problema uguale con una dimensione in meno, e si ricomincia.
:::

Un cane al guinzaglio tira verso l'odore più forte. Finché può guadagnare qualcosa spostandosi di lato, si sposta. Si ferma quando tira dritto davanti a sé, con il guinzaglio teso nella stessa direzione dell'odore.

L'analogia ha due limiti.

- Il cane potrebbe fermarsi in un massimo soltanto locale. Per una forma quadratica qualunque punto in cui manca la spinta laterale è un autovettore, e ognuno di essi è utile.
- Il ragionamento usa la simmetria della matrice. Senza simmetria la quota e la spinta sono due cose diverse, e la conclusione cade.

## L'esperimento guidato {#esperimento}

::: previsione Assi di una forma quadratica
La matrice $\begin{pmatrix}5&2\\2&2\end{pmatrix}$ ha autovalori $6$ e $1$. Un autovettore di $6$ è $(2,1)$. Quale vettore è un autovettore di $1$?
( ) $(1,2)$
(x) $(1,-2)$
( ) $(2,-1)$
( ) Serve risolvere un altro sistema per saperlo.
>>> esito
$A(1,-2)=(5-4,\;2-4)=(1,-2)$. Si poteva rispondere senza calcoli: la matrice è simmetrica, quindi il secondo asse è perpendicolare al primo, e l'unica direzione perpendicolare a $(2,1)$ è quella di $(1,-2)$.
:::

::: laboratorio trasformazioni
{"vista":"forma","matrice":[[5,2],[2,2]]}
---
Le ellissi hanno l'asse corto lungo $(2,1)$, dove si sale più in fretta, e quello lungo lungo $(1,-2)$. Cambia i coefficienti e cerca di rompere l'angolo retto fra i due assi: la simmetria lo impedisce.
:::

Il rapporto fra gli assi si legge negli autovalori. Sulla linea di livello $q=1$ si ha $6s^2+t^2=1$, con $s$ e $t$ coordinate lungo gli assi: i semiassi sono $\tfrac1{\sqrt6}\approx 0{,}41$ e $1$. Un autovalore grande significa pendio ripido e quindi asse corto. Portando i due autovalori a coincidere, per esempio con $\begin{pmatrix}2&0\\0&2\end{pmatrix}$, le ellissi diventano cerchi e ogni direzione è un asse: gli assi perpendicolari esistono ancora, e si possono scegliere in infiniti modi.

## Il formalismo {#formalismo}

::: legge Teorema spettrale
Sia $A$ una matrice reale $n\times n$ simmetrica. Allora i suoi autovalori sono tutti reali, ed esiste una base ortonormale di $\mathbb{R}^n$ formata da autovettori di $A$. Detta $Q$ la matrice ortogonale che li ha in colonna e $\Lambda$ la matrice diagonale degli autovalori, $A=Q\Lambda Q^{\mathsf T}$.
:::

Rispetto alla diagonalizzazione generale, $A=PDP^{-1}$, ci sono tre regali: gli autovettori non mancano mai, si possono prendere perpendicolari, e l'inversa si ottiene trasponendo.

::: lettura Una somma di proiezioni pesate
{"w":390,"h":236,"items":[{"t":"line","p":[39.2,215.4,333.1,68.5],"c":"muted","w":1.4},{"t":"line","p":[91.9,223.7,25.3,90.6],"c":"muted","w":1.4},{"t":"line","p":[147.3,161.3,121.0,108.7],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[51.7,143.3,231.9,53.2],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[258.2,105.9,231.9,53.2],"c":"muted","w":1.4,"dash":true},{"t":"arrow","p":[78.0,196.0,258.2,105.9],"c":"force","w":2.6,"parte":"q"},{"t":"arrow","p":[78.0,196.0,51.7,143.3],"c":"force3","w":2.6,"parte":"r"},{"t":"arrow","p":[78.0,196.0,121.0,108.7],"c":"force2","w":3.2},{"t":"arrow","p":[78.0,196.0,231.9,53.2],"c":"accent","w":3.4},{"t":"text","p":[117.0,98.7],"s":"x","size":20,"i":true,"c":"force2"},{"t":"text","p":[247.9,49.2],"s":"Ax","size":20,"i":true,"c":"accent"},{"t":"text","p":[230.6,150.7],"s":"× λ₁","size":17,"i":true,"c":"force","parte":"l"},{"t":"text","p":[25.700000000000003,147.3],"s":"× λ₂","size":17,"i":true,"c":"force3","parte":"l"},{"t":"text","p":[349.1,72.5],"s":"q₁","size":17,"i":true,"c":"force","parte":"q"},{"t":"text","p":[11.3,96.6],"s":"q₂","size":17,"i":true,"c":"force3","parte":"r"},{"t":"circle","p":[78.0,196.0,4],"c":"ax"}]}
---
$$A=\parte{l}{\lambda_1}\,\parte{q}{\vect{q}_1\vect{q}_1^{\mathsf T}}+\parte{l}{\lambda_2}\,\parte{r}{\vect{q}_2\vect{q}_2^{\mathsf T}}+\dots+\parte{l}{\lambda_n}\,\vect{q}_n\vect{q}_n^{\mathsf T}$$

[q] $\vect{q}_1\vect{q}_1^{\mathsf T}$ : una matrice: la proiezione sulla prima direzione
[r] $\vect{q}_2\vect{q}_2^{\mathsf T}$ : la proiezione sulla seconda, perpendicolare
[l] $\lambda_i$ : quanto conta ogni direzione: il fattore con cui $A$ la allunga
:::

La **decomposizione spettrale** dice che cosa fa $A$ a un vettore: lo divide nelle sue parti lungo gli assi, moltiplica ciascuna per il proprio autovalore, e ricompone. Per le forme quadratiche si ottiene il teorema degli assi principali.

::: legge Assi principali
Nelle coordinate $\vect{y}=Q^{\mathsf T}\vect{x}$ si ha $\vect{x}^{\mathsf T}A\vect{x}=\lambda_1y_1^2+\dots+\lambda_ny_n^2$. Quindi sulla sfera $\lVert\vect{x}\rVert=1$ il massimo della forma è l'autovalore più grande e il minimo è il più piccolo, raggiunti nei rispettivi autovettori.
:::

| Autovalori di $A$ | Forma $\vect{x}^{\mathsf T}A\vect{x}$ |
|---|---|
| tutti positivi | definita positiva |
| tutti negativi | definita negativa |
| alcuni positivi e alcuni negativi | indefinita |
| tutti $\ge 0$, almeno uno nullo | semidefinita positiva |

La tabella vale in ogni dimensione, e sostituisce il criterio con il determinante, che per tre o più variabili va corretto.

Avere una base di autovettori permette anche di calcolare funzioni di una matrice: $A^k=Q\Lambda^kQ^{\mathsf T}$, e se gli autovalori sono positivi o nulli esiste la radice quadrata $\sqrt A=Q\sqrt\Lambda\,Q^{\mathsf T}$, simmetrica e con quadrato uguale ad $A$.

::: approfondimento Origine fisica della simmetria
La simmetria $a_{ij}=a_{ji}$ esprime spesso una reciprocità. In una rete di molle la forza che il corpo $i$ sente spostando $j$ è uguale a quella che $j$ sente spostando $i$, per il principio di azione e reazione. In una tabella di correlazioni il legame fra due grandezze è lo stesso letto da una parte o dall'altra. L'hessiana è simmetrica perché l'ordine delle due derivate è indifferente. Dove la reciprocità manca, come in un sistema di prede e predatori, le matrici sono asimmetriche, gli autovalori possono essere complessi, e compaiono oscillazioni e vortici che una matrice simmetrica non produrrebbe.
:::

## Le dimostrazioni {#dimostrazione}

Useremo una sola proprietà: per $A$ simmetrica e $\vect{u},\vect{v}$ qualsiasi, $(A\vect{u})\cdot\vect{v}=\vect{u}\cdot(A\vect{v})$, perché $(A\vect{u})^{\mathsf T}\vect{v}=\vect{u}^{\mathsf T}A^{\mathsf T}\vect{v}=\vect{u}^{\mathsf T}A\vect{v}$.

**Primo passo: esiste un autovettore reale.** La funzione $q(\vect{x})=\vect{x}\cdot A\vect{x}$ è continua sulla sfera $\lVert\vect{x}\rVert=1$, che è chiusa e limitata: per il teorema di Weierstrass ha un massimo $M$, raggiunto in un certo $\vect{q}_1$. Sia $\vect{v}$ un vettore di lunghezza uno perpendicolare a $\vect{q}_1$. Percorriamo la sfera con $\vect{x}(t)=\cos t\,\vect{q}_1+\sin t\,\vect{v}$. Allora

$$q(\vect{x}(t))=\cos^2t\;q(\vect{q}_1)+2\sin t\cos t\;\vect{v}\cdot A\vect{q}_1+\sin^2t\;q(\vect{v}).$$

La derivata per $t=0$ è $2\,\vect{v}\cdot A\vect{q}_1$, e deve annullarsi, perché in $t=0$ c'è un massimo. Dunque $A\vect{q}_1$ è perpendicolare a ogni $\vect{v}$ perpendicolare a $\vect{q}_1$: può stare soltanto sulla retta di $\vect{q}_1$. Quindi $A\vect{q}_1=\lambda_1\vect{q}_1$, con $\lambda_1=\vect{q}_1\cdot A\vect{q}_1=M$.

**Secondo passo: si scende di una dimensione.** Sia $U$ l'insieme dei vettori perpendicolari a $\vect{q}_1$. Se $\vect{u}\in U$, anche $A\vect{u}\in U$: infatti $\vect{q}_1\cdot A\vect{u}=A\vect{q}_1\cdot\vect{u}=\lambda_1\vect{q}_1\cdot\vect{u}=0$. Dentro $U$, che ha dimensione $n-1$, vale ancora la proprietà di partenza, e si può ripetere il primo passo. Si trova $\vect{q}_2\in U$, poi $\vect{q}_3$ perpendicolare ai primi due, e dopo $n$ passi la base ortonormale è completa. $\square$

**Tutti gli autovalori sono reali.** Nella base trovata la matrice è $\Lambda$, e il polinomio caratteristico è $(\lambda_1-\lambda)\cdots(\lambda_n-\lambda)$: ha $n$ radici reali, e un polinomio di grado $n$ non può averne altre. $\square$

**Autovettori di autovalori diversi sono perpendicolari.** Se $A\vect{u}=\lambda\vect{u}$ e $A\vect{v}=\mu\vect{v}$, allora $\lambda\,\vect{u}\cdot\vect{v}=A\vect{u}\cdot\vect{v}=\vect{u}\cdot A\vect{v}=\mu\,\vect{u}\cdot\vect{v}$. Con $\lambda\neq\mu$ segue $\vect{u}\cdot\vect{v}=0$. $\square$

## Esempi svolti {#esempi}

::: esempio Decomposizione spettrale
Scrivere la decomposizione spettrale di $A=\begin{pmatrix}5&2\\2&2\end{pmatrix}$.

**Gli assi.** $\vect{q}_1=\tfrac1{\sqrt5}(2,1)$ con $\lambda_1=6$, $\vect{q}_2=\tfrac1{\sqrt5}(1,-2)$ con $\lambda_2=1$.

**Le proiezioni.** $\vect{q}_1\vect{q}_1^{\mathsf T}=\tfrac15\begin{pmatrix}4&2\\2&1\end{pmatrix}$ e $\vect{q}_2\vect{q}_2^{\mathsf T}=\tfrac15\begin{pmatrix}1&-2\\-2&4\end{pmatrix}$. La loro somma è $I$.

**La somma pesata.** $\tfrac15\begin{pmatrix}24+1&12-2\\12-2&6+4\end{pmatrix}=\begin{pmatrix}5&2\\2&2\end{pmatrix}$.
:::

::: esempio Massimo di una forma sulla sfera unitaria
Fra i vettori con $x^2+y^2=1$, quale rende massima $q=5x^2+4xy+2y^2$? E quale minima?

**La lettura.** È la forma della matrice precedente. Il massimo è $6$, in $\pm\tfrac1{\sqrt5}(2,1)$; il minimo è $1$, in $\pm\tfrac1{\sqrt5}(1,-2)$.

**Il controllo.** $5\cdot\tfrac45+4\cdot\tfrac25+2\cdot\tfrac15=4+\tfrac85+\tfrac25=6$.

**Un uso.** Problemi molto diversi hanno questa forma: la direzione in cui dei dati variano di più, la vibrazione più lenta di una struttura, l'energia minima di un sistema. In tutti la risposta è un autovalore estremo.
:::

::: esempio Radice quadrata simmetrica
Trovare una matrice simmetrica con quadrato $B=\begin{pmatrix}5&4\\4&5\end{pmatrix}$.

**Gli autovalori.** Con $(1,1)$ si ha $9$, con $(1,-1)$ si ha $1$. Le radici sono $3$ e $1$.

**La ricomposizione.** $3\cdot\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}+1\cdot\tfrac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.

**La verifica.** $\begin{pmatrix}2&1\\1&2\end{pmatrix}^2=\begin{pmatrix}5&4\\4&5\end{pmatrix}$. Prendere le radici dei singoli elementi avrebbe dato tutt'altro.
:::

## Gli errori tipici {#errori}

::: errore Autovettori ortogonali per ogni matrice
$\begin{pmatrix}2&1\\0&1\end{pmatrix}$ ha autovettori $(1,0)$ e $(1,-1)$, con un angolo di $45°$. Il teorema richiede la simmetria. Vale anche il viceversa: se una matrice reale ha una base ortonormale di autovettori, è simmetrica, perché $Q\Lambda Q^{\mathsf T}$ coincide con la propria trasposta.
:::

::: errore Autovettori non normalizzati
Con gli autovettori $(2,1)$ e $(1,-2)$ in colonna, senza dividere per $\sqrt5$, la trasposta non è l'inversa, e il prodotto risulta cinque volte troppo grande.
:::

::: errore Ortogonalità nello stesso autospazio
Per $I$ ogni vettore è autovettore, compresi $(1,0)$ e $(1,1)$. Quando un autovalore è ripetuto si sceglie una base del suo spazio e la si raddrizza con Gram e Schmidt.
:::

## Esercizi {#esercizi}

::: esercizio Secondo autovettore per perpendicolarità [base]
Una matrice simmetrica $2\times 2$ ha autovettore $(3,-1)$ con autovalore $4$ e traccia $7$. Trova l'altro autovalore e un suo autovettore.
>>> soluzione
**L'autovalore.** La traccia è la somma degli autovalori: $7-4=3$.
---
**L'autovettore.** Perpendicolare a $(3,-1)$: $(1,3)$.
:::

::: esercizio Classificazione dagli autovalori [base]
Una matrice simmetrica $3\times 3$ ha autovalori $4,\,1,\,-2$. Classifica la forma, trova il determinante, il massimo e il minimo sulla sfera di raggio uno.
>>> soluzione
**La classe.** Segni diversi: indefinita.
---
**Il determinante.** $4\cdot 1\cdot(-2)=-8$.
---
**Gli estremi.** Massimo $4$, minimo $-2$. Sulla sfera di raggio $r$ si moltiplicano per $r^2$.
:::

::: esercizio Matrice da autovalori e autovettori [medio]
Trova la matrice simmetrica con autovalore $10$ lungo $(1,3)$ e autovalore $0$ nella direzione perpendicolare.
>>> soluzione
**La proiezione.** $\tfrac1{10}\begin{pmatrix}1\\3\end{pmatrix}\begin{pmatrix}1&3\end{pmatrix}=\tfrac1{10}\begin{pmatrix}1&3\\3&9\end{pmatrix}$.
---
**La matrice.** $A=10\cdot\tfrac1{10}\begin{pmatrix}1&3\\3&9\end{pmatrix}=\begin{pmatrix}1&3\\3&9\end{pmatrix}$.
---
**Il controllo.** $A(1,3)=(10,30)$ e $A(3,-1)=(0,0)$.
:::

::: esercizio Base ortonormale con autovalore ripetuto [medio]
Trova autovalori e una base ortonormale di autovettori di $A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$.
>>> soluzione
**Una scomposizione utile.** $A=I+J$, con $J$ matrice di tutti $1$. $J(1,1,1)=3(1,1,1)$, e $J$ annulla i vettori con somma zero.
---
**Gli autovalori.** $4$ lungo $(1,1,1)$ e $1$, ripetuto, sul piano $x+y+z=0$. La traccia è $4+1+1=6$.
---
**La base.** Nel piano si scelgono $(1,-1,0)$ e, perpendicolare, $(1,1,-2)$. Normalizzando: $\tfrac1{\sqrt3}(1,1,1)$, $\tfrac1{\sqrt2}(1,-1,0)$, $\tfrac1{\sqrt6}(1,1,-2)$.
:::

::: esercizio Matrici simmetriche che commutano [avanzato]
$A$ e $B$ sono simmetriche e $AB=BA$. Dimostra che se $\vect{q}$ è autovettore di $A$ con autovalore semplice, lo è anche di $B$.
>>> soluzione
**Il conto.** $A(B\vect{q})=B(A\vect{q})=\lambda B\vect{q}$: anche $B\vect{q}$ è autovettore di $A$ con lo stesso $\lambda$, oppure è nullo.
---
**La dimensione.** L'autovalore è semplice, quindi il suo spazio è la retta di $\vect{q}$. Dunque $B\vect{q}=\mu\vect{q}$ per qualche $\mu$.
---
**Il senso.** Matrici simmetriche che si scambiano hanno assi in comune. In meccanica quantistica è la condizione perché due grandezze si possano misurare insieme con precisione.
:::

## Hai capito? {#domande}

::: domanda Autovalori reali di una matrice simmetrica
Un programma trova, per una matrice reale e simmetrica, un autovalore $2+i$. Che cosa si conclude?
( ) È normale, e compare anche $2-i$. | Le coppie complesse compaiono per matrici reali senza simmetria, come le rotazioni.
(x) C'è un errore. | Gli autovalori di una matrice reale simmetrica sono sempre reali.
( ) La matrice è priva di una base di autovettori. | Per le matrici simmetriche la base esiste sempre.
:::

::: domanda Intervallo dei valori di una forma
$A$ è simmetrica con autovalori $7$ e $3$. Quanto può valere $\vect{x}\cdot A\vect{x}$ per $\lVert\vect{x}\rVert=2$?
( ) Fra $3$ e $7$. | Vale per vettori di lunghezza uno; raddoppiando la lunghezza la forma si moltiplica per quattro.
( ) Fra $6$ e $14$. | La forma è quadratica: il fattore è $2^2$.
(x) Fra $12$ e $28$. | $q(2\vect{u})=4\,q(\vect{u})$.
:::

::: domanda Condizione di estremo sulla sfera
Perché nel punto di massimo $A\vect{q}_1$ è parallelo a $\vect{q}_1$?
(x) Perché una parte perpendicolare permetterebbe di aumentare ancora la forma. | La derivata in direzione $\vect{v}$ è $2\,\vect{v}\cdot A\vect{q}_1$: se fosse diversa da zero, un piccolo passo farebbe salire.
( ) Perché $A$ è invertibile. | L'invertibilità è estranea all'argomento, e il teorema vale anche con autovalori nulli.
( ) Perché $\vect{q}_1$ ha lunghezza uno. | Tutti i punti della sfera hanno lunghezza uno, e pochi sono autovettori.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Matrice reale simmetrica: autovalori reali, autovettori perpendicolari, $A=Q\Lambda Q^{\mathsf T}$.
- $A$ è una somma di proiezioni sulle direzioni proprie, pesate dagli autovalori.
- I segni degli autovalori classificano la forma quadratica in ogni dimensione.
- Il massimo e il minimo sulla sfera di raggio uno sono gli autovalori estremi.
- Senza simmetria tutto questo può mancare.
:::

**Prima di questa lezione**: [Forme quadratiche in due variabili](unit:teorema-spettrale-e-forme-quadratiche-1) e [Procedimento di diagonalizzazione](unit:autovalori-3).

**Dopo questa lezione**: [Assi principali, inerzia, criterio di Sylvester](unit:teorema-spettrale-e-forme-quadratiche-3), con il procedimento completo e le coniche.

**Per approfondire**: S. Axler, *Linear Algebra Done Right*, il capitolo sul teorema spettrale; P. Halmos, *Finite-Dimensional Vector Spaces*.
