---
unit: porte-a-un-qubit-2
titolo: Porte come rotazioni della sfera
sottotitolo: Leggere un giro dentro una matrice, e scrivere la matrice di un giro
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Parametri di una porta a un qubit
Una matrice due per due con numeri complessi contiene otto numeri reali. Un giro di una sfera ne chiede tre: due per dire dove punta l'asse, uno per l'angolo. Se una porta è un giro, che cosa fanno gli altri cinque? E dalla matrice come si ricavano l'asse e l'angolo?
:::

La domanda è pratica. I manuali e i programmi danno le porte come matrici. Chi costruisce la macchina ha bisogno dell'asse e dell'angolo, perché sono le due cose che un impulso può regolare: la sua fase e la sua durata.

## L'idea in parole {#idea}

::: idea Che cosa resta fermo
Gira un mappamondo e guardalo: quasi tutti i luoghi si spostano, e due stanno fermi, i poli del suo asse. Per scoprire l'asse di un giro si cercano i punti fermi. Per scoprire l'angolo si sceglie un punto lontano dall'asse e si misura quanta strada ha fatto.
:::

Nel linguaggio delle matrici i punti fermi sono gli **autovettori**: gli stati che la porta lascia come sono, a parte una fase. La fase che ricevono contiene l'angolo.

L'analogia ha due limiti.

- Un mappamondo girato di $360°$ è identico a prima. La matrice di un giro di $360°$ è $-I$, e il segno si può vedere quando la porta è controllata da un altro qubit.
- L'asse di un mappamondo è un ferro nello spazio. Quello di una porta è una direzione sulla sfera degli stati: per $Z$ passa per $\ket0$ e $\ket1$, ovunque si trovi il qubit nella macchina.

## L'esperimento guidato {#esperimento}

Nel laboratorio due cursori orientano l'asse e il terzo sceglie l'angolo. Sotto la sfera compare la matrice.

::: previsione Asse di rotazione di $H$
La porta $H$ porta $\ket0$ in $\ket+$ e riporta $\ket+$ in $\ket0$. Qual è il suo giro?
( ) Un quarto di giro attorno a $y$.
(x) Mezzo giro attorno alla direzione a metà fra $x$ e $z$.
( ) Mezzo giro attorno a $y$.
( ) Un quarto di giro attorno a $z$.
>>> esito
Un quarto di giro attorno a $y$ porta davvero $\ket0$ in $\ket+$. La seconda volta però prosegue, e porta $\ket+$ in $\ket1$. $H$ torna indietro, quindi il suo angolo è $180°$, e l'asse sta a metà strada fra i due punti che scambia.
:::

::: laboratorio giri
{"vista":"matrice","teta":90,"fi":0,"angolo":90}
---
Si parte da un quarto di giro attorno a $x$. Porta l'angolo a $180°$, poi a $360°$: che matrice compare? Poi cerca $H$ con i cursori, senza usare il pulsante. Quanto vale la traccia, cioè la somma dei due numeri sulla diagonale, per ogni mezzo giro?
:::

Ogni mezzo giro ha traccia zero, qualunque sia l'asse. La traccia dipende soltanto dall'angolo: è il primo dei due segreti della matrice.

## Il formalismo {#formalismo}

Una porta conserva la lunghezza di ogni vettore. Per una matrice questo equivale a una condizione sola.

::: definizione Matrice unitaria
Una matrice $U$ è **unitaria** quando $U^\dagger U=I$, dove $U^\dagger$ si ottiene scambiando righe e colonne e coniugando ogni numero. In altre parole, le colonne di $U$ hanno lunghezza $1$ e sono perpendicolari fra loro.
:::

La condizione toglie quattro degli otto numeri: due lunghezze fissate, e un prodotto interno, complesso, uguale a zero. Ne restano quattro. Tre sono il giro, e il quarto è una **fase comune** a tutta la matrice, che nessuna misura sul qubit può vedere.

::: legge Matrice di una rotazione
Il giro di un angolo $\theta$ attorno all'asse $\hat n=(n_x,n_y,n_z)$, di lunghezza $1$, è la matrice

$$R_{\hat n}(\theta)=\cos\tfrac\theta2\,I-i\sin\tfrac\theta2\,\bigl(n_xX+n_yY+n_zZ\bigr).$$

Ogni porta a un qubit è $e^{i\alpha}R_{\hat n}(\theta)$ per qualche asse, angolo e fase $\alpha$.
:::

$X$, $Y$ e $Z$ sono le matrici di Pauli, le stesse che descrivono le [domande](unit:osservabili-e-autovalori-2) lungo i tre assi. Qui compaiono come mattoni di un giro.

::: lettura Asse, angolo, metà dell'angolo
{"w":470,"h":266,"items":[{"t":"circle","p":[150,148,104],"c":"body"},{"t":"poly","pts":[[108.5,172.5],[121.3,173.7],[134.6,174.4],[148.2,174.7],[161.8,174.6],[175.2,173.9],[188.1,172.9],[200.4,171.4],[211.9,169.5],[222.3,167.2],[231.4,164.6],[239.2,161.8],[245.4,158.7],[250.0,155.4],[252.9,151.9],[254.0,148.5],[253.3,145.0],[250.9,141.5],[246.8,138.2],[241.0,135.0],[233.6,132.1],[224.8,129.4],[214.7,127.1],[203.6,125.1],[191.5,123.5],[178.7,122.3],[165.4,121.6],[151.8,121.3],[138.2,121.4],[124.8,122.1],[111.9,123.1],[99.6,124.6],[88.1,126.5],[77.7,128.8],[68.6,131.4],[60.8,134.2],[54.6,137.3],[50.0,140.6],[47.1,144.1],[46.0,147.5],[46.7,151.0],[49.1,154.5],[53.2,157.8],[59.0,161.0],[66.4,163.9],[75.2,166.6],[85.3,168.9],[96.4,170.9],[108.5,172.5]],"c":"muted","w":1.2},{"t":"poly","pts":[[150.0,47.5],[162.4,49.7],[174.7,53.7],[186.5,59.2],[197.7,66.3],[208.1,74.8],[217.4,84.5],[225.7,95.3],[232.6,107.0],[238.1,119.4],[242.1,132.3],[244.6,145.4],[245.4,158.7],[244.6,171.7],[242.1,184.3],[238.1,196.3],[232.6,207.5],[225.7,217.6],[217.4,226.6],[208.1,234.2],[197.7,240.4],[186.5,244.9],[174.7,247.8],[162.4,249.0],[150.0,248.5],[137.6,246.3],[125.3,242.3],[113.5,236.8],[102.3,229.7],[91.9,221.2],[82.6,211.5],[74.3,200.7],[67.4,189.0],[61.9,176.6],[57.9,163.7],[55.4,150.6],[54.6,137.3],[55.4,124.3],[57.9,111.7],[61.9,99.7],[67.4,88.5],[74.3,78.4],[82.6,69.4],[91.9,61.8],[102.3,55.6],[113.5,51.1],[125.3,48.2],[137.6,47.0],[150.0,47.5]],"c":"muted","w":1.2},{"t":"poly","pts":[[92.4,137.7],[97.7,144.0],[103.7,149.9],[110.3,155.4],[117.5,160.4],[125.3,164.9],[133.4,168.7],[141.8,172.0],[150.5,174.6],[159.3,176.5],[168.1,177.7],[176.9,178.2],[185.5,177.9],[193.9,176.9],[201.9,175.2],[209.5,172.8],[216.6,169.7],[223.1,165.9],[228.9,161.6],[234.0,156.7],[238.3,151.4],[241.8,145.6],[244.4,139.4],[246.2,132.9],[247.0,126.1],[246.8,119.2],[245.8,112.3],[243.8,105.3],[241.0,98.4],[237.3,91.6],[232.8,85.0],[227.5,78.7],[221.5,72.8],[214.8,67.3],[207.6,62.3],[199.9,57.8],[191.7,53.9],[183.3,50.7],[174.6,48.1],[165.8,46.2],[157.0,45.0],[148.2,44.5],[139.6,44.8],[131.2,45.8],[123.2,47.5],[115.6,49.9],[108.5,53.0],[102.0,56.7],[96.2,61.1],[91.1,66.0],[86.8,71.3],[83.3,77.1],[80.7,83.3],[79.0,89.8],[78.2,96.6],[78.3,103.4],[79.3,110.4],[81.3,117.4],[84.1,124.3],[87.8,131.1],[92.4,137.7]],"c":"muted","w":1.4},{"t":"line","p":[121.7,230.6,172.6,81.9],"c":"force","w":1.8,"dash":true,"parte":"n"},{"t":"arrow","p":[172.6,81.9,179.9,60.8],"c":"force","w":3,"parte":"n"},{"t":"text","p":[186.2,47.3],"s":"n̂","size":19,"c":"force","parte":"n"},{"t":"poly","pts":[[92.4,137.7],[96.5,142.7],[101.2,147.5],[106.2,152.1],[111.7,156.4],[117.5,160.3],[123.6,164.0],[130.0,167.2],[136.6,170.1],[143.4,172.5],[150.4,174.6],[157.4,176.2],[164.5,177.3],[171.5,178.0],[178.5,178.2],[185.4,177.9],[192.1,177.2],[198.6,176.0],[204.8,174.4],[210.8,172.3],[216.4,169.8],[221.7,166.9],[226.5,163.6],[230.9,159.9],[234.8,155.9]],"c":"accent","w":3.4,"parte":"p"},{"t":"line","p":[162.6,111.3,92.4,137.7],"c":"force2","w":1.6,"parte":"t"},{"t":"line","p":[162.6,111.3,234.8,155.9],"c":"force2","w":1.6,"parte":"t"},{"t":"poly","pts":[[133.1,122.4],[134.8,124.5],[136.8,126.5],[138.9,128.5],[141.2,130.3],[143.6,131.9],[146.2,133.4],[148.9,134.8],[151.7,136.0],[154.5,137.1],[157.4,137.9],[160.4,138.6],[163.4,139.0],[166.3,139.3],[169.3,139.4],[172.1,139.3],[175.0,139.0],[177.7,138.5],[180.3,137.8],[182.8,136.9],[185.2,135.9],[187.4,134.7],[189.4,133.3],[191.3,131.7],[192.9,130.0]],"c":"force2","w":2.4,"parte":"t"},{"t":"circle","p":[92.4,137.7,5],"c":"accent","parte":"p"},{"t":"circle","p":[234.8,155.9,6.5],"c":"accent","parte":"p"},{"t":"text","p":[300,120],"s":"θ","size":22,"c":"force2","i":true,"a":"start","parte":"t"},{"t":"text","p":[322,120],"s":"l’angolo del giro","size":14.5,"c":"force2","a":"start","parte":"t"},{"t":"text","p":[300,82],"s":"l’asse resta fermo","size":14.5,"c":"force","a":"start","parte":"n"},{"t":"text","p":[300,158],"s":"la strada di un punto","size":14.5,"c":"accent","a":"start","parte":"p"}]}
---
$$R_{\parte{n}{\hat n}}(\parte{t}{\theta})=\cos\tfrac{\parte{t}{\theta}}2\,I-i\sin\tfrac{\parte{t}{\theta}}2\;\parte{n}{\hat n\cdot\vec\sigma}$$

[n] $\hat n$ : l'asse; $\hat n\cdot\vec\sigma$ è l'abbreviazione di $n_xX+n_yY+n_zZ$
[t] $\theta$ : l'angolo del giro sulla sfera; nella matrice entra dimezzato, come già nelle ampiezze
[p] punto : ogni stato percorre un arco di cerchio attorno all'asse
:::

Dalla formula si leggono subito i due segreti.

- **L'angolo.** $X$, $Y$ e $Z$ hanno traccia zero e $I$ ha traccia $2$, quindi $\operatorname{tr}R=2\cos\tfrac\theta2$. Con una fase comune si usa il modulo: $|\operatorname{tr}U|=2\,\bigl|\cos\tfrac\theta2\bigr|$.
- **L'asse.** Ogni componente si estrae con un prodotto: $\operatorname{tr}(XR)=-2i\,n_x\sin\tfrac\theta2$, e così per $Y$ e $Z$.

I punti fermi sono i due stati agli estremi dell'asse. Il primo riceve la fase $e^{-i\theta/2}$, il secondo $e^{i\theta/2}$. La differenza fra le due fasi è $\theta$: un giro è, in fondo, una **differenza di fase fra due stati opposti**.

Le porte con un nome portano quasi tutte una fase comune, scelta per avere matrici semplici.

| Porta | Giro puro | Fase comune |
|---|---|---|
| $X=iR_x(180°)$ | $\begin{pmatrix}0&-i\\-i&0\end{pmatrix}$ | $90°$ |
| $Z=iR_z(180°)$ | $\begin{pmatrix}-i&0\\0&i\end{pmatrix}$ | $90°$ |
| $S=e^{i\pi/4}R_z(90°)$ | $\begin{pmatrix}e^{-i\pi/4}&0\\0&e^{i\pi/4}\end{pmatrix}$ | $45°$ |

La fase è innocua finché la porta agisce da sola. Quando un altro qubit decide se eseguirla, la fase comune diventa una differenza fra «eseguita» e «lasciata stare», e si vede. Se ne parla nella stazione sulle [porte a più qubit](unit:porte-a-piu-qubit-2).

::: approfondimento Periodicità di 720 gradi
$R_{\hat n}(360°)=-I$, e soltanto $R_{\hat n}(720°)=I$. Nel $1975$ due gruppi, uno al reattore di Grenoble e uno negli Stati Uniti, divisero un fascio di neutroni in due strade e fecero girare con un campo magnetico lo spin di chi passava per una delle due. Dopo $360°$ le frange erano rovesciate, e tornavano al loro posto dopo $720°$. Il segno che sulla sfera è invisibile compare nel confronto con una strada che non ha girato.
:::

## Le dimostrazioni {#dimostrazione}

**La formula dà matrici unitarie.** Poniamo $\Sigma=n_xX+n_yY+n_zZ$. Le matrici di Pauli hanno quadrato $I$ e anticommutano a due a due, per esempio $XY=-YX$. Nel quadrato di $\Sigma$ i termini misti si cancellano, e resta $\Sigma^2=(n_x^2+n_y^2+n_z^2)I=I$. Inoltre $\Sigma^\dagger=\Sigma$. Allora

$$R^\dagger R=\bigl(\cos\tfrac\theta2 I+i\sin\tfrac\theta2\Sigma\bigr)\bigl(\cos\tfrac\theta2 I-i\sin\tfrac\theta2\Sigma\bigr)=\bigl(\cos^2\tfrac\theta2+\sin^2\tfrac\theta2\bigr)I=I.\quad\square$$

**Ogni unitaria si scrive così.** Una matrice unitaria ha due autovettori perpendicolari, $\ket a$ e $\ket b$, con autovalori di modulo $1$, che scriviamo $e^{i\lambda}$ ed $e^{i\mu}$. Poniamo $\alpha=\tfrac{\lambda+\mu}2$ e $\theta=\mu-\lambda$: gli autovalori diventano $e^{i\alpha}e^{-i\theta/2}$ ed $e^{i\alpha}e^{i\theta/2}$. Due stati perpendicolari sono due punti opposti della sfera; chiamiamo $\hat n$ la direzione di $\ket a$. La matrice $\Sigma$ costruita con $\hat n$ vale $+1$ su $\ket a$ e $-1$ su $\ket b$. Quindi $e^{i\alpha}R_{\hat n}(\theta)$ e la matrice di partenza hanno gli stessi autovettori e gli stessi autovalori, e coincidono. $\square$

**La sfera gira davvero di $\theta$.** Basta il caso $\hat n=\hat z$, perché ogni asse si può portare lì cambiando i nomi degli stati. $R_z(\theta)$ moltiplica l'ampiezza di $\ket0$ per $e^{-i\theta/2}$ e quella di $\ket1$ per $e^{i\theta/2}$. I moduli restano uguali, quindi l'altezza del punto pure. La fase relativa cresce di $\theta$, e la fase relativa è la longitudine. $\square$

## Esempi svolti {#esempi}

::: esempio Asse e angolo di una matrice assegnata
Trova asse e angolo di $U=\tfrac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}$.

**L'angolo.** La traccia è $\tfrac2{\sqrt2}=\sqrt2$, quindi $\cos\tfrac\theta2=\tfrac1{\sqrt2}$ e $\theta=90°$.

**L'asse.** $U=\tfrac1{\sqrt2}(I-iY)$, perché $-iY=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. Il confronto con la formula dà $\hat n=\hat y$.

**La lettura.** È un quarto di giro attorno a $y$. La matrice assomiglia a quella di $H$, con un segno in un altro posto, e la somiglianza inganna: $H$ è mezzo giro attorno a un altro asse.
:::

::: esempio Composizione di $T$ e $H$
Si applica $T$ e poi $H$. Il risultato è un giro solo: di quale angolo?

**La matrice.** $HT=\tfrac1{\sqrt2}\begin{pmatrix}1&e^{i\pi/4}\\1&-e^{i\pi/4}\end{pmatrix}$, con traccia $\tfrac{1-e^{i\pi/4}}{\sqrt2}$.

**Il modulo.** $\bigl|1-e^{i\pi/4}\bigr|=2\sin22{,}5°\approx0{,}765$, quindi $|\operatorname{tr}|\approx0{,}541$ e $\bigl|\cos\tfrac\theta2\bigr|\approx0{,}271$.

**L'angolo.** $\tfrac\theta2\approx74{,}3°$, cioè $\theta\approx148{,}6°$.

**La lettura.** Due porte con angoli semplici ne danno una con un angolo che nessuna frazione di giro esprime. Ripetendo la coppia ogni arrivo è un punto nuovo, e da questo fatto nasce la possibilità di avvicinarsi a [qualunque porta](unit:universalita-e-compilazione-1).
:::

::: esempio Fase globale e rotazione di $H$
Scrivi $H$ come fase per giro puro.

**La traccia.** $\operatorname{tr}H=0$, quindi $\theta=180°$ e il giro è $-i\Sigma$.

**L'asse.** $H=\tfrac1{\sqrt2}(X+Z)$, dunque $\Sigma=H$ con $\hat n=\bigl(\tfrac1{\sqrt2},0,\tfrac1{\sqrt2}\bigr)$.

**La fase.** $H=i\cdot(-iH)$: la fase comune è $90°$.
:::

```python Asse e angolo di qualunque matrice
from cmath import exp, pi, sqrt
from math import acos, degrees

X, Y, Z = [[0, 1], [1, 0]], [[0, -1j], [1j, 0]], [[1, 0], [0, -1]]
H = [[1 / sqrt(2), 1 / sqrt(2)], [1 / sqrt(2), -1 / sqrt(2)]]
T = [[1, 0], [0, exp(1j * pi / 4)]]

def per(a, b):
    return [[sum(a[i][k] * b[k][j] for k in (0, 1)) for j in (0, 1)] for i in (0, 1)]

def giro(u):
    det = u[0][0] * u[1][1] - u[0][1] * u[1][0]
    u = [[v / sqrt(det) for v in riga] for riga in u]      # via la fase comune
    tracce = [per(s, u) for s in (X, Y, Z)]
    n = [(1j * (t[0][0] + t[1][1]) / 2).real for t in tracce]
    lungo = sum(v * v for v in n) ** 0.5
    angolo = 2 * degrees(acos((u[0][0] + u[1][1]).real / 2))
    return angolo, [round(v / lungo, 9) + 0.0 for v in n]

for nome, u in (("X", X), ("H", H), ("T", T), ("H T", per(H, T)), ("H T H", per(per(H, T), H))):
    angolo, n = giro(u)
    print(f"{nome:6} {angolo:6.1f}  " + " ".join(f"{v:6.3f}" for v in n))
>>> uscita
X       180.0   1.000  0.000  0.000
H       180.0   0.707  0.000  0.707
T        45.0   0.000  0.000  1.000
H T     148.6  -0.679  0.281 -0.679
H T H    45.0   1.000  0.000  0.000
```

Ogni riga dà l'angolo e le tre componenti dell'asse. $HT$ gira di $148{,}6°$, come nell'esempio, attorno a un asse obliquo. $HTH$ è un giro di $45°$ attorno a $x$, perché $H$ scambia gli assi $x$ e $z$.

## Gli errori tipici {#errori}

::: errore Angolo dimezzato letto come intero
$R_x(\theta)$ contiene $\cos\tfrac\theta2$. Chi vede $\cos30°$ in una matrice e conclude «giro di $30°$» sbaglia di un fattore due: il giro è di $60°$.
:::

::: errore Matrici diverse per la stessa porta
$Z$ e $R_z(180°)$ hanno numeri diversi e fanno lo stesso giro. Prima di confrontare due porte si toglie la fase comune, dividendo una matrice per l'altra: se tutti i rapporti sono uguali, sul qubit da solo sono la stessa porta.
:::

::: errore Ambiguità del verso dell'asse
Il giro di $\theta$ attorno a $\hat n$ e quello di $-\theta$ attorno a $-\hat n$ coincidono. Due programmi possono dare risposte diverse ed essere entrambi corretti.
:::

## Esercizi {#esercizi}

::: esercizio Verifica di unitarietà [base]
Quali di queste matrici sono unitarie? $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $B=\begin{pmatrix}0&i\\i&0\end{pmatrix}$, $C=\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.
>>> soluzione
**A.** La seconda colonna ha lunghezza $\sqrt2$: no.
---
**B.** Colonne di lunghezza $1$ e perpendicolari: sì. È $iX$, cioè lo stesso giro di $X$.
---
**C.** Le colonne hanno lunghezza $\tfrac1{\sqrt2}$: no. Con $\tfrac1{\sqrt2}$ al posto di $\tfrac12$ sarebbe $H$.
:::

::: esercizio Rotazione di 60 gradi attorno a $x$ [base]
Scrivi la matrice di $R_x(60°)$, e calcola la probabilità di leggere $1$ partendo da $\ket0$.
>>> soluzione
**La matrice.** $\cos30°\,I-i\sin30°\,X=\tfrac12\begin{pmatrix}\sqrt3&-i\\-i&\sqrt3\end{pmatrix}$.
---
**La probabilità.** Il numero in basso a sinistra è $-\tfrac i2$, e il suo modulo al quadrato è $\tfrac14$.
:::

::: esercizio Scomposizione di una porta assegnata [medio]
Trova angolo e asse di $U=\tfrac12\begin{pmatrix}1-i&-1-i\\1-i&1+i\end{pmatrix}$. Controlla dove finisce $\ket0$.
>>> soluzione
**L'angolo.** La traccia è $\tfrac12(1-i+1+i)=1$, quindi $\cos\tfrac\theta2=\tfrac12$ e $\theta=120°$.
---
**L'asse.** Resta $U-\tfrac12I=\tfrac12\begin{pmatrix}-i&-1-i\\1-i&i\end{pmatrix}=-\tfrac i2(X+Y+Z)$. Le tre componenti sono uguali: l'asse è la diagonale fra $x$, $y$ e $z$.
---
**Il controllo.** $U\ket0=\tfrac{1-i}2(\ket0+\ket1)$, cioè $\ket+$ a meno di una fase. Un terzo di giro attorno alla diagonale manda l'asse $z$ in $x$, $x$ in $y$, $y$ in $z$.
:::

::: esercizio Osservazione del segno in un interferometro [medio]
Un fascio si divide in due strade con ampiezze uguali. Sulla prima lo stato gira di un angolo $\theta$ attorno a un asse, sull'altra resta fermo, e poi le strade si ricongiungono. All'inizio lo spin è lungo quell'asse. Quanto vale la probabilità di uscire dalla porta che, senza giro, raccoglie tutto? Per quale angolo è zero?
>>> soluzione
**Le ampiezze.** Chi gira riceve $e^{-i\theta/2}$, chi sta fermo riceve $1$. La somma è $\tfrac12(1+e^{-i\theta/2})$.
---
**La probabilità.** Il modulo al quadrato è $\cos^2\tfrac\theta4$.
---
**Lo zero.** Si annulla per $\theta=360°$, e torna a $1$ per $720°$: è ciò che si vide con i neutroni.
:::

::: esercizio Commutatività di due rotazioni [avanzato]
Due giri si eseguono uno dopo l'altro, in un ordine oppure nell'altro. Dimostra che il risultato è lo stesso giro della sfera se gli assi coincidono, e che c'è un altro caso, con due mezzi giri attorno ad assi perpendicolari.
>>> soluzione
**Stesso asse.** Le due matrici sono combinazioni di $I$ e della stessa $\Sigma$, e quindi si scambiano. Gli angoli si sommano, e la somma non dipende dall'ordine.
---
**Assi perpendicolari.** Se $\Sigma_1$ e $\Sigma_2$ sono costruite con assi perpendicolari, il calcolo del quadrato visto nella dimostrazione dà $\Sigma_1\Sigma_2=-\Sigma_2\Sigma_1$. I due mezzi giri sono $-i\Sigma_1$ e $-i\Sigma_2$: invertendo l'ordine la matrice cambia segno, e la sfera fa lo stesso giro.
---
**Un esempio.** $XZ=-ZX$. Come giri sono uguali, e valgono entrambi mezzo giro attorno a $y$.
:::

## Hai capito? {#domande}

::: domanda Significato di una traccia nulla
Una porta ha una matrice con traccia zero. Che cosa si può dire con certezza?
(x) Che è mezzo giro, attorno a un asse ancora da trovare. | $\cos\tfrac\theta2=0$ vuol dire $\theta=180°$; per l'asse servono gli altri numeri.
( ) Che è la porta che non fa nulla. | Quella ha traccia $2$, il valore più grande.
( ) Che il suo asse è $z$. | $X$ e $H$ hanno traccia zero e assi diversi.
:::

::: domanda Porte opposte su un qubit isolato
Le matrici $U$ e $-U$ agiscono su un qubit isolato. Quale esperimento, su quel qubit, le distingue?
( ) Una misura dopo una $H$. | $H$ agisce sullo stato, e il segno resta davanti a tutto.
(x) Nessuno. | Il segno è una fase comune e scompare da ogni probabilità.
( ) Una misura lungo l'asse della porta. | Le probabilità sono uguali lungo qualunque asse.
:::

::: domanda Asse determinato dai punti fissi
Una porta lascia fermi $\ket+$ e $\ket-$, e porta $\ket0$ in $\ket{-i}$. Quale porta può essere?
(x) $\sqrt X$. | L'asse passa per $\ket+$ e $\ket-$, quindi è $x$; dal polo all'equatore c'è un quarto di giro.
( ) $X$. | L'asse è giusto, e l'angolo porterebbe $\ket0$ in $\ket1$.
( ) $S$. | $S$ lascia fermi $\ket0$ e $\ket1$.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Le matrici che descrivono porte sono unitarie: colonne di lunghezza $1$, perpendicolari.
- Ogni porta a un qubit è $e^{i\alpha}\bigl(\cos\tfrac\theta2I-i\sin\tfrac\theta2\,\hat n\cdot\vec\sigma\bigr)$.
- La traccia dà l'angolo; gli stati che restano fermi danno l'asse.
- La fase comune è invisibile su un qubit solo, e si vede appena la porta è controllata.
- Un giro di $360°$ vale $-I$: servono $720°$ per tornare a $I$.
:::

**Prima di questa lezione**: [La radice di NOT](unit:porte-a-un-qubit-1); [Matrici associate alle grandezze](unit:osservabili-e-autovalori-2); per gli autovettori complessi, [autovalori e diagonalizzazione](unit:autovalori-2).

**Dopo questa lezione**: [Decomposizione in angoli di Eulero](unit:porte-a-un-qubit-3).

**Per approfondire**: M. Nielsen e I. Chuang, *Quantum Computation and Quantum Information*, sezione 4.2; H. Rauch e altri, «Verification of coherent spinor rotation of fermions», 1975; S. Werner e altri, «Observation of the phase shift of a neutron due to precession in a magnetic field», 1975.
