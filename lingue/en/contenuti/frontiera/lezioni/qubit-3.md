---
unit: qubit-3
titolo: Measurement along an axis
sottotitolo: Predicting every result with projections and rotations
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Identification of three sources
Three boxes emit a qubit every time a button is pressed. The first always emits $\ket{+}$, the second always $\ket{-}$. The third tosses a coin and emits $\ket{0}$ or $\ket{1}$. Anyone who measures in the computational basis obtains from all three half $0$ and half $1$. The labels have come off: how can the boxes be recognised?
:::

The usual measurement asks all the qubits the same question, and to that question the three boxes answer in the same way. Pressing the button another thousand times is of little use. The question must be changed.

On the sphere of states changing the question means changing the axis. This lesson teaches how to predict the result of a measurement along any axis, and how to follow gates as rotations. With these two tools every circuit on one qubit is solved with a drawing and a few lines of calculation.

## The idea in words {#idea}

::: idea A question has two answers and an axis
To measure a qubit means to choose a diameter of the sphere. The two ends are the two possible answers. The closer the state is to one end, the more probable that answer is. After the measurement the state **is** the end that came out.
:::

We can think of the shadow of a rod on a ruler. The rod is the state, the ruler is the chosen axis. If the rod is parallel to the ruler the shadow is as long as the rod, and the answer is certain. If it is perpendicular the shadow shrinks to a point, and the two answers are equally probable. In all the intermediate cases the length of the shadow measures the imbalance.

The analogy has two limits.

- The shadow is seen all at once. A measurement returns only one of the two ends, and the length of the shadow is reconstructed by repeating the experiment many times.
- The rod stays where it is when we look at its shadow. The state jumps to one of the two ends, and the direction it had before is lost.

## The guided experiment {#esperimento}

The initial state of the lab has $\theta=60°$ and $\varphi=0°$. A measurement along $z$ would give $\ket{0}$ with probability $75\%$.

::: previsione Successive measurements along different axes
We measure first along $x$, then along $z$. With what probability does the second measurement give $\ket{0}$?
( ) $75\%$, as if the first measurement had not taken place.
( ) $93.3\%$
(x) $50\%$
( ) $25\%$
>>> esito
The first measurement takes the state to $\ket{+}$, with probability $93.3\%$, or to $\ket{-}$. Both are on the equator, where the measurement along $z$ gives half and half. The second answer depends only on where the first measurement left the state, and the inclination of $60°$ is forgotten.
:::

::: laboratorio bloch
{"theta":60,"phi":0}
---
Press “Measure along x”, then “Measure along z” several times: what happens after the first of the measurements along $z$? Use “Prepare the state again” and repeat the test a few times, exchanging the order of the two measurements.
:::

Exchanging the order the frequencies change. Measuring first along $z$ and then along $x$, the second measurement gives half and half, while on its own it would have given $\ket{+}$ in $93.3\%$ of the cases. Two questions on different axes disturb each other, and the order in which they are asked is part of the experiment. With everyday objects the order is irrelevant: we can measure first the weight of a book and then its length, or the other way round.

## The formalism {#formalismo}

An axis is indicated by a vector $\vers{m}$ of length $1$, and the state by its point on the sphere, the vector $\vers{n}$. The two results are called “plus”, the end on the side of $\vers{m}$, and “minus”, the opposite end.

::: lettura The projection rule
{"w":400,"h":290,"items":[{"t":"circle","p":[200,146,110],"c":"body"},{"t":"line","p":[200,256,200,146],"c":"muted","w":1.4,"dash":true},{"t":"arrow","p":[200,146,200,36],"c":"accent","w":2.6,"parte":"m"},{"t":"text","p":[180,58],"s":"m","size":20,"i":true,"b":true,"c":"accent","parte":"m"},{"t":"arrow","p":[200,146,286.7,78.3],"c":"force","w":3.4,"parte":"n"},{"t":"text","p":[304.7,80.3],"s":"n","size":20,"i":true,"b":true,"c":"force","parte":"n"},{"t":"line","p":[286.7,78.3,200,78.3],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[200,146,200,78.3],"c":"force3","w":5,"parte":"p"},{"t":"text","p":[166,117.1],"s":"n · m","size":17,"i":true,"c":"force3","parte":"p"},{"t":"text","p":[200,24],"s":"outcome +","size":14,"c":"muted"},{"t":"text","p":[200,278],"s":"outcome −","size":14,"c":"muted"}]}
---
$$p_{\pm}=\frac{1\pm\parte{p}{\parte{n}{\vers{n}}\cdot\parte{m}{\vers{m}}}}{2}$$

The figure shows the plane that contains the state and the axis. The coordinates of $\vers{n}$ are $(\sin\theta\cos\varphi,\;\sin\theta\sin\varphi,\;\cos\theta)$.
[n] $\vers{n}$ : the point of the state on the sphere
[m] $\vers{m}$ : the axis of the measurement, a vector of length $1$
[p] $\vers{n}\cdot\vers{m}$ : the projection of the state on the axis, that is, the cosine of the angle they form, between $-1$ and $1$
:::

The three most used measurements correspond to the three axes of the sphere.

| Axis | Result “plus” | Result “minus” | Probability of “plus” |
|---|---|---|---|
| $z$ | $\ket{0}$ | $\ket{1}$ | $\tfrac{1+z}{2}$ |
| $x$ | $\ket{+}$ | $\ket{-}$ | $\tfrac{1+x}{2}$ |
| $y$ | $\ket{i}$ | $\ket{-i}$ | $\tfrac{1+y}{2}$ |

**Gates are rotations.** Every gate on one qubit rotates the sphere around an axis. It pays to remember the effect on the coordinates.

| Gate | Axis | Angle | $(x,y,z)$ becomes |
|---|---|---|---|
| $X$ | $x$ | $180°$ | $(x,-y,-z)$ |
| $Y$ | $y$ | $180°$ | $(-x,y,-z)$ |
| $Z$ | $z$ | $180°$ | $(-x,-y,z)$ |
| $H$ | bisector between $x$ and $z$ | $180°$ | $(z,-y,x)$ |
| $S$ | $z$ | $90°$ | $(-y,x,z)$ |
| $T$ | $z$ | $45°$ | $\left(\tfrac{x-y}{\sqrt2},\tfrac{x+y}{\sqrt2},z\right)$ |

The reason is in the previous lesson. A gate preserves the inner products between states, so it preserves the probabilities and the angles on the sphere: it is a rigid motion. Every rotation leaves two opposite points still, the ends of its axis, which are the eigenvectors of the matrix. For $Z$, $S$ and $T$ they are $\ket{0}$ and $\ket{1}$; for $X$ they are $\ket{+}$ and $\ket{-}$; for $H$ they lie halfway between the axis $z$ and the axis $x$.

**Measuring along $x$ with an instrument that measures along $z$.** Many devices can only distinguish $\ket{0}$ from $\ket{1}$. The remedy is to rotate the state before the measurement, so that the desired axis ends up on $z$. The $H$ gate exchanges $x$ and $z$: applying $H$ and measuring along $z$ amounts to measuring along $x$, where $0$ means $\ket{+}$ and $1$ means $\ket{-}$.

::: metodo Calculation of the result of a one-qubit circuit
1. We write the starting point, usually $(0,0,1)$.
2. We apply the gates in the order of the circuit, from left to right, updating the coordinates.
3. We choose the axis of the measurement and read the projection.
4. The probability of “plus” is half of one plus the projection. After the measurement the state is the end obtained.
:::

A prediction is checked with frequencies. Repeating the test $N$ times on qubits prepared in the same way, the frequency of “plus” deviates from the probability $p$ on average by about $\sqrt{p(1-p)/N}$. With $p=0.75$ and a thousand tests the typical deviation is $0.014$: we expect a number of “plus” between $710$ and $790$ almost always. For an error ten times smaller a hundred times more tests are needed.

## The proof {#dimostrazione}

::: legge Projection rule
If the state has point $\vers{n}$ and we measure along $\vers{m}$, the probability of the result “plus” is $\tfrac12(1+\vers{n}\cdot\vers{m})$.
:::

**Proof.** Let $\theta,\varphi$ be the angles of $\vers{n}$ and $\theta',\varphi'$ those of $\vers{m}$. The result “plus” is the state $\ket{m}=\cos\tfrac{\theta'}{2}\ket{0}+e^{i\varphi'}\sin\tfrac{\theta'}{2}\ket{1}$. With $\Delta=\varphi-\varphi'$ the inner product is

$$\braket{m}{\psi}=\cos\tfrac{\theta'}{2}\cos\tfrac{\theta}{2}+e^{i\Delta}\sin\tfrac{\theta'}{2}\sin\tfrac{\theta}{2}.$$

The square of the modulus of $a+e^{i\Delta}b$, with $a$ and $b$ real, is $a^2+b^2+2ab\cos\Delta$. The three terms are simplified with the formulas $\cos^2\tfrac{\theta}{2}=\tfrac{1+\cos\theta}{2}$, $\sin^2\tfrac{\theta}{2}=\tfrac{1-\cos\theta}{2}$ and $2\sin\tfrac{\theta}{2}\cos\tfrac{\theta}{2}=\sin\theta$:

$$a^2+b^2=\tfrac14\left[(1+\cos\theta')(1+\cos\theta)+(1-\cos\theta')(1-\cos\theta)\right]=\tfrac12(1+\cos\theta\cos\theta'),$$

$$2ab\cos\Delta=\tfrac12\sin\theta\sin\theta'\cos(\varphi-\varphi').$$

The sum is $\tfrac12\left[1+\cos\theta\cos\theta'+\sin\theta\sin\theta'\cos(\varphi-\varphi')\right]$. The expression in brackets, once the $1$ is removed, is the scalar product of the coordinates of $\vers{n}$ and $\vers{m}$. $\square$

Along $z$ we have $\theta'=0$, and we find $\tfrac{1+\cos\theta}{2}=\cos^2\tfrac{\theta}{2}=|\alpha|^2$ again.

::: approfondimento Measurement and eigenvalues
The measurement along $z$ is represented by the matrix $Z$, which has eigenvectors $\ket{0}$ and $\ket{1}$ with eigenvalues $+1$ and $-1$. The eigenvectors are the states with a certain answer, the eigenvalues are the numbers written on the instrument. The mean value of the readings is $\bra{\psi}Z\ket{\psi}=p_+-p_-$, that is, the coordinate $z$ of the point. The same holds for $X$ and $Y$ with the other two coordinates. The geometric meaning of eigenvectors is in the lesson [Eigenvectors and eigenvalues](unit:autovalori-1).
:::

## Worked examples {#esempi}

::: esempio Choice of axis to tell the sources apart
Apply the method to the initial problem.

**The choice of the axis.** The first two boxes emit opposite states along $x$: we measure along $x$.

**The predictions.** The first has projection $1$: result “plus” always. The second has projection $-1$: “minus” always. The third emits $\ket{0}$ or $\ket{1}$, both with $x=0$: half and half in both cases.

**How many tests.** As soon as a box gives both results, it is the third. If it gives the same one ten times, it is almost certainly one of the first two: the third would manage it with probability $2\cdot\left(\tfrac12\right)^{10}\approx 0.002$.

**The lesson learnt.** A state in superposition is quite different from a random mixture. For the first there is always a measurement with a certain answer. For the mixture of the third box every axis gives half and half.
:::

::: esempio Evolution along a circuit
Compute the probability of obtaining $0$ after $H$, $T$, $H$, starting from $\ket{0}$.

| Step | Point |
|---|---|
| start | $(0,0,1)$ |
| after $H$ | $(1,0,0)$ |
| after $T$ | $\left(\tfrac{1}{\sqrt2},\tfrac{1}{\sqrt2},0\right)$ |
| after $H$ | $\left(0,-\tfrac{1}{\sqrt2},\tfrac{1}{\sqrt2}\right)$ |

**The measurement along $z$.** $p_0=\tfrac12\left(1+\tfrac{1}{\sqrt2}\right)\approx 0.854$.

**The comparison.** It is the formula $\tfrac{1+\cos\varphi}{2}$ of the first lesson, with $\varphi=45°$. Here it has been obtained without writing any complex amplitude.
:::

::: esempio Comparison between matrices and rotations
The program takes a thousand random states, applies each gate with its matrix and checks that the point moves as the table says.

```python Every gate is a rotation
from math import sqrt
import random

r = 1 / sqrt(2)
gates = {
    "X": ((0, 1), (1, 0)), "Y": ((0, -1j), (1j, 0)), "Z": ((1, 0), (0, -1)),
    "H": ((r, r), (r, -r)), "S": ((1, 0), (0, 1j)), "T": ((1, 0), (0, r + 1j * r)),
}
table = {
    "X": lambda x, y, z: (x, -y, -z), "Y": lambda x, y, z: (-x, y, -z),
    "Z": lambda x, y, z: (-x, -y, z), "H": lambda x, y, z: (z, -y, x),
    "S": lambda x, y, z: (-y, x, z), "T": lambda x, y, z: (r * (x - y), r * (x + y), z),
}

def point(a, b):
    p = complex(a).conjugate() * b
    return 2 * p.real, 2 * p.imag, abs(a) ** 2 - abs(b) ** 2

chance, gap = random.Random(3), {}
for _ in range(1000):
    a, b = (complex(chance.gauss(0, 1), chance.gauss(0, 1)) for _ in range(2))
    n = sqrt(abs(a) ** 2 + abs(b) ** 2)
    a, b = a / n, b / n
    for name, ((p, q), (s, t)) in gates.items():
        before, after = table[name](*point(a, b)), point(p * a + q * b, s * a + t * b)
        gap[name] = max(gap.get(name, 0), *(abs(u - v) for u, v in zip(before, after)))
print({name: s < 1e-12 for name, s in gap.items()})
>>> uscita
{'X': True, 'Y': True, 'Z': True, 'H': True, 'S': True, 'T': True}
```
:::

## Common mistakes {#errori}

::: errore Reverse order of gates in the formulas
In the drawing of a circuit time flows from left to right. In formulas the first gate applied is the one closest to the ket, that is, the rightmost: the circuit “$H$, then $T$” is written $TH\ket{\psi}$. The two orders usually give different results: from $\ket{0}$, $H$ then $T$ leads to the equator at $45°$, while $T$ then $H$ leads to $\ket{+}$.
:::

::: errore Randomness attributed to the Hadamard gate
The $H$ gate is a precise and reversible rotation: applied twice it leads back to the starting point. Chance enters only with the measurement. After $H\ket{0}$ the state is completely known.
:::

::: errore Value existing before the measurement
With the measurements $z$, $x$, $z$ in a row the third can contradict the first, although between the two the qubit has remained isolated. The measurement along $x$ has created a new situation. The answers along perpendicular axes are not hidden values that are read one after the other.
:::

## Exercises {#esercizi}

::: esercizio Probabilities along two axes [base]
A state has $\theta=120°$ and $\varphi=0°$. Compute the probability of “plus” along $z$, along $x$ and along $y$.
>>> soluzione
**The coordinates.** $z=\cos 120°=-\tfrac12$, $x=\sin 120°=\tfrac{\sqrt3}{2}\approx 0.866$, $y=0$.
---
**Along $z$.** $\tfrac{1-1/2}{2}=\tfrac14$.
---
**Along $x$.** $\tfrac{1+0.866}{2}\approx 0.933$.
---
**Along $y$.** $\tfrac12$: the state is perpendicular to that axis.
:::

::: esercizio Action of the gates on the cardinal states [base]
Use the table of gates to find $X\ket{i}$, $H\ket{i}$ and $S\ket{-}$, up to a global phase.
>>> soluzione
**$X\ket{i}$.** The point $(0,1,0)$ becomes $(0,-1,0)$: it is $\ket{-i}$.
---
**$H\ket{i}$.** $(0,1,0)$ becomes $(0,-1,0)$: again $\ket{-i}$.
---
**$S\ket{-}$.** $(-1,0,0)$ becomes $(0,-1,0)$: still $\ket{-i}$.
---
**The remark.** Different rotations can take different points to the same place. A gate is recognised by its effect on several states.
:::

::: esercizio Measurement along the $y$ axis [medio]
An instrument distinguishes only $\ket{0}$ from $\ket{1}$. Check that by applying first $S^\dagger$, the rotation by $-90°$ around $z$, and then $H$ we obtain a measurement along $y$.
>>> soluzione
**The state $\ket{i}$.** The point $(0,1,0)$, rotated by $-90°$ around $z$, goes to $(1,0,0)$, that is, $\ket{+}$. With $H$ it goes to $(0,0,1)$, that is, $\ket{0}$.
---
**The state $\ket{-i}$.** $(0,-1,0)$ goes to $(-1,0,0)$, then to $(0,0,-1)$, that is, $\ket{1}$.
---
**Any state.** $S^\dagger$ sends $(x,y,z)$ to $(y,-x,z)$; $H$ sends it to $(z,x,y)$. The new height is the old $y$.
---
**The conclusion.** The probability of reading $0$ is $\tfrac{1+y}{2}$, that of the result “plus” along $y$.
:::

::: esercizio Conjugation by the Hadamard gate [medio]
Prove with the coordinates that $H$, $Z$, $H$ amounts to $X$, and that $H$, $X$, $H$ amounts to $Z$. What do we obtain for $H$, $Y$, $H$?
>>> soluzione
**The first circuit.** $(x,y,z)\to(z,-y,x)\to(-z,y,x)\to(x,-y,-z)$. It is the effect of $X$.
---
**The second.** $(x,y,z)\to(z,-y,x)\to(z,y,-x)\to(-x,-y,z)$. It is the effect of $Z$.
---
**The third.** $(x,y,z)\to(z,-y,x)\to(-z,-y,-x)\to(-x,y,-z)$. It is the effect of $Y$: the rotation is the same, and in the matrices only a global sign appears, $HYH=-Y$.
---
**The rule.** Between two $H$ gates the axes $x$ and $z$ exchange roles.
:::

::: esercizio Dragging a state by repeated measurements [avanzato]
We start from $\ket{0}$ and want to arrive at $\ket{1}$ using measurements only. We make $n$ measurements along axes inclined by $\tfrac{180°}{n}$, $2\cdot\tfrac{180°}{n}$ and so on, up to $180°$. The attempt succeeds if all of them give “plus”. Compute the probability for $n=1,2,3$ and for $n=90$.
>>> soluzione
**One measurement.** If the previous one gave “plus”, the state forms an angle of $\tfrac{180°}{n}$ with the new axis. The probability is $\tfrac12\left(1+\cos\tfrac{180°}{n}\right)=\cos^2\tfrac{90°}{n}$.
---
**All together.** $P_n=\left(\cos\tfrac{90°}{n}\right)^{2n}$.
---
**The values.** $P_1=\cos^2 90°=0$. $P_2=\left(\tfrac12\right)^2=\tfrac14$. $P_3=\left(\tfrac34\right)^3=\tfrac{27}{64}\approx 0.42$. $P_{90}=(\cos 1°)^{180}\approx 0.973$.
---
**The meaning.** A single measurement along the final axis always fails. Many measurements close together drag the state almost with certainty. For the same reason measuring continuously along a fixed axis holds back a state that would tend to move away from it.
:::

## Did you get it? {#domande}

::: domanda Immediate repetition of a measurement
A measurement along $x$ gave “plus”. It is repeated at once. What do we obtain?
( ) “Plus” or “minus” with the same probability. | This would hold for a perpendicular axis. Along $x$ the state is now $\ket{+}$, with projection $1$.
(x) Certainly “plus”. | The first measurement left the state in $\ket{+}$, which lies on the axis itself.
( ) It depends on the state there was before the first measurement. | That state has been replaced: the second measurement sees only $\ket{+}$.
:::

::: domanda Diagonal gate before the measurement
A circuit ends with a $T$ gate, followed by the measurement along $z$. What changes if the $T$ is removed?
(x) Nothing. | $T$ rotates around $z$ and preserves the height of the point, which decides the probabilities.
( ) The probabilities change by a factor $\tfrac{1}{\sqrt2}$. | That factor concerns the coordinates $x$ and $y$, which play no part in a measurement along $z$.
( ) The result becomes certain. | The probabilities stay as they were, whatever they are.
:::

::: domanda Superposition and statistical mixture
What distinguishes a qubit in the state $\ket{+}$ from one that is $\ket{0}$ or $\ket{1}$ at random?
( ) Nothing: both give half and half. | They do so along $z$. Along $x$ the first always gives “plus”.
( ) The first changes value continuously until the measurement. | The state $\ket{+}$ is still and well defined.
(x) For the first there is a measurement with a certain answer. | Along $x$ the projection is $1$. For the mixture every axis gives half and half.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A measurement chooses an axis; the two ends are the possible results and the state finishes on one of the two.
- The probability of “plus” is $\tfrac12(1+\vers{n}\cdot\vers{m})$: half of one plus the projection.
- Gates on one qubit are rotations of the sphere, and the order in which they are applied counts.
- To measure along $x$ we apply $H$ before the usual measurement; to measure along $y$ we apply $S^\dagger$ and $H$.
- A superposition is a definite state, with at least one question that it answers with certainty.
:::

**Before this lesson**: [The Bloch sphere](unit:qubit-2).

**After this lesson**: [Phase interferometry](unit:qubit-4), with atomic clocks, polarisation and the reconstruction of a state; [The measurement gate](unit:misura-e-regola-di-born-1), to measure just one qubit of a register.

**Further reading**: N. D. Mermin, *Quantum Computer Science: An Introduction*, chapter 1; M. Nielsen and I. Chuang, *Quantum Computation and Quantum Information*, sections 1.3 and 4.2.
