---
unit: applicazioni-lineari-1
titolo: Linear maps and matrices
sottotitolo: From the table of numbers to the movement of the plane
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Transformation of a typeface
A graphics program turns an upright letter into a slanted one, then widens it, rotates it, projects it like a shadow. The drawing contains thousands of points. Do we need a different rule for each, or is it enough to know where very few points end up in order to know the fate of all the others?
:::

Two are enough, in the plane. The reason is that these transformations respect sums and multiples: if a point is two steps in one direction and one in another, its image is twice the image of the first step plus the image of the second. A matrix is the list of the images of the fundamental steps, and the rest follows.

## The idea in words {#idea}

::: idea The columns say where the arrows of the basis go
The first column of a matrix is the point where the arrow $(1,0)$ ends up, the second the point where $(0,1)$ ends up. Every other point is made of copies of these two arrows, and its image is made of the same copies of the transformed arrows. To read a matrix it is therefore best to look at the columns and imagine the grid deforming with them.
:::

Think of a fishing net laid on the ground. By moving only two knots near the origin, and requiring all the meshes to stay equal to one another, the position of every other knot is decided.

The analogy has two limits.

- A real net can be torn or bent. Linear transformations send lines to lines, or to a point, and preserve parallelism.
- A net can be dragged elsewhere. A linear transformation always keeps the origin still, and a translation needs an extra device.

## The guided experiment {#esperimento}

::: previsione Matrix from the images of the arrows
We want a transformation that leaves the arrow $(1,0)$ still and takes $(0,1)$ to $(1,1)$. What happens to the point $(2,3)$?
( ) It stays at $(2,3)$.
( ) It goes to $(3,4)$, because $(1,1)$ is added.
(x) It goes to $(5,3)$.
( ) It goes to $(2,5)$.
>>> esito
$(2,3)=2(1,0)+3(0,1)$, so the image is $2(1,0)+3(1,1)=(5,3)$. The matrix is $\begin{pmatrix}1&1\\0&1\end{pmatrix}$, a shear: every point moves horizontally by an amount equal to its own height. It is the transformation that produces italics.
:::

::: laboratorio trasformazioni
{"vista":"griglia","matrice":[[1,1],[0,1]]}
---
Move the slider from zero to one to see the deformation being born. Then choose the ready examples, one at a time, and before looking at the drawing read the columns and predict where the F will go.
:::

Some regularities hold for all matrices. The origin stays still. The lines of the grid remain straight, parallel and equally spaced. The small squares become parallelograms all equal to one another, and the ratio of the areas is the same everywhere: it is the absolute value of the determinant. When the two columns lie on the same line the grid reduces to a line, and the F becomes unrecognisable, because different points have ended up on top of each other.

## The formalism {#formalismo}

::: definizione Linear map
A function $T:V\to W$ between vector spaces is **linear** if for every $\vect{u},\vect{v}$ in $V$ and every number $c$ we have $T(\vect{u}+\vect{v})=T(\vect{u})+T(\vect{v})$ and $T(c\,\vect{v})=c\,T(\vect{v})$.
:::

In words: transforming and then adding gives the same result as adding and then transforming. With $c=0$ we find $T(\vect{0})=\vect{0}$, which is a quick check: a function that moves the origin cannot be linear.

::: legge Matrix representation
Every linear map $T:\mathbb{R}^n\to\mathbb{R}^m$ is multiplication by one and only one matrix $A$ of size $m\times n$: $T(\vect{x})=A\vect{x}$. Column $j$ of $A$ is $T(\vect{e}_j)$.
:::

::: lettura Where the arrows of the basis end up
{"w":480,"h":240,"items":[{"t":"line","p":[40,176,40,50],"c":"muted","w":1},{"t":"line","p":[40,176,166,176],"c":"muted","w":1},{"t":"line","p":[82,176,82,50],"c":"muted","w":1},{"t":"line","p":[40,134,166,134],"c":"muted","w":1},{"t":"line","p":[124,176,124,50],"c":"muted","w":1},{"t":"line","p":[40,92,166,92],"c":"muted","w":1},{"t":"line","p":[166,176,166,50],"c":"muted","w":1},{"t":"line","p":[40,50,166,50],"c":"muted","w":1},{"t":"line","p":[250,176,334,92],"c":"muted","w":1},{"t":"line","p":[250,176,376,176],"c":"muted","w":1},{"t":"line","p":[292,176,376,92],"c":"muted","w":1},{"t":"line","p":[292,134,418,134],"c":"muted","w":1},{"t":"line","p":[334,176,418,92],"c":"muted","w":1},{"t":"line","p":[334,92,460,92],"c":"muted","w":1},{"t":"line","p":[376,176,460,92],"c":"muted","w":1},{"t":"arrow","p":[40,176,82,176],"c":"force","w":3.4,"parte":"a"},{"t":"arrow","p":[40,176,40,134],"c":"force2","w":3.4,"parte":"b"},{"t":"circle","p":[124,134,6],"c":"accent","parte":"x"},{"t":"text","p":[61.0,198],"s":"e₁","size":17,"i":true,"c":"force","parte":"a"},{"t":"text","p":[22,159.0],"s":"e₂","size":17,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[128,122],"s":"x","size":18,"i":true,"c":"accent","parte":"x"},{"t":"arrow","p":[178,112,232,112],"c":"ax","w":2.6},{"t":"text","p":[205,100],"s":"T","size":18,"i":true,"c":"ax"},{"t":"arrow","p":[250,176,292,176],"c":"force","w":3.4,"parte":"a"},{"t":"arrow","p":[250,176,292,134],"c":"force2","w":3.4,"parte":"b"},{"t":"circle","p":[376,134,6],"c":"accent","parte":"x"},{"t":"text","p":[275.0,198],"s":"T(e₁)","size":16,"i":true,"c":"force","parte":"a"},{"t":"text","p":[251.0,141.0],"s":"T(e₂)","size":16,"i":true,"c":"force2","parte":"b"},{"t":"text","p":[388,122],"s":"T(x)","size":17,"i":true,"c":"accent","parte":"x"},{"t":"text","p":[104,226],"s":"x = 2 e₁ + 1 e₂","size":15,"i":true,"c":"accent","parte":"x"},{"t":"text","p":[344,226],"s":"T(x) = 2 T(e₁) + 1 T(e₂)","size":15,"i":true,"c":"accent","parte":"x"}]}
---
$$T(\parte{x}{x_1},\parte{x}{x_2})=\parte{x}{x_1}\,\parte{a}{T(\vect{e}_1)}+\parte{x}{x_2}\,\parte{b}{T(\vect{e}_2)}$$

[a] $T(\vect{e}_1)$ : the first column: the image of $(1,0)$
[b] $T(\vect{e}_2)$ : the second column: the image of $(0,1)$
[x] $x_1,\;x_2$ : the coordinates of the point, which stay the same in the recipe
:::

The most used transformations of the plane are recognised by their columns.

| Transformation | Matrix | Determinant |
|---|---|---|
| rotation by $\theta$ anticlockwise | $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ | $1$ |
| reflection across the $x$ axis | $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ | $-1$ |
| scaling by factors $a$ and $b$ along the axes | $\begin{pmatrix}a&0\\0&b\end{pmatrix}$ | $ab$ |
| horizontal shear | $\begin{pmatrix}1&k\\0&1\end{pmatrix}$ | $1$ |
| projection onto the $x$ axis | $\begin{pmatrix}1&0\\0&0\end{pmatrix}$ | $0$ |

Combining these five actions we obtain many others, and the product of matrices is built precisely to describe “first one, then the other”. A rotation followed by a reflection, for example, is again a reflection, across another line. It is worth verifying it in the laboratory, where the sign of the determinant tells the rest: $1\cdot(-1)=-1$, so the F must appear mirrored.

Dimensions can also change. A $2\times 3$ matrix takes space into the plane, as a camera does; a $3\times 2$ one takes the plane into space, like a sheet placed at an angle in a room.

::: approfondimento Linearisation
The range of a projectile, the growth of a population, the heating of a wire are described by curved functions, which lack the two properties of the definition. If however we limit ourselves to small variations around a point, every smooth function behaves almost like a linear map, and the matrix that describes it collects the derivatives. It is the same reason why the Earth looks flat on a football pitch. Linear algebra is thus useful even where the laws are curved: we work on a small stretch, solve the linear problem, move forward, and start again.
:::

## The proofs {#dimostrazione}

**A matrix exists.** Let $T$ be linear and $\vect{x}=x_1\vect{e}_1+\dots+x_n\vect{e}_n$. Applying the two properties of the definition one term at a time,

$$T(\vect{x})=x_1T(\vect{e}_1)+\dots+x_nT(\vect{e}_n).$$

The right-hand side is the product of the matrix with columns $T(\vect{e}_1),\dots,T(\vect{e}_n)$ and the vector $\vect{x}$, by the very definition of the product of a matrix and a vector.

**It is unique.** If $A\vect{x}=B\vect{x}$ for every $\vect{x}$, choosing $\vect{x}=\vect{e}_j$ we find that column $j$ of $A$ equals column $j$ of $B$. Hence $A=B$. $\square$

**Lines go to lines.** A line is the set of points $\vect{p}+t\vect{v}$, with $\vect{v}\neq\vect{0}$ and $t$ real. Its image is $T(\vect{p})+tT(\vect{v})$: a line if $T(\vect{v})\neq\vect{0}$, a point otherwise. Two parallel lines have the same $\vect{v}$, so their images have the same direction too. $\square$

## Worked examples {#esempi}

::: esempio Matrix of a 90-degree rotation
Find the matrix of the anticlockwise rotation by $90°$, and that by $30°$.

**Ninety degrees.** $(1,0)$ goes to $(0,1)$, and $(0,1)$ goes to $(-1,0)$. As columns: $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.

**Thirty degrees.** $(1,0)$ goes to $(\cos 30°,\sin 30°)=\left(\tfrac{\sqrt3}{2},\tfrac12\right)$. The arrow $(0,1)$ is always a quarter turn further on, so it goes to $\left(-\tfrac12,\tfrac{\sqrt3}{2}\right)$.

**A point.** $(2,0)$ rotated by $30°$ becomes $(\sqrt3,1)$: the distance from the origin is $\sqrt{3+1}=2$, as before.
:::

::: esempio Linearity check
Which are linear: $f(x,y)=(x+2y,\;3x)$; $g(x,y)=(x+1,\;y)$; $h(x,y)=(xy,\;y)$?

**The first.** Every component is a sum of multiples of the coordinates: $f$ is multiplication by $\begin{pmatrix}1&2\\3&0\end{pmatrix}$, so it is linear.

**The second.** $g(0,0)=(1,0)$: the origin moves, and $g$ is a translation.

**The third.** It keeps the origin still, yet $h(2,2)=(4,2)$ while $2h(1,1)=(2,2)$. The check on the origin can reject, and to confirm we need the definition.
:::

::: esempio Production matrix
A tailor's shop uses $2$ metres of cloth and $3$ hours for a jacket, $1$ metre and $1$ hour for a shirt. The order $(g,c)$, jackets and shirts, becomes material and work.

**The matrix.** The columns are the requirements of one garment: $\begin{pmatrix}2&1\\3&1\end{pmatrix}$.

**An order.** For $5$ jackets and $8$ shirts: $5(2,3)+8(1,1)=(18,23)$, that is $18$ metres and $23$ hours.

**The hidden assumption.** Saying that the function is linear means that two orders together cost the sum of the costs. A quantity discount, or a fixed hour to set up the machine, would break this property.
:::

::: esempio Oblique projection
The sun is low, and the shadow of a point at height $z$ shifts by $\tfrac12z$ towards the east with respect to the vertical. Where does the shadow of $(x,y,z)$ fall, and with which matrix?

**The three arrows.** The points on the floor coincide with their own shadow, so $(1,0,0)$ goes to $(1,0)$ and $(0,1,0)$ to $(0,1)$. The point $(0,0,1)$, one metre high, casts its shadow at $\left(\tfrac12,0\right)$.

**The matrix.** $\begin{pmatrix}1&0&\tfrac12\\0&1&0\end{pmatrix}$, two rows and three columns: from space to the floor.

**What is lost.** The top of a pole at $(0,0,2)$ and a stone at $(1,0,0)$ have the same shadow, $(1,0)$. All the points of one ray of sunlight end up on top of each other. The next lesson studies precisely this loss: which vectors disappear, and how much is left after the transformation.
:::

## Common mistakes {#errori}

::: errore Line not through the origin
The function $y=3x+2$ has a line as its graph, yet $f(0)=2$. In the sense of this lesson only $y=mx$ is linear; with a constant term we speak of an **affine** function.
:::

::: errore Images arranged in rows
If $T(\vect{e}_1)=(1,3)$ and $T(\vect{e}_2)=(2,0)$, the matrix is $\begin{pmatrix}1&2\\3&0\end{pmatrix}$. Writing the images as rows we obtain the transpose, which describes another transformation.
:::

::: errore Preservation of angles and lengths
Rotations and reflections preserve them. A generic matrix preserves parallelism and the ratios between lengths on the same line, and deforms everything else.
:::

## Exercises {#esercizi}

::: esercizio Matrix from the images of the standard basis [base]
$T$ is linear, with $T(1,0)=(2,-1)$ and $T(0,1)=(0,3)$. Write the matrix and calculate $T(4,2)$.
>>> soluzione
**The matrix.** $\begin{pmatrix}2&0\\-1&3\end{pmatrix}$.
---
**The image.** $4(2,-1)+2(0,3)=(8,2)$.
:::

::: esercizio Geometric description of three matrices [base]
Describe in words the effect of $\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $\begin{pmatrix}-1&0\\0&-1\end{pmatrix}$, $\begin{pmatrix}0&0\\0&1\end{pmatrix}$.
>>> soluzione
**The first.** It swaps the two arrows: it is the reflection across the line $y=x$.
---
**The second.** It reverses both: it is the rotation by $180°$.
---
**The third.** It cancels the first and keeps the second: it is the projection onto the $y$ axis.
:::

::: esercizio Matrix from two generic images [medio]
$T$ is linear, $T(1,1)=(3,1)$ and $T(1,-1)=(1,5)$. Find the matrix.
>>> soluzione
**The first arrow.** $(1,0)=\tfrac12(1,1)+\tfrac12(1,-1)$, so $T(1,0)=\tfrac12(3,1)+\tfrac12(1,5)=(2,3)$.
---
**The second.** $(0,1)=\tfrac12(1,1)-\tfrac12(1,-1)$, so $T(0,1)=(1,-2)$.
---
**The matrix.** $\begin{pmatrix}2&1\\3&-2\end{pmatrix}$. Check: applied to $(1,1)$ it gives $(3,1)$.
:::

::: esercizio Reflection about a line [medio]
Find the matrix of the reflection across the line that forms an angle $\theta$ with the $x$ axis.
>>> soluzione
**The first arrow.** $(1,0)$ is at an angle $-\theta$ from the line, and its image at an angle $+\theta$: it ends up in direction $2\theta$, at $(\cos2\theta,\sin2\theta)$.
---
**The second.** $(0,1)$ has direction $90°$, and goes to $2\theta-90°$: $(\sin2\theta,-\cos2\theta)$.
---
**The matrix.** $\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}$, with determinant $-1$. For $\theta=0$ we recover the reflection across the $x$ axis, for $\theta=45°$ the one across $y=x$.
:::

::: esercizio Additivity and homogeneity [avanzato]
A function $T$ satisfies $T(\vect{u}+\vect{v})=T(\vect{u})+T(\vect{v})$ for every pair. Prove that $T(q\vect{v})=qT(\vect{v})$ for every rational number $q$.
>>> soluzione
**The positive integers.** $T(2\vect{v})=T(\vect{v}+\vect{v})=2T(\vect{v})$, and by induction $T(n\vect{v})=nT(\vect{v})$.
---
**Zero and the negatives.** $T(\vect{0})=T(\vect{0}+\vect{0})=2T(\vect{0})$, so $T(\vect{0})=\vect{0}$. From $T(\vect{v})+T(-\vect{v})=\vect{0}$ follows $T(-\vect{v})=-T(\vect{v})$.
---
**The fractions.** $nT\!\left(\tfrac1n\vect{v}\right)=T(\vect{v})$, so $T\!\left(\tfrac1n\vect{v}\right)=\tfrac1nT(\vect{v})$, and multiplying by $m$ we get the case $q=\tfrac mn$.
---
**The real numbers.** For them an extra hypothesis is needed, for example that $T$ is continuous: every real number is a limit of rational ones.
:::

## Did you get it? {#domande}

::: domanda Meaning of a zero column
The first column of a $2\times 2$ matrix is $(0,0)$. What does the transformation do?
( ) It leaves the $x$ axis still. | A still vector would have itself as its image; here the arrow $(1,0)$ goes to the origin.
(x) It flattens the $x$ axis onto the origin. | $T(x,0)=x\,T(\vect{e}_1)=\vect{0}$.
( ) It sends everything to the origin. | The second column may be different from zero, and then $(0,1)$ survives.
:::

::: domanda Determination from two images
Of a linear transformation of the plane we know the images of $(1,2)$ and of $(2,4)$. Can the whole matrix be reconstructed?
(x) No, because the two vectors lie on the same line. | The second image is twice the first and adds nothing.
( ) Yes, two images are always enough in the plane. | They are enough when the two vectors form a basis.
( ) No, because we need the images of $(1,0)$ and $(0,1)$. | The images of any basis will do, and those can be derived from them.
:::

::: domanda Dimensions of the associated matrix
A linear map takes vectors with five components to vectors with two. What is the size of its matrix?
( ) $5\times 2$ | It would have two columns, that is the images of only two vectors of the basis.
(x) $2\times 5$ | Five columns, one per vector of the starting basis, each with two components.
( ) $5\times 5$ | The output would have five components.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A linear map respects sums and multiples, and keeps the origin still.
- The columns of the matrix are the images of the vectors of the basis.
- Knowing the images of a basis is enough to know everything.
- Parallel lines remain parallel, areas are multiplied by $|\det A|$.
- An $m\times n$ matrix takes $n$ numbers and returns $m$.
:::

**Before this lesson**: [Composition of transformations](unit:matrici-e-determinanti-1) and [Linear combinations and independence](unit:spazi-basi-e-dimensione-1).

**After this lesson**: [Null space, image and the rank theorem](unit:applicazioni-lineari-2).

**Further reading**: S. Lang, *Linear Algebra*, the chapter on linear maps; T. Needham, *Visual Complex Analysis*, for the geometric view of the transformations of the plane.
