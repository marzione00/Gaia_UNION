---
unit: applicazioni-lineari-4
titolo: Homogeneous coordinates, images, robotics
sottotitolo: Translations written as matrices, chains of transformations, filters
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Translations in matrix form
A video game moves thousands of objects sixty times per second. Each object rotates, is enlarged, is shifted. Rotations and enlargements are products by a matrix, and they merge into a single matrix. Shifting escapes, because it moves the origin. Is there a way to treat translations as matrices too?
:::

The solution is to add a dimension. The plane is thought of as a sheet placed at height $1$ in space: a shear of space, which is linear, drags the sheet parallel to itself, and whoever lives on the sheet sees a translation. With this device every movement becomes a product, and a chain of one hundred movements reduces to one matrix.

## The idea in words {#idea}

::: idea One more number to carry the shift along
The point $(x,y)$ is written $(x,y,1)$. The third number serves as a hook: multiplying it by $a$ and by $b$ we can add fixed quantities to the first two coordinates. Linear transformations ignore it, translations use it, and all have the same form.
:::

A bill works this way: quantity times price, plus a fixed charge. If we pretend that every customer always buys one unit of a product called “charge”, the fixed charge too becomes quantity times price, and there is a single rule.

The analogy has two limits.

- In the bill the added unit is an accounting fiction. In geometry the third coordinate acquires its own meaning when it can differ from $1$: with it perspective is described.
- The items of a bill can be swapped. Movements cannot: rotating and then shifting differs from shifting and then rotating.

## The guided experiment {#esperimento}

::: previsione Order of rotation and translation
An object is at the origin. First program: rotate it by $90°$ anticlockwise and then shift it by $(3,0)$. Second program: shift it by $(3,0)$ and then rotate it by $90°$ about the origin. Where does it end up?
( ) At $(3,0)$ in both cases.
(x) At $(3,0)$ with the first, at $(0,3)$ with the second.
( ) At $(0,3)$ with the first, at $(3,0)$ with the second.
( ) At $(3,3)$ in both cases.
>>> esito
With the first program the object turns on itself at the origin and then moves. With the second the rotation drags along the shift already made: $(3,0)$ becomes $(0,3)$. The final orientation is the same, the position is not.
:::

::: laboratorio trasformazioni
{"vista":"composizione","matrice":[[0,-1],[1,0]],"seconda":[[1,1],[0,1]]}
---
Here the third coordinate is hidden, and we see the effect of the order on $2\times 2$ matrices. Try a rotation followed by a shear and then the reverse, and compare the two Fs.
:::

The link between shear and translation is the idea of the lesson. In the laboratory the shear $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ moves every point by an amount equal to its height. Now look only at the row of points of height $1$: they all move by $1$, by the same amount. For the inhabitants of that row the shear of the plane is a translation. With one more dimension, the plane at height $1$ inside space meets the same fate.

## The formalism {#formalismo}

::: definizione Homogeneous coordinates
The point $(x,y)$ of the plane has **homogeneous coordinates** $(x,y,1)$. An **affine transformation** $\vect{x}\mapsto L\vect{x}+\vect{t}$, with $L$ a $2\times 2$ matrix and $\vect{t}$ a vector, is written as multiplication by a $3\times 3$ matrix.
:::

::: lettura A matrix with two jobs
{"w":470,"h":236,"items":[{"t":"line","p":[70,190,208,190],"c":"muted","w":1.8},{"t":"line","p":[208,190,274,142],"c":"muted","w":1.8},{"t":"line","p":[274,142,136,142],"c":"muted","w":1.8},{"t":"line","p":[136,142,70,190],"c":"muted","w":1.8},{"t":"line","p":[70,98,208,98],"c":"force2","w":1.8,"parte":"t"},{"t":"line","p":[208,98,274,50],"c":"force2","w":1.8,"parte":"t"},{"t":"line","p":[274,50,136,50],"c":"force2","w":1.8,"parte":"t"},{"t":"line","p":[136,50,70,98],"c":"force2","w":1.8,"parte":"t"},{"t":"line","p":[171.2,98.0,309.2,98.0],"c":"force","w":1.8,"parte":"t","dash":true},{"t":"line","p":[309.2,98.0,375.2,50.0],"c":"force","w":1.8,"parte":"t","dash":true},{"t":"line","p":[375.2,50.0,237.2,50.0],"c":"force","w":1.8,"parte":"t","dash":true},{"t":"line","p":[237.2,50.0,171.2,98.0],"c":"force","w":1.8,"parte":"t","dash":true},{"t":"line","p":[70,190,70,98],"c":"muted","w":1.4,"dash":true},{"t":"arrow","p":[156.0,75.6,257.2,75.6],"c":"force","w":3,"parte":"t"},{"t":"circle","p":[156.0,75.6,5.5],"c":"force2","parte":"u"},{"t":"circle","p":[257.2,75.6,5.5],"c":"force","parte":"u"},{"t":"line","p":[156.0,167.6,156.0,75.6],"c":"muted","w":1.2,"dash":true},{"t":"line","p":[70,190,70,190],"c":"muted"},{"t":"text","p":[36,103],"s":"height 1","size":13,"c":"force2","parte":"u"},{"t":"text","p":[36,195],"s":"height 0","size":13,"c":"muted"},{"t":"text","p":[206.6,65.6],"s":"t","size":19,"i":true,"c":"force","parte":"t"},{"t":"text","p":[250,222],"s":"the base stays still, the plane at height 1 slides","size":14,"c":"muted"}]}
---
$$\begin{pmatrix}\parte{L}{l_{11}}&\parte{L}{l_{12}}&\parte{t}{t_1}\\\parte{L}{l_{21}}&\parte{L}{l_{22}}&\parte{t}{t_2}\\0&0&\parte{u}{1}\end{pmatrix}\begin{pmatrix}x\\y\\\parte{u}{1}\end{pmatrix}=\begin{pmatrix}l_{11}x+l_{12}y+t_1\\l_{21}x+l_{22}y+t_2\\1\end{pmatrix}$$

[L] $L$ : the linear part: it rotates, enlarges, slants
[t] $\vect{t}$ : the shift, in the last column
[u] $1$ : the hook: it multiplies $\vect{t}$ and stays $1$ after every step
:::

::: legge Composition and inversion of affine transformations
If $M_1$ has parts $L_1,\vect{t}_1$ and $M_2$ has parts $L_2,\vect{t}_2$, the product $M_2M_1$ has parts $L_2L_1$ and $L_2\vect{t}_1+\vect{t}_2$. If $L$ is invertible, the inverse of $M$ has parts $L^{-1}$ and $-L^{-1}\vect{t}$.
:::

The product formula contains the explanation of the experiment: the shift already made, $\vect{t}_1$, is transformed by $L_2$. In space the same construction is used with $4\times 4$ matrices.

| Task | Recipe, to be read from the right |
|---|---|
| rotating about the point $\vect{c}$ | $T_{\vect{c}}\,R\,T_{-\vect{c}}$ |
| enlarging while keeping $\vect{c}$ still | $T_{\vect{c}}\,S\,T_{-\vect{c}}$ |
| arm with two joints | $R_{\alpha}\,T_{(a,0)}\,R_{\beta}\,T_{(b,0)}$ |

In the table $T_{\vect{c}}$ is the translation by $\vect{c}$, $R$ a rotation, $S$ an enlargement about the origin. The first row is again “translate, act, translate back”: bring the centre to the origin, rotate, bring the centre back to its place.

**Filters.** Linear maps are at work outside geometry too. A row of $n$ samples of a signal, or a row of pixels, is a vector of $\mathbb{R}^n$. Replacing every value with the average of its neighbours is linear, and so is the difference between a value and the next. The first filter blurs, the second brings out the edges, and applying two in a row means multiplying their matrices.

::: approfondimento Perspective transformations
When the last row of the matrix differs from $(0,0,1)$, the third coordinate of the result can be a number $w$ different from $1$. We then agree that $(x,y,w)$ represents the point $\left(\tfrac xw,\tfrac yw\right)$. Dividing by $w$ makes distant objects look smaller, and two parallel rails can meet at a point of the horizon. Graphics cards perform this division for every vertex: the complete transformation remains a product of matrices, and the only curved step comes last.
:::

## The proofs {#dimostrazione}

**The composition formula.** Applying $M_1$ first: $\vect{x}\mapsto L_1\vect{x}+\vect{t}_1$. Then $M_2$: $L_2(L_1\vect{x}+\vect{t}_1)+\vect{t}_2=L_2L_1\vect{x}+(L_2\vect{t}_1+\vect{t}_2)$, by the linearity of $L_2$. It is an affine transformation with the announced parts, and the product of the $3\times 3$ matrices gives the same blocks. $\square$

**The inverse.** We look for $L',\vect{t}'$ such that the composition with $M$ is the identity: $L'L=I$ and $L'\vect{t}+\vect{t}'=\vect{0}$. From the first $L'=L^{-1}$, from the second $\vect{t}'=-L^{-1}\vect{t}$. $\square$

**Every rotation with a shift has a fixed point.** Let $L$ be a rotation by an angle $\theta$ that is not a multiple of $360°$. The fixed point solves $L\vect{x}+\vect{t}=\vect{x}$, that is $(I-L)\vect{x}=\vect{t}$. The determinant of $I-L$ is $(1-\cos\theta)^2+\sin^2\theta=2-2\cos\theta$, different from zero. There is therefore a single fixed point, and the movement is a rotation about it. $\square$

## Worked examples {#esempi}

::: esempio Rotation about a generic point
Write the anticlockwise rotation by $90°$ about $\vect{c}=(4,1)$ and apply it to $(6,1)$.

**The linear part.** $L=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.

**The shift.** $\vect{t}=\vect{c}-L\vect{c}=(4,1)-(-1,4)=(5,-3)$.

**The point.** $L(6,1)+\vect{t}=(-1,6)+(5,-3)=(4,3)$. It was two units to the right of the centre, now it is two units above. And $\vect{c}$ goes to $(-1,4)+(5,-3)=(4,1)$: it stays still.
:::

::: esempio Kinematics of a two-joint arm
An arm has segments of length $3$ and $2$. The first joint rotates by $\alpha=90°$, the second by $\beta=-90°$ with respect to the first segment. Where is the hand?

**From the right.** In the system of the hand the point is the origin. $T_{(2,0)}$ takes it to $(2,0)$, $R_{\beta}$ to $(0,-2)$, $T_{(3,0)}$ to $(3,-2)$, $R_{\alpha}$ to $(2,3)$.

**The check.** The first segment rises to $(0,3)$, the second is turned back by $90°$ and is horizontal again: the hand is at $(0,3)+(2,0)=(2,3)$.

**The advantage.** For an arm with seven joints we multiply seven pairs of matrices, always with the same rule.
:::

::: esempio Edge detection
A row of pixels has values $(2,2,2,9,9)$. The filter returns the difference between each pixel and the previous one, starting from the second.

**The matrix.** $\begin{pmatrix}-1&1&0&0&0\\0&-1&1&0&0\\0&0&-1&1&0\\0&0&0&-1&1\end{pmatrix}$, and the result is $(0,0,7,0)$.

**The reading.** The filter is silent where the colour is uniform and signals the jump between the third and fourth pixel. Its null space consists of the rows of constant colour: to reconstruct the image from its edges we need to know at least one pixel.
:::

```python Movements in a row and an arm that bends
from math import cos, sin, radians

def times(A, B):
    return [[sum(a * b for a, b in zip(r, c)) for c in zip(*B)] for r in A]

def R(degrees):
    t = radians(degrees)
    return [[cos(t), -sin(t), 0], [sin(t), cos(t), 0], [0, 0, 1]]

def T(x, y):
    return [[1, 0, x], [0, 1, y], [0, 0, 1]]

def chain(*M):
    whole = M[0]
    for m in M[1:]:
        whole = times(whole, m)
    return whole

def apply(M, p):
    x, y, _ = (r[0] * p[0] + r[1] * p[1] + r[2] for r in M)
    return round(x, 3) + 0.0, round(y, 3) + 0.0

print(apply(chain(T(4, 1), R(90), T(-4, -1)), (6, 1)))     # about (4, 1)
print(apply(chain(T(3, 0), R(90)), (0, 0)), apply(chain(R(90), T(3, 0)), (0, 0)))
for beta in (-90, 0, 60, 180):
    hand = chain(R(90), T(3, 0), R(beta), T(2, 0))
    print(beta, apply(hand, (0, 0)))
>>> uscita
(4.0, 3.0)
(3.0, 0.0) (0.0, 3.0)
-90 (2.0, 3.0)
0 (0.0, 5.0)
60 (-1.732, 4.0)
180 (0.0, 1.0)
```

::: esempio Cost of a chain of transformations
A model has $50\,000$ vertices and undergoes a chain of ten movements in space. Is it better to apply them one at a time or to merge them first?

**One at a time.** A product of a $4\times 4$ matrix and a vector requires $16$ multiplications: in all $50\,000\cdot 10\cdot 16=8\,000\,000$.

**Merging first.** Nine products of matrices cost $9\cdot 64=576$ multiplications, then each vertex requires $16$: in all $800\,576$, ten times fewer.

**The reason.** It is associativity: $(M_{10}\cdots M_1)\vect{x}$ and $M_{10}(\cdots(M_1\vect{x}))$ give the same point. An abstract property of the product is translated here into frames per second.
:::

## Common mistakes {#errori}

::: errore Order of the transformations in a chain
“Rotate, then shift” is written $TR$, with the rotation on the right, next to the vector. Writing $RT$ shifts the object first and then makes the shift turn as well.
:::

::: errore Points and directions treated alike
A velocity or a direction does not change when the system is shifted. For free vectors the third coordinate $0$ is used, and the shift leaves them untouched: $(x,y,0)$ becomes $(L(x,y),0)$.
:::

::: errore Accumulation of rounding errors
By multiplying the previous matrix by a small rotation each time, after thousands of frames the object turns out deformed. It is best to keep the total angle and rebuild the matrix, or to correct it from time to time.
:::

## Exercises {#esercizi}

::: esercizio Homothety in homogeneous coordinates [base]
Write the $3\times 3$ matrix that doubles lengths about the origin and then shifts by $(-1,5)$. Where does $(3,2)$ go?
>>> soluzione
**The matrix.** $\begin{pmatrix}2&0&-1\\0&2&5\\0&0&1\end{pmatrix}$.
---
**The point.** $(6-1,\;4+5)=(5,9)$.
:::

::: esercizio Inverse of a rigid motion [base]
An object was rotated by $90°$ anticlockwise and then shifted by $(2,-1)$. Write the inverse movement.
>>> soluzione
**The linear part.** $L^{-1}=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, the rotation by $-90°$.
---
**The shift.** $-L^{-1}(2,-1)=-(-1,-2)=(1,2)$.
---
**The check.** The origin had ended up at $(2,-1)$; now $L^{-1}(2,-1)+(1,2)=(-1,-2)+(1,2)=(0,0)$.
:::

::: esercizio Scaling about a point [medio]
A drawing program triples the size of a window while keeping the vertex $(2,5)$ still. Write the matrix and find where $(4,6)$ goes.
>>> soluzione
**The shift.** $\vect{t}=\vect{c}-3\vect{c}=-2\,(2,5)=(-4,-10)$.
---
**The matrix.** $\begin{pmatrix}3&0&-4\\0&3&-10\\0&0&1\end{pmatrix}$.
---
**The point.** $(12-4,\;18-10)=(8,8)$. The displacement from the still vertex, $(2,1)$, has become $(6,3)$.
:::

::: esercizio Centre of a composite rotation [medio]
The movement $\vect{x}\mapsto\begin{pmatrix}0&-1\\1&0\end{pmatrix}\vect{x}+(2,4)$ is a rotation about a point. Which one?
>>> soluzione
**The condition.** $x=-y+2$ and $y=x+4$.
---
**The solution.** Substituting, $x=-x-4+2$, so $x=-1$ and $y=3$.
---
**The check.** $(-1,3)$ goes to $(-3,-1)+(2,4)=(-1,3)$.
:::

::: esercizio Composition of two axial reflections [avanzato]
We reflect first across the line with angle $\alpha$ and then across the one with angle $\beta$, both through the origin. What movement do we obtain?
>>> soluzione
**The matrices.** The reflection with angle $\theta$ is $\begin{pmatrix}\cos2\theta&\sin2\theta\\\sin2\theta&-\cos2\theta\end{pmatrix}$.
---
**The product.** The top left element is $\cos2\beta\cos2\alpha+\sin2\beta\sin2\alpha=\cos(2\beta-2\alpha)$, the one below is $\sin2\beta\cos2\alpha-\cos2\beta\sin2\alpha=\sin(2\beta-2\alpha)$.
---
**The conclusion.** It is the rotation by $2(\beta-\alpha)$, twice the angle between the two mirrors. The determinant confirms it: $(-1)(-1)=1$.
---
**The meaning.** It is the principle of the kaleidoscope: two mirrors at $60°$ produce copies rotated by $120°$.
:::

## Did you get it? {#domande}

::: domanda Function of the third coordinate
Why is a third number equal to $1$ added to the point $(x,y)$?
( ) To indicate that the point lies in space. | The point stays in the plane; the third coordinate is a calculating tool.
(x) Because in this way the last column of the matrix can add fixed quantities. | The product gives $t_1\cdot 1$ and $t_2\cdot 1$, that is the shift.
( ) To make the matrix of rotations square. | The rotations of the plane already have a square matrix, $2\times 2$.
:::

::: domanda Interpretation of a product of three matrices
What does $T_{(5,0)}\,R\,T_{(-5,0)}$ do, with $R$ a rotation about the origin?
( ) Nothing, because the two translations cancel. | They would cancel if they were next to each other; between them there is a rotation, with which in general they do not commute.
(x) It rotates about the point $(5,0)$. | $(5,0)$ goes to the origin, stays still under $R$ and returns to its place.
( ) It rotates about the point $(-5,0)$. | The point $(-5,0)$ goes to $(-10,0)$, is rotated and ends up elsewhere.
:::

::: domanda Translation and linearity
Is the translation of the plane by $(3,0)$, without homogeneous coordinates, a linear map?
(x) No, because it moves the origin. | $T(\vect{0})=(3,0)$, while a linear map keeps the origin still.
( ) Yes, because it sends lines to lines. | This is a necessary condition, common to all affine transformations.
( ) Yes, because it preserves distances. | Preserving distances and respecting sums are different properties.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- With one more coordinate translations too become products by a matrix.
- A chain of movements merges into a single matrix, written from right to left.
- To act about a point, bring it to the origin, act, take it back.
- Rotating and shifting in a different order lead to different places.
- Blurring an image or looking for its edges are linear maps too.
:::

**Before this lesson**: [Associated matrix and change of basis](unit:applicazioni-lineari-3).

**After this lesson**: [Orthogonal projection](unit:ortogonalita-e-minimi-quadrati-1), where angles and distances come into play.

**Further reading**: J. Hughes et al., *Computer Graphics: Principles and Practice*, the chapters on transformations; J. Craig, *Introduction to Robotics*, on the kinematics of arms.
