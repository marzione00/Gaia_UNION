---
unit: teorema-spettrale-e-forme-quadratiche-3
titolo: Assi principali, inerzia, criterio di Sylvester
sottotitolo: Diagonalizzazione ortogonale e classificazione delle coniche
volume: Numerantia, galassia della matematica
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Riconoscimento di una conica
L'equazione $5x^2-4xy+8y^2=36$ descrive una curva. Senza il termine $-4xy$ si riconoscerebbe subito un'ellisse con gli assi lungo $x$ e $y$. Con quel termine la curva è girata. Di quanto? Quanto sono lunghi i suoi assi? E come si fa la stessa domanda per una superficie in dieci dimensioni, dove nessuno può disegnarla?
:::

Il teorema spettrale assicura che gli assi esistono. Questa lezione mette in fila i passi per trovarli e due scorciatoie. La prima dice di che tipo è la forma senza calcolare gli autovalori, contando i segni dei pivot. La seconda, per tre o più variabili, usa una catena di determinanti sempre più grandi.

## L'idea in parole {#idea}

::: idea Scegliere tra gli assi veri e una descrizione veloce
Ci sono due modi di ridurre una forma a somma di quadrati. Gli autovettori danno gli assi veri, perpendicolari, con le lunghezze giuste: costano la soluzione di un'equazione di grado $n$. Il completamento dei quadrati, che è l'eliminazione di Gauss sotto altro nome, dà assi storti in poche moltiplicazioni. I coefficienti sono diversi, i segni sono gli stessi. Per sapere se si è in una valle bastano i segni.
:::

Per descrivere un mobile a chi deve costruirlo servono misure prese ad angolo retto. Per sapere se passa dalla porta basta una stima fatta a occhio.

L'analogia ha due limiti.

- Una stima a occhio può sbagliare. Il conteggio dei segni è esatto, ed è garantito da un teorema.
- Le misure di un mobile non dipendono da chi le prende. I coefficienti del completamento dei quadrati cambiano con l'ordine delle variabili, e resta uguale soltanto quanti sono positivi e quanti negativi.

## L'esperimento guidato {#esperimento}

::: previsione Lunghezza dei semiassi
La matrice di $5x^2-4xy+8y^2$ è $\begin{pmatrix}5&-2\\-2&8\end{pmatrix}$, con autovalori $4$ e $9$. La curva è $q=36$. Quanto misurano i semiassi?
( ) $4$ e $9$
( ) $2$ e $3$, con quello lungo in direzione dell'autovalore $9$
(x) $3$ e $2$, con quello lungo in direzione dell'autovalore $4$
( ) $6$ e $6$, perché $36=6^2$
>>> esito
Negli assi propri l'equazione è $4u^2+9v^2=36$, cioè $\tfrac{u^2}{9}+\tfrac{v^2}{4}=1$. Lungo la direzione dell'autovalore piccolo la superficie sale piano, e per raggiungere quota $36$ occorre andare più lontano: il semiasse è $\sqrt{36/4}=3$.
:::

::: laboratorio trasformazioni
{"vista":"forma","matrice":[[2,-1],[-1,3]]}
---
Questa forma somiglia a quella del problema, con numeri più piccoli. Leggi la direzione dei due assi e gli autovalori. Poi rendi uguali i due coefficienti puri e guarda dove si dispongono gli assi.
:::

Con $a=c$ gli assi stanno sempre a $45°$, qualunque sia il termine misto. In generale l'angolo $\theta$ fra l'asse $x$ e un asse proprio soddisfa $\tan 2\theta=\tfrac{2b}{a-c}$: conta il rapporto fra il termine misto e la differenza fra i due puri. Se $b$ è piccolo rispetto ad $a-c$ gli assi restano vicini a quelli consueti. Se la differenza è piccola, anche un termine misto minuscolo li fa ruotare parecchio, e la direzione degli assi diventa un'informazione delicata.

## Il formalismo {#formalismo}

**Diagonalizzazione ortogonale.** Per una matrice simmetrica $A$ si seguono cinque passi.

1. Si trovano gli autovalori, risolvendo $\det(A-\lambda I)=0$.
2. Per ogni autovalore si trova una base del nucleo di $A-\lambda I$.
3. Se un autovalore è ripetuto, si raddrizza la sua base con Gram e Schmidt.
4. Si divide ogni vettore per la propria lunghezza e li si mette in colonna in $Q$.
5. Si controlla: $Q^{\mathsf T}Q=I$ e $AQ=Q\Lambda$.

::: lettura Un'ellisse nei suoi assi
{"w":430,"h":264,"items":[{"t":"arrow","p":[20,132,400,132],"c":"muted","w":1.4,"head":8},{"t":"arrow","p":[206,252,206,12],"c":"muted","w":1.4,"head":8},{"t":"text","p":[394,150],"s":"x","size":15,"i":true,"c":"muted"},{"t":"text","p":[194,24],"s":"y","size":15,"i":true,"c":"muted"},{"t":"poly","pts":[[308.0,81.0],[304.6,75.3],[300.5,70.0],[295.7,65.2],[290.2,60.8],[284.0,57.1],[277.3,53.9],[270.0,51.2],[262.3,49.3],[254.1,47.9],[245.5,47.2],[236.6,47.1],[227.5,47.6],[218.3,48.8],[208.9,50.7],[199.6,53.1],[190.2,56.2],[181.0,59.8],[172.0,64.0],[163.3,68.7],[154.8,73.9],[146.8,79.5],[139.2,85.6],[132.1,91.9],[125.6,98.6],[119.7,105.6],[114.4,112.7],[109.9,120.0],[106.0,127.4],[103.0,134.8],[100.7,142.2],[99.2,149.5],[98.6,156.7],[98.7,163.7],[99.7,170.4],[101.5,176.9],[104.0,183.0],[107.4,188.7],[111.5,194.0],[116.3,198.8],[121.8,203.2],[128.0,206.9],[134.7,210.1],[142.0,212.8],[149.7,214.7],[157.9,216.1],[166.5,216.8],[175.4,216.9],[184.5,216.4],[193.7,215.2],[203.1,213.3],[212.4,210.9],[221.8,207.8],[231.0,204.2],[240.0,200.0],[248.7,195.3],[257.2,190.1],[265.2,184.5],[272.8,178.4],[279.9,172.1],[286.4,165.4],[292.3,158.4],[297.6,151.3],[302.1,144.0],[306.0,136.6],[309.0,129.2],[311.3,121.8],[312.8,114.5],[313.4,107.3],[313.3,100.3],[312.3,93.6],[310.5,87.1]],"close":true,"c":"accent","w":2.6},{"t":"line","p":[63.2,203.4,348.8,60.6],"c":"force","w":1.4,"dash":true,"parte":"u"},{"t":"line","p":[255.3,230.6,156.7,33.4],"c":"force2","w":1.4,"dash":true,"parte":"v"},{"t":"arrow","p":[206.0,132.0,308.0,81.0],"c":"force","w":3.2,"parte":"u"},{"t":"arrow","p":[206.0,132.0,172.0,64.0],"c":"force2","w":3.2,"parte":"v"},{"t":"text","p":[266.4,126.8],"s":"3","size":17,"c":"force","parte":"u"},{"t":"text","p":[171.3,96.6],"s":"2","size":17,"c":"force2","parte":"v"},{"t":"text","p":[360.8,62.6],"s":"u","size":18,"i":true,"c":"force","parte":"u"},{"t":"text","p":[142.7,43.4],"s":"v","size":18,"i":true,"c":"force2","parte":"v"}]}
---
$$5x^2-4xy+8y^2=36\;\longrightarrow\;\parte{u}{4u^2}+\parte{v}{9v^2}=36\;\longrightarrow\;\frac{u^2}{\parte{u}{3^2}}+\frac{v^2}{\parte{v}{2^2}}=1$$

[u] $u$ : la coordinata lungo $(2,1)$, autovalore $4$: asse lungo, semiasse $\sqrt{36/4}=3$
[v] $v$ : la coordinata lungo $(-1,2)$, autovalore $9$: asse corto, semiasse $\sqrt{36/9}=2$
:::

**Coniche con i termini di primo grado.** Per $\vect{x}^{\mathsf T}A\vect{x}+\vect{d}\cdot\vect{x}=k$ si cerca prima il **centro**, il punto in cui il gradiente $2A\vect{x}+\vect{d}$ si annulla. Spostando lì l'origine i termini di primo grado spariscono, e poi si ruotano gli assi. Se $\det A=0$ il centro può mancare: è il caso della parabola.

::: legge Legge di inerzia
Comunque si riduca una forma quadratica a somma di quadrati con vettori indipendenti, il numero dei coefficienti positivi, quello dei negativi e quello dei nulli sono sempre gli stessi, uguali al numero di autovalori positivi, negativi e nulli.
:::

::: legge Criterio di Sylvester
Sia $\Delta_k$ il determinante del quadrato $k\times k$ in alto a sinistra di $A$, simmetrica. $A$ è definita positiva esattamente quando $\Delta_1,\Delta_2,\dots,\Delta_n$ sono tutti positivi. È definita negativa esattamente quando i segni si alternano cominciando dal meno: $\Delta_1<0$, $\Delta_2>0$, $\Delta_3<0$, e così via.
:::

| Domanda | Strumento più rapido |
|---|---|
| la forma è definita positiva? | pivot dell'eliminazione, oppure Sylvester |
| quante direzioni salgono e quante scendono? | segni dei pivot |
| quali sono gli assi, quanto sono lunghi? | autovalori e autovettori |
| qual è il massimo sulla sfera? | autovalore più grande |

::: approfondimento Metodo di Jacobi
Per matrici grandi nessuno scrive il polinomio caratteristico: i suoi coefficienti sono troppo sensibili agli arrotondamenti. Un metodo antico e robusto, dovuto a Jacobi, ragiona così. Si cerca l'elemento più grande fuori dalla diagonale, si ruota il piano delle due coordinate coinvolte in modo da annullarlo, e si ripete. Ogni rotazione può far ricomparire piccoli numeri dove prima c'era zero, e però la somma dei quadrati fuori dalla diagonale diminuisce sempre. Dopo pochi giri la matrice è diagonale entro la precisione del calcolatore, e il prodotto delle rotazioni contiene gli assi.
:::

## Le dimostrazioni {#dimostrazione}

**I pivot e i determinanti.** Eseguiamo l'eliminazione senza scambi su $A$ simmetrica, con pivot $d_1,\dots,d_n$. Le mosse conservano i determinanti $\Delta_k$, quindi $\Delta_k=d_1d_2\cdots d_k$ e $d_k=\tfrac{\Delta_k}{\Delta_{k-1}}$, con $\Delta_0=1$. Il completamento dei quadrati produce esattamente

$$\vect{x}^{\mathsf T}A\vect{x}=d_1\ell_1^2+d_2\ell_2^2+\dots+d_n\ell_n^2,$$

dove $\ell_k=x_k+(\text{termini con }x_{k+1},\dots,x_n)$ è la riga $k$ divisa per il suo pivot. In forma di matrici è $A=LDL^{\mathsf T}$, che si ottiene da $A=LU$ osservando che per la simmetria $U=DL^{\mathsf T}$.

**Il criterio.** Se tutti i $\Delta_k$ sono positivi, l'eliminazione procede senza intoppi e tutti i pivot sono positivi. La forma è una somma di quadrati con coefficienti positivi, e si annulla soltanto se $\ell_n=\dots=\ell_1=0$, cioè per $\vect{x}=\vect{0}$: è definita positiva.

Viceversa, sia $A$ definita positiva. Il quadrato $k\times k$ in alto a sinistra è la matrice della forma ristretta ai vettori con $x_{k+1}=\dots=x_n=0$, quindi è anch'esso definito positivo. I suoi autovalori sono positivi, e il determinante $\Delta_k$, che è il loro prodotto, è positivo. Per il caso negativo si applica il criterio a $-A$, i cui determinanti sono $(-1)^k\Delta_k$. $\square$

**L'inerzia.** Supponiamo che una riduzione abbia $p$ coefficienti positivi e un'altra $p'>p$. I vettori su cui la seconda è positiva riempiono, insieme allo zero, un sottospazio di dimensione $p'$. Quelli su cui la prima è negativa o nulla ne riempiono uno di dimensione $n-p$. Poiché $p'+(n-p)>n$, i due sottospazi hanno in comune un vettore non nullo, su cui la forma sarebbe insieme positiva e minore o uguale a zero: impossibile. $\square$

## Esempi svolti {#esempi}

::: esempio Assi principali di un'ellisse
Trovare gli assi di $5x^2-4xy+8y^2=36$.

**Gli autovalori.** $\lambda^2-13\lambda+36=0$: $4$ e $9$.

**Gli autovettori.** Per $4$: $x-2y=0$, direzione $(2,1)$. Per $9$ la perpendicolare, $(-1,2)$. Infatti $A(-1,2)=(-9,18)$.

**La curva.** $4u^2+9v^2=36$: ellisse con semiassi $3$ e $2$, asse maggiore lungo $(2,1)$, inclinato di circa $26{,}6°$. Un vertice è $\tfrac{3}{\sqrt5}(2,1)$, e sostituendo: $\tfrac95(20-8+8)=36$.
:::

::: esempio Conica con centro traslato
Riconoscere $x^2-4xy+y^2+2x+2y=5$.

**Il centro.** $2x-4y+2=0$ e $-4x+2y+2=0$: $x=1$, $y=1$. Lì il primo membro vale $1-4+1+2+2=2$.

**La forma.** Misurando dal centro resta $X^2-4XY+Y^2=5-2=3$. Autovalori: $3$ lungo $(1,-1)$, $-1$ lungo $(1,1)$.

**La curva.** $3u^2-v^2=3$, cioè $u^2-\tfrac{v^2}{3}=1$: un'iperbole con centro $(1,1)$ e vertici a distanza $1$ dal centro, nella direzione $(1,-1)$.
:::

::: esempio Criterio di Sylvester in tre variabili
Dire se $\begin{pmatrix}4&2&0\\2&5&3\\0&3&6\end{pmatrix}$ è definita positiva.

**Con Sylvester.** $\Delta_1=4$, $\Delta_2=20-4=16$, $\Delta_3=4(30-9)-2(12-0)=60$. Tutti positivi: sì.

**Con i pivot.** $4$; poi $5-1=4$; poi $6-\tfrac94=\tfrac{15}4$. Il loro prodotto è $60$, come deve essere.

**La somma di quadrati.** $4\left(x+\tfrac12y\right)^2+4\left(y+\tfrac34z\right)^2+\tfrac{15}4z^2$. Gli assi veri richiederebbero le radici di un'equazione di terzo grado, e per la domanda posta sono superflui.
:::

```python Gli assi con le rotazioni di Jacobi
from math import atan2, cos, sin, sqrt

def jacobi(A):
    n = len(A)
    A = [list(map(float, r)) for r in A]
    Q = [[float(i == j) for j in range(n)] for i in range(n)]
    giri = 0
    while True:
        p, q = max(((i, j) for i in range(n) for j in range(i)), key=lambda t: abs(A[t[0]][t[1]]))
        if abs(A[p][q]) < 1e-12:
            return [A[i][i] for i in range(n)], Q, giri
        t = atan2(2 * A[p][q], A[p][p] - A[q][q]) / 2       # tan 2t = 2b / (a - c)
        c, s = cos(t), sin(t)
        for M in (A, Q):                                    # ruota le colonne p e q
            for r in M:
                r[p], r[q] = c * r[p] + s * r[q], -s * r[p] + c * r[q]
        A[p], A[q] = ([c * x + s * y for x, y in zip(A[p], A[q])],
                      [-s * x + c * y for x, y in zip(A[p], A[q])])
        giri += 1

for A in ([[5, -2], [-2, 8]], [[4, 2, 0], [2, 5, 3], [0, 3, 6]]):
    valori, Q, giri = jacobi(A)
    print("autovalori:", sorted(round(v, 4) for v in valori), "rotazioni:", giri)
    errore = max(abs(sum(A[i][k] * Q[k][j] for k in range(len(A))) - valori[j] * Q[i][j])
                 for i in range(len(A)) for j in range(len(A)))
    print("AQ = QΛ:", errore < 1e-10)
>>> uscita
autovalori: [4.0, 9.0] rotazioni: 1
AQ = QΛ: True
autovalori: [1.4516, 4.6395, 8.9089] rotazioni: 9
AQ = QΛ: True
```

## Gli errori tipici {#errori}

::: errore Corrispondenza fra autovalori e semiassi
Il semiasse di $q=k$ lungo $\vect{q}_i$ è $\sqrt{k/\lambda_i}$: autovalore grande, asse corto. Per le nuvole di dati, dove la matrice misura la dispersione, accade il contrario, e conviene sempre chiedersi che cosa rappresenti la matrice.
:::

::: errore Criterio limitato al determinante
La matrice diagonale con elementi $1,-1,-1$ ha determinante $1$ e descrive una forma indefinita. Servono tutti i $\Delta_k$.
:::

::: errore Sylvester con disuguaglianze deboli
$\begin{pmatrix}0&0\\0&-1\end{pmatrix}$ ha $\Delta_1=0$ e $\Delta_2=0$, ed è semidefinita negativa. Per le forme semidefinite positive vanno controllati tutti i quadrati disposti lungo la diagonale, scelti in ogni modo.
:::

## Esercizi {#esercizi}

::: esercizio Ellisse ruotata di 45 gradi [base]
Riconosci $3x^2+2xy+3y^2=8$ e trova i semiassi.
>>> soluzione
**Gli autovalori.** $\begin{pmatrix}3&1\\1&3\end{pmatrix}$: $4$ lungo $(1,1)$, $2$ lungo $(1,-1)$.
---
**La curva.** $4u^2+2v^2=8$: ellisse con semiassi $\sqrt2$ lungo $(1,1)$ e $2$ lungo $(1,-1)$.
:::

::: esercizio Definitezza al variare di un parametro [base]
Per quali $k$ è definita positiva $\begin{pmatrix}1&1&1\\1&2&2\\1&2&k\end{pmatrix}$?
>>> soluzione
**I primi due.** $\Delta_1=1$, $\Delta_2=2-1=1$: positivi.
---
**Il terzo.** $1(2k-4)-1(k-2)+1(2-2)=k-2$.
---
**La risposta.** Per $k>2$. Con $k=2$ la forma è semidefinita: le ultime due righe diventano uguali.
:::

::: esercizio Angolo di rotazione degli assi [medio]
Trova di quanto ruotare gli assi per $7x^2-6\sqrt3\,xy+13y^2=16$ e scrivi la curva.
>>> soluzione
**L'angolo.** $a=7$, $c=13$, $b=-3\sqrt3$: $\tan2\theta=\tfrac{-6\sqrt3}{-6}=\sqrt3$, quindi $\theta=30°$.
---
**Gli autovalori.** Somma $20$, prodotto $91-27=64$: $4$ e $16$. Lungo $\left(\tfrac{\sqrt3}2,\tfrac12\right)$ la forma vale $\tfrac{21-18+13}{4}=4$.
---
**La curva.** $4u^2+16v^2=16$, cioè $\tfrac{u^2}{4}+v^2=1$: ellisse con semiassi $2$ e $1$.
:::

::: esercizio Segnatura dai pivot [medio]
Senza calcolare gli autovalori, trova quanti sono positivi e quanti negativi per $\begin{pmatrix}1&2&0\\2&1&1\\0&1&1\end{pmatrix}$.
>>> soluzione
**L'eliminazione.** Primo pivot $1$. Con $R_2\leftarrow R_2-2R_1$ la seconda riga è $(0,-3,1)$: secondo pivot $-3$.
---
**Il terzo.** $R_3\leftarrow R_3+\tfrac13R_2$ dà $\left(0,0,\tfrac43\right)$: terzo pivot $\tfrac43$.
---
**Il conteggio.** Due positivi e uno negativo. Controllo: il determinante è $1\cdot(-3)\cdot\tfrac43=-4$, negativo come deve essere con un solo autovalore negativo.
:::

::: esercizio Elementi di una matrice definita positiva [avanzato]
$A$ è definita positiva. Dimostra che $a_{ii}>0$, che $a_{ij}^2<a_{ii}a_{jj}$ per $i\neq j$, e che l'elemento più grande in valore assoluto sta sulla diagonale.
>>> soluzione
**La diagonale.** $a_{ii}=\vect{e}_i^{\mathsf T}A\vect{e}_i>0$.
---
**Le coppie.** Sui vettori con le sole componenti $i$ e $j$ la forma è quella della matrice $\begin{pmatrix}a_{ii}&a_{ij}\\a_{ij}&a_{jj}\end{pmatrix}$, ancora definita positiva, quindi con determinante positivo.
---
**Il più grande.** Se $m$ è il massimo della diagonale, $a_{ij}^2<a_{ii}a_{jj}\le m^2$, quindi $|a_{ij}|<m$ per $i\neq j$.
---
**Un uso.** È un controllo istantaneo: una matrice con un elemento fuori dalla diagonale più grande di tutti quelli sulla diagonale non può essere definita positiva.
:::

## Hai capito? {#domande}

::: domanda Legge di inerzia di Sylvester
I pivot di una matrice simmetrica sono $2,\,5,\,-1$. Che cosa si sa degli autovalori?
( ) Sono $2$, $5$ e $-1$. | I valori in generale differiscono; coincidono i segni e il prodotto.
(x) Due sono positivi e uno negativo, con prodotto $-10$. | La legge di inerzia conserva i segni, e il determinante è il prodotto di entrambi i gruppi.
( ) La loro somma è $6$. | La somma degli autovalori è la traccia della matrice di partenza, che i pivot non conservano.
:::

::: domanda Minori di una matrice definita negativa
Per una matrice simmetrica $3\times 3$ si trova $\Delta_1=-2$, $\Delta_2=3$, $\Delta_3=-1$. Di che tipo è la forma?
( ) Indefinita, perché i segni sono diversi. | Per il caso negativo i segni devono proprio alternarsi, cominciando dal meno.
(x) Definita negativa. | I pivot sono $-2,\,-\tfrac32,\,-\tfrac13$, tutti negativi.
( ) Definita positiva. | Servirebbero tre determinanti positivi.
:::

::: domanda Semiassi dagli autovalori
Un'ellisse $\vect{x}^{\mathsf T}A\vect{x}=1$ ha autovalori $\tfrac1{25}$ e $\tfrac14$. Quanto è lunga da un capo all'altro nella direzione maggiore?
( ) $5$ | È il semiasse, $\tfrac{1}{\sqrt{1/25}}$.
(x) $10$ | Il doppio del semiasse $5$.
( ) $4$ | È la lunghezza nell'altra direzione, con semiasse $2$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Autovalori, autovettori, raddrizzare, normalizzare, controllare: $A=Q\Lambda Q^{\mathsf T}$.
- La curva $q=k$ ha semiassi $\sqrt{k/\lambda_i}$ lungo gli autovettori.
- Con termini di primo grado si trova prima il centro.
- I segni dei pivot sono i segni degli autovalori.
- Tutti i determinanti $\Delta_k$ positivi: forma definita positiva.
:::

**Prima di questa lezione**: [Il teorema spettrale](unit:teorema-spettrale-e-forme-quadratiche-2) e [Procedimento di Gram-Schmidt e minimi quadrati](unit:ortogonalita-e-minimi-quadrati-3).

**Dopo questa lezione**: [Modi normali, inerzia, covarianza](unit:teorema-spettrale-e-forme-quadratiche-4).

**Per approfondire**: C. Meyer, *Matrix Analysis and Applied Linear Algebra*, il capitolo su autovalori e forme quadratiche; G. Golub e C. Van Loan, *Matrix Computations*, sul metodo di Jacobi.
