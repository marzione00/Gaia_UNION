---
unit: porte-a-un-qubit-2
titolo: Gates as rotations of the sphere
sottotitolo: Reading a turn inside a matrix, and writing the matrix of a turn
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Parameters of a single-qubit gate
A two by two matrix with complex numbers contains eight real numbers. A turn of a sphere asks for three: two to say where the axis points, one for the angle. If a gate is a turn, what are the other five doing? And how are the axis and the angle obtained from the matrix?
:::

The question is a practical one. Textbooks and programs give gates as matrices. Whoever builds the machine needs the axis and the angle, because those are the two things a pulse can adjust: its phase and its duration.

## The idea in words {#idea}

::: idea What stays still
Turn a globe and look at it: almost every place moves, and two stay still, the poles of its axis. To find the axis of a turn we look for the still points. To find the angle we choose a point far from the axis and measure how far it went.
:::

In the language of matrices the still points are the **eigenvectors**: the states that the gate leaves as they are, apart from a phase. The phase they receive contains the angle.

The analogy has two limits.

- A globe turned by $360°$ is identical to before. The matrix of a turn by $360°$ is $-I$, and the sign can be seen when the gate is controlled by another qubit.
- The axis of a globe is a rod in space. That of a gate is a direction on the sphere of states: for $Z$ it passes through $\ket0$ and $\ket1$, wherever the qubit is in the machine.

## The guided experiment {#esperimento}

In the laboratory two sliders orient the axis and the third chooses the angle. The matrix appears below the sphere.

::: previsione Rotation axis of $H$
The gate $H$ takes $\ket0$ to $\ket+$ and brings $\ket+$ back to $\ket0$. Which turn is it?
( ) A quarter turn about $y$.
(x) Half a turn about the direction halfway between $x$ and $z$.
( ) Half a turn about $y$.
( ) A quarter turn about $z$.
>>> esito
A quarter turn about $y$ does take $\ket0$ to $\ket+$. The second time, though, it goes on, and takes $\ket+$ to $\ket1$. $H$ comes back, so its angle is $180°$, and the axis is halfway between the two points it swaps.
:::

::: laboratorio giri
{"vista":"matrice","teta":90,"fi":0,"angolo":90}
---
The start is a quarter turn about $x$. Take the angle to $180°$, then to $360°$: which matrix appears? Then look for $H$ with the sliders, without using the button. What is the trace, that is the sum of the two numbers on the diagonal, for every half turn?
:::

Every half turn has zero trace, whatever the axis. The trace depends only on the angle: this is the first of the two secrets of the matrix.

## The formalism {#formalismo}

A gate preserves the length of every vector. For a matrix this amounts to a single condition.

::: definizione Unitary matrix
A matrix $U$ is **unitary** when $U^\dagger U=I$, where $U^\dagger$ is obtained by swapping rows and columns and conjugating every number. In other words, the columns of $U$ have length $1$ and are perpendicular to each other.
:::

The condition removes four of the eight numbers: two fixed lengths, and one inner product, complex, equal to zero. Four are left. Three are the turn, and the fourth is a **common phase** of the whole matrix, which no measurement on the qubit can see.

::: legge Matrix of a rotation
The turn by an angle $\theta$ about the axis $\hat n=(n_x,n_y,n_z)$, of length $1$, is the matrix

$$R_{\hat n}(\theta)=\cos\tfrac\theta2\,I-i\sin\tfrac\theta2\,\bigl(n_xX+n_yY+n_zZ\bigr).$$

Every one-qubit gate is $e^{i\alpha}R_{\hat n}(\theta)$ for some axis, angle and phase $\alpha$.
:::

$X$, $Y$ and $Z$ are the Pauli matrices, the same that describe the [questions](unit:osservabili-e-autovalori-2) along the three axes. Here they appear as building blocks of a turn.

::: lettura Axis, angle, half the angle
{"w":470,"h":266,"items":[{"t":"circle","p":[150,148,104],"c":"body"},{"t":"poly","pts":[[108.5,172.5],[121.3,173.7],[134.6,174.4],[148.2,174.7],[161.8,174.6],[175.2,173.9],[188.1,172.9],[200.4,171.4],[211.9,169.5],[222.3,167.2],[231.4,164.6],[239.2,161.8],[245.4,158.7],[250.0,155.4],[252.9,151.9],[254.0,148.5],[253.3,145.0],[250.9,141.5],[246.8,138.2],[241.0,135.0],[233.6,132.1],[224.8,129.4],[214.7,127.1],[203.6,125.1],[191.5,123.5],[178.7,122.3],[165.4,121.6],[151.8,121.3],[138.2,121.4],[124.8,122.1],[111.9,123.1],[99.6,124.6],[88.1,126.5],[77.7,128.8],[68.6,131.4],[60.8,134.2],[54.6,137.3],[50.0,140.6],[47.1,144.1],[46.0,147.5],[46.7,151.0],[49.1,154.5],[53.2,157.8],[59.0,161.0],[66.4,163.9],[75.2,166.6],[85.3,168.9],[96.4,170.9],[108.5,172.5]],"c":"muted","w":1.2},{"t":"poly","pts":[[150.0,47.5],[162.4,49.7],[174.7,53.7],[186.5,59.2],[197.7,66.3],[208.1,74.8],[217.4,84.5],[225.7,95.3],[232.6,107.0],[238.1,119.4],[242.1,132.3],[244.6,145.4],[245.4,158.7],[244.6,171.7],[242.1,184.3],[238.1,196.3],[232.6,207.5],[225.7,217.6],[217.4,226.6],[208.1,234.2],[197.7,240.4],[186.5,244.9],[174.7,247.8],[162.4,249.0],[150.0,248.5],[137.6,246.3],[125.3,242.3],[113.5,236.8],[102.3,229.7],[91.9,221.2],[82.6,211.5],[74.3,200.7],[67.4,189.0],[61.9,176.6],[57.9,163.7],[55.4,150.6],[54.6,137.3],[55.4,124.3],[57.9,111.7],[61.9,99.7],[67.4,88.5],[74.3,78.4],[82.6,69.4],[91.9,61.8],[102.3,55.6],[113.5,51.1],[125.3,48.2],[137.6,47.0],[150.0,47.5]],"c":"muted","w":1.2},{"t":"poly","pts":[[92.4,137.7],[97.7,144.0],[103.7,149.9],[110.3,155.4],[117.5,160.4],[125.3,164.9],[133.4,168.7],[141.8,172.0],[150.5,174.6],[159.3,176.5],[168.1,177.7],[176.9,178.2],[185.5,177.9],[193.9,176.9],[201.9,175.2],[209.5,172.8],[216.6,169.7],[223.1,165.9],[228.9,161.6],[234.0,156.7],[238.3,151.4],[241.8,145.6],[244.4,139.4],[246.2,132.9],[247.0,126.1],[246.8,119.2],[245.8,112.3],[243.8,105.3],[241.0,98.4],[237.3,91.6],[232.8,85.0],[227.5,78.7],[221.5,72.8],[214.8,67.3],[207.6,62.3],[199.9,57.8],[191.7,53.9],[183.3,50.7],[174.6,48.1],[165.8,46.2],[157.0,45.0],[148.2,44.5],[139.6,44.8],[131.2,45.8],[123.2,47.5],[115.6,49.9],[108.5,53.0],[102.0,56.7],[96.2,61.1],[91.1,66.0],[86.8,71.3],[83.3,77.1],[80.7,83.3],[79.0,89.8],[78.2,96.6],[78.3,103.4],[79.3,110.4],[81.3,117.4],[84.1,124.3],[87.8,131.1],[92.4,137.7]],"c":"muted","w":1.4},{"t":"line","p":[121.7,230.6,172.6,81.9],"c":"force","w":1.8,"dash":true,"parte":"n"},{"t":"arrow","p":[172.6,81.9,179.9,60.8],"c":"force","w":3,"parte":"n"},{"t":"text","p":[186.2,47.3],"s":"n̂","size":19,"c":"force","parte":"n"},{"t":"poly","pts":[[92.4,137.7],[96.5,142.7],[101.2,147.5],[106.2,152.1],[111.7,156.4],[117.5,160.3],[123.6,164.0],[130.0,167.2],[136.6,170.1],[143.4,172.5],[150.4,174.6],[157.4,176.2],[164.5,177.3],[171.5,178.0],[178.5,178.2],[185.4,177.9],[192.1,177.2],[198.6,176.0],[204.8,174.4],[210.8,172.3],[216.4,169.8],[221.7,166.9],[226.5,163.6],[230.9,159.9],[234.8,155.9]],"c":"accent","w":3.4,"parte":"p"},{"t":"line","p":[162.6,111.3,92.4,137.7],"c":"force2","w":1.6,"parte":"t"},{"t":"line","p":[162.6,111.3,234.8,155.9],"c":"force2","w":1.6,"parte":"t"},{"t":"poly","pts":[[133.1,122.4],[134.8,124.5],[136.8,126.5],[138.9,128.5],[141.2,130.3],[143.6,131.9],[146.2,133.4],[148.9,134.8],[151.7,136.0],[154.5,137.1],[157.4,137.9],[160.4,138.6],[163.4,139.0],[166.3,139.3],[169.3,139.4],[172.1,139.3],[175.0,139.0],[177.7,138.5],[180.3,137.8],[182.8,136.9],[185.2,135.9],[187.4,134.7],[189.4,133.3],[191.3,131.7],[192.9,130.0]],"c":"force2","w":2.4,"parte":"t"},{"t":"circle","p":[92.4,137.7,5],"c":"accent","parte":"p"},{"t":"circle","p":[234.8,155.9,6.5],"c":"accent","parte":"p"},{"t":"text","p":[300,120],"s":"θ","size":22,"c":"force2","i":true,"a":"start","parte":"t"},{"t":"text","p":[322,120],"s":"the angle of the turn","size":14.5,"c":"force2","a":"start","parte":"t"},{"t":"text","p":[300,82],"s":"the axis stays still","size":14.5,"c":"force","a":"start","parte":"n"},{"t":"text","p":[300,158],"s":"the path of a point","size":14.5,"c":"accent","a":"start","parte":"p"}]}
---
$$R_{\parte{n}{\hat n}}(\parte{t}{\theta})=\cos\tfrac{\parte{t}{\theta}}2\,I-i\sin\tfrac{\parte{t}{\theta}}2\;\parte{n}{\hat n\cdot\vec\sigma}$$

[n] $\hat n$ : the axis; $\hat n\cdot\vec\sigma$ is short for $n_xX+n_yY+n_zZ$
[t] $\theta$ : the angle of the turn on the sphere; it enters the matrix halved, as it already did in the amplitudes
[p] point : every state travels along an arc of a circle about the axis
:::

The two secrets can be read off the formula at once.

- **The angle.** $X$, $Y$ and $Z$ have zero trace and $I$ has trace $2$, so $\operatorname{tr}R=2\cos\tfrac\theta2$. With a common phase one uses the modulus: $|\operatorname{tr}U|=2\,\bigl|\cos\tfrac\theta2\bigr|$.
- **The axis.** Each component is extracted with a product: $\operatorname{tr}(XR)=-2i\,n_x\sin\tfrac\theta2$, and likewise for $Y$ and $Z$.

The still points are the two states at the ends of the axis. The first receives the phase $e^{-i\theta/2}$, the second $e^{i\theta/2}$. The difference between the two phases is $\theta$: a turn is, at bottom, a **phase difference between two opposite states**.

The gates with a name almost all carry a common phase, chosen to give simple matrices.

| Gate | Pure turn | Common phase |
|---|---|---|
| $X=iR_x(180°)$ | $\begin{pmatrix}0&-i\\-i&0\end{pmatrix}$ | $90°$ |
| $Z=iR_z(180°)$ | $\begin{pmatrix}-i&0\\0&i\end{pmatrix}$ | $90°$ |
| $S=e^{i\pi/4}R_z(90°)$ | $\begin{pmatrix}e^{-i\pi/4}&0\\0&e^{i\pi/4}\end{pmatrix}$ | $45°$ |

The phase is harmless as long as the gate acts alone. When another qubit decides whether to run it, the common phase becomes a difference between “run” and “left alone”, and it shows. This is discussed in the station on [gates on several qubits](unit:porte-a-piu-qubit-2).

::: approfondimento Periodicity of 720 degrees
$R_{\hat n}(360°)=-I$, and only $R_{\hat n}(720°)=I$. In $1975$ two groups, one at the Grenoble reactor and one in the United States, split a beam of neutrons into two paths and used a magnetic field to turn the spin of those going along one of the two. After $360°$ the fringes were reversed, and they returned to their place after $720°$. The sign that is invisible on the sphere appears in the comparison with a path that has not turned.
:::

## The proofs {#dimostrazione}

**The formula gives unitary matrices.** Let $\Sigma=n_xX+n_yY+n_zZ$. The Pauli matrices have square $I$ and anticommute in pairs, for example $XY=-YX$. In the square of $\Sigma$ the mixed terms cancel, and what remains is $\Sigma^2=(n_x^2+n_y^2+n_z^2)I=I$. Moreover $\Sigma^\dagger=\Sigma$. Then

$$R^\dagger R=\bigl(\cos\tfrac\theta2 I+i\sin\tfrac\theta2\Sigma\bigr)\bigl(\cos\tfrac\theta2 I-i\sin\tfrac\theta2\Sigma\bigr)=\bigl(\cos^2\tfrac\theta2+\sin^2\tfrac\theta2\bigr)I=I.\quad\square$$

**Every unitary can be written this way.** A unitary matrix has two perpendicular eigenvectors, $\ket a$ and $\ket b$, with eigenvalues of modulus $1$, which we write $e^{i\lambda}$ and $e^{i\mu}$. Let $\alpha=\tfrac{\lambda+\mu}2$ and $\theta=\mu-\lambda$: the eigenvalues become $e^{i\alpha}e^{-i\theta/2}$ and $e^{i\alpha}e^{i\theta/2}$. Two perpendicular states are two opposite points of the sphere; call $\hat n$ the direction of $\ket a$. The matrix $\Sigma$ built with $\hat n$ equals $+1$ on $\ket a$ and $-1$ on $\ket b$. So $e^{i\alpha}R_{\hat n}(\theta)$ and the original matrix have the same eigenvectors and the same eigenvalues, and they coincide. $\square$

**The sphere really turns by $\theta$.** The case $\hat n=\hat z$ is enough, because every axis can be brought there by renaming the states. $R_z(\theta)$ multiplies the amplitude of $\ket0$ by $e^{-i\theta/2}$ and that of $\ket1$ by $e^{i\theta/2}$. The moduli stay equal, and so does the height of the point. The relative phase grows by $\theta$, and the relative phase is the longitude. $\square$

## Worked examples {#esempi}

::: esempio Axis and angle of a given matrix
Find the axis and angle of $U=\tfrac1{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}$.

**The angle.** The trace is $\tfrac2{\sqrt2}=\sqrt2$, so $\cos\tfrac\theta2=\tfrac1{\sqrt2}$ and $\theta=90°$.

**The axis.** $U=\tfrac1{\sqrt2}(I-iY)$, because $-iY=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. Comparison with the formula gives $\hat n=\hat y$.

**The reading.** It is a quarter turn about $y$. The matrix resembles that of $H$, with a sign in another place, and the resemblance is deceptive: $H$ is half a turn about another axis.
:::

::: esempio Composition of $T$ and $H$
We apply $T$ and then $H$. The result is a single turn: by which angle?

**The matrix.** $HT=\tfrac1{\sqrt2}\begin{pmatrix}1&e^{i\pi/4}\\1&-e^{i\pi/4}\end{pmatrix}$, with trace $\tfrac{1-e^{i\pi/4}}{\sqrt2}$.

**The modulus.** $\bigl|1-e^{i\pi/4}\bigr|=2\sin22.5°\approx0.765$, so $|\operatorname{tr}|\approx0.541$ and $\bigl|\cos\tfrac\theta2\bigr|\approx0.271$.

**The angle.** $\tfrac\theta2\approx74.3°$, that is $\theta\approx148.6°$.

**The reading.** Two gates with simple angles give one whose angle is no fraction of a turn. When the pair is repeated every arrival is a new point, and from this fact comes the possibility of getting close to [any gate](unit:universalita-e-compilazione-1).
:::

::: esempio Global phase and rotation of $H$
Write $H$ as a phase times a pure turn.

**The trace.** $\operatorname{tr}H=0$, so $\theta=180°$ and the turn is $-i\Sigma$.

**The axis.** $H=\tfrac1{\sqrt2}(X+Z)$, hence $\Sigma=H$ with $\hat n=\bigl(\tfrac1{\sqrt2},0,\tfrac1{\sqrt2}\bigr)$.

**The phase.** $H=i\cdot(-iH)$: the common phase is $90°$.
:::

```python Axis and angle of any matrix
from cmath import exp, pi, sqrt
from math import acos, degrees

X, Y, Z = [[0, 1], [1, 0]], [[0, -1j], [1j, 0]], [[1, 0], [0, -1]]
H = [[1 / sqrt(2), 1 / sqrt(2)], [1 / sqrt(2), -1 / sqrt(2)]]
T = [[1, 0], [0, exp(1j * pi / 4)]]

def per(a, b):
    return [[sum(a[i][k] * b[k][j] for k in (0, 1)) for j in (0, 1)] for i in (0, 1)]

def turn(u):
    det = u[0][0] * u[1][1] - u[0][1] * u[1][0]
    u = [[v / sqrt(det) for v in row] for row in u]      # the common phase goes away
    traces = [per(s, u) for s in (X, Y, Z)]
    n = [(1j * (t[0][0] + t[1][1]) / 2).real for t in traces]
    length = sum(v * v for v in n) ** 0.5
    angle = 2 * degrees(acos((u[0][0] + u[1][1]).real / 2))
    return angle, [round(v / length, 9) + 0.0 for v in n]

for name, u in (("X", X), ("H", H), ("T", T), ("H T", per(H, T)), ("H T H", per(per(H, T), H))):
    angle, n = turn(u)
    print(f"{name:6} {angle:6.1f}  " + " ".join(f"{v:6.3f}" for v in n))
>>> uscita
X       180.0   1.000  0.000  0.000
H       180.0   0.707  0.000  0.707
T        45.0   0.000  0.000  1.000
H T     148.6  -0.679  0.281 -0.679
H T H    45.0   1.000  0.000  0.000
```

Each line gives the angle and the three components of the axis. $HT$ turns by $148.6°$, as in the example, about an oblique axis. $HTH$ is a turn by $45°$ about $x$, because $H$ swaps the axes $x$ and $z$.

## Common mistakes {#errori}

::: errore Half angle read as the whole angle
$R_x(\theta)$ contains $\cos\tfrac\theta2$. Whoever sees $\cos30°$ in a matrix and concludes “a turn of $30°$” is wrong by a factor of two: the turn is $60°$.
:::

::: errore Different matrices for the same gate
$Z$ and $R_z(180°)$ have different numbers and make the same turn. Before comparing two gates the common phase is removed, by dividing one matrix by the other: if all ratios are equal, on the qubit alone they are the same gate.
:::

::: errore Ambiguity of the axis direction
The turn by $\theta$ about $\hat n$ and that by $-\theta$ about $-\hat n$ coincide. Two programs can give different answers and both be right.
:::

## Exercises {#esercizi}

::: esercizio Unitarity check [base]
Which of these matrices are unitary? $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $B=\begin{pmatrix}0&i\\i&0\end{pmatrix}$, $C=\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.
>>> soluzione
**A.** The second column has length $\sqrt2$: no.
---
**B.** Columns of length $1$ and perpendicular: yes. It is $iX$, that is the same turn as $X$.
---
**C.** The columns have length $\tfrac1{\sqrt2}$: no. With $\tfrac1{\sqrt2}$ in place of $\tfrac12$ it would be $H$.
:::

::: esercizio Rotation of 60 degrees about $x$ [base]
Write the matrix of $R_x(60°)$, and compute the probability of reading $1$ starting from $\ket0$.
>>> soluzione
**The matrix.** $\cos30°\,I-i\sin30°\,X=\tfrac12\begin{pmatrix}\sqrt3&-i\\-i&\sqrt3\end{pmatrix}$.
---
**The probability.** The number at the bottom left is $-\tfrac i2$, and its squared modulus is $\tfrac14$.
:::

::: esercizio Decomposition of a given gate [medio]
Find the angle and axis of $U=\tfrac12\begin{pmatrix}1-i&-1-i\\1-i&1+i\end{pmatrix}$. Check where $\ket0$ ends up.
>>> soluzione
**The angle.** The trace is $\tfrac12(1-i+1+i)=1$, so $\cos\tfrac\theta2=\tfrac12$ and $\theta=120°$.
---
**The axis.** What remains is $U-\tfrac12I=\tfrac12\begin{pmatrix}-i&-1-i\\1-i&i\end{pmatrix}=-\tfrac i2(X+Y+Z)$. The three components are equal: the axis is the diagonal between $x$, $y$ and $z$.
---
**The check.** $U\ket0=\tfrac{1-i}2(\ket0+\ket1)$, that is $\ket+$ up to a phase. A third of a turn about the diagonal sends the axis $z$ to $x$, $x$ to $y$, $y$ to $z$.
:::

::: esercizio Observation of the sign in an interferometer [medio]
A beam splits into two paths with equal amplitudes. On the first the state turns by an angle $\theta$ about an axis, on the other it stays still, and then the paths rejoin. At the start the spin is along that axis. What is the probability of leaving through the exit that, without the turn, collects everything? For which angle is it zero?
>>> soluzione
**The amplitudes.** Whoever turns receives $e^{-i\theta/2}$, whoever stays still receives $1$. The sum is $\tfrac12(1+e^{-i\theta/2})$.
---
**The probability.** The squared modulus is $\cos^2\tfrac\theta4$.
---
**The zero.** It vanishes for $\theta=360°$, and returns to $1$ for $720°$: this is what was seen with the neutrons.
:::

::: esercizio Commutativity of two rotations [avanzato]
Two turns are carried out one after the other, in one order or in the other. Prove that the result is the same turn of the sphere if the axes coincide, and that there is another case, with two half turns about perpendicular axes.
>>> soluzione
**Same axis.** The two matrices are combinations of $I$ and of the same $\Sigma$, and so they can be swapped. The angles add, and the sum does not depend on the order.
---
**Perpendicular axes.** If $\Sigma_1$ and $\Sigma_2$ are built with perpendicular axes, the calculation of the square seen in the proof gives $\Sigma_1\Sigma_2=-\Sigma_2\Sigma_1$. The two half turns are $-i\Sigma_1$ and $-i\Sigma_2$: reversing the order changes the sign of the matrix, and the sphere makes the same turn.
---
**An example.** $XZ=-ZX$. As turns they are equal, and both amount to half a turn about $y$.
:::

## Did you get it? {#domande}

::: domanda Meaning of a zero trace
A gate has a matrix with zero trace. What can be said with certainty?
(x) That it is half a turn, about an axis still to be found. | $\cos\tfrac\theta2=0$ means $\theta=180°$; the axis requires the other numbers.
( ) That it is the gate that does nothing. | That one has trace $2$, the largest value.
( ) That its axis is $z$. | $X$ and $H$ have zero trace and different axes.
:::

::: domanda Opposite gates on an isolated qubit
The matrices $U$ and $-U$ act on an isolated qubit. Which experiment, on that qubit, tells them apart?
( ) A measurement after an $H$. | $H$ acts on the state, and the sign stays in front of everything.
(x) None. | The sign is a common phase and disappears from every probability.
( ) A measurement along the axis of the gate. | The probabilities are equal along any axis.
:::

::: domanda Axis determined by the fixed points
A gate leaves $\ket+$ and $\ket-$ still, and takes $\ket0$ to $\ket{-i}$. Which gate can it be?
(x) $\sqrt X$. | The axis passes through $\ket+$ and $\ket-$, so it is $x$; from the pole to the equator is a quarter turn.
( ) $X$. | The axis is right, and the angle would take $\ket0$ to $\ket1$.
( ) $S$. | $S$ leaves $\ket0$ and $\ket1$ still.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The matrices that describe gates are unitary: columns of length $1$, perpendicular.
- Every one-qubit gate is $e^{i\alpha}\bigl(\cos\tfrac\theta2I-i\sin\tfrac\theta2\,\hat n\cdot\vec\sigma\bigr)$.
- The trace gives the angle; the states that stay still give the axis.
- The common phase is invisible on a single qubit, and shows as soon as the gate is controlled.
- A turn of $360°$ equals $-I$: $720°$ are needed to return to $I$.
:::

**Before this lesson**: [The square root of NOT](unit:porte-a-un-qubit-1); [Matrices associated with observables](unit:osservabili-e-autovalori-2); for complex eigenvectors, [eigenvalues and diagonalisation](unit:autovalori-2).

**After this lesson**: [Decomposition into Euler angles](unit:porte-a-un-qubit-3).

**Further reading**: M. Nielsen and I. Chuang, *Quantum Computation and Quantum Information*, section 4.2; H. Rauch and others, “Verification of coherent spinor rotation of fermions”, 1975; S. Werner and others, “Observation of the phase shift of a neutron due to precession in a magnetic field”, 1975.
