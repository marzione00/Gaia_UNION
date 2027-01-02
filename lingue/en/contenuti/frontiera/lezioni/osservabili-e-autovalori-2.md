---
unit: osservabili-e-autovalori-2
titolo: Matrices associated with observables
sottotitolo: A basis and its values, written in a single table
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Measurable values of a given matrix
The manual of an instrument contains only this table: $A=\begin{pmatrix}2&1\\1&0\end{pmatrix}$. You prepare the qubit in $\ket0$, and the instrument never writes $2$. It writes $2.41$ or $-0.41$, the first six times out of seven. After a thousand trials you take the mean, and find $2$. What is really written in the table?
:::

A quantity is a basis with some values: two vectors and two numbers. A Hermitian matrix contains the same information, better packed. To take it out the eigenvalues are needed; to compute a mean, surprisingly, they are not.

## The idea in words {#idea}

::: idea A recipe and its dish
Two projectors answer two yes-or-no questions: “is it along the first axis?”, “is it along the second?”. Multiply each by its value and add them. You get a single matrix, which remembers everything: the axes, the values, the match between the two. As in a finished dish, at first sight the ingredients cannot be told apart. The eigenvectors are the way to find them again.
:::

And if only the overall taste matters, that is the mean, one tastes the dish without taking it apart.

The analogy has two limits.

- From a dish it is hard to go back to the recipe. From a Hermitian matrix the recipe can always be recovered, and in just one way if the values differ.
- Tasting leaves the dish as it was. Applying the matrix to the state is a calculation on paper; the real measurement is another operation.

## The guided experiment {#esperimento}

The laboratory contains the quantity of the problem. Its axis is at $45°$ on the sphere, and the values are $1\pm\sqrt2$.

::: previsione Mean on the second basis state
On $\ket0$ the mean is $2$. What is it on $\ket1$, that is with the state at $180°$?
( ) $-2$
( ) $1$
(x) $0$
( ) $-0.41$
>>> esito
It is the other number on the diagonal. In a matrix $A$ the top left entry is the mean on $\ket0$, the bottom right one the mean on $\ket1$. The entries off the diagonal come into play with superpositions.
:::

::: laboratorio grandezze
{"vista":"letture","m":1,"scarto":1.4142135623730951,"asse":45,"stato":0,"quante":1000}
---
Bring the state to $90°$, that is to $\ket+$: what is the mean? Then look for the state in which the deviation is zero. Which two directions make this possible?
:::

In $\ket+$ the mean is again $2$: half the sum of **all** the entries of the matrix. At $45°$ and at $225°$ on the sphere the answer is certain, and there the eigenvectors lie.

## The formalism {#formalismo}

::: definizione Matrix of a quantity
To a quantity with basis $\ket{b_k}$ and values $a_k$ we associate the matrix

$$A=\sum_ka_k\,\ket{b_k}\bra{b_k}.$$

It is **Hermitian**: equal to its conjugate transpose, $A=A^\dagger$. Conversely, every Hermitian matrix can be written like this, with its eigenvectors $\ket{b_k}$ and eigenvalues $a_k$.
:::

::: legge Formula for the mean value
$$\langle A\rangle=\bra\psi A\ket\psi.$$
:::

A row, a matrix, a column: no eigenvalues. If the probabilities are needed too, on the other hand, the eigenvectors are indispensable.

::: lettura The mean as a balance point
{"w":420,"h":160,"items":[{"t":"line","p":[46.2,96,373.8,96],"c":"ax","w":3},{"t":"line","p":[132,92,132,100],"c":"muted","w":1.4},{"t":"text","p":[132,122],"s":"−1","size":13.5,"c":"muted"},{"t":"line","p":[210,92,210,100],"c":"muted","w":1.4},{"t":"text","p":[210,122],"s":"0","size":13.5,"c":"muted"},{"t":"line","p":[288,92,288,100],"c":"muted","w":1.4},{"t":"text","p":[288,122],"s":"1","size":13.5,"c":"muted"},{"t":"circle","p":[288,74,21],"c":"force","parte":"a"},{"t":"circle","p":[132,83,12],"c":"accent","parte":"b"},{"t":"poly","pts":[[249.0,98],[234.0,126],[264.0,126]],"close":true,"fill":true,"c":"force3","parte":"m"},{"t":"text","p":[288,42],"s":"75%","size":15,"c":"force","parte":"a"},{"t":"text","p":[132,62],"s":"25%","size":15,"c":"accent","parte":"b"},{"t":"text","p":[249.0,146],"s":"mean 0.5","size":15.5,"c":"force3","parte":"m"}]}
---
$$\parte{m}{\langle A\rangle}=\parte{a}{a_1\,p_1}+\parte{b}{a_2\,p_2}$$

A weightless rod holds two balls, placed on the possible values.
[a] $a_1,\,p_1$ : the first eigenvalue, with a weight equal to its probability
[b] $a_2,\,p_2$ : the second
[m] $\langle A\rangle$ : the point where the rod balances
:::

**The three Pauli matrices** have values $\pm1$ and question the three axes of the sphere.

$$X=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad Y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$

| | $X$ | $Y$ | $Z$ |
|---|---|---|---|
| always gives $+1$ on | $\ket+$ | $\ket i$ | $\ket0$ |
| always gives $-1$ on | $\ket-$ | $\ket{-i}$ | $\ket1$ |
| the mean is | $x$ | $y$ | $z$ |

The last three entries are the coordinates of the state on the Bloch sphere.

$X$, $Y$ and $Z$ are also gates, that is unitary. It is a happy coincidence of these three matrices: as gates they **transform** the state, as quantities they **question** it.

::: legge Decomposition into Pauli matrices
Every Hermitian $2\times2$ matrix can be written in just one way as

$$A=m\,I+r_xX+r_yY+r_zZ.$$

Its eigenvalues are $m\pm|\vers r|$, and the axis of the question is the direction of $\vers r=(r_x,r_y,r_z)$. On a state with point $\vers n$ on the sphere, $\langle A\rangle=m+\vers r\cdot\vers n$.
:::

::: metodo Predictions from the matrix
1. If $A=\begin{pmatrix}a&b-ic\\b+ic&d\end{pmatrix}$, compute $m=\tfrac{a+d}2$ and $\vers r=\bigl(b,\,c,\,\tfrac{a-d}2\bigr)$.
2. The possible values are $m\pm|\vers r|$.
3. The mean is $m+\vers r\cdot\vers n$, or $\bra\psi A\ket\psi$.
4. The probability of the higher value is $\tfrac12\bigl(1+\tfrac{\vers r\cdot\vers n}{|\vers r|}\bigr)$, and the deviation $\sqrt{|\vers r|^2-(\vers r\cdot\vers n)^2}$.
:::

For the matrix of the problem $m=1$ and $\vers r=(1,0,1)$, of length $\sqrt2$: values $1\pm\sqrt2$, axis halfway between $x$ and $z$.

**More qubits.** A quantity on a register is a larger Hermitian matrix. $Z\otimes Z$ multiplies the signs of the two qubits: it is $+1$ on $\ket{00}$ and $\ket{11}$, $-1$ on the other two. It is the question about parity of the previous station, written with a number.

::: approfondimento Matrix mechanics
In the summer of $1925$ Werner Heisenberg, on an island of the North Sea to escape the pollen, looked for a physics made only of observable quantities: the frequencies and intensities of the light emitted by atoms. He obtained tables of numbers with an unusual multiplication rule, in which the order mattered. Max Born recognized that they were matrices, a subject few physicists had studied. The description with states came the following year, with Schrödinger, and turned out to be equivalent.
:::

## The proofs {#dimostrazione}

**The mean.** $\bra\psi A\ket\psi=\sum_ka_k\braket\psi{b_k}\braket{b_k}\psi=\sum_ka_k|\braket{b_k}\psi|^2=\sum_ka_kp_k$. $\square$

**The decomposition.** A Hermitian $2\times2$ matrix has a real diagonal and the other two entries conjugate: four real numbers. $I,X,Y,Z$ give four free numbers, and the first step of the method shows that every choice is obtained exactly once. $\square$

**The values.** The three matrices have square $I$ and mixed products that change sign when the factors are swapped: $XY=-YX$ and so on. So $(r_xX+r_yY+r_zZ)^2=|\vers r|^2I$. An eigenvalue $\lambda$ of that sum satisfies $\lambda^2=|\vers r|^2$; the trace is zero, so the two eigenvalues are opposite, $\pm|\vers r|$. Adding $m\,I$ shifts both by $m$. $\square$

**The deviation.** $\langle(A-m)^2\rangle=|\vers r|^2$ on any state, and $\langle A-m\rangle=\vers r\cdot\vers n$. The difference between the first and the square of the second is $(\Delta A)^2$. $\square$

## Worked examples {#esempi}

::: esempio Values, axes and probabilities of a matrix
For $A=\begin{pmatrix}2&1\\1&0\end{pmatrix}$ and the state $\ket0$, derive values, probabilities, mean and deviation.

**The values.** $1\pm\sqrt2$: $2.414$ and $-0.414$.

**The probability of the first.** $\vers n=(0,0,1)$ and $\vers r\cdot\vers n=1$: $\tfrac12\bigl(1+\tfrac1{\sqrt2}\bigr)\approx 0.854$.

**The mean.** $0.854\cdot2.414-0.146\cdot0.414\approx 2.00$, equal to the top left entry. **The deviation.** $\sqrt{2-1}=1$.
:::

::: esempio Correlations in a Bell state
Two qubits are in $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$. Compute the means of $Z\otimes I$, of $I\otimes Z$ and of $Z\otimes Z$.

**The first qubit.** $+1$ on $\ket{00}$ and $-1$ on $\ket{11}$, evenly: mean $0$. The same for the second.

**The product.** $+1$ on both: mean $1$, deviation $0$.

**The reading.** The state is an eigenstate of the question about the pair, while the questions about the single qubits have the greatest uncertainty. The product of the means, $0\cdot0$, differs from the mean of the product: this is the signature of a bond.
:::

::: esempio Change of basis before the measurement
A laboratory has only the measurement gate. How does it obtain the mean of $X$ on a state $\ket\psi$?

**The identity.** $HZH=X$, as is checked by multiplying. So $\bra\psi X\ket\psi=\bra\psi HZH\ket\psi$, that is the mean of $Z$ on the state $H\ket\psi$.

**The recipe.** Apply $H$, measure, count $+1$ for every $0$ and $-1$ for every $1$.

**The reading.** Complicated quantities, such as the energy of a molecule, are written as sums of products of Paulis. Each term is measured like this, and the means are added.
:::

```python The mean in two ways
from math import cos, pi, sin, sqrt

def decompose(A):
    (a, b), (c, d) = A
    return ((a + d) / 2).real, (complex(c).real, complex(c).imag, ((a - d) / 2).real)

def mean(A, psi):
    return sum(psi[i].conjugate() * A[i][j] * psi[j] for i in range(2) for j in range(2)).real

A = [[2 + 0j, 1 - 1j], [1 + 1j, -1 + 0j]]
m, r = decompose(A)
length = sqrt(sum(v * v for v in r))
print("values", round(m + length, 3), round(m - length, 3))

for theta, phi in ((0, 0), (90, 0), (90, 90), (60, 45)):
    t, f = theta * pi / 180, phi * pi / 180
    psi = [cos(t / 2) + 0j, sin(t / 2) * (cos(f) + 1j * sin(f))]
    n = (sin(t) * cos(f), sin(t) * sin(f), cos(t))
    sphere = m + sum(x * y for x, y in zip(r, n))
    p = (sphere - m + length) / (2 * length)
    print(f"{theta:3} {phi:3} {mean(A, psi):8.3f} {sphere:8.3f} {100 * p:7.1f}%")
>>> uscita
values 2.562 -1.562
  0   0    2.000    2.000    86.4%
 90   0    1.500    1.500    74.3%
 90  90    1.500    1.500    74.3%
 60  45    2.475    2.475    97.9%
```

The two central columns are the mean computed with the matrix and with the sphere. The last is the probability of the higher value.

## Common mistakes {#errori}

::: errore Applying the matrix mistaken for measuring
$A\ket\psi$ is not the state after the measurement, and often has length different from $1$. The measurement projects onto an eigenvector at random, with its probabilities. The matrix serves to compute means, values and axes.
:::

::: errore Diagonal entries read as values
On the diagonal are the **means** on the basis states. They coincide with the possible values only when the matrix is diagonal, like $Z$. For $X$ the diagonal is zero and the values are $\pm1$.
:::

::: errore Sum of the eigenvalues of different matrices
The values of $X+Z$ are $\pm\sqrt2$, while the sums of the values would be $-2$, $0$ and $2$. The **means** always add up, the values of the single readings do not: $X$, $Z$ and $X+Z$ are three different questions.
:::

## Exercises {#esercizi}

::: esercizio Diagonal observable [base]
For $A=\begin{pmatrix}3&0\\0&-1\end{pmatrix}$ find values, axis and mean on the state $\tfrac{\sqrt3}2\ket0+\tfrac12\ket1$.
>>> soluzione
**Values and axis.** $3$ and $-1$, on the $z$ axis. Indeed $m=1$ and $\vers r=(0,0,2)$.
---
**The mean.** $\tfrac34\cdot3-\tfrac14\cdot1=2$.
:::

::: esercizio Projector as a two-valued observable [base]
Write the matrix of the quantity that is $1$ on $\ket+$ and $0$ on $\ket-$. What is its mean on $\ket0$, and what does it mean?
>>> soluzione
**The matrix.** $1\cdot\ket+\bra++0\cdot\ket-\bra-=\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$.
---
**The mean** on $\ket0$ is the top left entry, $\tfrac12$. For a quantity that is $0$ or $1$ the mean is the probability of the one: every projector is a quantity.
:::

::: esercizio Hermitian matrix with complex entries [medio]
For $A=\begin{pmatrix}1&2-i\\2+i&3\end{pmatrix}$ find $m$, $\vers r$, the possible values and the means on $\ket0$, $\ket1$ and $\ket+$.
>>> soluzione
**The decomposition.** $m=2$ and $\vers r=(2,1,-1)$, of length $\sqrt6\approx2.449$.
---
**The values.** $4.449$ and $-0.449$.
---
**The means.** $1$, $3$ and, on $\ket+$, $m+r_x=4$, that is half the sum of the entries.
:::

::: esercizio Energy of a pair of spins [medio]
Two spins have energy $E=J\,Z\otimes Z$, with $J>0$. What values can the measurement give? Which basis states have the lowest energy? If a field is added, $E=J\,Z\otimes Z+B\,(Z\otimes I+I\otimes Z)$, what is the energy of the four basis states? For what $B>0$ does the lowest state change?
>>> soluzione
**Without a field.** $+J$ and $-J$; the lowest are $\ket{01}$ and $\ket{10}$, with opposite spins.
---
**With the field.** $\ket{00}$: $J+2B$. $\ket{01}$ and $\ket{10}$: $-J$. $\ket{11}$: $J-2B$.
---
**The change.** $J-2B<-J$ when $B>J$: the field beats the bond and aligns the spins.
:::

::: esercizio Reality of the means [avanzato]
Prove that $\bra\psi A\ket\psi$ is real for every $\ket\psi$ if $A$ is Hermitian. Then compute $\bra\psi N\ket\psi$ for $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ and $\ket\psi=\tfrac{\ket0+i\ket1}{\sqrt2}$. Why can $N$ not be a quantity?
>>> soluzione
**The mean is real.** The conjugate of $\bra\psi A\ket\psi$ is $\bra\psi A^\dagger\ket\psi$, which for $A^\dagger=A$ is the same number.
---
**With $N$.** $N\ket\psi=\tfrac i{\sqrt2}\ket0$ and $\bra\psi N\ket\psi=\tfrac i2$.
---
**The reason.** A mean of real readings is real. Moreover $N$ has only one eigenvector, $\ket0$: a basis of answers is missing.
:::

## Did you get it? {#domande}

::: domanda Meaning of a diagonal entry
A Hermitian matrix has the number $5$ at the top left. What does it mean?
( ) That $5$ is one of the possible values. | The possible values are the eigenvalues.
(x) That over many copies of $\ket0$ the mean of the readings is $5$. | It is $\bra0A\ket0$.
( ) That on $\ket0$ the instrument always reads $5$. | This holds only if $\ket0$ is an eigenvector.
:::

::: domanda Observables with the same eigenvectors
Do $Z$ and $3Z+7I$ question the qubit differently?
( ) Yes, the second disturbs more. | The final state is the same.
(x) No: only the numbers written change, $10$ and $4$ instead of $1$ and $-1$. | They are the same answers in another unit.
( ) Yes, the axes are different. | Both have eigenvectors $\ket0$ and $\ket1$.
:::

::: domanda Direct computation of the mean
You want only the mean of a quantity on a known state, with a $1000\times1000$ matrix. What is it best to compute?
( ) The largest eigenvalue. | It is the largest possible value, the mean is something else.
(x) $\bra\psi A\ket\psi$: a matrix-vector product and an inner product. | A million multiplications, little more.
( ) All the eigenvalues and the probabilities. | They would give the same number with a thousand times more work.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A quantity is a Hermitian matrix: eigenvectors as answers, eigenvalues as the numbers written.
- The mean is $\bra\psi A\ket\psi$, and is computed without eigenvalues.
- On a qubit $A=m\,I+\vers r\cdot(X,Y,Z)$, with values $m\pm|\vers r|$ and mean $m+\vers r\cdot\vers n$.
- Means always add up; the values of the readings usually do not.
- $A\ket\psi$ is a calculation, the measurement is a projection.
:::

**Before this lesson**: [Observables and measured values](unit:osservabili-e-autovalori-1); [Characteristic polynomial and eigenspaces](unit:autovalori-2); [The spectral theorem](unit:teorema-spettrale-e-forme-quadratiche-2).

**After this lesson**: [Commutators and uncertainty](unit:osservabili-e-autovalori-3).

**Further reading**: M. Nielsen and I. Chuang, *Quantum Computation and Quantum Information*, sections 2.1 and 2.2; J. J. Sakurai, *Modern Quantum Mechanics*, chapter 1; W. Heisenberg, *Physics and Beyond*.
