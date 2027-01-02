---
unit: spazi-complessi-e-prodotto-tensoriale-3
titolo: Factorisation and the Schmidt decomposition
sottotitolo: From the list to the table and back, and how to recognise a product
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Application of a matrix without building it
Twenty two-state systems, joined, are described by $2^{20}$ numbers, about a million. A computer holds them in memory without effort. The matrix of a transformation, however, would have a million rows and a million columns: a thousand billion elements. How do we apply the transformation without ever writing it?
:::

Almost always the transformation touches one or two systems at a time, and its enormous matrix is full of regularly arranged zeros. It is enough to know which numbers of the list talk to each other. To find out it is best to fold the list into a table: acting on the first system becomes acting on the rows, acting on the second becomes acting on the columns. The same fold lets us answer the other practical question, whether a list is the product of two shorter ones.

## The idea in words {#idea}

::: idea Folding the list
The list of a composite system is a table read row by row. Folding it back we see the structure: each row belongs to a state of the first system, each column to a state of the second. A table whose rows are all proportional to one another is a product. Any other table needs several products added together, and the singular value decomposition finds the fewest possible.
:::

A squared notebook contains the same digits as a long strip of paper. In the notebook, however, the alignments can be seen, and a sum in columns is done in a moment.

The analogy has two limits.

- The notebook has two directions. With three or more systems the table becomes a parallelepiped, and then an object without a picture: the rule of the indices stays the same.
- On the strip we can cut wherever we like. Here the fold must be made exactly at the length of the second system, otherwise rows and columns lose their meaning.

## The guided experiment {#esperimento}

::: previsione Creation of a bound state
From $(1,0,0,0)$ we apply $H$ to the first system and then a gate that swaps the states of the second when the first is in its second state. The final list is $\tfrac1{\sqrt2}(1,0,0,1)$. Is it a product?
( ) Yes, because we started from a product.
( ) Yes, of $\tfrac1{\sqrt2}(1,1)$ with itself.
(x) No.
( ) It depends on the phase.
>>> esito
Folded, the list is $\tfrac1{\sqrt2}\begin{pmatrix}1&0\\0&1\end{pmatrix}$, with determinant $\tfrac12$: the two rows are not proportional. The product of $\tfrac1{\sqrt2}(1,1)$ with itself would be $\tfrac12(1,1,1,1)$. The second gate links the two systems, and a product at the input can come out entangled.
:::

::: laboratorio circuiti
{"qubit":2,"porte":"H 1; CNOT 1 0","esempi":false,"strumenti":["ampiezze"]}
---
Advance one gate at a time and mentally fold the four bars into a two by two table. After which gate do the rows cease to be proportional? Then add a gate on a single wire and check whether the answer changes.
:::

After $H$ the table is $\tfrac1{\sqrt2}\begin{pmatrix}1&0\\1&0\end{pmatrix}$, a product; after the second gate it no longer is. No gate on a single wire can repair this: it acts on the rows or on the columns with an invertible matrix, and the rank of the table stays $2$. To undo the link we need another gate that touches both wires. It is a property of algebra, and in physics it is called **entanglement**.

## The formalism {#formalismo}

We count the states from zero. If the first system has $m$ states and the second $n$, cell $(i,j)$ of the table occupies place $k=i\cdot n+j$ in the list. Conversely, $i$ and $j$ are the quotient and the remainder of the division of $k$ by $n$.

::: legge Action on the table of coefficients
Let $C$ be the $m\times n$ table of the list $\vect{c}$. The table of $(A\otimes B)\vect{c}$ is $A\,C\,B^{\mathsf T}$.
:::

::: lettura Rows on one side, columns on the other
{"w":430,"h":226,"items":[{"t":"rect","vuoto":true,"p":[30,30,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[48.0,53],"s":"c₀₀","size":15,"i":true,"c":"ax"},{"t":"rect","vuoto":true,"p":[70,30,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[88.0,53],"s":"c₀₁","size":15,"i":true,"c":"ax"},{"t":"rect","vuoto":true,"p":[110,30,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[128.0,53],"s":"c₁₀","size":15,"i":true,"c":"ax"},{"t":"rect","vuoto":true,"p":[150,30,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[168.0,53],"s":"c₁₁","size":15,"i":true,"c":"ax"},{"t":"arrow","p":[110,76,110,108],"c":"muted","w":2.4},{"t":"text","p":[136,96],"s":"fold","size":14,"c":"muted","a":"start"},{"t":"rect","vuoto":true,"p":[74,120,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[92.0,143],"s":"c₀₀","size":15,"i":true,"c":"ax"},{"t":"rect","vuoto":true,"p":[114,120,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[132.0,143],"s":"c₀₁","size":15,"i":true,"c":"ax"},{"t":"rect","vuoto":true,"p":[74,158,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[92.0,181],"s":"c₁₀","size":15,"i":true,"c":"ax"},{"t":"rect","vuoto":true,"p":[114,158,36,34],"c":"accent","r":5,"parte":"c"},{"t":"text","p":[132.0,181],"s":"c₁₁","size":15,"i":true,"c":"ax"},{"t":"arrow","p":[40,124,40,190],"c":"force","w":3,"parte":"a"},{"t":"text","p":[22,162],"s":"A","size":19,"i":true,"c":"force","parte":"a"},{"t":"arrow","p":[76,210,150,210],"c":"force2","w":3,"parte":"b"},{"t":"text","p":[168,216],"s":"B","size":19,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[232,52],"s":"the list, with two indices","size":14,"c":"muted","a":"start"},{"t":"text","p":[232,142],"s":"A combines the rows","size":15,"c":"force","a":"start","parte":"a"},{"t":"text","p":[232,178],"s":"B combines the columns","size":15,"c":"force2","a":"start","parte":"b"}]}
---
$$(\parte{a}{A}\otimes\parte{b}{B})\,\parte{c}{\vect{c}}\quad\longleftrightarrow\quad \parte{a}{A}\;\parte{c}{C}\;\parte{b}{B}^{\mathsf T}$$

[c] $\vect{c},\,C$ : the same numbers: in a row or folded into a table
[a] $A$ : it acts on the first system, so it combines the rows
[b] $B$ : it acts on the second, so it combines the columns
:::

With $B=I$ it is enough to calculate $AC$: we apply $A$ to each column separately. The large matrix disappears from the calculation.

| For $n$ two-state systems | With the whole matrix | With the fold |
|---|---|---|
| numbers to store | $4^n$ | $2^n$ |
| multiplications for a gate on one system | $4^n$ | $2\cdot2^n$ |
| with $n=20$ | a thousand billion | two million |

**Recognising a product.** We follow four steps.

1. Fold the list at the length of the second system.
2. See whether all the rows are multiples of a single row.
3. If they are, that row is $\vect{b}$ and the multiples form $\vect{a}$: the list is $\vect{a}\otimes\vect{b}$.
4. If they are not, decompose the table into singular values.

::: legge Schmidt decomposition
Every vector $\vect{c}$ of a composite system can be written $\vect{c}=\sum_{k=1}^{r}\sigma_k\,\vect{u}_k\otimes\vect{w}_k$, with $\sigma_1\ge\dots\ge\sigma_r>0$, the $\vect{u}_k$ orthonormal to one another and the $\vect{w}_k$ orthonormal to one another. The number $r$ is the rank of the table, and $\vect{c}$ is a product exactly when $r=1$. If $\lVert\vect{c}\rVert=1$, then $\sum\sigma_k^2=1$.
:::

::: approfondimento Entanglement entropy
The rank says whether two systems are linked, the values $\sigma_k$ say how much. With $\sigma_1^2=0.999$ and $\sigma_2^2=0.001$ the state is almost a product; with $\sigma_1^2=\sigma_2^2=\tfrac12$ the link is the strongest possible between two two-state systems. The numbers $\sigma_k^2$ add up to $1$ and behave like probabilities, so their spread can be measured with entropy, the same one used for information. The programs that simulate matter exploit this fact: they cut a long chain of particles in two, keep only the largest $\sigma_k$, and describe with few numbers states that would otherwise require more of them than there are atoms on Earth.
:::

## The proofs {#dimostrazione}

**The rule of the table.** Element $(i,j)$ of $(A\otimes B)\vect{c}$ is $\sum_{k,l}a_{ik}b_{jl}c_{kl}$, because the element of $A\otimes B$ linking cell $(k,l)$ to cell $(i,j)$ is $a_{ik}b_{jl}$. Reordering, $\sum_{k,l}a_{ik}\,c_{kl}\,(B^{\mathsf T})_{lj}=(ACB^{\mathsf T})_{ij}$. $\square$

**The Schmidt decomposition.** We write the singular value decomposition of the table, in the complex version: $C=\sum_k\sigma_k\vect{u}_k\vect{v}_k^\dagger$. Element $(i,j)$ is $\sum_k\sigma_k(\vect{u}_k)_i\overline{(\vect{v}_k)_j}$. Setting $\vect{w}_k=\overline{\vect{v}_k}$, this is element $(i,j)$ of $\sum_k\sigma_k\,\vect{u}_k\otimes\vect{w}_k$, and conjugating all the components preserves orthonormality. The sum of the squared moduli of $C$ is $\sum\sigma_k^2=\lVert\vect{c}\rVert^2$. $\square$

**Local actions preserve the $\sigma_k$.** If $A$ and $B$ are unitary, $ACB^{\mathsf T}=\sum_k\sigma_k(A\vect{u}_k)(B\vect{w}_k)^{\mathsf T}$, with vectors still orthonormal: the same singular values. The link between two systems therefore stays unchanged, whatever is done to each separately. $\square$

## Worked examples {#esempi}

::: esempio Factorisation of a list of four numbers
Is the list $(0.36;\;0.48;\;0.48;\;0.64)$ a product of two lists of two?

**The fold.** $\begin{pmatrix}0.36&0.48\\0.48&0.64\end{pmatrix}$. The second row is $\tfrac43$ of the first.

**The factors.** $\vect{b}$ proportional to $(3,4)$, $\vect{a}$ proportional to $\left(1,\tfrac43\right)$, that is also to $(3,4)$. With length one: $(0.6;\;0.8)\otimes(0.6;\;0.8)$.
:::

::: esempio Dependence on the choice of the dimensions
$\vect{c}=(1,2,2,4,3,6)$ describes two systems. Is it a product if the first has $3$ states and the second $2$? And if the first has $2$ and the second $3$?

**Three by two.** $\begin{pmatrix}1&2\\2&4\\3&6\end{pmatrix}$: proportional rows. $\vect{c}=(1,2,3)\otimes(1,2)$.

**Two by three.** $\begin{pmatrix}1&2&2\\4&3&6\end{pmatrix}$: rows with ratios $4,\tfrac32,3$. No product.

**The reading.** Being a product concerns the list **together with** the division into systems. The same row of numbers can describe two independent parts or two linked parts, depending on where the border is drawn.
:::

::: esempio Schmidt decomposition of a maximally bound state
Find the Schmidt decomposition of $\vect{c}=\tfrac12(1,1,1,-1)$.

**The table.** $C=\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, with orthogonal rows and $C^{\mathsf T}C=\tfrac12I$.

**The values.** $\sigma_1=\sigma_2=\tfrac1{\sqrt2}$: the greatest link, as for $\tfrac1{\sqrt2}(1,0,0,1)$.

**The writing.** Taking $\vect{u}_1=(1,0)$ and $\vect{u}_2=(0,1)$: $\vect{c}=\tfrac1{\sqrt2}(1,0)\otimes\tfrac{(1,1)}{\sqrt2}+\tfrac1{\sqrt2}(0,1)\otimes\tfrac{(1,-1)}{\sqrt2}$. The two states mentioned differ by an $H$ gate on the second system, a local action: this is why the values coincide.
:::

```python A gate on one system, without the large matrix
from math import sqrt

H = [[1 / sqrt(2), 1 / sqrt(2)], [1 / sqrt(2), -1 / sqrt(2)]]
I = [[1, 0], [0, 1]]
count = 0

def kron(A, B):
    return [[a * b for a in ra for b in rb] for ra in A for rb in B]

def whole(A, k, n, c):
    global count
    M = [[1]]
    for q in range(n):
        M = kron(M, A if q == k else I)
    count += len(M) ** 2
    return [sum(a * x for a, x in zip(r, c)) for r in M]

def folded(A, k, n, c):
    global count
    step = 2 ** (n - 1 - k)               # distance between the two numbers that talk to each other
    c = list(c)
    for i in range(2 ** n):
        if (i // step) % 2 == 0:
            x, y = c[i], c[i + step]
            c[i], c[i + step] = A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y
            count += 4
    return c

for n in (2, 5, 8):
    c = [1.0] + [0.0] * (2 ** n - 1)
    d, costs = list(c), []
    for method in (whole, folded):
        v, count = list(c), 0
        for k in range(n):                            # H on every system
            v = method(H, k, n, v)
        costs.append((count, [round(x, 9) for x in v]))
    print(n, costs[0][1] == costs[1][1], costs[0][0], costs[1][0], costs[1][1][-1])
>>> uscita
2 True 32 16 0.5
5 True 5120 320 0.176776695
8 True 524288 4096 0.0625
```

## Common mistakes {#errori}

::: errore Wrong row length
The length of each row is the number of states of the **second** system. With equal systems the mistake goes unnoticed; with different systems it ruins everything, as in the example of the six numbers.
:::

::: errore Conjugation in place of transposition
In the rule $ACB^{\mathsf T}$ the plain transpose appears. With complex numbers, using $B^\dagger$ means applying the matrix $\bar B$ to the second system.
:::

::: errore Independence inferred from the zeros
$\tfrac1{\sqrt2}(1,0,0,1)$ has two zeros and is strongly linked; $(0,0,5,-5)$ has two and is a product. What counts is the arrangement in the table.
:::

## Exercises {#esercizi}

::: esercizio Correspondence between indices and position [base]
The first system has $4$ states, the second $5$. Where in the list is cell $(2,3)$? Which cell occupies place $17$? We count from zero.
>>> soluzione
**The place.** $2\cdot5+3=13$.
---
**The cell.** $17=3\cdot5+2$: row $3$, column $2$.
:::

::: esercizio Application of $X\otimes H$ to a table [base]
Calculate $(X\otimes H)\vect{c}$ for $\vect{c}=(1,1,2,0)$, using the table.
>>> soluzione
**The table.** $C=\begin{pmatrix}1&1\\2&0\end{pmatrix}$.
---
**The rows.** $X$ swaps them: $\begin{pmatrix}2&0\\1&1\end{pmatrix}$.
---
**The columns.** $H$ on each row: $\tfrac1{\sqrt2}\begin{pmatrix}2&2\\2&0\end{pmatrix}$, that is $\sqrt2\,(1,1,1,0)$.
:::

::: esercizio Recognition of product lists [medio]
Which of these lists are products of two two-state systems: $(1,i,i,-1)$; $(1,i,-i,1)$; $(1,i,i,1)$?
>>> soluzione
**The first.** $1\cdot(-1)=-1$ and $i\cdot i=-1$: yes. The second row is $i$ times the first, so $(1,i)\otimes(1,i)$.
---
**The second.** $1\cdot1=1$ and $i\cdot(-i)=1$: yes. The second row is $-i$ times the first: $(1,-i)\otimes(1,i)$.
---
**The third.** $1$ and $i\cdot i=-1$: no.
:::

::: esercizio Different Schmidt values [medio]
Find the Schmidt values of $\vect{c}=\tfrac1{\sqrt{50}}(3,0,4,5)$. Is the link strong or weak?
>>> soluzione
**The table.** $\tfrac1{\sqrt{50}}\begin{pmatrix}3&0\\4&5\end{pmatrix}$, the matrix already decomposed in the previous station.
---
**The values.** $\tfrac{3\sqrt5}{\sqrt{50}}=\tfrac3{\sqrt{10}}$ and $\tfrac{\sqrt5}{\sqrt{50}}=\tfrac1{\sqrt{10}}$. The squares are $0.9$ and $0.1$, with sum $1$.
---
**The judgement.** The link exists and is far from the maximum, which would require $0.5$ and $0.5$. The state resembles the product of the first layer, which explains nine tenths of it.
:::

::: esercizio Swap gate and transposition [avanzato]
The swap gate $S$ sends $\vect{a}\otimes\vect{b}$ to $\vect{b}\otimes\vect{a}$. What does it do to the table? Find its eigenvalues on two two-state systems, with the dimensions of the eigenspaces.
>>> soluzione
**The table.** $a_ib_j$ goes to place $(j,i)$: $C$ becomes $C^{\mathsf T}$, and by linearity this holds for every table.
---
**The eigenvalues.** Applied twice it gives the identity, so $\lambda=\pm1$.
---
**The eigenspaces.** $C^{\mathsf T}=C$: symmetric matrices, dimension $3$. $C^{\mathsf T}=-C$: multiples of $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, dimension $1$.
---
**The meaning.** The antisymmetric state $\tfrac1{\sqrt2}(0,1,-1,0)$ is unique, and is linked as strongly as possible. In physics it describes two electrons with opposite spins in the same orbital.
:::

## Did you get it? {#domande}

::: domanda Invariance of the Schmidt values
Two systems are in a state with two non-zero Schmidt values. A unitary gate is applied only to the first. Can the state become a product?
( ) Yes, choosing the suitable gate. | Any unitary on the first combines the rows preserving the rank.
(x) No. | The Schmidt values stay the same under every local unitary action.
( ) Yes, but only with the $H$ gate. | $H$ is a unitary matrix like the others.
:::

::: domanda Cost of a local gate
A gate is applied to one two-state system, inside a set of thirty. How many pairs of numbers are modified?
( ) Only one. | The touched system is one, and its action is repeated for every state of the others.
( ) Thirty. | The numbers of the list are $2^{30}$, many more.
(x) $2^{29}$ | Every pair joins two cells that differ only in the state of that system.
:::

::: domanda Proportional rows and factorisation
In the table of a state the second row is $i$ times the first, which is non-zero. What do we conclude?
(x) It is a product, with first factor proportional to $(1,i)$. | $c_{2j}=i\,c_{1j}$: the first row is $\vect{b}$ and the multiples give $\vect{a}$.
( ) It is entangled, because a complex number appears. | Complex numbers are allowed as multiples.
( ) It is a product, with second factor proportional to $(1,i)$. | The multiples of the rows belong to the first system.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Cell $(i,j)$ is at place $i\cdot n+j$: the list is a table read by rows.
- $(A\otimes B)\vect{c}$ corresponds to $ACB^{\mathsf T}$, and the large matrix is avoided.
- It is a product when the table has rank $1$.
- The Schmidt decomposition is the singular value decomposition of the table, and measures the link.
- Separate actions on the two systems leave the link unchanged.
:::

**Before this lesson**: [Hermitian product and unitary matrices](unit:spazi-complessi-e-prodotto-tensoriale-2) and [Factorisation and low-rank approximation](unit:decomposizione-ai-valori-singolari-2).

**After this lesson**: [Qubit registers and the Hadamard gate](unit:spazi-complessi-e-prodotto-tensoriale-4).

**Further reading**: M. Nielsen and I. Chuang, *Quantum Computation and Quantum Information*, the section on the Schmidt decomposition; G. Golub and C. Van Loan, *Matrix Computations*, on the Kronecker product.
