---
unit: trasformata-di-fourier-quantistica-2
titolo: Matrix and product form
sottotitolo: A table of phases with a surprise: each of its columns is made of independent qubits
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Compact description of a transformed state
The state $\mathrm{QFT}\ket3$ on four qubits has sixteen terms, each with its own phase: sixteen hands, advancing by $\tfrac3{16}$ of a turn from one term to the next. Are sixteen numbers really needed to describe it? And sixteen gates to build it?
:::

Four are enough. The state is a product: each qubit sits by itself on the equator of the sphere, with a hand of its own, and none is entangled with the others. With thirty qubits the phases are a billion and the hands thirty. It is this fact, more than any other, that makes the quantum transform so cheap.

## The idea in words {#idea}

::: idea The wheels of the odometer
A mechanical odometer has one wheel for each digit. As the car moves the units wheel turns quickly, the tens wheel ten times more slowly, the hundreds wheel a hundred times. By looking only at the position of the wheels we know the whole number of kilometres.
:::

In the transform the number $x$ is written in the same way: each qubit is a wheel, and each turns at twice the speed of its neighbour. The fastest wheel only tells even from odd, the slowest contains the rough position.

The analogy has two limits.

- Wheels can be looked at. The hands of the qubits are phases, invisible to a direct measurement: $\ket0$ and $\ket1$ always come out evenly.
- In an odometer the slow wheel clicks when the fast one has finished its turn. Here they all turn continuously, each on its own.

## The guided experiment {#esperimento}

In the laboratory at the top there are the sixteen phases of $\mathrm{QFT}\ket x$, one per term. At the bottom the four hands of the qubits. Choosing a term $y$ lights up in orange the hands of the qubits that are $1$ in $y$.

::: previsione Phase of the most significant qubit
Qubit $3$ has a hand that can be in only two positions, $0$ and $\tfrac12$ turn. What does it depend on?
( ) On the highest bit of $x$.
(x) On the lowest bit of $x$: even or odd.
( ) On how many bits of $x$ are on.
( ) On the term $y$ chosen.
>>> esito
Qubit $3$ weighs $8$, and its hand shows $\tfrac{8x}{16}=\tfrac x2$ turns: a whole number if $x$ is even, half a turn if it is odd. The lowest bit of $x$ ends up on the highest qubit, and this reversal will come back in the circuit.
:::

::: laboratorio trasformata
{"vista":"lancette","qubit":4,"x":3,"y":5}
---
Increase $x$ by one at a time: which hand moves most, which least? Then choose $y=1,2,4,8$: how many hands light up? For $y=15$, does the sum of the four hands give the phase above?
:::

The phase of each term is the sum of the hands that are on. Sixteen numbers are born from four, like the sixteen weights obtained by combining four small weights on a balance.

## The formalism {#formalismo}

We call $\omega=e^{2\pi i/N}$ the hand that has made $\tfrac1N$ of a turn. Its powers $1,\omega,\omega^2,\dots,\omega^{N-1}$ are the **$N$-th roots of unity**: $N$ equally spaced points on the circle, and $\omega^N=1$. The matrix of the transform has in row $y$ and column $x$ the number $\tfrac1{\sqrt N}\,\omega^{xy}$.

For $N=2$ we have $\omega=-1$, and the matrix is $H$. For $N=4$ we have $\omega=i$:

$$\mathrm{QFT}_4=\frac12\begin{pmatrix}1&1&1&1\\1&i&-1&-i\\1&-1&1&-1\\1&-i&-1&i\end{pmatrix}.$$

**The inverse.** The columns are perpendicular and of length $1$, so the matrix is unitary, and the inverse is obtained by changing $i$ to $-i$: the hands turn the other way.

::: definizione Fractions in base two
$0.x_1x_2\dots x_m$ in base two equals $\tfrac{x_1}2+\tfrac{x_2}4+\dots+\tfrac{x_m}{2^m}$. For example $0.101_2=\tfrac12+\tfrac18=\tfrac58$.
:::

An angle measured in turns can be relieved of the whole turns. Multiplying $x$ by $2^k$ and dividing by $2^n$ moves the point, and of $\tfrac{2^kx}{2^n}$ only the part after the point matters: the last $n-k$ bits of $x$.

::: lettura A product of hands
{"w":450,"h":156,"items":[{"t":"circle","p":[392,78,38],"c":"body"},{"t":"poly","pts":[[430.0,78.0],[429.5,83.9],[428.1,89.7],[425.9,95.3],[422.7,100.3],[418.9,104.9],[414.3,108.7],[409.3,111.9],[403.7,114.1],[397.9,115.5],[392.0,116.0],[386.1,115.5],[380.3,114.1],[374.7,111.9],[369.7,108.7],[365.1,104.9],[361.3,100.3],[358.1,95.3],[355.9,89.7],[354.5,83.9],[354.0,78.0],[354.5,72.1],[355.9,66.3],[358.1,60.7],[361.3,55.7],[365.1,51.1],[369.7,47.3],[374.7,44.1],[380.3,41.9],[386.1,40.5],[392.0,40.0],[397.9,40.5],[403.7,41.9],[409.3,44.1],[414.3,47.3],[418.9,51.1],[422.7,55.7],[425.9,60.7],[428.1,66.3],[429.5,72.1],[430.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[392,78,404.2,48.5],"c":"force","w":3.4,"parte":"a"},{"t":"circle","p":[404.2,48.5,4.222222222222222],"c":"force","parte":"a"},{"t":"text","p":[392,26],"s":"qubit 0","size":14.5,"c":"muted"},{"t":"text","p":[392,142],"s":"3/16","size":17,"c":"force","parte":"a"},{"t":"circle","p":[284,78,38],"c":"body"},{"t":"poly","pts":[[322.0,78.0],[321.5,83.9],[320.1,89.7],[317.9,95.3],[314.7,100.3],[310.9,104.9],[306.3,108.7],[301.3,111.9],[295.7,114.1],[289.9,115.5],[284.0,116.0],[278.1,115.5],[272.3,114.1],[266.7,111.9],[261.7,108.7],[257.1,104.9],[253.3,100.3],[250.1,95.3],[247.9,89.7],[246.5,83.9],[246.0,78.0],[246.5,72.1],[247.9,66.3],[250.1,60.7],[253.3,55.7],[257.1,51.1],[261.7,47.3],[266.7,44.1],[272.3,41.9],[278.1,40.5],[284.0,40.0],[289.9,40.5],[295.7,41.9],[301.3,44.1],[306.3,47.3],[310.9,51.1],[314.7,55.7],[317.9,60.7],[320.1,66.3],[321.5,72.1],[322.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[284,78,261.4,55.4],"c":"accent","w":3.4,"parte":"b"},{"t":"circle","p":[261.4,55.4,4.222222222222222],"c":"accent","parte":"b"},{"t":"text","p":[284,26],"s":"qubit 1","size":14.5,"c":"muted"},{"t":"text","p":[284,142],"s":"3/8","size":17,"c":"accent","parte":"b"},{"t":"arrow","p":[350,78,328,78],"c":"muted","w":1.8},{"t":"text","p":[339,68],"s":"×2","size":13.5,"c":"muted"},{"t":"circle","p":[176,78,38],"c":"body"},{"t":"poly","pts":[[214.0,78.0],[213.5,83.9],[212.1,89.7],[209.9,95.3],[206.7,100.3],[202.9,104.9],[198.3,108.7],[193.3,111.9],[187.7,114.1],[181.9,115.5],[176.0,116.0],[170.1,115.5],[164.3,114.1],[158.7,111.9],[153.7,108.7],[149.1,104.9],[145.3,100.3],[142.1,95.3],[139.9,89.7],[138.5,83.9],[138.0,78.0],[138.5,72.1],[139.9,66.3],[142.1,60.7],[145.3,55.7],[149.1,51.1],[153.7,47.3],[158.7,44.1],[164.3,41.9],[170.1,40.5],[176.0,40.0],[181.9,40.5],[187.7,41.9],[193.3,44.1],[198.3,47.3],[202.9,51.1],[206.7,55.7],[209.9,60.7],[212.1,66.3],[213.5,72.1],[214.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[176,78,176.0,109.9],"c":"force2","w":3.4,"parte":"c"},{"t":"circle","p":[176.0,109.9,4.222222222222222],"c":"force2","parte":"c"},{"t":"text","p":[176,26],"s":"qubit 2","size":14.5,"c":"muted"},{"t":"text","p":[176,142],"s":"3/4","size":17,"c":"force2","parte":"c"},{"t":"arrow","p":[242,78,220,78],"c":"muted","w":1.8},{"t":"text","p":[231,68],"s":"×2","size":13.5,"c":"muted"},{"t":"circle","p":[68,78,38],"c":"body"},{"t":"poly","pts":[[106.0,78.0],[105.5,83.9],[104.1,89.7],[101.9,95.3],[98.7,100.3],[94.9,104.9],[90.3,108.7],[85.3,111.9],[79.7,114.1],[73.9,115.5],[68.0,116.0],[62.1,115.5],[56.3,114.1],[50.7,111.9],[45.7,108.7],[41.1,104.9],[37.3,100.3],[34.1,95.3],[31.9,89.7],[30.5,83.9],[30.0,78.0],[30.5,72.1],[31.9,66.3],[34.1,60.7],[37.3,55.7],[41.1,51.1],[45.7,47.3],[50.7,44.1],[56.3,41.9],[62.1,40.5],[68.0,40.0],[73.9,40.5],[79.7,41.9],[85.3,44.1],[90.3,47.3],[94.9,51.1],[98.7,55.7],[101.9,60.7],[104.1,66.3],[105.5,72.1],[106.0,78.0]],"c":"muted","w":1.3},{"t":"line","p":[68,78,36.1,78.0],"c":"force3","w":3.4,"parte":"d"},{"t":"circle","p":[36.1,78.0,4.222222222222222],"c":"force3","parte":"d"},{"t":"text","p":[68,26],"s":"qubit 3","size":14.5,"c":"muted"},{"t":"text","p":[68,142],"s":"1/2","size":17,"c":"force3","parte":"d"},{"t":"arrow","p":[134,78,112,78],"c":"muted","w":1.8},{"t":"text","p":[123,68],"s":"×2","size":13.5,"c":"muted"}]}
---
$$\mathrm{QFT}\ket3=\tfrac14\bigl(\ket0+\parte{d}{e^{2\pi i\cdot\frac12}}\ket1\bigr)\bigl(\ket0+\parte{c}{e^{2\pi i\cdot\frac34}}\ket1\bigr)\bigl(\ket0+\parte{b}{e^{2\pi i\cdot\frac38}}\ket1\bigr)\bigl(\ket0+\parte{a}{e^{2\pi i\cdot\frac3{16}}}\ket1\bigr)$$

[a] $\tfrac3{16}$ : qubit $0$: $0.0011_2$, all the bits of $x$
[b] $\tfrac38$ : qubit $1$: twice as much, $0.011_2$
[c] $\tfrac34$ : qubit $2$: twice again, $0.11_2$
[d] $\tfrac12$ : qubit $3$: $\tfrac32$ turns, that is half a turn; only the last bit is left, $0.1_2$
:::

::: legge Product form
For every $x$ the state $\mathrm{QFT}\ket x$ is a product of $n$ qubits. Qubit $k$ is in

$$\frac{\ket0+e^{2\pi i\,x\,2^k/2^n}\ket1}{\sqrt2}.$$
:::

**The comparison with the H.** $H^{\otimes n}\ket x$ too is a product, with hands that can only be at $0$ and at $\tfrac12$: qubit $k$ looks at the bit $x_k$ alone. In the Fourier transform qubit $k$ looks at the last $n-k$ bits of $x$ all together, with decreasing weights. It is what allows it to feel a shift among integers, where there are carries.

**Beware of superpositions.** The product holds for a single $\ket x$. The transform of a superposition is a sum of products, and in general it is entangled: a rhythm becomes a comb, which cannot be written as separate qubits.

::: approfondimento Powers of the transform
Applying the transform twice gives $\ket x\to\ket{-x}$, where $-x$ is $N-x$ and zero stays still: the register is read backwards. Four applications lead back to the start. A matrix with $\mathrm{QFT}^4=I$ can have only four eigenvalues, $1,-1,i,-i$. The Fourier transform is thus a kind of quarter turn, which leads from positions to frequencies, from frequencies to positions with the sign changed, and so on.
:::

## The proofs {#dimostrazione}

**The columns are perpendicular.** The inner product of columns $x$ and $z$ is $\tfrac1N\sum_y\omega^{(z-x)y}$. They are $N$ hands, each advanced by $\tfrac{z-x}N$ with respect to the previous one. If $z=x$ they are all $1$ and the average is $1$. If $z\neq x$ the advance is a fraction of a turn, and after $N$ steps $z-x$ whole turns have been made: the [geometric sum](unit:trasformata-di-fourier-quantistica-1) is zero. $\square$

**Product form.** We write $y=\sum_ky_k2^k$, with $y_k$ equal to $0$ or $1$. The phase of a term splits:

$$e^{2\pi i\,xy/2^n}=\prod_{k=0}^{n-1}e^{2\pi i\,x\,y_k2^k/2^n}.$$

Each factor concerns a single qubit: it is $1$ if $y_k=0$, and $e^{2\pi i\,x2^k/2^n}$ if $y_k=1$. Adding over all the $y$ amounts to choosing in all ways $0$ or $1$ for each qubit, that is to expanding the product in the law. $\square$

**Twice.** The amplitude of $\ket z$ in $\mathrm{QFT}^2\ket x$ is $\tfrac1N\sum_y\omega^{xy}\omega^{yz}=\tfrac1N\sum_y\omega^{(x+z)y}$, which is $1$ if $x+z$ is a multiple of $N$ and zero otherwise: $z=N-x$, or $z=0$ if $x=0$. $\square$

## Worked examples {#esempi}

::: esempio Phases of the qubits for $x=11$
$x=11=1011_2$ on four qubits. Write the four hands.

**Qubit 0.** $\tfrac{11}{16}=0.1011_2$.

**Qubit 1.** $\tfrac{22}{16}=1+\tfrac38$: what is left is $\tfrac38=0.011_2$.

**Qubits 2 and 3.** $\tfrac{44}{16}=2+\tfrac34$ gives $\tfrac34=0.11_2$; $\tfrac{88}{16}=5+\tfrac12$ gives $\tfrac12=0.1_2$.

**The reading.** From one hand to the next the leftmost bit drops. The hands of $11$ and of $3$ coincide on qubits $1$, $2$ and $3$: the two numbers differ in the bit of weight $8$, and only qubit $0$ sees it.
:::

::: esempio Computation of a single phase
For $x=3$ find the phase of the term $\ket{1010}$ of $\mathrm{QFT}\ket3$ in two ways.

**With the definition.** $y=10$: $\tfrac{3\cdot10}{16}=\tfrac{30}{16}=1+\tfrac78$. The phase is $\tfrac78$ of a turn.

**With the hands.** Qubits $3$ and $1$ are on: $\tfrac12+\tfrac38=\tfrac78$.

**The reading.** The second way uses two addends already available, and works in the same way for any term.
:::

::: esempio Memory occupied by the matrix
The matrix of the transform on $20$ qubits has $2^{20}$ rows and as many columns. How much memory is needed to write it? And for the product form of a column?

**The matrix.** $2^{40}\approx1.1\cdot10^{12}$ complex numbers of $16$ bytes: almost $18$ thousand billion bytes.

**The product.** Twenty angles.

**The reading.** Whoever simulates a QFT never builds the matrix. One uses the circuit, or the fast transform, which is born from the same decomposition.
:::

```qiskit The matrix, the product and the Qiskit gate
import numpy as np
from qiskit.circuit.library import QFTGate
from qiskit.quantum_info import Operator

def roots(n):
    N = 2**n
    return np.array([[np.exp(2j * np.pi * x * y / N) for x in range(N)] for y in range(N)]) / np.sqrt(N)

def product(n, x):
    """Column x, assembled qubit by qubit from the highest."""
    v = np.array([1])
    for k in reversed(range(n)):
        v = np.kron(v, [1, np.exp(2j * np.pi * x * 2**k / 2**n)]) / np.sqrt(2)
    return v

F = roots(4)
print("unitary:", np.allclose(F.conj().T @ F, np.eye(16)))
print("columns equal to the products:", all(np.allclose(F[:, x], product(4, x)) for x in range(16)))
print("equal to the Qiskit gate:", np.allclose(Operator(QFTGate(4)).data, F))
print("twice, 3 goes to", int(np.argmax(abs((F @ F)[:, 3]))), " four times is the identity:",
      np.allclose(np.linalg.matrix_power(F, 4), np.eye(16)))
for k in range(4):
    print(f"x = 11, qubit {k}: {11 * 2**k % 16 / 16} of a turn")
>>> uscita
unitary: True
columns equal to the products: True
equal to the Qiskit gate: True
twice, 3 goes to 13  four times is the identity: True
x = 11, qubit 0: 0.6875 of a turn
x = 11, qubit 1: 0.375 of a turn
x = 11, qubit 2: 0.75 of a turn
x = 11, qubit 3: 0.5 of a turn
```

The matrix written from the definition, the product of hands and the ready-made Qiskit gate coincide. The last but one line confirms that two transforms take $3$ to $16-3$.

## Common mistakes {#errori}

::: errore Entanglement attributed to every transform
From a single $\ket x$ independent qubits come out. Entanglement appears when there is a superposition at the input, and in that case the circuit creates or dissolves it.
:::

::: errore Confusion between transform and inverse
They differ in the direction of the hands. On the readings of a rhythm the difference disappears, because the probabilities are the same; when on the other hand we want to recover $x$ from $\mathrm{QFT}\ket x$ the wrong transform gives $N-x$.
:::

::: errore Reverse numbering of the qubits
Qubit $0$ carries all the bits of $x$, the highest one only the last. Books and programs use different orders: it is wise to try with $x=1$ and look at which qubit has its hand at half a turn.
:::

## Exercises {#esercizi}

::: esercizio Transform on four places [base]
Write $\mathrm{QFT}_4\ket2$ and recognise the two qubits that make it up.
>>> soluzione
**The column.** $\tfrac12(1,-1,1,-1)$: $\tfrac12\bigl(\ket{00}-\ket{01}+\ket{10}-\ket{11}\bigr)$.
---
**The qubits.** Qubit $0$ has hand $\tfrac24=\tfrac12$: $\ket-$. Qubit $1$ has $\tfrac44=1$, that is zero: $\ket+$. The product is $\ket+\ket-$.
:::

::: esercizio Reconstruction of the number from the phases [base]
On four qubits the hands are, from qubit $3$ to qubit $0$: $0$, $\tfrac12$, $\tfrac14$, $\tfrac58$. What is $x$?
>>> soluzione
**From qubit 0.** $\tfrac x{16}=\tfrac58$: $x=10$.
---
**The check.** $\tfrac{20}{16}\to\tfrac14$, $\tfrac{40}{16}\to\tfrac12$, $\tfrac{80}{16}\to0$. The other hands repeat parts of the first.
:::

::: esercizio Coincidence with the Hadamard transform [medio]
Find an $x\neq0$ for which $\mathrm{QFT}\ket x$ is equal to $H^{\otimes n}$ applied to a number of the basis. Which number?
>>> soluzione
**The condition.** All the hands must be at $0$ or $\tfrac12$. The most demanding is that of qubit $0$: $\tfrac x{2^n}=\tfrac12$, that is $x=2^{n-1}$.
---
**The others.** Qubit $k\ge1$ has $2^{k-1}$ whole turns: zero.
---
**The number.** Only qubit $0$ is in $\ket-$: it is $H^{\otimes n}\ket{0\cdots01}$. The transform of $\ket{10\cdots0}$ and the $H$ on $\ket{0\cdots01}$ give the same state, with alternating signs.
:::

::: esercizio Reading the transform one qubit at a time [medio]
You have many copies of $\mathrm{QFT}\ket x$ and can measure one qubit at a time, each in the basis $\ket+,\ket-$. Which bit of $x$ is found with certainty by measuring qubit $n-1$? Why is something more needed with the others?
>>> soluzione
**The highest qubit.** The hand is $0.x_0$: $\ket+$ if the last bit is $0$, $\ket-$ if it is $1$. The measurement reveals it.
---
**Qubit $n-2$.** The hand is $0.x_1x_0$: four possible positions, and the basis $\ket+,\ket-$ tells two apart.
---
**The remedy.** Knowing $x_0$ already, we turn the hand back by $\tfrac{x_0}4$: $0.x_1$ is left, and the measurement is certain again. Going on like this the whole of $x$ is read, one digit at a time.
:::

::: esercizio Eigenvalues of the transform [avanzato]
Prove that $\mathrm{QFT}^4=I$ and that the eigenvalues are among $1,-1,i,-i$. For $N=2$ which appear?
>>> soluzione
**Four times.** $\mathrm{QFT}^2$ takes $\ket x$ to $\ket{-x}$, with the numbers counted modulo $N$. Repeating, $\ket{-(-x)}=\ket x$.
---
**The eigenvalues.** If $\mathrm{QFT}\ket v=\lambda\ket v$, then $\ket v=\mathrm{QFT}^4\ket v=\lambda^4\ket v$, and $\lambda^4=1$: the four roots.
---
**With $N=2$.** The transform is $H$, and $H^2=I$: $1$ and $-1$ are left. Indeed with two places $-x$ and $x$ coincide. $\square$
:::

## Did you get it? {#domande}

::: domanda Number of independent angles
Why are $n$ angles enough to describe $\mathrm{QFT}\ket x$?
(x) Because the phase of each term is the sum of the hands of its qubits that are on. | The state is a product of $n$ qubits.
( ) Because the other phases are all zero. | Almost all are different from zero.
( ) Because after the measurement $n$ bits are left. | The product form holds before any measurement.
:::

::: domanda Dependence of the phases on the highest bit
You change the **highest** bit of $x$. Which hands of $\mathrm{QFT}\ket x$ move?
(x) Only that of qubit $0$, by half a turn. | The others make extra whole turns.
( ) Only that of the highest qubit. | That one depends on the lowest bit of $x$.
( ) All of them, by different amounts. | This happens when the lowest bit changes.
:::

::: domanda Double application of the transform
To $\mathrm{QFT}\ket5$, on four qubits, you apply the QFT again instead of the inverse. What do you read?
(x) $11$. | Two transforms take $x$ to $16-x$.
( ) $5$, because the probabilities do not change. | Here the place where the amplitude sits changes.
( ) A random number. | The result is a single configuration, with certainty.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The matrix has in row $y$ and column $x$ the number $\omega^{xy}/\sqrt N$, with $\omega=e^{2\pi i/N}$; for $N=2$ it is $H$.
- $\mathrm{QFT}\ket x$ is a product: qubit $k$ has its hand at $x2^k/2^n$ turns.
- In base two the hand of qubit $k$ is $0.x_{n-k-1}\dots x_0$.
- The inverse turns the hands the other way; two transforms give $x\to-x$.
:::

**Before this lesson**: [Periodicity and the Fourier transform](unit:trasformata-di-fourier-quantistica-1); [The Bloch sphere](unit:qubit-2).

**After this lesson**: [Circuit implementation](unit:trasformata-di-fourier-quantistica-3).

**Further reading**: M. A. Nielsen, I. L. Chuang, *Quantum Computation and Quantum Information*, section 5.1; R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, “Quantum algorithms revisited”, 1998.
