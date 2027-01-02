---
unit: matrici-e-determinanti-3
titolo: Calculation of determinants and inverses
sottotitolo: Laplace expansion, elimination, Gauss-Jordan and Cramer's rule
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Cost of two algorithms for the determinant
A program calculates the determinant of a $20\times 20$ matrix by expanding it along the first row, as one learns in the first exercises. Another uses elimination. The first, on a computer that performs one billion multiplications per second, would take about seventy-seven years. The second finishes in a few millionths of a second. How is that possible, if the result is the same?
:::

The expansion replaces a determinant of order $20$ with twenty of order $19$, each of those with nineteen of order $18$, and so on: the pieces multiply up to $20!$, a number of nineteen digits. Elimination instead transforms the matrix, without ever splitting it into copies. Knowing several procedures lets us choose the right one: the expansion is convenient with letters and many zeros, elimination with numbers.

## The idea in words {#idea}

::: idea Simplify first, calculate later
The determinant measures a volume, and certain moves leave it unchanged: sliding one face of a parallelepiped parallel to itself changes the shape and preserves the volume. With moves of this kind the solid is straightened until it becomes a box, and the volume of a box is the product of its edges.
:::

A deck of cards on a table occupies the same volume when it is pushed sideways and becomes slanted. The move $R_i\leftarrow R_i+kR_j$ is that push, applied to the rows of a matrix.

The analogy has two limits.

- A deck has three dimensions. The same push works in every dimension, where no picture can accompany it.
- A physical volume is always positive. The determinant also carries a sign, which changes at every row swap: whoever forgets to count them is wrong half of the time.

## The guided experiment {#esperimento}

To find an inverse we place the identity beside the matrix and carry out the moves on the whole table. When the identity appears on the left, the inverse is on the right.

::: previsione Gauss-Jordan method
The starting table is $(A\mid I)$ with $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$. Which number will appear at the bottom right, in the end?
( ) $\tfrac13$, the inverse of $3$.
(x) $2$
( ) $3$
( ) $1$, because the identity was on the right.
>>> esito
The determinant of $A$ is $6-5=1$, and the formula for $2\times 2$ matrices swaps the elements of the diagonal: the $2$ ends up at the bottom right. The inverse is $\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$. Taking the inverses of the single numbers is a frequent mistake, and one product is enough to notice it.
:::

::: laboratorio gauss
{"matrice":[[2,1,1,0],[5,3,0,1]],"termini":false}
---
The first two columns are $A$, the last two the identity. Press “Next move” until the reduced form and read the inverse in the last two columns.
:::

Then try to spoil the matrix: change the $3$ to $2.5$, so that the second row is two and a half times the first, and start again. At the first move the left part of the second row becomes entirely zero, while non-zero numbers remain on the right. The table is telling us that no choice of unknowns can produce the identity.

The reason why it works is short. Every move on the rows amounts to multiplying on the left by a matrix. All the moves together are therefore a matrix $M$, and the final table is $(MA\mid MI)$. If on the left we read $MA=I$, then $M$ is the inverse, and on the right we read precisely $M$. The procedure also warns when there is no inverse: a row of zeros appears on the left, and the identity becomes unreachable.

## The formalism {#formalismo}

::: definizione Cofactor
Let $A$ be an $n\times n$ matrix. The **minor** $M_{ij}$ is the determinant of the matrix left after removing row $i$ and column $j$. The **cofactor** is $C_{ij}=(-1)^{i+j}M_{ij}$.
:::

The signs form a chessboard that starts with a plus at the top left.

::: legge Laplace expansion
For every row $i$ we have $\det A=a_{i1}C_{i1}+a_{i2}C_{i2}+\dots+a_{in}C_{in}$. The same formula holds along every column.
:::

The row or column can be chosen, and the one with the most zeros is best, because each zero cancels a whole term.

::: lettura Expansion along the first row
{"w":440,"h":166,"items":[{"t":"circle","vuoto":true,"p":[30,50,15],"c":"force","parte":"a"},{"t":"rect","vuoto":true,"p":[50,66,68,82],"c":"accent","r":9,"parte":"m"},{"t":"circle","vuoto":true,"p":[216,50,15],"c":"force2","parte":"b"},{"t":"rect","vuoto":true,"p":[164,66,104,82],"c":"muted","r":9},{"t":"circle","vuoto":true,"p":[402,50,15],"c":"force3","parte":"c"},{"t":"rect","vuoto":true,"p":[314,66,68,82],"c":"muted","r":9},{"t":"text","p":[30,56],"s":"a","size":20,"i":true,"c":"force","parte":"a"},{"t":"text","p":[66,56],"s":"b","size":20,"i":true,"c":"muted"},{"t":"text","p":[102,56],"s":"c","size":20,"i":true,"c":"muted"},{"t":"text","p":[30,94],"s":"d","size":20,"i":true,"c":"muted"},{"t":"text","p":[66,94],"s":"e","size":20,"i":true,"c":"accent","parte":"m"},{"t":"text","p":[102,94],"s":"f","size":20,"i":true,"c":"accent","parte":"m"},{"t":"text","p":[30,132],"s":"g","size":20,"i":true,"c":"muted"},{"t":"text","p":[66,132],"s":"h","size":20,"i":true,"c":"accent","parte":"m"},{"t":"text","p":[102,132],"s":"i","size":20,"i":true,"c":"accent","parte":"m"},{"t":"text","p":[66,24],"s":"+","size":22,"c":"force","parte":"a"},{"t":"text","p":[180,56],"s":"a","size":20,"i":true,"c":"muted"},{"t":"text","p":[216,56],"s":"b","size":20,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[252,56],"s":"c","size":20,"i":true,"c":"muted"},{"t":"text","p":[180,94],"s":"d","size":20,"i":true,"c":"ax"},{"t":"text","p":[216,94],"s":"e","size":20,"i":true,"c":"muted"},{"t":"text","p":[252,94],"s":"f","size":20,"i":true,"c":"ax"},{"t":"text","p":[180,132],"s":"g","size":20,"i":true,"c":"ax"},{"t":"text","p":[216,132],"s":"h","size":20,"i":true,"c":"muted"},{"t":"text","p":[252,132],"s":"i","size":20,"i":true,"c":"ax"},{"t":"text","p":[216,24],"s":"−","size":22,"c":"force2","parte":"b"},{"t":"text","p":[330,56],"s":"a","size":20,"i":true,"c":"muted"},{"t":"text","p":[366,56],"s":"b","size":20,"i":true,"c":"muted"},{"t":"text","p":[402,56],"s":"c","size":20,"i":true,"c":"force3","parte":"c"},{"t":"text","p":[330,94],"s":"d","size":20,"i":true,"c":"ax"},{"t":"text","p":[366,94],"s":"e","size":20,"i":true,"c":"ax"},{"t":"text","p":[402,94],"s":"f","size":20,"i":true,"c":"muted"},{"t":"text","p":[330,132],"s":"g","size":20,"i":true,"c":"ax"},{"t":"text","p":[366,132],"s":"h","size":20,"i":true,"c":"ax"},{"t":"text","p":[402,132],"s":"i","size":20,"i":true,"c":"muted"},{"t":"text","p":[366,24],"s":"+","size":22,"c":"force3","parte":"c"}]}
---
$$\det A=\parte{a}{a}\,\parte{m}{(ei-fh)}-\parte{b}{b}\,(di-fg)+\parte{c}{c}\,(dh-eg)$$

[a] $a$ : the first element of the row, with sign $+$
[m] $ei-fh$ : its minor: the determinant of what is left after removing the first row and the first column
[b] $-b$ : the second element, with sign $-$ because $1+2$ is odd
[c] $c$ : the third element, again with sign $+$
:::

With numbers we use elimination. We bring $A$ to triangular form keeping count of the swaps, and multiply the pivots:

$$\det A=(-1)^{s}\,p_1p_2\cdots p_n,\qquad s=\text{number of swaps}.$$

| Method | Multiplications, order $n$ | $n=5$ | $n=20$ |
|---|---|---|---|
| Laplace expansion | about $n!$ | $120$ | $2.4\cdot 10^{18}$ |
| elimination | about $\tfrac13n^3$ | about $40$ | about $2700$ |

::: legge Cramer's rule
If $\det A\neq 0$, the solution of $A\vect{x}=\vect{b}$ has components $x_j=\dfrac{\det A_j}{\det A}$, where $A_j$ is obtained from $A$ by replacing column $j$ with $\vect{b}$.
:::

Cramer's rule is elegant and slow: it asks for $n+1$ determinants where elimination solves everything with the work of one. It is worth using with $2\times 2$ systems, with literal coefficients, or when only one unknown is of interest.

::: approfondimento Explicit inverse and solution of systems
To solve $A\vect{x}=\vect{b}$ it seems natural to calculate $A^{-1}$ and then multiply. With numbers it is best avoided: finding the inverse costs about three times as much as elimination, and rounding errors accumulate more. For this reason numerical programs have a dedicated function, which solves the system without going through the inverse. The inverse remains useful in reasoning, and when its elements are precisely what we want, for example to know how much each unknown changes as each constant term varies.
:::

## The proofs {#dimostrazione}

**Cramer's rule.** Let $\vect{x}$ be the solution, that is $\vect{b}=x_1\vect{a}_1+\dots+x_n\vect{a}_n$, where $\vect{a}_1,\dots,\vect{a}_n$ are the columns of $A$. In the matrix $A_j$ column $j$ is $\vect{b}$. The determinant is linear in that column, so

$$\det A_j=\sum_{k=1}^{n}x_k\det(\vect{a}_1,\dots,\vect{a}_k,\dots,\vect{a}_n),$$

where $\vect{a}_k$ is in place $j$. If $k\neq j$ the column $\vect{a}_k$ appears twice, and that determinant is zero. Only the term with $k=j$ remains, which equals $x_j\det A$. Dividing by $\det A$ gives the formula. $\square$

**The expansion along the first row, for $n=3$.** The determinant is linear in the first row, which is $a(1,0,0)+b(0,1,0)+c(0,0,1)$. It is thus enough to know it when the first row is one of these three. With $(1,0,0)$, moves on the other rows clear the elements of the first column below the $1$: what remains is the determinant of the $2\times 2$ part at the bottom right, that is $ei-fh$. With $(0,1,0)$ we first swap the first two columns, and the sign changes: $-(di-fg)$. With $(0,0,1)$ two swaps are needed, and the sign becomes positive again: $dh-eg$. Adding with the coefficients $a$, $b$, $c$ gives the formula. $\square$

## Worked examples {#esempi}

::: esempio Determinant by expansion and by elimination
Calculate $\det A$ with $A=\begin{pmatrix}2&0&1\\1&3&-1\\4&2&5\end{pmatrix}$.

**With the expansion.** Along the first row, where there is a zero: $2(3\cdot 5-(-1)\cdot 2)-0+1(1\cdot 2-3\cdot 4)=2\cdot 17-10=24$.

**With the moves.** Swap the first two rows, and the sign changes. Then $R_2\leftarrow R_2-2R_1$ gives $(0,-6,3)$ and $R_3\leftarrow R_3-4R_1$ gives $(0,-10,9)$. With $R_3\leftarrow R_3-\tfrac53R_2$ the last row is $(0,0,4)$.

**The product of the pivots.** $-(1\cdot(-6)\cdot 4)=24$. The two calculations confirm each other.
:::

::: esempio Inverse of a matrix of order three
Invert $A=\begin{pmatrix}1&1&0\\0&1&1\\1&0&2\end{pmatrix}$ with the Gauss-Jordan method.

**The descent.** We start from $(A\mid I)$. With $R_3\leftarrow R_3-R_1$ and then $R_3\leftarrow R_3+R_2$:

$$\left(\begin{array}{rrr|rrr}1&1&0&1&0&0\\0&1&1&0&1&0\\0&0&3&-1&1&1\end{array}\right).$$

**The climb.** $R_3\leftarrow\tfrac13R_3$, then $R_2\leftarrow R_2-R_3$, then $R_1\leftarrow R_1-R_2$. On the right remains

$$A^{-1}=\frac13\begin{pmatrix}2&-2&1\\1&2&-1\\-1&1&1\end{pmatrix}.$$

**The check.** First row of $A$ times the three columns: $\tfrac13(2+1,\;-2+2,\;1-1)=(1,0,0)$. The other two rows agree in the same way. The determinant is the product of the pivots, $1\cdot 1\cdot 3=3$, and explains the denominator.
:::

::: esempio Cramer's rule with parameters
An electrical divider gives the system $(R_1+R_2)i_1-R_2i_2=E$, $-R_2i_1+(R_2+R_3)i_2=0$. Only the current $i_2$ is of interest.

**The determinant.** $(R_1+R_2)(R_2+R_3)-R_2^2=R_1R_2+R_1R_3+R_2R_3$. It is a sum of products of resistances, so it is always positive: the circuit has a unique solution whatever the values.

**Cramer on the second column.** $\det A_2=(R_1+R_2)\cdot 0-E\cdot(-R_2)=ER_2$, so

$$i_2=\frac{E\,R_2}{R_1R_2+R_1R_3+R_2R_3}.$$

**The reading.** With letters the formula says more than a number. If $R_2=0$ the current $i_2$ vanishes, because the middle branch is a short circuit; if $R_2$ becomes huge what remains is $i_2\approx E/(R_1+R_3)$, the current of two resistances in series. Here Cramer is the right tool: few unknowns, letters instead of numbers, a single answer sought.
:::

The program compares the two methods by counting the multiplications.

```python Two methods, two costs
from fractions import Fraction

count = 0

def laplace(A):
    global count
    if len(A) == 1:
        return A[0][0]
    total = 0
    for j, a in enumerate(A[0]):
        minor = [r[:j] + r[j + 1:] for r in A[1:]]
        total += (-1) ** j * a * laplace(minor)
        count += 1
    return total

def elimination(A):
    global count
    A, det = [[Fraction(x) for x in r] for r in A], Fraction(1)
    for k in range(len(A)):
        p = next((i for i in range(k, len(A)) if A[i][k]), None)
        if p is None:
            return 0
        if p != k:
            A[k], A[p], det = A[p], A[k], -det      # one swap, one change of sign
        det *= A[k][k]
        for i in range(k + 1, len(A)):
            m = A[i][k] / A[k][k]
            for j in range(k + 1, len(A)):
                A[i][j] -= m * A[k][j]
                count += 1
    return det

for n in (3, 6, 8):
    M = [[(i * j + i + 2) % 7 + (i == j) for j in range(n)] for i in range(n)]
    count = 0; a = laplace(M); ca = count
    count = 0; b = elimination(M); cb = count
    print(n, a == b, ca, cb)
>>> uscita
3 True 9 5
6 True 1236 55
8 True 69280 140
```

## Common mistakes {#errori}

::: errore Signs of the cofactors
In the expansion along the first row the second term has a minus sign. Adding the three products with a plus sign, for the identity matrix with its first two rows swapped we find $1$ instead of $-1$.
:::

::: errore Rule of Sarrus beyond order three
The scheme with the diagonals, which is repeated by copying the first two columns, holds only for $3\times 3$ matrices. For a $4\times 4$ matrix there are $24$ terms, and the diagonals give $8$.
:::

::: errore Row multiplied without compensation
To avoid fractions one often writes $R_2\leftarrow 3R_2-R_1$. The move is allowed when solving a system, while the determinant is multiplied by $3$, and at the end we must divide. The neutral move is $R_2\leftarrow R_2-kR_1$.
:::

## Exercises {#esercizi}

::: esercizio Choice of the row for the expansion [base]
Calculate $\det\begin{pmatrix}4&7&-2\\0&3&0\\1&5&6\end{pmatrix}$.
>>> soluzione
**The choice.** The second row has two zeros: a single term remains.
---
**The sign.** The $3$ is in place $(2,2)$, and $2+2$ is even: sign $+$.
---
**The calculation.** $3\,(4\cdot 6-(-2)\cdot 1)=3\cdot 26=78$.
:::

::: esercizio Cramer's rule in two unknowns [base]
Solve with Cramer's rule $3x+2y=7$, $x-4y=-7$.
>>> soluzione
**The denominator.** $\det A=3\cdot(-4)-2\cdot 1=-14$.
---
**The numerators.** $\det A_1=7\cdot(-4)-2\cdot(-7)=-14$ and $\det A_2=3\cdot(-7)-7\cdot 1=-28$.
---
**The solution.** $x=1$, $y=2$. Check: $3+4=7$ and $1-8=-7$.
:::

::: esercizio Determinant of order four [medio]
Calculate $\det\begin{pmatrix}1&2&0&1\\2&4&1&1\\0&1&3&2\\1&2&1&4\end{pmatrix}$ by elimination.
>>> soluzione
**First column.** $R_2\leftarrow R_2-2R_1$ gives $(0,0,1,-1)$, $R_4\leftarrow R_4-R_1$ gives $(0,0,1,3)$.
---
**A swap.** In the second column the pivot is in the third row: swapping the second and third the sign changes. The rows are now $(1,2,0,1)$, $(0,1,3,2)$, $(0,0,1,-1)$, $(0,0,1,3)$.
---
**The last move.** $R_4\leftarrow R_4-R_3$ gives $(0,0,0,4)$.
---
**The result.** Pivots $1$, $1$, $1$, $4$ and one swap: $\det=-4$.
:::

::: esercizio Inverse of a matrix with a parameter [medio]
For which $t$ is the matrix $A=\begin{pmatrix}1&t\\t&1\end{pmatrix}$ invertible? Write the inverse and explain what happens as $t$ approaches $1$.
>>> soluzione
**The condition.** $\det A=1-t^2$, different from zero for $t\neq\pm 1$.
---
**The inverse.** $A^{-1}=\dfrac{1}{1-t^2}\begin{pmatrix}1&-t\\-t&1\end{pmatrix}$.
---
**Near $1$.** For $t=0.99$ the factor in front is about $50$: a small error in the constant terms is magnified. The system can still be solved, and it is called **ill-conditioned**.
:::

::: esercizio Determinant of a tridiagonal matrix [avanzato]
Let $D_n$ be the determinant of the $n\times n$ matrix with $2$ on the diagonal, $-1$ just above and just below, $0$ elsewhere. Find a relation among $D_n$, $D_{n-1}$, $D_{n-2}$ and calculate $D_n$.
>>> soluzione
**The first values.** $D_1=2$ and $D_2=4-1=3$.
---
**The expansion.** Along the first row: $D_n=2D_{n-1}-(-1)M_{12}$. The minor $M_{12}$ has first column $(-1,0,\dots,0)$, so it equals $-D_{n-2}$. Hence $D_n=2D_{n-1}-D_{n-2}$.
---
**The sequence.** $D_3=6-2=4$, $D_4=8-3=5$. The relation says that the differences $D_n-D_{n-1}$ are all equal, here to $1$, so $D_n=n+1$.
---
**The meaning.** This matrix describes a row of masses linked by equal springs. It is invertible for every $n$: every applied force produces one and only one equilibrium position.
:::

## Did you get it? {#domande}

::: domanda Choice of the method for large matrices
We need the determinant of a $50\times 50$ matrix of decimal numbers. How is it best calculated?
( ) With the expansion along the row with the most zeros. | Even with a few zeros the number of terms stays enormous: $50!$ has $65$ digits.
(x) With elimination, multiplying the pivots. | About $\tfrac13\cdot 50^3\approx 42\,000$ multiplications are enough.
( ) With Cramer's rule. | Cramer is for systems and itself requires calculating determinants.
:::

::: domanda Sign of the determinant and row exchanges
Elimination needed three swaps, and the pivots are $2$, $-1$, $3$. What is the determinant?
( ) $-6$ | It is the product of the pivots. Three swaps change the sign three times, so once overall.
(x) $6$ | $(-1)^3\cdot 2\cdot(-1)\cdot 3=6$.
( ) $4$ | The pivots are multiplied; $4$ is their sum.
:::

::: domanda Reduction of a singular matrix
While reducing $(A\mid I)$ a row of zeros appears on the left. What does it mean?
( ) That there was a calculation mistake. | It can happen without any mistake: it is how the procedure signals a rank smaller than $n$.
( ) That the inverse has a row of zeros. | A matrix with a zero row has zero determinant, and the inverse of a matrix is always invertible.
(x) That $A$ has no inverse. | The moves preserve the rank. With a zero row the rank is smaller than $n$, and the identity on the left is unreachable.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Laplace expansion is convenient with letters, small matrices and many zeros.
- With numbers we make the matrix triangular: the determinant is the product of the pivots, with a sign for each swap.
- The inverse is found by reducing $(A\mid I)$ to $(I\mid A^{-1})$.
- Cramer's rule is for reasoning; for calculation we use elimination.
- Every result is checked: $AA^{-1}=I$, or the determinant in two ways.
:::

**Before this lesson**: [Product, inverse, determinant](unit:matrici-e-determinanti-2) and [The Gaussian elimination algorithm](unit:sistemi-lineari-3).

**After this lesson**: [Areas, orientation and the Hill cipher](unit:matrici-e-determinanti-4).

**Further reading**: G. Golub and C. Van Loan, *Matrix Computations*, on the cost of the procedures; C. Meyer, *Matrix Analysis and Applied Linear Algebra*, the chapter on determinants.
