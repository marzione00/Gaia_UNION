---
unit: sistemi-composti-ed-entanglement-1
titolo: States of two qubits
sottotitolo: A table that says everything about the pair
volume: Quantumbra, galaxy of quantum
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema State of a pair and state of its parts
Ada and Bruno have one qubit each. A trusted friend writes on a sheet the state of the pair, complete: four numbers, no doubt. Ada asks: “And mine, alone, what state is it in?”. The friend looks at the sheet for a long while and answers: “None”. What can it mean to know everything about a pair and nothing about its parts?
:::

With everyday objects this is impossible: knowing everything about a pair of gloves means knowing everything about the right one and the left one. Erwin Schrödinger, in $1935$, wrote that this is the feature that separates quantum mechanics from every earlier idea, and gave it a name: *entanglement*.

## The idea in words {#idea}

::: idea A calendar of appointments
Think of a table with Ada's mornings in the rows and Bruno's in the columns: each cell says how probable it is that she does one thing and he another. If the two live each on their own, the table is filled by multiplying the habits of one by those of the other, and all the rows look alike. If they have made arrangements, the cells follow a pattern that no multiplication produces.
:::

For two qubits the table contains amplitudes, with sign and phase. It is always two by two, it is always complete, and sometimes it can be taken apart, sometimes not.

The analogy has two limits.

- In the calendar everyone still has a habit of their own, obtained by adding the cells. For an entangled qubit that sum gives probabilities, and no state $\alpha\ket0+\beta\ket1$ reproduces it for all measurements.
- An arrangement is made by talking. Here the bond lies in the state, and stays even when the two are far apart and silent.

## The guided experiment {#esperimento}

The table has the digits of qubit $1$, on the left in the ket, on the rows, and those of qubit $0$ on the columns. With four equal amplitudes the two qubits are independent: each is in $\ket+$.

::: previsione Relative sign and separability
Only the sign of the last amplitude is changed, that of $\ket{11}$. The four probabilities stay $25\%$. What becomes of the pair?
( ) It stays a product: the probabilities are equal.
( ) A product of $\ket+$ and $\ket-$.
(x) A maximally entangled pair.
( ) An impossible state.
>>> esito
The two rows are now $(1,1)$ and $(1,-1)$: they point in perpendicular directions. Were it a product they would be proportional. $\ket+\ket-$ would have two minus signs instead, in the cells $01$ and $11$.
:::

::: laboratorio coppie
{"vista":"tabella","ampiezze":[1,1,1,1]}
---
Change one sign, then another: how many minus signs make the table entangled, and how many do not? Then build a state in which qubit $1$ always gives $0$. Is it a product?
:::

With an odd number of minus signs the rows are perpendicular, with an even number they are proportional. The two spheres on the right tell what each qubit knows alone: a full arrow, or an arrow shortened until it vanishes.

## The formalism {#formalismo}

::: definizione State of two qubits
The state of a pair is

$$\ket\Psi=a\ket{00}+b\ket{01}+c\ket{10}+d\ket{11},\qquad |a|^2+|b|^2+|c|^2+|d|^2=1.$$

The two digits of the ket are qubit $1$ and qubit $0$, from the left.
:::

::: lettura The amplitudes folded into a table
{"w":430,"h":200,"items":[{"t":"rect","p":[150,60,62,62],"c":"force","vuoto":true,"r":4},{"t":"text","p":[181.0,97.0],"s":"a","size":17,"c":"ax","i":true},{"t":"rect","p":[212,60,62,62],"c":"force","vuoto":true,"r":4},{"t":"text","p":[243.0,97.0],"s":"b","size":17,"c":"ax","i":true},{"t":"rect","p":[150,122,62,62],"c":"force","vuoto":true,"r":4},{"t":"text","p":[181.0,159.0],"s":"c","size":17,"c":"ax","i":true},{"t":"rect","p":[212,122,62,62],"c":"force","vuoto":true,"r":4},{"t":"text","p":[243.0,159.0],"s":"d","size":17,"c":"ax","i":true},{"t":"text","p":[212,24],"s":"qubit 0, on the right","size":15,"c":"accent","parte":"d"},{"t":"text","p":[181.0,50],"s":"0","size":16,"c":"accent","parte":"d"},{"t":"text","p":[243.0,50],"s":"1","size":16,"c":"accent","parte":"d"},{"t":"text","p":[74,116],"s":"qubit 1,","size":15,"c":"force2","parte":"s"},{"t":"text","p":[74,136],"s":"on the left","size":15,"c":"force2","parte":"s"},{"t":"text","p":[134,97.0],"s":"0","size":16,"c":"force2","parte":"s"},{"t":"text","p":[134,159.0],"s":"1","size":16,"c":"force2","parte":"s"},{"t":"line","p":[146,56,278,56],"c":"force2","w":2.6,"parte":"r"},{"t":"line","p":[278,56,278,126],"c":"force2","w":2.6,"parte":"r"},{"t":"line","p":[278,126,146,126],"c":"force2","w":2.6,"parte":"r"},{"t":"line","p":[146,126,146,56],"c":"force2","w":2.6,"parte":"r"},{"t":"arrow","p":[284,91.0,320,91.0],"c":"force2","w":2.2,"parte":"r"},{"t":"text","p":[326,87.0],"s":"qubit 1","size":14.5,"c":"force2","a":"start","parte":"r"},{"t":"text","p":[326,105.0],"s":"gives 0","size":14.5,"c":"force2","a":"start","parte":"r"}]}
---
$$C=\begin{pmatrix}\parte{r}{a}&\parte{r}{b}\\c&d\end{pmatrix},\qquad P(\text{qubit 1 gives 0})=\parte{r}{|a|^2+|b|^2}$$

[s] rows : the digit of qubit $1$
[d] columns : the digit of qubit $0$
[r] first row : what is left, after rescaling, if qubit $1$ gives $0$: the state of qubit $0$ in that case
:::

**Product states.** If qubit $1$ is in $\alpha\ket0+\beta\ket1$ and qubit $0$ in $\gamma\ket0+\delta\ket1$, the table is made of products:

$$\begin{pmatrix}\alpha\gamma&\alpha\delta\\\beta\gamma&\beta\delta\end{pmatrix}.$$

Every row is a multiple of $(\gamma,\delta)$. Measuring one qubit, then, leaves the other as it was.

::: definizione Entanglement
A state that can be written as a product is called **separable**. All the others are **entangled**.
:::

How many are there of each? A state of one qubit has two free numbers, the two angles of the sphere, so a separable pair has four. A general state of the pair has six: eight real and imaginary parts, minus the length and the common phase. Products are a thin surface in a larger space, and a table chosen at random is almost always entangled.

**How a bond is born.** Gates on a single qubit send products to products. One that touches both is needed:

$$\ket{00}\ \xrightarrow{\ H_1\ }\ \tfrac{\ket{00}+\ket{10}}{\sqrt2}\ \xrightarrow{\ C_{10}\ }\ \tfrac{\ket{00}+\ket{11}}{\sqrt2}.$$

::: laboratorio circuiti
{"qubit":2,"porte":"H 1; CNOT 1 0","esempi":false}
---
Go forward one gate at a time and watch the spheres of the two qubits: after which gate do the arrows vanish? Then add a $Z$ on qubit $1$ and an $X$ on qubit $0$: do the four probabilities change? Do the arrows come back?
:::

Starting from the four states $\ket{00},\ket{01},\ket{10},\ket{11}$ the same circuit produces the four **Bell states**, $\tfrac{\ket{00}\pm\ket{11}}{\sqrt2}$ and $\tfrac{\ket{01}\pm\ket{10}}{\sqrt2}$: a basis of the pair made only of entangled states.

::: approfondimento Paper by Einstein, Podolsky and Rosen
In May $1935$ Albert Einstein, Boris Podolsky and Nathan Rosen published an example of two particles with this property, to argue that quantum mechanics was incomplete: if by measuring the first one can predict the second with certainty, far away, the second must already have had a value, and the theory ignored it. Schrödinger replied a few months later by coining the word. For thirty years it seemed a philosophical discussion. In the last lesson of this station it will become an experiment, with a score.
:::

## The proofs {#dimostrazione}

**The Bell pair has no factors.** If $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ were a product, we would have $\alpha\delta=0$ and $\beta\gamma=0$, and also $\alpha\gamma\ne0$ and $\beta\delta\ne0$. The last two say that none of the four numbers is zero, the first two that at least one is. $\square$

**No state of its own.** In the Bell pair suppose that qubit $1$, alone, behaves like a state $\ket\chi$. Measuring it in the basis containing $\ket\chi$ would give that answer with certainty. But in any basis $\ket e,\ket f$ the two answers are even: if $\ket e=\alpha\ket0+\beta\ket1$, the part of the pair answering $\ket e$ is $\tfrac1{\sqrt2}(\bar\alpha\ket0+\bar\beta\ket1)$, with square $\tfrac12$. So $\ket\chi$ is missing. $\square$

**Local gates and products.** $(U\otimes V)(\ket\chi\ket\phi)=(U\ket\chi)(V\ket\phi)$: a product stays a product. And since $U$ and $V$ can be inverted, an entangled state stays entangled. $\square$

## Worked examples {#esempi}

::: esempio Tensor product and factorisation
Qubit $1$ is in $0.6\ket0+0.8\ket1$, qubit $0$ in $\tfrac{\ket0-\ket1}{\sqrt2}$. Write the table. How probable is it that the two digits are equal?

**The table.** $\tfrac1{\sqrt2}\begin{pmatrix}0.6&-0.6\\0.8&-0.8\end{pmatrix}$. The second row is the first multiplied by $\tfrac43$.

**Equal digits.** $\tfrac{0.36}2+\tfrac{0.64}2=0.5$.

**The reading.** Going back: the direction of a row gives qubit $0$, the lengths of the two rows, $0.6$ and $0.8$, qubit $1$.
:::

::: esempio Local measurement on an entangled pair
The pair is $\tfrac{\ket{01}+\ket{10}}{\sqrt2}$ and Ada has qubit $1$. What does she get measuring in the basis $\ket0,\ket1$? And in the basis $\ket+,\ket-$? What can she say about Bruno in the two cases?

**First basis.** $0$ or $1$ evenly. If she gets $0$, Bruno has $\ket1$, and vice versa.

**Second basis.** The state can be rewritten $\tfrac{\ket{++}-\ket{--}}{\sqrt2}$: again evenly, and if she gets $+$ Bruno also has $\ket+$.

**The reading.** Alone Ada always sees a coin. The pattern lies in the comparison of the two lists: opposite in the first basis, equal in the second.
:::

::: esempio Memory for a $50$-qubit state
How much memory is needed to write a general state of $50$ qubits, at $16$ bytes per amplitude? And for a product state?

**General.** $2^{50}\cdot16\approx 1.8\cdot10^{16}$ bytes: eighteen million billion, the memory of hundreds of thousands of computers.

**Product.** Two amplitudes per qubit: $50\cdot2\cdot16=1600$ bytes.

**The reading.** The whole difference between a quantum computer and an ordinary one goes through entanglement. A circuit that creates little of it is easily simulated on a laptop.
:::

```python The table of a pair
from math import sqrt

def product(q1, q0):
    return [[x * y for y in q0] for x in q1]

def gate_h(t):
    # H on qubit 1: combines the rows
    return [[(a + s * b) / sqrt(2) for a, b in zip(*t)] for s in (1, -1)]

def controlled(t):
    # if qubit 1 is 1, swap the two columns
    return [t[0], t[1][::-1]]

def show(name, t):
    det = t[0][0] * t[1][1] - t[0][1] * t[1][0]
    print(f"{name:12}", [[round(v, 2) + 0.0 for v in r] for r in t], "entangled" if abs(det) > 1e-9 else "separable")

s = 1 / sqrt(2)
t = product((1, 0), (1, 0))
show("start", t)
t = gate_h(t)
show("after H", t)
t = controlled(t)
show("after C", t)
show("a product", product((0.6, 0.8), (s, -s)))
>>> uscita
start        [[1.0, 0.0], [0.0, 0.0]] separable
after H      [[0.71, 0.0], [0.71, 0.0]] separable
after C      [[0.71, 0.0], [0.0, 0.71]] entangled
a product    [[0.42, -0.42], [0.57, -0.57]] separable
```

The gates are operations on the rows and on the columns. The final check, the determinant, is the subject of the next lesson.

## Common mistakes {#errori}

::: errore Entanglement confused with correlation
Two envelopes with the same note inside are correlated and entirely ordinary. Entanglement gives correlations in **every** basis, stronger than those two envelopes can have. The third lesson measures the difference.
:::

::: errore Independence inferred from the probabilities alone
With different signs the same probabilities may come from a product or from a maximally entangled pair. To know which, the amplitudes are needed, or measurements in several bases.
:::

::: errore Swap of rows and columns
Qubit $1$ is on the left in the ket and on the rows. With the opposite numbering the table becomes its transpose: being separable stays, while $\ket{01}$ and $\ket{10}$ swap. Before copying a calculation it pays to check the convention on $\ket{01}$.
:::

## Exercises {#esercizi}

::: esercizio Amplitude tables [base]
Write the tables of $\ket1\ket+$, of $\ket+\ket1$ and of $\tfrac{\ket{00}-\ket{11}}{\sqrt2}$. Which are separable?
>>> soluzione
**The tables.** $\tfrac1{\sqrt2}\begin{pmatrix}0&0\\1&1\end{pmatrix}$, $\tfrac1{\sqrt2}\begin{pmatrix}0&1\\0&1\end{pmatrix}$, $\tfrac1{\sqrt2}\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.
---
**Separable** are the first two. In the third the rows are perpendicular.
:::

::: esercizio Marginal probabilities [base]
The state is $0.5\ket{00}+0.1\ket{01}+0.7\ket{10}+0.5\ket{11}$. Check that it is normalized. With what probability does qubit $1$ give $1$? And qubit $0$ give $0$?
>>> soluzione
**The sum.** $0.25+0.01+0.49+0.25=1$.
---
**Qubit $1$.** Second row: $0.49+0.25=0.74$.
---
**Qubit $0$.** First column: $0.25+0.49=0.74$.
:::

::: esercizio Inverse of the Bell circuit [medio]
Which circuit takes $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$ to $\ket{00}$? What does it give, applied to the other three Bell states? What can it be used for?
>>> soluzione
**The circuit.** The same gates in the opposite order: first $C_{10}$, then $H_1$, because each is its own inverse.
---
**The others.** $\tfrac{\ket{00}-\ket{11}}{\sqrt2}\to\ket{10}$, $\tfrac{\ket{01}+\ket{10}}{\sqrt2}\to\ket{01}$, $\tfrac{\ket{01}-\ket{10}}{\sqrt2}\to\ket{11}$.
---
**The use.** Followed by the usual measurement, it is a measurement in the Bell basis. Two bits tell the four states apart: this is the heart of [teleportation](unit:teletrasporto-e-codifica-superdensa-2) and of [superdense coding](unit:teletrasporto-e-codifica-superdensa-1).
:::

::: esercizio Dense coding of two bits [medio]
Ada and Bruno share $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$. Ada applies to her qubit one of $I$, $Z$, $X$, $ZX$. Which state does each produce? If she then sends her qubit to Bruno, how many bits does she communicate?
>>> soluzione
**The states.** $I$: $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$. $Z$: $\tfrac{\ket{00}-\ket{11}}{\sqrt2}$. $X$: $\tfrac{\ket{10}+\ket{01}}{\sqrt2}$. $ZX$: $\tfrac{-\ket{10}+\ket{01}}{\sqrt2}$.
---
**The bits.** The four states are perpendicular, and Bruno, with both qubits in hand, tells them apart without errors: two bits.
---
**The account is honest**: two qubits are used, though one was already with Bruno before Ada chose the message.
:::

::: esercizio Parameters of an $n$-qubit state [avanzato]
How many free real numbers does a state of $n$ qubits have? And a product state? Compare them for $n=3$ and $n=10$. Does the state $\tfrac{\ket{000}+\ket{111}}{\sqrt2}$ stay entangled if qubit $0$ is measured in the basis $\ket0,\ket1$? And in the basis $\ket+,\ket-$?
>>> soluzione
**The numbers.** $2\cdot2^n-2$ against $2n$: $14$ against $6$, and $2046$ against $20$.
---
**First basis.** What remains is $\ket{00}$ or $\ket{11}$ for the other two: separable.
---
**Second basis.** With $\ket0=\tfrac{\ket++\ket-}{\sqrt2}$ and $\ket1=\tfrac{\ket+-\ket-}{\sqrt2}$, the answer $\pm$ leaves $\tfrac{\ket{00}\pm\ket{11}}{\sqrt2}$: maximally entangled. The way the third is questioned decides the fate of the other two.
:::

## Did you get it? {#domande}

::: domanda Recognition of a separable state
Which of these states, up to normalization, is separable?
(x) $\ket{00}+2\ket{01}+3\ket{10}+6\ket{11}$ | The second row is three times the first.
( ) $\ket{00}+\ket{01}+\ket{10}$ | The rows are $(1,1)$ and $(1,0)$.
( ) $\ket{01}+\ket{10}$ | The rows are $(0,1)$ and $(1,0)$.
:::

::: domanda Local operations and entanglement
Ada and Bruno, far apart, start from a product and each apply whatever gates they like to their own qubit. Can they obtain an entangled pair?
( ) Yes, if both apply $H$. | They obtain $\ket+\ket+$, a product.
( ) Yes, by choosing the right gates over the telephone. | Coordinating changes which product they obtain.
(x) No: a gate touching both qubits is needed. | $U\otimes V$ sends products to products.
:::

::: domanda Information about a known pair
On the sheet is $\tfrac{\ket{00}+\ket{11}}{\sqrt2}$. What can Ada predict with certainty?
(x) That in the basis $\ket0,\ket1$ her answer will equal Bruno's. | It is a certainty about the pair.
( ) Nothing. | The comparison of the two answers is predictable.
( ) Her own answer, by choosing a suitable basis. | In every basis it is a coin.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The state of two qubits is a two-by-two table of amplitudes.
- If the rows are proportional the state is a product, and each qubit has its own.
- Otherwise it is entangled: the pair has a state, the singles do not.
- Local gates can neither create nor destroy entanglement; a controlled gate can.
- Describing $n$ entangled qubits costs $2^n$ amplitudes, a product costs $2n$.
:::

**Before this lesson**: [The measurement gate](unit:misura-e-regola-di-born-1); [Factorisation and the Schmidt decomposition](unit:spazi-complessi-e-prodotto-tensoriale-3).

**After this lesson**: [Separable and entangled states](unit:sistemi-composti-ed-entanglement-2); [Superdense coding](unit:teletrasporto-e-codifica-superdensa-1), the first use of the four Bell states.

**Further reading**: N. D. Mermin, *Quantum Computer Science: An Introduction*, chapter 1; A. Einstein, B. Podolsky, N. Rosen, “Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?”, 1935; E. Schrödinger, “Discussion of Probability Relations between Separated Systems”, 1935.
