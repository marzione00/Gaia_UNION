---
unit: sistemi-lineari-1
titolo: Linear equations and their solution set
sottotitolo: Lines, combinations and the three possible outcomes
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Mixture of two solutions
A laboratory has two solutions of water and alcohol, one at $20\%$ and one at $50\%$. It needs $9$ litres at $30\%$. How many litres come from the first and how many from the second?
:::

There are two unknowns: $x$ litres of the first solution, $y$ of the second. There are as many requirements. The first is about volume, $x+y=9$. The second is about alcohol: $0.2x+0.5y$ must equal $30\%$ of $9$, that is $2.7$ litres. Multiplying by ten removes the decimals and leaves $2x+5y=27$.

Each requirement, on its own, has infinitely many answers: nine litres in all can be $4$ and $5$, or $8$ and $1$, or $6.5$ and $2.5$. The question is which pairs meet both conditions together.

## The idea in words {#idea}

::: idea Each equation discards some points
A pair of numbers is a point of the plane. A linear equation keeps the points of one line and discards all the others. Solving a system means finding the points that survive every round: those the lines have in common.
:::

This is how a phone is located, or a treasure map read. One clue says “you are on this road”, another says “you are on that one”, and the crossroads answers. Each clue narrows the area, and no single clue narrows it to a point.

The analogy has two limits.

- The clues of a map are written by someone who knows the answer, so they agree. Equations can contradict each other, and then no point satisfies them.
- A map has two dimensions. With three unknowns each equation is a plane in space, with ten unknowns the drawing disappears, while the calculation stays the same.

There is also a second way to read the same problem, and it pays to keep both in mind. In the second way $x$ and $y$ are doses. One litre of the first solution brings $1$ litre of volume and, in the chosen scale, $2$ parts of alcohol: it is the vector $(1,2)$. One litre of the second is the vector $(1,5)$. We look for the doses that add the two vectors up to $(9,27)$. The lines are the rows of the system, the vectors are its columns.

## The guided experiment {#esperimento}

The lab starts from the system $2x+y=5$, $x-y=1$, written as a table: the coefficients on the left of the bar, the constant terms on the right. Each row has its own line.

::: previsione Invariance of the solution set
The first row multiplied by $-\tfrac12$ is added to the second row. What stays the same in the drawing?
( ) Both lines, because the operation is allowed.
( ) The second line, which only changes the way it is written.
(x) The first line and the meeting point.
( ) Only the slope of the second line.
>>> esito
The second row becomes $0,\,-\tfrac32,\,-\tfrac32$, that is $y=1$: the second line turns around the common point until it lies horizontal. The point $(2,1)$ stays, because whoever satisfies two equations also satisfies their combination. Once the line is horizontal, one of the two unknowns can be read at a glance.
:::

::: laboratorio gauss
{"matrice":[[2,1,5],[1,-1,1]]}
---
Apply the suggested move with $k=-1/2$ and watch the orange line. Then go on with “Next move”: in the end one line is vertical and one horizontal, and the point is written in the last column.
:::

The drawing shows the point of the whole method to come. Solving a system means replacing it with another, more convenient one that has the same common points. The lines change at every move; the answer was there from the start.

## The formalism {#formalismo}

::: definizione Linear equation and linear system
A **linear equation** in the unknowns $x_1,\dots,x_n$ has the form $a_1x_1+a_2x_2+\dots+a_nx_n=b$, where $a_1,\dots,a_n$ and $b$ are given numbers. A **linear system** is a list of linear equations in the same unknowns. A **solution** is an $n$-tuple of numbers that satisfies them all.
:::

The word *linear* rules out products of unknowns, powers and roots: $xy=3$ and $x^2+y=1$ are excluded. The numbers of the system are gathered in a matrix and a vector, and the system becomes a single equality, $A\vect{x}=\vect{b}$. For the opening problem

$$\begin{pmatrix}1&1\\2&5\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}9\\27\end{pmatrix}.$$

::: lettura The same system read by columns
{"w":460,"h":278,"items":[{"t":"axes","o":[46,250],"x":[390,"volume"],"y":[232,"alcohol"],"sx":34,"sy":8,"xt":[[3,"3"],[6,"6"],[9,"9"]],"yt":[[12,"12"],[27,"27"]]},{"t":"circle","p":[80,234,3.2],"c":"force","parte":"x"},{"t":"circle","p":[114,218,3.2],"c":"force","parte":"x"},{"t":"circle","p":[148,202,3.2],"c":"force","parte":"x"},{"t":"circle","p":[182,186,3.2],"c":"force","parte":"x"},{"t":"circle","p":[216,170,3.2],"c":"force","parte":"x"},{"t":"arrow","p":[46,250,250,154],"c":"force","parte":"x"},{"t":"arrow","p":[250,154,352,34],"c":"force2","parte":"y"},{"t":"circle","p":[284,114,3.2],"c":"force2","parte":"y"},{"t":"circle","p":[318,74,3.2],"c":"force2","parte":"y"},{"t":"arrow","p":[46,250,80,234],"c":"force3","w":3.6,"parte":"a"},{"t":"text","p":[64,222],"s":"(1, 2)","size":14,"c":"force3","parte":"a"},{"t":"arrow","p":[250,154,284,114],"c":"force4","w":3.6,"parte":"c"},{"t":"text","p":[314,130],"s":"(1, 5)","size":14,"c":"force4","parte":"c"},{"t":"text","p":[134,188],"s":"6 ×","size":15,"c":"force","parte":"x"},{"t":"text","p":[276.4,86],"s":"3 ×","size":15,"c":"force2","parte":"y"},{"t":"circle","p":[352,34,6],"c":"accent","parte":"b"},{"t":"text","p":[350,22],"s":"(9, 27)","size":15,"c":"accent","parte":"b"}]}
---
$$\parte{x}{x}\,\parte{a}{\begin{pmatrix}1\\2\end{pmatrix}}+\parte{y}{y}\,\parte{c}{\begin{pmatrix}1\\5\end{pmatrix}}=\parte{b}{\begin{pmatrix}9\\27\end{pmatrix}}$$

In the drawing the vertical scale is compressed, so that everything fits.
[a] $\begin{pmatrix}1\\2\end{pmatrix}$ : one litre of the first solution, that is the first column of the matrix
[c] $\begin{pmatrix}1\\5\end{pmatrix}$ : one litre of the second solution, the second column
[x] $x$ : how many times the first column is taken, here $6$
[y] $y$ : how many times the second is taken, here $3$
[b] $\begin{pmatrix}9\\27\end{pmatrix}$ : the target, the volume and alcohol required
:::

::: definizione Linear combination
A **linear combination** of the vectors $\vect{a}_1,\dots,\vect{a}_n$ is a sum $x_1\vect{a}_1+\dots+x_n\vect{a}_n$, where $x_1,\dots,x_n$ are numbers. The system $A\vect{x}=\vect{b}$ has a solution exactly when $\vect{b}$ is a linear combination of the columns of $A$.
:::

Two lines in the plane meet, are parallel, or coincide. There are thus three possible outcomes, and they remain three with any number of equations and unknowns.

| By rows | By columns | Solutions |
|---|---|---|
| the lines meet in one point | $\vect{b}$ is reached in one way only | one |
| the lines coincide | $\vect{b}$ is reached in infinitely many ways | infinitely many |
| the lines are parallel and distinct | $\vect{b}$ is out of reach | none |

With three unknowns the drawing changes objects and keeps the reasoning. Each equation is a plane. Two planes usually meet along a line, and a third plane cuts that line at a point: this is the case of the unique solution. If the third plane contains the line, the solutions are infinitely many; if it runs beside it, parallel, there are none. The impossible case can also occur when the planes meet two by two, like the three sides of a tent: each pair has a line in common, and no point belongs to all three.

The reading by columns has an advantage when there are many equations. A system of one hundred equations in two unknowns is hard to picture as one hundred lines. By columns a single question remains: does the vector $\vect{b}$, which has one hundred numbers, lie in the plane formed by the combinations of two vectors? As a rule the answer is negative, and the station on [projections](unit:ortogonalita-e-minimi-quadrati-1) shows how to look for the nearest point instead.

## The proofs {#dimostrazione}

::: legge Number of solutions
A linear system with two different solutions has infinitely many.
:::

**Proof.** Let $\vect{p}$ and $\vect{q}$ be two different solutions of $A\vect{x}=\vect{b}$. For every number $t$ consider $\vect{x}_t=\vect{p}+t(\vect{q}-\vect{p})$, a point of the line through $\vect{p}$ and $\vect{q}$. Multiplication by $A$ respects sums and multiples, so

$$A\vect{x}_t=A\vect{p}+t(A\vect{q}-A\vect{p})=\vect{b}+t(\vect{b}-\vect{b})=\vect{b}.$$

Every $\vect{x}_t$ is a solution. Since $\vect{q}-\vect{p}\neq\vect{0}$, different values of $t$ give different points, and the solutions are infinitely many. $\square$

::: legge Invariance of the solutions under combinations
If in a system the equation $E_i$ is replaced by $E_i+kE_j$, with $j\neq i$ and $k$ any number, the solutions stay the same.
:::

**Proof.** Whoever satisfies $E_i$ and $E_j$ also satisfies $E_i+kE_j$, since equalities are added to equalities: no solution is lost. Conversely, the new system leads back to the old one through a move of the same kind, adding to $E_i+kE_j$ the equation $E_j$ multiplied by $-k$. The same argument, run backwards, shows that no solution has been added. $\square$

## Worked examples {#esempi}

::: esempio System for a mixture
Solve $x+y=9$, $2x+5y=27$.

**A combination that eliminates $x$.** Subtract twice the first equation from the second: $2x+5y-2(x+y)=27-18$, that is $3y=9$ and $y=3$.

**The other unknown.** From the first, $x=9-3=6$.

**The check.** Six litres at $20\%$ contain $1.2$ litres of alcohol, three litres at $50\%$ contain $1.5$. In all $2.7$ litres out of $9$: $30\%$.

**The reading by columns.** $6\,(1,2)+3\,(1,5)=(6+3,\;12+15)=(9,27)$.
:::

::: esempio Discussion of a system with parameters
How many solutions does the system $x+2y=3$, $2x+ky=c$ have, as $k$ and $c$ vary?

**The combination.** Subtracting twice the first from the second leaves $(k-4)\,y=c-6$.

**If $k\neq 4$** we can divide: $y=\dfrac{c-6}{k-4}$, and then $x=3-2y$. There is exactly one solution, whatever $c$ is. The lines have different slopes and they meet.

**If $k=4$ and $c=6$** what is left is $0=0$, always true. The second equation is twice the first, the lines coincide and the solutions are $(3-2t,\;t)$ for every $t$.

**If $k=4$ and $c\neq 6$** what is left is $0=c-6$, which is false. The lines are parallel and no point will do.
:::

## Common mistakes {#errori}

::: errore Counting equations as a criterion
“Two equations and two unknowns, hence one solution.” The count gives only an expectation. The equations $x+2y=3$ and $2x+4y=6$ are two on paper and one in substance; with $2x+4y=7$ in place of the second the solutions disappear.
:::

::: errore Identity $0=0$ read as the zero solution
When the calculation reaches $0=0$ some conclude $x=0$ and $y=0$. The equality $0=0$ says that one equation was redundant and points to infinitely many solutions, provided the others are compatible. It is a false equality, such as $0=1$, that signals the absence of solutions.
:::

::: errore Check of a single equation
The pair $(4,5)$ satisfies $x+y=9$, and whoever stops at the first check accepts it. A solution must pass every equation: in the second $(4,5)$ gives $8+25=33$, far from $27$.
:::

## Exercises {#esercizi}

::: esercizio System for museum tickets [base]
A museum sold $50$ tickets, full price at $8$ euros and reduced at $5$ euros, taking $310$ euros. How many were full price?
>>> soluzione
**The equations.** With $x$ full and $y$ reduced: $x+y=50$ and $8x+5y=310$.
---
**The combination.** Subtract five times the first from the second: $3x=310-250=60$, so $x=20$.
---
**The check.** $20$ full and $30$ reduced: $160+150=310$ euros.
:::

::: esercizio Classification of three systems [base]
Without finding the solutions, say how many there are for: a) $3x-y=2$, $6x-2y=4$; b) $3x-y=2$, $6x-2y=5$; c) $3x-y=2$, $x+y=2$.
>>> soluzione
**The comparison.** In a) and b) the second row of coefficients is twice the first: the lines have the same direction.
---
**The constant term decides.** In a) $4$ too is twice $2$: the lines coincide, infinitely many solutions. In b) twice $2$ is $4$, while there is $5$: parallel lines, no solution.
---
**The last one.** In c) the rows $(3,-1)$ and $(1,1)$ are not proportional, so the lines meet in a single point, $(1,1)$.
:::

::: esercizio Coefficients of a linear combination [medio]
Is the vector $(4,7)$ a linear combination of $(1,2)$ and $(2,3)$? With which coefficients? And of $(1,2)$ and $(2,4)$?
>>> soluzione
**The system.** We look for $x(1,2)+y(2,3)=(4,7)$, that is $x+2y=4$ and $2x+3y=7$.
---
**The solution.** Subtracting twice the first from the second: $-y=-1$, so $y=1$ and $x=2$. Indeed $2(1,2)+(2,3)=(4,7)$.
---
**The second case.** The vector $(2,4)$ is twice $(1,2)$: all the combinations are multiples of $(1,2)$. Since the second number of $(4,7)$ is different from twice the first, it stays out of reach.
:::

::: esercizio Concurrence of three lines [medio]
For which value of $c$ do the three lines $x+y=5$, $x-y=1$ and $2x+3y=c$ pass through the same point?
>>> soluzione
**The first two.** Adding them gives $2x=6$, so $x=3$ and $y=2$.
---
**The third.** The point $(3,2)$ must lie on the third line too: $c=2\cdot 3+3\cdot 2=12$.
---
**The reading.** With $c=12$ the system of three equations in two unknowns has one solution. With any other value it has none: the three lines form a triangle, and no point lies on all three.
:::

::: esercizio Difference of two solutions [avanzato]
The triples $(1,2,0)$ and $(3,1,1)$ are solutions of the same system $A\vect{x}=\vect{b}$. Find two more solutions, and a non-zero solution of $A\vect{x}=\vect{0}$.
>>> soluzione
**The difference.** Let $\vect{d}=(3,1,1)-(1,2,0)=(2,-1,1)$. Then $A\vect{d}=\vect{b}-\vect{b}=\vect{0}$: it is the required solution of $A\vect{x}=\vect{0}$.
---
**The line of solutions.** Every $(1,2,0)+t(2,-1,1)$ solves the system.
---
**Two examples.** With $t=2$ we get $(5,0,2)$, with $t=-1$ we get $(-1,3,-1)$. The matrix $A$ has remained unknown: linearity was enough.
:::

## Did you get it? {#domande}

::: domanda Possible number of solutions
Can a linear system have exactly two solutions?
( ) Yes, if there are two equations. | The number of equations matters little. Two different solutions determine a whole line of solutions.
(x) Never: with two it has infinitely many. | All the points of the line through the two solutions solve the system. Exactly two solutions are typical of quadratic equations.
( ) Yes, when the lines are parallel. | Parallel and distinct lines have no points in common, and coinciding lines have infinitely many.
:::

::: domanda Row and column interpretation
The system $A\vect{x}=\vect{b}$ has no solutions. What can be said about the columns of $A$?
(x) None of their linear combinations gives $\vect{b}$. | This is the reading by columns: solving the system means writing $\vect{b}$ as a combination of the columns.
( ) They are all equal to zero. | Zero columns would make the system impossible for every non-zero $\vect{b}$, yet proportional columns are enough.
( ) There are more of them than rows. | The number of columns decides little on its own: $x+y=1$, $x+y=2$ has two columns and two rows and is impossible.
:::

::: domanda Effect of an elementary operation
A multiple of another row is added to a row. What is the effect on the system?
( ) It changes the solutions, because it changes the lines. | The lines do change, and their common point stays the same.
( ) It removes an equation. | The number of rows stays the same. A row may become all zeros, when it was a combination of the others.
(x) It preserves the solutions exactly. | The move can be undone by a move of the same kind, so no solution is lost and none is added.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- By rows, each equation is a line or a plane, and the solutions are the common points.
- By columns, we look for the doses that combine the columns of $A$ into $\vect{b}$.
- The solutions are zero, one or infinitely many.
- Adding a multiple of one row to another changes the lines and preserves the solutions.
- $0=0$ signals a redundant equation, $0=1$ an impossible system.
:::

**Before this lesson**: first-degree equations and lines in the plane, in the first galaxy.

**After this lesson**: [Echelon form, rank and free parameters](unit:sistemi-lineari-2), where the table takes a shape that tells by itself how many solutions there are.

**Further reading**: G. Strang, *Introduction to Linear Algebra*, the opening chapter on the row picture and the column picture.
