---
unit: spazi-complessi-e-prodotto-tensoriale-4
titolo: Qubit registers and the Hadamard gate
sottotitolo: Bits written as vectors, gates written as matrices, and a numbering to be fixed once and for all
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Vector representation of a register
A register of six bits contains $010011$. A computer scientist writes it with six digits. Here we shall write it with a column of sixty-four numbers, all zero except one. What can such a wasteful notation be good for?
:::

The answer comes in two stages. With that column every operation on the bits becomes a matrix, and chaining operations becomes multiplying matrices. Then we observe that the available matrices are many more than the possible operations on bits. A **qubit** is what we obtain when nature makes the others available too: all the unitary matrices, and all the columns of length one. The road is the one pointed out by N. David Mermin for bringing computer scientists to quantum mechanics, and the chapters on Quantumbra will follow it.

## The idea in words {#idea}

::: idea From the lit drawer to superposition
An ordinary register is a cabinet with $2^n$ drawers of which only one is lit: the number of the drawer is the content of the register. The reversible operations on bits move the light from one drawer to another. In the quantum case the light can be spread over several drawers, with different intensities and phases, and the operations mix it. On looking, we find a single drawer lit, with probability equal to the squared modulus of its amplitude.
:::

An audio mixer helps to see the difference. A selector chooses a single source at a time. A mixer can blend them all together, and two sources in opposition cancel out.

The analogy has two limits.

- The signal of a mixer can be listened to as much as we like. A quantum measurement returns a single drawer and erases the rest of the distribution.
- A mixer with fifty sources has fifty sliders. Fifty qubits would have more than a million billion, one for each configuration.

## The guided experiment {#esperimento}

::: previsione Action of a gate on one digit
The digits of $\ket{010011}$ are numbered from the right, starting from zero. The operation $X_4$ flips digit number $4$. Which number does the register contain after $X_4$, if before it contained $19$?
(x) $3$
( ) $17$
( ) $23$
( ) $27$
>>> esito
Counting from the right and from zero, digit $4$ is the $1$ worth $2^4=16$. Flipping it leaves $000011$, that is $19-16=3$. With this numbering the index of a digit is the exponent of its power of two: this is why it is convenient, and why we adopt it.
:::

::: laboratorio circuiti
{"qubit":3,"porte":"X 2; CNOT 2 1; CNOT 1 0","esempi":false,"strumenti":["ampiezze"]}
---
The top wire carries the leftmost digit, the one worth $4$; the bottom wire the one worth $1$. Advance one gate at a time and note the number written in the register. Then replace the first gate with $H$ and see how many drawers light up.
:::

With the $X$ gate the register goes from $0$ to $4$, then to $6$, then to $7$: a single bar that moves. With $H$ the bars lit at the end are two, $000$ and $111$, each with amplitude $0.71$. The two linked gates worked on both possibilities in the same step, because they are linear. It is the behaviour that makes this way of calculating interesting, and the lessons on measurement will also show how hard it is to take advantage of it.

## The formalism {#formalismo}

::: definizione Basis states of a register
We set $\ket0=\begin{pmatrix}1\\0\end{pmatrix}$ and $\ket1=\begin{pmatrix}0\\1\end{pmatrix}$. If $x$ is an integer between $0$ and $2^n-1$ with binary digits $x_{n-1}\dots x_1x_0$, we write $\ket{x}_n=\ket{x_{n-1}\dots x_1x_0}=\ket{x_{n-1}}\otimes\dots\otimes\ket{x_1}\otimes\ket{x_0}$. It is the column of $2^n$ elements with a $1$ in place $x$, counting from zero.
:::

::: lettura A number, six digits, six weights
{"w":430,"h":176,"items":[{"t":"text","p":[14,28],"s":"index","size":13,"c":"muted","a":"start"},{"t":"text","p":[14,80],"s":"digit","size":13,"c":"muted","a":"start"},{"t":"text","p":[14,130],"s":"worth","size":13,"c":"muted","a":"start"},{"t":"text","p":[94,28],"s":"x₅","size":17,"i":true,"c":"ax","parte":"a"},{"t":"rect","vuoto":true,"p":[70,46,48,52],"c":"muted","r":8,"parte":"a"},{"t":"text","p":[94,81],"s":"0","size":25,"c":"muted","parte":"a"},{"t":"text","p":[94,130],"s":"32","size":16,"c":"muted","parte":"a"},{"t":"text","p":[152,28],"s":"x₄","size":17,"i":true,"c":"force","parte":"b"},{"t":"rect","vuoto":true,"p":[128,46,48,52],"c":"force","r":8,"parte":"b"},{"t":"text","p":[152,81],"s":"1","size":25,"c":"force","parte":"b"},{"t":"text","p":[152,130],"s":"16","size":16,"c":"force","parte":"b"},{"t":"text","p":[210,28],"s":"x₃","size":17,"i":true,"c":"ax","parte":"c"},{"t":"rect","vuoto":true,"p":[186,46,48,52],"c":"muted","r":8,"parte":"c"},{"t":"text","p":[210,81],"s":"0","size":25,"c":"muted","parte":"c"},{"t":"text","p":[210,130],"s":"8","size":16,"c":"muted","parte":"c"},{"t":"text","p":[268,28],"s":"x₂","size":17,"i":true,"c":"ax","parte":"c"},{"t":"rect","vuoto":true,"p":[244,46,48,52],"c":"muted","r":8,"parte":"c"},{"t":"text","p":[268,81],"s":"0","size":25,"c":"muted","parte":"c"},{"t":"text","p":[268,130],"s":"4","size":16,"c":"muted","parte":"c"},{"t":"text","p":[326,28],"s":"x₁","size":17,"i":true,"c":"force2","parte":"d"},{"t":"rect","vuoto":true,"p":[302,46,48,52],"c":"force2","r":8,"parte":"d"},{"t":"text","p":[326,81],"s":"1","size":25,"c":"force2","parte":"d"},{"t":"text","p":[326,130],"s":"2","size":16,"c":"force2","parte":"d"},{"t":"text","p":[384,28],"s":"x₀","size":17,"i":true,"c":"force3","parte":"e"},{"t":"rect","vuoto":true,"p":[360,46,48,52],"c":"force3","r":8,"parte":"e"},{"t":"text","p":[384,81],"s":"1","size":25,"c":"force3","parte":"e"},{"t":"text","p":[384,130],"s":"1","size":16,"c":"force3","parte":"e"},{"t":"text","p":[96,160],"s":"top wire","size":13.5,"c":"muted"},{"t":"text","p":[380,160],"s":"bottom wire","size":13.5,"c":"muted"},{"t":"text","p":[240,160],"s":"16 + 2 + 1 = 19","size":16,"c":"accent"}]}
---
$$\ket{19}_6=\ket{\parte{a}{0}\parte{b}{1}\parte{c}{0}\parte{c}{0}\parte{d}{1}\parte{e}{1}},\qquad 19=\parte{b}{2^4}+\parte{d}{2^1}+\parte{e}{2^0}$$

[a] $x_5$ : the leftmost digit, with the highest index: the top wire in the drawing of a circuit
[b] $x_4$ : worth $16$: the digit flipped by $X_4$
[c] $x_3,x_2$ : worth $8$ and $4$, and here they are zero
[d] $x_1$ : worth $2$
[e] $x_0$ : worth $1$: the rightmost digit, the bottom wire
:::

**Gates on one digit.** $U_k$ denotes the operation $U$ on digit $k$ and the identity on the others: $U_k=I\otimes\dots\otimes U\otimes\dots\otimes I$, with exactly $k$ factors $I$ to the right of $U$.

**The controlled gate.** $C_{ij}$ flips digit $j$, the **target**, when digit $i$, the **control**, is $1$: $C_{10}\ket{x_1x_0}=\ket{x_1}\ket{x_0\oplus x_1}$, where $\oplus$ is addition without carry. In matrices

$$C_{10}=\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix},\qquad C_{01}=\begin{pmatrix}1&0&0&0\\0&0&0&1\\0&0&1&0\\0&1&0&0\end{pmatrix}.$$

| | Ordinary bits | Qubits |
|---|---|---|
| states of $n$ digits | $2^n$ columns $\ket{x}_n$ | all the $\sum_x\alpha_x\ket{x}_n$ with $\sum|\alpha_x|^2=1$ |
| reversible operations | permutations of the $2^n$ states | all the $2^n\times2^n$ unitary matrices |
| reading | returns $x$, without disturbance | gives $x$ with probability $|\alpha_x|^2$, and leaves $\ket{x}_n$ |

Two families of matrices return in almost all the algorithms.

::: legge Hadamard and Fourier transforms
For $n$ digits, $H^{\otimes n}\ket{x}_n=\dfrac1{2^{n/2}}\sum_{y=0}^{2^n-1}(-1)^{x\cdot y}\ket{y}_n$, where $x\cdot y=x_0y_0\oplus x_1y_1\oplus\dots\oplus x_{n-1}y_{n-1}$. The **Fourier matrix** of order $N$ has elements $F_{jk}=\dfrac1{\sqrt N}\,e^{2\pi ijk/N}$, with $j,k=0,\dots,N-1$. Both are unitary, and for $N=2$ they coincide.
:::

With $x=0$ the first formula gives the **uniform superposition**: $n$ gates $H$ light all $2^n$ drawers with the same amplitude.

::: approfondimento Numbering conventions
The formula of a state is the same for everyone, the numbering of the digits is not. Mermin counts from the right starting from zero, and so does Qiskit in the labels of the results. Other texts, including that of Nielsen and Chuang, count the qubits from the left starting from one. Translating is easy: Mermin's digit $k$, in a register of $n$, is number $n-k$ in the other system. One trap remains. In Qiskit's drawings wire $0$ is at the top, while here the top holds the digit with the largest index. Before copying a circuit from one source to another it is best to try it on a single basis state, for example $\ket{01}$, and see which digit changes.
:::

## The proofs {#dimostrazione}

**The Hadamard formula.** For one digit, $H\ket{x}=\tfrac1{\sqrt2}\left(\ket0+(-1)^x\ket1\right)=\tfrac1{\sqrt2}\sum_{y=0}^1(-1)^{xy}\ket{y}$: it is enough to check $x=0$ and $x=1$. For $n$ digits

$$H^{\otimes n}\ket{x}_n=\bigotimes_{k}\frac1{\sqrt2}\sum_{y_k}(-1)^{x_ky_k}\ket{y_k}=\frac1{2^{n/2}}\sum_{y}(-1)^{\sum_kx_ky_k}\ket{y}_n,$$

because distributing the tensor product every choice of the digits $y_k$ appears, that is every number $y$, exactly once. The exponent counts only for its parity, so the sum can be replaced by $x\cdot y$. $\square$

**The Fourier matrix is unitary.** The Hermitian product of columns $k$ and $l$ is $\tfrac1N\sum_{j=0}^{N-1}e^{2\pi ij(l-k)/N}$. For $l=k$ it equals $\tfrac1N\cdot N=1$. For $l\neq k$ we set $\omega=e^{2\pi i(l-k)/N}\neq1$: the sum $1+\omega+\dots+\omega^{N-1}$, multiplied by $\omega$, stays the same because $\omega^N=1$, so it is zero. $\square$

**The reversible operations on bits are unitary.** A reversible function permutes the states $\ket{x}_n$, so its matrix has a single $1$ in every row and in every column. The columns are different vectors of the usual basis, hence orthonormal. $\square$

## Worked examples {#esempi}

::: esempio Matrix of a controlled gate
Derive $C_{01}$ and check its matrix.

**Who controls.** Index $0$ is the right-hand digit: when it is $1$ the left-hand one is flipped.

**The effects.** $00\to00$, $01\to11$, $10\to10$, $11\to01$. In decimal: $0\to0$, $1\to3$, $2\to2$, $3\to1$.

**The matrix.** Column $1$ has its one in row $3$, column $3$ in row $1$, the other two stay on the diagonal: it is the one written above. For every gate the method is the same, column by column.
:::

::: esempio Swap of two digits with three gates
Show that $C_{10}C_{01}C_{10}$ swaps the two digits of $\ket{x_1x_0}$.

**The first step.** $C_{10}$: $\ket{x_1}\ket{x_0\oplus x_1}$.

**The second.** $C_{01}$ adds the right-hand digit to the left-hand one: $x_1\oplus x_0\oplus x_1=x_0$, so $\ket{x_0}\ket{x_0\oplus x_1}$.

**The third.** $C_{10}$: $x_0\oplus x_1\oplus x_0=x_1$, that is $\ket{x_0x_1}$.

**The reach.** The calculation was done on ordinary bits, and holds for every superposition: two matrices that agree on a basis agree everywhere.
:::

::: esempio Reversal of control and target
Calculate $(H\otimes H)\,C_{10}\,(H\otimes H)$.

**On the basis.** $(H\otimes H)\ket{x_1x_0}=\tfrac12\sum_{y_1,y_0}(-1)^{x_1y_1+x_0y_0}\ket{y_1y_0}$. The gate sends $\ket{y_1y_0}$ to $\ket{y_1,\;y_0\oplus y_1}$.

**Renaming.** With $z_0=y_0\oplus y_1$ the exponent becomes $x_1y_1+x_0(z_0\oplus y_1)$, which has the same parity as $(x_1\oplus x_0)y_1+x_0z_0$.

**Recognising.** It is the state $(H\otimes H)\ket{x_1\oplus x_0,\;x_0}$. The last two $H$ gates cancel with these, and what remains is $\ket{x_1\oplus x_0,\;x_0}=C_{01}\ket{x_1x_0}$.

**The surprise.** Control and target have swapped roles. With ordinary bits the control stays intact; with qubits, looking in the right basis, the influence goes both ways.
:::

```python Gates built with tensor products
from cmath import exp, pi
from math import sqrt

def kron(A, B):
    return [[a * b for a in ra for b in rb] for ra in A for rb in B]

def times(*M):
    whole = M[0]
    for B in M[1:]:
        whole = [[sum(a * b for a, b in zip(r, c)) for c in zip(*B)] for r in whole]
    return whole

def equal(A, B):
    return all(abs(a - b) < 1e-12 for r, s in zip(A, B) for a, b in zip(r, s))

I, X = [[1, 0], [0, 1]], [[0, 1], [1, 0]]
H = [[1 / sqrt(2), 1 / sqrt(2)], [1 / sqrt(2), -1 / sqrt(2)]]

def gate(U, k, n):                          # U on digit k, counted from the right starting at 0
    M = [[1]]
    for q in range(n - 1, -1, -1):
        M = kron(M, U if q == k else I)
    return M

def C(i, j, n):                              # control i, target j
    N = 2 ** n
    f = [x ^ (((x >> i) & 1) << j) for x in range(N)]
    return [[int(f[x] == y) for x in range(N)] for y in range(N)]

def F(N):
    return [[exp(2j * pi * j * k / N) / sqrt(N) for k in range(N)] for j in range(N)]

ket = [[int(x == 19)] for x in range(64)]
v = times(gate(X, 4, 6), ket)
print("X_4 |19> = |%d>" % [r[0] for r in v].index(1))
print("C10 C01 C10 = SWAP:", times(C(1, 0, 2), C(0, 1, 2), C(1, 0, 2)) == [[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]])
HH = kron(H, H)
print("HH C10 HH = C01:", equal(times(HH, C(1, 0, 2), HH), C(0, 1, 2)))
Fh = [[z.conjugate() for z in r] for r in zip(*F(8))]
print("F unitary:", equal(times(Fh, F(8)), [[int(i == j) for j in range(8)] for i in range(8)]))
print("F(2) = H:", equal(F(2), H))
>>> uscita
X_4 |19> = |3>
C10 C01 C10 = SWAP: True
HH C10 HH = C01: True
F unitary: True
F(2) = H: True
```

## Common mistakes {#errori}

::: errore Numbering from the left
In $\ket{011}$ digit $0$ is the last, and equals $1$; digit $2$ is the first, and equals $0$. Applying $X_0$ gives $\ket{010}$.
:::

::: errore Number mistaken for the state of a register
$\ket3_2=\ket{11}$ and $\ket3_4=\ket{0011}$ are columns of different length, $4$ and $16$. And $\ket1+\ket2$ differs from $\ket3$: the names of the states are added as vectors.
:::

::: errore Controlled gate used as a copier
$C_{10}$ turns $\ket{x}\ket0$ into $\ket{x}\ket{x}$ for $x=0,1$, and looks like a photocopier. On $\tfrac1{\sqrt2}(\ket0+\ket1)\ket0$ it gives $\tfrac1{\sqrt2}(\ket{00}+\ket{11})$, an entangled state, while two copies would be $\tfrac12(\ket{00}+\ket{01}+\ket{10}+\ket{11})$.
:::

## Exercises {#esercizi}

::: esercizio Binary writing and $X$ gates [base]
Write $\ket{13}_5$ in binary digits. What do $X_0$, $X_3$ and $C_{20}$ give?
>>> soluzione
**The digits.** $13=8+4+1$: $\ket{01101}$.
---
**The two $X$ gates.** $X_0$: $\ket{01100}=\ket{12}$. $X_3$: $\ket{00101}=\ket5$.
---
**The controlled one.** Digit $2$ is $1$, so digit $0$ is flipped: $\ket{01100}=\ket{12}$.
:::

::: esercizio Position of the factor in the tensor product [base]
Write $H_0$, $H_1$ and $H_2$ on three digits as tensor products, and calculate $H_1\ket{000}$.
>>> soluzione
**The factors.** $I\otimes I\otimes H$, $I\otimes H\otimes I$, $H\otimes I\otimes I$.
---
**The calculation.** The central digit is involved: $\tfrac1{\sqrt2}(\ket{000}+\ket{010})=\tfrac1{\sqrt2}(\ket0_3+\ket2_3)$.
:::

::: esercizio Hadamard transform on two digits [medio]
Calculate $H^{\otimes 2}\ket3_2$ with the formula and verify it with the tensor product.
>>> soluzione
**The formula.** $x=11$: $x\cdot y=y_1\oplus y_0$. The signs for $y=00,01,10,11$ are $+,-,-,+$.
---
**The result.** $\tfrac12(\ket0-\ket1-\ket2+\ket3)$.
---
**The verification.** $\tfrac1{\sqrt2}(1,-1)\otimes\tfrac1{\sqrt2}(1,-1)=\tfrac12(1,-1,-1,1)$.
:::

::: esercizio Fourier matrix of order four [medio]
Write $F$ for $N=4$ and calculate $F$ applied to $\tfrac1{\sqrt2}(1,0,1,0)$. What does the result reveal?
>>> soluzione
**The matrix.** With $e^{2\pi i/4}=i$: $F=\tfrac12\begin{pmatrix}1&1&1&1\\1&i&-1&-i\\1&-1&1&-1\\1&-i&-1&i\end{pmatrix}$.
---
**The calculation.** Sum of columns $0$ and $2$, divided by $\sqrt2$: $\tfrac1{2\sqrt2}(2,0,2,0)=\tfrac1{\sqrt2}(1,0,1,0)$.
---
**The reading.** A signal that repeats every $2$ steps out of $4$ has non-zero amplitudes only at the multiples of $\tfrac42=2$. Finding a hidden period with this matrix is the heart of Shor's algorithm.
:::

::: esercizio Proof of the no-cloning theorem [avanzato]
Suppose a unitary matrix $U$ copies two different states: $U(\ket{\psi}\ket0)=\ket{\psi}\ket{\psi}$ and $U(\ket{\varphi}\ket0)=\ket{\varphi}\ket{\varphi}$. Show that then $\ket\psi$ and $\ket\varphi$ are orthogonal, or equal up to a phase.
>>> soluzione
**Preserving the product.** Unitary matrices preserve the Hermitian product. Before: $\langle\psi|\varphi\rangle\langle0|0\rangle=\langle\psi|\varphi\rangle$. After: $\langle\psi|\varphi\rangle^2$.
---
**The equation.** With $z=\langle\psi|\varphi\rangle$ we have $z=z^2$, so $z=0$ or $z=1$.
---
**The two cases.** $z=0$: orthogonal. $z=1$ with vectors of length one: by Cauchy-Schwarz they coincide.
---
**The meaning.** We can build a machine that copies $\ket0$ and $\ket1$, and none that also copies $\tfrac1{\sqrt2}(\ket0+\ket1)$. Three lines of linear algebra rule out the quantum photocopier, and make quantum cryptography possible.
:::

## Did you get it? {#domande}

::: domanda Tensor product for a given index
In a register of four digits, which tensor product represents $X_1$?
( ) $X\otimes I\otimes I\otimes I$ | It has three identities on the right: it is $X_3$.
( ) $I\otimes X\otimes I\otimes I$ | Two identities on the right: it is $X_2$. Counting from the left and from zero we fall into this mistake.
(x) $I\otimes I\otimes X\otimes I$ | One identity to the right of $X$: the digit worth $2^1$.
:::

::: domanda Action of $C_{20}$ on a configuration
The state $\ket{110}$ goes through $C_{20}$. What does it become?
(x) $\ket{111}$ | Digit $2$, the first from the left, is $1$: digit $0$, the last, is flipped.
( ) $\ket{010}$ | That would be the effect of a gate with target digit $2$.
( ) $\ket{110}$ | The control is on, so the gate acts.
:::

::: domanda Operations exclusive to qubits
Which operation on a register is possible with qubits and impossible with ordinary bits?
( ) Swapping two digits. | It is a permutation of the basis states, available in both cases.
(x) An operation that, repeated twice, gives $X$. | We need a matrix $V$ with $V^2=X$. Unitary ones exist, with complex elements; no permutation of the two states has the swap as its square.
( ) Flipping one digit depending on another. | It is the controlled gate, which is a permutation.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $\ket{x}_n$ is the column with a $1$ in place $x$, and the tensor product of its digits.
- Digits are counted from the right starting from zero: digit $k$ is worth $2^k$, and the highest is on the top wire.
- $U_k$ has $k$ identities on its right; $C_{ij}$ has control $i$ and target $j$.
- The reversible operations on bits are permutations, those on qubits are all the unitary matrices.
- $H^{\otimes n}$ and the Fourier matrix are the two fundamental mixers.
:::

**Before this lesson**: [Factorisation and the Schmidt decomposition](unit:spazi-complessi-e-prodotto-tensoriale-3).

**After this lesson**: the Quantumbra galaxy, starting from [Amplitudes and interference](unit:qubit-1).

**Further reading**: N. D. Mermin, *Quantum Computer Science: An Introduction*, the first chapter; N. D. Mermin, “From Cbits to Qbits: Teaching Computer Scientists Quantum Mechanics”, *American Journal of Physics*, 2003.
