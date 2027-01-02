---
unit: sistemi-lineari-2
titolo: Echelon form, rank and free parameters
sottotitolo: Echelon matrices, the Rouché-Capelli theorem, the structure of the solutions
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Independent equations of a system
A system has four unknowns and three equations:

$$\begin{cases}x_1+2x_2+x_3+x_4=4\\2x_1+4x_2+3x_3+x_4=9\\x_1+2x_2+2x_3=5\end{cases}$$

Does it have solutions? And if it has infinitely many, how many numbers can be chosen freely?
:::

With four unknowns there is no drawing to look at. Examining the numbers, the second equation minus the first gives $x_1+2x_2+2x_3=5$, which is the third. Three equations are written, and only two pieces of information are independent. In a system of fifty equations such a coincidence would escape anyone, and a reliable way to uncover it is needed.

## The idea in words {#idea}

::: idea A staircase that counts by itself
With moves on the rows every system can be brought to a form in which each equation starts further to the right than the previous one. In that form the redundant equations become rows of zeros and can be seen. The number of steps tells how many pieces of information there really were; the unknowns without a step are those that can be chosen.
:::

Think of a group of witnesses. After hearing them all, the statements are rearranged so that each one adds something to those already read. Whoever repeats what others have said ends up at the bottom, with a blank sheet. Whoever contradicts the others ends up at the bottom with a sheet that says “zero equals one”.

The analogy has two limits.

- A witness repeats a whole sentence. A row may be redundant because it is the sum of three others, each multiplied by a different number, and to the eye it looks new.
- Among witnesses one can point at the liar. In an impossible system the contradiction belongs to the whole: removing any one of the rows involved is often enough to make it disappear.

## The guided experiment {#esperimento}

::: previsione Free variable and missing pivot
The system of the problem, once in echelon form, has a row of zeros. How many unknowns will remain free?
( ) None, because there are three equations to start with.
( ) One, the difference between four unknowns and three equations.
(x) Two, the difference between four unknowns and two steps.
( ) Four, because the solutions are infinitely many.
>>> esito
The steps are what counts. The non-zero rows are two, and each allows one unknown to be obtained from the others. Of the four unknowns two are obtained and two are chosen. Counting the original equations would give a single freedom, and it would be wrong precisely because one of them was a repetition.
:::

::: laboratorio gauss
{"matrice":[[1,2,1,1,4],[2,4,3,1,9],[1,2,2,0,5]]}
---
Press “Next move” until the matrix is reduced. Count the steps and look at the columns where they are missing: they are the second and the fourth.
:::

In the final form the two remaining rows say $x_1+2x_2+2x_4=3$ and $x_3-x_4=1$. Each value of $x_2$ and of $x_4$ determines the other two numbers. If the last constant term were changed from $5$ to $6$, the row of zeros would become $0=1$: the same repetition, with a lie in the constant term, makes everything impossible.

## The formalism {#formalismo}

::: definizione Augmented matrix and elementary operations
The **augmented matrix** of $A\vect{x}=\vect{b}$ is $(A\mid\vect{b})$, the coefficient matrix with the column of constant terms added. There are three **elementary operations** on rows: swapping two rows, $R_i\leftrightarrow R_j$; multiplying a row by a number $k\neq 0$; adding to a row a multiple of another, $R_i\leftarrow R_i+kR_j$ with $j\neq i$.
:::

Each can be undone by an operation of the same type, and for this reason the solutions stay the same.

::: definizione Echelon matrix, pivot, rank
A matrix is in **echelon form** if the zero rows are at the bottom and the first non-zero element of each row lies further to the right than that of the previous row. Those first elements are called **pivots**. The matrix is in **reduced** form if every pivot equals $1$ and is the only non-zero element of its column. The **rank** of $A$, written $\operatorname{rg}A$, is the number of pivots of one of its echelon forms.
:::

Echelon forms of the same matrix may contain different numbers, depending on the moves chosen. The number of pivots and the columns they fall in are always the same, and the reduced form is unique.

::: lettura The augmented matrix after the moves
{"w":420,"h":204,"items":[{"t":"poly","pts":[[56,50],[56,96],[180,96],[180,142],[390,142]],"c":"accent","w":2.4},{"t":"line","p":[330,40,330,186],"c":"muted"},{"t":"rect","vuoto":true,"p":[125,46,46,136],"c":"force2","r":8,"dash":true,"parte":"l"},{"t":"rect","vuoto":true,"p":[249,46,46,136],"c":"force2","r":8,"dash":true,"parte":"l"},{"t":"circle","vuoto":true,"p":[86,72,17],"c":"force","parte":"p"},{"t":"text","p":[86,78],"s":"1","size":19,"c":"force","parte":"p"},{"t":"text","p":[148,78],"s":"2","size":19,"c":"force2","parte":"l"},{"t":"text","p":[210,78],"s":"0","size":19,"c":"ax"},{"t":"text","p":[272,78],"s":"2","size":19,"c":"force2","parte":"l"},{"t":"text","p":[360,78],"s":"3","size":19,"c":"force3","parte":"b"},{"t":"text","p":[86,124],"s":"0","size":19,"c":"ax"},{"t":"text","p":[148,124],"s":"0","size":19,"c":"force2","parte":"l"},{"t":"circle","vuoto":true,"p":[210,118,17],"c":"force","parte":"p"},{"t":"text","p":[210,124],"s":"1","size":19,"c":"force","parte":"p"},{"t":"text","p":[272,124],"s":"−1","size":19,"c":"force2","parte":"l"},{"t":"text","p":[360,124],"s":"1","size":19,"c":"force3","parte":"b"},{"t":"text","p":[86,170],"s":"0","size":19,"c":"muted","parte":"z"},{"t":"text","p":[148,170],"s":"0","size":19,"c":"muted","parte":"z"},{"t":"text","p":[210,170],"s":"0","size":19,"c":"muted","parte":"z"},{"t":"text","p":[272,170],"s":"0","size":19,"c":"muted","parte":"z"},{"t":"text","p":[360,170],"s":"0","size":19,"c":"muted","parte":"z"},{"t":"text","p":[86,32],"s":"x₁","size":16,"i":true,"c":"force","parte":"p"},{"t":"text","p":[148,32],"s":"x₂","size":16,"i":true,"c":"force2","parte":"l"},{"t":"text","p":[210,32],"s":"x₃","size":16,"i":true,"c":"force","parte":"p"},{"t":"text","p":[272,32],"s":"x₄","size":16,"i":true,"c":"force2","parte":"l"}]}
---
$$\parte{p}{x_1}+2\,\parte{l}{x_2}+2\,\parte{l}{x_4}=\parte{b}{3},\qquad \parte{p}{x_3}-\parte{l}{x_4}=\parte{b}{1}$$

[p] $x_1,\;x_3$ : the pivot unknowns: each is obtained from its own row
[l] $x_2,\;x_4$ : the free unknowns, in the columns without a pivot: they are chosen at will
[b] $3,\;1$ : the constant terms after the moves
[z] $0=0$ : the row that was a repetition of the others
:::

::: legge Rouché-Capelli theorem
The system $A\vect{x}=\vect{b}$ in $n$ unknowns has solutions if and only if $\operatorname{rg}A=\operatorname{rg}(A\mid\vect{b})$. In that case the solutions depend on $n-\operatorname{rg}A$ free parameters.
:::

| Comparison of ranks | What the steps show | Solutions |
|---|---|---|
| $\operatorname{rg}(A\mid\vect{b})=\operatorname{rg}A+1$ | a pivot in the column of constant terms | none |
| ranks equal to $n$ | one pivot for every unknown | one |
| equal ranks smaller than $n$ | some columns without a pivot | infinitely many |

Since each row carries at most one pivot, and so does each column, the rank is at most the number of rows and at most the number of columns. A useful fact follows before any calculation: a compatible system with fewer equations than unknowns always has infinitely many solutions, because there are too few pivots to cover all the columns. With more equations than unknowns the opposite often happens. The extra rows must reduce to zero, and a single constant term out of place is enough to make one of them impossible.

It remains to describe the set of solutions when they are infinitely many. The system $A\vect{x}=\vect{0}$, with the same coefficients and zero constant terms, is called the **associated homogeneous** system. It always has at least the zero solution, and all the others describe the freedoms of the system.

::: legge Structure of the solutions
If $\vect{p}$ is a solution of $A\vect{x}=\vect{b}$, the solutions are exactly the vectors $\vect{p}+\vect{h}$, with $\vect{h}$ a solution of $A\vect{x}=\vect{0}$.
:::

In the opening problem, choosing $x_2=x_4=0$ gives $\vect{p}=(3,0,1,0)$. The freedoms correspond to the vectors $(-2,1,0,0)$ and $(-2,0,1,1)$, obtained by setting one free unknown at a time to $1$ in the homogeneous system. Hence

$$\vect{x}=\begin{pmatrix}3\\0\\1\\0\end{pmatrix}+s\begin{pmatrix}-2\\1\\0\\0\end{pmatrix}+t\begin{pmatrix}-2\\0\\1\\1\end{pmatrix}.$$

Read this way, the formula separates two pieces of information. The vector $\vect{p}$ tells where the set of solutions lies, and depends on the constant terms. The vectors multiplying $s$ and $t$ tell in which directions one can move while staying inside, and depend on the coefficients alone. With one parameter the set is a line, with two a plane, with none a point. When the constant terms change, the set moves parallel to itself, or disappears.

## The proofs {#dimostrazione}

**Rouché-Capelli.** Elementary operations preserve the solutions, so we may assume $(A\mid\vect{b})$ is already in reduced form. A pivot in the column of constant terms means a row $0=1$, and the system is impossible. The pivots of $(A\mid\vect{b})$ are those of $A$ plus, possibly, the one in the column of $\vect{b}$: the two ranks differ exactly when this pivot is present.

If it is absent, every non-zero row has its pivot in a column of $A$ and states that the pivot unknown, added to a combination of free unknowns, equals a number. Given any values of the $n-\operatorname{rg}A$ free unknowns, each row provides the value of its own unknown, in one way only. $\square$

**Structure of the solutions.** If $A\vect{p}=\vect{b}$ and $A\vect{h}=\vect{0}$, then $A(\vect{p}+\vect{h})=\vect{b}+\vect{0}=\vect{b}$. Conversely, if $\vect{q}$ is any solution, the difference $\vect{h}=\vect{q}-\vect{p}$ satisfies $A\vect{h}=\vect{b}-\vect{b}=\vect{0}$, and $\vect{q}=\vect{p}+\vect{h}$. $\square$

::: approfondimento Uniqueness of the rank
Two echelon forms of the same $A$ describe the same homogeneous system, so they have the same solutions of $A\vect{x}=\vect{0}$. A column has no pivot when its unknown can be different from zero while all those to its right vanish. This condition is about the solutions and ignores the moves: the free columns are therefore the same in both forms, and with them the number of pivots.
:::

## Worked examples {#esempi}

::: esempio Row reduction of a system
**First column.** With $R_2\leftarrow R_2-2R_1$ and $R_3\leftarrow R_3-R_1$ we get

$$\left(\begin{array}{rrrr|r}1&2&1&1&4\\0&0&1&-1&1\\0&0&1&-1&1\end{array}\right).$$

**Third column.** The second column, below the first row, is already zero: the next step falls in the third. With $R_3\leftarrow R_3-R_2$ the last row vanishes.

**Reduced form.** With $R_1\leftarrow R_1-R_2$ the number above the pivot is removed:

$$\left(\begin{array}{rrrr|r}1&2&0&2&3\\0&0&1&-1&1\\0&0&0&0&0\end{array}\right).$$

**The reading.** The ranks of $A$ and of the augmented matrix are both $2$. The unknowns are $4$, so the free parameters are $2$.
:::

::: esempio Rank as a parameter varies
Study, as $k$ varies, the system with augmented matrix $\left(\begin{array}{rrr|r}1&1&1&1\\1&k&1&1\\1&1&k&2\end{array}\right)$.

**The moves.** Subtracting the first row from the other two:

$$\left(\begin{array}{rrr|r}1&1&1&1\\0&k-1&0&0\\0&0&k-1&1\end{array}\right).$$

**If $k\neq 1$** there are three pivots, one per unknown. The solution is unique: $z=\dfrac{1}{k-1}$, $y=0$, $x=1-\dfrac{1}{k-1}=\dfrac{k-2}{k-1}$.

**If $k=1$** the third row says $0=1$. The rank of $A$ is $1$, that of the augmented matrix is $2$, and the system is impossible. Dividing by $k-1$ without discussing the case $k=1$ would have hidden this possibility.
:::

## Common mistakes {#errori}

::: errore Simultaneous operations on different rows
Performing $R_1\leftarrow R_1-R_2$ and $R_2\leftarrow R_2-R_1$ together, reading the old values in both, is wrong: the two new rows are opposites of each other, and a piece of information has been lost. Moves are carried out one after the other, and each uses the rows as they are at that moment.
:::

::: errore Rank read on the unreduced matrix
A matrix with three rows, all different, can have rank $2$, as in the opening problem. The rank is counted on the steps, after the moves.
:::

::: errore Mixed row and column operations
Moves on rows preserve the solutions. Adding to a column a multiple of another changes the meaning of the unknowns, and the solution read at the end belongs to another problem. To solve a system we work on rows only.
:::

## Exercises {#esercizi}

::: esercizio Number of free parameters [base]
A compatible system has $7$ unknowns, $5$ equations and rank $4$. How many free parameters does it have? How many equations were redundant?
>>> soluzione
**The parameters.** They are $n-\operatorname{rg}A=7-4=3$.
---
**The equations.** The non-zero rows of the echelon form are $4$, so one of the $5$ was a combination of the others.
:::

::: esercizio Solutions from the reduced form [base]
The reduced form of a system is $\left(\begin{array}{rrr|r}1&0&-2&5\\0&1&3&-1\\0&0&0&0\end{array}\right)$. Write all the solutions.
>>> soluzione
**The free unknowns.** The third column has no pivot: $z=t$.
---
**The others.** $x=5+2t$ and $y=-1-3t$.
---
**In vector form.** $(x,y,z)=(5,-1,0)+t\,(2,-3,1)$: a line in space.
:::

::: esercizio System of three equations in three unknowns [medio]
Solve $x+y+z=6$, $x+2y+3z=14$, $2x+y-z=1$.
>>> soluzione
**First column.** $R_2\leftarrow R_2-R_1$ and $R_3\leftarrow R_3-2R_1$ give $y+2z=8$ and $-y-3z=-11$.
---
**Second column.** Adding the two: $-z=-3$, so $z=3$. There are three pivots and the solution is unique.
---
**Backwards.** $y=8-6=2$ and $x=6-2-3=1$. Check in the third: $2+2-3=1$.
:::

::: esercizio Compatibility condition [medio]
Which relation must $a$, $b$ and $c$ satisfy for the system $x+y=a$, $y+z=b$, $x+2y+z=c$ to have solutions?
>>> soluzione
**The moves.** $R_3\leftarrow R_3-R_1$ gives $y+z=c-a$. Then $R_3\leftarrow R_3-R_2$ gives $0=c-a-b$.
---
**The condition.** The system is compatible exactly when $c=a+b$.
---
**The meaning.** The left-hand side of the third equation is the sum of the first two. The constant terms must obey the same relation.
:::

::: esercizio System with given solutions [avanzato]
Find a linear system in three unknowns whose solutions are exactly the points $(1,0,2)+t\,(1,1,-1)$.
>>> soluzione
**Eliminating the parameter.** From $y=t$ we have $x=1+y$ and $z=2-y$.
---
**The equations.** $x-y=1$ and $y+z=2$.
---
**Checking the steps.** There are two pivots and three unknowns: one parameter remains, as required. The solutions are indeed a line.
---
**The answer is not unique.** Any system obtained from this one by elementary operations, for example $x+z=3$ and $y+z=2$, is equally good.
:::

## Did you get it? {#domande}

::: domanda Underdetermined homogeneous system
A homogeneous system has $3$ equations and $5$ unknowns. What is certainly true?
( ) It has only the zero solution. | The pivots are at most $3$, so at least two unknowns stay free and give solutions other than zero.
(x) It has infinitely many solutions. | The zero solution is always there, and with at most $3$ pivots at least $5-3=2$ free parameters remain.
( ) It may be impossible. | A homogeneous system always has the zero solution: with zero constant terms a row $0=1$ cannot appear.
:::

::: domanda Pivot in the constants column
In the echelon form of the augmented matrix a pivot lies in the column of constant terms. What does it mean?
(x) The system is impossible. | That row has all zero coefficients and a non-zero constant term: it says $0=c$ with $c\neq 0$.
( ) The last unknown is free. | The column of constant terms is outside the group of unknowns, and a pivot indicates the opposite of freedom anyway.
( ) The solutions are infinitely many. | Infinitely many solutions are recognised from the columns of $A$ without a pivot, provided the system is compatible.
:::

::: domanda Mean and difference of two solutions
$\vect{p}$ and $\vect{q}$ solve $A\vect{x}=\vect{b}$, with $\vect{b}\neq\vect{0}$. Which vector solves the same system?
( ) $\vect{p}+\vect{q}$ | We get $A(\vect{p}+\vect{q})=2\vect{b}$, different from $\vect{b}$.
( ) $\vect{p}-\vect{q}$ | We get $\vect{0}$: the difference solves the associated homogeneous system.
(x) $\tfrac12\vect{p}+\tfrac12\vect{q}$ | $A$ gives $\tfrac12\vect{b}+\tfrac12\vect{b}=\vect{b}$. It is the point halfway between the two solutions.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The three elementary operations on rows preserve the solutions.
- In echelon form we count the pivots: their number is the rank.
- The system has solutions when the rank of the coefficients and that of the augmented matrix coincide.
- The free parameters are the unknowns minus the rank.
- Every solution is a particular solution plus a solution of the homogeneous system.
:::

**Before this lesson**: [Linear equations and their solution set](unit:sistemi-lineari-1).

**After this lesson**: [The Gaussian elimination algorithm](unit:sistemi-lineari-3), with the complete algorithm and its cost; [Vector spaces, bases, dimension](unit:spazi-basi-e-dimensione-2), where the number of free parameters becomes a dimension.

**Further reading**: S. Lang, *Linear Algebra*, the chapters on systems and rank; G. Strang, *Introduction to Linear Algebra*, on free columns and the complete solution.
