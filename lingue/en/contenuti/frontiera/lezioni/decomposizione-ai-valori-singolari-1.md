---
unit: decomposizione-ai-valori-singolari-1
titolo: Singular values and vectors
sottotitolo: Every matrix stretches along perpendicular directions and then rotates
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Direction of maximum stretching
A shear slants figures without changing their area. Some arrows get longer, others shorter. The matrix of a shear is not symmetric, and the spectral theorem is silent. Are there special directions all the same, and in what way are they special?
:::

Eigenvectors are disappointing here: the shear $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ has only one direction of them, and a rectangular matrix has none at all, because the arrival and starting spaces differ. It is best to change the question. Instead of looking for arrows that keep their own direction, we look for perpendicular arrows that stay perpendicular after the transformation. These always exist, for every matrix, and they lead to the most useful decomposition in all of linear algebra.

## The idea in words {#idea}

::: idea Rotate, stretch, rotate
A matrix transforms the circle of radius one into an ellipse. The axes of the ellipse are perpendicular, and they come from two arrows of the circle that were perpendicular too. Every matrix therefore does three simple things, one after the other: it turns the circle so as to bring those two arrows onto the axes, stretches or shortens along the axes, turns the result into its final position. The two lengths of the ellipse say how much the matrix can enlarge and flatten.
:::

A baker who flattens a ball of dough with a rolling pin obtains an oval. The ball was the same on every side; the oval has a long direction and a short one, decided by how the pin was moved.

The analogy has two limits.

- The dough spreads irregularly. A matrix transforms the circle into an exact ellipse, or into a segment or a point.
- Looking at the oval we see the axes and do not know which points of the ball they come from. The matrix keeps this information, and it is half of the decomposition.

## The guided experiment {#esperimento}

::: previsione Image of the circle under a shear
The shear $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ preserves areas. What does the circle of radius one become?
( ) A circle, because the area is the same.
(x) An ellipse, whose semi-axes have product $1$.
( ) An ellipse with semi-axes along $x$ and along $y$.
( ) A figure with two tips, shaped like a leaf.
>>> esito
The area of an ellipse is $\pi$ times the product of the semi-axes, and it must remain $\pi$: the product is $1$. The semi-axes are about $1.618$ and $0.618$, the golden ratio and its inverse, and the axes are tilted. In general the product of the two semi-axes is $|\det A|$.
:::

::: laboratorio trasformazioni
{"vista":"assi","matrice":[[1,1],[0,1]],"angolo":10}
---
On the left two perpendicular arrows on the circle, on the right their images on the ellipse. Turn the pair until the images form a right angle too, and read the two lengths.
:::

The right angle on the right appears at about $58°$, and at that moment one of the two images is the long axis of the ellipse, the other the short axis. The two requests, “perpendicular images” and “greatest stretch”, identify the same pair: it is the central fact of the lesson. Then try a symmetric matrix, for example $\begin{pmatrix}2&1\\1&2\end{pmatrix}$: the special arrows point in the same direction as their images, and we find the eigenvectors again.

## The formalism {#formalismo}

::: definizione Singular values and vectors
Let $A$ be an $m\times n$ matrix. A number $\sigma\ge 0$ is a **singular value** of $A$ if there are two vectors of length one, $\vect{v}$ in $\mathbb{R}^n$ and $\vect{u}$ in $\mathbb{R}^m$, with $A\vect{v}=\sigma\vect{u}$ and $A^{\mathsf T}\vect{u}=\sigma\vect{v}$. The two vectors are called **singular**, right and left.
:::

The right vector $\vect{v}$ lies on the starting circle, the left one $\vect{u}$ gives the direction of the arrival axis, $\sigma$ is the length of the semi-axis. The traditional order is from the largest to the smallest: $\sigma_1\ge\sigma_2\ge\dots\ge 0$.

::: lettura Two arrows on the circle, two axes of the ellipse
{"w":460,"h":212,"items":[{"t":"line","p":[10.1,118,161.9,118],"c":"muted","w":1},{"t":"line","p":[86,191.6,86,44.4],"c":"muted","w":1},{"t":"line","p":[230,118,418.6,118],"c":"muted","w":1},{"t":"line","p":[322,191.6,322,44.4],"c":"muted","w":1},{"t":"poly","pts":[[132.0,118.0],[131.8,114.0],[131.3,110.0],[130.4,106.1],[129.2,102.3],[127.7,98.6],[125.8,95.0],[123.7,91.6],[121.2,88.4],[118.5,85.5],[115.6,82.8],[112.4,80.3],[109.0,78.2],[105.4,76.3],[101.7,74.8],[97.9,73.6],[94.0,72.7],[90.0,72.2],[86.0,72.0],[82.0,72.2],[78.0,72.7],[74.1,73.6],[70.3,74.8],[66.6,76.3],[63.0,78.2],[59.6,80.3],[56.4,82.8],[53.5,85.5],[50.8,88.4],[48.3,91.6],[46.2,95.0],[44.3,98.6],[42.8,102.3],[41.6,106.1],[40.7,110.0],[40.2,114.0],[40.0,118.0],[40.2,122.0],[40.7,126.0],[41.6,129.9],[42.8,133.7],[44.3,137.4],[46.2,141.0],[48.3,144.4],[50.8,147.6],[53.5,150.5],[56.4,153.2],[59.6,155.7],[63.0,157.8],[66.6,159.7],[70.3,161.2],[74.1,162.4],[78.0,163.3],[82.0,163.8],[86.0,164.0],[90.0,163.8],[94.0,163.3],[97.9,162.4],[101.7,161.2],[105.4,159.7],[109.0,157.8],[112.4,155.7],[115.6,153.2],[118.5,150.5],[121.2,147.6],[123.7,144.4],[125.8,141.0],[127.7,137.4],[129.2,133.7],[130.4,129.9],[131.3,126.0],[131.8,122.0]],"close":true,"c":"ax","w":2},{"t":"poly","pts":[[368.0,118.0],[371.8,114.0],[375.3,110.0],[378.3,106.1],[381.0,102.3],[383.1,98.6],[384.8,95.0],[386.1,91.6],[386.8,88.4],[387.1,85.5],[386.8,82.8],[386.1,80.3],[384.8,78.2],[383.1,76.3],[381.0,74.8],[378.3,73.6],[375.3,72.7],[371.8,72.2],[368.0,72.0],[363.8,72.2],[359.3,72.7],[354.5,73.6],[349.5,74.8],[344.2,76.3],[338.8,78.2],[333.3,80.3],[327.7,82.8],[322.0,85.5],[316.3,88.4],[310.7,91.6],[305.2,95.0],[299.8,98.6],[294.5,102.3],[289.5,106.1],[284.7,110.0],[280.2,114.0],[276.0,118.0],[272.2,122.0],[268.7,126.0],[265.7,129.9],[263.0,133.7],[260.9,137.4],[259.2,141.0],[257.9,144.4],[257.2,147.6],[256.9,150.5],[257.2,153.2],[257.9,155.7],[259.2,157.8],[260.9,159.7],[263.0,161.2],[265.7,162.4],[268.7,163.3],[272.2,163.8],[276.0,164.0],[280.2,163.8],[284.7,163.3],[289.5,162.4],[294.5,161.2],[299.8,159.7],[305.2,157.8],[310.7,155.7],[316.3,153.2],[322.0,150.5],[327.7,147.6],[333.3,144.4],[338.8,141.0],[344.2,137.4],[349.5,133.7],[354.5,129.9],[359.3,126.0],[363.8,122.0]],"close":true,"c":"ax","w":2},{"t":"arrow","p":[86,118,110.2,78.9],"c":"force","w":3.2,"parte":"v"},{"t":"arrow","p":[86,118,125.1,142.2],"c":"force2","w":3.2,"parte":"w"},{"t":"arrow","p":[322,118,385.3,78.9],"c":"force","w":3.2,"parte":"u"},{"t":"arrow","p":[322,118,336.9,142.2],"c":"force2","w":3.2,"parte":"z"},{"t":"text","p":[114.2,68.9],"s":"v₁","size":17,"i":true,"c":"force","parte":"v"},{"t":"text","p":[142.1,150.2],"s":"v₂","size":17,"i":true,"c":"force2","parte":"w"},{"t":"text","p":[413.3,74.9],"s":"σ₁ u₁","size":17,"i":true,"c":"force","parte":"s"},{"t":"text","p":[362.9,158.2],"s":"σ₂ u₂","size":17,"i":true,"c":"force2","parte":"s"},{"t":"arrow","p":[176,66,232,66],"c":"accent","w":2.8},{"t":"text","p":[204,54],"s":"A","size":19,"i":true,"c":"accent"}]}
---
$$A\,\parte{v}{\vect{v}_1}=\parte{s}{\sigma_1}\,\parte{u}{\vect{u}_1},\qquad A\,\parte{w}{\vect{v}_2}=\parte{s}{\sigma_2}\,\parte{z}{\vect{u}_2}$$

[v] $\vect{v}_1$ : the arrow of the circle that is stretched the most
[w] $\vect{v}_2$ : the perpendicular one, which is stretched the least
[u] $\vect{u}_1$ : the direction of the long axis
[z] $\vect{u}_2$ : the direction of the short axis
[s] $\sigma_1,\sigma_2$ : the lengths of the two semi-axes
:::

The definition holds unchanged in every dimension. A $3\times 3$ matrix transforms the sphere into an ellipsoid with three semi-axes; a $1000\times 20$ one takes the sphere of a space with twenty dimensions to an ellipsoid that has at most twenty, immersed in a space that has a thousand. Nobody can draw it, and its semi-axes are calculated as in the plane.

The singular values are calculated through a symmetric matrix we have already met, the one of the normal equations.

::: legge Relation to the eigenvalues of $A^{\mathsf T}A$
The right singular vectors are the eigenvectors of $A^{\mathsf T}A$, and the singular values are the square roots of its eigenvalues: $\sigma_i=\sqrt{\lambda_i(A^{\mathsf T}A)}$. Moreover $\sigma_1$ is the maximum of $\lVert A\vect{x}\rVert$ over the vectors of length one.
:::

The greatest stretch $\sigma_1$ is called the **norm** of the matrix and is written $\lVert A\rVert$. We always have $\lVert A\vect{x}\rVert\le\sigma_1\lVert\vect{x}\rVert$, and this limit is useful whenever we want to know how much an error can grow in passing through a calculation.

| | Eigenvalues | Singular values |
|---|---|---|
| for which matrices | square | all |
| do they always exist? | they can be complex, or eigenvectors may be missing | always, real and never negative |
| what they describe | directions that remain themselves | greatest and least stretch |
| useful for | applying the matrix many times | understanding what it does once |
| if $A$ is symmetric | $\lambda_i$ | $|\lambda_i|$ |

::: approfondimento Transient growth and eigenvalues
Eigenvalues and singular values can tell opposite stories. The matrix $\begin{pmatrix}0.5&10\\0&0.5\end{pmatrix}$ has a single eigenvalue, $0.5$: applying it a hundred times every vector vanishes. And yet its first singular value exceeds $10$, so at the first step an arrow can become ten times longer. A system can thus be stable in the long run and dangerous at once, like an influenza that passes by itself after a very high fever. Whoever designs bridges, aircraft or power networks looks at both lists.
:::

## The proofs {#dimostrazione}

**The special pair exists.** $A^{\mathsf T}A$ is symmetric, and $\vect{x}^{\mathsf T}A^{\mathsf T}A\vect{x}=\lVert A\vect{x}\rVert^2\ge 0$: it is positive semidefinite. By the spectral theorem it has an orthonormal basis of eigenvectors $\vect{v}_1,\dots,\vect{v}_n$, with eigenvalues $\lambda_1\ge\dots\ge\lambda_n\ge 0$.

**The images are perpendicular.** $(A\vect{v}_i)\cdot(A\vect{v}_j)=\vect{v}_i^{\mathsf T}A^{\mathsf T}A\vect{v}_j=\lambda_j\,\vect{v}_i\cdot\vect{v}_j$. For $i\neq j$ it is zero; for $i=j$ it gives $\lVert A\vect{v}_i\rVert^2=\lambda_i$.

**The two equalities of the definition.** We set $\sigma_i=\sqrt{\lambda_i}$ and, if $\sigma_i>0$, $\vect{u}_i=\tfrac1{\sigma_i}A\vect{v}_i$, which has length one. Then $A\vect{v}_i=\sigma_i\vect{u}_i$, and $A^{\mathsf T}\vect{u}_i=\tfrac1{\sigma_i}A^{\mathsf T}A\vect{v}_i=\tfrac{\lambda_i}{\sigma_i}\vect{v}_i=\sigma_i\vect{v}_i$. $\square$

**The circle becomes an ellipse.** Let $\vect{x}=\cos t\,\vect{v}_1+\sin t\,\vect{v}_2$ be a point of the circle, with $n=2$. The image is $\sigma_1\cos t\,\vect{u}_1+\sigma_2\sin t\,\vect{u}_2$: its coordinates along the perpendicular axes $\vect{u}_1,\vect{u}_2$ satisfy $\tfrac{X^2}{\sigma_1^2}+\tfrac{Y^2}{\sigma_2^2}=1$. $\square$

## Worked examples {#esempi}

::: esempio Singular values of a shear
Calculate the singular values of $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$.

**The symmetric matrix.** $A^{\mathsf T}A=\begin{pmatrix}1&1\\1&2\end{pmatrix}$, with trace $3$ and determinant $1$.

**The eigenvalues.** $\lambda=\tfrac{3\pm\sqrt5}{2}$, about $2.618$ and $0.382$.

**The singular values.** $\sigma_1=\tfrac{\sqrt5+1}2\approx 1.618$ and $\sigma_2=\tfrac{\sqrt5-1}2\approx 0.618$: their squares are precisely $\tfrac{3\pm\sqrt5}2$. The product is $\tfrac{5-1}4=1$, that is $\det A$.
:::

::: esempio Computation for a matrix of order two
Find the singular values and vectors of $A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$.

**The symmetric matrix.** $A^{\mathsf T}A=\begin{pmatrix}25&20\\20&25\end{pmatrix}$: eigenvalues $45$ along $(1,1)$ and $5$ along $(1,-1)$.

**The values.** $\sigma_1=3\sqrt5\approx 6.71$ and $\sigma_2=\sqrt5\approx 2.24$. Product $15=\det A$.

**The images.** $A(1,1)=(3,9)$ and $A(1,-1)=(3,-1)$: perpendicular, because $9-9=0$. The axes of the ellipse are along $(1,3)$ and $(3,-1)$.

**The comparison.** The eigenvalues are $3$ and $5$. The arrow that is stretched the most, $(1,1)$, exceeds both: it becomes $6.71$ times longer.
:::

::: esempio Map from space to plane
For $A=\begin{pmatrix}1&0&1\\0&1&1\end{pmatrix}$ find the singular values and the direction that disappears.

**The short road.** The smaller matrix is more convenient: $AA^{\mathsf T}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, with eigenvalues $3$ and $1$. The non-zero ones are the same as those of $A^{\mathsf T}A$.

**The values.** $\sigma_1=\sqrt3$, $\sigma_2=1$. The sphere of space becomes a filled ellipse, with semi-axes $\sqrt3$ and $1$.

**What disappears.** The null space is the line of $(1,1,-1)$: it is the third singular direction, with $\sigma=0$. The other two, perpendicular to it, are $(1,1,2)$ and $(1,-1,0)$.
:::

## Common mistakes {#errori}

::: errore Eigenvalues mistaken for singular values
They coincide only for symmetric matrices with eigenvalues greater than or equal to zero. For the shear the eigenvalues are $1$ and $1$, the singular values $1.618$ and $0.618$.
:::

::: errore Omitted square root
The eigenvalues of $A^{\mathsf T}A$ are the squares of the singular values. A quick check: the product of the $\sigma_i$ must be $|\det A|$, and the sum of the squares must be the sum of the squares of all the elements of $A$.
:::

::: errore Columns mistaken for the axes of the ellipse
The columns are the images of $\vect{e}_1$ and $\vect{e}_2$, two arbitrary points of the ellipse. They become the axes only when they are perpendicular to each other.
:::

## Exercises {#esercizi}

::: esercizio Singular values of diagonal matrices [base]
Find the singular values of $\begin{pmatrix}3&0\\0&-2\end{pmatrix}$ and of a rotation.
>>> soluzione
**The diagonal one.** $A^{\mathsf T}A$ has $9$ and $4$: $\sigma_1=3$, $\sigma_2=2$. The minus sign ends up in the left vector, $\vect{u}_2=(0,-1)$.
---
**The rotation.** $R^{\mathsf T}R=I$: both equal $1$. The circle stays a circle.
:::

::: esercizio Complete singular values and vectors [base]
Find the singular values of $\begin{pmatrix}2&2\\-1&1\end{pmatrix}$ and check with the determinant.
>>> soluzione
**The symmetric matrix.** $A^{\mathsf T}A=\begin{pmatrix}5&3\\3&5\end{pmatrix}$, eigenvalues $8$ and $2$.
---
**The values.** $2\sqrt2$ and $\sqrt2$, with product $4$. Indeed $\det A=2+2=4$.
:::

::: esercizio Frobenius norm [medio]
Prove that the sum of the squares of the elements of $A$ equals $\sigma_1^2+\sigma_2^2+\dots$.
>>> soluzione
**The diagonal.** The element $(j,j)$ of $A^{\mathsf T}A$ is $\sum_ia_{ij}^2$, the sum of the squares of column $j$.
---
**The trace.** Adding over $j$ we obtain the sum of the squares of all the elements.
---
**The eigenvalues.** The trace is also the sum of the eigenvalues, that is $\sum\sigma_i^2$.
:::

::: esercizio Amplification of a relative error [medio]
A calculation applies $A=\begin{pmatrix}3&0\\4&5\end{pmatrix}$ to a vector known with an error of length at most $0.01$. How large can the error on the result be? And how small, at least, if the initial error is exactly $0.01$?
>>> soluzione
**The maximum.** $\sigma_1\cdot0.01=3\sqrt5\cdot0.01\approx 0.067$, when the error is along $(1,1)$.
---
**The minimum.** $\sigma_2\cdot0.01\approx 0.022$, when it is along $(1,-1)$.
:::

::: esercizio Comparison of eigenvalues and singular values [avanzato]
Prove that for every real eigenvalue $\lambda$ of a square matrix we have $\sigma_n\le|\lambda|\le\sigma_1$.
>>> soluzione
**The eigenvector.** Let $\vect{x}$ have length one with $A\vect{x}=\lambda\vect{x}$. Then $\lVert A\vect{x}\rVert=|\lambda|$.
---
**The limits.** On the sphere $\lVert A\vect{x}\rVert^2=\vect{x}^{\mathsf T}A^{\mathsf T}A\vect{x}$ lies between the smallest and largest eigenvalues of $A^{\mathsf T}A$, that is between $\sigma_n^2$ and $\sigma_1^2$.
---
**The conclusion.** Taking roots, $\sigma_n\le|\lambda|\le\sigma_1$. For $\begin{pmatrix}3&0\\4&5\end{pmatrix}$ both $3$ and $5$ lie between $2.24$ and $6.71$.
:::

## Did you get it? {#domande}

::: domanda Meaning of a zero singular value
A $2\times 2$ matrix has $\sigma_1=4$ and $\sigma_2=0$. What does the circle become?
( ) A circle of radius $4$. | Two values equal to $4$ would be needed.
(x) A segment of length $8$. | The short axis is reduced to zero, and the long one goes from $-4$ to $4$.
( ) A point. | That would happen with both values zero, that is for the zero matrix.
:::

::: domanda Properties of the right singular vectors
What distinguishes the right singular vectors from the other pairs of perpendicular arrows?
( ) They keep their own direction. | This is the property of eigenvectors.
(x) Their images are still perpendicular. | For a generic matrix with two different non-zero singular values, this happens only to that pair.
( ) They keep their own length. | The length changes, and becomes $\sigma_1$ and $\sigma_2$.
:::

::: domanda Singular values of the transpose
How do the singular values of $A^{\mathsf T}$ compare with those of $A$?
(x) The same, apart from possible extra or missing zeros. | In the definition $A$ and $A^{\mathsf T}$ have symmetric roles: $\vect{u}$ and $\vect{v}$ are swapped.
( ) The inverses. | That would be the case of $A^{-1}$, when it exists.
( ) It depends on the matrix. | The equality holds for every matrix.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Every matrix transforms the circle into an ellipse: the semi-axes are the singular values.
- There are always perpendicular arrows with perpendicular images.
- $\sigma_i=\sqrt{\lambda_i(A^{\mathsf T}A)}$; the largest is the greatest stretch.
- The product is $|\det A|$, the sum of the squares is that of all the elements.
- Eigenvalues speak of the long run, singular values of a single step.
:::

**Before this lesson**: [The spectral theorem](unit:teorema-spettrale-e-forme-quadratiche-2) and [Linear maps and matrices](unit:applicazioni-lineari-1).

**After this lesson**: [Factorisation and low-rank approximation](unit:decomposizione-ai-valori-singolari-2).

**Further reading**: L. N. Trefethen and D. Bau, *Numerical Linear Algebra*, lectures 4 and 5; G. Strang, *Introduction to Linear Algebra*, the chapter on singular values.
