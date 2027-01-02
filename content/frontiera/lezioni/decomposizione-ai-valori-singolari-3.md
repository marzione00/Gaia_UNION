---
unit: decomposizione-ai-valori-singolari-3
titolo: Calcolo della decomposizione e pseudoinversa
sottotitolo: Il procedimento a mano, la pseudoinversa, la soluzione più corta
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Sistemi sottodeterminati e incompatibili
Tre motori spingono una piattaforma. Si conoscono due richieste: la spinta totale e la differenza fra il primo e il terzo. Le incognite sono tre, le equazioni due, e le soluzioni infinite. Quale scegliere? In un altro laboratorio ci sono cento misure per tre incognite, e nessuna soluzione esatta. Esiste una regola unica che dia la risposta più sensata in entrambi i casi?
:::

Nel primo caso conviene la soluzione più corta, che per dei motori significa meno energia. Nel secondo si prende quella con gli scarti più piccoli. La decomposizione ai valori singolari produce una matrice, la pseudoinversa, che fa entrambe le cose e che coincide con l'inversa quando l'inversa esiste. Per usarla bisogna saperla costruire, e il procedimento è una sequenza breve di passi già noti.

## L'idea in parole {#idea}

::: idea Annullare soltanto ciò che si può annullare
Una matrice gira, allunga di $\sigma_i$ lungo ogni asse, gira di nuovo. Per tornare indietro si gira al contrario, si divide per $\sigma_i$, si gira al contrario. Dove $\sigma_i=0$ la divisione è impossibile: quella direzione è stata cancellata. La pseudoinversa lascia lì uno zero, cioè rinuncia a inventare un'informazione che non c'è, e annulla tutto il resto.
:::

Un restauratore si comporta così davanti a un affresco: ripulisce le parti sporche, e dove l'intonaco è caduto lascia una zona neutra, senza dipingere un volto di fantasia.

L'analogia ha due limiti.

- La zona neutra dell'affresco è una scelta estetica. Lo zero della pseudoinversa ha una giustificazione precisa: è il valore che rende la soluzione più corta.
- Il restauratore vede dove manca l'intonaco. Con dati misurati un $\sigma_i$ piccolissimo può essere uno zero rovinato dagli errori, e tocca a chi calcola decidere da quale soglia in giù trattarlo come tale.

## L'esperimento guidato {#esperimento}

::: previsione Scelta fra infinite soluzioni
Il sistema $x+2y=5$, $2x+4y=10$ ha infinite soluzioni: $(5,0)$, $(3,1)$, $(1,2)$, $(-1,3)$, e tutti i punti di una retta. Qual è la più vicina all'origine?
( ) $(5,0)$, perché ha uno zero.
(x) $(1,2)$
( ) $(3,1)$, che sta nel mezzo.
( ) $(2{,}5;\;1{,}25)$, il punto con $x=2y$.
>>> esito
$(1,2)$ è lungo $\sqrt5\approx 2{,}24$, le altre di più: $5$, $\sqrt{10}$, e circa $2{,}8$ per l'ultima. La più corta è quella perpendicolare alla retta delle soluzioni, e ha la stessa direzione della riga $(1,2)$ della matrice: tutto ciò che sta nel nucleo allungherebbe il vettore senza cambiare il risultato.
:::

::: laboratorio minimi
{"vista":"proiezione","a":[1,2],"b":[5,0],"t":0.3}
---
$\vect{b}=(5,0)$ è una soluzione qualsiasi, $\vect{a}=(1,2)$ la direzione delle righe. Trova la proiezione: è la soluzione più corta. Sposta poi $\vect{b}$ su un'altra soluzione, per esempio $(3,1)$, e osserva che la proiezione è la stessa.
:::

Ogni soluzione si divide in due parti: una nello spazio delle righe, uguale per tutte, e una nel nucleo, diversa da caso a caso. La proiezione conserva la prima e toglie la seconda. È lo stesso meccanismo dei minimi quadrati, applicato alle incognite anziché ai dati. La pseudoinversa esegue le due proiezioni insieme: sui dati, per rendere il problema risolubile, e sulle incognite, per scegliere fra le soluzioni.

## Il formalismo {#formalismo}

**Il procedimento a mano.** Per $A$ di dimensione $m\times n$ si seguono cinque passi.

1. Si calcola la più piccola fra $A^{\mathsf T}A$ e $AA^{\mathsf T}$. Qui supponiamo $A^{\mathsf T}A$.
2. Si trovano autovalori $\lambda_1\ge\lambda_2\ge\dots$ e autovettori ortonormali $\vect{v}_i$; $\sigma_i=\sqrt{\lambda_i}$.
3. Per ogni $\sigma_i>0$ si pone $\vect{u}_i=\tfrac1{\sigma_i}A\vect{v}_i$.
4. Se servono altri $\vect{u}$, si completa la base con vettori ortogonali ai precedenti.
5. Si controlla che $\sum\sigma_i\vect{u}_i\vect{v}_i^{\mathsf T}=A$.

::: definizione Pseudoinversa
Sia $A=\sum_{i=1}^{r}\sigma_i\vect{u}_i\vect{v}_i^{\mathsf T}$ con $\sigma_i>0$. La **pseudoinversa** di Moore e Penrose è $A^+=\sum_{i=1}^{r}\dfrac{1}{\sigma_i}\vect{v}_i\vect{u}_i^{\mathsf T}$, di dimensione $n\times m$.
:::

::: lettura Il cammino di ritorno
{"w":430,"h":206,"items":[{"t":"rect","vuoto":true,"p":[24,44,64,36],"c":"force","r":8,"parte":"v"},{"t":"text","p":[56,68],"s":"v₁","size":18,"i":true,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[342,44,64,36],"c":"force","r":8,"parte":"p"},{"t":"text","p":[374,68],"s":"u₁","size":18,"i":true,"c":"force","parte":"p"},{"t":"arrow","p":[96,54,334,54],"c":"muted","w":1.8},{"t":"arrow","p":[334,72,96,72],"c":"force","w":3,"parte":"s"},{"t":"text","p":[170,48],"s":"× σ₁","size":14,"c":"muted"},{"t":"text","p":[262,90],"s":"÷ σ₁","size":16,"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[24,98,64,36],"c":"force2","r":8,"parte":"v"},{"t":"text","p":[56,122],"s":"v₂","size":18,"i":true,"c":"force2","parte":"v"},{"t":"rect","vuoto":true,"p":[342,98,64,36],"c":"force2","r":8,"parte":"p"},{"t":"text","p":[374,122],"s":"u₂","size":18,"i":true,"c":"force2","parte":"p"},{"t":"arrow","p":[96,108,334,108],"c":"muted","w":1.8},{"t":"arrow","p":[334,126,96,126],"c":"force2","w":3,"parte":"s"},{"t":"text","p":[170,102],"s":"× σ₂","size":14,"c":"muted"},{"t":"text","p":[262,144],"s":"÷ σ₂","size":16,"c":"force2","parte":"s"},{"t":"rect","vuoto":true,"p":[24,152,64,36],"c":"muted","r":8},{"t":"text","p":[56,176],"s":"v₃","size":18,"i":true,"c":"muted"},{"t":"rect","vuoto":true,"p":[342,152,64,36],"c":"muted","r":8},{"t":"text","p":[374,176],"s":"u₃","size":18,"i":true,"c":"muted"},{"t":"line","p":[96,170,200,170],"c":"muted","w":1.8,"dash":true},{"t":"text","p":[215,176],"s":"0","size":18,"c":"muted"},{"t":"line","p":[230,170,334,170],"c":"muted","w":1.8,"dash":true},{"t":"text","p":[170,24],"s":"andata, A","size":14,"c":"muted"},{"t":"text","p":[300,24],"s":"ritorno, A⁺","size":14,"c":"accent"}]}
---
$$A^+\parte{b}{\vect{b}}=\sum_{i=1}^{r}\frac{\parte{p}{\vect{u}_i\cdot\vect{b}}}{\parte{s}{\sigma_i}}\,\parte{v}{\vect{v}_i}$$

[b] $\vect{b}$ : il risultato da cui si vuole risalire
[p] $\vect{u}_i\cdot\vect{b}$ : quanto di $\vect{b}$ sta lungo l'asse $i$; ciò che è fuori dagli assi si perde
[s] $\sigma_i$ : si divide per l'allungamento, soltanto dove è diverso da zero
[v] $\vect{v}_i$ : la freccia di partenza che produceva quell'asse
:::

::: legge Soluzione di norma minima
Fra tutti i vettori che rendono minima $\lVert A\vect{x}-\vect{b}\rVert$, $\vect{x}^+=A^+\vect{b}$ è quello di lunghezza minima, ed è unico.
:::

| Situazione | $A^+$ | Che cosa dà $A^+\vect{b}$ |
|---|---|---|
| $A$ invertibile | $A^{-1}$ | la soluzione |
| colonne indipendenti | $(A^{\mathsf T}A)^{-1}A^{\mathsf T}$ | la soluzione ai minimi quadrati |
| righe indipendenti | $A^{\mathsf T}(AA^{\mathsf T})^{-1}$ | la più corta delle soluzioni esatte |
| né le une né le altre | serve la decomposizione | la più corta fra quelle con scarto minimo |

Le quattro righe sono una formula sola, vista in circostanze diverse. Nei programmi di calcolo è una funzione pronta, e accetta una soglia sotto la quale i valori singolari vengono considerati nulli.

::: approfondimento Metodo delle potenze
Si parte da una freccia qualsiasi e si applica $A$, poi $A^{\mathsf T}$, poi si riporta la lunghezza a uno. Ripetendo, la componente lungo $\vect{v}_1$ cresce a ogni giro di un fattore $\sigma_1^2$, più di tutte le altre, e dopo poche decine di giri la freccia coincide con $\vect{v}_1$. Allora $\sigma_1=\lVert A\vect{v}_1\rVert$, si ricava $\vect{u}_1$, si toglie lo strato da $A$ e si ricomincia con il secondo. Il metodo è lento quando due valori singolari sono vicini, e ha un pregio notevole: chiede soltanto di moltiplicare $A$ per un vettore. Funziona quindi anche per matrici con miliardi di righe, quasi tutte vuote, che nessuna memoria potrebbe trasformare.
:::

## Le dimostrazioni {#dimostrazione}

**La pseudoinversa dà la soluzione ai minimi quadrati più corta.** Completiamo $\vect{u}_1,\dots,\vect{u}_r$ e $\vect{v}_1,\dots,\vect{v}_r$ a basi ortonormali di $\mathbb{R}^m$ e $\mathbb{R}^n$. Scriviamo $\vect{x}=\sum_{i=1}^{n}y_i\vect{v}_i$ e $\vect{b}=\sum_{i=1}^{m}\beta_i\vect{u}_i$, con $\beta_i=\vect{u}_i\cdot\vect{b}$. Poiché $A\vect{x}=\sum_{i=1}^{r}\sigma_iy_i\vect{u}_i$,

$$\lVert A\vect{x}-\vect{b}\rVert^2=\sum_{i=1}^{r}(\sigma_iy_i-\beta_i)^2+\sum_{i=r+1}^{m}\beta_i^2.$$

La seconda somma è fuori dal nostro controllo: è lo scarto inevitabile. La prima si annulla scegliendo $y_i=\tfrac{\beta_i}{\sigma_i}$ per $i\le r$, ed è l'unico modo. Le coordinate $y_{r+1},\dots,y_n$ restano libere e lasciano invariato lo scarto. La lunghezza è $\lVert\vect{x}\rVert^2=\sum y_i^2$, minima quando le coordinate libere sono zero. Si ottiene $\vect{x}=\sum_{i\le r}\tfrac{\beta_i}{\sigma_i}\vect{v}_i=A^+\vect{b}$. $\square$

**I casi particolari.** Se le colonne sono indipendenti, $A^{\mathsf T}A=\sum\sigma_i^2\vect{v}_i\vect{v}_i^{\mathsf T}$ è invertibile, con inversa $\sum\sigma_i^{-2}\vect{v}_i\vect{v}_i^{\mathsf T}$. Moltiplicando per $A^{\mathsf T}=\sum\sigma_i\vect{v}_i\vect{u}_i^{\mathsf T}$ si trova $\sum\sigma_i^{-1}\vect{v}_i\vect{u}_i^{\mathsf T}=A^+$. Per le righe indipendenti il conto è lo stesso, dall'altro lato. $\square$

## Esempi svolti {#esempi}

::: esempio Decomposizione di una matrice tre per due
Decomporre $A=\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}$.

**Autovalori.** $A^{\mathsf T}A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$: $3$ con $\tfrac1{\sqrt2}(1,1)$ e $1$ con $\tfrac1{\sqrt2}(1,-1)$. Quindi $\sigma_1=\sqrt3$, $\sigma_2=1$.

**A sinistra.** $\vect{u}_1=\tfrac1{\sqrt6}(1,1,2)$ e $\vect{u}_2=\tfrac1{\sqrt2}(1,-1,0)$. Il terzo, ortogonale a entrambi, è $\vect{u}_3=\tfrac1{\sqrt3}(1,1,-1)$.

**Il controllo.** $\tfrac12\begin{pmatrix}1&1\\1&1\\2&2\end{pmatrix}+\tfrac12\begin{pmatrix}1&-1\\-1&1\\0&0\end{pmatrix}=A$.
:::

::: esempio Pseudoinversa di una matrice singolare
Trovare $A^+$ per $A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ e usarla con $\vect{b}=(5,10)$ e con $\vect{b}=(5,0)$.

**La decomposizione.** $A=(1,2)^{\mathsf T}(1,2)$: un solo strato, con $\sigma_1=5$ e $\vect{u}_1=\vect{v}_1=\tfrac1{\sqrt5}(1,2)$.

**La pseudoinversa.** $A^+=\tfrac15\cdot\tfrac15\begin{pmatrix}1&2\\2&4\end{pmatrix}=\tfrac1{25}\begin{pmatrix}1&2\\2&4\end{pmatrix}$.

**Primo caso.** $A^+(5,10)=\tfrac1{25}(25,50)=(1,2)$: la soluzione esatta più corta.

**Secondo caso.** $A^+(5,0)=\left(\tfrac15,\tfrac25\right)$. Il sistema è impossibile; $A\vect{x}=(1,2)$ è la proiezione di $(5,0)$, e lo scarto $(4,-2)$ è perpendicolare a $(1,2)$.
:::

::: esempio Ripartizione di una spinta fra tre motori
Si vuole $x_1+x_2+x_3=6$ e $x_1-x_3=2$ con la minima somma dei quadrati delle spinte.

**Le righe.** $(1,1,1)$ e $(1,0,-1)$ sono ortogonali, con quadrati $3$ e $2$. La soluzione più corta è una loro combinazione.

**La soluzione.** $\tfrac63(1,1,1)+\tfrac22(1,0,-1)=(3,2,1)$. Somma $6$, differenza $2$, somma dei quadrati $14$.

**Un'alternativa.** $(4,0,2)$ soddisfa le stesse richieste e costa $20$. La differenza, $(1,-2,1)$, sta nel nucleo: motori che si contrastano, consumo senza effetto.
:::

::: esempio Soglia per i valori singolari incerti
Una matrice di misure ha valori singolari $8,\,3,\,0{,}002$, e i dati $\vect{b}$ sono noti con un errore di circa $0{,}01$. Le coordinate di $\vect{b}$ lungo gli assi sono $16,\,6,\,0{,}009$. Conviene usare tutti e tre gli strati?

**Con tutti.** Le coordinate della soluzione sono $\tfrac{16}8=2$, $\tfrac63=2$ e $\tfrac{0{,}009}{0{,}002}=4{,}5$. La terza domina, e proviene da un dato più piccolo del proprio errore.

**Con due.** Trattando $0{,}002$ come zero, la soluzione ha coordinate $2,\,2,\,0$. Lo scarto aumenta di $0{,}009$, meno dell'incertezza delle misure, quindi le due soluzioni spiegano i dati ugualmente bene.

**La scelta.** Si tiene la seconda. Il terzo strato chiedeva ai dati più di quanto potessero dire, e un'altra serie di misure avrebbe dato $-4{,}5$ con la stessa facilità.
:::

```python Strati e pseudoinversa, uno alla volta
from math import sqrt

def per(A, x):
    return [sum(a * b for a, b in zip(r, x)) for r in A]

def trasposta(A):
    return [list(c) for c in zip(*A)]

def lunghezza(x):
    return sqrt(sum(v * v for v in x))

def strati(A, soglia=1e-9):
    A = [list(map(float, r)) for r in A]
    trovati = []
    for _ in range(min(len(A), len(A[0]))):
        v = [1.0 / (j + 1) for j in range(len(A[0]))]
        for _ in range(300):                                 # A, poi la trasposta: vince la direzione più allungata
            w = per(trasposta(A), per(A, v))
            if lunghezza(w) < soglia:
                return trovati
            v = [x / lunghezza(w) for x in w]
        s = lunghezza(per(A, v))
        u = [x / s for x in per(A, v)]
        trovati.append((s, u, v))
        A = [[a - s * p * q for a, q in zip(r, v)] for r, p in zip(A, u)]
    return trovati

def pseudo(A, b):
    x = [0.0] * len(A[0])
    for s, u, v in strati(A):
        c = sum(p * q for p, q in zip(u, b)) / s
        x = [a + c * q for a, q in zip(x, v)]
    return [round(t, 6) + 0.0 for t in x]

for A, b in (([[1, 0], [0, 1], [1, 1]], [1, 2, 6]),          # troppe equazioni
             ([[1, 1, 1], [1, 0, -1]], [6, 2]),              # troppe incognite
             ([[1, 2], [2, 4]], [5, 0])):                    # nessuna inversa
    print([round(s, 4) for s, _, _ in strati(A)], pseudo(A, b))
>>> uscita
[1.7321, 1.0] [2.0, 3.0]
[1.7321, 1.4142] [3.0, 2.0, 1.0]
[5.0] [0.2, 0.4]
```

## Gli errori tipici {#errori}

::: errore Inversione dei valori nulli
In $\Sigma^+$ i valori nulli restano nulli. Un programma che calcola $\tfrac1{\sigma_i}$ con $\sigma_i=10^{-17}$, uno zero sporcato dagli arrotondamenti, produce numeri enormi e privi di senso.
:::

::: errore Pseudoinversa trattata come inversa
$A^+A$ è la proiezione sullo spazio delle righe, $AA^+$ quella sullo spazio delle colonne. Sono l'identità soltanto quando quegli spazi riempiono tutto.
:::

::: errore Regola del prodotto per la pseudoinversa
In generale $(AB)^+\neq B^+A^+$. Con $A=\begin{pmatrix}1&0\end{pmatrix}$ e $B=\begin{pmatrix}1\\1\end{pmatrix}$ si ha $AB=1$, mentre $B^+A^+=\tfrac12$.
:::

## Esercizi {#esercizi}

::: esercizio Pseudoinverse elementari [base]
Trova la pseudoinversa di $\begin{pmatrix}2&0\\0&0\end{pmatrix}$ e quella della colonna $\begin{pmatrix}3\\4\end{pmatrix}$.
>>> soluzione
**La diagonale.** Si inverte ciò che è diverso da zero: $\begin{pmatrix}\tfrac12&0\\0&0\end{pmatrix}$.
---
**La colonna.** $\tfrac{\vect{a}^{\mathsf T}}{\vect{a}\cdot\vect{a}}=\tfrac1{25}\begin{pmatrix}3&4\end{pmatrix}$. Applicata a $\vect{b}$ dà $\tfrac{\vect{a}\cdot\vect{b}}{\vect{a}\cdot\vect{a}}$, il coefficiente della proiezione.
:::

::: esercizio Punto di un piano più vicino all'origine [base]
Trova la soluzione di lunghezza minima di $x+2y+2z=18$.
>>> soluzione
**La direzione.** La riga $(1,2,2)$, con quadrato $9$.
---
**La soluzione.** $\tfrac{18}9(1,2,2)=(2,4,4)$, lunga $6$. È il punto del piano più vicino all'origine.
:::

::: esercizio Decomposizione e pseudoinversa complete [medio]
Decomponi $A=\begin{pmatrix}1&0&1\\0&1&1\end{pmatrix}$ e scrivi $A^+$.
>>> soluzione
**A sinistra.** $AA^{\mathsf T}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$: $\sigma_1=\sqrt3$ con $\tfrac1{\sqrt2}(1,1)$, $\sigma_2=1$ con $\tfrac1{\sqrt2}(1,-1)$.
---
**A destra.** $\vect{v}_i=\tfrac1{\sigma_i}A^{\mathsf T}\vect{u}_i$: $\tfrac1{\sqrt6}(1,1,2)$ e $\tfrac1{\sqrt2}(1,-1,0)$.
---
**La pseudoinversa.** $A^{\mathsf T}(AA^{\mathsf T})^{-1}=\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}\tfrac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}=\tfrac13\begin{pmatrix}2&-1\\-1&2\\1&1\end{pmatrix}$.
---
**Il controllo.** $AA^+=\tfrac13\begin{pmatrix}3&0\\0&3\end{pmatrix}=I$.
:::

::: esercizio Sistema incompatibile e sottodeterminato [medio]
Trova $A^+\vect{b}$ per il sistema $x+y=1$, $x+y=5$.
>>> soluzione
**Lo strato.** $A=(1,1)^{\mathsf T}(1,1)$, $\sigma_1=2$, $\vect{u}_1=\vect{v}_1=\tfrac1{\sqrt2}(1,1)$, quindi $A^+=\tfrac14\begin{pmatrix}1&1\\1&1\end{pmatrix}$.
---
**Il risultato.** $\tfrac14(6,6)=(1{,}5;\;1{,}5)$.
---
**La lettura.** La somma ricostruita è $3$, la media fra $1$ e $5$: ecco il minimo scarto. E fra tutte le coppie con somma $3$, quella con numeri uguali è la più corta.
:::

::: esercizio Identità di Moore-Penrose [avanzato]
Dimostra che $AA^+A=A$ e $A^+AA^+=A^+$, usando gli strati.
>>> soluzione
**Il primo prodotto.** $A^+A=\sum_{i,j}\tfrac{\sigma_j}{\sigma_i}\vect{v}_i(\vect{u}_i^{\mathsf T}\vect{u}_j)\vect{v}_j^{\mathsf T}=\sum_i\vect{v}_i\vect{v}_i^{\mathsf T}$, perché $\vect{u}_i^{\mathsf T}\vect{u}_j=0$ per $i\neq j$.
---
**Il secondo.** $A(A^+A)=\sum_{j,i}\sigma_j\vect{u}_j(\vect{v}_j^{\mathsf T}\vect{v}_i)\vect{v}_i^{\mathsf T}=\sum_i\sigma_i\vect{u}_i\vect{v}_i^{\mathsf T}=A$.
---
**L'altra uguaglianza.** Lo stesso conto con i ruoli scambiati, perché $(A^+)^+=A$: invertire due volte i valori singolari li riporta quelli di prima.
---
**Il senso.** Dopo il ritorno si perde soltanto ciò che era invisibile fin dall'andata.
:::

## Hai capito? {#domande}

::: domanda Valori singolari della pseudoinversa
$A$ ha valori singolari $4,\,2,\,0$. Quali sono quelli di $A^+$?
( ) $\tfrac14,\,\tfrac12$ e infinito | Dividere per zero è vietato, e la definizione lo evita.
(x) $\tfrac12,\,\tfrac14,\,0$ | Si invertono quelli positivi, lo zero resta zero.
( ) $4,\,2,\,0$ | Sarebbero quelli di $A^{\mathsf T}$.
:::

::: domanda Confronto fra norme di soluzioni ottimali
$\vect{x}^+=A^+\vect{b}$ e $\vect{z}$ sono entrambe soluzioni esatte di $A\vect{x}=\vect{b}$. Che angolo c'è fra $\vect{x}^+$ e $\vect{z}-\vect{x}^+$?
( ) Dipende da $\vect{z}$. | La differenza sta sempre nel nucleo, $\vect{x}^+$ sempre nello spazio delle righe.
(x) Retto, se $\vect{z}\neq\vect{x}^+$. | Nucleo e spazio delle righe sono ortogonali, e per Pitagora $\vect{z}$ è più lunga.
( ) Nullo: sono paralleli. | Muovendosi in quella direzione si cambierebbe $A\vect{x}$.
:::

::: domanda Scelta fra $A^{\mathsf T}A$ e $AA^{\mathsf T}$
$A$ è $2\times 100$. Quale conviene diagonalizzare?
( ) $A^{\mathsf T}A$, sempre. | È $100\times 100$, con $98$ autovalori nulli.
(x) $AA^{\mathsf T}$ | È $2\times 2$, e ha gli stessi autovalori diversi da zero.
( ) Nessuna: serve una matrice quadrata. | Entrambi i prodotti sono quadrati e simmetrici, qualunque sia la forma di $A$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Per decomporre: autovalori della più piccola fra $A^{\mathsf T}A$ e $AA^{\mathsf T}$, poi $\vect{u}_i=\tfrac1{\sigma_i}A\vect{v}_i$.
- La pseudoinversa inverte i valori singolari positivi e lascia stare gli zeri.
- $A^+\vect{b}$ è la soluzione più corta fra quelle con scarto minimo.
- $A^+A$ e $AA^+$ sono proiezioni.
- Con dati reali serve una soglia per decidere quali valori sono zero.
:::

**Prima di questa lezione**: [Fattorizzazione e approssimazione di rango ridotto](unit:decomposizione-ai-valori-singolari-2) e [Procedimento di Gram-Schmidt e minimi quadrati](unit:ortogonalita-e-minimi-quadrati-3).

**Dopo questa lezione**: [Compressione, raccomandazione, condizionamento](unit:decomposizione-ai-valori-singolari-4).

**Per approfondire**: R. Penrose, «A Generalized Inverse for Matrices», *Mathematical Proceedings of the Cambridge Philosophical Society*, 1955; G. Golub e C. Van Loan, *Matrix Computations*.
