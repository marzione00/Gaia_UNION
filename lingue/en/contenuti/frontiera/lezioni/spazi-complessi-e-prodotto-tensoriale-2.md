---
unit: spazi-complessi-e-prodotto-tensoriale-2
titolo: Hermitian product and unitary matrices
sottotitolo: Angles in complex spaces, and separate actions on two systems
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Length of a complex vector
In the plane the length of $(x,y)$ is $\sqrt{x^2+y^2}$. With complex numbers the same formula applied to $(1,i)$ gives $\sqrt{1+i^2}=0$: a non-zero vector would have zero length, and would be perpendicular to itself. How should lengths and angles be measured so that they make sense again?
:::

The correction is small and brings many consequences with it: one of the two vectors must be conjugated. In this way each component contributes $\bar z z=|z|^2$, which is real and never negative. In place of symmetric and orthogonal matrices their complex versions appear, and the spectral theorem remains true. It then remains to understand how two transformations act on two joined systems: matrices need a tensor product too.

## The idea in words {#idea}

::: idea Conjugate to measure, ignore each other to compose
To measure the length of a complex arrow we multiply the number by its mirror image, and the angle disappears. The transformations that preserve these lengths are the unitary ones: they rotate without losing anything, and are undone by the conjugate transpose. When two systems are joined and a transformation touches only the first, each group of numbers of the second is carried along intact, like the passengers of a train going round a bend.
:::

A projector shows a film while someone in the room dims the lights. The two actions concern different things, can be performed in any order, and the result is the same. The tensor product of two matrices describes exactly two actions that ignore each other.

The analogy has two limits.

- The projection and the lights are seen separately. In a composite system with entangled states an action on one part changes the description of the whole pair.
- In the room every possible action concerns the film or the lights. For two joined systems there are transformations that involve them together, and they are the most interesting.

## The guided experiment {#esperimento}

::: previsione Operation on one of two systems
Two two-state systems start from $(1,0)\otimes(1,0)=(1,0,0,0)$. On the first acts $H=\tfrac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, on the second nothing. Which list do we obtain?
( ) $\tfrac1{\sqrt2}(1,1,0,0)$
(x) $\tfrac1{\sqrt2}(1,0,1,0)$
( ) $\tfrac12(1,1,1,1)$
( ) $(1,0,0,0)$, because half of the system is still.
>>> esito
$H(1,0)=\tfrac1{\sqrt2}(1,1)$, so the result is $\tfrac1{\sqrt2}(1,1)\otimes(1,0)=\tfrac1{\sqrt2}(1,0,1,0)$. The second system stays in $(1,0)$: the non-zero cells are the first and the third, those in which the second is in its first state. The first answer would be the right one if $H$ acted on the second.
:::

::: laboratorio circuiti
{"qubit":2,"porte":"H 1; H 0","esempi":false,"strumenti":["ampiezze"]}
---
The top wire is the first factor. Advance one gate at a time and check the prediction. Then remove the two gates, put them back in the opposite order and verify that the final result is the same.
:::

The order is irrelevant because the two gates touch different systems: $(H\otimes I)(I\otimes H)$ and $(I\otimes H)(H\otimes I)$ are both equal to $H\otimes H$. The fact seems obvious and carries considerable weight: in a quantum computer the gates that act on different wires can be performed at the same instant. The length of the list, instead, stays $1$ at every step. The four bars change, the sum of their squares does not, and this is the sign that every gate is unitary.

## The formalism {#formalismo}

::: definizione Hermitian product
For $\vect{u},\vect{v}$ in $\mathbb{C}^n$ the **Hermitian product** is $\langle\vect{u},\vect{v}\rangle=\bar u_1v_1+\dots+\bar u_nv_n$. The length is $\lVert\vect{v}\rVert=\sqrt{\langle\vect{v},\vect{v}\rangle}=\sqrt{|v_1|^2+\dots+|v_n|^2}$, and two vectors are orthogonal if their product is zero.
:::

The order matters: $\langle\vect{v},\vect{u}\rangle=\overline{\langle\vect{u},\vect{v}\rangle}$. Here the first vector is conjugated, as is done in physics; some mathematics texts conjugate the second.

The **conjugate transpose** of a matrix, written $A^\dagger$ and also called the **adjoint**, is obtained by swapping rows and columns and conjugating every element. We have $\langle\vect{u},A\vect{v}\rangle=\langle A^\dagger\vect{u},\vect{v}\rangle$ and $(AB)^\dagger=B^\dagger A^\dagger$.

| With real numbers | With complex numbers | What it guarantees |
|---|---|---|
| transpose $A^{\mathsf T}$ | adjoint $A^\dagger$ | moves $A$ from one factor to the other |
| symmetric, $A^{\mathsf T}=A$ | **Hermitian**, $A^\dagger=A$ | real eigenvalues, orthonormal basis of eigenvectors |
| orthogonal, $Q^{\mathsf T}Q=I$ | **unitary**, $U^\dagger U=I$ | preserves lengths and products |

In quantum mechanics the Hermitian ones are the measurable quantities, and the possible results are their eigenvalues, which are real. The unitary ones are the changes in time, which preserve the sum of the probabilities.

::: definizione Tensor product of matrices
Let $A$ be of size $m\times n$ and $B$ of size $p\times q$. The **tensor product** (or Kronecker product) $A\otimes B$ is the $mp\times nq$ matrix obtained by replacing every element $a_{ij}$ with the block $a_{ij}B$.
:::

::: lettura A copy of $B$ in every cell of $A$
{"w":420,"h":218,"items":[{"t":"rect","vuoto":true,"p":[18,74,68,68],"c":"force","r":6,"parte":"a"},{"t":"text","p":[35.0,97.0],"s":"a","size":17,"i":true,"c":"force","parte":"a"},{"t":"text","p":[69.0,97.0],"s":"b","size":17,"i":true,"c":"force","parte":"a"},{"t":"text","p":[35.0,131.0],"s":"c","size":17,"i":true,"c":"force","parte":"a"},{"t":"text","p":[69.0,131.0],"s":"d","size":17,"i":true,"c":"force","parte":"a"},{"t":"text","p":[104,114],"s":"⊗","size":22,"c":"ax"},{"t":"rect","vuoto":true,"p":[122,86,44,44],"c":"force2","r":6,"parte":"b"},{"t":"text","p":[144,115],"s":"B","size":21,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[190,115],"s":"=","size":22,"c":"ax"},{"t":"rect","vuoto":true,"p":[214,14,90,90],"c":"force2","r":6,"parte":"b"},{"t":"line","p":[259,14,259,104],"c":"muted","w":1},{"t":"line","p":[214,59,304,59],"c":"muted","w":1},{"t":"rect","vuoto":true,"p":[238,43,42,32],"c":"force2","r":6,"parte":"b"},{"t":"text","p":[251,65],"s":"a","size":19,"i":true,"c":"force","parte":"a"},{"t":"text","p":[267,65],"s":"B","size":19,"i":true,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[310,14,90,90],"c":"force2","r":6,"parte":"b"},{"t":"line","p":[355,14,355,104],"c":"muted","w":1},{"t":"line","p":[310,59,400,59],"c":"muted","w":1},{"t":"rect","vuoto":true,"p":[334,43,42,32],"c":"force2","r":6,"parte":"b"},{"t":"text","p":[347,65],"s":"b","size":19,"i":true,"c":"force","parte":"a"},{"t":"text","p":[363,65],"s":"B","size":19,"i":true,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[214,110,90,90],"c":"force2","r":6,"parte":"b"},{"t":"line","p":[259,110,259,200],"c":"muted","w":1},{"t":"line","p":[214,155,304,155],"c":"muted","w":1},{"t":"rect","vuoto":true,"p":[238,139,42,32],"c":"force2","r":6,"parte":"b"},{"t":"text","p":[251,161],"s":"c","size":19,"i":true,"c":"force","parte":"a"},{"t":"text","p":[267,161],"s":"B","size":19,"i":true,"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[310,110,90,90],"c":"force2","r":6,"parte":"b"},{"t":"line","p":[355,110,355,200],"c":"muted","w":1},{"t":"line","p":[310,155,400,155],"c":"muted","w":1},{"t":"rect","vuoto":true,"p":[334,139,42,32],"c":"force2","r":6,"parte":"b"},{"t":"text","p":[347,161],"s":"d","size":19,"i":true,"c":"force","parte":"a"},{"t":"text","p":[363,161],"s":"B","size":19,"i":true,"c":"force2","parte":"b"}]}
---
$$\begin{pmatrix}\parte{a}{a}&\parte{a}{b}\\\parte{a}{c}&\parte{a}{d}\end{pmatrix}\otimes\parte{b}{B}=\begin{pmatrix}\parte{a}{a}\,\parte{b}{B}&\parte{a}{b}\,\parte{b}{B}\\\parte{a}{c}\,\parte{b}{B}&\parte{a}{d}\,\parte{b}{B}\end{pmatrix}$$

[a] $a,b,c,d$ : the matrix acting on the first system: it decides how the blocks are mixed
[b] $B$ : the one acting on the second: it works inside each block
:::

::: legge Mixed-product rule
When the sizes allow the products, $(A\otimes B)(C\otimes D)=(AC)\otimes(BD)$. In particular $(A\otimes B)(\vect{a}\otimes\vect{b})=(A\vect{a})\otimes(B\vect{b})$. Moreover $(A\otimes B)^\dagger=A^\dagger\otimes B^\dagger$, and $\langle\vect{a}\otimes\vect{b},\,\vect{c}\otimes\vect{d}\rangle=\langle\vect{a},\vect{c}\rangle\langle\vect{b},\vect{d}\rangle$. The first equality is the **mixed-product rule**.
:::

It follows that the tensor product of two unitary matrices is unitary, that of two Hermitian ones is Hermitian, and the eigenvalues of $A\otimes B$ are all the products $\lambda_i\mu_j$.

::: approfondimento Reversibility of unitary matrices
From $U^\dagger U=I$ it follows that every unitary matrix has an inverse, and that the inverse is obtained without effort. A quantum circuit before the measurement can therefore be run backwards, gate by gate. The circuits of ordinary computers behave differently: the AND gate receives two bits and returns one, and from the result $0$ it is impossible to trace back the inputs. To perform an ordinary calculation with unitary gates the inputs are kept beside the result, using a few extra wires. This bookkeeping appears in every quantum algorithm, and it all arises from a property of linear algebra.
:::

## The proofs {#dimostrazione}

**Unitary matrices preserve the Hermitian product.** $\langle U\vect{u},U\vect{v}\rangle=\langle U^\dagger U\vect{u},\vect{v}\rangle=\langle\vect{u},\vect{v}\rangle$. With $\vect{u}=\vect{v}$ lengths are preserved. $\square$

**Hermitian matrices have real eigenvalues.** Let $A\vect{v}=\lambda\vect{v}$ with $\vect{v}\neq\vect{0}$. Then $\lambda\lVert\vect{v}\rVert^2=\langle\vect{v},A\vect{v}\rangle=\langle A\vect{v},\vect{v}\rangle=\bar\lambda\lVert\vect{v}\rVert^2$, because the first factor is conjugated. Hence $\lambda=\bar\lambda$. For different eigenvalues, $\mu\langle\vect{u},\vect{v}\rangle=\langle\vect{u},A\vect{v}\rangle=\langle A\vect{u},\vect{v}\rangle=\lambda\langle\vect{u},\vect{v}\rangle$ gives $\langle\vect{u},\vect{v}\rangle=0$. The existence of the basis is proved as in the real case, going down one dimension at a time: the first eigenvector is guaranteed by the characteristic polynomial, which in the complex numbers always has a root. $\square$

**The product rule.** Block $(i,j)$ of $(A\otimes B)(C\otimes D)$ is $\sum_k(a_{ik}B)(c_{kj}D)=\left(\sum_ka_{ik}c_{kj}\right)BD=(AC)_{ij}\,BD$, which is block $(i,j)$ of $(AC)\otimes(BD)$. The other equalities are special cases, with vectors seen as matrices with one column. $\square$

## Worked examples {#esempi}

::: esempio Lengths and products of complex vectors
For $\vect{u}=(1,i)$ and $\vect{v}=(1,-i)$ calculate lengths and product.

**The lengths.** $|1|^2+|i|^2=2$: both have length $\sqrt2$.

**The product.** $\bar1\cdot1+\bar i\cdot(-i)=1+(-i)(-i)=1-1=0$: they are orthogonal.

**The meaning.** Divided by $\sqrt2$ they form an orthonormal basis of $\mathbb{C}^2$. They describe, for example, the two circular polarisations of light.
:::

::: esempio Diagonalisation of a Hermitian matrix
Find eigenvalues and eigenvectors of $A=\begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}$.

**It is Hermitian.** The diagonal is real, and $\overline{1-i}=1+i$.

**The eigenvalues.** Trace $5$, determinant $6-(1-i)(1+i)=6-2=4$: $\lambda^2-5\lambda+4=0$, that is $1$ and $4$. Real, as promised.

**The eigenvectors.** For $4$: $-2x+(1-i)y=0$, for example $(1-i,\;2)$. For $1$: $x+(1-i)y=0$, for example $(1-i,\;-1)$. Their product is $\overline{(1-i)}(1-i)+2\cdot(-1)=2-2=0$.
:::

::: esempio Kronecker products with $X$
Write $X\otimes I$, $I\otimes X$ and $X\otimes X$, with $X=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, and say what they do to the list $(a,b,c,d)$.

**The matrices.** $\begin{pmatrix}0&0&1&0\\0&0&0&1\\1&0&0&0\\0&1&0&0\end{pmatrix}$, $\begin{pmatrix}0&1&0&0\\1&0&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix}$, $\begin{pmatrix}0&0&0&1\\0&0&1&0\\0&1&0&0\\1&0&0&0\end{pmatrix}$.

**The actions.** The first swaps the two halves: $(c,d,a,b)$. The second swaps the neighbours inside each half: $(b,a,d,c)$. The third does both: $(d,c,b,a)$, the list reversed.

**The rule in action.** $(X\otimes I)(I\otimes X)=X\otimes X$, and reversing the order of the two factors the result is the same.
:::

## Common mistakes {#errori}

::: errore Omission of the conjugate
Without conjugating, $(1,i)$ would turn out perpendicular to itself. The warning sign is a squared length that is zero, negative or complex.
:::

::: errore Transposition without conjugation
For $U=\begin{pmatrix}1&0\\0&i\end{pmatrix}$ the transpose is $U$ itself, and $UU=\begin{pmatrix}1&0\\0&-1\end{pmatrix}\neq I$. The inverse is $U^\dagger=\begin{pmatrix}1&0\\0&-i\end{pmatrix}$.
:::

::: errore Non-factorisable composite matrices
$\begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix}$ is unitary and has blocks $I$ and $X$ on the diagonal. If it were $A\otimes B$, the two blocks would be multiples of the same $B$, and $I$ and $X$ are not. It is a gate that relates the two systems.
:::

## Exercises {#esercizi}

::: esercizio Computation of Hermitian products [base]
Calculate $\langle\vect{u},\vect{v}\rangle$, $\langle\vect{v},\vect{u}\rangle$ and the lengths for $\vect{u}=(1+i,\;2)$ and $\vect{v}=(i,\;1-i)$.
>>> soluzione
**The first.** $(1-i)\,i+2(1-i)=i+1+2-2i=3-i$.
---
**The second.** The conjugate: $3+i$.
---
**The lengths.** $\sqrt{2+4}=\sqrt6$ and $\sqrt{1+2}=\sqrt3$. Check with Cauchy-Schwarz: $\sqrt{10}\le\sqrt{18}$.
:::

::: esercizio Unitarity check [base]
Which are unitary: $\tfrac1{\sqrt2}\begin{pmatrix}1&i\\i&1\end{pmatrix}$; $\begin{pmatrix}1&i\\i&1\end{pmatrix}$; $\begin{pmatrix}0&-i\\i&0\end{pmatrix}$?
>>> soluzione
**The first.** Columns of length $1$, product $\tfrac12(\bar1\cdot i+\bar i\cdot1)=\tfrac12(i-i)=0$: yes.
---
**The second.** Columns orthogonal and of length $\sqrt2$: no.
---
**The third.** Yes, and it is Hermitian too. It is the Pauli matrix $Y$, with eigenvalues $1$ and $-1$.
:::

::: esercizio Kronecker product of two matrices [medio]
Calculate $\begin{pmatrix}1&2\\0&1\end{pmatrix}\otimes\begin{pmatrix}0&1\\1&1\end{pmatrix}$ and verify the rule on $(1,1)\otimes(1,0)$.
>>> soluzione
**The blocks.** $\begin{pmatrix}0&1&0&2\\1&1&2&2\\0&0&0&1\\0&0&1&1\end{pmatrix}$.
---
**Directly.** $(1,1)\otimes(1,0)=(1,0,1,0)$, and the matrix gives $(0,3,0,1)$.
---
**With the rule.** $A(1,1)=(3,1)$ and $B(1,0)=(0,1)$: $(3,1)\otimes(0,1)=(0,3,0,1)$.
:::

::: esercizio Eigenvalues of a Kronecker product [medio]
$A$ has eigenvalues $1$ and $-1$, $B$ has eigenvalues $2$ and $3$. Find those of $A\otimes B$ and those of $A\otimes I+I\otimes B$.
>>> soluzione
**The product.** On $\vect{a}\otimes\vect{b}$, with $\vect{a}$ and $\vect{b}$ eigenvectors, we get $\lambda\mu$: $2,\,3,\,-2,\,-3$.
---
**The sum.** On the same vectors $\lambda+\mu$: $3,\,4,\,1,\,2$.
---
**The meaning.** The energy of two systems that ignore each other is the sum of the energies, and the matrix that describes it is of the second type.
:::

::: esercizio Eigenvalues of unitary matrices [avanzato]
Prove that the eigenvalues of a unitary matrix have modulus $1$, and find all the matrices that are both Hermitian and unitary.
>>> soluzione
**The modulus.** If $U\vect{v}=\lambda\vect{v}$, then $\lVert\vect{v}\rVert=\lVert U\vect{v}\rVert=|\lambda|\lVert\vect{v}\rVert$, so $|\lambda|=1$.
---
**Both.** The eigenvalues are real and of modulus $1$: only $1$ and $-1$.
---
**The form.** If $P$ is the projection onto the space of eigenvalue $1$, the one onto the other is $I-P$, and the matrix is $P-(I-P)=2P-I$.
---
**The meaning.** They are reflections: they leave a subspace still and reverse its complement. Applying them twice gives $I$. $X$, $Y$, $Z$ and $H$ are of this type, and so is the key operation of Grover's algorithm.
:::

## Did you get it? {#domande}

::: domanda Invariance under a global phase
We replace $\vect{v}$ with $e^{i\theta}\vect{v}$. What happens to $\lVert\vect{v}\rVert$ and to $\langle\vect{u},\vect{v}\rangle$?
( ) Both change. | The length uses $|e^{i\theta}|^2=1$, and stays the same.
(x) The length stays the same, the product rotates by $\theta$. | $\langle\vect{u},e^{i\theta}\vect{v}\rangle=e^{i\theta}\langle\vect{u},\vect{v}\rangle$: the modulus stays the same.
( ) Both stay the same. | The product is a complex number, and its phase changes.
:::

::: domanda Operation on the second system
Which matrix applies $B$ to the second of two systems and leaves the first still?
( ) $B\otimes I$ | It acts on the first: the left factor belongs to the first system.
(x) $I\otimes B$ | It has two copies of $B$ on the diagonal, one for each state of the first.
( ) $I+B$ | It is a matrix of the space of a single system, of too small a size.
:::

::: domanda Diagonal entries of a Hermitian matrix
On the diagonal of a matrix we find $2+i$. Can it be Hermitian?
(x) No. | An element on the diagonal stays in its place under transposition, so it must equal its own conjugate.
( ) Yes, if $2-i$ appears elsewhere. | Conjugate pairs concern places $(i,j)$ and $(j,i)$; on the diagonal the two places coincide.
( ) Yes, if the eigenvalues are real. | The definition looks at the elements, and here it is already violated.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The Hermitian product conjugates the first factor, and lengths are again real and positive.
- Hermitian: $A^\dagger=A$, real eigenvalues. Unitary: $U^\dagger U=I$, preserves lengths and angles.
- $A\otimes B$ is built by placing a copy of $B$ in every cell of $A$.
- $(A\otimes B)(C\otimes D)=(AC)\otimes(BD)$: actions on different systems ignore each other.
- Some unitary matrices link the two systems and escape the form $A\otimes B$.
:::

**Before this lesson**: [Complex numbers and the tensor product](unit:spazi-complessi-e-prodotto-tensoriale-1) and [The spectral theorem](unit:teorema-spettrale-e-forme-quadratiche-2).

**After this lesson**: [Factorisation and the Schmidt decomposition](unit:spazi-complessi-e-prodotto-tensoriale-3).

**Further reading**: P. Halmos, *Finite-Dimensional Vector Spaces*, the sections on tensor products; S. Axler, *Linear Algebra Done Right*, the chapter on self-adjoint operators.
