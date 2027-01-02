---
unit: matrici-e-determinanti-1
titolo: Composition of transformations
sottotitolo: Matrices as actions, the product as a sequence, the determinant as an area
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Order of rotation and reflection
A figure drawn on a transparent sheet is rotated by $90°$ and then flipped about the horizontal line. A friend, with an identical sheet, does the same two things in the opposite order. Do the two sheets coincide? And can we know the result without carrying out the movements?
:::

Two sheets are enough to discover that the result is different. That order matters is familiar: putting on shoes and then socks is another thing compared with the usual sequence. Less familiar is that there is a calculation, the **matrix product**, which takes the two actions and returns the overall one, order included.

The rule for the product, “rows by columns”, often looks arbitrary the first time. In this lesson it arises from the question about the two sheets.

## The idea in words {#idea}

::: idea A matrix is an action, and two arrows are enough to see it
A transformation that preserves lines, parallelism and the origin is decided by where two arrows end up, $\vect{e}_1=(1,0)$ and $\vect{e}_2=(0,1)$. Their images, written as columns, are the matrix. Multiplying two matrices means carrying out the two actions one after the other, and writing down where the two arrows end up.
:::

The anticlockwise rotation by $90°$ sends $(1,0)$ to $(0,1)$ and $(0,1)$ to $(-1,0)$. The flip about the horizontal axis leaves $(1,0)$ still and sends $(0,1)$ to $(0,-1)$. The two matrices are therefore

$$R=\begin{pmatrix}0&-1\\1&0\end{pmatrix},\qquad S=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$

A matrix can be thought of as a recipe and the product as the menu that lines them up: first the browning, then the cooking. Whoever reads only the menu obtains the same dish as whoever follows the two separate recipes.

The analogy has two limits.

- Some recipes can be swapped without harm, others cannot. The same happens with matrices, and a calculation says exactly which pairs can be swapped.
- An omelette does not turn back into an egg. Many matrices, on the other hand, can be undone by another matrix, the inverse, and the determinant will tell which.

## The guided experiment {#esperimento}

::: previsione Image of a figure under two transformations
The lab applies two transformations in a row to the letter F, in the two possible orders. With the rotation by $90°$ and the reflection about the $x$ axis, what will we see?
( ) Two identical figures, because the two actions are the same.
(x) Two different figures, one opposite to the other through the origin.
( ) One figure upright and one mirrored.
( ) Two figures with different areas.
>>> esito
Both Fs are mirrored, because in both cases there is a single reflection, and they have the same area. They lie, however, on opposite sides of the origin: the first order gives the reflection about the line $y=-x$, the second about $y=x$. The same actions, in a different order, give different transformations.
:::

::: laboratorio trasformazioni
{"vista":"composizione","matrice":[[0,-1],[1,0]],"seconda":[[1,0],[0,-1]]}
---
The grey dashed F is the starting one, the blue one the intermediate step, the green one the result. Try other pairs and look for two transformations that can be swapped. A hint: halving.
:::

Halving can be swapped with all the others: shrinking and then turning, or turning and then shrinking, leads to the same place. Two stretches along the same axes can be swapped too. As soon as one of the two actions changes the axes along which the other works, the order becomes important. It is worth trying two horizontal shears as well, which add up and can therefore be swapped without consequences.

## The formalism {#formalismo}

::: definizione Product of a matrix and a vector
If $\vect{a}_1$ and $\vect{a}_2$ are the columns of $A$, then $A\begin{pmatrix}x\\y\end{pmatrix}=x\,\vect{a}_1+y\,\vect{a}_2$: the linear combination of the columns with coefficients $x$ and $y$.
:::

The definition translates the idea of the two arrows. The vector $(x,y)$ is $x\vect{e}_1+y\vect{e}_2$, and a linear transformation respects sums and multiples, so it sends it to $x$ times the image of the first arrow plus $y$ times the image of the second.

::: definizione Matrix product
The product $BA$ is the matrix of the action “first $A$, then $B$”. Its column $j$ is $B$ applied to column $j$ of $A$. The element in row $i$ and column $j$ is

$$(BA)_{ij}=b_{i1}a_{1j}+b_{i2}a_{2j}+\dots$$

that is, row $i$ of $B$ multiplied, element by element, by column $j$ of $A$.
:::

The order of writing can confuse: in $BA\vect{x}$ the matrix that acts first is the one nearest the vector, on the right, just as in $f(g(x))$ we compute $g$ first. For the two sheets

$$SR=\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}0&-1\\1&0\end{pmatrix}=\begin{pmatrix}0&-1\\-1&0\end{pmatrix},\qquad RS=\begin{pmatrix}0&1\\1&0\end{pmatrix}.$$

Besides where the arrows go, there is a second piece of information to read in a matrix: by how much areas change. The square with sides $\vect{e}_1$ and $\vect{e}_2$, which has area $1$, becomes the parallelogram whose sides are the two columns.

::: approfondimento Translations and homogeneous coordinates
A matrix always leaves the origin where it is, because the combination of the columns with zero coefficients is the zero vector. Moving a figure three units to the right is therefore beyond the reach of a $2\times 2$ matrix, although it is the simplest movement of all. Computer graphics gets around the obstacle by adding a coordinate, as the lesson on [linear maps](unit:applicazioni-lineari-4) tells. Deformations that bend lines, such as a lens or a wave, are left out too: far from a point a matrix describes them badly, while near a point it is their best approximation, and this is how derivatives in several variables become matrices.
:::

::: lettura The area of the parallelogram
{"w":360,"h":250,"items":[{"t":"axes","o":[60,214],"x":[232,"x"],"y":[176,"y"],"sx":46,"sy":46,"xt":[[1,"1"],[3,"3"]],"yt":[[1,"1"],[2,"2"]]},{"t":"poly","pts":[[60,214],[198,168],[244,76],[106,122]],"close":true,"fill":true,"c":"body","parte":"s"},{"t":"line","p":[198,168,244,76],"c":"muted","dash":true},{"t":"line","p":[106,122,244,76],"c":"muted","dash":true},{"t":"arrow","p":[60,214,198,168],"c":"force","parte":"u"},{"t":"text","p":[228,176],"s":"(3, 1)","size":15,"c":"force","parte":"u"},{"t":"arrow","p":[60,214,106,122],"c":"force2","parte":"v"},{"t":"text","p":[102,108],"s":"(1, 2)","size":15,"c":"force2","parte":"v"},{"t":"text","p":[152.0,150.0],"s":"area 5","size":16,"c":"accent","parte":"s"}]}
---
$$\det\begin{pmatrix}\parte{u}{a}&\parte{v}{b}\\\parte{u}{c}&\parte{v}{d}\end{pmatrix}=\parte{r}{ad}-\parte{q}{bc}$$

In the drawing the first column is $(3,1)$ and the second $(1,2)$.
[u] $(a,c)$ : the first column, where $\vect{e}_1$ ends up; here $(3,1)$
[v] $(b,d)$ : the second column, where $\vect{e}_2$ ends up; here $(1,2)$
[r] $ad$ : the product along the main diagonal, here $3\cdot 2=6$
[q] $bc$ : the product along the other diagonal, here $1\cdot 1=1$
[s] area : the difference, $6-1=5$
:::

::: definizione Determinant of a $2\times 2$ matrix
The **determinant** of $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ is the number $ad-bc$. Its absolute value is the factor by which all areas are multiplied. The sign is positive if the transformation preserves the sense of rotation, negative if it reverses it, as a mirror does.
:::

| Determinant | What happens to the figure |
|---|---|
| $1$ | the area stays the same, and so does the sense |
| $-1$ | the area stays the same, the figure is mirrored |
| $\tfrac14$ | every area shrinks to a quarter |
| $0$ | the figure is flattened onto a line or a point |

One property follows from the meaning, with no calculation. If $A$ multiplies areas by $\det A$ and then $B$ multiplies them by $\det B$, the overall action multiplies them by the product of the two numbers: $\det(BA)=\det B\,\det A$.

## The proofs {#dimostrazione}

::: legge Area of the parallelogram
The parallelogram with sides $(a,c)$ and $(b,d)$, with $a,b,c,d$ positive and $ad>bc$, has area $ad-bc$.
:::

**Proof.** The parallelogram lies inside the rectangle with vertices $(0,0)$ and $(a+b,\,c+d)$, of area $(a+b)(c+d)=ac+ad+bc+bd$. What is left over splits into simple pieces: two right triangles with legs $a$ and $c$, in all $ac$; two triangles with legs $b$ and $d$, in all $bd$; two rectangles with sides $b$ and $c$, in all $2bc$. Subtracting:

$$ac+ad+bc+bd-ac-bd-2bc=ad-bc.\qquad\square$$

::: legge Determinant of a product
For $2\times 2$ matrices, $\det(BA)=\det B\,\det A$.
:::

**Proof.** With $B=\begin{pmatrix}p&q\\r&s\end{pmatrix}$ and $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ we have $BA=\begin{pmatrix}pa+qc&pb+qd\\ra+sc&rb+sd\end{pmatrix}$. The determinant is $(pa+qc)(rb+sd)-(pb+qd)(ra+sc)$. Expanding, the terms $prab$ and $qscd$ appear with opposite signs and cancel. What remains is $psad+qrbc-psbc-qrad$, that is $(ps-qr)(ad-bc)$. $\square$

## Worked examples {#esempi}

::: esempio Comparison of the two orders
Where does the point $(2,1)$ end up with “first rotation, then reflection”? And with the opposite order?

**One step at a time.** The rotation sends $(2,1)$ to $2(0,1)+1(-1,0)=(-1,2)$. The reflection changes the sign of the second coordinate: $(-1,-2)$.

**With the product.** $SR\begin{pmatrix}2\\1\end{pmatrix}=2\begin{pmatrix}0\\-1\end{pmatrix}+1\begin{pmatrix}-1\\0\end{pmatrix}=\begin{pmatrix}-1\\-2\end{pmatrix}$, the same point in a single stroke.

**The other order.** $RS\begin{pmatrix}2\\1\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}$. The two results are opposite, like the two Fs of the lab.
:::

::: esempio Row-by-column product
Calculate $BA$ with $B=\begin{pmatrix}2&1\\0&3\end{pmatrix}$ and $A=\begin{pmatrix}1&4\\2&-1\end{pmatrix}$, and check the determinant.

**First column.** $B$ applied to $(1,2)$: $1(2,0)+2(1,3)=(4,6)$.

**Second column.** $B$ applied to $(4,-1)$: $4(2,0)-(1,3)=(7,-3)$. Hence $BA=\begin{pmatrix}4&7\\6&-3\end{pmatrix}$.

**The check.** $\det B=6$, $\det A=-1-8=-9$, and the product is $-54$. Directly: $4\cdot(-3)-7\cdot 6=-12-42=-54$.
:::

::: esempio Inverse of a shear
The shear $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ moves every point to the right by twice its height. Which matrix undoes it?

**In words.** To go back, every point is moved to the left by the same amount. The height of the points has not changed, so the amount can still be read: $B=\begin{pmatrix}1&-2\\0&1\end{pmatrix}$.

**With the product.** The columns of $A$ are $(1,0)$ and $(2,1)$. $B$ sends them to $(1,0)$ and to $2(1,0)+1(-2,1)=(0,1)$: the two arrows are back in their place, that is $BA=I$.

**What is needed to go back.** A projection flattens many points onto the same place, and no matrix can know where they came from. The shear has determinant $1$, the projection $0$: that is where the difference lies.
:::

## Common mistakes {#errori}

::: errore Element-wise product
Matrices are added element by element, and it comes naturally to multiply in the same way. For $R$ and $S$ we would get the zero matrix, which sends everything to the origin: clearly a rotation followed by a mirror does something else. We multiply row by column.
:::

::: errore Order of writing compositions
“First $A$, then $B$” is written $BA$. Whoever writes $AB$ computes the opposite sequence. A simple remedy is to imagine the vector on the right and ask which matrix touches it first.
:::

::: errore Determinant of a sum
We have $\det(BA)=\det B\,\det A$, and there is no similar rule for the sum. With $A=B=I$ we get $\det(A+B)=\det(2I)=4$, while $\det A+\det B=2$.
:::

## Exercises {#esercizi}

::: esercizio Geometric interpretation of a matrix [base]
What does $\begin{pmatrix}3&0\\0&\tfrac13\end{pmatrix}$ do to the two arrows and to areas?
>>> soluzione
**The arrows.** $(1,0)$ becomes $(3,0)$, three times longer; $(0,1)$ becomes $(0,\tfrac13)$, three times shorter.
---
**The areas.** The determinant is $3\cdot\tfrac13=1$: every area stays the same, even though the figure changes shape.
:::

::: esercizio Products of two shears [base]
Calculate $AB$ and $BA$ with $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ and $B=\begin{pmatrix}2&0\\0&1\end{pmatrix}$.
>>> soluzione
**$AB$.** The columns of $B$ are $(2,0)$ and $(0,1)$: $A$ sends them to $(2,0)$ and $(1,1)$, so $AB=\begin{pmatrix}2&1\\0&1\end{pmatrix}$.
---
**$BA$.** The columns of $A$ are $(1,0)$ and $(1,1)$: $B$ sends them to $(2,0)$ and $(2,1)$, so $BA=\begin{pmatrix}2&2\\0&1\end{pmatrix}$.
---
**The comparison.** The two matrices are different. They have the same determinant, $2$, as is inevitable.
:::

::: esercizio Powers of a 90-degree rotation [medio]
With $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ calculate $R^2$ and $R^4$. What is $R^{2026}$?
>>> soluzione
**$R^2$.** Two quarter turns make a half turn: $R^2=\begin{pmatrix}-1&0\\0&-1\end{pmatrix}=-I$. The row by column calculation confirms it.
---
**$R^4$.** $(-I)(-I)=I$: after a full turn every vector is back in its place.
---
**The large power.** $2026=4\cdot 506+2$, so $R^{2026}=(R^4)^{506}R^2=-I$.
:::

::: esercizio Zero divisors [medio]
Find two non-zero $2\times 2$ matrices whose product is the zero matrix. Why is it impossible with numbers?
>>> soluzione
**The idea.** We need a first action that carries everything into a line and a second that flattens precisely that line.
---
**An example.** $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ projects onto the $x$ axis, $B=\begin{pmatrix}0&0\\0&1\end{pmatrix}$ onto the $y$ axis. Indeed $BA=\begin{pmatrix}0&0\\0&0\end{pmatrix}$.
---
**Numbers.** A non-zero number always has an inverse, which allows cancelling. These matrices have zero determinant and have no inverse.
:::

::: esercizio Centre of the matrix algebra [avanzato]
Which matrices $C=\begin{pmatrix}p&q\\r&s\end{pmatrix}$ satisfy $CA=AC$ for every matrix $A$?
>>> soluzione
**First test.** With $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$ we have $CA=\begin{pmatrix}p&0\\r&0\end{pmatrix}$ and $AC=\begin{pmatrix}p&q\\0&0\end{pmatrix}$. They must coincide, so $q=r=0$.
---
**Second test.** With $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ we have $CA=\begin{pmatrix}0&p\\0&0\end{pmatrix}$ and $AC=\begin{pmatrix}0&s\\0&0\end{pmatrix}$, so $p=s$.
---
**The answer.** What remains are the matrices $pI$, the scalings equal in every direction. These really do commute with all: $(pI)A=pA=A(pI)$.
:::

## Did you get it? {#domande}

::: domanda Composition in the required order
We want first to double horizontal lengths with $D$ and then to rotate with $R$. Which product describes the sequence?
(x) $RD$ | The matrix in contact with the vector acts first: in $RD\vect{x}$ it is $D$.
( ) $DR$ | This rotates first, and the horizontal stretch hits the figure once it has turned.
( ) It makes no difference, because the determinant is the same. | The determinants of the two products coincide, the matrices do not: the final figure is different.
:::

::: domanda Meaning of a zero determinant
A $2\times 2$ matrix has zero determinant. Which statement is true?
( ) It is the zero matrix. | The projection $\begin{pmatrix}1&0\\0&0\end{pmatrix}$ has zero determinant and leaves all the points of the $x$ axis still.
(x) Its columns lie on the same line. | The parallelogram has zero area when its two sides have the same direction, or when one of them is zero.
( ) It leaves every area unchanged. | To preserve areas we need $\lvert\det A\rvert=1$.
:::

::: domanda Composition of two reflections
Two reflections are applied one after the other. What can be said of the result?
( ) It is again a reflection. | A reflection has determinant $-1$, while here the determinant is $(-1)(-1)=1$.
( ) It is always the identity. | It is when the two mirrors coincide. With different mirrors we get a rotation.
(x) It preserves the sense of figures. | The determinant is $1$: the second mirror puts right what the first had reversed.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- The columns of a matrix are the images of $(1,0)$ and $(0,1)$.
- $BA$ means first $A$, then $B$, and in general $BA\neq AB$.
- The determinant tells by how much areas are multiplied; the sign tells whether the figure is mirrored.
- Zero determinant means that a dimension has been lost.
- $\det(BA)=\det B\,\det A$.
:::

**Before this lesson**: vectors in the plane and [Linear equations and their solution set](unit:sistemi-lineari-1).

**After this lesson**: [Product, inverse, determinant](unit:matrici-e-determinanti-2), with matrices of every size.

**Further reading**: G. Strang, *Introduction to Linear Algebra*, the chapters on the product and on determinants; the video series *Essence of Linear Algebra* by 3Blue1Brown.
