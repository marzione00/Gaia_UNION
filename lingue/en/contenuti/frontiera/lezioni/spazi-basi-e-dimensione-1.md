---
unit: spazi-basi-e-dimensione-1
titolo: Linear combinations and independence
sottotitolo: Combinations of vectors, superfluous directions and coordinates
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Additive colour synthesis
Every point of a screen contains three tiny sources: one red, one green, one blue. By adjusting their intensity we obtain millions of colours. Would two be enough? Would a fourth be needed? And if the colours chosen for two sources were almost the same, what would be lost?
:::

The question concerns the number of independent ingredients that are enough to produce all the rest. It appears everywhere: how many controls a drone needs to reach every position, how many measurements are enough to reconstruct a signal, how many digits are needed to describe a state. Linear algebra gives it a name, **dimension**, and a method for calculating it.

## The idea in words {#idea}

::: idea Ingredients that no other can imitate
A group of vectors is a list of ingredients, and a combination is a recipe. If an ingredient can be obtained by mixing the others, it can be removed without losing any dish. When every remaining ingredient is irreplaceable and the list still produces everything, a basis has been found. The number of its elements is always the same, whatever road was followed to get there.
:::

A city map with perpendicular streets helps to see coordinates. To indicate a crossing two numbers are enough: how many blocks east, how many north. A third, diagonal street may shorten the walk, and no new crossing becomes reachable thanks to it.

The analogy has two limits.

- The streets of a city allow whole steps. With vectors we can use any quantities, including fractional and negative ones.
- Perpendicular streets are convenient, and the right angle is a luxury: any two directions, as long as they differ, still reach every point of the plane.

## The guided experiment {#esperimento}

::: previsione Combination of nearly parallel vectors
We want to reach the point $(3,2)$ by combining $\vect{b}_1=(1,1)$ and $\vect{b}_2=(1,\,0.9)$, two arrows that point in almost the same direction. What happens?
( ) It is impossible, because the two arrows are too similar.
( ) Small quantities are enough, more or less $1.5$ and $1.5$.
(x) It is possible, with large quantities of opposite sign.
( ) There are infinitely many ways.
>>> esito
The system $x+y=3$, $x+0.9y=2$ gives $0.1y=1$, that is $y=10$ and $x=-7$. The two arrows are independent, so the whole plane can be reached and in a single way. Similarity is paid for in another currency: we need huge quantities that largely compensate each other, and a small error on one arrow shifts the result a great deal.
:::

::: laboratorio trasformazioni
{"vista":"base","matrice":[[2,-1],[1,1]],"vettore":[3,3]}
---
The two coloured arrows are the basis, the point is the target. Read how many copies of each are needed. Then change the arrows: look for two directions that make the coordinates of the target whole, and finally try to put them on the same line.
:::

The point of the plane stays still while the arrows change, and the two numbers that describe it change with them. With $\vect{b}_1=(2,1)$ and $\vect{b}_2=(-1,1)$ the point $(3,3)$ is written $2\vect{b}_1+1\vect{b}_2$, so it has coordinates $2$ and $1$. Coordinates belong to the pair formed by the point and the basis: separated from the basis, they are two numbers without meaning.

When the two arrows end up on the same line the grid collapses. Targets off the line become unreachable, those on the line can be reached in infinitely many ways. It is the same fork met with linear systems, now read as a property of the arrows.

## The formalism {#formalismo}

::: definizione Linear combination and span
A **linear combination** of $\vect{v}_1,\dots,\vect{v}_k$ is a vector of the form $c_1\vect{v}_1+\dots+c_k\vect{v}_k$, with $c_1,\dots,c_k$ real numbers. The set of all the combinations is called the **span** and is written $\operatorname{span}(\vect{v}_1,\dots,\vect{v}_k)$.
:::

In three-dimensional space a non-zero vector generates a line through the origin, two vectors with different directions a plane through the origin, and three vectors that do not lie in the same plane generate everything.

::: definizione Dependence and independence
The vectors $\vect{v}_1,\dots,\vect{v}_k$ are **linearly independent** if the only combination that gives the zero vector has all its coefficients equal to zero. Otherwise they are **linearly dependent**.
:::

The definition treats all the vectors in the same way, without asking which one is superfluous. The link with the idea of a superfluous ingredient is a small law, proved further on.

::: legge Characterisation of dependence
The vectors $\vect{v}_1,\dots,\vect{v}_k$, with $k\ge 2$, are dependent exactly when at least one of them is a linear combination of the others.
:::

::: lettura The coordinates with respect to two arrows
{"w":440,"h":260,"items":[{"t":"line","p":[388.0,252.0,432.0,230.0],"c":"muted","w":1},{"t":"line","p":[70.0,252.0,8.0,190.0],"c":"muted","w":1},{"t":"line","p":[256.0,252.0,432.0,164.0],"c":"muted","w":1},{"t":"line","p":[202.0,252.0,44,94],"c":"muted","w":1},{"t":"line","p":[124.0,252.0,432.0,98.0],"c":"muted","w":1},{"t":"line","p":[334.0,252.0,132,50],"c":"muted","w":1},{"t":"line","p":[8.0,244.0,396,50],"c":"muted","w":1},{"t":"line","p":[432.0,218.0,222.0,8.0],"c":"muted","w":1},{"t":"line","p":[8.0,178.0,348.0,8.0],"c":"muted","w":1},{"t":"line","p":[432.0,86.0,354.0,8.0],"c":"muted","w":1},{"t":"line","p":[8.0,112.0,216.0,8.0],"c":"muted","w":1},{"t":"arrow","p":[176,226,264,182],"c":"force","w":3.4,"parte":"b"},{"t":"arrow","p":[264,182,352,138],"c":"force","w":3.4,"parte":"b"},{"t":"arrow","p":[352,138,308,94],"c":"force2","w":3.4,"parte":"c"},{"t":"arrow","p":[176,226,132,182],"c":"force2","w":2.2,"parte":"c"},{"t":"circle","p":[308,94,6.5],"c":"accent","parte":"v"},{"t":"circle","p":[176,226,4],"c":"ax"},{"t":"text","p":[232,228.0],"s":"b₁","size":19,"i":true,"c":"force","parte":"b"},{"t":"text","p":[320,184.0],"s":"b₁","size":19,"i":true,"c":"force","parte":"b"},{"t":"text","p":[352.0,110.0],"s":"b₂","size":19,"i":true,"c":"force2","parte":"c"},{"t":"text","p":[286,88],"s":"v","size":20,"i":true,"c":"accent","parte":"v"},{"t":"text","p":[172,248],"s":"0","size":15,"c":"muted"}]}
---
$$\parte{v}{\begin{pmatrix}3\\3\end{pmatrix}}=2\,\parte{b}{\begin{pmatrix}2\\1\end{pmatrix}}+1\,\parte{c}{\begin{pmatrix}-1\\1\end{pmatrix}}$$

[v] $\vect{v}$ : the point to reach
[b] $\vect{b}_1$ : the first direction: two copies are used
[c] $\vect{b}_2$ : the second direction: one copy is used
:::

To know whether some vectors of $\mathbb{R}^n$ are independent we place them as columns of a matrix and reduce it.

| Question about the vectors | Question about the matrix $A$ of the columns |
|---|---|
| does $\vect{b}$ lie in the span? | does $A\vect{x}=\vect{b}$ have a solution? |
| are they independent? | does every column have a pivot? |
| do they generate all of $\mathbb{R}^n$? | does every row have a pivot? |

A limit follows at once: more than $n$ vectors of $\mathbb{R}^n$ are always dependent, because a matrix with $n$ rows has at most $n$ pivots, and some column is left without one.

::: approfondimento Metamerism
The light that arrives from an object is a curve: an intensity for each wavelength, hence an infinity of numbers. The eye sums it up in three, because it has three types of receptors sensitive to colour. Two physically different lights that produce the same three numbers look identical: this is why a screen with three sources can imitate a sunset. Dimension three thus belongs to the observer, more than to the light. Many birds have four types of receptors, and in their eyes our screens would lack an ingredient.
:::

## The proofs {#dimostrazione}

**Dependent is equivalent to having one vector too many.** Suppose the vectors are dependent: there is a combination $c_1\vect{v}_1+\dots+c_k\vect{v}_k=\vect{0}$ with at least one coefficient different from zero, say $c_j$. Moving the other terms to the right and dividing by $c_j$ we obtain $\vect{v}_j$ as a combination of the others. The division is allowed precisely because $c_j\neq 0$.

Conversely, if $\vect{v}_j$ is a combination of the others, moving it to their side we find a combination that gives $\vect{0}$ and in which $\vect{v}_j$ has coefficient $-1$. Hence the vectors are dependent. $\square$

**With independent vectors the coordinates are unique.** Suppose that $\vect{v}=c_1\vect{v}_1+\dots+c_k\vect{v}_k$ and also $\vect{v}=d_1\vect{v}_1+\dots+d_k\vect{v}_k$. Subtracting, $\vect{0}=(c_1-d_1)\vect{v}_1+\dots+(c_k-d_k)\vect{v}_k$. Independence forces every coefficient to be zero, so $c_i=d_i$ for every $i$. $\square$

## Worked examples {#esempi}

::: esempio Independence test in space
Are the vectors $(1,2,1)$, $(2,1,3)$, $(4,5,5)$ independent?

**The reduction.** We place them as columns: $\begin{pmatrix}1&2&4\\2&1&5\\1&3&5\end{pmatrix}$. With $R_2\leftarrow R_2-2R_1$ and $R_3\leftarrow R_3-R_1$ the rows become $(0,-3,-3)$ and $(0,1,1)$, and with $R_3\leftarrow R_3+\tfrac13R_2$ the last one becomes zero.

**The relation.** The third column has no pivot. Climbing back, $y=1$ and $x=4-2=2$: indeed $2(1,2,1)+(2,1,3)=(4,5,5)$.

**The reading.** The three vectors lie in the same plane, generated by the first two. The third can be removed without losing any reachable point.
:::

::: esempio Addition of a fourth source
On a screen yellow $(1,1,0)$ is obtained by turning on red $(1,0,0)$ and green $(0,1,0)$ in equal parts. What does a fourth, yellow source add?

**The algebra.** Yellow is a combination of the first two: the four vectors are dependent and the span remains $\mathbb{R}^3$. The recipes become infinitely many: with $R$ for red, $V$ for green and $G$ for yellow, $(1,1,0)$ can be written $1R+1V$, or $1G$, or $\tfrac12R+\tfrac12V+\tfrac12G$.

**The reality.** Real intensities have a minimum, zero, and a maximum. With these limits the fourth source can be useful: it doubles the maximum brightness of yellow. Linear algebra describes the possible combinations, and the physical constraints must be added separately.
:::

::: esempio Coordinates in a given basis
Write $(7,1)$ as a combination of $\vect{b}_1=(2,1)$ and $\vect{b}_2=(1,-2)$.

**The system.** $2x+y=7$ and $x-2y=1$. From the second $x=1+2y$, and in the first $2+5y=7$, so $y=1$ and $x=3$.

**The check.** $3(2,1)+(1,-2)=(7,1)$. With respect to this basis the point has coordinates $(3,1)$.
:::

::: esempio Redundant commands of a robot
A robot with special wheels has three movement commands: forward $(0,1)$, sideways $(1,0)$, diagonal $(1,1)$, each with a positive or negative speed. One of the motors breaks down. Which failures leave it able to reach every point?

**Two by two.** Forward and sideways generate the plane; forward and diagonal do too, because $(1,1)-(0,1)=(1,0)$; sideways and diagonal do too, for the same reason. Whichever command breaks, the other two are enough.

**The reading.** The extra command is superfluous for algebra and precious for reliability: three dependent vectors in the plane, pairwise independent, tolerate the loss of any one of them. With a second failure the robot is confined to a line.
:::

## Common mistakes {#errori}

::: errore Independence checked in pairs
Three vectors can all have different directions and still be dependent, like $(1,0)$, $(0,1)$, $(1,1)$. Independence concerns the whole group, and is checked with a single reduction.
:::

::: errore Removal of an indispensable vector
Among $(1,0,0)$, $(2,0,0)$, $(0,1,0)$ the third is irreplaceable, although the group is dependent. We can remove one of the first two, as we choose.
:::

::: errore Zero vector and dependence
A group that contains $\vect{0}$ is always dependent: it is enough to multiply it by $1$ and all the others by $0$.
:::

## Exercises {#esercizi}

::: esercizio Membership in a spanned space [base]
Does the vector $(1,4)$ lie in the span of $(2,1)$ and $(1,3)$? With which coefficients?
>>> soluzione
**The system.** $2x+y=1$, $x+3y=4$.
---
**The solution.** From $y=1-2x$ we get $x+3-6x=4$, so $x=-\tfrac15$ and $y=\tfrac75$.
---
**The answer.** Yes, and the coefficients are unique, because the two vectors have different directions.
:::

::: esercizio Dependence as a parameter varies [base]
For which $k$ are the vectors $(1,k)$ and $(k,9)$ dependent?
>>> soluzione
**The condition.** Two vectors of the plane are dependent when the determinant is zero: $9-k^2=0$.
---
**The values.** $k=3$ gives $(1,3)$ and $(3,9)$, three times the first; $k=-3$ gives $(1,-3)$ and $(-3,9)$, minus three times.
:::

::: esercizio Extraction of an independent set [medio]
How many and which of the vectors $(1,1,0)$, $(0,1,1)$, $(1,2,1)$, $(1,0,-1)$ are enough to generate the same space?
>>> soluzione
**As columns.** $\begin{pmatrix}1&0&1&1\\1&1&2&0\\0&1&1&-1\end{pmatrix}$. With $R_2\leftarrow R_2-R_1$ the second row is $(0,1,1,-1)$, equal to the third.
---
**The pivots.** There are two, in the first two columns: $(1,1,0)$ and $(0,1,1)$ are enough.
---
**The relations.** The third is their sum, the fourth the difference $(1,1,0)-(0,1,1)$. All four lie in the plane $x-y+z=0$.
:::

::: esercizio Independence of sum and difference [medio]
The vectors $\vect{u},\vect{v}$ are independent. Are $\vect{u}+\vect{v}$ and $\vect{u}-\vect{v}$ independent too? And $\vect{u}+\vect{v}$, $\vect{v}+\vect{w}$, $\vect{u}-\vect{w}$, if $\vect{u},\vect{v},\vect{w}$ are independent?
>>> soluzione
**The first pair.** From $a(\vect{u}+\vect{v})+b(\vect{u}-\vect{v})=\vect{0}$ we get $(a+b)\vect{u}+(a-b)\vect{v}=\vect{0}$, so $a+b=0$ and $a-b=0$. The only solution is $a=b=0$: they are independent.
---
**The triple.** Subtracting the second from the first: $(\vect{u}+\vect{v})-(\vect{v}+\vect{w})=\vect{u}-\vect{w}$. The third is a combination of the first two, so the three are dependent.
:::

::: esercizio Extension of an independent set [avanzato]
$\vect{v}_1,\dots,\vect{v}_k$ are independent and $\vect{w}$ lies outside their span. Prove that $\vect{v}_1,\dots,\vect{v}_k,\vect{w}$ are still independent.
>>> soluzione
**The hypothesis to examine.** Let $c_1\vect{v}_1+\dots+c_k\vect{v}_k+d\,\vect{w}=\vect{0}$.
---
**The coefficient of $\vect{w}$.** If $d\neq 0$ we could divide by $d$ and write $\vect{w}$ as a combination of the $\vect{v}_i$, against the hypothesis. Hence $d=0$.
---
**The others.** What remains is $c_1\vect{v}_1+\dots+c_k\vect{v}_k=\vect{0}$, and the initial independence gives $c_1=\dots=c_k=0$.
---
**The meaning.** This is the way to build a basis: each time we add a vector that lies outside, until nothing is left outside.
:::

## Did you get it? {#domande}

::: domanda Dependence of four vectors in space
Four arbitrary vectors of $\mathbb{R}^3$ are chosen. What can be said with certainty?
( ) They generate all of $\mathbb{R}^3$. | They may even all lie on a line: the number alone is not enough.
(x) They are dependent. | A matrix with three rows has at most three pivots, so at least one of the four columns has none.
( ) Three of them are independent. | It depends on the choice; with four vectors of a plane at most two are independent.
:::

::: domanda Conclusions from a linear relation
We know that $2\vect{u}-3\vect{v}+0\vect{w}=\vect{0}$. Which conclusion is correct?
( ) $\vect{w}$ is a combination of the other two. | Its coefficient is zero, so the relation is silent about $\vect{w}$.
( ) The three vectors are independent. | There is a zero combination with non-zero coefficients: it is the definition of dependence.
(x) $\vect{u}$ is a multiple of $\vect{v}$. | We obtain $\vect{u}=\tfrac32\vect{v}$, dividing by the coefficient $2$.
:::

::: domanda Coordinates and change of arrows
With respect to the arrows $(1,0)$ and $(0,1)$ a point has coordinates $(4,2)$. What are its coordinates with respect to $(2,0)$ and $(0,2)$?
(x) $(2,1)$ | The arrows are twice as long, so half as many are needed.
( ) $(8,4)$ | Doubling the arrows halves the copies needed: the two things go in opposite directions.
( ) $(4,2)$ | The point is the same, the coordinates depend on the basis.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The span is the set of everything obtained by combining certain vectors.
- Independent vectors: none is obtained from the others, and every combination is written in a single way.
- To check, place the vectors as columns and count the pivots.
- In $\mathbb{R}^n$ more than $n$ vectors are always dependent.
- Coordinates make sense only together with the basis in which they are written.
:::

**Before this lesson**: [Echelon form, rank and free parameters](unit:sistemi-lineari-2).

**After this lesson**: [Vector spaces, bases, dimension](unit:spazi-basi-e-dimensione-2), where the same ideas hold for polynomials, signals and messages; [Lattices and bases](unit:crittografia-su-reticoli-1), where the coefficients must be integers.

**Further reading**: G. Strang, *Introduction to Linear Algebra*, the chapter on vector spaces; S. Lang, *Linear Algebra*.
