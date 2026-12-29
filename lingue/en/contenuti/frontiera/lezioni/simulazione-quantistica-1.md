---
unit: simulazione-quantistica-1
titolo: Hamiltonian and energy levels
sottotitolo: A row of small magnets, two pushes in disagreement and a table that doubles with every magnet
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Chain of thirty spins
Thirty tiny magnets stand in a row. Each prefers to point like its neighbours, and meanwhile a field pushes them all sideways. You want to know their lowest energy, and how much energy the first jolt needs. The rules fit on one line. Why does a laptop stop at thirty, and why does no computer in the world reach sixty by writing everything down?
:::

Because the state of thirty quantum magnets is a list of $2^{30}$ amplitudes, more than a billion numbers. At thirty-one the list doubles. In $1981$ Richard Feynman proposed a remedy: using as a computer another quantum system, which is made of those very amplitudes.

Before simulating one must write the rules. In physics they all fit in a single object, the **Hamiltonian**: the quantity that, when measured, gives the energy.

## The idea in words {#idea}

::: idea A choir and a background noise
In a choir each singer listens to the neighbours and tries to take their note. If the hall is silent everyone ends up on the same one, and a single person out of place is noticed at once. If a loud hum comes from the street, everyone follows the hum and stops listening to those nearby. In between there is a volume at which the two wishes balance, and the whole choir sways together.
:::

The singers are the magnets, listening to the neighbours is the bond, the hum is the field. The lowest energy is the best agreement the choir can reach.

The analogy has two limits.

- A singer follows the neighbour or the hum, a little of each. For a qubit "pointing like the neighbour" and "pointing sideways" are [quantities in disagreement](unit:osservabili-e-autovalori-3): no state has both of them certain.
- The choir can be described singer by singer. The magnets in the lowest state are [entangled](unit:sistemi-composti-ed-entanglement-1), and the list of the individual notes is not enough.

## The guided experiment {#esperimento}

The laboratory draws the energy levels of a chain as the field grows. The blue line at the bottom is the lowest level, taken as zero; the orange one is the next level; the grey ones are the others.

::: previsione Gap and length of the chain
The field is half the bond, $h=0.5$ and $J=1$. With four magnets the gap between the two lowest levels is $0.095$. What is it with eight?
( ) About twice as much, $0.19$.
( ) About half, $0.05$.
(x) About one sixteenth, $0.006$.
( ) It is identical: the extra magnets are like the others.
>>> esito
The gap is halved for every magnet added, and four halvings make one sixteenth. To go from "all up" to "all down" the field must flip them one after another, and every extra magnet is an extra obstacle. With $h=1.5$ the opposite happens: the gap stays close to $1$ however long the chain grows.
:::

::: laboratorio catene
{"vista":"livelli","qubit":4,"campo":0.5,"scelte":[{"nome":"four spins","qubit":4,"campo":0.5},{"nome":"eight spins","qubit":8,"campo":0.5},{"nome":"twelve spins","qubit":12,"campo":1}]}
---
Take the spins to eight and check the prediction. Then slide the field from $0$ to $2$: where does the orange line leave the blue one? Look at the mean of $X$: does it grow suddenly or gently? Repeat with twelve spins.
:::

Around $h=J$ the chain changes character. With two spins the passage is blurred, with twelve it is already a corner: it is the shadow of a **phase transition**, which becomes sharp when the spins are very many.

## The formalism {#formalismo}

Each magnet is a qubit: $\ket0$ points up, $\ket1$ down. A **Pauli string** is one letter per qubit, with the largest qubit on the left: $ZZII$ is the product of $Z$ on qubits $3$ and $2$, and leaves the other two alone. Measuring it gives $+1$ if the two agree, $-1$ if they are opposite.

::: definizione Hamiltonian
The **Hamiltonian** $H$ of a system is the quantity that corresponds to its energy. It is written as a sum of Pauli strings $P_k$ with real weights $a_k$: $H=\sum_ka_kP_k$. Its eigenvalues are the **energy levels**, the lowest is called the energy of the **ground state**, and the distance from the next one is the **gap**.
:::

::: lettura Ising chain in a transverse field
{"w":436,"h":196,"items":[{"t":"line","p":[80,92,140,92],"c":"force","w":4,"parte":"l"},{"t":"poly","pts":[[78.0,92.0],[77.7,95.4],[76.9,98.8],[75.6,102.0],[73.8,104.9],[71.6,107.6],[68.9,109.8],[66.0,111.6],[62.8,112.9],[59.4,113.7],[56.0,114.0],[52.6,113.7],[49.2,112.9],[46.0,111.6],[43.1,109.8],[40.4,107.6],[38.2,104.9],[36.4,102.0],[35.1,98.8],[34.3,95.4],[34.0,92.0],[34.3,88.6],[35.1,85.2],[36.4,82.0],[38.2,79.1],[40.4,76.4],[43.1,74.2],[46.0,72.4],[49.2,71.1],[52.6,70.3],[56.0,70.0],[59.4,70.3],[62.8,71.1],[66.0,72.4],[68.9,74.2],[71.6,76.4],[73.8,79.1],[75.6,82.0],[76.9,85.2],[77.7,88.6],[78.0,92.0]],"c":"muted","w":1.6},{"t":"arrow","p":[56,109,56,75],"c":"ax","w":3},{"t":"arrow","p":[36,150,76,150],"c":"accent","w":2.6,"parte":"c"},{"t":"text","p":[56,40],"s":"3","size":15,"c":"muted"},{"t":"line","p":[188,92,248,92],"c":"force","w":4,"parte":"l"},{"t":"poly","pts":[[186.0,92.0],[185.7,95.4],[184.9,98.8],[183.6,102.0],[181.8,104.9],[179.6,107.6],[176.9,109.8],[174.0,111.6],[170.8,112.9],[167.4,113.7],[164.0,114.0],[160.6,113.7],[157.2,112.9],[154.0,111.6],[151.1,109.8],[148.4,107.6],[146.2,104.9],[144.4,102.0],[143.1,98.8],[142.3,95.4],[142.0,92.0],[142.3,88.6],[143.1,85.2],[144.4,82.0],[146.2,79.1],[148.4,76.4],[151.1,74.2],[154.0,72.4],[157.2,71.1],[160.6,70.3],[164.0,70.0],[167.4,70.3],[170.8,71.1],[174.0,72.4],[176.9,74.2],[179.6,76.4],[181.8,79.1],[183.6,82.0],[184.9,85.2],[185.7,88.6],[186.0,92.0]],"c":"muted","w":1.6},{"t":"arrow","p":[164,109,164,75],"c":"ax","w":3},{"t":"arrow","p":[144,150,184,150],"c":"accent","w":2.6,"parte":"c"},{"t":"text","p":[164,40],"s":"2","size":15,"c":"muted"},{"t":"line","p":[296,92,356,92],"c":"force","w":4,"parte":"l"},{"t":"poly","pts":[[294.0,92.0],[293.7,95.4],[292.9,98.8],[291.6,102.0],[289.8,104.9],[287.6,107.6],[284.9,109.8],[282.0,111.6],[278.8,112.9],[275.4,113.7],[272.0,114.0],[268.6,113.7],[265.2,112.9],[262.0,111.6],[259.1,109.8],[256.4,107.6],[254.2,104.9],[252.4,102.0],[251.1,98.8],[250.3,95.4],[250.0,92.0],[250.3,88.6],[251.1,85.2],[252.4,82.0],[254.2,79.1],[256.4,76.4],[259.1,74.2],[262.0,72.4],[265.2,71.1],[268.6,70.3],[272.0,70.0],[275.4,70.3],[278.8,71.1],[282.0,72.4],[284.9,74.2],[287.6,76.4],[289.8,79.1],[291.6,82.0],[292.9,85.2],[293.7,88.6],[294.0,92.0]],"c":"muted","w":1.6},{"t":"arrow","p":[272,75,272,109],"c":"ax","w":3},{"t":"arrow","p":[252,150,292,150],"c":"accent","w":2.6,"parte":"c"},{"t":"text","p":[272,40],"s":"1","size":15,"c":"muted"},{"t":"poly","pts":[[402.0,92.0],[401.7,95.4],[400.9,98.8],[399.6,102.0],[397.8,104.9],[395.6,107.6],[392.9,109.8],[390.0,111.6],[386.8,112.9],[383.4,113.7],[380.0,114.0],[376.6,113.7],[373.2,112.9],[370.0,111.6],[367.1,109.8],[364.4,107.6],[362.2,104.9],[360.4,102.0],[359.1,98.8],[358.3,95.4],[358.0,92.0],[358.3,88.6],[359.1,85.2],[360.4,82.0],[362.2,79.1],[364.4,76.4],[367.1,74.2],[370.0,72.4],[373.2,71.1],[376.6,70.3],[380.0,70.0],[383.4,70.3],[386.8,71.1],[390.0,72.4],[392.9,74.2],[395.6,76.4],[397.8,79.1],[399.6,82.0],[400.9,85.2],[401.7,88.6],[402.0,92.0]],"c":"muted","w":1.6},{"t":"arrow","p":[380,109,380,75],"c":"ax","w":3},{"t":"arrow","p":[360,150,400,150],"c":"accent","w":2.6,"parte":"c"},{"t":"text","p":[380,40],"s":"0","size":15,"c":"muted"},{"t":"text","p":[218,74],"s":"Z Z","size":17,"c":"force","i":true,"parte":"l"},{"t":"text","p":[218,182],"s":"the field pushes sideways: X","size":15,"c":"accent","parte":"c"}]}
---
$$H=\parte{l}{-J\sum_{q}Z_{q+1}Z_q}\;\parte{c}{-\,h\sum_qX_q}$$

[l] $-JZ_{q+1}Z_q$ : one bond for every pair of neighbours: worth $-J$ if they agree, $+J$ if they are opposite
[c] $-hX_q$ : the field on every spin: worth $-h$ in $\ket+$, $+h$ in $\ket-$
:::

With $n$ spins the formula has $n-1$ bonds and $n$ fields, $2n-1$ strings in all. The matrix that collects them has $2^n$ rows instead. Here lies the difficulty: short rules, a very long calculation.

::: legge Levels of a pair of spins
For $n=2$ the four levels are $\pm J$ and $\pm\sqrt{J^2+4h^2}$. The ground state is

$$\cos\varphi\,\frac{\ket{00}+\ket{11}}{\sqrt2}+\sin\varphi\,\frac{\ket{01}+\ket{10}}{\sqrt2},\qquad\tan2\varphi=\frac{2h}J.$$
:::

Without a field $\varphi=0$, and the pair is in a Bell state. With an enormous field $\varphi$ tends to $45°$, and the formula becomes $\ket{++}$: two separate qubits, each turned sideways.

**Measuring the energy.** No instrument reads $H$ in one go. The strings are measured, and the means are added with their weights: $\langle H\rangle=\sum_ka_k\langle P_k\rangle$. The strings of only $Z$s are read all together, those of only $X$s too, after an $H$ on every qubit. So two different preparations are enough for the chain, however long it is.

::: approfondimento Pfeuty's exact solution
For this chain there is a shortcut, found by Pierre Pfeuty in $1970$. The $2^n$ levels are all the sums $\pm e_1\pm e_2\dots\pm e_n$ of only $n$ numbers, obtained from a matrix with $n$ rows. The laboratory uses this formula, and would reach a thousand spins without effort. But it is enough to tilt the field a little, or to arrange the spins on a square, and the shortcut disappears: it is in those cases that a quantum machine becomes interesting. The solved chain remains precious as a test bench, because the answer is known.
:::

## The proofs {#dimostrazione}

**The levels of two spins.** The four combinations $\ket{00}\pm\ket{11}$ and $\ket{01}\pm\ket{10}$ are eigenstates of $ZZ$, the first two with value $+1$, the others with $-1$. The field $X_1+X_0$ sends $\ket{00}-\ket{11}$ to $\ket{10}+\ket{01}-\ket{01}-\ket{10}=0$, and likewise $\ket{01}-\ket{10}$. These two states therefore have energy $-J$ and $+J$.

The two combinations with the plus remain, which we call $\ket s$ and $\ket t$ after dividing them by $\sqrt2$. The field swaps them: $(X_1+X_0)\ket s=2\ket t$ and vice versa. On them $H$ is the matrix

$$\begin{pmatrix}-J&-2h\\-2h&J\end{pmatrix}.$$

The trace is zero and the determinant is $-(J^2+4h^2)$: the eigenvalues are opposite, with product $-(J^2+4h^2)$, that is $\pm\sqrt{J^2+4h^2}$. $\square$

**The ground state.** The matrix is $-(J\,Z+2h\,X)$ in the basis $\ket s,\ket t$: a quantity of a single qubit, with its axis in the direction $(2h,0,J)$. Its lowest state points along that axis, which makes with the vertical an angle $2\varphi$ of tangent $\tfrac{2h}J$. $\square$

**The mean is a sum.** For every state $\bra{\psi}H\ket{\psi}=\sum_ka_k\bra{\psi}P_k\ket{\psi}$, because the inner product is linear. It holds even when the strings disagree with one another: means add up, single readings do not. $\square$

## Worked examples {#esempi}

::: esempio Levels of three spins without a field
$n=3$, $J=1$, $h=0$. Which energies are possible, and with how many configurations?

**The bonds.** There are two, and each is worth $-1$ if the neighbours agree, $+1$ otherwise.

**The count.** All in agreement: $\ket{000}$ and $\ket{111}$, energy $-2$. A single disagreement: $\ket{001}$, $\ket{011}$, $\ket{100}$, $\ket{110}$, energy $0$. Two disagreements: $\ket{010}$ and $\ket{101}$, energy $2$.

**The bottom is double.** The two lowest states have the same energy: the gap is zero, and the field barely opens it.
:::

::: esempio Ground state of a pair
$J=1$ and $h=0.7$. Find the levels, the ground state and the means of $ZZ$ and $X_0$.

**The levels.** $\sqrt{1+4\cdot0.49}=\sqrt{2.96}\approx1.720$: so $-1.720$, $-1$, $1$, $1.720$.

**The state.** $\tan2\varphi=1.4$ gives $2\varphi\approx54.5°$. The amplitudes of $\ket{00}$ and $\ket{11}$ are $\tfrac{\cos27.2°}{\sqrt2}\approx0.629$, those of $\ket{01}$ and $\ket{10}$ are $\tfrac{\sin27.2°}{\sqrt2}\approx0.324$.

**The means.** $\langle ZZ\rangle=\cos2\varphi\approx0.581$ and $\langle X_0\rangle=\sin2\varphi\approx0.814$. Check: $-0.581-0.7\cdot2\cdot0.814\approx-1.72$.
:::

::: esempio Memory for a quantum state
A complex amplitude takes $16$ bytes. How much memory does the state of $30$, $40$, $50$ spins require?

**Thirty.** $16\cdot2^{30}\approx1.7\cdot10^{10}$ bytes: $17$ gigabytes, a good laptop.

**Forty.** A thousand times as much: $17.6$ terabytes, a cabinet of machines.

**Fifty.** Another factor of a thousand: $18$ petabytes, more than the memory of any computer built so far.
:::

```python Levels of a chain: matrix and Pfeuty's formula
import numpy as np

I, X, Z = np.eye(2), np.array([[0, 1], [1, 0]]), np.diag([1, -1])

def string(letters):
    M = np.eye(1)
    for p in letters:
        M = np.kron(M, {"I": I, "X": X, "Z": Z}[p])
    return M

def ising(n, J, h):
    H = np.zeros((2**n, 2**n))
    for q in range(n - 1):
        H -= J * string("I" * q + "ZZ" + "I" * (n - 2 - q))
    for q in range(n):
        H -= h * string("I" * q + "X" + "I" * (n - 1 - q))
    return H

pair = np.linalg.eigvalsh(ising(2, 1, 0.7))
print("two spins:", " ".join(f"{e:.3f}" for e in pair))

print(" n   h  rows   lowest  gap     shortcut")
for n in (4, 8):
    for h in (0.5, 1.0, 1.5):
        e = np.linalg.eigvalsh(ising(n, 1, h))
        # Pfeuty's small matrix: h on the diagonal, J above
        s = np.linalg.svd(h * np.eye(n) + np.diag(np.ones(n - 1), 1), compute_uv=False)
        print(f"{n:2} {h:.1f} {len(e):5}  {e[0]:.4f} {e[1] - e[0]:.4f}  {-s.sum():.4f}")
>>> uscita
two spins: -1.720 -1.000 1.000 1.720
 n   h  rows   lowest  gap     shortcut
 4 0.5    16  -3.4270 0.0948  -3.4270
 4 1.0    16  -4.7588 0.6946  -4.7588
 4 1.5    16  -6.5039 1.5664  -6.5039
 8 0.5   256  -7.6406 0.0059  -7.6406
 8 1.0   256  -9.8380 0.3691  -9.8380
 8 1.5   256  -13.1914 1.2315  -13.1914
```

The shortcut uses four or eight numbers instead of sixteen or two hundred and fifty-six, and the bottom coincides to the last digit.

## Common mistakes {#errori}

::: errore Sum of readings of incompatible quantities
Reading $ZZ$ and then $X$ on the same copy gives two numbers that, added, say little about the energy, because the second measurement finds a state already changed. The means are added, taken on different copies.
:::

::: errore Confusion between Hamiltonian and solution
The Hamiltonian of a hundred spins has $199$ strings and fits on a page. Its matrix has $2^{100}$ rows, and nobody will ever write it.
:::

::: errore Sign of the contribution of the field
With the field the lowest level **goes down**: at $h=0$ it is $-J(n-1)$, and any other value of $h$ takes it lower. The system has one more way of being satisfied.
:::

## Exercises {#esercizi}

::: esercizio Counting Pauli strings [base]
How many Pauli strings does the Ising chain with $n=20$ and the field have? How many are there if the spins form a ring?
>>> soluzione
**The chain.** $19$ bonds and $20$ fields: $39$.
---
**The ring.** The first and the last become neighbours: one more bond, $40$.
:::

::: esercizio Action of a string on a configuration [base]
What are the values of $ZZII$, $IZZI$ and $ZIIZ$ on the configuration $\ket{0110}$?
>>> soluzione
**The rule.** Only the qubits with a $Z$ matter: $+1$ if the ones are even in number, $-1$ if they are odd.
---
**The values.** $ZZII$ looks at $01$: $-1$. $IZZI$ looks at $11$: $+1$. $ZIIZ$ looks at the two ends, $0$ and $0$: $+1$.
:::

::: esercizio Gap of a pair of spins [medio]
For two spins with $J=1$ write the gap as a function of $h$. What is it for $h=0.1$ and for $h=10$? Which simple formula does it resemble in the two cases?
>>> soluzione
**The formula.** The bottom is $-\sqrt{1+4h^2}$, the next level is $-1$: the gap is $\sqrt{1+4h^2}-1$.
---
**Weak field.** $\sqrt{1.04}-1\approx0.0198$. For small $h$ $\sqrt{1+4h^2}\approx1+2h^2$, and the gap is about $2h^2=0.02$.
---
**Strong field.** $\sqrt{401}-1\approx19.02$, close to $2h-1=19$: flipping a spin against the field costs $2h$, and the bond gives back about $1$.
:::

::: esercizio Mean energy of a given state [medio]
Four spins, $J=1$, $h=0.5$. Compute the mean energy of $\ket{0000}$ and that of $\ket{++++}$. Which of the two is closer to the bottom, $-3.427$?
>>> soluzione
**All up.** The three bonds are worth $-1$ each, and the mean of $X$ on $\ket0$ is zero: $-3$.
---
**All sideways.** The mean of $ZZ$ on $\ket{++}$ is zero, and the four fields are worth $-0.5$ each: $-2$.
---
**The comparison.** The first is $0.427$ from the bottom, the second $1.427$. With a field of $2$ it would be the other way round: $-3$ against $-8$, and the bottom is $-8.377$.
:::

::: esercizio Ground energy as a function of the field [avanzato]
Prove that the lowest energy $E_0(h)$ of the chain never increases for $h\ge0$, using only this fact: $E_0$ is the minimum of $\langle H\rangle$ over all states.
>>> soluzione
**Symmetry.** Applying $Z$ to all the qubits changes the sign of every $X$ and leaves the bonds as they are: $E_0(-h)=E_0(h)$.
---
**A minimum of lines.** For a fixed state $\langle H\rangle=a-h\,b$ is a straight line in $h$. The minimum of a family of lines is a concave function: on the segment between two values of $h$ it lies above the chord.
---
**The conclusion.** A concave and even function has its maximum at $0$. If $0\le h<k$, the point $h$ lies between $-k$ and $k$, where the chord is worth $E_0(k)$: so $E_0(h)\ge E_0(k)$. $\square$
:::

## Did you get it? {#domande}

::: domanda Origin of the difficulty
What makes it hard to find the lowest energy of sixty spins?
( ) The precision with which $J$ and $h$ are known. | Even with exact numbers the calculation stays enormous.
( ) The number of strings of the Hamiltonian. | They are few: they grow like the number of spins.
(x) The number of amplitudes of a state. | It doubles with every spin, and the matrix has as many rows.
:::

::: domanda Incompatible terms of the Hamiltonian
Why is the ground state with $h=J$ entangled, while with an enormous $h$ it is almost separable?
(x) With an enormous $h$ every spin follows the field on its own; with $h=J$ it must also take its neighbours into account. | The field acts on one spin at a time, the bonds on pairs.
( ) Because a strong field measures the spins. | The field is a part of the energy, and nobody reads anything.
( ) Because with an enormous $h$ the gap is zero. | It is large: about $2h$.
:::

::: domanda Number of preparations
You want the mean energy of a chain of twenty spins. How many different preparations are needed to read all the strings?
( ) One: $H$ is measured directly. | Bonds and field disagree, and a single reading does not contain both.
(x) Two: one for the $Z$s, one for the $X$s. | Each must then be repeated as often as the precision requires.
( ) Thirty-nine, one per string. | The strings of only $Z$s are read together.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The Hamiltonian is the energy quantity: a sum of Pauli strings with their weights.
- Its eigenvalues are the levels; the lowest is the ground state, and the gap says how isolated it is.
- The strings grow like $n$, the amplitudes like $2^n$: beyond fifty spins writing them all is impossible.
- The mean energy is read in pieces: means of strings, added with their weights.
:::

**Before this lesson**: [Time evolution and Rabi oscillations](unit:osservabili-e-autovalori-4); [States of two qubits](unit:sistemi-composti-ed-entanglement-1); [Energy spectra and quantum counting](unit:stima-di-fase-4).

**After this lesson**: [The Trotter formula](unit:simulazione-quantistica-2); [Variational principle and VQE](unit:metodi-variazionali-vqe-e-qaoa-1).

**Further reading**: R. P. Feynman, “Simulating physics with computers”, *International Journal of Theoretical Physics*, 1982; P. Pfeuty, “The one-dimensional Ising model with a transverse field”, *Annals of Physics*, 1970; S. Sachdev, *Quantum Phase Transitions*, chapter 1.
