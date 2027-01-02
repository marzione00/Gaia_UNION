---
unit: applicazioni-lineari-3
titolo: Associated matrix and change of basis
sottotitolo: A procedure for every starting and arrival basis
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Reflection in an inclined mirror
A plane mirror lies along the line $y=\tfrac12x$. Where does the image of an object at $(4,-1)$ appear? We can calculate it with trigonometry, with projections, with perpendiculars. Is there a way that avoids almost all of the calculation?
:::

The way exists, and consists in looking at the mirror from the right direction. For a reflection two directions are special: that of the mirror, which stays still, and the perpendicular one, which is reversed. In a basis made of these two directions the matrix has only $1$ and $-1$ on the diagonal. The result remains to be translated into the usual coordinates, and the translation is always the same.

## The idea in words {#idea}

::: idea Translate, act, translate back
The same transformation has different matrices in different bases, just as the same fact has different accounts in different languages. To use the simplest description we proceed in three steps: move to the convenient coordinates, apply the simple matrix, return to the starting coordinates.
:::

Someone repairing a piece of furniture fixed to a crooked wall does the same: detaches it, places it on a level table, works, and puts it back in its place.

The analogy has two limits.

- Moving furniture takes effort every time. With matrices the three steps are multiplied only once, and the result is a single matrix, ready for all the points.
- On a table we work better out of habit. A basis is convenient for precise reasons: its directions must be those that the transformation treats in the simplest way.

## The guided experiment {#esperimento}

::: previsione Matrix in an adapted basis
The mirror follows the direction $\vect{b}_1=(2,1)$; the perpendicular is $\vect{b}_2=(-1,2)$. A point has coordinates $(3,5)$ with respect to this basis. What are the coordinates of the image, in the same basis?
( ) $(5,3)$
( ) $(-3,5)$
(x) $(3,-5)$
( ) We first need the usual coordinates.
>>> esito
The part along the mirror stays $3$, the perpendicular part changes sign: $(3,-5)$. In this basis the matrix of the reflection is $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$, without any calculation. The difficulty has moved to the translation of the coordinates.
:::

::: laboratorio trasformazioni
{"vista":"base","matrice":[[2,-1],[1,2]],"vettore":[4,-1]}
---
Read the coordinates of the object $(4,-1)$ with respect to $(2,1)$ and $(-1,2)$. Change the sign of the second and look for the point with the new coordinates, moving $\vect{v}$: it is the image in the mirror.
:::

The coordinates of $(4,-1)$ are $1.4$ and $-1.2$. With the sign changed, $1.4\,(2,1)+1.2\,(-1,2)=(1.6,\;3.8)$. A geometric check confirms it: the midpoint between object and image is $(2.8,\;1.4)$, which lies on the mirror, and the difference $(-2.4,\;4.8)$ is a multiple of $(-1,2)$, hence perpendicular. Two independent checks are worth more than a recalculation.

The laboratory also shows what happens with a less suitable basis. Keeping the point still and choosing any two arrows, both coordinates change when we go from the object to its image, and the rule linking them is no longer evident. The phenomenon is the same, the description is more confused. Looking for the suitable basis means looking for the point of view from which the rule can be seen at a glance.

One question remains: how are the convenient directions found? For transformations described in words they are recognised from the account. A mirror has its own surface and the perpendicular, a projection has the plane onto which it projects and the direction of the rays, a rotation in space has its axis. When the transformation is given by an arbitrary matrix the account is missing, and the task of looking for them belongs to the eigenvectors. In both cases the work that follows is identical, and it is what this lesson puts in order.

## The formalism {#formalismo}

The general procedure starts from a map $T:V\to W$, a basis $\mathcal B=(\vect{b}_1,\dots,\vect{b}_n)$ of $V$ and a basis $\mathcal C=(\vect{c}_1,\dots,\vect{c}_m)$ of $W$.

::: definizione Matrix associated with two bases
The matrix of $T$ with respect to $\mathcal B$ and $\mathcal C$ has as column $j$ the coordinates of $T(\vect{b}_j)$ in the basis $\mathcal C$. If $\vect{y}$ are the coordinates of $\vect{v}$ in $\mathcal B$, then $M\vect{y}$ are the coordinates of $T(\vect{v})$ in $\mathcal C$.
:::

In practice we follow four steps.

1. Take the first vector of the starting basis and apply $T$ to it.
2. Write the result in the arrival basis, solving a system if necessary.
3. Place the coordinates found in the first column.
4. Repeat for the other vectors.

When $V=W=\mathbb{R}^n$ and a single basis is used, with its vectors as columns in $P$, the link with the usual matrix $A$ is a formula.

::: legge Similarity of matrices
If $A$ is the matrix of $T$ in the usual coordinates, the one in the basis of the columns of $P$ is $M=P^{-1}AP$. Conversely $A=PMP^{-1}$.
:::

Two matrices linked in this way are called **similar**.

::: lettura Translate, act, translate back
{"w":460,"h":242,"items":[{"t":"rect","vuoto":true,"p":[20,24,136,56],"c":"body","r":9},{"t":"text","p":[88,51],"s":"x","size":20,"i":true,"c":"ax"},{"t":"text","p":[88,70],"s":"usual","size":12.5,"c":"muted"},{"t":"rect","vuoto":true,"p":[304,24,136,56],"c":"body","r":9},{"t":"text","p":[372,51],"s":"Ax","size":20,"i":true,"c":"ax"},{"t":"text","p":[372,70],"s":"usual","size":12.5,"c":"muted"},{"t":"rect","vuoto":true,"p":[20,168,136,56],"c":"body","r":9},{"t":"text","p":[88,195],"s":"y","size":20,"i":true,"c":"ax"},{"t":"text","p":[88,214],"s":"convenient","size":12.5,"c":"muted"},{"t":"rect","vuoto":true,"p":[304,168,136,56],"c":"body","r":9},{"t":"text","p":[372,195],"s":"My","size":20,"i":true,"c":"ax"},{"t":"text","p":[372,214],"s":"convenient","size":12.5,"c":"muted"},{"t":"arrow","p":[162,52,298,52],"c":"accent","w":3,"parte":"A"},{"t":"text","p":[230,42],"s":"A","size":20,"i":true,"c":"accent","parte":"A"},{"t":"arrow","p":[88,86,88,162],"c":"force3","w":3,"parte":"i"},{"t":"text","p":[118,130],"s":"P⁻¹","size":18,"i":true,"c":"force3","parte":"i"},{"t":"arrow","p":[162,196,298,196],"c":"force","w":3,"parte":"M"},{"t":"text","p":[230,186],"s":"M","size":20,"i":true,"c":"force","parte":"M"},{"t":"arrow","p":[372,162,372,86],"c":"force2","w":3,"parte":"P"},{"t":"text","p":[392,130],"s":"P","size":19,"i":true,"c":"force2","parte":"P"}]}
---
$$\parte{A}{A}\vect{x}=\parte{P}{P}\,\parte{M}{M}\,\parte{i}{P^{-1}}\,\vect{x}$$

[i] $P^{-1}$ : the first step, the closest to $\vect{x}$: from the usual coordinates to the convenient ones
[M] $M$ : the action, written in the basis in which it is simple
[P] $P$ : the return to the usual coordinates
[A] $A$ : the single matrix that sums up the three steps
:::

| Quantity | $A$ | $M=P^{-1}AP$ |
|---|---|---|
| determinant | $\det A$ | the same |
| rank | $\operatorname{rg}A$ | the same |
| trace, that is sum of the diagonal | $\operatorname{tr}A$ | the same |
| eigenvalues | $\lambda_1,\dots$ | the same |
| single elements | $a_{ij}$ | different in general |

The quantities that stay the same belong to the transformation, the others to the basis chosen to describe it. When a formula gives a result that changes with the basis, we are measuring the point of view.

::: approfondimento Notation with source and target bases
In long calculations it is best to write beside each matrix from which basis it takes the coordinates and in which it returns them. A matrix $M$ that goes from $\mathcal B$ to $\mathcal C$ can be multiplied on the left only by one that starts from $\mathcal C$. If the labels match the product makes sense, if one is out of tune a translation has been forgotten. It is the same check made in physics with units of measurement: it gives no guarantee about the result and reveals mix-ups at once. In a robot with seven joints, where each segment has its own coordinate system, it is the only way to keep one's bearings.
:::

## The proofs {#dimostrazione}

**The change of basis formula.** Let $\vect{y}$ be the list of coordinates of $\vect{x}$ in the basis of the columns of $P$, that is $\vect{x}=P\vect{y}$. The image is $A\vect{x}=AP\vect{y}$ in the usual coordinates. Its coordinates in the new basis are obtained by multiplying by $P^{-1}$: they are $P^{-1}AP\vect{y}$. Since this holds for every $\vect{y}$, the matrix in the new basis is $P^{-1}AP$. $\square$

**The determinant stays the same.** $\det(P^{-1}AP)=\det(P^{-1})\det A\det P=\det A$, because $\det(P^{-1})\det P=1$. $\square$

**The trace stays the same.** For any two $n\times n$ matrices $\operatorname{tr}(XY)=\sum_i\sum_k x_{ik}y_{ki}=\sum_k\sum_i y_{ki}x_{ik}=\operatorname{tr}(YX)$. With $X=P^{-1}$ and $Y=AP$ we get $\operatorname{tr}(P^{-1}AP)=\operatorname{tr}(APP^{-1})=\operatorname{tr}A$. $\square$

## Worked examples {#esempi}

::: esempio Matrix of a reflection
Write the reflection across $y=\tfrac12x$ in the usual coordinates.

**The ingredients.** $P=\begin{pmatrix}2&-1\\1&2\end{pmatrix}$, $P^{-1}=\tfrac15\begin{pmatrix}2&1\\-1&2\end{pmatrix}$, $M=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$.

**The product.** $PM=\begin{pmatrix}2&1\\1&-2\end{pmatrix}$, and $A=PMP^{-1}=\tfrac15\begin{pmatrix}3&4\\4&-3\end{pmatrix}$.

**The checks.** $A(2,1)=(2,1)$: the mirror stays still. $A(4,-1)=\tfrac15(8,19)=(1.6,\;3.8)$, as in the laboratory. Trace $0$ and determinant $-1$, the same as those of $M$.
:::

::: esempio Matrix of the derivative between polynomials
Write the matrix of $D:\mathcal P_3\to\mathcal P_2$ with respect to the bases $1,x,x^2,x^3$ and $1,x,x^2$.

**The images.** $D(1)=0$, $D(x)=1$, $D(x^2)=2x$, $D(x^3)=3x^2$.

**The matrix.** $\begin{pmatrix}0&1&0&0\\0&0&2&0\\0&0&0&3\end{pmatrix}$.

**A test.** For $5-x+4x^3$ the coordinates are $(5,-1,0,4)$, and the product gives $(-1,0,12)$, that is $-1+12x^2$: the right derivative.
:::

::: esempio Orthogonal projection onto a plane
Find the matrix of the perpendicular projection onto the plane $x+y+z=0$.

**The idea.** The direction $\vect{n}=(1,1,1)$ is perpendicular to the plane. From every vector we remove its part along $\vect{n}$, which is $\tfrac{x+y+z}{3}\,\vect{n}$.

**The columns.** $\vect{e}_1$ goes to $(1,0,0)-\tfrac13(1,1,1)=\tfrac13(2,-1,-1)$, and the other two follow by symmetry.

**The matrix.** $\tfrac13\begin{pmatrix}2&-1&-1\\-1&2&-1\\-1&-1&2\end{pmatrix}$. Trace $2$, as much as the dimension of the plane: in a suitable basis the projection has $1,1,0$ on the diagonal.
:::

::: esempio Projection along an oblique direction
The light arrives in the direction $(1,-2)$ and projects the points of the plane onto the line $y=0$. Write the matrix.

**The convenient directions.** The points of the line stay still: $\vect{b}_1=(1,0)$. The vectors parallel to the rays are reduced to zero: $\vect{b}_2=(1,-2)$. In the chosen basis $M=\begin{pmatrix}1&0\\0&0\end{pmatrix}$.

**The translation.** $P=\begin{pmatrix}1&1\\0&-2\end{pmatrix}$ and $P^{-1}=\begin{pmatrix}1&\tfrac12\\0&-\tfrac12\end{pmatrix}$. The product is $PMP^{-1}=\begin{pmatrix}1&\tfrac12\\0&0\end{pmatrix}$.

**The verification.** The point $(0,2)$ goes down along the ray to $(0,2)+(1,-2)=(1,0)$, and the matrix gives precisely $(1,0)$. Applying the projection twice is the same as applying it once: $M^2=M$, so also $A^2=PM^2P^{-1}=A$. This property is seen in the convenient basis and holds in all of them.
:::

## Common mistakes {#errori}

::: errore Swap of $P$ and $P^{-1}$
The rightmost factor acts first, and the first task is to read the convenient coordinates: next to $\vect{x}$ goes $P^{-1}$. A quick check: $A\vect{b}_1$ must give what $T$ really does to $\vect{b}_1$.
:::

::: errore Images expressed in the wrong basis
If the arrival basis is $\mathcal C$, the columns must contain the coordinates with respect to $\mathcal C$. Copying the usual components is correct only if $\mathcal C$ is the basis $\vect{e}_1,\dots,\vect{e}_m$.
:::

::: errore Similarity inferred from determinant and trace
Similar matrices have the same determinant and the same trace. The converse is false: $I$ and $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ have them equal, and the only matrix similar to $I$ is $I$, because $P^{-1}IP=I$.
:::

## Exercises {#esercizi}

::: esercizio Matrix in the standard bases [base]
Write the matrix of $T(x,y,z)=(2x-z,\;x+3y)$ in the usual bases.
>>> soluzione
**The images.** $T(\vect{e}_1)=(2,1)$, $T(\vect{e}_2)=(0,3)$, $T(\vect{e}_3)=(-1,0)$.
---
**The matrix.** $\begin{pmatrix}2&0&-1\\1&3&0\end{pmatrix}$. The rows contain the coefficients of the two formulas.
:::

::: esercizio Derivative in a different basis [base]
Write the matrix of the derivative $D:\mathcal P_2\to\mathcal P_2$ in the basis $1,\,x-1,\,(x-1)^2$ at the start and at the arrival.
>>> soluzione
**The images.** $D(1)=0$, $D(x-1)=1$, $D((x-1)^2)=2(x-1)$.
---
**The matrix.** $\begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$, the same we get with $1,x,x^2$: the derivative ignores shifts.
:::

::: esercizio Diagonalisation in a given basis [medio]
Find the matrix of $A=\begin{pmatrix}4&-2\\1&1\end{pmatrix}$ in the basis $(1,1)$, $(2,1)$.
>>> soluzione
**The images.** $A(1,1)=(2,2)=2(1,1)$ and $A(2,1)=(6,3)=3(2,1)$.
---
**The coordinates.** $(2,0)$ and $(0,3)$.
---
**The matrix.** $M=\begin{pmatrix}2&0\\0&3\end{pmatrix}$. Check: trace $5$ and determinant $6$ for both.
:::

::: esercizio Stretching along an oblique direction [medio]
A rubber sheet is stretched to three times its length along the direction $(1,1)$ and stays the same along $(1,-1)$. Write the usual matrix and find where $(1,0)$ goes.
>>> soluzione
**The ingredients.** $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $P^{-1}=\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $M=\begin{pmatrix}3&0\\0&1\end{pmatrix}$.
---
**The product.** $PM=\begin{pmatrix}3&1\\3&-1\end{pmatrix}$ and $A=\tfrac12\begin{pmatrix}4&2\\2&4\end{pmatrix}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.
---
**The image.** $(1,0)$ goes to $(2,1)$. The sheet stretches diagonally, and the horizontal arrow is dragged upwards.
:::

::: esercizio Rotation about an inclined axis [avanzato]
Find the matrix of the rotation by $120°$ about the line of $(1,1,1)$ that takes $\vect{e}_1$ to $\vect{e}_2$. What is its cube?
>>> soluzione
**The symmetry.** The three arrows form equal angles with the axis and with one another. A rotation by a third of a turn permutes them: $\vect{e}_1\to\vect{e}_2\to\vect{e}_3\to\vect{e}_1$.
---
**The matrix.** $R=\begin{pmatrix}0&0&1\\1&0&0\\0&1&0\end{pmatrix}$, and $R(1,1,1)=(1,1,1)$: the axis stays still.
---
**The cube.** Three thirds of a turn make a full turn: $R^3=I$.
---
**A check on the trace.** In a basis with the first vector on the axis, the matrix has $1$, $\cos120°$, $\cos120°$ on the diagonal, with sum $1-\tfrac12-\tfrac12=0$. The trace of $R$ is $0$ too.
:::

## Did you get it? {#domande}

::: domanda Meaning of a diagonal matrix
In the basis $\mathcal B$ the matrix of $T$ is diagonal. What do the vectors of $\mathcal B$ tell us?
( ) That $T$ leaves them all still. | This happens only if all the elements of the diagonal equal $1$.
(x) That $T$ sends each to a multiple of itself. | Column $j$ has a single element, in place $j$: $T(\vect{b}_j)=\lambda_j\vect{b}_j$. They are eigenvectors.
( ) That they are perpendicular to one another. | A diagonal matrix imposes no angle on the vectors of the basis.
:::

::: domanda Similarity invariants
Two similar matrices always have the same:
( ) First column. | The first column depends on the basis.
(x) Determinant. | $\det(P^{-1}AP)=\det A$: the factor by which areas change belongs to the transformation.
( ) Sum of all the elements. | The sum of the diagonal is preserved; with $\begin{pmatrix}4&-2\\1&1\end{pmatrix}$ and $\begin{pmatrix}2&0\\0&3\end{pmatrix}$ the total sums are $4$ and $5$.
:::

::: domanda Order of the factors in a change of basis
You know $M$, the simple matrix in the basis of the columns of $P$. How do you obtain the usual matrix?
(x) $PMP^{-1}$ | First $P^{-1}$ translates, then $M$ acts, finally $P$ translates back.
( ) $P^{-1}MP$ | It is the opposite direction: it goes from the usual matrix to the one in the new basis.
( ) $MP$ | It takes the new coordinates to the usual ones, where however $M$ is out of place.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Column $j$: the image of vector $j$ of the starting basis, written in the arrival basis.
- The best basis contains the directions that the transformation treats in a simple way.
- $A=PMP^{-1}$: translate, act, translate back, reading from the right.
- Determinant, trace, rank and eigenvalues do not depend on the basis.
- Always check by applying the matrix to a vector whose fate is known.
:::

**Before this lesson**: [Null space, image and the rank theorem](unit:applicazioni-lineari-2) and [Construction and change of basis](unit:spazi-basi-e-dimensione-3).

**After this lesson**: [Homogeneous coordinates, images, robotics](unit:applicazioni-lineari-4). For the bases that make a matrix diagonal: [The diagonalisation procedure](unit:autovalori-3).

**Further reading**: S. Lang, *Linear Algebra*, the chapter on matrices and linear maps; S. Axler, *Linear Algebra Done Right*.
