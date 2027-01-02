---
unit: matrici-e-determinanti-2
titolo: Product, inverse, determinant
sottotitolo: The rules of matrix calculation and when we can go back
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Matrix equation and inverse
With numbers the equation $5x=20$ is solved by dividing by $5$. A linear system has the same look, $A\vect{x}=\vect{b}$. Can we “divide by $A$”? Which rules of the algebra of numbers remain true for matrices, and which fall?
:::

Dividing by $5$ means multiplying by $\tfrac15$, the number that multiplied by $5$ gives $1$. The question thus becomes whether there is a matrix that, multiplied by $A$, gives the identity matrix. With zero division is impossible, and with matrices the exception widens: there are non-zero matrices that no other can bring back to the identity.

## The idea in words {#idea}

::: idea We can go back if nothing has been lost
The inverse of a matrix is the action that undoes it. It exists when different points end up in different places, so that from the result we can trace back to the start. If the matrix flattens space onto something smaller, two starting points arrive at the same place and the information is lost. The determinant measures the volume that remains: when it is zero, going back is impossible.
:::

Think of a message in code. A substitution that assigns different symbols to different letters can be deciphered; one that assigns the same symbol to *a* and to *e* confuses “bat” and “bet” forever.

The analogy has two limits.

- A code acts letter by letter. A matrix mixes all the coordinates together, and its inverse depends on all its elements.
- A code can be deciphered or it cannot. With measured numbers there is a middle ground: an almost zero determinant admits an inverse on paper, and in the calculation it magnifies every error.

## The guided experiment {#esperimento}

::: previsione Vanishing of the determinant
The matrix $\begin{pmatrix}2&1\\1&d\end{pmatrix}$ has a variable $d$. For which value of $d$ does the unit square reduce to a segment?
( ) $d=0$
(x) $d=\tfrac12$
( ) $d=2$
( ) For no value: one zero fewer is enough.
>>> esito
The determinant is $2d-1$ and it vanishes for $d=\tfrac12$. At that moment the columns are $(2,1)$ and $(1,\tfrac12)$: the second is half the first, and the parallelogram loses its area. For $d>\tfrac12$ the F keeps its sense, for $d<\tfrac12$ it is mirrored. The passage from one sense to the other goes through zero area.
:::

::: laboratorio trasformazioni
{"vista":"griglia","matrice":[[2,1],[1,2]],"esempi":false}
---
Lower $d$ with the “−” button, from $2$ down to $-1$, and watch the parallelogram close and open again on the other side. Use the slider to see the movement again from the start.
:::

With $d=\tfrac12$ try to imagine the way back. The points $(1,0)$ and $(0,2)$ both end up in $(2,1)$: whoever sees only $(2,1)$ cannot tell which of the two it came from, or from infinitely many others. The green segment contains all possible Fs, superimposed. With $d=0.5$ the return is impossible, with $d=0.51$ it is possible and laborious: in certain directions one millimetre of error in the result corresponds to more than a hundred millimetres at the start.

## The formalism {#formalismo}

A matrix with $m$ rows and $n$ columns is called $m\times n$. The product $BA$ is defined when $B$ has as many columns as $A$ has rows; if $B$ is $p\times m$ and $A$ is $m\times n$, the result is $p\times n$, with elements

$$(BA)_{ij}=\sum_{k=1}^{m}b_{ik}a_{kj}.$$

| Rule | Numbers | Matrices |
|---|---|---|
| $(CB)A=C(BA)$ | true | true |
| $C(A+B)=CA+CB$ | true | true |
| $AB=BA$ | true | false in general |
| if $AB=0$, one of the two is $0$ | true | false |
| if $AB=AC$ and $A\neq 0$, then $B=C$ | true | false, true if $A$ has an inverse |

The first row, **associativity**, is the most precious: it lets us write $CBA$ without brackets and choose the most convenient order of calculation.

::: definizione Inverse matrix
A square matrix $A$ is **invertible** if there is a matrix $A^{-1}$ with $A^{-1}A=AA^{-1}=I$. If it exists it is unique, and it is called the **inverse** of $A$.
:::

For a $2\times 2$ matrix with $ad-bc\neq 0$ the inverse can be written at once.

::: lettura The inverse of a two by two matrix
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac{1}{\parte{D}{ad-bc}}\begin{pmatrix}\parte{s}{d}&\parte{m}{-b}\\\parte{m}{-c}&\parte{s}{a}\end{pmatrix}$$

[D] $ad-bc$ : the determinant: it must be different from zero, because it appears in the denominator
[s] $a,\;d$ : the elements of the diagonal, which swap places
[m] $b,\;c$ : the other two, which stay where they are and change sign
:::

With the inverse the system $A\vect{x}=\vect{b}$ has the unique solution $\vect{x}=A^{-1}\vect{b}$, for any $\vect{b}$. The opening question finds its answer here: we can divide by $A$ when $A$ is invertible, and the division must be written on the correct side, the left.

For larger matrices we need a determinant that measures volumes. It is defined through what an oriented volume must do when the sides are changed.

::: definizione Determinant of an $n\times n$ matrix
The **determinant** is the only function of the rows of an $n\times n$ matrix with these three properties: it equals $1$ on the identity matrix; it changes sign when two rows are swapped; it is linear in each row, when the others are kept fixed.
:::

All the others follow from these three. The most used say how the determinant behaves under the moves of elimination.

| What is done to the rows | What happens to $\det A$ |
|---|---|
| $R_i\leftarrow R_i+kR_j$ | it stays the same |
| $R_i\leftrightarrow R_j$ | it changes sign |
| $R_i\leftarrow kR_i$ | it is multiplied by $k$ |
| two equal rows, or a zero row | it equals $0$ |
| triangular matrix | it is the product of the elements on the diagonal |

::: approfondimento Leibniz formula
The three properties also yield an explicit formula. For a $3\times 3$ matrix it is a sum of six products, each with one element per row and one per column: three with a plus sign and three with a minus sign, according to the number of swaps needed to put the columns back in order. For $n$ rows the terms are $n!$, one for each permutation. With $n=4$ there are $24$, with $n=10$ already more than three million. The formula is useful for reasoning: it shows that the determinant depends continuously on the elements, and that a matrix of whole numbers has a whole determinant. For calculation the moves on rows are used.
:::

::: legge Conditions for invertibility
For a square $n\times n$ matrix $A$ the following are equivalent: $A$ is invertible; $\det A\neq 0$; $\operatorname{rg}A=n$; the system $A\vect{x}=\vect{0}$ has only the zero solution.
:::

Moreover $\det(BA)=\det B\,\det A$ and, for the **transpose** $A^{\mathsf T}$, which swaps rows and columns, $\det A^{\mathsf T}=\det A$. The rules written for rows therefore hold for columns too.

## The proofs {#dimostrazione}

**The inverse is unique.** If $B$ and $C$ are both inverses of $A$, then $B=BI=B(AC)=(BA)C=IC=C$. The central step uses associativity. $\square$

**Two equal rows give zero.** Swapping them leaves the matrix the same, while the determinant changes sign. Hence $\det A=-\det A$, that is $\det A=0$. $\square$

**Adding a multiple of another row preserves the determinant.** By linearity in row $i$, the determinant of the matrix with $R_i+kR_j$ in place of $R_i$ is $\det A$ plus $k$ times the determinant of the matrix that has $R_j$ both in place $i$ and in place $j$. The latter has two equal rows and equals zero. $\square$

**Invertible is equivalent to non-zero determinant.** Bring $A$ to its reduced form $E$ with elementary operations. Each multiplies the determinant by a non-zero number, so $\det A$ and $\det E$ are both zero or both non-zero. If $\operatorname{rg}A=n$ the reduced form is $E=I$, and $\det E=1$. If $\operatorname{rg}A<n$, $E$ has a zero row and $\det E=0$. Hence $\det A\neq 0$ is equivalent to $\operatorname{rg}A=n$.

With $\operatorname{rg}A=n$ every system $A\vect{x}=\vect{e}_j$ has a unique solution; the $n$ solutions, placed as columns, form a matrix $B$ with $AB=I$. Also $BA=I$: indeed $A(BA-I)=(AB)A-A=0$, and every column of $BA-I$ solves $A\vect{x}=\vect{0}$, which has only the zero solution. Conversely, if $A$ is invertible, from $A\vect{x}=\vect{0}$ follows $\vect{x}=A^{-1}\vect{0}=\vect{0}$, so there are no free unknowns and $\operatorname{rg}A=n$. $\square$

## Worked examples {#esempi}

::: esempio Inverse and solution of a system
Find the inverse of $A=\begin{pmatrix}3&5\\1&2\end{pmatrix}$ and solve $A\vect{x}=(1,4)$.

**The determinant.** $3\cdot 2-5\cdot 1=1$.

**The inverse.** Swap $3$ and $2$, change the sign of $5$ and $1$: $A^{-1}=\begin{pmatrix}2&-5\\-1&3\end{pmatrix}$.

**The solution.** $\vect{x}=A^{-1}(1,4)=(2-20,\;-1+12)=(-18,11)$. Check: $-54+55=1$ and $-18+22=4$.
:::

::: esempio Determinant by elementary operations
Calculate $\det\begin{pmatrix}1&2&3\\2&5&8\\1&0&1\end{pmatrix}$.

**The moves.** $R_2\leftarrow R_2-2R_1$ and $R_3\leftarrow R_3-R_1$ preserve the determinant and give the rows $(0,1,2)$ and $(0,-2,-2)$. With $R_3\leftarrow R_3+2R_2$ the third becomes $(0,0,2)$.

**The reading.** The matrix is triangular, with $1$, $1$, $2$ on the diagonal: the determinant is $2$. The solid built on the three rows has volume $2$.
:::

::: esempio Inverse of a composition
If $A$ and $B$ are invertible, what is the inverse of $BA$?

**The reasoning.** Whoever has put on socks and then shoes takes off the shoes first. To undo “first $A$, then $B$” we undo $B$ first: the candidate is $A^{-1}B^{-1}$.

**The verification.** $(A^{-1}B^{-1})(BA)=A^{-1}(B^{-1}B)A=A^{-1}IA=I$.
:::

::: esempio Powers of the adjacency matrix
Three mountain huts are linked by paths: from the first one goes to the second and to the third, from the second to the third, from the third to the first. In how many ways can one go from one hut to another in exactly two stages?

**The table.** Write $1$ in row $i$, column $j$, when a path goes from $i$ to $j$: $A=\begin{pmatrix}0&1&1\\0&0&1\\1&0&0\end{pmatrix}$.

**The square.** The element $(A^2)_{ij}=\sum_k a_{ik}a_{kj}$ adds $1$ for every intermediate hut $k$ that can be reached from $i$ and is linked to $j$. It is exactly the number of two-stage routes:

$$A^2=\begin{pmatrix}1&0&1\\1&0&0\\0&1&1\end{pmatrix}.$$

**The reading.** From the third to the second there is one two-stage route, through the first; from the second to the third there is none. Here the matrix is a table of links, far from any geometric idea, and the same row by column rule still produces the right answer.
:::

## Common mistakes {#errori}

::: errore Cancellation of a non-invertible factor
From $AB=AC$ we conclude $B=C$ only if $A$ is invertible, multiplying on the left by $A^{-1}$. With $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ the matrices $B=\begin{pmatrix}1&1\\2&2\end{pmatrix}$ and $C=\begin{pmatrix}1&1\\5&7\end{pmatrix}$ give the same product.
:::

::: errore Square of a sum of matrices
$(A+B)^2$ is $A^2+AB+BA+B^2$. The two middle terms merge into $2AB$ only when the matrices commute.
:::

::: errore Determinant of a scalar multiple
Multiplying the whole matrix by $k$ means multiplying every row by $k$. Hence $\det(kA)=k^n\det A$: for a doubled $3\times 3$ matrix the determinant becomes eight times larger, like the volume of a cube with a doubled edge.
:::

## Exercises {#esercizi}

::: esercizio Dimensions compatible with the product [base]
$A$ is $2\times 3$, $B$ is $3\times 4$, $C$ is $4\times 2$. Which products of two matrices exist and what are their sizes?
>>> soluzione
**The rule.** The columns of the first must be as many as the rows of the second.
---
**The products.** $AB$ is $2\times 4$, $BC$ is $3\times 2$, $CA$ is $4\times 3$.
---
**The others.** $BA$, $CB$, $AC$ require equal numbers where there are different ones: $4$ and $2$, $2$ and $3$, $3$ and $4$.
:::

::: esercizio Invertibility as a parameter varies [base]
For which $k$ is the matrix $\begin{pmatrix}k&4\\1&k\end{pmatrix}$ invertible?
>>> soluzione
**The determinant.** $k^2-4$.
---
**The condition.** It vanishes for $k=2$ and $k=-2$. For every other value the matrix is invertible.
:::

::: esercizio Properties of the determinant [medio]
We know that $\det A=5$, with $A$ of size $3\times 3$. Find $\det(2A)$, $\det(A^2)$, $\det(A^{-1})$ and the determinant of the matrix obtained by swapping the first two rows of $A$.
>>> soluzione
**The double.** Three doubled rows: $2^3\cdot 5=40$.
---
**The square.** $\det(A\,A)=5\cdot 5=25$.
---
**The inverse.** From $\det(A^{-1})\det A=\det I=1$ follows $\det(A^{-1})=\tfrac15$.
---
**The swap.** The sign changes: $-5$.
:::

::: esercizio Inverse from a polynomial equation [medio]
The matrix $A$ satisfies $A^2-3A+I=0$. Show that it is invertible and write $A^{-1}$ without knowing $A$.
>>> soluzione
**Isolating the identity.** $I=3A-A^2=A(3I-A)$.
---
**The inverse.** Also $(3I-A)A=3A-A^2=I$, so $A^{-1}=3I-A$.
---
**An example.** $\begin{pmatrix}1&1\\1&2\end{pmatrix}$ has trace $3$ and determinant $1$, and satisfies the equation. Its inverse is $\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$, which is exactly $3I-A$.
:::

::: esercizio Vandermonde determinant [avanzato]
Show that $\det\begin{pmatrix}1&a&a^2\\1&b&b^2\\1&c&c^2\end{pmatrix}=(b-a)(c-a)(c-b)$.
>>> soluzione
**The moves.** Subtracting the first row from the others: $(0,\;b-a,\;b^2-a^2)$ and $(0,\;c-a,\;c^2-a^2)$. The determinant is the same.
---
**The factors.** From the second row we take out $b-a$, from the third $c-a$: what remains is $(0,1,b+a)$ and $(0,1,c+a)$.
---
**The last move.** Subtracting the second from the third: $(0,0,c-b)$. The matrix is triangular, with $1$, $1$, $c-b$ on the diagonal.
---
**The meaning.** The determinant vanishes when two of the three numbers coincide. It is the matrix of the system that looks for a parabola through three points: with different x-coordinates the solution is unique, as in the lesson [Networks, balancing of reactions, interpolation](unit:sistemi-lineari-4#dimostrazione).
:::

## Did you get it? {#domande}

::: domanda Position of the inverse in the product
$A$ is invertible and $AX=B$. What is $X$?
(x) $A^{-1}B$ | We multiply on the left: $A^{-1}AX=X$, and on the right $A^{-1}B$ remains.
( ) $BA^{-1}$ | It would be the solution of $XA=B$. Multiplying on the right, $A$ stays trapped to the left of $X$.
( ) $\dfrac{B}{A}$ | The notation is ambiguous, because it confuses $A^{-1}B$ with $BA^{-1}$, which are usually different.
:::

::: domanda Determinant with proportional rows
In a $4\times 4$ matrix the third row is twice the first. What follows?
( ) The determinant equals $2$. | Taking out the $2$ leaves two equal rows, and the determinant is $2\cdot 0$.
( ) The determinant is positive. | The sign is out of the question here, because the value is zero.
(x) The matrix has no inverse. | With $R_3\leftarrow R_3-2R_1$ a zero row appears: zero determinant and rank less than $4$.
:::

::: domanda Invertibility of a sum
$A$ and $B$ are invertible. What is true of $A+B$?
( ) It is invertible, with inverse $A^{-1}+B^{-1}$. | Even with numbers $\tfrac12+\tfrac13$ is different from $\tfrac15$.
(x) It may have no inverse. | With $B=-A$ the sum is the zero matrix, although $A$ and $-A$ are both invertible.
( ) It never has an inverse. | With $A=B=I$ the sum is $2I$, whose inverse is $\tfrac12I$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The product is associative and distributive; in general $AB\neq BA$.
- The inverse undoes the action of $A$, and exists exactly when $\det A\neq 0$.
- $(BA)^{-1}=A^{-1}B^{-1}$: the last action is undone first.
- Adding to a row a multiple of another preserves the determinant, a swap changes its sign.
- $\det(kA)=k^n\det A$.
:::

**Before this lesson**: [Composition of transformations](unit:matrici-e-determinanti-1) and [Echelon form, rank and free parameters](unit:sistemi-lineari-2).

**After this lesson**: [Calculation of determinants and inverses](unit:matrici-e-determinanti-3), with the procedures and their cost.

**Further reading**: S. Lang, *Linear Algebra*, the chapter on determinants; S. Axler, *Linear Algebra Done Right*, for a point of view that introduces them at the end.
