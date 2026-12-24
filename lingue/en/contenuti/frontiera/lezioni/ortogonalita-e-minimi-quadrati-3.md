---
unit: ortogonalita-e-minimi-quadrati-3
titolo: Straightening a basis, solving least squares
sottotitolo: Gram-Schmidt, the QR factorisation, the normal equations
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema A line for four points that refuse to line up
Four measurements give the points $(1,1)$, $(2,3)$, $(3,2)$, $(4,5)$. Theory predicts a line $y=q+mx$. No line passes through all four. Which should we choose, and with what procedure that also works with a thousand points and ten unknowns?
:::

The problem is the system $A\vect{x}=\vect{b}$ with four equations and two unknowns, $q$ and $m$. As the unknowns vary $A\vect{x}$ sweeps a plane inside $\mathbb{R}^4$, and $\vect{b}$ lies off it. We look for the point of the plane nearest to $\vect{b}$, and the unknowns that produce it. There are two roads: writing that the error is orthogonal to the plane, or first building an orthonormal basis of the plane.

## The idea in words {#idea}

::: idea Remove from each vector what has already been said
To straighten a basis we proceed one vector at a time. The first is kept. From the second we remove its projection onto the first: what remains is the new, perpendicular part. From the third we remove the projections onto the first two, and so on. The space generated stays the same, and in the end all the directions are at right angles.
:::

Whoever writes the minutes of a meeting does the same: of each contribution only what it adds to the previous ones is noted. In the end the minutes contain everything, without repetition.

The analogy has two limits.

- In the minutes the order of the contributions matters, and so it does here: starting from another vector we obtain another orthonormal basis of the same space, equally valid.
- A contribution may be almost a repetition. Then the new part is tiny, and rounding spoils it: this is the weak point of the method.

## The guided experiment {#esperimento}

::: previsione Which line wins
For the points $(1,1)$, $(2,3)$, $(3,2)$, $(4,5)$, which line minimises the sum of the squared vertical deviations?
( ) $y=\tfrac43x-\tfrac13$, which passes through the first and last points.
(x) $y=1.1x$
( ) $y=x$
( ) $y=2.75$, the mean of the values.
>>> esito
With $q=0$ and $m=1.1$ the deviations are $-0.1$; $0.8$; $-1.3$; $0.6$, and the sum of the squares is $2.7$. The line through the extremes gives about $3.33$, $y=x$ gives $3$, the mean gives $8.75$. The best line misses all four points, as almost always happens, because it satisfies the group.
:::

::: laboratorio minimi
{"punti":[[1,1],[2,3],[3,2],[4,5]],"retta":[2,0]}
---
Adjust intercept and slope to reduce the area of the squares. Keep an eye on the two sums of the deviations, plain and weighted by $x$: they vanish together only for the best line.
:::

Those two zero sums are orthogonality seen in the data. The matrix of the system has columns $(1,1,1,1)$ and $(1,2,3,4)$. Saying that the sum of the deviations is zero means that the vector of the deviations is orthogonal to the first column; saying that the sum weighted by $x$ is zero means that it is orthogonal to the second. Two conditions, two unknowns: a square system, which has a solution.

There is a second way of seeing the same figure. The two unknowns are the controls with which we move on a plane inside $\mathbb{R}^4$, and every line tried in the laboratory is a point of that plane. The total area of the squares is the squared distance between that point and the vector of the data, $(1,3,2,5)$. Looking for the best line and looking for the foot of a perpendicular are the same operation, told once in the plane of the graph and once in the space of the data.

## The formalism {#formalismo}

::: definizione Least squares solution
Let $A$ be an $m\times n$ matrix. A vector $\hat{\vect{x}}$ is a **least squares solution** of $A\vect{x}=\vect{b}$ if it minimises $\lVert\vect{b}-A\vect{x}\rVert$. The vector $\vect{r}=\vect{b}-A\hat{\vect{x}}$ contains the **deviations**, or residuals.
:::

::: legge Normal equations
$\hat{\vect{x}}$ is a least squares solution exactly when $A^{\mathsf T}A\hat{\vect{x}}=A^{\mathsf T}\vect{b}$. If the columns of $A$ are independent, $A^{\mathsf T}A$ is invertible and the solution is unique.
:::

::: lettura The normal equations for a line
{"w":420,"h":250,"items":[{"t":"axes","o":[52,220],"x":[318,"x"],"y":[206,"y"],"sx":66,"sy":36,"xt":[[1,"1"],[2,"2"],[3,"3"],[4,"4"]],"yt":[[1,"1"],[2,"2"],[3,"3"],[5,"5"]]},{"t":"line","p":[52,220,349.0,41.8],"c":"accent","w":2.6,"parte":"m"},{"t":"line","p":[118,184,118,180.4],"c":"force3","w":2.6,"parte":"r"},{"t":"circle","p":[118,184,5.5],"c":"force2","parte":"n"},{"t":"line","p":[184,112,184,140.8],"c":"force3","w":2.6,"parte":"r"},{"t":"circle","p":[184,112,5.5],"c":"force2","parte":"n"},{"t":"line","p":[250,148,250,101.2],"c":"force3","w":2.6,"parte":"r"},{"t":"circle","p":[250,148,5.5],"c":"force2","parte":"n"},{"t":"line","p":[316,40,316,61.6],"c":"force3","w":2.6,"parte":"r"},{"t":"circle","p":[316,40,5.5],"c":"force2","parte":"n"},{"t":"circle","p":[52,220,5],"c":"force","parte":"q"},{"t":"text","p":[32,238],"s":"q","size":18,"i":true,"c":"force","parte":"q"},{"t":"text","p":[272,130.4],"s":"r₃","size":17,"i":true,"c":"force3","parte":"r"},{"t":"text","p":[164,124.8],"s":"r₂","size":17,"i":true,"c":"force3","parte":"r"},{"t":"text","p":[343.0,94.0],"s":"y = q + m x","size":16,"i":true,"c":"accent","a":"middle","parte":"m"}]}
---
$$\begin{pmatrix}\parte{n}{n}&\sum x_i\\\sum x_i&\sum x_i^2\end{pmatrix}\begin{pmatrix}\parte{q}{q}\\\parte{m}{m}\end{pmatrix}=\begin{pmatrix}\sum y_i\\\sum x_iy_i\end{pmatrix}\;\Longleftrightarrow\;\sum\parte{r}{r_i}=0,\;\;\sum x_i\parte{r}{r_i}=0$$

[n] $n$ : the number of points
[q] $q$ : the intercept, unknown
[m] $m$ : the slope, unknown
[r] $r_i=y_i-q-mx_i$ : the vertical deviation of point $i$
:::

**Gram-Schmidt.** Given independent $\vect{a}_1,\dots,\vect{a}_n$, we set $\vect{v}_1=\vect{a}_1$ and, for $k=2,\dots,n$,

$$\vect{v}_k=\vect{a}_k-\sum_{j<k}\frac{\vect{v}_j\cdot\vect{a}_k}{\vect{v}_j\cdot\vect{v}_j}\,\vect{v}_j,\qquad \vect{q}_k=\frac{\vect{v}_k}{\lVert\vect{v}_k\rVert}.$$

The vectors $\vect{q}_1,\dots,\vect{q}_n$ are orthonormal, and for every $k$ the first $k$ generate the same space as the first $k$ starting vectors.

Reading the procedure backwards, every $\vect{a}_k$ is a combination of $\vect{q}_1,\dots,\vect{q}_k$. In matrix form this is the **QR factorisation**: $A=QR$, with $Q$ having orthonormal columns and $R$ upper triangular, $r_{jk}=\vect{q}_j\cdot\vect{a}_k$.

| Road | What we solve | When it is best |
|---|---|---|
| normal equations | $A^{\mathsf T}A\hat{\vect{x}}=A^{\mathsf T}\vect{b}$ | hand calculation, few unknowns, well separated columns |
| QR | $R\hat{\vect{x}}=Q^{\mathsf T}\vect{b}$, from the bottom up | numerical calculation, almost dependent columns |

The model may contain any known function, provided the unknowns appear in it linearly. $y=a+bx+cx^2$ and $y=a+b\cos t+c\sin t$ are treated in the same way as the line: every function becomes a column of $A$.

::: approfondimento Why programs prefer QR
Forming $A^{\mathsf T}A$ seems harmless and costs precision. If two columns are almost equal, for example $(1,1)$ and $(1,\,1+\varepsilon)$ with $\varepsilon=10^{-9}$, in the matrix $A^{\mathsf T}A$ the difference appears as $\varepsilon^2=10^{-18}$, smaller than what an ordinary computer number can record next to $2$. The matrix becomes singular for the program, although the columns are independent. The QR factorisation works directly on $A$, where the difference is still $10^{-9}$ and can be seen clearly.
:::

## The proofs {#dimostrazione}

**The normal equations.** The vectors $A\vect{x}$ form the column space of $A$. The nearest to $\vect{b}$ is the one whose error is orthogonal to the whole column space, that is to every column. The rows of $A^{\mathsf T}$ are the columns of $A$, so the condition is written $A^{\mathsf T}(\vect{b}-A\hat{\vect{x}})=\vect{0}$, which is the announced equation. $\square$

**Uniqueness.** If $A^{\mathsf T}A\vect{x}=\vect{0}$, multiplying on the left by $\vect{x}^{\mathsf T}$ we get $\vect{x}^{\mathsf T}A^{\mathsf T}A\vect{x}=\lVert A\vect{x}\rVert^2=0$, so $A\vect{x}=\vect{0}$. With independent columns $\vect{x}=\vect{0}$ follows: the square matrix $A^{\mathsf T}A$ has zero null space, and is therefore invertible. $\square$

**With QR.** Substituting $A=QR$ in the normal equations and using $Q^{\mathsf T}Q=I$: $R^{\mathsf T}R\hat{\vect{x}}=R^{\mathsf T}Q^{\mathsf T}\vect{b}$. $R$ is invertible, because its diagonal contains the lengths $\lVert\vect{v}_k\rVert\neq 0$, and cancelling $R^{\mathsf T}$ leaves $R\hat{\vect{x}}=Q^{\mathsf T}\vect{b}$. $\square$

## Worked examples {#esempi}

::: esempio The line of the four points
Find $q$ and $m$ for the points of the problem.

**The sums.** $n=4$, $\sum x=10$, $\sum x^2=30$, $\sum y=11$, $\sum xy=1+6+6+20=33$.

**The system.** $4q+10m=11$ and $10q+30m=33$. Multiplying the first by $3$ and subtracting: $2q=0$.

**The result.** $q=0$, $m=1.1$. The deviations $-0.1$; $0.8$; $-1.3$; $0.6$ add up to $0$, and weighted by $x$ they give $-0.1+1.6-3.9+2.4=0$.
:::

::: esempio Straightening three vectors
Apply Gram-Schmidt to $(1,1,0)$, $(1,0,1)$, $(0,1,1)$.

**The first.** $\vect{v}_1=(1,1,0)$, with $\vect{v}_1\cdot\vect{v}_1=2$.

**The second.** $\vect{v}_2=(1,0,1)-\tfrac12(1,1,0)=\left(\tfrac12,-\tfrac12,1\right)$, with square $\tfrac32$. It is best replaced with $(1,-1,2)$, which has the same direction and square $6$.

**The third.** $(0,1,1)-\tfrac12(1,1,0)-\tfrac16(1,-1,2)=\left(-\tfrac23,\tfrac23,\tfrac23\right)$, parallel to $(-1,1,1)$.

**The lengths at the end.** $\tfrac1{\sqrt2}(1,1,0)$, $\tfrac1{\sqrt6}(1,-1,2)$, $\tfrac1{\sqrt3}(-1,1,1)$. Postponing the roots to the last step avoids most of the errors.
:::

::: esempio A parabola among five points
Find the best $y=a+cx^2$ for $x=-2,-1,0,1,2$ and $y=9,3,1,2,10$.

**The columns.** $(1,1,1,1,1)$ and $(4,1,0,1,4)$.

**The normal equations.** $5a+10c=25$ and $10a+34c=36+3+0+2+40=81$.

**The solution.** Subtracting twice the first: $14c=31$, $c\approx 2.21$ and $a=5-2c\approx 0.57$. The deviations, about $-0.43$; $0.21$; $0.43$; $-0.79$; $0.57$, have mixed signs: the chosen form is suitable.
:::

::: esempio A tide with only two extra unknowns
The water level in a harbour is read every three hours: $2.0$; $3.4$; $4.0$; $2.6$ metres. The cycle lasts twelve hours. Find the best $y=a+b\cos\omega t+c\sin\omega t$, with $\omega t=0°,90°,180°,270°$.

**The columns.** $(1,1,1,1)$, $(1,0,-1,0)$, $(0,1,0,-1)$. They are pairwise orthogonal, so every unknown is found on its own, with a projection.

**The projections.** $a=\tfrac{12}{4}=3$; $b=\tfrac{2.0-4.0}{2}=-1$; $c=\tfrac{3.4-2.6}{2}=0.4$.

**The deviations.** The values of the model are $2$; $3.4$; $4$; $2.6$: they coincide with the readings. Three unknowns for four data leave a single possibility of disagreement, which here is zero. With readings taken for many days the deviations would tell what the model neglects, such as the wind and the cycle of the Moon.

**The choice of the instants.** The columns turned out orthogonal because the readings were evenly spread over the cycle. A well designed experiment simplifies the algebra that will come later.
:::

```python Least squares in two ways
from fractions import Fraction as F
from math import sqrt

def dot(u, v):
    return sum(a * b for a, b in zip(u, v))

def gram_schmidt(columns):
    Q, R = [], []
    for a in columns:
        v, r = list(a), []
        for q in Q:
            r.append(dot(q, v))
            v = [x - r[-1] * y for x, y in zip(v, q)]
        r.append(sqrt(dot(v, v)))
        Q.append([x / r[-1] for x in v])
        R.append(r)
    return Q, R

xs, ys = [1, 2, 3, 4], [1, 3, 2, 5]
A = [[1] * 4, xs]

n, sx, sxx, sy, sxy = 4, sum(xs), dot(xs, xs), sum(ys), dot(xs, ys)
d = n * sxx - sx * sx
print("normal:", F(sy * sxx - sx * sxy, d), F(n * sxy - sx * sy, d))

Q, R = gram_schmidt(A)
c = [dot(q, ys) for q in Q]
m = c[1] / R[1][1]                       # solve from the bottom
q = (c[0] - R[1][0] * m) / R[0][0]
print("QR:", round(q, 10) + 0.0, round(m, 10))
>>> uscita
normal: 0 11/10
QR: 0.0 1.1
```

## Common mistakes {#errori}

::: errore Multiplying by the inverse of a rectangular matrix
$A$ has more rows than columns, so it has no inverse, and writing $\hat{\vect{x}}=A^{-1}\vect{b}$ is meaningless. The invertible object is $A^{\mathsf T}A$.
:::

::: errore Removing the projections onto the wrong vectors
In Gram-Schmidt we subtract the projections onto the already straightened $\vect{v}_j$. Using the original $\vect{a}_j$, still slanted, the result is not orthogonal.
:::

::: errore Making a model linear without thinking
For $y=ae^{kx}$ one often moves to logarithms, $\ln y=\ln a+kx$. The calculation becomes linear, and the deviations being minimised are those of the logarithms: the small values of $y$ acquire great weight.
:::

## Exercises {#esercizi}

::: esercizio A line for three points [base]
Find the least squares line for $(0,1)$, $(1,2)$, $(2,6)$.
>>> soluzione
**The sums.** $n=3$, $\sum x=3$, $\sum x^2=5$, $\sum y=9$, $\sum xy=14$.
---
**The system.** $3q+3m=9$ and $3q+5m=14$: $2m=5$.
---
**The line.** $m=2.5$, $q=0.5$. Deviations: $0.5$; $-1$; $0.5$.
:::

::: esercizio Straightening two vectors [base]
Apply Gram-Schmidt to $(3,4)$ and $(5,10)$.
>>> soluzione
**The first.** $\vect{v}_1=(3,4)$, square $25$, $\vect{q}_1=\left(\tfrac35,\tfrac45\right)$.
---
**The second.** Coefficient $\tfrac{15+40}{25}=\tfrac{11}5$; $\vect{v}_2=(5,10)-\left(\tfrac{33}5,\tfrac{44}5\right)=\left(-\tfrac85,\tfrac65\right)$, of length $2$.
---
**The result.** $\vect{q}_2=\left(-\tfrac45,\tfrac35\right)$.
:::

::: esercizio An impossible system [medio]
Find the least squares solution of $x=1$, $y=2$, $x+y=6$.
>>> soluzione
**The matrix.** $A=\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}$, $A^{\mathsf T}A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, $A^{\mathsf T}\vect{b}=(7,8)$.
---
**The solution.** $2x+y=7$, $x+2y=8$: $x=2$, $y=3$.
---
**The deviations.** $(-1,-1,1)$. The three equations share the disagreement in equal parts: the expected sum was $3$, the measured one $6$.
:::

::: esercizio The line passes through the centroid [medio]
Show that the least squares line always passes through the point $(\bar x,\bar y)$ of the means.
>>> soluzione
**The first equation.** $nq+m\sum x_i=\sum y_i$.
---
**Dividing by $n$.** $q+m\bar x=\bar y$, that is the point of the means satisfies the equation of the line.
---
**A use.** Measuring the $x$ values from their mean, $\sum x_i=0$ and the system separates: $q=\bar y$ and $m=\tfrac{\sum x_iy_i}{\sum x_i^2}$. The two columns have become orthogonal.
:::

::: esercizio The matrix that projects [avanzato]
Let $A$ have independent columns. Write the matrix $\Pi$ that takes $\vect{b}$ to its projection onto the column space, and show that $\Pi^2=\Pi$ and $\Pi^{\mathsf T}=\Pi$.
>>> soluzione
**The formula.** $\hat{\vect{b}}=A\hat{\vect{x}}=A(A^{\mathsf T}A)^{-1}A^{\mathsf T}\vect{b}$, so $\Pi=A(A^{\mathsf T}A)^{-1}A^{\mathsf T}$.
---
**The square.** In the product $\Pi\Pi$ the matrix $A^{\mathsf T}A$ appears next to its inverse, and $\Pi$ remains. Projecting what is already projected leaves it still.
---
**The transpose.** $(XYZ)^{\mathsf T}=Z^{\mathsf T}Y^{\mathsf T}X^{\mathsf T}$, and $A^{\mathsf T}A$ is symmetric like its inverse: $\Pi^{\mathsf T}=\Pi$.
---
**The case of one column.** $\Pi=\tfrac{\vect{a}\vect{a}^{\mathsf T}}{\vect{a}^{\mathsf T}\vect{a}}$, the projection onto a line.
:::

## Did you get it? {#domande}

::: domanda What the deviations say
The vector of the deviations of a least squares solution is always:
( ) Zero. | It is so only when the system has an exact solution.
(x) Orthogonal to every column of $A$. | It is the content of the normal equations, $A^{\mathsf T}\vect{r}=\vect{0}$.
( ) Orthogonal to $\vect{b}$. | $\vect{r}\cdot\vect{b}=\lVert\vect{r}\rVert^2$, zero only if $\vect{r}=\vect{0}$.
:::

::: domanda Two equal columns
In a model two columns of $A$ coincide. What happens to the least squares solution?
( ) It does not exist. | The nearest point always exists; what is missing is the uniqueness of the unknowns that produce it.
( ) It is unique as always. | $A^{\mathsf T}A$ has two equal rows and zero determinant.
(x) There are infinitely many. | Weight can be moved from one column to the other without changing $A\vect{x}$.
:::

::: domanda Which model is linear
For which model can the normal equations in the unknowns $a$ and $b$ be written directly?
(x) $y=a\sin x+b\ln x$ | The unknowns multiply known functions: the columns are $\sin x_i$ and $\ln x_i$.
( ) $y=a\sin(bx)$ | $b$ is inside the sine, and doubling it does not double anything.
( ) $y=\dfrac{a}{x+b}$ | $b$ is in the denominator. We can rewrite $xy=a-by$, which however minimises other deviations.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A system with too many equations is solved by projecting $\vect{b}$ onto the column space.
- Normal equations: $A^{\mathsf T}A\hat{\vect{x}}=A^{\mathsf T}\vect{b}$.
- Gram-Schmidt removes from each vector the projections onto the previous, already straightened ones.
- $A=QR$ leads to a triangular system, safer in calculations.
- The model can contain curves of every kind, as long as it is linear in the unknowns.
:::

**Before this lesson**: [Dot product, orthonormal bases, projections](unit:ortogonalita-e-minimi-quadrati-2) and [Elimination, one move at a time](unit:sistemi-lineari-3).

**After this lesson**: [Predicting, calibrating, doubting](unit:ortogonalita-e-minimi-quadrati-4).

**Further reading**: L. N. Trefethen and D. Bau, *Numerical Linear Algebra*, the lectures on QR and least squares; Å. Björck, *Numerical Methods for Least Squares Problems*.
