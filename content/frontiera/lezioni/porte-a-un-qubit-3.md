---
unit: porte-a-un-qubit-3
titolo: Decomposizione in angoli di Eulero
sottotitolo: Comporre due giri, e raggiungere qualunque porta con due assi
volume: Quantumbra, galassia del quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## Il problema {#problema}

::: problema Rotazioni generiche da due assi
Una macchina sa girare la sfera attorno a due soli assi, $z$ e $y$, di angoli a scelta. Ti chiedono la porta $H$, che gira attorno a una direzione obliqua, e poi una porta qualunque, mai vista prima. Si può fare? E quante mosse servono?
:::

È la situazione di chi programma. Un programma nomina porte di ogni genere, e la macchina ne possiede due o tre. Fra i due c'è un traduttore, che per ogni porta deve trovare gli angoli. La ricetta sta in una riga, e questa lezione spiega da dove viene.

## L'idea in parole {#idea}

::: idea Prima il polo, poi tutto il resto
Vuoi appoggiare un mappamondo su un tavolo in una posizione precisa. Basta decidere due cose: dove finisce il polo nord, e quanto il mappamondo è girato attorno a quel polo. Il polo si sistema con un'inclinazione e una rotazione. L'ultimo dettaglio si sistema **prima** di inclinare, girando il mappamondo su se stesso, quando il polo è ancora in alto e non si sposta.
:::

In totale tre giri: su se stesso, inclinazione, rotazione. Gli assi sono due, perché il primo e il terzo giro sono entrambi attorno alla verticale.

L'analogia ha due limiti.

- Un mappamondo si può guardare mentre si gira, e correggere. Gli angoli di una porta si calcolano prima, con esattezza.
- Per il mappamondo conta l'ordine delle mani. Nelle formule l'ordine si legge da destra a sinistra: la matrice più vicina allo stato agisce per prima.

## L'esperimento guidato {#esperimento}

Nel laboratorio i due cerchi vuoti dicono dove la porta voluta manda $\ket0$ e $\ket+$. I pallini pieni dicono dove li mandano le tre manopole.

::: previsione Rotazione inefficace sul polo
Si vuole portare $\ket0$ nel suo cerchio. Quale manopola è inutile per questo scopo?
(x) La prima, attorno a $z$.
( ) La seconda, attorno a $y$.
( ) La terza, attorno a $z$.
( ) Servono tutte e tre.
>>> esito
Quando agisce il primo giro, $\ket0$ è ancora sull'asse $z$ e resta fermo. L'inclinazione decide l'altezza di arrivo, il terzo giro la longitudine. La prima manopola serve al secondo pallino, che parte dall'equatore.
:::

::: laboratorio giri
{"vista":"tregiri","meta":[[1,0,1],180],"angoli":[0,0,0]}
---
La porta voluta è $H$. Sistema prima il pallino di $\ket0$ con la seconda e la terza manopola, poi quello di $\ket+$ con la prima. Ripeti con un'altra porta: l'ordine del ragionamento funziona ancora? Quando sei soddisfatto, confronta con i tre angoli mostrati dal pulsante.
:::

Due punti al loro posto fissano l'intera sfera, come due spilli fissano un foglio. E due punti si sistemano sempre con tre manopole.

## Il formalismo {#formalismo}

**Comporre due giri.** Prima si gira di $\alpha$ attorno a $\hat a$, poi di $\beta$ attorno a $\hat b$. Il risultato è un giro solo, di un angolo $\gamma$ che si trova moltiplicando le due formule.

::: legge Composizione di due rotazioni
$$\cos\tfrac\gamma2=\cos\tfrac\alpha2\cos\tfrac\beta2-\sin\tfrac\alpha2\sin\tfrac\beta2\;\hat a\cdot\hat b.$$

Se gli assi coincidono, $\hat a\cdot\hat b=1$ e gli angoli si sommano. Se sono perpendicolari, resta $\cos\tfrac\gamma2=\cos\tfrac\alpha2\cos\tfrac\beta2$.
:::

Scambiando l'ordine l'angolo resta uguale, e cambia l'asse. Un quarto di giro attorno a $x$ e poi uno attorno a $z$ danno $120°$ attorno alla diagonale $(1,1,1)$. Nell'ordine opposto si hanno ancora $120°$, attorno a $(1,-1,1)$.

**Raggiungere una porta.** La ricetta del mappamondo, scritta in formule, è una fattorizzazione.

::: legge Decomposizione in tre rotazioni
Ogni porta a un qubit si scrive, a meno di una fase comune, come

$$U=R_z(\varphi)\,R_y(\theta)\,R_z(\lambda),$$

con $\theta$ fra $0°$ e $180°$. Lo stesso vale per qualunque altra coppia di assi perpendicolari.
:::

I tre angoli si chiamano **angoli di Eulero**. Moltiplicando le tre matrici e scegliendo la fase in modo che il primo numero sia positivo si ottiene una forma da cui gli angoli si leggono a occhio.

::: lettura Quale angolo sta in quale posto
{"w":456,"h":212,"items":[{"t":"circle","p":[78,92,58],"c":"body"},{"t":"poly","pts":[[54.9,105.7],[62.0,106.3],[69.4,106.7],[77.0,106.9],[84.6,106.8],[92.0,106.5],[99.3,105.9],[106.1,105.0],[112.5,104.0],[118.3,102.7],[123.4,101.3],[127.7,99.7],[131.2,97.9],[133.8,96.1],[135.4,94.2],[136.0,92.3],[135.6,90.3],[134.3,88.4],[132.0,86.5],[128.7,84.8],[124.6,83.1],[119.7,81.6],[114.1,80.3],[107.9,79.2],[101.1,78.3],[94.0,77.7],[86.6,77.3],[79.0,77.1],[71.4,77.2],[64.0,77.5],[56.7,78.1],[49.9,79.0],[43.5,80.0],[37.7,81.3],[32.6,82.7],[28.3,84.3],[24.8,86.1],[22.2,87.9],[20.6,89.8],[20.0,91.7],[20.4,93.7],[21.7,95.6],[24.0,97.5],[27.3,99.2],[31.4,100.9],[36.3,102.4],[41.9,103.7],[48.1,104.8],[54.9,105.7]],"c":"muted","w":1.2},{"t":"poly","pts":[[78.0,35.9],[84.9,37.2],[91.8,39.4],[98.4,42.5],[104.6,46.4],[110.4,51.2],[115.6,56.6],[120.2,62.6],[124.1,69.1],[127.1,76.0],[129.4,83.2],[130.7,90.6],[131.2,97.9],[130.7,105.2],[129.4,112.2],[127.1,118.9],[124.1,125.2],[120.2,130.8],[115.6,135.8],[110.4,140.1],[104.6,143.5],[98.4,146.1],[91.8,147.7],[84.9,148.3],[78.0,148.1],[71.1,146.8],[64.2,144.6],[57.6,141.5],[51.4,137.6],[45.6,132.8],[40.4,127.4],[35.8,121.4],[31.9,114.9],[28.9,108.0],[26.6,100.8],[25.3,93.4],[24.8,86.1],[25.3,78.8],[26.6,71.8],[28.9,65.1],[31.9,58.8],[35.8,53.2],[40.4,48.2],[45.6,43.9],[51.4,40.5],[57.6,37.9],[64.2,36.3],[71.1,35.7],[78.0,35.9]],"c":"muted","w":1.2},{"t":"poly","pts":[[67.6,48.1],[69.2,48.3],[70.8,48.4],[72.5,48.5],[74.1,48.6],[75.8,48.6],[77.5,48.7],[79.3,48.6],[81.0,48.6],[82.6,48.5],[84.3,48.5],[86.0,48.3],[87.6,48.2],[89.1,48.0],[90.7,47.8],[92.1,47.6],[93.5,47.3],[94.9,47.1],[96.1,46.8],[97.3,46.5],[98.4,46.1],[99.4,45.8],[100.4,45.4],[101.2,45.0],[101.9,44.6]],"c":"force3","w":3,"parte":"l"},{"t":"arrow","p":[78,92,78.0,35.9],"c":"force","w":2.8},{"t":"text","p":[78,178],"s":"λ","size":20,"c":"force3","i":true,"parte":"l"},{"t":"text","p":[78,200],"s":"su se stesso","size":14,"c":"force3","parte":"l"},{"t":"arrow","p":[144,92,164,92],"c":"muted","w":2},{"t":"circle","p":[228,92,58],"c":"body"},{"t":"poly","pts":[[204.9,105.7],[212.0,106.3],[219.4,106.7],[227.0,106.9],[234.6,106.8],[242.0,106.5],[249.3,105.9],[256.1,105.0],[262.5,104.0],[268.3,102.7],[273.4,101.3],[277.7,99.7],[281.2,97.9],[283.8,96.1],[285.4,94.2],[286.0,92.3],[285.6,90.3],[284.3,88.4],[282.0,86.5],[278.7,84.8],[274.6,83.1],[269.7,81.6],[264.1,80.3],[257.9,79.2],[251.1,78.3],[244.0,77.7],[236.6,77.3],[229.0,77.1],[221.4,77.2],[214.0,77.5],[206.7,78.1],[199.9,79.0],[193.5,80.0],[187.7,81.3],[182.6,82.7],[178.3,84.3],[174.8,86.1],[172.2,87.9],[170.6,89.8],[170.0,91.7],[170.4,93.7],[171.7,95.6],[174.0,97.5],[177.3,99.2],[181.4,100.9],[186.3,102.4],[191.9,103.7],[198.1,104.8],[204.9,105.7]],"c":"muted","w":1.2},{"t":"poly","pts":[[228.0,35.9],[234.9,37.2],[241.8,39.4],[248.4,42.5],[254.6,46.4],[260.4,51.2],[265.6,56.6],[270.2,62.6],[274.1,69.1],[277.1,76.0],[279.4,83.2],[280.7,90.6],[281.2,97.9],[280.7,105.2],[279.4,112.2],[277.1,118.9],[274.1,125.2],[270.2,130.8],[265.6,135.8],[260.4,140.1],[254.6,143.5],[248.4,146.1],[241.8,147.7],[234.9,148.3],[228.0,148.1],[221.1,146.8],[214.2,144.6],[207.6,141.5],[201.4,137.6],[195.6,132.8],[190.4,127.4],[185.8,121.4],[181.9,114.9],[178.9,108.0],[176.6,100.8],[175.3,93.4],[174.8,86.1],[175.3,78.8],[176.6,71.8],[178.9,65.1],[181.9,58.8],[185.8,53.2],[190.4,48.2],[195.6,43.9],[201.4,40.5],[207.6,37.9],[214.2,36.3],[221.1,35.7],[228.0,35.9]],"c":"muted","w":1.2},{"t":"poly","pts":[[228.0,35.9],[227.1,36.5],[226.2,37.2],[225.2,38.0],[224.3,38.8],[223.4,39.8],[222.5,40.8],[221.6,41.9],[220.7,43.1],[219.9,44.4],[219.0,45.7],[218.2,47.1],[217.3,48.6],[216.5,50.2],[215.7,51.8],[214.9,53.5],[214.2,55.2],[213.5,57.0],[212.8,58.9],[212.1,60.8],[211.4,62.8],[210.8,64.8],[210.2,66.8],[209.6,68.9],[209.1,71.1]],"c":"force2","w":3.4,"parte":"t"},{"t":"arrow","p":[228,92,209.1,71.1],"c":"force","w":2.8},{"t":"text","p":[228,178],"s":"θ","size":20,"c":"force2","i":true,"parte":"t"},{"t":"text","p":[228,200],"s":"inclinazione","size":14,"c":"force2","parte":"t"},{"t":"arrow","p":[294,92,314,92],"c":"muted","w":2},{"t":"circle","p":[378,92,58],"c":"body"},{"t":"poly","pts":[[354.9,105.7],[362.0,106.3],[369.4,106.7],[377.0,106.9],[384.6,106.8],[392.0,106.5],[399.3,105.9],[406.1,105.0],[412.5,104.0],[418.3,102.7],[423.4,101.3],[427.7,99.7],[431.2,97.9],[433.8,96.1],[435.4,94.2],[436.0,92.3],[435.6,90.3],[434.3,88.4],[432.0,86.5],[428.7,84.8],[424.6,83.1],[419.7,81.6],[414.1,80.3],[407.9,79.2],[401.1,78.3],[394.0,77.7],[386.6,77.3],[379.0,77.1],[371.4,77.2],[364.0,77.5],[356.7,78.1],[349.9,79.0],[343.5,80.0],[337.7,81.3],[332.6,82.7],[328.3,84.3],[324.8,86.1],[322.2,87.9],[320.6,89.8],[320.0,91.7],[320.4,93.7],[321.7,95.6],[324.0,97.5],[327.3,99.2],[331.4,100.9],[336.3,102.4],[341.9,103.7],[348.1,104.8],[354.9,105.7]],"c":"muted","w":1.2},{"t":"poly","pts":[[378.0,35.9],[384.9,37.2],[391.8,39.4],[398.4,42.5],[404.6,46.4],[410.4,51.2],[415.6,56.6],[420.2,62.6],[424.1,69.1],[427.1,76.0],[429.4,83.2],[430.7,90.6],[431.2,97.9],[430.7,105.2],[429.4,112.2],[427.1,118.9],[424.1,125.2],[420.2,130.8],[415.6,135.8],[410.4,140.1],[404.6,143.5],[398.4,146.1],[391.8,147.7],[384.9,148.3],[378.0,148.1],[371.1,146.8],[364.2,144.6],[357.6,141.5],[351.4,137.6],[345.6,132.8],[340.4,127.4],[335.8,121.4],[331.9,114.9],[328.9,108.0],[326.6,100.8],[325.3,93.4],[324.8,86.1],[325.3,78.8],[326.6,71.8],[328.9,65.1],[331.9,58.8],[335.8,53.2],[340.4,48.2],[345.6,43.9],[351.4,40.5],[357.6,37.9],[364.2,36.3],[371.1,35.7],[378.0,35.9]],"c":"muted","w":1.2},{"t":"poly","pts":[[359.1,71.1],[361.3,71.3],[363.6,71.5],[365.9,71.7],[368.3,71.8],[370.6,71.9],[373.0,72.0],[375.5,72.0],[377.9,72.1],[380.3,72.1],[382.7,72.0],[385.1,71.9],[387.5,71.8],[389.8,71.7],[392.2,71.5],[394.5,71.3],[396.7,71.1],[398.9,70.8],[401.0,70.5],[403.1,70.2],[405.1,69.9],[407.1,69.5],[409.0,69.1],[410.8,68.7],[412.5,68.3]],"c":"accent","w":3.4,"parte":"f"},{"t":"arrow","p":[378,92,412.5,68.3],"c":"force","w":2.8},{"t":"text","p":[378,178],"s":"φ","size":20,"c":"accent","i":true,"parte":"f"},{"t":"text","p":[378,200],"s":"longitudine","size":14,"c":"accent","parte":"f"},{"t":"text","p":[78,18],"s":"|0⟩","size":15,"c":"force"}]}
---
$$U(\parte{t}{\theta},\parte{f}{\varphi},\parte{l}{\lambda})=\begin{pmatrix}\cos\tfrac{\parte{t}{\theta}}2&-e^{i\parte{l}{\lambda}}\sin\tfrac{\parte{t}{\theta}}2\\e^{i\parte{f}{\varphi}}\sin\tfrac{\parte{t}{\theta}}2&e^{i(\parte{f}{\varphi}+\parte{l}{\lambda})}\cos\tfrac{\parte{t}{\theta}}2\end{pmatrix}$$

[l] $\lambda$ : primo giro, su se stesso: $\ket0$ non lo sente
[t] $\theta$ : secondo giro, l'inclinazione: decide i moduli
[f] $\varphi$ : terzo giro, la longitudine di arrivo di $\ket0$
:::

Il metodo per una matrice qualunque è in tre passi.

1. Si trova $\theta$ dal modulo del primo numero: $\cos\tfrac\theta2=|u_{00}|$.
2. Si trova $\varphi$ dalla prima colonna: fase di $u_{10}$ meno fase di $u_{00}$.
3. Si trova $\lambda$ dalla prima riga: fase di $-u_{01}$ meno fase di $u_{00}$.

Se $\theta=0$ l'inclinazione manca, e i due giri attorno a $z$ si fondono: conta soltanto $\varphi+\lambda$.

**Con le porte di una macchina vera.** Nei processori superconduttori un giro attorno a $z$ si fa senza toccare il qubit: si cambia la fase degli impulsi successivi, come chi sposta l'origine degli angoli invece di spostare l'oggetto. Costa zero tempo ed è praticamente esatto. L'altra porta disponibile è $\sqrt X$. Le due insieme bastano:

$$U(\theta,\varphi,\lambda)=R_z(\varphi+\pi)\;\sqrt X\;R_z(\theta+\pi)\;\sqrt X\;R_z(\lambda)\qquad\text{a meno di una fase}.$$

Ogni porta a un qubit costa quindi due impulsi al massimo. L'angolo $\theta$, che nella ricetta era un'inclinazione, è diventato un ritardo di fase fra due impulsi sempre uguali. Una macchina che deve calibrare un impulso solo è più facile da tenere precisa di una che ne deve calibrare infiniti.

::: approfondimento Insufficienza di due rotazioni
Due manopole danno due numeri, e una porta ne chiede tre. Con $R_y(\theta)R_z(\lambda)$, per esempio, lo stato $\ket0$ finisce sempre sul cerchio che passa per $\ket0$, $\ket+$, $\ket1$ e $\ket-$. Le porte che lo mandano altrove restano fuori. Per preparare uno **stato** a partire da $\ket0$, invece, due giri bastano: uno stato è un punto, e di numeri ne chiede due.
:::

## Le dimostrazioni {#dimostrazione}

**L'angolo della composizione.** Scriviamo i due giri con $\Sigma_a=\hat a\cdot\vec\sigma$ e $\Sigma_b=\hat b\cdot\vec\sigma$. Il prodotto è

$$\cos\tfrac\alpha2\cos\tfrac\beta2\,I-\sin\tfrac\alpha2\sin\tfrac\beta2\,\Sigma_b\Sigma_a-i\bigl(\cdots\bigr),$$

dove i puntini contengono $\Sigma_a$ e $\Sigma_b$, che hanno traccia zero. La traccia di $\Sigma_b\Sigma_a$ vale $2\,\hat a\cdot\hat b$, perché i prodotti di due matrici di Pauli diverse hanno traccia zero e i quadrati valgono $I$. La metà della traccia di un giro è il coseno di mezzo angolo, e si ottiene la formula. Scambiando i due giri la traccia non cambia. $\square$

**Tre giri bastano.** Sia $U$ la porta voluta, e sia $P$ il punto in cui manda $\ket0$. Scegliamo $\theta$ e $\varphi$ in modo che $V=R_z(\varphi)R_y(\theta)$ porti $\ket0$ in $P$: l'inclinazione dà l'altezza, il giro attorno a $z$ la longitudine. La porta $V^\dagger U$ porta allora $\ket0$ in $P$ e poi di nuovo in $\ket0$. Un giro che lascia fermo $\ket0$ ha $z$ come asse, quindi $V^\dagger U=R_z(\lambda)$ per un certo $\lambda$, e $U=V\,R_z(\lambda)$. $\square$

## Esempi svolti {#esempi}

::: esempio Angoli di Eulero di $H$
Trova $\theta$, $\varphi$ e $\lambda$ per $H=\tfrac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.

**Il primo passo.** $\cos\tfrac\theta2=\tfrac1{\sqrt2}$, quindi $\theta=90°$.

**Il secondo.** $u_{10}$ e $u_{00}$ sono entrambi positivi: $\varphi=0°$.

**Il terzo.** $-u_{01}$ è negativo: $\lambda=180°$.

**Il controllo.** $H=R_y(90°)\,Z$: prima $Z$, poi un quarto di giro attorno a $y$. $\ket0$ resta fermo e poi scende in $\ket+$. $\ket+$ diventa $\ket-$ e poi sale in $\ket0$.
:::

::: esempio Angoli di Eulero di $\sqrt X$
Fai lo stesso con $\sqrt X=\tfrac12\begin{pmatrix}1+i&1-i\\1-i&1+i\end{pmatrix}$, che ha una fase anche nel primo numero.

**Il modulo.** $|u_{00}|=\tfrac1{\sqrt2}$, quindi $\theta=90°$.

**Le fasi.** $u_{00}$ ha fase $45°$, $u_{10}$ ha fase $-45°$, $-u_{01}=\tfrac{-1+i}2$ ha fase $135°$.

**Gli angoli.** $\varphi=-45°-45°=-90°$ e $\lambda=135°-45°=90°$.

**La lettura.** $\sqrt X=R_z(-90°)R_y(90°)R_z(90°)$: si gira la sfera in modo che $x$ prenda il posto di $y$, si fa il quarto di giro attorno a $y$, si rimette a posto. È il modo generale per cambiare l'asse di un giro.
:::

::: esempio Composizione di due quarti di giro
Si fa un quarto di giro attorno a $x$ e poi uno attorno a $z$. Di quanto gira il risultato?

**La formula.** Gli assi sono perpendicolari: $\cos\tfrac\gamma2=\cos45°\cos45°=\tfrac12$, quindi $\gamma=120°$.

**Il controllo.** Un giro di $120°$ ripetuto tre volte riporta tutto al suo posto. La coppia «$\sqrt X$, poi $S$», ripetuta tre volte, lascia quindi ogni stato com'era.

**La lettura.** Due giri di $90°$ non danno mai $180°$ se gli assi sono perpendicolari. Gli angoli si sommano soltanto attorno allo stesso asse.
:::

```python Dalla matrice agli angoli, e ritorno con la radice di X
from cmath import exp, phase, pi
from math import acos, cos, degrees, sin

RX = [[(1 + 1j) / 2, (1 - 1j) / 2], [(1 - 1j) / 2, (1 + 1j) / 2]]

def per(*matrici):
    r = [[1, 0], [0, 1]]
    for m in matrici:
        r = [[sum(r[i][k] * m[k][j] for k in (0, 1)) for j in (0, 1)] for i in (0, 1)]
    return r

def rz(a):
    return [[exp(-1j * a / 2), 0], [0, exp(1j * a / 2)]]

def ry(a):
    return [[cos(a / 2), -sin(a / 2)], [sin(a / 2), cos(a / 2)]]

def angoli(u):
    t = 2 * acos(min(1, abs(u[0][0])))
    return t, phase(u[1][0]) - phase(u[0][0]), phase(-u[0][1]) - phase(u[0][0])

def uguali(a, b):
    # stessa porta a meno di una fase: il prodotto interno ha modulo massimo
    return abs(sum(a[i][j].conjugate() * b[i][j] for i in (0, 1) for j in (0, 1))) > 2 - 1e-9

h = [[0.5 ** 0.5, 0.5 ** 0.5], [0.5 ** 0.5, -(0.5 ** 0.5)]]
strana = per(rz(0.3), RX, rz(1.1), h, rz(2.0))
for nome, u in (("H", h), ("radice di X", RX), ("una qualunque", strana)):
    t, f, l = angoli(u)
    tre = per(rz(f), ry(t), rz(l))
    vera = per(rz(f + pi), RX, rz(t + pi), RX, rz(l))
    print(f"{nome:14}" + "".join(f"{degrees(v) % 360:7.1f}" for v in (t, f, l)), uguali(u, tre), uguali(u, vera))
>>> uscita
H                90.0    0.0  180.0 True True
radice di X      90.0  270.0   90.0 True True
una qualunque    27.0   17.2   24.6 True True
```

Le tre colonne sono $\theta$, $\varphi$ e $\lambda$ in gradi, fra $0$ e $360$. I due «True» dicono che la porta si ricostruisce sia con tre giri attorno a $z$ e $y$, sia con due $\sqrt X$ e tre giri attorno a $z$.

## Gli errori tipici {#errori}

::: errore Prodotto di matrici letto da sinistra
In $R_z(\varphi)R_y(\theta)R_z(\lambda)$ agisce per primo $R_z(\lambda)$, che è scritto per ultimo. Nel disegno di un circuito accade il contrario: la prima porta sta a sinistra. Chi copia una formula in un circuito deve rovesciare l'ordine.
:::

::: errore Somma di angoli attorno ad assi diversi
$R_x(30°)$ e poi $R_y(30°)$ fanno un giro di circa $42°$, e l'asse è obliquo. La somma vale per giri attorno allo stesso asse; con angoli molto piccoli i giri si compongono quasi come vettori.
:::

::: errore Conteggio delle porte al posto degli impulsi
Un circuito con dieci porte attorno a $z$ e una $\sqrt X$ dura quanto una $\sqrt X$. Per stimare il tempo su una macchina superconduttrice si contano gli impulsi.
:::

## Esercizi {#esercizi}

::: esercizio Preparazione di uno stato dell'equatore [base]
Partendo da $\ket0$ vuoi arrivare in $\ket i$, che sta sull'equatore a $90°$ da $\ket+$. Quali giri attorno a $y$ e a $z$ usi, e in quale ordine?
>>> soluzione
**L'inclinazione.** $R_y(90°)$ porta $\ket0$ in $\ket+$.
---
**La longitudine.** $R_z(90°)$, cioè $S$, porta $\ket+$ in $\ket i$. Nell'ordine inverso il giro attorno a $z$ sarebbe sprecato, perché $\ket0$ sta sull'asse.
:::

::: esercizio Angoli di Eulero di $X$ [base]
Trova $\theta$, $\varphi$ e $\lambda$ per $X=\begin{pmatrix}0&1\\1&0\end{pmatrix}$. Il primo numero è zero: quale fase gli dai?
>>> soluzione
**L'inclinazione.** $\cos\tfrac\theta2=0$, quindi $\theta=180°$.
---
**Le fasi.** Uno zero può avere la fase che si preferisce. Con $0°$ si ha $\varphi=0°$, perché $u_{10}=1$, e $\lambda=180°$, perché $-u_{01}=-1$. Quindi $X=R_y(180°)R_z(180°)$, a meno di una fase.
---
**L'osservazione.** Quando $\theta=180°$ conta soltanto la differenza $\varphi-\lambda$: anche $\varphi=90°$, $\lambda=-90°$ va bene.
:::

::: esercizio Rotazione attorno a $x$ con $H$ e $R_z$ [medio]
La macchina gira soltanto attorno a $z$ e fa la porta $H$. Scrivi un circuito per un giro di $40°$ attorno a $x$, e uno per lo stesso giro attorno a $y$ se hai anche $S$ e $S^\dagger$.
>>> soluzione
**Attorno a x.** $H$ scambia $z$ e $x$: $R_x(40°)=H\,R_z(40°)\,H$.
---
**Attorno a y.** $S$ porta l'asse $x$ nell'asse $y$: $R_y(40°)=S\,R_x(40°)\,S^\dagger=S\,H\,R_z(40°)\,H\,S^\dagger$. Nel circuito si parte da $S^\dagger$.
:::

::: esercizio Durata di una sequenza di impulsi [medio]
Su una macchina $\sqrt X$ dura $30$ nanosecondi e un giro attorno a $z$ non dura nulla. Quanto dura al massimo una porta a un qubit qualunque? E $T$? E $H$? Suggerimento: con $\theta=90°$ basta un impulso, perché $R_y(90°)=R_z(90°)\sqrt X R_z(-90°)$.
>>> soluzione
**Il massimo.** Due impulsi: $60$ nanosecondi.
---
**T.** È un giro attorno a $z$: zero.
---
**H.** $H=R_y(90°)Z$, e $R_y(90°)$ chiede un impulso solo: $30$ nanosecondi. Per lo stesso motivo costa un impulso ogni porta che manda $\ket0$ sull'equatore.
:::

::: esercizio Scomposizione con assi obliqui [avanzato]
Una macchina gira attorno a due assi che formano un angolo di $30°$. Con tre giri si può ancora portare $\ket0$, che sta sul primo asse, in qualunque punto? Se no, come si rimedia?
>>> soluzione
**Quanto si inclina.** Il primo giro lascia $\ket0$ fermo. Il secondo, attorno a un asse a $30°$, lo fa correre su un cerchio che si allontana dal polo al massimo di $60°$. Il terzo cambia la longitudine.
---
**La risposta.** Si raggiungono i punti fino a $60°$ dal polo, e gli altri restano fuori.
---
**Il rimedio.** Si alternano altri giri: ogni coppia in più allontana di altri $60°$. Con tre inclinazioni si arriva a $180°$, quindi a qualunque punto, e servono sette giri invece di tre.
:::

## Hai capito? {#domande}

::: domanda Coppie di porte commutanti
Quale coppia di porte dà la stessa trasformazione della sfera nei due ordini?
(x) $S$ e $T$. | Girano entrambe attorno a $z$, e gli angoli si sommano in ogni ordine.
( ) $\sqrt X$ e $S$. | Due quarti di giro attorno ad assi perpendicolari: l'asse del risultato cambia.
( ) $H$ e $T$. | Gli assi sono diversi, e gli angoli sono diversi da mezzo giro.
:::

::: domanda Ultima rotazione e probabilità di lettura
Un circuito comincia da $\ket0$, applica $R_z(\varphi)R_y(\theta)R_z(\lambda)$ e misura subito, nella base $\ket0$, $\ket1$. Quali angoli influenzano le probabilità?
( ) Tutti e tre. | Due agiscono attorno all'asse della misura o della preparazione.
(x) Soltanto $\theta$. | $\lambda$ agisce quando lo stato è sull'asse, $\varphi$ appena prima di una misura lungo $z$.
( ) $\theta$ e $\varphi$. | $\varphi$ cambia la longitudine, che questa misura ignora.
:::

::: domanda Ruolo dei due impulsi uguali
Nella ricetta con $\sqrt X$ l'angolo $\theta$ può essere qualunque, eppure gli impulsi sono sempre due e sempre uguali. Dove si trova $\theta$?
(x) Nella differenza di fase fra i due impulsi. | Il giro attorno a $z$ messo in mezzo decide quanto il secondo impulso aggiunge o toglie al primo.
( ) Nell'altezza degli impulsi. | Anche l'altezza è calibrata una volta per tutte.
( ) Nella durata del secondo impulso. | La durata è fissa: è il vantaggio della ricetta.
:::

## Sintesi e legami {#sintesi}

::: sintesi Che cosa portare con sé
- Due giri in fila sono un giro solo: l'angolo si trova con $\cos\tfrac\gamma2$, l'asse dipende dall'ordine.
- Ogni porta a un qubit è $R_z(\varphi)R_y(\theta)R_z(\lambda)$, a meno di una fase comune.
- $\theta$ si legge dai moduli della matrice, $\varphi$ e $\lambda$ dalle fasi.
- Le macchine superconduttrici usano due impulsi $\sqrt X$ e tre giri attorno a $z$, che sono gratuiti.
- Per girare attorno a un altro asse: si porta l'asse al posto giusto, si gira, si torna indietro.
:::

**Prima di questa lezione**: [Porte come rotazioni della sfera](unit:porte-a-un-qubit-2).

**Dopo questa lezione**: [Impulsi composti](unit:porte-a-un-qubit-4); [Decomposizione delle porte controllate](unit:universalita-e-compilazione-2), che usa questi tre angoli per le porte controllate.

**Per approfondire**: M. Nielsen e I. Chuang, *Quantum Computation and Quantum Information*, teorema 4.1; D. McKay e altri, «Efficient Z gates for quantum computing», 2017.
