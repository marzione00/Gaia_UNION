---
unit: autovalori-2
titolo: Polinomio caratteristico e autospazi
sottotitolo: Dal determinante alle radici, e quante direzioni accompagnano ciascuna
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Ricerca algebrica delle direzioni invarianti
Nella lezione precedente le direzioni proprie si cercavano a occhio, ruotando un vettore. Con la matrice

$$M=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$$

il laboratorio ne indica due, una a circa $27°$ e una a circa $45°$. Quanto valgono esattamente? E come si procede con una matrice $3\times 3$, o $100\times 100$, dove manca una figura da guardare?
:::

Servono due garanzie che l'occhio lascia scoperte: che i valori trovati siano esatti e che l'elenco sia completo. Entrambe arrivano da un'equazione. L'idea è rovesciare l'ordine della ricerca: prima si trovano gli autovalori, che sono numeri, e solo dopo, per ciascuno, le direzioni.

A prima vista l'equazione $M\vect{v}=\lambda\vect{v}$ sembra intrattabile, perché contiene insieme due incognite, il numero $\lambda$ e il vettore $\vect{v}$, e le moltiplica fra loro. Il passaggio decisivo consiste nell'ottenere un'equazione che contenga soltanto $\lambda$.

## L'idea in parole {#idea}

::: idea Cercare il numero che fa crollare la matrice
Se la matrice $M$ allunga $\vect{v}$ di $\lambda$ volte, togliendo da $M$ un ingrandimento di fattore $\lambda$ si ottiene una matrice che manda $\vect{v}$ nell'origine. Una matrice che schiaccia una direzione intera riduce ogni area a zero, e il suo determinante vale zero. Gli autovalori sono quindi i numeri $\lambda$ per cui il determinante di $M-\lambda I$ si annulla.
:::

In questa formulazione il vettore è scomparso: resta un'equazione nella sola incognita $\lambda$. Una volta trovato il numero, la direzione schiacciata si ricava risolvendo un sistema lineare.

Un'analogia con la radio chiarisce il meccanismo. Girando la manopola si attraversano molte frequenze su cui si sente solo rumore, finché a un valore preciso compare una stazione. Qui la manopola è $\lambda$: per quasi tutti i valori la matrice $M-\lambda I$ si comporta in modo ordinario e si può invertire, mentre a pochi valori isolati crolla. Quei valori sono gli autovalori.

L'analogia ha due limiti.

- Una radio si ascolta bene anche con la manopola leggermente spostata. La matrice $M-\lambda I$ è invertibile per ogni $\lambda$ diverso dall'autovalore, anche vicinissimo.
- Su una radio le stazioni esistono sempre. Una matrice reale può essere priva di autovalori reali, come la rotazione di $90°$: in quel caso le soluzioni si trovano fra i numeri complessi.

## L'esperimento guidato {#esperimento}

Il laboratorio parte dalla matrice $\begin{pmatrix}1&1\\1&1\end{pmatrix}$, che ha due direzioni proprie perpendicolari. Cambieremo un solo numero, quello in basso a sinistra, che chiamiamo $c$.

::: previsione Autovettori al variare di un parametro
Il numero $c$ scende da $1$ a $-1$, passando per $0$, mentre gli altri tre restano uguali a $1$. Che cosa succede alle due direzioni proprie?
( ) Ruotano insieme, restando perpendicolari.
( ) Si allontanano fino a sovrapporsi agli assi.
(x) Si avvicinano, si fondono in una sola e poi spariscono.
( ) Restano ferme, perché la prima riga è la stessa.
>>> esito
Con $c=1$ le direzioni sono $(1,1)$ e $(1,-1)$. Con $c=\tfrac12$ si sono avvicinate all'orizzontale, una da sopra e una da sotto. Con $c=0$ coincidono: la matrice è lo scorrimento, che conserva una direzione sola. Con $c$ negativo nessuna direzione del piano si conserva. Il calcolo dirà perché: gli autovalori sono $1+\sqrt{c}$ e $1-\sqrt{c}$, e sotto lo zero la radice smette di essere un numero reale.
:::

::: laboratorio autovettori
{"matrice":[[1,1],[1,1]],"angolo":70,"direzioni":true}
---
Abbassa $c$ con il pulsante «−» e guarda le due rette tratteggiate. Apri poi «Il conto degli autovalori» e segui come cambia l'equazione a ogni passo.
:::

Due fatti meritano attenzione. Il primo riguarda il numero di soluzioni: in ogni prova l'equazione è di secondo grado, e un'equazione di secondo grado ha al massimo due soluzioni. L'elenco trovato è dunque completo. Il secondo riguarda il passaggio da due direzioni a nessuna: avviene attraverso un caso intermedio, quello della soluzione doppia, dove due autovalori coincidono e anche le direzioni si sono fuse.

## Il formalismo {#formalismo}

La definizione $A\vect{v}=\lambda\vect{v}$ si riscrive portando tutto a sinistra. Poiché $\lambda$ è un numero e $A$ una matrice, la differenza $A-\lambda$ è priva di senso; si usa allora la matrice identica $I$, che lascia fermi i vettori, e si scrive $\lambda\vect{v}=\lambda I\vect{v}$:

$$A\vect{v}-\lambda I\vect{v}=\vect{0}\quad\Longleftrightarrow\quad (A-\lambda I)\vect{v}=\vect{0}.$$

::: definizione Polinomio caratteristico
Sia $A$ una matrice $n\times n$. L'espressione $p(\lambda)=\det(A-\lambda I)$ è un polinomio di grado $n$ in $\lambda$, detto **polinomio caratteristico** di $A$. Gli autovalori di $A$ sono le soluzioni dell'**equazione caratteristica** $p(\lambda)=0$.
:::

Per una matrice $2\times 2$ il determinante si calcola in una riga:

$$\det\begin{pmatrix}a-\lambda&b\\c&d-\lambda\end{pmatrix}=(a-\lambda)(d-\lambda)-bc=\lambda^2-(a+d)\lambda+(ad-bc).$$

I coefficienti sono due quantità note: la **traccia** $\operatorname{tr}A=a+d$, somma dei numeri sulla diagonale, e il determinante di $A$.

::: lettura Il polinomio della matrice B
{"w":430,"h":262,"items":[{"t":"axes","o":[56,200],"x":[350,"λ"],"y":[182,"p(λ)"],"sx":46,"sy":15,"xt":[[1,"1"],[3,"3"],[4,"4"],[6,"6"],[7,"7"]]},{"t":"plot","o":[56,200],"sx":46,"sy":15,"pts":[[0.0,10.0],[0.25,8.312],[0.5,6.75],[0.75,5.312],[1.0,4.0],[1.25,2.812],[1.5,1.75],[1.75,0.812],[2.0,0.0],[2.25,-0.688],[2.5,-1.25],[2.75,-1.688],[3.0,-2.0],[3.25,-2.188],[3.5,-2.25],[3.75,-2.188],[4.0,-2.0],[4.25,-1.688],[4.5,-1.25],[4.75,-0.688],[5.0,0.0],[5.25,0.812],[5.5,1.75],[5.75,2.812],[6.0,4.0],[6.25,5.312],[6.5,6.75],[6.75,8.312],[7.0,10.0]],"c":"accent","parte":"p"},{"t":"line","p":[217.0,245,217.0,80],"c":"force3","dash":true,"parte":"t"},{"t":"text","p":[217.0,69.5],"s":"7 / 2","size":14,"c":"force3","parte":"t"},{"t":"circle","p":[56,50,5],"c":"force4","parte":"d"},{"t":"text","p":[80,55],"s":"10","size":15,"c":"force4","parte":"d"},{"t":"circle","p":[148,200,5.5],"c":"force","parte":"l"},{"t":"circle","p":[286,200,5.5],"c":"force","parte":"l"},{"t":"text","p":[144,222],"s":"2","size":16,"c":"force","parte":"l"},{"t":"text","p":[290,222],"s":"5","size":16,"c":"force","parte":"l"}]}
---
$$\parte{p}{p(\lambda)}=\lambda^2-\parte{t}{\operatorname{tr}B}\;\lambda+\parte{d}{\det B}$$

La figura riguarda $B=\begin{pmatrix}4&1\\2&3\end{pmatrix}$, per cui $p(\lambda)=\lambda^2-7\lambda+10$.
[p] $p(\lambda)$ : il determinante di $B-\lambda I$ al variare di $\lambda$; per una matrice $2\times 2$ è una parabola
[t] $\operatorname{tr}B$ : la traccia, qui $7$; l'asse della parabola sta a metà della traccia, in $3{,}5$
[d] $\det B$ : il determinante, qui $10$; è l'altezza a cui la parabola taglia l'asse verticale, perché $p(0)=\det B$
[l] $\lambda_1,\lambda_2$ : gli autovalori, qui $2$ e $5$: i punti in cui la parabola tocca lo zero
:::

Dal confronto con $(\lambda-\lambda_1)(\lambda-\lambda_2)=\lambda^2-(\lambda_1+\lambda_2)\lambda+\lambda_1\lambda_2$ si ottengono due relazioni che valgono per matrici di ogni dimensione, contando anche le soluzioni complesse e ripetute:

$$\lambda_1+\lambda_2+\dots+\lambda_n=\operatorname{tr}A,\qquad \lambda_1\lambda_2\cdots\lambda_n=\det A.$$

Sono un controllo rapido: se la somma degli autovalori trovati differisce dalla traccia, da qualche parte c'è un errore.

| Discriminante $\Delta=(\operatorname{tr}A)^2-4\det A$ | Autovalori di una matrice $2\times 2$ |
|---|---|
| $\Delta>0$ | due reali e distinti, con due direzioni proprie |
| $\Delta=0$ | uno solo, doppio; le direzioni sono una oppure tutte |
| $\Delta<0$ | due complessi coniugati; nel piano reale nessuna direzione |

::: definizione Autospazio e molteplicità
L'**autospazio** di un autovalore $\lambda$ è l'insieme di tutte le soluzioni di $(A-\lambda I)\vect{v}=\vect{0}$: gli autovettori relativi a $\lambda$, con in più il vettore nullo. La **molteplicità geometrica** di $\lambda$ è la dimensione dell'autospazio. La **molteplicità algebrica** è il numero di volte in cui $\lambda$ compare come soluzione dell'equazione caratteristica.
:::

La distinzione serve quando una soluzione è ripetuta. La matrice identica e lo scorrimento $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ hanno lo stesso polinomio, $(\lambda-1)^2$, e quindi molteplicità algebrica $2$ per entrambe. Le molteplicità geometriche sono però $2$ e $1$: la prima conserva tutto il piano, la seconda una retta. Per ogni autovalore vale sempre

$$1\le\text{molteplicità geometrica}\le\text{molteplicità algebrica}.$$

## Le dimostrazioni {#dimostrazione}

::: legge Radici del polinomio caratteristico
Un numero $\lambda$ è autovalore di $A$ se e solo se $\det(A-\lambda I)=0$.
:::

**Dimostrazione.** Il numero $\lambda$ è autovalore quando esiste $\vect{v}\neq\vect{0}$ con $(A-\lambda I)\vect{v}=\vect{0}$. Poniamo $N=A-\lambda I$. Se $N$ fosse invertibile, moltiplicando per $N^{-1}$ si avrebbe $\vect{v}=N^{-1}\vect{0}=\vect{0}$, contro l'ipotesi. Quindi $N$ manca di inversa, e una matrice quadrata senza inversa ha determinante nullo. Viceversa, se $\det N=0$ le colonne di $N$ sono linearmente dipendenti: esiste una loro combinazione, con coefficienti $v_1,\dots,v_n$ in parte diversi da zero, che dà il vettore nullo. Quella combinazione è proprio $N\vect{v}=\vect{0}$ con $\vect{v}\neq\vect{0}$. $\square$

::: legge Indipendenza degli autovettori
Autovettori $\vect{v}_1,\dots,\vect{v}_k$ relativi ad autovalori tutti diversi fra loro sono linearmente indipendenti.
:::

**Dimostrazione.** Si procede per induzione su $k$. Un solo autovettore è indipendente, perché è diverso da zero. Supponiamo vero l'enunciato per $k-1$ autovettori e consideriamo una combinazione nulla di $k$ autovettori:

$$a_1\vect{v}_1+a_2\vect{v}_2+\dots+a_k\vect{v}_k=\vect{0}.$$

Applicando $A$ ogni termine si moltiplica per il proprio autovalore; moltiplicando invece tutta l'uguaglianza per $\lambda_k$ ogni termine si moltiplica per $\lambda_k$. Sottraendo le due uguaglianze l'ultimo termine scompare:

$$a_1(\lambda_1-\lambda_k)\vect{v}_1+\dots+a_{k-1}(\lambda_{k-1}-\lambda_k)\vect{v}_{k-1}=\vect{0}.$$

Per l'ipotesi induttiva i $k-1$ vettori rimasti sono indipendenti, quindi ogni coefficiente è zero. Le differenze $\lambda_i-\lambda_k$ sono diverse da zero, perciò $a_1=\dots=a_{k-1}=0$. L'uguaglianza iniziale si riduce ad $a_k\vect{v}_k=\vect{0}$, da cui $a_k=0$. $\square$

La conseguenza più utile è immediata: una matrice $n\times n$ con $n$ autovalori distinti possiede una base di autovettori. Su questo fatto poggia la [prossima lezione](unit:autovalori-3).

::: approfondimento Disuguaglianza fra le due molteplicità
Sia $g$ la dimensione dell'autospazio di $\lambda_0$. Si prende una base dell'autospazio, formata da $g$ autovettori, e la si completa a una base di tutto lo spazio. In questa base le prime $g$ colonne della matrice della trasformazione contengono $\lambda_0$ sulla diagonale e zeri altrove. Il determinante di quella matrice meno $\lambda I$ contiene allora il fattore $(\lambda_0-\lambda)^g$. Il polinomio caratteristico resta lo stesso in ogni base, quindi $\lambda_0$ è una radice ripetuta almeno $g$ volte.
:::

## Esempi svolti {#esempi}

::: esempio Autovalori e autospazi di una matrice
Trovare autovalori e autospazi di $M=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$.

**Il polinomio.** La traccia è $4+1=5$, il determinante è $4\cdot 1-(-2)\cdot 1=6$. Quindi $p(\lambda)=\lambda^2-5\lambda+6$.

**Gli autovalori.** Il polinomio si scompone in $(\lambda-2)(\lambda-3)$, dunque $\lambda_1=3$ e $\lambda_2=2$. Il controllo torna: la somma è $5$, il prodotto $6$.

**L'autospazio di $3$.** Si risolve $(M-3I)\vect{v}=\vect{0}$, con

$$M-3I=\begin{pmatrix}1&-2\\1&-2\end{pmatrix}.$$

Le due righe danno la stessa condizione, $x-2y=0$. È ciò che ci si deve aspettare: $\lambda=3$ è stato scelto apposta perché la matrice crollasse. Le soluzioni sono i multipli di $(2,1)$.

**L'autospazio di $2$.** La matrice $M-2I=\begin{pmatrix}2&-2\\1&-1\end{pmatrix}$ dà $x-y=0$, cioè i multipli di $(1,1)$.

**La risposta al problema.** La direzione di $(1,1)$ sta esattamente a $45°$. Quella di $(2,1)$ ha pendenza $\tfrac12$ e forma con l'asse $x$ un angolo di $\arctan\tfrac12\approx 26{,}6°$.
:::

::: esempio Autovalore con molteplicità due
Trovare autovalori e molteplicità di $T=\begin{pmatrix}2&1&0\\0&2&0\\0&0&5\end{pmatrix}$.

**Il polinomio.** La matrice $T-\lambda I$ ha solo zeri sotto la diagonale, e il determinante di una matrice triangolare è il prodotto dei numeri sulla diagonale: $p(\lambda)=(2-\lambda)^2(5-\lambda)$. Gli autovalori sono $2$, con molteplicità algebrica $2$, e $5$, con molteplicità algebrica $1$.

**L'autospazio di $2$.** Dal sistema

$$\begin{pmatrix}0&1&0\\0&0&0\\0&0&3\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}0\\0\\0\end{pmatrix}$$

si ricava $y=0$ e $z=0$, mentre $x$ resta libera. L'autospazio è la retta di $(1,0,0)$, e la molteplicità geometrica è $1$.

**L'autospazio di $5$.** Le condizioni sono $-3x+y=0$ e $-3y=0$, quindi $x=y=0$. L'autospazio è la retta di $(0,0,1)$.

**Che cosa significa.** Le direzioni proprie indipendenti sono due, e lo spazio ha tre dimensioni. Gli autovettori di $T$ sono troppo pochi per formare una base.
:::

## Gli errori tipici {#errori}

::: errore Sottrazione di $\lambda$ da ogni elemento
Scrivere $A-\lambda$ invita a togliere $\lambda$ da ogni elemento della matrice. La scrittura corretta è $A-\lambda I$, e la matrice $\lambda I$ ha zeri fuori dalla diagonale: $\lambda$ si sottrae soltanto dai numeri della diagonale.
:::

::: errore Cancellazione del vettore
Da $A\vect{v}=\lambda\vect{v}$ qualcuno conclude $A=\lambda$, come se si potesse dividere per $\vect{v}$. La divisione per un vettore è priva di significato, e la conclusione metterebbe un numero al posto di una matrice. L'uguaglianza vale per quel particolare $\vect{v}$ e per i suoi multipli.
:::

::: errore Riduzione a gradini prima del calcolo
L'eliminazione di Gauss conserva le soluzioni di un sistema, quindi sembra innocua. Gli autovalori però cambiano. La matrice $\begin{pmatrix}1&1\\1&1\end{pmatrix}$ ha autovalori $0$ e $2$. Sottraendo la prima riga dalla seconda si ottiene $\begin{pmatrix}1&1\\0&0\end{pmatrix}$, che ha autovalori $1$ e $0$. L'eliminazione si usa dopo, per risolvere $(A-\lambda I)\vect{v}=\vect{0}$ quando $\lambda$ è già noto.
:::

## Esercizi {#esercizi}

::: esercizio Calcolo completo per una matrice simmetrica [base]
Trova autovalori e autospazi di $S=\begin{pmatrix}5&2\\2&2\end{pmatrix}$.
>>> soluzione
**Il polinomio.** Traccia $7$, determinante $5\cdot 2-2\cdot 2=6$. Quindi $p(\lambda)=\lambda^2-7\lambda+6$.
---
**Gli autovalori.** $\lambda^2-7\lambda+6=(\lambda-6)(\lambda-1)$, quindi $\lambda_1=6$ e $\lambda_2=1$. Somma $7$, prodotto $6$.
---
**L'autospazio di $6$.** La matrice $S-6I=\begin{pmatrix}-1&2\\2&-4\end{pmatrix}$ dà $x=2y$: i multipli di $(2,1)$.
---
**L'autospazio di $1$.** La matrice $S-I=\begin{pmatrix}4&2\\2&1\end{pmatrix}$ dà $y=-2x$: i multipli di $(1,-2)$. Le due direzioni sono perpendicolari, come accade alle matrici simmetriche.
:::

::: esercizio Autovalori di una matrice triangolare [base]
Scrivi il polinomio caratteristico e gli autovalori di $\begin{pmatrix}3&7&-1\\0&-2&4\\0&0&3\end{pmatrix}$ senza sviluppare il determinante.
>>> soluzione
**L'osservazione.** Sotto la diagonale ci sono soltanto zeri. Sottraendo $\lambda I$ la matrice resta triangolare.
---
**Il determinante.** Il determinante di una matrice triangolare è il prodotto dei numeri sulla diagonale: $p(\lambda)=(3-\lambda)(-2-\lambda)(3-\lambda)=(3-\lambda)^2(-2-\lambda)$.
---
**Gli autovalori.** Sono $3$, con molteplicità algebrica $2$, e $-2$, con molteplicità algebrica $1$. La somma $3+3-2=4$ coincide con la traccia.
:::

::: esercizio Condizione per autovalori coincidenti [medio]
Per quale valore di $k$ la matrice $\begin{pmatrix}1&k\\1&3\end{pmatrix}$ ha un autovalore doppio? Quante direzioni proprie possiede in quel caso?
>>> soluzione
**Il polinomio.** Traccia $4$, determinante $3-k$, quindi $p(\lambda)=\lambda^2-4\lambda+3-k$.
---
**La condizione.** Il discriminante è $\Delta=16-4(3-k)=4+4k$. Si annulla per $k=-1$.
---
**L'autovalore.** Con $k=-1$ si ha $\lambda^2-4\lambda+4=(\lambda-2)^2$, quindi $\lambda=2$.
---
**Le direzioni.** La matrice $\begin{pmatrix}1&-1\\1&3\end{pmatrix}-2I=\begin{pmatrix}-1&-1\\1&1\end{pmatrix}$ dà $x+y=0$. La direzione propria è una sola, quella di $(1,-1)$: la molteplicità algebrica è $2$, quella geometrica $1$.
:::

::: esercizio Autovalori da traccia e determinante [medio]
Una matrice $3\times 3$ ha traccia $6$, determinante $6$ e un autovalore uguale a $1$. Trova gli altri due.
>>> soluzione
**La somma.** La traccia è la somma degli autovalori: $1+\lambda_2+\lambda_3=6$, quindi $\lambda_2+\lambda_3=5$.
---
**Il prodotto.** Il determinante è il loro prodotto: $1\cdot\lambda_2\lambda_3=6$, quindi $\lambda_2\lambda_3=6$.
---
**L'equazione.** Due numeri con somma $5$ e prodotto $6$ risolvono $t^2-5t+6=0$, cioè $t=2$ e $t=3$. Gli autovalori sono $1$, $2$ e $3$.
:::

::: esercizio Autovalori complessi di una rotazione [avanzato]
La rotazione di un angolo $\theta$ ha matrice $R=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$. Trova gli autovalori e verifica che $(1,-i)$ è un autovettore complesso.
>>> soluzione
**Il polinomio.** Traccia $2\cos\theta$, determinante $\cos^2\theta+\sin^2\theta=1$. Quindi $p(\lambda)=\lambda^2-2\cos\theta\,\lambda+1$.
---
**Gli autovalori.** $\Delta=4\cos^2\theta-4=-4\sin^2\theta$, quindi $\lambda=\cos\theta\pm i\sin\theta=e^{\pm i\theta}$. Sono reali soltanto quando $\sin\theta=0$, cioè per la rotazione nulla e per quella di $180°$.
---
**L'autovettore.** $R(1,-i)=(\cos\theta+i\sin\theta,\;\sin\theta-i\cos\theta)$. Il primo elemento è $e^{i\theta}$. Il secondo è $-i(\cos\theta+i\sin\theta)=-i\,e^{i\theta}$. Dunque $R(1,-i)=e^{i\theta}(1,-i)$.
---
**La lettura.** Moltiplicare per $e^{i\theta}$ significa ruotare di $\theta$ nel piano complesso. La rotazione è rimasta dentro l'autovalore, come fase. La stessa idea torna nella stazione [Qubit e sfera di Bloch](unit:qubit-2), dove le porte cambiano le fasi delle ampiezze.
:::

## Hai capito? {#domande}

::: domanda Natura degli autovalori da traccia e determinante
Una matrice reale $2\times 2$ ha traccia $4$ e determinante $5$. Quante direzioni del piano reale conserva?
( ) Due, perché l'equazione caratteristica è di secondo grado. | Il grado dà il numero massimo di soluzioni reali. Qui $\Delta=16-20=-4$ è negativo.
(x) Nessuna. | L'equazione $\lambda^2-4\lambda+5=0$ ha $\Delta=-4$ e soluzioni $2\pm i$. Senza autovalori reali mancano le direzioni proprie reali.
( ) Una, quella dell'autovalore doppio $2$. | L'autovalore doppio richiede $\Delta=0$, cioè determinante $4$ con traccia $4$.
:::

::: domanda Conseguenze di autovalori distinti
Una matrice $3\times 3$ ha autovalori $1$, $2$ e $3$. Quale affermazione è sicuramente vera?
( ) La matrice è simmetrica. | Le matrici triangolari con $1$, $2$, $3$ sulla diagonale hanno questi autovalori e possono avere numeri qualsiasi sopra la diagonale.
(x) Esiste una base dello spazio formata da autovettori. | Autovettori relativi ad autovalori distinti sono indipendenti, e tre vettori indipendenti formano una base dello spazio a tre dimensioni.
( ) Il determinante vale $3$, l'autovalore più grande. | Il determinante è il prodotto degli autovalori, qui $1\cdot 2\cdot 3=6$.
:::

::: domanda Molteplicità algebrica e geometrica diverse
Un autovalore ha molteplicità algebrica $2$ e geometrica $1$. Che cosa se ne ricava?
( ) L'equazione caratteristica è stata risolta male. | Le due molteplicità possono essere diverse senza alcun errore: lo scorrimento ne è l'esempio più semplice.
( ) L'autovalore è complesso. | La differenza fra le due molteplicità si presenta anche con autovalori reali, come $1$ per lo scorrimento.
(x) Le direzioni proprie indipendenti di quell'autovalore sono meno di quante la sua ripetizione farebbe sperare. | La radice compare due volte, mentre l'autospazio è una retta. Gli autovettori, in questo caso, sono troppo pochi per formare una base.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Gli autovalori si trovano prima degli autovettori, risolvendo $\det(A-\lambda I)=0$.
- Per una matrice $2\times 2$ l'equazione è $\lambda^2-(\operatorname{tr}A)\lambda+\det A=0$.
- La somma degli autovalori è la traccia, il prodotto è il determinante: è il controllo da fare sempre.
- Ogni autospazio si ricava da un sistema lineare che deve avere infinite soluzioni; se la soluzione è solo quella nulla, l'autovalore è sbagliato.
- Autovalori distinti danno autovettori indipendenti. Con un autovalore ripetuto bisogna contare le direzioni.
:::

**Prima di questa lezione**: [Autovettori e autovalori](unit:autovalori-1), il determinante e i sistemi lineari.

**Dopo questa lezione**: [Procedimento di diagonalizzazione](unit:autovalori-3), dove la base di autovettori diventa uno strumento di calcolo.

**Per approfondire**: G. Strang, *Introduction to Linear Algebra*, capitolo sugli autovalori; S. Axler, *Linear Algebra Done Right*, per un'impostazione che arriva agli autovalori senza determinanti.
