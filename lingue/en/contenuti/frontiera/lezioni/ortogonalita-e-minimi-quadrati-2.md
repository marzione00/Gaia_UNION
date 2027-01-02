---
unit: ortogonalita-e-minimi-quadrati-2
titolo: Dot product, orthonormal bases, projections
sottotitolo: The rules of the right angle in any dimension
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Similarity between documents
A search engine describes every document with a vector: one component per word, with the number of times it appears. A short text and a long one on the same subject have vectors of very different length. How do we measure similarity without being deceived by length?
:::

We look at the angle. Two documents that speak of the same thing point in nearby directions, whatever their size. The angle between two arrows can be seen by eye in the plane; in a space with fifty thousand dimensions it must be calculated, and we need to be certain that the calculation always makes sense. The dot product supplies the formula, and an inequality guarantees that it works everywhere.

## The idea in words {#idea}

::: idea Directions that do not disturb each other
When the vectors of a basis are perpendicular to one another, each coordinate is calculated on its own, without knowing anything about the others. With a slanted basis the coordinates are intertwined and a system is needed. If moreover the vectors have length one, the coordinate is simply the dot product.
:::

Think of a panel of knobs. In a well designed one each knob adjusts a single thing: volume, bass, treble. In a badly designed one each knob changes three things together, and to obtain the desired sound we must return to each several times.

The analogy has two limits.

- The knobs of a sound system act in an approximately separate way. Orthogonality is an exact separation, and checking it is an equality to zero.
- A sound system has few knobs. A space of functions can have infinitely many orthogonal directions, and all the rules of this lesson continue to hold.

## The guided experiment {#esperimento}

::: previsione Coordinates in an orthonormal basis
The basis $\vect{q}_1=\left(\tfrac35,\tfrac45\right)$, $\vect{q}_2=\left(-\tfrac45,\tfrac35\right)$ is made of perpendicular vectors of length one. What are the coordinates of $\vect{x}=(5,10)$?
( ) $(5,10)$, because the vectors have length one.
(x) $(11,2)$
( ) $(3,8)$
( ) They can be found only by solving a system.
>>> esito
Two dot products are enough: $\vect{q}_1\cdot\vect{x}=3+8=11$ and $\vect{q}_2\cdot\vect{x}=-4+6=2$. The check: $11\left(\tfrac35,\tfrac45\right)+2\left(-\tfrac45,\tfrac35\right)=\left(\tfrac{33-8}{5},\tfrac{44+6}{5}\right)=(5,10)$. The lengths agree too: $25+100=125=121+4$.
:::

::: laboratorio minimi
{"vista":"proiezione","a":[3,4],"b":[1,4.5],"t":0.2}
---
Bring $t$ to the value that makes the error perpendicular. Compare the result with $\tfrac{\vect{a}\cdot\vect{b}}{\vect{a}\cdot\vect{a}}$, then change the direction $\vect{a}$ and repeat.
:::

Here $\vect{a}\cdot\vect{b}=3+18=21$ and $\vect{a}\cdot\vect{a}=25$, so $t=0.84$. If the arrow $\vect{a}$ had length one the division would disappear, and the projection would be the dot product itself. Choosing vectors of length one means doing that division once and for all, when the basis is built.

Finally try choosing $\vect{a}$ and $\vect{b}$ perpendicular, for example $(3,4)$ and $(-4,3)$. The right value becomes $t=0$: the projection is the zero vector, and the error coincides with $\vect{b}$. A direction orthogonal to the data is useless for describing it, while a parallel one describes it entirely. All the other cases lie in between, and the cosine of the angle measures where.

## The formalism {#formalismo}

The dot product is symmetric, linear in each factor, and $\vect{x}\cdot\vect{x}>0$ for every $\vect{x}\neq\vect{0}$. In matrix form it is written $\vect{u}\cdot\vect{v}=\vect{u}^{\mathsf T}\vect{v}$, with $\vect{u}^{\mathsf T}$ a row and $\vect{v}$ a column.

::: legge Cauchy-Schwarz inequality
For every pair of vectors $|\vect{u}\cdot\vect{v}|\le\lVert\vect{u}\rVert\,\lVert\vect{v}\rVert$, with equality only if one is a multiple of the other.
:::

The ratio between the two sides therefore lies between $-1$ and $1$, and can be read as a cosine: the **angle** between non-zero $\vect{u}$ and $\vect{v}$ is defined by $\cos\theta=\dfrac{\vect{u}\cdot\vect{v}}{\lVert\vect{u}\rVert\,\lVert\vect{v}\rVert}$. In the plane it coincides with the usual angle.

::: definizione Orthonormal basis
The vectors $\vect{q}_1,\dots,\vect{q}_k$ are **orthonormal** if $\vect{q}_i\cdot\vect{q}_j=0$ for $i\neq j$ and $\vect{q}_i\cdot\vect{q}_i=1$. A square matrix $Q$ with orthonormal columns is called **orthogonal**, and satisfies $Q^{\mathsf T}Q=I$, that is $Q^{-1}=Q^{\mathsf T}$.
:::

For an orthogonal matrix inverting means transposing. These matrices preserve lengths and angles: they are the rotations and reflections, in every dimension.

::: legge Projection onto a subspace
Let $U$ be a subspace with orthonormal basis $\vect{q}_1,\dots,\vect{q}_k$. The point of $U$ nearest to $\vect{b}$ is $\hat{\vect{b}}=(\vect{q}_1\cdot\vect{b})\vect{q}_1+\dots+(\vect{q}_k\cdot\vect{b})\vect{q}_k$, and $\vect{b}-\hat{\vect{b}}$ is orthogonal to every vector of $U$.
:::

::: lettura One projection for each direction, then the sum
{"w":440,"h":284,"items":[{"t":"line","p":[27.2,237.4,302.4,280.4],"c":"muted","w":1.6},{"t":"line","p":[302.4,280.4,418.4,181.8],"c":"muted","w":1.6},{"t":"line","p":[418.4,181.8,143.2,138.8],"c":"muted","w":1.6},{"t":"line","p":[143.2,138.8,27.2,237.4],"c":"muted","w":1.6},{"t":"line","p":[236.8,246.0,292.8,198.4],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[152.0,176.4,292.8,198.4],"c":"muted","w":1.4,"dash":true},{"t":"arrow","p":[96,224,236.8,246.0],"c":"force","w":2.6,"parte":"q"},{"t":"arrow","p":[96,224,152.0,176.4],"c":"force3","w":2.6,"parte":"r"},{"t":"arrow","p":[96,224,292.8,198.4],"c":"accent","w":3.4,"parte":"p"},{"t":"arrow","p":[96,224,292.8,36.4],"c":"force2","w":3,"parte":"b"},{"t":"line","p":[292.8,198.4,292.8,36.4],"c":"ax","w":1.8,"dash":true},{"t":"line","p":[278.8,196.4,278.8,182.4],"c":"ax","w":1.4},{"t":"line","p":[278.8,182.4,292.8,184.4],"c":"ax","w":1.4},{"t":"text","p":[178.8,262.0],"s":"(q₁·b) q₁","size":16,"i":true,"c":"force","parte":"q"},{"t":"text","p":[90.0,190.4],"s":"(q₂·b) q₂","size":16,"i":true,"c":"force3","parte":"r"},{"t":"text","p":[276.8,34.4],"s":"b","size":21,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[338.8,202.4],"s":"projection","size":15,"c":"accent","parte":"p"},{"t":"circle","p":[96,224,4],"c":"ax"}]}
---
$$\parte{p}{\hat{\vect{b}}}=(\vect{q}_1\cdot\parte{b}{\vect{b}})\,\parte{q}{\vect{q}_1}+(\vect{q}_2\cdot\parte{b}{\vect{b}})\,\parte{r}{\vect{q}_2}$$

[b] $\vect{b}$ : the vector to approach, off the plane
[q] $\vect{q}_1$ : the first direction of the plane, with its coordinate
[r] $\vect{q}_2$ : the second, perpendicular to the first: its contribution is added without correcting the other
[p] $\hat{\vect{b}}$ : the sum, that is the point of the plane nearest to $\vect{b}$
:::

The figure shows why the right angle simplifies everything. The two contributions are the sides of a rectangle, and each is found by dropping a perpendicular onto a single direction. With slanted sides the parallelogram would have the same tip, and the length of one side would depend on the choice of the other: this is why a system would have to be solved all at once.

The vectors orthogonal to all of $U$ form in turn a subspace, the **orthogonal complement** $U^{\perp}$, with $\dim U+\dim U^{\perp}=n$. Every vector of $\mathbb{R}^n$ splits in a single way into a part in $U$ and a part in $U^{\perp}$.

| | Any basis | Orthonormal basis |
|---|---|---|
| coordinates of $\vect{x}$ | solve $P\vect{y}=\vect{x}$ | $y_i=\vect{q}_i\cdot\vect{x}$ |
| length | depends on the angles between the vectors | $\lVert\vect{x}\rVert^2=y_1^2+\dots+y_n^2$ |
| inverse of the change of basis | $P^{-1}$, to be calculated | $Q^{\mathsf T}$, for free |
| adding a vector to the basis | all the coordinates change | the old ones stay |

The last row is the one that matters most in applications. Whoever approximates a signal with ten orthogonal waves and then adds an eleventh calculates a single number, and keeps the other ten.

::: approfondimento Inner product of functions
The definition of the dot product extends to functions, replacing the sum with an integral: $f\cdot g=\int_a^b f(x)g(x)\,dx$. The required properties still hold, so the Cauchy-Schwarz inequality, Pythagoras' theorem and the projection formula hold too. On the interval from $0$ to $2\pi$ the functions $\sin x,\sin 2x,\sin 3x,\dots$ are pairwise orthogonal: every note is perpendicular to all the others. The analysis of a sound into its frequencies is a projection onto these directions, and its coefficients are calculated one at a time.
:::

## The proofs {#dimostrazione}

**Cauchy-Schwarz.** If $\vect{u}=\vect{0}$ both sides are zero. Otherwise we project $\vect{v}$ onto the line of $\vect{u}$: the error $\vect{e}$ is orthogonal to the projection, and by Pythagoras

$$\lVert\vect{v}\rVert^2=\frac{(\vect{u}\cdot\vect{v})^2}{\lVert\vect{u}\rVert^2}+\lVert\vect{e}\rVert^2\ge\frac{(\vect{u}\cdot\vect{v})^2}{\lVert\vect{u}\rVert^2}.$$

Multiplying by $\lVert\vect{u}\rVert^2$ and taking the root we get the claim. Equality holds when $\vect{e}=\vect{0}$, that is when $\vect{v}$ lies on the line of $\vect{u}$. $\square$

**The projection onto a subspace.** For every $j$, $\vect{q}_j\cdot\hat{\vect{b}}=\vect{q}_j\cdot\vect{b}$, because the other terms are orthogonal to $\vect{q}_j$. So $\vect{b}-\hat{\vect{b}}$ is orthogonal to every $\vect{q}_j$ and, by linearity, to all of $U$. If $\vect{u}$ is another point of $U$, the difference $\hat{\vect{b}}-\vect{u}$ lies in $U$, and by Pythagoras $\lVert\vect{b}-\vect{u}\rVert^2=\lVert\vect{b}-\hat{\vect{b}}\rVert^2+\lVert\hat{\vect{b}}-\vect{u}\rVert^2$, which is larger than $\lVert\vect{b}-\hat{\vect{b}}\rVert^2$ as soon as $\vect{u}\neq\hat{\vect{b}}$. $\square$

**Non-zero orthogonal vectors are independent.** If $c_1\vect{v}_1+\dots+c_k\vect{v}_k=\vect{0}$, taking the dot product with $\vect{v}_j$ leaves $c_j\lVert\vect{v}_j\rVert^2=0$, so $c_j=0$. $\square$

## Worked examples {#esempi}

::: esempio Cosine similarity of two texts
We count the words “plot”, “actors”, “music”. First review $(2,1,0)$, second $(6,3,1)$, third $(0,1,4)$. Which of the last two is more similar to the first?

**With the second.** Product $12+3=15$, lengths $\sqrt5$ and $\sqrt{46}$: $\cos\theta=\tfrac{15}{\sqrt{230}}\approx 0.989$, an angle of about $8.5°$.

**With the third.** Product $1$, lengths $\sqrt5$ and $\sqrt{17}$: $\cos\theta\approx 0.108$, about $84°$.

**Why the angle.** With distances the third would seem the nearest: $\sqrt{4+0+16}\approx 4.5$ against $\sqrt{16+4+1}\approx 4.6$. The second is long, and distance penalises it. The angle looks at the proportions.
:::

::: esempio Projection onto a plane
Project $\vect{b}=(1,5,3)$ onto the plane generated by $\vect{a}_1=(1,1,0)$ and $\vect{a}_2=(1,-1,1)$.

**They are orthogonal.** $1-1+0=0$. It is enough to divide by the squared lengths, $2$ and $3$, without introducing roots.

**The coefficients.** $\tfrac{\vect{a}_1\cdot\vect{b}}{2}=\tfrac62=3$ and $\tfrac{\vect{a}_2\cdot\vect{b}}{3}=\tfrac{1-5+3}{3}=-\tfrac13$.

**The point.** $3(1,1,0)-\tfrac13(1,-1,1)=\left(\tfrac83,\tfrac{10}3,-\tfrac13\right)$. The error is $\left(-\tfrac53,\tfrac53,\tfrac{10}3\right)=\tfrac53(-1,1,2)$, orthogonal to both.
:::

::: esempio Verification of an orthogonal matrix
Verify that $Q=\tfrac13\begin{pmatrix}2&-1&2\\2&2&-1\\-1&2&2\end{pmatrix}$ is orthogonal and solve $Q\vect{x}=(3,6,9)$.

**The columns.** Squared length $\tfrac{4+4+1}{9}=1$ for each. Products: $-2+4-2=0$, $4-2-2=0$, $-2-2+4=0$.

**The solution.** $\vect{x}=Q^{\mathsf T}(3,6,9)=\tfrac13(6+12-9,\;-3+12+18,\;6-6+18)=(3,9,6)$.

**The check.** Lengths are preserved: $9+36+81=126$ and $9+81+36=126$.
:::

::: esempio Correlation as a cosine
Three students studied for $1,2,3$ hours and scored $2,3,7$ points in a test. How much do the two series go together?

**Removing the mean.** What matters is the deviation from the typical value, so we subtract the means $2$ and $4$: $\vect{u}=(-1,0,1)$ and $\vect{v}=(-2,-1,3)$. In terms of vectors we have removed the projection onto $(1,1,1)$.

**The cosine.** $\vect{u}\cdot\vect{v}=2+3=5$, lengths $\sqrt2$ and $\sqrt{14}$: $\cos\theta=\tfrac{5}{\sqrt{28}}\approx 0.945$.

**The reading.** This number is the correlation coefficient of statistics. The Cauchy-Schwarz inequality explains why it always lies between $-1$ and $1$, and orthogonality gives a precise meaning to the expression “uncorrelated variables”: the vectors of the deviations are perpendicular.
:::

## Common mistakes {#errori}

::: errore Sum of projections on oblique directions
The sum formula requires orthogonal directions. With $(1,0)$ and $(1,1)$ and $\vect{b}=(1,1)$ the sum of the two projections is $(1,0)+(1,1)=(2,1)$, while the point of the plane nearest to $\vect{b}$ is $\vect{b}$ itself.
:::

::: errore Perpendicular columns not normalised
To have $Q^{-1}=Q^{\mathsf T}$ the columns must also have length one. The name is traditional and a little misleading.
:::

::: errore Transitivity attributed to orthogonality
If $\vect{u}\perp\vect{v}$ and $\vect{v}\perp\vect{w}$, nothing can be said about $\vect{u}$ and $\vect{w}$: in the plane they would even be parallel.
:::

## Exercises {#esercizi}

::: esercizio Angles in space [base]
Find the angle between $(1,2,2)$ and $(2,1,-2)$, and that between $(1,1,0)$ and $(0,1,1)$.
>>> soluzione
**The first.** $2+2-4=0$: they are perpendicular.
---
**The second.** $\cos\theta=\tfrac{1}{\sqrt2\sqrt2}=\tfrac12$, so $60°$.
:::

::: esercizio Coordinates by inner products [base]
With $\vect{q}_1=\tfrac{1}{\sqrt2}(1,1)$ and $\vect{q}_2=\tfrac{1}{\sqrt2}(1,-1)$, find the coordinates of $(7,1)$ and check the length.
>>> soluzione
**The coordinates.** $\tfrac{8}{\sqrt2}=4\sqrt2$ and $\tfrac{6}{\sqrt2}=3\sqrt2$.
---
**The length.** $32+18=50=49+1$.
:::

::: esercizio Orthogonal complement of a plane [medio]
Find $U^{\perp}$ for $U=\operatorname{span}\{(1,2,-1),(2,1,1)\}$ and split $(3,0,3)$ into a part in $U$ and a part in $U^{\perp}$.
>>> soluzione
**The complement.** $x+2y-z=0$ and $2x+y+z=0$. Adding, $3x+3y=0$, so $y=-x$ and $z=-x$: the line of $\vect{n}=(1,-1,-1)$.
---
**The part in $U^{\perp}$.** $\vect{n}\cdot(3,0,3)=0$: it is zero.
---
**The conclusion.** $(3,0,3)$ already lies in $U$. Indeed $-(1,2,-1)+2(2,1,1)=(3,0,3)$.
:::

::: esercizio Length of a sum of vectors [medio]
$\lVert\vect{u}\rVert=3$, $\lVert\vect{v}\rVert=4$. Between which values can $\lVert\vect{u}+\vect{v}\rVert$ vary? What is it if $\vect{u}\cdot\vect{v}=6$?
>>> soluzione
**The expansion.** $\lVert\vect{u}+\vect{v}\rVert^2=9+2\,\vect{u}\cdot\vect{v}+16$.
---
**The limits.** By Cauchy-Schwarz $-12\le\vect{u}\cdot\vect{v}\le 12$, so the square goes from $1$ to $49$ and the length from $1$ to $7$.
---
**The given case.** $25+12=37$, length $\sqrt{37}\approx 6.08$. The angle has cosine $\tfrac{6}{12}$, that is $60°$.
:::

::: esercizio Maximum number of vectors at obtuse angles [avanzato]
Prove that in $\mathbb{R}^2$ there can be three vectors with pairwise angles greater than $90°$, and that four are too many.
>>> soluzione
**Three.** The directions at $0°$, $120°$, $240°$ form pairwise angles of $120°$.
---
**Four.** Ordering four vectors by direction, the four angles between neighbours add up to $360°$. If all were greater than $90°$ the sum would exceed $360°$.
---
**In general.** In $\mathbb{R}^n$ the maximum is $n+1$. The proof uses negative dot products instead of angles in a row.
:::

## Did you get it? {#domande}

::: domanda Use of the Cauchy-Schwarz inequality
A program calculates $\tfrac{\vect{u}\cdot\vect{v}}{\lVert\vect{u}\rVert\lVert\vect{v}\rVert}=1.3$. What do we deduce?
( ) That the two vectors are very similar. | The maximum is $1$, reached by vectors with the same direction and sense.
(x) That there is an error in the calculation. | Cauchy-Schwarz forbids values greater than $1$ in every dimension.
( ) That the dimension is greater than three. | The inequality holds for every dimension.
:::

::: domanda Addition of an orthonormal direction
You approximated $\vect{b}$ with its projection onto the orthonormal $\vect{q}_1,\vect{q}_2$. You add $\vect{q}_3$, orthonormal to the others. What changes?
( ) All the coefficients must be recalculated. | That would happen with slanted directions.
(x) We add $(\vect{q}_3\cdot\vect{b})\vect{q}_3$, and the error decreases or stays the same. | The squared error drops by exactly $(\vect{q}_3\cdot\vect{b})^2$.
( ) The error may increase. | A larger subspace contains the previous point, so the best one is at least as good.
:::

::: domanda Properties of an orthogonal matrix
$Q$ is orthogonal. Which statement is false?
( ) $\lVert Q\vect{x}\rVert=\lVert\vect{x}\rVert$ | It is true: $(Q\vect{x})\cdot(Q\vect{x})=\vect{x}^{\mathsf T}Q^{\mathsf T}Q\vect{x}=\vect{x}\cdot\vect{x}$.
( ) $\det Q=\pm1$ | It is true: from $Q^{\mathsf T}Q=I$ follows $(\det Q)^2=1$.
(x) $Q^{\mathsf T}=Q$ | It holds only for some, such as reflections. For the rotation by $90°$ the transpose is the opposite rotation.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $|\vect{u}\cdot\vect{v}|\le\lVert\vect{u}\rVert\lVert\vect{v}\rVert$: it is what gives meaning to angles in every dimension.
- In an orthonormal basis the coordinates are dot products.
- The projection onto a subspace is the sum of the projections onto the orthogonal directions of a basis of it.
- For an orthogonal matrix the inverse is the transpose, and lengths and angles are preserved.
- Adding an orthogonal direction leaves the coefficients already found intact.
:::

**Before this lesson**: [Orthogonal projection](unit:ortogonalita-e-minimi-quadrati-1).

**After this lesson**: [The Gram-Schmidt process and least squares](unit:ortogonalita-e-minimi-quadrati-3).

**Further reading**: S. Axler, *Linear Algebra Done Right*, the chapter on inner product spaces; M. Steele, *The Cauchy-Schwarz Master Class*.
