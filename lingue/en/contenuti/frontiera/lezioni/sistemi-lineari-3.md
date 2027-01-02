---
unit: sistemi-lineari-3
titolo: The Gaussian elimination algorithm
sottotitolo: Back substitution, pivots and cost
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Systematic solution procedure
With two equations the combination that eliminates an unknown is found at a glance. With ten equations there are too many possible combinations, and proceeding at random we go round in circles: $x$ is eliminated on one side and reappears on the other. Can we write a list of instructions that works for every system and that a machine can carry out?
:::

The list exists and bears the name of Gauss, although a similar procedure already appears in a Chinese text of about two thousand years ago, the *Nine Chapters on the Mathematical Art*. Its merit is order: each unknown is eliminated once only, and what has become zero stays zero.

## The idea in words {#idea}

::: idea Clearing one column at a time
We take the first column, choose a row with a non-zero number in it and use it to turn all the numbers below into zeros. Then that row is set aside, and we repeat with the next column on the remaining rows. When the rows run out, the system is in echelon form and is solved starting from the bottom.
:::

The work resembles untangling a bundle of cables. One end is freed and moved aside, and we start again with the rest, which has become smaller. After each round the tangle has one cable less, so sooner or later it is over.

The analogy has two limits.

- A freed cable is done with. The row set aside will be needed again, when we climb back from the bottom to find the unknowns.
- With cables the order is a matter of convenience. Here the choice of the row to use decides how much rounding errors grow when a computer does the arithmetic.

## The guided experiment {#esperimento}

::: previsione Choice of the multiplier
In the system of the lab the first column contains $2$, $4$, $-2$. Which multiplier $k$ turns the $4$ into zero with the move $R_2\leftarrow R_2+kR_1$?
( ) $k=2$
(x) $k=-2$
( ) $k=-\tfrac12$
( ) $k=-4$
>>> esito
We need $4+2k=0$, so $k=-2$. In general the multiplier is the number to be cleared divided by the pivot, with the sign changed. With $k=2$ we would get $8$: this is the most common sign mistake. For the third row we need $-2+2k=0$, so $k=1$.
:::

::: laboratorio gauss
{"matrice":[[2,1,-1,8],[4,3,1,26],[-2,1,2,2]]}
---
Try to choose every move yourself: first clear the column of $x$, then that of $y$. If you get stuck, “Next move” shows one possible way. “Undo” goes back as many times as you like.
:::

The lab follows a variant that immediately turns each pivot into $1$ and also clears the numbers above: it is the Gauss-Jordan method. The result is the same, $x=3$, $y=4$, $z=2$, and whoever stops at the echelon form obtains it with three calculations from the bottom.

## The formalism {#formalismo}

Let us describe the procedure for an augmented matrix with $m$ rows. The index $r$ marks the row that will receive the next pivot.

1. Start from the first column, with $r=1$.
2. Among the rows from $r$ down, look for a non-zero number in the current column. If there is none, move to the next column without changing $r$.
3. If the number found is in another row, swap that row with row $r$: that number is the pivot.
4. To every row $i$ below $r$ apply $R_i\leftarrow R_i-m_iR_r$, where $m_i$ is the number in the current column divided by the pivot.
5. Increase $r$ by one, move to the next column and resume from step 2, until the rows or the columns run out.

::: lettura The move that clears
{"w":494,"h":148,"items":[{"t":"rect","vuoto":true,"p":[22,22,196,36],"c":"force2","r":8,"parte":"r"},{"t":"rect","vuoto":true,"p":[22,66,196,36],"c":"force3","r":8,"parte":"i"},{"t":"rect","vuoto":true,"p":[276,66,196,36],"c":"force3","r":8,"parte":"i"},{"t":"text","p":[44,46],"s":"2","size":19,"c":"force","parte":"p"},{"t":"text","p":[88,46],"s":"1","size":19,"c":"ax","parte":"r"},{"t":"text","p":[132,46],"s":"−1","size":19,"c":"ax","parte":"r"},{"t":"text","p":[190,46],"s":"8","size":19,"c":"ax","parte":"r"},{"t":"text","p":[44,90],"s":"4","size":19,"c":"accent","parte":"a"},{"t":"text","p":[88,90],"s":"3","size":19,"c":"ax","parte":"i"},{"t":"text","p":[132,90],"s":"1","size":19,"c":"ax","parte":"i"},{"t":"text","p":[190,90],"s":"26","size":19,"c":"ax","parte":"i"},{"t":"text","p":[298,46],"s":"2","size":19,"c":"force","parte":"p"},{"t":"text","p":[342,46],"s":"1","size":19,"c":"ax","parte":"r"},{"t":"text","p":[386,46],"s":"−1","size":19,"c":"ax","parte":"r"},{"t":"text","p":[444,46],"s":"8","size":19,"c":"ax","parte":"r"},{"t":"text","p":[298,90],"s":"0","size":19,"c":"ax","parte":"i"},{"t":"text","p":[342,90],"s":"1","size":19,"c":"ax","parte":"i"},{"t":"text","p":[386,90],"s":"3","size":19,"c":"ax","parte":"i"},{"t":"text","p":[444,90],"s":"10","size":19,"c":"ax","parte":"i"},{"t":"line","p":[170,24,170,100],"c":"muted"},{"t":"line","p":[424,24,424,100],"c":"muted"},{"t":"arrow","p":[228,62,268,62],"c":"muted","w":2.4},{"t":"text","p":[248,132],"s":"R₂ − 2 R₁","size":16,"c":"force3","parte":"i"}]}
---
$$\parte{i}{R_i}\leftarrow\parte{i}{R_i}-\frac{\parte{a}{a}}{\parte{p}{p}}\,\parte{r}{R_r}$$

[r] $R_r$ : the pivot row, which stays as it is
[p] $p$ : the pivot, different from zero, here $2$
[a] $a$ : the number to be cleared, here $4$; the multiplier is $4/2=2$
[i] $R_i$ : the row that changes, all of it, constant term included
:::

With the matrix in echelon form and one pivot per unknown, **back substitution** begins. The last row contains a single unknown. The one before contains two, one of which is already known. Climbing up, each row adds one.

How much does it cost? For a system of $n$ equations in $n$ unknowns the first round touches $n-1$ rows about $n$ long, the second $n-2$ rows about $n-1$ long, and so on. Counting multiplications and subtractions we find about $\tfrac23n^3$ operations to reach the echelon form, and about $n^2$ to climb back.

| Unknowns $n$ | Elimination, about $\tfrac23n^3$ | Time at one billion operations per second |
|---|---|---|
| $10$ | $667$ | less than a millionth of a second |
| $1000$ | $6.7\cdot 10^{8}$ | less than one second |
| $100\,000$ | $6.7\cdot 10^{14}$ | about eight days |

::: approfondimento LU factorisation
During elimination the multipliers are calculated and then, usually, forgotten. If instead they are written in a matrix $L$, with $1$ on the diagonal and each in the place of the number it cleared, we get $A=LU$, where $U$ is the echelon matrix. In the example that opens the next section $L=\begin{pmatrix}1&0&0\\2&1&0\\-1&2&1\end{pmatrix}$. If a new constant term arrives later, two substitutions are enough, one with $L$ and one with $U$: about $2n^2$ operations instead of $\tfrac23n^3$.
:::

Doubling the unknowns multiplies the work by eight. For the huge systems that arise from a physical model one therefore exploits the fact that almost all the coefficients are zero, or turns to methods that approach the solution by degrees, which belong to the sector of numerical calculus.

## The proofs {#dimostrazione}

::: legge Termination of elimination
Applied to any matrix, the procedure stops after a finite number of moves and leaves a matrix in echelon form.
:::

**Proof.** Consider this statement, about the moment when a column $k$ has just been dealt with: in columns $1$ to $k$ the rows from $r$ down contain only zeros, and the rows above are already in echelon form. At the beginning, before any column is dealt with, it is true because nothing is required.

Suppose it holds after column $k$ and deal with column $k+1$. If from row $r$ down the column is zero, the statement holds for $k+1$ too, with the same $r$. Otherwise a swap brings a pivot into row $r$. The swap involves rows that have only zeros in the previous columns, so nothing changes there. The moves of step 4 clear the column below the pivot. They too use row $r$, which is zero to the left of the pivot, and therefore the zeros already obtained stay. The new pivot lies further to the right than the previous ones, and with $r$ increased by one the statement holds for $k+1$.

The columns are finite in number, and for each there are at most $m$ moves. When the columns run out, the statement says that the whole matrix is in echelon form. $\square$

## Worked examples {#esempi}

::: esempio Complete elimination of a system
Solve $2x+y-z=8$, $4x+3y+z=26$, $-2x+y+2z=2$.

**First column.** The pivot is $2$. The multipliers are $4/2=2$ and $-2/2=-1$, so $R_2\leftarrow R_2-2R_1$ and $R_3\leftarrow R_3+R_1$:

$$\left(\begin{array}{rrr|r}2&1&-1&8\\0&1&3&10\\0&2&1&10\end{array}\right).$$

**Second column.** The pivot is $1$ and the multiplier is $2$. With $R_3\leftarrow R_3-2R_2$:

$$\left(\begin{array}{rrr|r}2&1&-1&8\\0&1&3&10\\0&0&-5&-10\end{array}\right).$$

**Backwards.** From the last row $z=2$. From the second $y=10-3\cdot 2=4$. From the first $2x=8-4+2=6$, so $x=3$.

**The check.** We use the original system: $6+4-2=8$, $12+12+2=26$, $-6+4+4=2$.
:::

::: esempio Column without a pivot
Bring $\left(\begin{array}{rrr|r}1&2&1&3\\2&4&5&9\\3&6&4&10\end{array}\right)$ to echelon form and describe the solutions.

**First column.** With the multipliers $2$ and $3$ the rows become $(0,0,3\mid 3)$ and $(0,0,1\mid 1)$.

**Second column.** From the second row down there are only zeros. Step 2 says to move to the third column while staying on the same row: no pivot can arise here, and $y$ will be free.

**Third column.** The pivot is $3$, the multiplier $\tfrac13$, and the last row vanishes. There are two non-zero rows, so the rank is $2$.

**The solutions.** $z=1$ and $x=3-2y-1=2-2y$. With $y=t$ they are the points $(2,0,1)+t(-2,1,0)$.
:::

::: esempio Instability due to a small pivot
Solve $0.0001x+y=1$, $x+y=2$ with a machine that keeps three significant digits at each operation. The true solution is almost $(1,1)$.

**With the pivot $0.0001$.** The multiplier is $10\,000$. The second row becomes $(1-10\,000)y=2-10\,000$, which the machine rounds to $-10\,000\,y=-10\,000$: this gives $y=1$. Climbing back, $0.0001x=1-1=0$ and so $x=0$, completely wrong.

**Swapping the rows.** The pivot is $1$, the multiplier $0.0001$. The second row becomes $(1-0.0001)y=1-0.0002$, rounded to $y=1$. Climbing back, $x=2-1=1$.

**The rule.** Programs choose as pivot the largest number in absolute value among those available in the column. In this way the multipliers stay between $-1$ and $1$, and rounding errors are not magnified. This is called **partial pivoting**.
:::

The program below carries out the five steps with exact fractions, so the result is free of rounding.

```python Gaussian elimination with fractions
from fractions import Fraction

def solve(M):
    M = [[Fraction(x) for x in row] for row in M]
    n = len(M)
    for k in range(n):
        p = max(range(k, n), key=lambda i: abs(M[i][k]))  # the largest pivot
        if M[p][k] == 0:
            return None                                   # a pivot is missing
        M[k], M[p] = M[p], M[k]
        for i in range(k + 1, n):
            m = M[i][k] / M[k][k]
            M[i] = [a - m * b for a, b in zip(M[i], M[k])]
    x = [0] * n
    for k in reversed(range(n)):                          # from the bottom up
        rest = sum(M[k][j] * x[j] for j in range(k + 1, n))
        x[k] = (M[k][n] - rest) / M[k][k]
    return x

print(*solve([[2, 1, -1, 8], [4, 3, 1, 26], [-2, 1, 2, 2]]))
print(*solve([[1, 2, 3], [3, 4, 4]]))
print(solve([[1, 2, 3], [2, 4, 5]]))
>>> uscita
3 4 2
-2 5/2
None
```

## Common mistakes {#errori}

::: errore Neglected constant term
The move applies to the whole row. Whoever changes the coefficients and leaves the number to the right of the bar untouched writes a different equation, and the final check fails. It is best to write the augmented matrix and calculate from left to right, one number at a time.
:::

::: errore Zero pivot
In $\left(\begin{array}{rr|r}0&2&4\\3&1&5\end{array}\right)$ the first number is zero, and the multiplier $3/0$ makes no sense. Some conclude that the system is impossible. It is enough to swap the rows: $y=2$ and $x=1$.
:::

::: errore Already modified row used as reference
To clear the first column we use the first row, for the second column the second row. If a number of the second column is cleared using the first row again, a non-zero number reappears in the first column, and the work done is lost.
:::

## Exercises {#esercizi}

::: esercizio System of two equations [base]
Solve by elimination $x+2y=5$, $3x+4y=11$.
>>> soluzione
**The multiplier.** $3/1=3$, so $R_2\leftarrow R_2-3R_1$.
---
**The steps.** The second row becomes $(0,\,-2\mid -4)$.
---
**Backwards.** $y=2$ and $x=5-4=1$. Check: $3+8=11$.
:::

::: esercizio System requiring a row exchange [base]
Solve $y+z=5$, $x+y=3$, $x+z=4$.
>>> soluzione
**The swap.** The first row has zero in the column of $x$. We swap it with the second: $(1,1,0\mid 3)$, $(0,1,1\mid 5)$, $(1,0,1\mid 4)$.
---
**The moves.** $R_3\leftarrow R_3-R_1$ gives $(0,-1,1\mid 1)$, then $R_3\leftarrow R_3+R_2$ gives $(0,0,2\mid 6)$.
---
**Backwards.** $z=3$, $y=2$, $x=1$.
:::

::: esercizio System with one free variable [medio]
Solve $x+y+2z=4$, $2x+3y+3z=10$, $x+2y+z=6$.
>>> soluzione
**First column.** $R_2\leftarrow R_2-2R_1$ gives $(0,1,-1\mid 2)$, $R_3\leftarrow R_3-R_1$ gives $(0,1,-1\mid 2)$.
---
**Second column.** $R_3\leftarrow R_3-R_2$ gives a row of zeros. There are two pivots: $z=t$ is free.
---
**The solutions.** $y=2+t$ and $x=4-(2+t)-2t=2-3t$. In vectors: $(2,2,0)+t(-3,1,1)$.
:::

::: esercizio Cubic scaling of the running time [medio]
A program takes $3$ seconds to solve a system with $2000$ unknowns. How long will it take, roughly, with $6000$? And of elimination and back substitution, which grows more?
>>> soluzione
**The factor.** The unknowns are multiplied by $3$, the operations of elimination by $3^3=27$.
---
**The time.** About $3\cdot 27=81$ seconds.
---
**The comparison.** Back substitution grows as $n^2$, so by a factor $9$. For large $n$ it weighs less and less: almost all the time goes into elimination.
:::

::: esercizio Systems with the same matrix [avanzato]
With the matrix $\begin{pmatrix}1&2\\3&5\end{pmatrix}$ three systems must be solved, with constant terms $(1,0)$, $(0,1)$ and $(4,11)$. How can it be done with a single elimination? What do the first two solutions side by side represent?
>>> soluzione
**The idea.** The moves depend on the coefficients alone, so the three constant terms are written in three columns: $\left(\begin{array}{rr|rrr}1&2&1&0&4\\3&5&0&1&11\end{array}\right)$.
---
**The moves.** $R_2\leftarrow R_2-3R_1$ gives $(0,-1\mid -3,1,-1)$. Changing sign, $(0,1\mid 3,-1,1)$. Finally $R_1\leftarrow R_1-2R_2$ gives $(1,0\mid -5,2,2)$.
---
**The solutions.** By columns: $(-5,3)$, $(2,-1)$ and $(2,1)$.
---
**The first two side by side.** They form $\begin{pmatrix}-5&2\\3&-1\end{pmatrix}$, the inverse matrix: multiplied by $(4,11)$ it gives $(-20+22,\;12-11)=(2,1)$, the third solution. The procedure returns in the station on [matrices and determinants](unit:matrici-e-determinanti-3).
:::

## Did you get it? {#domande}

::: domanda Multiplier of an elimination
The pivot is $5$ and the number to be cleared is $-3$. Which move works?
( ) $R_i\leftarrow R_i-\tfrac35R_r$ | We would get $-3-3=-6$: the sign is wrong.
(x) $R_i\leftarrow R_i+\tfrac35R_r$ | Indeed $-3+\tfrac35\cdot 5=0$.
( ) $R_i\leftarrow R_i+3R_r$ | We would get $-3+15=12$: the division by the pivot is missing.
:::

::: domanda Partial pivoting
A program chooses the largest number in absolute value in the column. For what reason?
( ) Because there are fewer operations. | The number of operations is the same with any non-zero pivot.
( ) Because otherwise the solution would change even with exact numbers. | With exact fractions every choice leads to the same solution.
(x) Because the multipliers stay small and rounding errors grow less. | A huge multiplier also magnifies the errors of the row being added.
:::

::: domanda Preservation of the zeros already obtained
During elimination the zeros of the first column stay zeros even while working on the second. Why?
(x) Because the row used as a tool already has zero in the first column. | Adding a multiple of zero leaves the zero in place.
( ) Because the first column is deleted from the system. | The column remains, and its unknown is obtained at the end from the first row.
( ) Because the pivot of the second column always equals $1$. | The pivot can be any non-zero number.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Work one column at a time: pivot, multipliers, zeros below, row set aside.
- The multiplier is the number to be cleared divided by the pivot.
- A zero pivot is cured by a swap; if the whole column is zero we move on.
- The echelon form is reached with about $\tfrac23n^3$ operations, and the climb back takes $n^2$.
- With rounded numbers choose the largest pivot of the column.
:::

**Before this lesson**: [Echelon form, rank and free parameters](unit:sistemi-lineari-2).

**After this lesson**: [Networks, balancing of reactions, interpolation](unit:sistemi-lineari-4), where systems are built starting from a problem.

**Further reading**: G. Golub and C. Van Loan, *Matrix Computations*, on elimination and pivoting; L. Trefethen and D. Bau, *Numerical Linear Algebra*, the lectures on stability.
