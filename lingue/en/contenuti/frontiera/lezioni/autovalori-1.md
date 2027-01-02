---
unit: autovalori-1
titolo: Eigenvectors and eigenvalues
sottotitolo: The directions a transformation preserves, before the formulas
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Repeated application of a matrix
A graphics program distorts a drawing by moving every point according to a fixed rule: the point $(x,y)$ ends up at $(2x+y,\;x+2y)$. The point $(1,0)$ therefore goes to $(2,1)$. Applying the rule again gives $(5,4)$, then $(14,13)$, then $(41,40)$.

Where is the point after ten applications? And why do the two coordinates become almost equal, even though one started at $1$ and the other at $0$?
:::

The first question can be answered with ten multiplications. With a thousand applications the same route becomes impractical by hand, and in any case it leaves the second question open, since that one asks for a reason. We need a way of looking at the transformation that makes its behaviour plain.

Let us write the rule as a matrix. The four coefficients fill a table, and applying the rule means multiplying the table by the vector:

$$A=\begin{pmatrix}2&1\\1&2\end{pmatrix},\qquad A\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}2x+y\\x+2y\end{pmatrix}.$$

The problem becomes: what happens when we multiply by $A$ many times? The answer lies in a few special directions of the plane, and this lesson teaches how to recognise them by eye. The systematic calculation comes in the next lesson.

## The idea in words {#idea}

::: idea Almost all of them turn, a few stay
A matrix takes a vector and returns another one. As a rule the new vector has changed in two ways at once: it has a different length and it points in a different direction. There are, however, vectors that the matrix merely stretches, shrinks or flips, leaving them on the line where they were. These vectors are called **eigenvectors**, and the factor that stretches or shrinks them is their **eigenvalue**.
:::

What makes these directions interesting is their simplicity. Along an eigenvector the effect of the matrix, with its four coefficients, is the same as multiplying by a single number. Applying the transformation ten times then means multiplying ten times by the same number, that is, raising it to the tenth power.

An analogy helps to fix the picture. The Earth rotates, and in an hour almost every point moves. The points of the axis, from the North Pole to the South Pole, stay where they are. Once the axis is known, the rotation is almost fully described: only the angle is missing. In the same way, the directions that a matrix preserves sum up its behaviour.

The analogy has two limits, worth keeping in mind.

- The points of the Earth's axis stand still. An eigenvector may instead stretch, shrink or reverse: what stays is the line on which it lies.
- The Earth has a single axis. A matrix of the plane may preserve two directions, one, none, or all of them.

## The guided experiment {#esperimento}

The lab shows a vector $\vect{v}$ of length $1$, in blue, and its image $A\vect{v}$, in orange. The dashed circle holds all the possible positions of $\vect{v}$; the orange curve holds all the corresponding images. Before touching anything, make a prediction.

::: previsione Invariant directions of a matrix
Rotate $\vect{v}$ through a full turn, with the matrix $A$ of the problem. How many times will $\vect{v}$ and $A\vect{v}$ lie on the same line?
( ) Never: a matrix with four non-zero coefficients moves every direction.
( ) Twice.
(x) Four times.
( ) Always, because the matrix is symmetric.
>>> esito
It happens four times, at $45°$, $135°$, $225°$ and $315°$. The directions, though, are two, because each line is met twice in a turn: once in one sense and once in the opposite sense. The first is the bisector $y=x$, where $A\vect{v}$ is three times as long as $\vect{v}$. The second is the bisector $y=-x$, where $A\vect{v}$ coincides with $\vect{v}$.
:::

::: laboratorio autovettori
{"matrice":[[2,1],[1,2]],"angolo":15}
---
Check your prediction by dragging the tip of $\vect{v}$, or with the arrow keys. When the two vectors line up, the direction lights up and the value of $\lambda$ appears.
:::

Three observations deserve a pause.

1. Outside the two special directions the image is rotated. Move $\vect{v}$ to $30°$: the image gets closer to the bisector $y=x$. The same happens for every position outside the two special directions, and this is the clue that explains the initial problem.
2. The two directions found are perpendicular. This depends on the fact that the matrix is symmetric, that is, it has the same number in the two places off the diagonal. With other matrices the angle changes.
3. The orange curve is an ellipse, and the special directions are its axes. This too holds for symmetric matrices.

Let us move on to the *shear*, the transformation that tilts a square into a parallelogram, like a stack of paper pushed sideways.

::: previsione Eigenvectors of a shear
The shear has matrix $\begin{pmatrix}1&1\\0&1\end{pmatrix}$. How many directions does it preserve?
( ) None.
(x) One.
( ) Two.
>>> esito
Only one: the horizontal direction, with eigenvalue $1$. Each sheet slides along itself, so a horizontal vector stays the same. A vector with a vertical component is tilted, whatever its direction. A matrix can therefore have fewer eigendirections than the two one would expect in the plane.
:::

::: laboratorio autovettori
{"matrice":[[1,1],[0,1]],"angolo":40}
---
Check with the matrix of the shear. Then choose from the menu “Rotation by 90°”, which changes every direction, and “Scaling”, which preserves them all.
:::

## The formalism {#formalismo}

::: definizione Eigenvector and eigenvalue
Let $A$ be a square matrix. A vector $\vect{v}\neq\vect{0}$ is an **eigenvector** of $A$ if there is a number $\lambda$ such that $A\vect{v}=\lambda\vect{v}$. The number $\lambda$ is the **eigenvalue** associated with $\vect{v}$.
:::

::: lettura The equation that defines everything
{"w":380,"h":250,"items":[{"t":"line","p":[20,222,364,50],"c":"muted","dash":true},{"t":"arrow","p":[60,202,140,162],"c":"force2","s":"v","off":[-14,-12],"parte":"v"},{"t":"arrow","p":[66,214,306,94],"c":"force","s":"Av","off":[22,16],"parte":"m"},{"t":"poly","pts":[[136,146],[150,112],[176,82],[210,64],[246,58],[278,64]],"c":"accent","parte":"A"},{"t":"arrow","p":[278,64,298,76],"c":"accent","parte":"A"},{"t":"text","p":[196,48],"s":"A","size":18,"c":"accent","i":true,"parte":"A"},{"t":"line","p":[136,154,144,170],"c":"ax","w":2.4,"parte":"l"},{"t":"line","p":[216,114,224,130],"c":"ax","w":2.4,"parte":"l"},{"t":"line","p":[296,74,304,90],"c":"ax","w":2.4,"parte":"l"},{"t":"text","p":[226,176],"s":"λ = 3","size":16,"c":"ax","parte":"l"},{"t":"circle","p":[60,202,3.5],"c":"ax"}]}
---
$$\parte{m}{\parte{A}{A}\,\parte{v}{\vect{v}}}=\parte{l}{\lambda}\,\parte{v}{\vect{v}}$$

Tap a symbol, a line of the list or a part of the figure: what corresponds to it lights up.
[A] $A$ : the matrix, that is, the transformation that takes every vector to its image
[v] $\vect{v}$ : the starting vector, different from the zero vector
[m] $A\vect{v}$ : the image of $\vect{v}$, which here falls on the same line
[l] $\lambda$ : the number that says how many times $\vect{v}$ fits into $A\vect{v}$; three in the figure
:::

On the left of the equals sign there is a product of a matrix and a vector, on the right a product of a number and a vector. They are two different operations, and in general they give different results. The equation says that for that particular $\vect{v}$ the results coincide.

The sign and size of $\lambda$ describe what happens along the preserved direction.

| Eigenvalue | Effect along the direction |
|---|---|
| $\lambda>1$ | the vector gets longer |
| $\lambda=1$ | the vector stays identical |
| $0<\lambda<1$ | the vector gets shorter |
| $\lambda=0$ | the vector is squashed onto the origin |
| $\lambda<0$ | the vector reverses, and its length is multiplied by $\lvert\lambda\rvert$ |

::: nota Why the zero vector is excluded
For $\vect{v}=\vect{0}$ the equality $A\vect{0}=\lambda\vect{0}$ is true for any $\lambda$. If the zero vector were allowed, every number would be an eigenvalue of every matrix and the definition would lose its meaning. An eigenvalue, on the other hand, may be zero.
:::

If $\vect{v}$ is an eigenvector, so is every multiple $c\vect{v}$ with $c\neq 0$, and the eigenvalue stays the same:

$$A(c\vect{v})=c\,A\vect{v}=c\,\lambda\vect{v}=\lambda(c\vect{v}).$$

The first step uses the linearity of the product, the second the definition, the third the free order in multiplying numbers. This is why we speak of an *eigendirection*: choosing $(1,1)$ or $(5,5)$ to represent it makes no difference.

## The proof {#dimostrazione}

The lab has shown matrices that preserve no direction, one, two, or all of them. The case of three is missing, and its absence has a precise reason.

::: legge Eigenvectors in the plane
Let $A$ be a $2\times 2$ matrix. If $A$ preserves three different directions, then $A=\lambda I$ and it preserves them all.
:::

**First step: two eigenvectors with different directions form a basis.** Let $\vect{v}$ and $\vect{w}$ be eigenvectors with eigenvalues $\lambda$ and $\mu$, on different lines. Two vectors of the plane that lie on different lines are linearly independent, so every vector $\vect{u}$ can be written in a single way as $\vect{u}=a\vect{v}+b\vect{w}$.

**Second step: the third direction.** Let $\vect{u}$ be an eigenvector, with eigenvalue $\nu$, on a third line. Since $\vect{u}$ lies outside the lines of $\vect{v}$ and $\vect{w}$, the coefficients $a$ and $b$ are both different from zero. Let us compute $A\vect{u}$ in two ways. By linearity

$$A\vect{u}=a\,A\vect{v}+b\,A\vect{w}=a\lambda\vect{v}+b\mu\vect{w},$$

while by the definition of eigenvector

$$A\vect{u}=\nu\vect{u}=a\nu\vect{v}+b\nu\vect{w}.$$

**Third step: the comparison.** The expression in the basis is unique, so the coefficients coincide: $a\lambda=a\nu$ and $b\mu=b\nu$. Dividing by $a$ and by $b$, which are different from zero, we get $\lambda=\nu=\mu$. The two eigenvectors of the basis have the same eigenvalue, and then for every vector $x\vect{v}+y\vect{w}$ we have

$$A(x\vect{v}+y\vect{w})=\lambda x\vect{v}+\lambda y\vect{w}=\lambda(x\vect{v}+y\vect{w}).$$

Hence $A$ multiplies every vector by $\lambda$, that is, $A=\lambda I$. $\square$

The same technique, computing a quantity in two ways and comparing the coefficients, will return in the lesson on the method, where it will serve to diagonalise a matrix.

## Worked examples {#esempi}

::: esempio Eigenvectors of a projection
Find the eigenvectors and eigenvalues of the matrix $P$ that projects every vector, perpendicularly, onto the bisector $y=x$.

**Where to start.** The matrix could be written down, though it is easier to reason on the figure: we look for the vectors that the projection leaves on their own line.

**Vectors already on the bisector.** Projecting a vector onto the line where it lies leaves it unchanged. So $\vect{v}=(1,1)$ is an eigenvector with $\lambda=1$.

**Vectors perpendicular to the bisector.** Their shadow on the line shrinks to a point, the origin. For $\vect{w}=(1,-1)$ we have $P\vect{w}=\vect{0}=0\cdot\vect{w}$, so $\vect{w}$ is an eigenvector with $\lambda=0$.

**All the others.** An oblique vector ends up on the bisector and therefore changes direction. The eigendirections are two.

**Check.** The matrix is $P=\begin{pmatrix}1/2&1/2\\1/2&1/2\end{pmatrix}$. Indeed $P(1,1)=(1,1)$ and $P(1,-1)=(0,0)$, as expected. In the lab it is listed under the name “Projection”.
:::

::: esempio Tenth power applied to a point
Compute the position of the point $(1,0)$ after ten applications of $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.

**What we know.** The lab has pointed out two eigenvectors: $\vect{v}=(1,1)$ with $\lambda=3$ and $\vect{w}=(1,-1)$ with $\lambda=1$. Let us verify: $A(1,1)=(2+1,\;1+2)=(3,3)$ and $A(1,-1)=(2-1,\;1-2)=(1,-1)$.

**The idea.** The vector $(1,0)$ lies outside the two eigendirections, yet it can be split into two pieces that lie on them. We look for $a$ and $b$ with $a(1,1)+b(1,-1)=(1,0)$. The two coordinates give $a+b=1$ and $a-b=0$, hence $a=b=\tfrac12$.

**Ten applications.** Each application multiplies the first piece by $3$ and the second by $1$. After ten,

$$A^{10}\begin{pmatrix}1\\0\end{pmatrix}=\tfrac12\,3^{10}\begin{pmatrix}1\\1\end{pmatrix}+\tfrac12\begin{pmatrix}1\\-1\end{pmatrix}=\begin{pmatrix}\frac{59049+1}{2}\\[2pt]\frac{59049-1}{2}\end{pmatrix}=\begin{pmatrix}29525\\29524\end{pmatrix}.$$

**Why the coordinates look alike.** The piece along $(1,1)$ has been multiplied by $59\,049$, the one along $(1,-1)$ has stayed as it was. The difference between the coordinates is always $1$, while the coordinates grow: in proportion the difference vanishes, and the point approaches the direction with the larger eigenvalue.
:::

## Common mistakes {#errori}

::: errore Eigenvector understood as a fixed vector
The sentence is convincing because the analogy of the Earth's axis speaks of still points, and because with $\lambda=1$ it is true. It breaks down as soon as the eigenvalue changes: with $\lambda=3$ the vector $(1,1)$ becomes $(3,3)$ and moves a good way. What stays is the line. With $\lambda<0$ the vector even passes to the opposite side of the origin, still on the same line.
:::

::: errore Zero eigenvalue and zero vector
Two zeros are being confused here. The zero vector is excluded by the definition; the number zero is allowed as an eigenvalue. Saying $\lambda=0$ means that there is a non-zero vector sent to the origin, as happens in the projection. This is important information: a matrix with eigenvalue zero squashes a whole direction, and this is why there is no way back.
:::

::: errore Matrix determined by the eigenvalues alone
Scaling by a factor of $1$, that is, the identity matrix, and the shear have the same eigenvalue $1$. The first preserves every direction, the second only one. Eigenvalues must always be read together with the directions to which they belong.
:::

## Exercises {#esercizi}

::: esercizio Recognition of eigenvectors [base]
The matrix $D=\begin{pmatrix}3&0\\0&2\end{pmatrix}$ stretches three times along the $x$ axis and twice along the $y$ axis. Which of $(1,0)$, $(0,1)$ and $(1,1)$ are eigenvectors? With which eigenvalue?
>>> soluzione
**The criterion.** For each candidate we compute $D\vect{v}$ and see whether the result is a multiple of $\vect{v}$.
---
**First.** $D(1,0)=(3,0)=3\,(1,0)$. It is an eigenvector with $\lambda=3$.
---
**Second.** $D(0,1)=(0,2)=2\,(0,1)$. It is an eigenvector with $\lambda=2$.
---
**Third.** $D(1,1)=(3,2)$. A multiple of $(1,1)$ has two equal coordinates, whereas $3$ and $2$ are different. The vector $(1,1)$ changes direction, so it is ruled out.
:::

::: esercizio Verification of two directions [base]
Let $B=\begin{pmatrix}4&1\\2&3\end{pmatrix}$. Verify that $(1,1)$ and $(1,-2)$ are eigenvectors and find the eigenvalues. Are the two directions perpendicular?
>>> soluzione
**First vector.** $B(1,1)=(4+1,\;2+3)=(5,5)=5\,(1,1)$, so $\lambda=5$.
---
**Second vector.** $B(1,-2)=(4-2,\;2-6)=(2,-4)=2\,(1,-2)$, so $\lambda=2$.
---
**The angle.** The scalar product is $1\cdot 1+1\cdot(-2)=-1$. It is different from zero, so the directions are oblique. Indeed the matrix lacks symmetry: off the diagonal we find $1$ and $2$.
:::

::: esercizio Eigenvectors by geometric reasoning [medio]
Without writing matrices, find the eigendirections and eigenvalues of these transformations of the plane: the reflection across the line $y=x$; the rotation by $90°$; the rotation by $180°$.
>>> soluzione
**Reflection.** A vector on the mirror stays identical: the direction $(1,1)$ has $\lambda=1$. A vector perpendicular to the mirror is flipped: the direction $(1,-1)$ has $\lambda=-1$. Every other vector passes to the other side of the mirror and changes line.
---
**Rotation by 90°.** Every vector ends up perpendicular to itself. No direction is preserved, and there are no real eigenvectors.
---
**Rotation by 180°.** Every vector ends up in its opposite, which lies on the same line. All directions are eigendirections, with $\lambda=-1$.
:::

::: esercizio Third power by eigenvectors [medio]
With $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ and $\vect{u}=(5,1)$, compute $A\vect{u}$ and $A^3\vect{u}$ using the eigenvectors $(1,1)$ and $(1,-1)$.
>>> soluzione
**Splitting.** We look for $a(1,1)+b(1,-1)=(5,1)$. The conditions are $a+b=5$ and $a-b=1$. Adding them gives $2a=6$, so $a=3$ and $b=2$.
---
**One application.** The first piece is multiplied by $3$, the second by $1$: $A\vect{u}=9\,(1,1)+2\,(1,-1)=(11,7)$. The direct calculation confirms it: $2\cdot 5+1=11$ and $5+2\cdot 1=7$.
---
**Three applications.** The first piece is multiplied by $3^3=27$: $A^3\vect{u}=81\,(1,1)+2\,(1,-1)=(83,79)$.
:::

::: esercizio Eigenvalues of a polynomial in $A$ [avanzato]
Let $\vect{v}$ be an eigenvector of $A$ with eigenvalue $\lambda$. Prove that $\vect{v}$ is an eigenvector of $A^2$ and of $A+3I$, and find the eigenvalues. Use the result to compute $C=A^2-4A+5I$ when $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, without multiplying matrices.
>>> soluzione
**The square.** $A^2\vect{v}=A(A\vect{v})=A(\lambda\vect{v})=\lambda A\vect{v}=\lambda^2\vect{v}$. The eigenvalue is $\lambda^2$.
---
**The sum.** $(A+3I)\vect{v}=A\vect{v}+3\vect{v}=(\lambda+3)\vect{v}$. The eigenvalue is $\lambda+3$.
---
**The expression.** By the same reasoning $\vect{v}$ is an eigenvector of $C$ with eigenvalue $\lambda^2-4\lambda+5$. For $\lambda=3$ we get $9-12+5=2$. For $\lambda=1$ we get $1-4+5=2$.
---
**The conclusion.** $C$ multiplies both $(1,1)$ and $(1,-1)$ by $2$, and they form a basis. It therefore multiplies every vector by $2$, and $C=2I=\begin{pmatrix}2&0\\0&2\end{pmatrix}$.
:::

## Did you get it? {#domande}

::: domanda Multiples of an eigenvector
The vector $\vect{v}$ is an eigenvector of $A$ with eigenvalue $-2$. What can be said of $-3\vect{v}$?
( ) It is an eigenvector with eigenvalue $6$. | The factor $-3$ multiplies the vector, whereas the eigenvalue belongs to the direction. $A(-3\vect{v})=-3A\vect{v}=6\vect{v}$, which is $-2$ times $-3\vect{v}$.
(x) It is an eigenvector with eigenvalue $-2$. | $A(-3\vect{v})=-3(-2\vect{v})=-2(-3\vect{v})$. Every non-zero multiple of an eigenvector has the same eigenvalue.
( ) It points the opposite way, so it stops being an eigenvector. | The opposite sense lies on the same line, and the definition only asks for the line to be preserved.
:::

::: domanda Zero eigenvalue and singularity
A $2\times 2$ matrix has eigenvalue $0$. Which statement is true?
( ) All vectors end up at the origin. | This happens only for the zero matrix. The projection has eigenvalue $0$ and leaves the vectors of the bisector unchanged.
(x) At least one whole direction ends up at the origin. | There is $\vect{v}\neq\vect{0}$ with $A\vect{v}=0\cdot\vect{v}=\vect{0}$, and the same holds for all its multiples.
( ) The corresponding eigenvector is the zero vector. | The zero vector is excluded by the definition. The eigenvector exists and is different from zero; it is its image that is zero.
:::

::: domanda Dominant direction after many applications
A matrix has eigenvectors $\vect{v}$ and $\vect{w}$ with eigenvalues $2$ and $\tfrac12$. We start from $\vect{u}=\vect{v}+\vect{w}$ and apply the matrix many times. Which direction does the result approach?
(x) That of $\vect{v}$. | After $n$ applications we have $2^n\vect{v}+\left(\tfrac12\right)^n\vect{w}$: the first piece grows, the second fades away.
( ) That of $\vect{w}$. | The piece along $\vect{w}$ is halved at each application, and soon becomes negligible.
( ) It stays that of $\vect{u}$, because the two pieces start equal. | The two pieces start equal and are then multiplied by different numbers, so the proportions change at once.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- An eigenvector is a non-zero vector that the matrix leaves on its own line; the eigenvalue is the stretching factor.
- The condition is $A\vect{v}=\lambda\vect{v}$: for that vector the matrix behaves like a number.
- In the plane the eigendirections are none, one, two or all of them.
- Splitting a vector along the eigenvectors makes it easy to apply the matrix many times, and the result approaches the direction with the largest eigenvalue in absolute value, provided the starting vector has a component along that direction.
:::

**Before this lesson** you need the product of a matrix and a vector and the idea of a basis, explained in the stations *Matrices and determinants* and *Spaces, bases and dimension*.

**After this lesson** you learn to find the eigenvalues by calculation, through the characteristic equation $\det(A-\lambda I)=0$. The panel “Working out the eigenvalues” of the lab gives a preview.

**Elsewhere in the cluster** the same idea underlies principal component analysis, where the eigenvectors point to the directions in which the data vary most, and quantum mechanics, where the eigenvalues are the possible outcomes of a measurement.
