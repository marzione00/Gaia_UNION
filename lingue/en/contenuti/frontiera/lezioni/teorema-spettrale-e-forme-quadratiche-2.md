---
unit: teorema-spettrale-e-forme-quadratiche-2
titolo: The spectral theorem
sottotitolo: Every symmetric matrix has an orthonormal basis of eigenvectors
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Principal stress directions
Inside a beam under load every small cube of material is compressed, pulled and sheared. The forces depend on how the cube is oriented. Engineers know that there is always an orientation in which the shear disappears and only tensions and compressions remain, in three perpendicular directions. How can they be certain without trying all the orientations?
:::

The certainty comes from a theorem about symmetric matrices. The stresses are collected in a $3\times 3$ matrix equal to its own transpose, and every matrix of this kind has a system of perpendicular axes in which it becomes diagonal. The same theorem explains the axes of a valley, the principal directions of a cloud of data, the modes of vibration of a bridge and the possible results of a measurement in quantum mechanics.

## The idea in words {#idea}

::: idea The steepest climb is an axis
Take a quadratic form and walk on a circle of radius one around the origin. At some point the height is greatest. There the surface rises exactly along the radius, without any sideways push, otherwise a side step would be enough to gain height. That direction is an eigenvector. What remains, perpendicular to it, is the same problem with one dimension fewer, and we start again.
:::

A dog on a lead pulls towards the strongest scent. As long as it can gain something by moving sideways, it moves. It stops when it pulls straight ahead, with the lead taut in the same direction as the scent.

The analogy has two limits.

- The dog might stop at a merely local maximum. For a quadratic form any point without sideways push is an eigenvector, and each of them is useful.
- The reasoning uses the symmetry of the matrix. Without symmetry the height and the push are two different things, and the conclusion fails.

## The guided experiment {#esperimento}

::: previsione Axes of a quadratic form
The matrix $\begin{pmatrix}5&2\\2&2\end{pmatrix}$ has eigenvalues $6$ and $1$. An eigenvector for $6$ is $(2,1)$. Which vector is an eigenvector for $1$?
( ) $(1,2)$
(x) $(1,-2)$
( ) $(2,-1)$
( ) We must solve another system to find out.
>>> esito
$A(1,-2)=(5-4,\;2-4)=(1,-2)$. We could answer without calculation: the matrix is symmetric, so the second axis is perpendicular to the first, and the only direction perpendicular to $(2,1)$ is that of $(1,-2)$.
:::

::: laboratorio trasformazioni
{"vista":"forma","matrice":[[5,2],[2,2]]}
---
The ellipses have their short axis along $(2,1)$, where the climb is fastest, and the long one along $(1,-2)$. Change the coefficients and try to break the right angle between the two axes: symmetry prevents it.
:::

The ratio of the axes can be read in the eigenvalues. On the contour line $q=1$ we have $6s^2+t^2=1$, with $s$ and $t$ the coordinates along the axes: the semi-axes are $\tfrac1{\sqrt6}\approx 0.41$ and $1$. A large eigenvalue means a steep slope and hence a short axis. Making the two eigenvalues coincide, for example with $\begin{pmatrix}2&0\\0&2\end{pmatrix}$, the ellipses become circles and every direction is an axis: perpendicular axes still exist, and they can be chosen in infinitely many ways.

## The formalism {#formalismo}

::: legge Spectral theorem
Let $A$ be a real symmetric $n\times n$ matrix. Then its eigenvalues are all real, and there is an orthonormal basis of $\mathbb{R}^n$ made of eigenvectors of $A$. Calling $Q$ the orthogonal matrix that has them as columns and $\Lambda$ the diagonal matrix of the eigenvalues, $A=Q\Lambda Q^{\mathsf T}$.
:::

Compared with general diagonalisation, $A=PDP^{-1}$, there are three gifts: eigenvectors are never missing, they can be taken perpendicular, and the inverse is obtained by transposing.

::: lettura A sum of weighted projections
{"w":390,"h":236,"items":[{"t":"line","p":[39.2,215.4,333.1,68.5],"c":"muted","w":1.4},{"t":"line","p":[91.9,223.7,25.3,90.6],"c":"muted","w":1.4},{"t":"line","p":[147.3,161.3,121.0,108.7],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[51.7,143.3,231.9,53.2],"c":"muted","w":1.4,"dash":true},{"t":"line","p":[258.2,105.9,231.9,53.2],"c":"muted","w":1.4,"dash":true},{"t":"arrow","p":[78.0,196.0,258.2,105.9],"c":"force","w":2.6,"parte":"q"},{"t":"arrow","p":[78.0,196.0,51.7,143.3],"c":"force3","w":2.6,"parte":"r"},{"t":"arrow","p":[78.0,196.0,121.0,108.7],"c":"force2","w":3.2},{"t":"arrow","p":[78.0,196.0,231.9,53.2],"c":"accent","w":3.4},{"t":"text","p":[117.0,98.7],"s":"x","size":20,"i":true,"c":"force2"},{"t":"text","p":[247.9,49.2],"s":"Ax","size":20,"i":true,"c":"accent"},{"t":"text","p":[230.6,150.7],"s":"× λ₁","size":17,"i":true,"c":"force","parte":"l"},{"t":"text","p":[25.700000000000003,147.3],"s":"× λ₂","size":17,"i":true,"c":"force3","parte":"l"},{"t":"text","p":[349.1,72.5],"s":"q₁","size":17,"i":true,"c":"force","parte":"q"},{"t":"text","p":[11.3,96.6],"s":"q₂","size":17,"i":true,"c":"force3","parte":"r"},{"t":"circle","p":[78.0,196.0,4],"c":"ax"}]}
---
$$A=\parte{l}{\lambda_1}\,\parte{q}{\vect{q}_1\vect{q}_1^{\mathsf T}}+\parte{l}{\lambda_2}\,\parte{r}{\vect{q}_2\vect{q}_2^{\mathsf T}}+\dots+\parte{l}{\lambda_n}\,\vect{q}_n\vect{q}_n^{\mathsf T}$$

[q] $\vect{q}_1\vect{q}_1^{\mathsf T}$ : a matrix: the projection onto the first direction
[r] $\vect{q}_2\vect{q}_2^{\mathsf T}$ : the projection onto the second, perpendicular one
[l] $\lambda_i$ : how much each direction counts: the factor by which $A$ stretches it
:::

The **spectral decomposition** says what $A$ does to a vector: it splits it into its parts along the axes, multiplies each by its own eigenvalue, and puts them back together. For quadratic forms we obtain the principal axes theorem.

::: legge Principal axes
In the coordinates $\vect{y}=Q^{\mathsf T}\vect{x}$ we have $\vect{x}^{\mathsf T}A\vect{x}=\lambda_1y_1^2+\dots+\lambda_ny_n^2$. Hence on the sphere $\lVert\vect{x}\rVert=1$ the maximum of the form is the largest eigenvalue and the minimum is the smallest, reached at the respective eigenvectors.
:::

| Eigenvalues of $A$ | Form $\vect{x}^{\mathsf T}A\vect{x}$ |
|---|---|
| all positive | positive definite |
| all negative | negative definite |
| some positive and some negative | indefinite |
| all $\ge 0$, at least one zero | positive semidefinite |

The table holds in every dimension, and replaces the criterion with the determinant, which must be corrected for three or more variables.

Having a basis of eigenvectors also lets us calculate functions of a matrix: $A^k=Q\Lambda^kQ^{\mathsf T}$, and if the eigenvalues are positive or zero there is the square root $\sqrt A=Q\sqrt\Lambda\,Q^{\mathsf T}$, symmetric and with square equal to $A$.

::: approfondimento Physical origin of symmetry
The symmetry $a_{ij}=a_{ji}$ often expresses a reciprocity. In a network of springs the force that body $i$ feels when $j$ is moved equals the one that $j$ feels when $i$ is moved, by the principle of action and reaction. In a table of correlations the link between two quantities is the same read from either side. The Hessian is symmetric because the order of the two derivatives is irrelevant. Where reciprocity is missing, as in a system of prey and predators, the matrices are asymmetric, the eigenvalues can be complex, and oscillations and vortices appear that a symmetric matrix would not produce.
:::

## The proofs {#dimostrazione}

We shall use a single property: for $A$ symmetric and any $\vect{u},\vect{v}$, $(A\vect{u})\cdot\vect{v}=\vect{u}\cdot(A\vect{v})$, because $(A\vect{u})^{\mathsf T}\vect{v}=\vect{u}^{\mathsf T}A^{\mathsf T}\vect{v}=\vect{u}^{\mathsf T}A\vect{v}$.

**First step: a real eigenvector exists.** The function $q(\vect{x})=\vect{x}\cdot A\vect{x}$ is continuous on the sphere $\lVert\vect{x}\rVert=1$, which is closed and bounded: by Weierstrass' theorem it has a maximum $M$, reached at some $\vect{q}_1$. Let $\vect{v}$ be a vector of length one perpendicular to $\vect{q}_1$. We travel along the sphere with $\vect{x}(t)=\cos t\,\vect{q}_1+\sin t\,\vect{v}$. Then

$$q(\vect{x}(t))=\cos^2t\;q(\vect{q}_1)+2\sin t\cos t\;\vect{v}\cdot A\vect{q}_1+\sin^2t\;q(\vect{v}).$$

The derivative at $t=0$ is $2\,\vect{v}\cdot A\vect{q}_1$, and it must vanish, because there is a maximum at $t=0$. So $A\vect{q}_1$ is perpendicular to every $\vect{v}$ perpendicular to $\vect{q}_1$: it can only lie on the line of $\vect{q}_1$. Hence $A\vect{q}_1=\lambda_1\vect{q}_1$, with $\lambda_1=\vect{q}_1\cdot A\vect{q}_1=M$.

**Second step: go down one dimension.** Let $U$ be the set of vectors perpendicular to $\vect{q}_1$. If $\vect{u}\in U$, then $A\vect{u}\in U$ too: indeed $\vect{q}_1\cdot A\vect{u}=A\vect{q}_1\cdot\vect{u}=\lambda_1\vect{q}_1\cdot\vect{u}=0$. Inside $U$, which has dimension $n-1$, the starting property still holds, and the first step can be repeated. We find $\vect{q}_2\in U$, then $\vect{q}_3$ perpendicular to the first two, and after $n$ steps the orthonormal basis is complete. $\square$

**All the eigenvalues are real.** In the basis found the matrix is $\Lambda$, and the characteristic polynomial is $(\lambda_1-\lambda)\cdots(\lambda_n-\lambda)$: it has $n$ real roots, and a polynomial of degree $n$ cannot have any others. $\square$

**Eigenvectors of different eigenvalues are perpendicular.** If $A\vect{u}=\lambda\vect{u}$ and $A\vect{v}=\mu\vect{v}$, then $\lambda\,\vect{u}\cdot\vect{v}=A\vect{u}\cdot\vect{v}=\vect{u}\cdot A\vect{v}=\mu\,\vect{u}\cdot\vect{v}$. With $\lambda\neq\mu$ we get $\vect{u}\cdot\vect{v}=0$. $\square$

## Worked examples {#esempi}

::: esempio Spectral decomposition
Write the spectral decomposition of $A=\begin{pmatrix}5&2\\2&2\end{pmatrix}$.

**The axes.** $\vect{q}_1=\tfrac1{\sqrt5}(2,1)$ with $\lambda_1=6$, $\vect{q}_2=\tfrac1{\sqrt5}(1,-2)$ with $\lambda_2=1$.

**The projections.** $\vect{q}_1\vect{q}_1^{\mathsf T}=\tfrac15\begin{pmatrix}4&2\\2&1\end{pmatrix}$ and $\vect{q}_2\vect{q}_2^{\mathsf T}=\tfrac15\begin{pmatrix}1&-2\\-2&4\end{pmatrix}$. Their sum is $I$.

**The weighted sum.** $\tfrac15\begin{pmatrix}24+1&12-2\\12-2&6+4\end{pmatrix}=\begin{pmatrix}5&2\\2&2\end{pmatrix}$.
:::

::: esempio Maximum of a form on the unit sphere
Among the vectors with $x^2+y^2=1$, which maximises $q=5x^2+4xy+2y^2$? And which minimises it?

**The reading.** It is the form of the previous matrix. The maximum is $6$, at $\pm\tfrac1{\sqrt5}(2,1)$; the minimum is $1$, at $\pm\tfrac1{\sqrt5}(1,-2)$.

**The check.** $5\cdot\tfrac45+4\cdot\tfrac25+2\cdot\tfrac15=4+\tfrac85+\tfrac25=6$.

**A use.** Very different problems have this form: the direction in which data vary the most, the slowest vibration of a structure, the minimum energy of a system. In all of them the answer is an extreme eigenvalue.
:::

::: esempio Symmetric square root
Find a symmetric matrix whose square is $B=\begin{pmatrix}5&4\\4&5\end{pmatrix}$.

**The eigenvalues.** With $(1,1)$ we get $9$, with $(1,-1)$ we get $1$. The roots are $3$ and $1$.

**Putting it back together.** $3\cdot\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}+1\cdot\tfrac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.

**The verification.** $\begin{pmatrix}2&1\\1&2\end{pmatrix}^2=\begin{pmatrix}5&4\\4&5\end{pmatrix}$. Taking the roots of the single elements would have given something quite different.
:::

## Common mistakes {#errori}

::: errore Orthogonal eigenvectors for every matrix
$\begin{pmatrix}2&1\\0&1\end{pmatrix}$ has eigenvectors $(1,0)$ and $(1,-1)$, at an angle of $45°$. The theorem requires symmetry. The converse holds too: if a real matrix has an orthonormal basis of eigenvectors, it is symmetric, because $Q\Lambda Q^{\mathsf T}$ coincides with its own transpose.
:::

::: errore Eigenvectors not normalised
With the eigenvectors $(2,1)$ and $(1,-2)$ as columns, without dividing by $\sqrt5$, the transpose is not the inverse, and the product turns out five times too large.
:::

::: errore Orthogonality within the same eigenspace
For $I$ every vector is an eigenvector, including $(1,0)$ and $(1,1)$. When an eigenvalue is repeated we choose a basis of its space and straighten it with Gram-Schmidt.
:::

## Exercises {#esercizi}

::: esercizio Second eigenvector by perpendicularity [base]
A symmetric $2\times 2$ matrix has eigenvector $(3,-1)$ with eigenvalue $4$ and trace $7$. Find the other eigenvalue and an eigenvector for it.
>>> soluzione
**The eigenvalue.** The trace is the sum of the eigenvalues: $7-4=3$.
---
**The eigenvector.** Perpendicular to $(3,-1)$: $(1,3)$.
:::

::: esercizio Classification from the eigenvalues [base]
A symmetric $3\times 3$ matrix has eigenvalues $4,\,1,\,-2$. Classify the form, find the determinant, the maximum and the minimum on the sphere of radius one.
>>> soluzione
**The class.** Different signs: indefinite.
---
**The determinant.** $4\cdot 1\cdot(-2)=-8$.
---
**The extremes.** Maximum $4$, minimum $-2$. On the sphere of radius $r$ they are multiplied by $r^2$.
:::

::: esercizio Matrix from eigenvalues and eigenvectors [medio]
Find the symmetric matrix with eigenvalue $10$ along $(1,3)$ and eigenvalue $0$ in the perpendicular direction.
>>> soluzione
**The projection.** $\tfrac1{10}\begin{pmatrix}1\\3\end{pmatrix}\begin{pmatrix}1&3\end{pmatrix}=\tfrac1{10}\begin{pmatrix}1&3\\3&9\end{pmatrix}$.
---
**The matrix.** $A=10\cdot\tfrac1{10}\begin{pmatrix}1&3\\3&9\end{pmatrix}=\begin{pmatrix}1&3\\3&9\end{pmatrix}$.
---
**The check.** $A(1,3)=(10,30)$ and $A(3,-1)=(0,0)$.
:::

::: esercizio Orthonormal basis with a repeated eigenvalue [medio]
Find the eigenvalues and an orthonormal basis of eigenvectors of $A=\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}$.
>>> soluzione
**A useful decomposition.** $A=I+J$, with $J$ the matrix of all $1$s. $J(1,1,1)=3(1,1,1)$, and $J$ cancels the vectors with zero sum.
---
**The eigenvalues.** $4$ along $(1,1,1)$ and $1$, repeated, on the plane $x+y+z=0$. The trace is $4+1+1=6$.
---
**The basis.** In the plane we choose $(1,-1,0)$ and, perpendicular to it, $(1,1,-2)$. Normalising: $\tfrac1{\sqrt3}(1,1,1)$, $\tfrac1{\sqrt2}(1,-1,0)$, $\tfrac1{\sqrt6}(1,1,-2)$.
:::

::: esercizio Commuting symmetric matrices [avanzato]
$A$ and $B$ are symmetric and $AB=BA$. Prove that if $\vect{q}$ is an eigenvector of $A$ with a simple eigenvalue, it is also an eigenvector of $B$.
>>> soluzione
**The calculation.** $A(B\vect{q})=B(A\vect{q})=\lambda B\vect{q}$: $B\vect{q}$ is also an eigenvector of $A$ with the same $\lambda$, or it is zero.
---
**The dimension.** The eigenvalue is simple, so its space is the line of $\vect{q}$. Hence $B\vect{q}=\mu\vect{q}$ for some $\mu$.
---
**The meaning.** Symmetric matrices that commute share their axes. In quantum mechanics it is the condition for two quantities to be measured together with precision.
:::

## Did you get it? {#domande}

::: domanda Real eigenvalues of a symmetric matrix
A program finds, for a real symmetric matrix, an eigenvalue $2+i$. What do we conclude?
( ) It is normal, and $2-i$ appears too. | Complex pairs appear for real matrices without symmetry, such as rotations.
(x) There is an error. | The eigenvalues of a real symmetric matrix are always real.
( ) The matrix has no basis of eigenvectors. | For symmetric matrices the basis always exists.
:::

::: domanda Range of values of a form
$A$ is symmetric with eigenvalues $7$ and $3$. What values can $\vect{x}\cdot A\vect{x}$ take for $\lVert\vect{x}\rVert=2$?
( ) Between $3$ and $7$. | This holds for vectors of length one; doubling the length multiplies the form by four.
( ) Between $6$ and $14$. | The form is quadratic: the factor is $2^2$.
(x) Between $12$ and $28$. | $q(2\vect{u})=4\,q(\vect{u})$.
:::

::: domanda Extremum condition on the sphere
Why is $A\vect{q}_1$ parallel to $\vect{q}_1$ at the maximum point?
(x) Because a perpendicular part would allow the form to increase further. | The derivative in direction $\vect{v}$ is $2\,\vect{v}\cdot A\vect{q}_1$: if it were not zero, a small step would make it rise.
( ) Because $A$ is invertible. | Invertibility has nothing to do with the argument, and the theorem holds with zero eigenvalues too.
( ) Because $\vect{q}_1$ has length one. | All the points of the sphere have length one, and few are eigenvectors.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Real symmetric matrix: real eigenvalues, perpendicular eigenvectors, $A=Q\Lambda Q^{\mathsf T}$.
- $A$ is a sum of projections onto its own directions, weighted by the eigenvalues.
- The signs of the eigenvalues classify the quadratic form in every dimension.
- The maximum and minimum on the sphere of radius one are the extreme eigenvalues.
- Without symmetry all this can be missing.
:::

**Before this lesson**: [Quadratic forms in two variables](unit:teorema-spettrale-e-forme-quadratiche-1) and [The diagonalisation procedure](unit:autovalori-3).

**After this lesson**: [Principal axes, inertia, Sylvester's criterion](unit:teorema-spettrale-e-forme-quadratiche-3), with the complete procedure and the conics.

**Further reading**: S. Axler, *Linear Algebra Done Right*, the chapter on the spectral theorem; P. Halmos, *Finite-Dimensional Vector Spaces*.
