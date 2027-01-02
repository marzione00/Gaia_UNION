---
unit: qubit-2
titolo: The Bloch sphere
sottotitolo: Vectors, phases and two angles to describe every qubit
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Real parameters of a state
The state of a qubit is $\alpha\ket{0}+\beta\ket{1}$, with $\alpha$ and $\beta$ complex. A complex number has a real part and an imaginary part, so altogether four real numbers are needed. How many of these can really be obtained from experiments? And how do we draw the set of all states?
:::

One of the four is fixed by the condition $|\alpha|^2+|\beta|^2=1$. Another, as we shall see, is completely invisible: multiplying both amplitudes by the same phase leaves all the results of all measurements unchanged. Two are left.

Two numbers that vary continuously describe a surface, and in this case the surface is a sphere. Every state of a qubit is a point of the sphere, every point is a state. The picture, called the **Bloch sphere**, turns algebraic questions into questions of geometry. This lesson explains how it is built and how it is read.

## The idea in words {#idea}

::: idea A latitude and a longitude
Two things count in a state: **how much** $\ket{0}$ weighs with respect to $\ket{1}$, and **which phase** separates the two amplitudes. The first is represented by the height on the sphere, from $\ket{0}$ at the north pole down to $\ket{1}$ at the south pole. The second is represented by the turn around the vertical axis.
:::

The comparison with the terrestrial globe is immediate. A place is located by its latitude and longitude. At the poles longitude loses its meaning, and the same happens here: in the state $\ket{0}$ the amplitude of $\ket{1}$ is zero, and the phase of a null number makes no sense.

The analogy has two limits.

- On the globe the north pole and the south pole are two places among many, half a turn apart. On the Bloch sphere two opposite points represent **orthogonal** states, that is, states perfectly distinguishable by a measurement. An angle of $180°$ on the sphere corresponds to an angle of $90°$ between the vectors.
- The globe is in space. The Bloch sphere is a map: its axes $x$, $y$, $z$ indicate kinds of measurement. For an atom or a superconducting circuit they have little to do with the directions of the laboratory; for the spin of an electron the two things coincide, and this lucky case feeds the misunderstanding.

## The guided experiment {#esperimento}

In the lab the slider $\theta$ moves the state from the north pole to the south pole, the slider $\varphi$ makes it turn around the vertical axis. The bars show the probabilities of three different measurements.

::: previsione States with equiprobable outcomes
How many different states give $0$ and $1$ with the same probability, when we measure along $z$?
( ) None: the qubit is always closer to one of the two.
( ) One.
( ) Two, those with the plus sign and with the minus sign.
(x) Infinitely many.
>>> esito
They are all the points of the equator. They have $\theta=90°$ and any phase $\varphi$. The states $\ket{+}$ and $\ket{-}$, with $\varphi=0°$ and $\varphi=180°$, are two of these; $\ket{i}$ and $\ket{-i}$, with $\varphi=90°$ and $270°$, another two. The measurement along $z$ confuses them all, while the bars of the measurements along $x$ and along $y$ change.
:::

::: laboratorio bloch
{"theta":90,"phi":0}
---
Keep $\theta$ at $90°$ and move $\varphi$ through a whole turn: which bars change? Then start from $\theta=0°$ and move $\varphi$: why does the point stay still?
:::

## The formalism {#formalismo}

The ket notation, introduced by Paul Dirac, is a compact way of writing vectors. Three symbols are enough for the whole lesson.

| Symbol | Read as | It is | With the amplitudes |
|---|---|---|---|
| $\ket{\psi}$ | ket psi | a column vector | $\begin{pmatrix}\alpha\\\beta\end{pmatrix}$ |
| $\bra{\psi}$ | bra psi | the conjugate row | $\begin{pmatrix}\bar\alpha&\bar\beta\end{pmatrix}$ |
| $\braket{\chi}{\psi}$ | inner product | a complex number | $\bar\gamma\,\alpha+\bar\delta\,\beta$ |

The bar indicates the complex conjugate, in which the imaginary part changes sign; $\gamma$ and $\delta$ are the amplitudes of $\ket{\chi}$. The condition on the probabilities is written $\braket{\psi}{\psi}=1$. Two states are **orthogonal** when $\braket{\chi}{\psi}=0$, like $\ket{0}$ and $\ket{1}$.

Probabilities have a simple notation: the probability of finding the result associated with the state $\ket{b}$ is $|\braket{b}{\psi}|^2$. With $\ket{b}=\ket{0}$ we find $|\alpha|^2$ again.

::: definizione Global phase and relative phase
If the whole state is multiplied by $e^{i\gamma}$, we obtain $e^{i\gamma}\alpha\ket{0}+e^{i\gamma}\beta\ket{1}$. The common factor is called the **global phase**, and the two vectors describe the same physical state. The difference between the phase of $\beta$ and that of $\alpha$ is called the **relative phase**, and it is observable.
:::

Once the global phase is removed, every state takes a form that contains two angles only.

::: lettura The state on the sphere
{"w":400,"h":304,"items":[{"t":"circle","p":[200,152,116],"c":"body"},{"t":"poly","pts":[[153.8,179.3],[168.0,180.7],[182.9,181.5],[198.0,181.8],[213.1,181.6],[228.1,180.9],[242.5,179.7],[256.3,178.1],[269.0,176.0],[280.6,173.4],[290.8,170.6],[299.4,167.4],[306.4,163.9],[311.5,160.2],[314.7,156.4],[316.0,152.5],[315.3,148.6],[312.6,144.8],[307.9,141.1],[301.4,137.5],[293.2,134.3],[283.4,131.3],[272.2,128.7],[259.7,126.4],[246.2,124.7],[232.0,123.3],[217.1,122.5],[202.0,122.2],[186.9,122.4],[171.9,123.1],[157.5,124.3],[143.7,125.9],[131.0,128.0],[119.4,130.6],[109.2,133.4],[100.6,136.6],[93.6,140.1],[88.5,143.8],[85.3,147.6],[84.0,151.5],[84.7,155.4],[87.4,159.2],[92.1,162.9],[98.6,166.5],[106.8,169.7],[116.6,172.7],[127.8,175.3],[140.3,177.6],[153.8,179.3]],"c":"muted","w":1},{"t":"poly","pts":[[200.0,39.9],[194.0,44.4],[188.0,50.8],[182.3,58.9],[176.9,68.6],[171.9,79.7],[167.3,92.1],[163.3,105.5],[160.0,119.6],[157.3,134.4],[155.3,149.4],[154.2,164.5],[153.8,179.3],[154.2,193.7],[155.3,207.4],[157.3,220.2],[160.0,231.7],[163.3,241.9],[167.3,250.6],[171.9,257.6],[176.9,262.8],[182.3,266.0],[188.0,267.4],[194.0,266.7],[200.0,264.1],[206.0,259.6],[212.0,253.2],[217.7,245.1],[223.1,235.4],[228.1,224.3],[232.7,211.9],[236.7,198.5],[240.0,184.4],[242.7,169.6],[244.7,154.6],[245.8,139.5],[246.2,124.7],[245.8,110.3],[244.7,96.6],[242.7,83.8],[240.0,72.3],[236.7,62.1],[232.7,53.4],[228.1,46.4],[223.1,41.2],[217.7,38.0],[212.0,36.6],[206.0,37.3],[200.0,39.9]],"c":"muted","w":1},{"t":"line","p":[200,152,200.0,39.9],"c":"muted","w":1,"dash":true},{"t":"text","p":[200.0,25.8],"s":"|0⟩","size":16,"c":"ax"},{"t":"line","p":[200,152,200.0,264.1],"c":"muted","w":1,"dash":true},{"t":"text","p":[200.0,288.2],"s":"|1⟩","size":16,"c":"ax"},{"t":"line","p":[200,152,153.8,179.3],"c":"muted","w":1,"dash":true},{"t":"text","p":[137.1,194.2],"s":"|+⟩","size":16,"c":"ax"},{"t":"line","p":[200,152,246.2,124.7],"c":"muted","w":1,"dash":true},{"t":"text","p":[262.0,120.4],"s":"|−⟩","size":16,"c":"ax"},{"t":"line","p":[200,152,306.4,163.9],"c":"muted","w":1,"dash":true},{"t":"text","p":[327.7,171.3],"s":"|i⟩","size":16,"c":"ax"},{"t":"line","p":[200,152,93.6,140.1],"c":"muted","w":1,"dash":true},{"t":"text","p":[66.0,142.0],"s":"|−i⟩","size":16,"c":"ax"},{"t":"line","p":[200,152,250.3,170.8],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[250.3,170.8,250.3,98.8],"c":"muted","w":1.4,"dash":true},{"t":"poly","pts":[[200.0,107.2],[201.3,107.7],[202.5,108.3],[203.8,109.1],[205.1,109.9],[206.3,110.8],[207.5,111.9],[208.8,113.0],[209.9,114.2],[211.1,115.5],[212.3,116.9],[213.4,118.4],[214.4,119.9],[215.5,121.6],[216.5,123.3],[217.5,125.0],[218.4,126.9],[219.3,128.8],[220.1,130.7]],"c":"accent","w":2.4,"parte":"t"},{"t":"text","p":[216.7,107.7],"s":"θ","size":19,"i":true,"c":"accent","parte":"t"},{"t":"poly","pts":[[181.5,162.9],[183.9,163.2],[186.4,163.4],[188.9,163.6],[191.5,163.7],[194.0,163.8],[196.6,163.9],[199.2,163.9],[201.9,163.9],[204.5,163.9],[207.0,163.8],[209.6,163.7],[212.1,163.5],[214.6,163.3],[217.1,163.1],[219.5,162.8],[221.8,162.5],[224.1,162.2],[226.3,161.8]],"c":"force3","w":2.4,"parte":"f"},{"t":"text","p":[206.9,178.4],"s":"φ","size":19,"i":true,"c":"force3","parte":"f"},{"t":"arrow","p":[200,152,250.3,98.8],"c":"force","w":3.4,"parte":"v"},{"t":"text","p":[270.3,90.8],"s":"|ψ⟩","size":19,"c":"force","parte":"v"}]}
---
$$\parte{v}{\ket{\psi}}=\cos\parte{t}{\tfrac{\theta}{2}}\,\ket{0}+e^{i\parte{f}{\varphi}}\sin\parte{t}{\tfrac{\theta}{2}}\,\ket{1}$$

The corresponding point has coordinates $(\sin\theta\cos\varphi,\;\sin\theta\sin\varphi,\;\cos\theta)$.
[v] $\ket{\psi}$ : the state, a point of the surface
[t] $\theta$ : the angle from the north pole, between $0$ and $\pi$; in the amplitudes it appears halved
[f] $\varphi$ : the relative phase, which is the angle around the vertical axis, between $0$ and $2\pi$
:::

The height of the point tells the probabilities along $z$: $\cos\theta=|\alpha|^2-|\beta|^2$. Six states deserve a name.

| State | Amplitudes | $\theta$ | $\varphi$ | Point |
|---|---|---|---|---|
| $\ket{0}$ | $1,\;0$ | $0°$ | irrelevant | $(0,0,1)$ |
| $\ket{1}$ | $0,\;1$ | $180°$ | irrelevant | $(0,0,-1)$ |
| $\ket{+}$ | $\tfrac{1}{\sqrt2},\;\tfrac{1}{\sqrt2}$ | $90°$ | $0°$ | $(1,0,0)$ |
| $\ket{-}$ | $\tfrac{1}{\sqrt2},\;-\tfrac{1}{\sqrt2}$ | $90°$ | $180°$ | $(-1,0,0)$ |
| $\ket{i}$ | $\tfrac{1}{\sqrt2},\;\tfrac{i}{\sqrt2}$ | $90°$ | $90°$ | $(0,1,0)$ |
| $\ket{-i}$ | $\tfrac{1}{\sqrt2},\;-\tfrac{i}{\sqrt2}$ | $90°$ | $270°$ | $(0,-1,0)$ |

The three coordinates too have a direct meaning. Each is the difference between the probabilities of the two results of a measurement: $z$ is the probability of $\ket{0}$ minus that of $\ket{1}$, $x$ the probability of $\ket{+}$ minus that of $\ket{-}$, $y$ the probability of $\ket{i}$ minus that of $\ket{-i}$. A coordinate equal to $1$ indicates a certain result, a null coordinate indicates complete uncertainty. Since the point lies on a sphere of radius $1$, we have $x^2+y^2+z^2=1$: if one coordinate is $1$, the other two are zero. A state that answers one of the three questions with certainty is completely undecided on the other two.

**The gates that change phases.** The gate $P(\varphi)$ has a diagonal matrix:

$$P(\varphi)=\begin{pmatrix}1&0\\0&e^{i\varphi}\end{pmatrix},\qquad Z=P(\pi),\quad S=P(\tfrac{\pi}{2}),\quad T=P(\tfrac{\pi}{4}).$$

Its eigenvectors are $\ket{0}$ and $\ket{1}$, with eigenvalues $1$ and $e^{i\varphi}$. On the sphere the two poles stay still and everything else rotates by $\varphi$ around the axis that joins them. It is the situation of the complex eigenvalue of a rotation, seen in the station on [eigenvalues](unit:autovalori-2).

## The proof {#dimostrazione}

::: legge Representation on the Bloch sphere
The global phase is unobservable. Up to it every state of a qubit is written $\cos\tfrac{\theta}{2}\ket{0}+e^{i\varphi}\sin\tfrac{\theta}{2}\ket{1}$, with $0\le\theta\le\pi$ and $0\le\varphi<2\pi$. The angles are unique, except $\varphi$ at the two poles.
:::

**Proof.** *The global phase.* For every result $\ket{b}$ of every possible measurement,

$$|\braket{b}{e^{i\gamma}\psi}|^2=|e^{i\gamma}|^2\,|\braket{b}{\psi}|^2=|\braket{b}{\psi}|^2,$$

because $e^{i\gamma}$ has modulus $1$. No measurement tells the two vectors apart.

*The form.* We write $\alpha=|\alpha|e^{ia}$ and $\beta=|\beta|e^{ib}$, and multiply everything by $e^{-ia}$. The state becomes $|\alpha|\ket{0}+|\beta|e^{i(b-a)}\ket{1}$. The numbers $|\alpha|$ and $|\beta|$ lie between $0$ and $1$ and the sum of their squares is $1$. There is therefore a single angle $\tfrac{\theta}{2}$ between $0$ and $\tfrac{\pi}{2}$ with $\cos\tfrac{\theta}{2}=|\alpha|$ and $\sin\tfrac{\theta}{2}=|\beta|$. We set $\varphi=b-a$, brought back between $0$ and $2\pi$.

*Uniqueness.* The angle $\theta$ is determined by $|\alpha|$. If both amplitudes are different from zero, $\varphi$ too is determined. If one of the two is zero, we are at a pole, where $\varphi$ is irrelevant. $\square$

The argument confirms the initial count: of four real numbers one is fixed by normalisation, one is the global phase, two are the angles.

The range of $\tfrac{\theta}{2}$ explains the halving: to go through all the states a quarter of a turn in the plane of the amplitudes is enough, and on the sphere it becomes half a turn, from the north pole to the south pole.

::: approfondimento Degrees of freedom of two qubits
The sphere describes **one** qubit. A state of two qubits has four complex amplitudes, that is, eight real numbers; once normalisation and the global phase are removed six are left. Two spheres with two angles each would supply only four. The two missing numbers describe the bond between the qubits, called **entanglement**, which no pair of points can represent.

With $n$ qubits the independent real numbers are $2\cdot 2^n-2$. For ten qubits they are $2046$, for fifty more than two million billion. The picture of the sphere should therefore be used for what it is: a complete representation of an isolated qubit, and a starting point for understanding the gates that act on one qubit at a time.
:::

## Worked examples {#esempi}

::: esempio Coordinates on the sphere from the amplitudes
Find the point of the sphere for the state $\ket{\psi}=\tfrac{1}{\sqrt2}\ket{0}+\tfrac{1+i}{2}\ket{1}$.

**The check.** $|\alpha|^2=\tfrac12$ and $|\beta|^2=\tfrac{1+1}{4}=\tfrac12$. The sum is $1$.

**The angle $\theta$.** $\cos\tfrac{\theta}{2}=\tfrac{1}{\sqrt2}$, so $\tfrac{\theta}{2}=45°$ and $\theta=90°$: the point is on the equator.

**The angle $\varphi$.** $\alpha$ is already real and positive. The phase of $1+i$ is $45°$, so $\varphi=45°$.

**The point.** $\left(\tfrac{1}{\sqrt2},\tfrac{1}{\sqrt2},0\right)$, halfway between $\ket{+}$ and $\ket{i}$. It is the state obtained from $\ket{+}$ with the $T$ gate.
:::

::: esempio Removal of the global phase
Which state is $\tfrac{1}{\sqrt2}\left(i\ket{0}+\ket{1}\right)$?

**Factoring out.** The first amplitude must become real and positive. We factor out $i$, remembering that $\tfrac{1}{i}=-i$:

$$\tfrac{1}{\sqrt2}\left(i\ket{0}+\ket{1}\right)=i\cdot\tfrac{1}{\sqrt2}\left(\ket{0}-i\ket{1}\right).$$

**The reading.** The factor $i$ in front is a global phase and can be ignored. What is left is $\ket{-i}$, with $\theta=90°$ and $\varphi=270°$.

**The danger.** Reading the coefficient $i$ in haste we would have answered $\ket{i}$, the opposite point. The phase that counts is that of $\beta$ **with respect to** $\alpha$.
:::

::: esempio Numerical computation of the coordinates
The coordinates are obtained from the amplitudes without going through the angles: $x=2\,\mathrm{Re}(\bar\alpha\beta)$, $y=2\,\mathrm{Im}(\bar\alpha\beta)$, $z=|\alpha|^2-|\beta|^2$.

```python From the amplitudes to the point of the sphere
from cmath import exp
from math import sqrt

def point(a, b):
    p = complex(a).conjugate() * b
    return tuple(round(v, 3) + 0.0 for v in (2 * p.real, 2 * p.imag, abs(a) ** 2 - abs(b) ** 2))

r = 1 / sqrt(2)
states = {"0": (1, 0), "1": (0, 1), "+": (r, r), "-": (r, -r), "i": (r, 1j * r), "-i": (r, -1j * r)}
for name, (a, b) in states.items():
    print(name.rjust(2), point(a, b))

phase = exp(0.7j)
print(all(point(a, b) == point(phase * a, phase * b) for a, b in states.values()))
>>> uscita
 0 (0.0, 0.0, 1.0)
 1 (0.0, 0.0, -1.0)
 + (1.0, 0.0, 0.0)
 - (-1.0, 0.0, 0.0)
 i (0.0, 1.0, 0.0)
-i (0.0, -1.0, 0.0)
True
```

**The check.** The last line multiplies the amplitudes by a global phase: the points stay the same, because in $\bar\alpha\beta$ the common phase cancels.
:::

The program also suggests a way of proceeding in the opposite direction. Anyone who knows the three coordinates, having estimated them with many measurements on qubits prepared in the same way, obtains the state: $\theta$ from the height, $\varphi$ from the ratio between $y$ and $x$. The procedure is called **tomography**, and the fourth lesson of the station puts it to the test with imperfect data.

## Common mistakes {#errori}

::: errore Omission of the half angle
The state with $\theta=90°$ has amplitudes $\cos 45°$ and $\sin 45°$. Anyone who writes $\cos 90°\ket{0}+\sin 90°\ket{1}$ obtains $\ket{1}$, which is at the south pole. The whole angle belongs to the sphere, half of it belongs to the amplitudes.
:::

::: errore Confusion between global and relative phase
$-\ket{1}$ and $\ket{1}$ are the same state: the sign is a global phase. $\ket{0}-\ket{1}$ and $\ket{0}+\ket{1}$, normalised, are different states, even orthogonal: the sign is a relative phase. Before concluding it pays to ask whether the factor multiplies the whole state or a part of it.
:::

::: errore Omission of the conjugate
In the inner product the amplitudes of the first vector must be conjugated. Without the conjugate $\ket{i}$ would have length $\tfrac12+\tfrac{i^2}{2}=0$. With the conjugate we have $\tfrac12+\tfrac{(-i)(i)}{2}=1$, as it must be.
:::

## Exercises {#esercizi}

::: esercizio Angles and coordinates of a real state [base]
Find $\theta$, $\varphi$ and the coordinates of the state $\tfrac{\sqrt3}{2}\ket{0}+\tfrac12\ket{1}$. What is the probability of measuring $0$?
>>> soluzione
**The angle $\theta$.** $\cos\tfrac{\theta}{2}=\tfrac{\sqrt3}{2}$, so $\tfrac{\theta}{2}=30°$ and $\theta=60°$.
---
**The angle $\varphi$.** Both amplitudes are real and positive: $\varphi=0°$.
---
**The coordinates.** $(\sin 60°,\,0,\,\cos 60°)=\left(\tfrac{\sqrt3}{2},0,\tfrac12\right)$.
---
**The probability.** $\left(\tfrac{\sqrt3}{2}\right)^2=\tfrac34$. We also find it from the height: $\tfrac{1+z}{2}=\tfrac{1+1/2}{2}=\tfrac34$.
:::

::: esercizio Equivalence up to a phase [base]
Establish whether $\tfrac{1}{\sqrt2}(\ket{0}+i\ket{1})$ and $\tfrac{1}{\sqrt2}(i\ket{0}-\ket{1})$ describe the same physical state.
>>> soluzione
**Factoring out.** In the second we factor out $i$. Since $-1=i\cdot i$, we have $i\ket{0}-\ket{1}=i(\ket{0}+i\ket{1})$.
---
**The answer.** The second vector is $i$ times the first. The factor $i=e^{i\pi/2}$ is a global phase: the state is the same, $\ket{i}$.
:::

::: esercizio Amplitudes from the coordinates [medio]
A state has coordinates $\left(0,-\tfrac{\sqrt3}{2},-\tfrac12\right)$. Find the angles, the amplitudes and the probability of measuring $0$.
>>> soluzione
**The angle $\theta$.** $\cos\theta=-\tfrac12$, so $\theta=120°$ and $\tfrac{\theta}{2}=60°$.
---
**The angle $\varphi$.** With $x=0$ and $y$ negative the point is on the side of $\ket{-i}$: $\varphi=270°$, that is, $e^{i\varphi}=-i$.
---
**The state.** $\cos 60°\ket{0}-i\sin 60°\ket{1}=\tfrac12\ket{0}-\tfrac{\sqrt3}{2}\,i\ket{1}$.
---
**The probability.** $\left(\tfrac12\right)^2=\tfrac14$, equal to $\tfrac{1+z}{2}=\tfrac{1-1/2}{2}$.
:::

::: esercizio Rotations about the vertical axis [medio]
Apply $S$ to $\ket{+}$, then $S$ again. How many $T$ gates are needed to go from $\ket{+}$ to $\ket{-}$, and how many to return to the starting point? What do these gates do to the probabilities along $z$?
>>> soluzione
**The $S$ gate.** It multiplies the amplitude of $\ket{1}$ by $i$: $\ket{+}$ becomes $\tfrac{1}{\sqrt2}(\ket{0}+i\ket{1})=\ket{i}$, a quarter of a turn.
---
**$S$ again.** The amplitude becomes $i\cdot i=-1$: we arrive at $\ket{-}$. Hence $S^2=Z$.
---
**The $T$ gate.** It rotates by $45°$. Four applications are needed for $180°$ and eight for a complete turn.
---
**The probabilities.** They stay the same, because the height of the point is preserved. A phase gate changes what will be seen in other measurements.
:::

::: esercizio Orthogonality of antipodal points [avanzato]
Prove that two states represented by opposite points of the sphere are orthogonal.
>>> soluzione
**The opposite point.** If the first has angles $\theta$ and $\varphi$, the opposite one has $\theta'=\pi-\theta$ and $\varphi'=\varphi+\pi$.
---
**Its amplitudes.** $\cos\tfrac{\pi-\theta}{2}=\sin\tfrac{\theta}{2}$ and $\sin\tfrac{\pi-\theta}{2}=\cos\tfrac{\theta}{2}$. Moreover $e^{i(\varphi+\pi)}=-e^{i\varphi}$. The state is $\sin\tfrac{\theta}{2}\ket{0}-e^{i\varphi}\cos\tfrac{\theta}{2}\ket{1}$.
---
**The inner product.** Conjugating the amplitudes of the first state,
$$\cos\tfrac{\theta}{2}\sin\tfrac{\theta}{2}-e^{-i\varphi}e^{i\varphi}\sin\tfrac{\theta}{2}\cos\tfrac{\theta}{2}=0.$$
---
**The consequence.** Every diameter of the sphere identifies two perfectly distinguishable states, that is, a possible measurement. The next lesson starts from here.
:::

## Did you get it? {#domande}

::: domanda Unobservability of the global sign
Someone hands over a qubit in the state $\ket{+}$ or in the state $-\ket{+}$. Which measurement lets us know which of the two?
( ) The measurement along $x$. | It gives the same certain result in both cases.
( ) An $H$ gate followed by the measurement along $z$. | We obtain $\ket{0}$ or $-\ket{0}$, and the measurement gives $0$ in both cases.
(x) None. | The sign multiplies the whole state: it is a global phase, and every probability stays the same.
:::

::: domanda Meaning of the vertical coordinate
A point of the sphere moves along a parallel, that is, at constant $\theta$. What changes?
( ) The probabilities of $0$ and $1$ in the measurement along $z$. | They depend on $\theta$ only, which stays constant.
(x) The relative phase, and with it the results of the measurements along $x$ and along $y$. | Moving along a parallel means changing $\varphi$.
( ) Nothing observable. | It would be so if the global phase changed. The relative phase shows up in the other measurements.
:::

::: domanda Pairs of states distinguishable with certainty
Which pair of states can be told apart with certainty by a single measurement?
( ) $\ket{0}$ and $\ket{+}$ | On the sphere they are $90°$ apart. Their overlap $|\braket{0}{+}|^2$ is $\tfrac12$: sometimes they are confused.
(x) $\ket{i}$ and $\ket{-i}$ | They are opposite points, hence orthogonal: the measurement along $y$ always separates them.
( ) $\ket{+}$ and $\ket{i}$ | These too are $90°$ apart, and no measurement separates them with certainty.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A ket is a column vector, a bra its conjugate row, and $|\braket{b}{\psi}|^2$ is the probability of the result $b$.
- The global phase is invisible; the relative phase is observable.
- Every state of a qubit is written $\cos\tfrac{\theta}{2}\ket{0}+e^{i\varphi}\sin\tfrac{\theta}{2}\ket{1}$ and is the point of the sphere with angles $\theta$ and $\varphi$.
- The height decides the probabilities along $z$; the turn around the axis is the relative phase.
- Opposite points are orthogonal states. Phase gates rotate the sphere around the vertical axis.
:::

**Before this lesson**: [Amplitudes and interference](unit:qubit-1).

**After this lesson**: [Measurement along an axis](unit:qubit-3).

**Further reading**: N. D. Mermin, *Quantum Computer Science: An Introduction*, chapter 1; M. Nielsen and I. Chuang, *Quantum Computation and Quantum Information*, sections 1.2 and 2.1.
