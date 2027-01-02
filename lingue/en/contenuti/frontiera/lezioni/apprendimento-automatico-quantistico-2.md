---
unit: apprendimento-automatico-quantistico-2
titolo: Quantum kernels
sottotitolo: Measuring how similar two states are, classifying with those similarities alone and comparing with an ordinary kernel
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Classification by similarities
A [support vector machine](unit:metodi-kernel-1) learns to divide two classes without ever looking at the coordinates of the data: it is enough to know how similar each pair is. One can then choose any similarity, provided it respects a condition. A quantum computer offers a natural one, the probability that the state of a datum is mistaken for that of another. Is it worthwhile?
:::

The attraction is evident: the state of thirty qubits lives in a space with a billion dimensions, and the similarity is measured with a short circuit. The answer is more cautious. A large space is easy to obtain without qubits too, and what counts is whether the similarity reflects the problem.

## The idea in words {#idea}

::: idea Out with one map, back with the other
Two people have each described a walk that starts from the same square. To know whether the two walks are the same, one follows the first description, and then the second **in reverse**. If one is back in the square, they were the same. If one ends up far away, they were different. Nobody had to draw the two routes on paper.
:::

The square is the state $\ket{0\dots0}$, the descriptions are the circuits that encode the two data, and "being back in the square" means reading all zeros.

The analogy has two limits.

- A walker knows where they are. A measurement answers only "in the square" or "elsewhere", and the similarity is the **frequency** of the returns.
- Two different walks end at separate points. Two different states overlap in part, and some returns happen anyway.

## The guided experiment {#esperimento}

The laboratory takes forty data, computes the table of similarities and derives the boundary between the classes from it. Three similarities can be compared: one angle per qubit, a circuit with crossed phases, and the Gaussian bell, which uses no qubits at all.

::: previsione Comparison with the Gaussian bell
Two concentric rings, one per class. The kernel with one angle per qubit, at scale $1$, gets $1.6\%$ of the new points wrong. How much does the ordinary bell err, with the same scale?
( ) About $50\%$: without qubits the rings are confused.
( ) About $20\%$.
(x) $1.6\%$, the same.
( ) $0\%$: the bell is perfect on rings.
>>> esito
The same. A product of squared cosines, near its centre, is almost a bell: for small distances $\cos^2\tfrac u2\approx e^{-u^2/4}$. On these data the quantum machine computes a similarity that a laptop obtains in a microsecond.
:::

::: laboratorio codifiche
{"vista":"nucleo","dati":"anelli","nucleo":"angoli","scala":1,"scelte":[{"nome":"two rings","dati":"anelli"},{"nome":"two moons","dati":"lune"},{"nome":"chessboard","dati":"scacchi"}]}
---
Take the scale to $4$ and look at the table: what happens to the two blue squares, and to the errors on new points? Then choose the crossed phases and look for the best scale. Which of the three encodings best tolerates a wrong scale?
:::

With scale $4$ the data wrap several times around the sphere, distant points turn out similar by chance, and the boundary guesses right half of the time. The crossed circuit works well only with a scale close to $0.5$.

## The formalism {#formalismo}

::: definizione Quantum kernel
Given an [encoding map](unit:apprendimento-automatico-quantistico-1) $\ket{\phi(\vect x)}=S(\vect x)\ket{0\dots0}$, the **quantum kernel** is

$$k(\vect x,\vect y)=|\braket{\phi(\vect x)}{\phi(\vect y)}|^2.$$

It is $1$ for the same datum, $0$ for orthogonal states.
:::

::: lettura There-and-back circuit
{"w":436,"h":178,"items":[{"t":"line","p":[56,56,404,56],"c":"muted","w":1.8},{"t":"text","p":[34,62],"s":"|0⟩","size":17,"c":"ax"},{"t":"rect","p":[362,41,32,30],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[378,62],"s":"0?","size":15,"c":"ax"},{"t":"line","p":[56,112,404,112],"c":"muted","w":1.8},{"t":"text","p":[34,118],"s":"|0⟩","size":17,"c":"ax"},{"t":"rect","p":[362,97,32,30],"c":"muted","r":6,"vuoto":true},{"t":"text","p":[378,118],"s":"0?","size":15,"c":"ax"},{"t":"rect","p":[84,30,104,108],"c":"force","r":6,"vuoto":true,"parte":"a"},{"t":"text","p":[136,91],"s":"U(x)","size":22,"c":"force","i":true,"parte":"a"},{"t":"rect","p":[222,30,104,108],"c":"accent","r":6,"vuoto":true,"parte":"r"},{"t":"text","p":[274,91],"s":"U†(y)","size":22,"c":"accent","i":true,"parte":"r"},{"t":"text","p":[136,164],"s":"writes the first datum","size":14.5,"c":"force","parte":"a"},{"t":"text","p":[290,164],"s":"erases the second","size":14.5,"c":"accent","parte":"r"}]}
---
$$k(\vect x,\vect y)=\bigl|\bra{0\dots0}\,\parte{r}{S^\dagger(\vect y)}\,\parte{a}{S(\vect x)}\,\ket{0\dots0}\bigr|^2$$

[a] $S(\vect x)$ : the circuit that writes the first datum
[r] $S^\dagger(\vect y)$ : that of the second, run in reverse: if the data are equal everything returns to zero
:::

::: legge Admissibility of the quantum kernel
For every encoding map $k(\vect x,\vect y)$ is an [admissible kernel](unit:metodi-kernel-2): its tables are symmetric and have eigenvalues greater than or equal to zero. Its hidden coordinates are the elements of the matrix $\rho(\vect x)=\ket{\phi(\vect x)}\!\bra{\phi(\vect x)}$, $4^n$ numbers for $n$ qubits.
:::

::: metodo Classification with a quantum kernel
1. Bring the data to the same size and choose an encoding with a scale.
2. For every pair of training data run the there-and-back circuit and count the frequency of the zeros.
3. An ordinary computer finds the coefficients $\alpha_i$ of the [soft-margin machine](unit:metodi-kernel-3).
4. A new datum is compared with the support vectors only; the class is the sign of $\sum_i\alpha_iy_ik(\vect x_i,\vect x)+b$.
:::

The problem at step $3$ is convex: it has a single minimum and is solved with certainty. It is the main merit of this route compared with [circuits with parameters](unit:metodi-variazionali-vqe-e-qaoa-2), which can run aground on a plateau. The defect is the number of pairs, which grows with the square of the data.

::: legge Uncertainty of a similarity
With $N$ runs the estimate of $k$ has standard deviation $\sqrt{\tfrac{k(1-k)}N}$. A table for $M$ data requires $\tfrac{M(M-1)}2$ estimates.
:::

**When a quantum machine is really needed.** If the encoding produces product states, the kernel is a product of $n$ numbers and is computed by hand. Circuits are needed that entangle the qubits in a way that is hard to simulate, like the one proposed in $2019$ by a group at IBM, which alternates $H$ on every qubit and phases $e^{i\varphi(\vect x)Z_aZ_b}$ on the pairs. The difficulty of computation is a necessary condition. Whether it suffices depends on the data: a kernel that is hard to compute and unrelated to the problem classifies badly.

::: approfondimento Proven advantage of a quantum kernel
In $2021$ Yunchao Liu, Srinivasan Arunachalam and Kristan Temme built a data set on which the quantum kernel wins with mathematical certainty. The classes depend on the [discrete logarithm](unit:algoritmo-di-shor-4): a number $x$ belongs to the first if its logarithm lies in one half of the interval. To those who cannot compute that logarithm the labels seem drawn by lot, while a quantum encoding makes them ordered. The result proves that an advantage **can** exist. The data are built on purpose, and nobody has yet found a natural problem with the same property.
:::

## The proofs {#dimostrazione}

**The circuit measures the kernel.** After there and back the state is $S^\dagger(\vect y)S(\vect x)\ket{0\dots0}$. The probability of reading all zeros is $|\bra{0\dots0}S^\dagger(\vect y)S(\vect x)\ket{0\dots0}|^2$. The row vector $\bra{0\dots0}S^\dagger(\vect y)$ is $\bra{\phi(\vect y)}$, so the probability is $|\braket{\phi(\vect y)}{\phi(\vect x)}|^2$. $\square$

**Admissibility.** With $\rho(\vect x)=\ket{\phi(\vect x)}\!\bra{\phi(\vect x)}$ we have $|\braket{\phi(\vect x)}{\phi(\vect y)}|^2=\text{tr}\,\rho(\vect x)\rho(\vect y)$, a dot product between Hermitian matrices. For every choice of real numbers $c_i$

$$\sum_{i,j}c_ic_jk(\vect x_i,\vect x_j)=\text{tr}\Bigl(\sum_ic_i\rho(\vect x_i)\Bigr)^2\ge0,$$

because the square of a Hermitian matrix has non-negative eigenvalues. $\square$

**The uncertainty.** Every run gives "all zeros" with probability $k$: the frequency over $N$ trials is a [Bernoulli mean](unit:variabili-discrete-2), with variance $\tfrac{k(1-k)}N$. $\square$

## Worked examples {#esempi}

::: esempio Table for three data
A qubit encodes $x$ as $R_y(x)\ket0$. Write the table of similarities for $0$, $\tfrac\pi3$, $\pi$ and check that its eigenvalues are positive.

**The similarities.** $\cos^2\tfrac{x-y}2$ gives $\cos^230°=0.75$, $\cos^290°=0$, $\cos^260°=0.25$.

**The table.**

$$K=\begin{pmatrix}1&0.75&0\\0.75&1&0.25\\0&0.25&1\end{pmatrix}.$$

**The check.** The leading minors are $1$, $1-0.5625=0.4375$ and $0.9375-0.5625=0.375$: all positive, so the eigenvalues are positive.
:::

::: esempio Runs for a table
Forty training data, $1000$ runs per pair. How many runs in all? And to classify a new datum, with twelve support vectors?

**The table.** $\tfrac{40\cdot39}2=780$ pairs: $780\,000$ runs.

**A new datum.** $12\,000$. With $40\,000$ training data the pairs become $800$ million: at ten thousand runs per second more than two years would be needed.
:::

::: esempio Kernel and bell at small distances
Compare $\cos^2\tfrac u2$ and $e^{-u^2/4}$ for $u=0.5$, $u=1$ and $u=2$.

**The values.** $0.9388$ and $0.9394$; $0.7702$ and $0.7788$; $0.2919$ and $0.3679$.

**The reading.** As long as neighbouring data are less than a radian apart the two kernels are almost the same thing. The difference lies far away: the bell dies out, the cosine comes back.
:::

```qiskit Two rings and three kernels
import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector

rng = np.random.default_rng(2)

def rings(m):
    r = np.r_[0.7 + 0.18 * rng.standard_normal(m), 1.9 + 0.18 * rng.standard_normal(m)]
    t = rng.uniform(0, 2 * np.pi, 2 * m)
    return np.c_[r * np.cos(t), r * np.sin(t)], np.r_[-np.ones(m), np.ones(m)]

def crossed(p):
    qc = QuantumCircuit(2)
    for _ in range(2):
        qc.h([0, 1])
        qc.p(2 * p[0], 0)
        qc.p(2 * p[1], 1)
        qc.cx(0, 1)
        qc.p(2 * (np.pi - p[0]) * (np.pi - p[1]), 1)
        qc.cx(0, 1)
    return qc

def angles(p):
    qc = QuantumCircuit(2)
    qc.ry(p[0], 0)
    qc.ry(p[1], 1)
    return qc

def quantum(circuit):
    states = lambda A, w: np.array([Statevector(circuit(w * p)).data for p in A])
    return lambda A, B, w: abs(states(A, w).conj() @ states(B, w).T) ** 2

def gauss(A, B, w):
    return np.exp(-w * ((A[:, None] - B[None]) ** 2).sum(axis=2))

X, y = rings(20)
new, truth = rings(500)
print("errors on new points, by scale   0.2     0.5     1.0     2.0     4.0")
for name, k in (("angles", quantum(angles)), ("crossed", quantum(crossed)), ("gauss", gauss)):
    row = []
    for w in (0.2, 0.5, 1.0, 2.0, 4.0):
        weights = np.linalg.solve(k(X, X, w) + 0.01 * np.eye(len(y)), y)   # penalised least squares
        row.append(np.mean(np.sign(k(new, X, w) @ weights) != truth))
    print(f"{name:32} " + " ".join(f"{100 * e:6.1f}%" for e in row))
>>> uscita
errors on new points, by scale   0.2     0.5     1.0     2.0     4.0
angles                             10.7%    0.4%    0.1%    3.2%   40.5%
crossed                            11.8%    5.5%   43.0%   46.2%   47.1%
gauss                               0.6%    1.4%    1.5%    2.5%    2.9%
```

The angles and the bell are equivalent, each at its best scale. The most complicated circuit is the most fragile: on these data its richness is out of place.

## Common mistakes {#errori}

::: errore Dimension mistaken for advantage
The Gaussian bell works in a space of **infinite** dimension and is computed with one exponential. Having $2^{30}$ dimensions is the norm for a kernel, and alone does not guarantee better results.
:::

::: errore Comparison with a weak opponent
A quantum kernel whose scale has been tuned at length easily beats a bell left at its starting value. The comparison counts when both have received the same care.
:::

::: errore Estimated table treated as exact
Statistical fluctuations can give $K$ some negative eigenvalues, and the problem stops being convex. The remedy is setting those eigenvalues to zero, or adding a small constant to the diagonal.
:::

## Exercises {#esercizi}

::: esercizio Similarity of two data with two measurements [base]
With one angle per qubit and $w=1$, compute $k(\vect x,\vect y)$ for $\vect x=(0,\tfrac\pi2)$ and $\vect y=(\tfrac\pi2,\pi)$.
>>> soluzione
**The differences.** Both are $\tfrac\pi2$: every factor is $\cos^245°=\tfrac12$.
---
**The product.** $\tfrac14$. With thirty measurements all at that distance it would be $2^{-30}$: similarities fade quickly, and that is the subject of the [fourth lesson](unit:apprendimento-automatico-quantistico-4).
:::

::: esercizio Number of pairs [base]
How many pairs does a table for $200$ data have? How long does it last at a hundred microseconds per run, with $500$ runs per pair?
>>> soluzione
**The pairs.** $\tfrac{200\cdot199}2=19\,900$.
---
**The time.** $19\,900\cdot500\cdot10^{-4}\approx995$ seconds, a little over a quarter of an hour.
:::

::: esercizio Kernel of amplitude encoding [medio]
Show that with amplitude encoding $k(\vect x,\vect y)$ is the square of the cosine of the angle between the two vectors. Compute it for $(1,2)$ and $(2,1)$. Which ordinary kernel corresponds to it?
>>> soluzione
**The formula.** $\braket{\phi(\vect x)}{\phi(\vect y)}=\tfrac{\vect x\cdot\vect y}{\Vert\vect x\Vert\,\Vert\vect y\Vert}$, and the kernel is its square.
---
**The value.** $\bigl(\tfrac45\bigr)^2=0.64$.
---
**The correspondence.** It is the polynomial kernel $(\vect x\cdot\vect y)^2$ computed on normalised vectors: a few arithmetic operations for two components, no qubit.
:::

::: esercizio Telling two similarities apart [medio]
Two pairs have $k=0.50$ and $k=0.48$. How many runs each are needed for the difference to exceed three times its uncertainty?
>>> soluzione
**The uncertainty of the difference.** Every variance is about $\tfrac{0.25}N$: the difference has standard deviation $\sqrt{\tfrac{0.5}N}$.
---
**The number.** $3\sqrt{\tfrac{0.5}N}\le0.02$ gives $N\ge\tfrac{9\cdot0.5}{0.0004}=11\,250$.
:::

::: esercizio Hidden coordinates of an angle [avanzato]
Show that the kernel of a single qubit, $\cos^2\tfrac{w(x-y)}2$, is the dot product of vectors with **three** components. Which form does every function $f(x)=\sum_i\alpha_iy_ik(x_i,x)+b$ then have? And with $n$ qubits how many components are there?
>>> soluzione
**The three numbers.** $\cos^2\tfrac{u}2=\tfrac{1+\cos u}2$ and $\cos w(x-y)=\cos wx\cos wy+\sin wx\sin wy$. So $k(x,y)=\vect v(x)\cdot\vect v(y)$ with $\vect v(x)=\tfrac1{\sqrt2}(1,\cos wx,\sin wx)$.
---
**The functions.** $f(x)=A+B\cos wx+C\sin wx$: a single wave, whatever the number of data. It is the same limit as the energy along an angle.
---
**More qubits.** The kernels multiply and so do the components: $3^n$ products of one, cosines and sines. $\square$
:::

## Did you get it? {#domande}

::: domanda Meaning of the measured frequency
$S(\vect x)$ is run, then $S^\dagger(\vect y)$, and $00\dots0$ is read in $30\%$ of cases. What is concluded?
(x) The kernel of the pair is about $0.30$. | It is the probability of returning to the initial state.
( ) The two data belong to different classes. | The class depends on the labels, which the circuit ignores.
( ) $30\%$ of the measurements of the two data coincide. | The similarity concerns the whole states.
:::

::: domanda Encoding in product states
A kernel uses fifty qubits, each with the turn of one measurement, without two-qubit gates. Which judgement is correct?
(x) An ordinary computer obtains it with fifty multiplications. | It may be a good kernel, and the quantum machine is superfluous.
( ) It offers an advantage, because $2^{50}$ amplitudes are impossible to store. | The amplitudes are products: fifty cosines are enough.
( ) It is inadmissible as a kernel. | Every encoding gives an admissible kernel.
:::

::: domanda Negative eigenvalues
A table of similarities measured with $100$ runs per pair has an eigenvalue $-0.08$. What is the most likely cause?
( ) Two data have the same position. | It would give a zero eigenvalue.
(x) The statistical fluctuations of the estimates. | The exact table has eigenvalues greater than or equal to zero.
( ) The chosen encoding is inadmissible. | The theorem holds for any encoding.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The quantum kernel is $|\braket{\phi(\vect x)}{\phi(\vect y)}|^2$, and is read as the frequency of zeros after there and back.
- It is always admissible, and the classifier that uses it solves a convex problem.
- The pairs grow with the square of the data, and every estimate has its uncertainty.
- With product states it is computed by hand; an advantage requires a kernel that is hard to simulate and suited to the data.
:::

**Before this lesson**: [Data encoding](unit:apprendimento-automatico-quantistico-1); [The kernel trick](unit:metodi-kernel-2); [Soft margin](unit:metodi-kernel-3).

**After this lesson**: [Data re-uploading and Fourier series](unit:apprendimento-automatico-quantistico-3).

**Further reading**: V. Havlíček and others, “Supervised learning with quantum-enhanced feature spaces”, *Nature*, 2019; M. Schuld, N. Killoran, “Quantum machine learning in feature Hilbert spaces”, *Physical Review Letters*, 2019; Y. Liu, S. Arunachalam, K. Temme, “A rigorous and robust quantum speed-up in supervised machine learning”, *Nature Physics*, 2021.
