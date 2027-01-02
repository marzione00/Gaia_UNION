---
unit: decomposizione-ai-valori-singolari-3
titolo: Computation of the decomposition and pseudoinverse
sottotitolo: The procedure by hand, the pseudoinverse, the shortest solution
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Underdetermined and inconsistent systems
Three engines push a platform. Two requests are known: the total thrust and the difference between the first and the third. There are three unknowns, two equations, and infinitely many solutions. Which should we choose? In another laboratory there are a hundred measurements for three unknowns, and no exact solution. Is there a single rule that gives the most sensible answer in both cases?
:::

In the first case the shortest solution is best, which for engines means less energy. In the second we take the one with the smallest residuals. The singular value decomposition produces a matrix, the pseudoinverse, that does both things and that coincides with the inverse when the inverse exists. To use it we must be able to build it, and the procedure is a short sequence of known steps.

## The idea in words {#idea}

::: idea Undo only what can be undone
A matrix turns, stretches by $\sigma_i$ along each axis, turns again. To go back we turn the other way, divide by $\sigma_i$, turn the other way. Where $\sigma_i=0$ the division is impossible: that direction has been erased. The pseudoinverse leaves a zero there, that is it declines to invent information that is missing, and undoes everything else.
:::

A restorer behaves this way in front of a fresco: cleans the dirty parts, and where the plaster has fallen leaves a neutral area, without painting an imaginary face.

The analogy has two limits.

- The neutral area of the fresco is an aesthetic choice. The zero of the pseudoinverse has a precise justification: it is the value that makes the solution shortest.
- The restorer sees where the plaster is missing. With measured data a tiny $\sigma_i$ may be a zero spoiled by errors, and it is up to whoever calculates to decide below which threshold to treat it as such.

## The guided experiment {#esperimento}

::: previsione Choice among infinitely many solutions
The system $x+2y=5$, $2x+4y=10$ has infinitely many solutions: $(5,0)$, $(3,1)$, $(1,2)$, $(-1,3)$, and all the points of a line. Which is nearest to the origin?
( ) $(5,0)$, because it has a zero.
(x) $(1,2)$
( ) $(3,1)$, which lies in the middle.
( ) $(2.5;\;1.25)$, the point with $x=2y$.
>>> esito
$(1,2)$ has length $\sqrt5\approx 2.24$, the others more: $5$, $\sqrt{10}$, and about $2.8$ for the last. The shortest is the one perpendicular to the line of solutions, and has the same direction as the row $(1,2)$ of the matrix: anything lying in the null space would lengthen the vector without changing the result.
:::

::: laboratorio minimi
{"vista":"proiezione","a":[1,2],"b":[5,0],"t":0.3}
---
$\vect{b}=(5,0)$ is an arbitrary solution, $\vect{a}=(1,2)$ the direction of the rows. Find the projection: it is the shortest solution. Then move $\vect{b}$ to another solution, for example $(3,1)$, and observe that the projection is the same.
:::

Every solution splits into two parts: one in the row space, the same for all, and one in the null space, different from case to case. The projection keeps the first and removes the second. It is the same mechanism as least squares, applied to the unknowns instead of the data. The pseudoinverse carries out the two projections together: on the data, to make the problem solvable, and on the unknowns, to choose among the solutions.

## The formalism {#formalismo}

**The procedure by hand.** For $A$ of size $m\times n$ we follow five steps.

1. Calculate the smaller of $A^{\mathsf T}A$ and $AA^{\mathsf T}$. Here we suppose $A^{\mathsf T}A$.
2. Find eigenvalues $\lambda_1\ge\lambda_2\ge\dots$ and orthonormal eigenvectors $\vect{v}_i$; $\sigma_i=\sqrt{\lambda_i}$.
3. For each $\sigma_i>0$ set $\vect{u}_i=\tfrac1{\sigma_i}A\vect{v}_i$.
4. If more $\vect{u}$ are needed, complete the basis with vectors orthogonal to the previous ones.
5. Check that $\sum\sigma_i\vect{u}_i\vect{v}_i^{\mathsf T}=A$.

::: definizione Pseudoinverse
Let $A=\sum_{i=1}^{r}\sigma_i\vect{u}_i\vect{v}_i^{\mathsf T}$ with $\sigma_i>0$. The Moore-Penrose **pseudoinverse** is $A^+=\sum_{i=1}^{r}\dfrac{1}{\sigma_i}\vect{v}_i\vect{u}_i^{\mathsf T}$, of size $n\times m$.
:::

::: lettura The way back
{"w":430,"h":206,"items":[{"t":"rect","vuoto":true,"p":[24,44,64,36],"c":"force","r":8,"parte":"v"},{"t":"text","p":[56,68],"s":"v₁","size":18,"i":true,"c":"force","parte":"v"},{"t":"rect","vuoto":true,"p":[342,44,64,36],"c":"force","r":8,"parte":"p"},{"t":"text","p":[374,68],"s":"u₁","size":18,"i":true,"c":"force","parte":"p"},{"t":"arrow","p":[96,54,334,54],"c":"muted","w":1.8},{"t":"arrow","p":[334,72,96,72],"c":"force","w":3,"parte":"s"},{"t":"text","p":[170,48],"s":"× σ₁","size":14,"c":"muted"},{"t":"text","p":[262,90],"s":"÷ σ₁","size":16,"c":"force","parte":"s"},{"t":"rect","vuoto":true,"p":[24,98,64,36],"c":"force2","r":8,"parte":"v"},{"t":"text","p":[56,122],"s":"v₂","size":18,"i":true,"c":"force2","parte":"v"},{"t":"rect","vuoto":true,"p":[342,98,64,36],"c":"force2","r":8,"parte":"p"},{"t":"text","p":[374,122],"s":"u₂","size":18,"i":true,"c":"force2","parte":"p"},{"t":"arrow","p":[96,108,334,108],"c":"muted","w":1.8},{"t":"arrow","p":[334,126,96,126],"c":"force2","w":3,"parte":"s"},{"t":"text","p":[170,102],"s":"× σ₂","size":14,"c":"muted"},{"t":"text","p":[262,144],"s":"÷ σ₂","size":16,"c":"force2","parte":"s"},{"t":"rect","vuoto":true,"p":[24,152,64,36],"c":"muted","r":8},{"t":"text","p":[56,176],"s":"v₃","size":18,"i":true,"c":"muted"},{"t":"rect","vuoto":true,"p":[342,152,64,36],"c":"muted","r":8},{"t":"text","p":[374,176],"s":"u₃","size":18,"i":true,"c":"muted"},{"t":"line","p":[96,170,200,170],"c":"muted","w":1.8,"dash":true},{"t":"text","p":[215,176],"s":"0","size":18,"c":"muted"},{"t":"line","p":[230,170,334,170],"c":"muted","w":1.8,"dash":true},{"t":"text","p":[170,24],"s":"there, A","size":14,"c":"muted"},{"t":"text","p":[300,24],"s":"back, A⁺","size":14,"c":"accent"}]}
---
$$A^+\parte{b}{\vect{b}}=\sum_{i=1}^{r}\frac{\parte{p}{\vect{u}_i\cdot\vect{b}}}{\parte{s}{\sigma_i}}\,\parte{v}{\vect{v}_i}$$

[b] $\vect{b}$ : the result from which we want to trace back
[p] $\vect{u}_i\cdot\vect{b}$ : how much of $\vect{b}$ lies along axis $i$; what is off the axes is lost
[s] $\sigma_i$ : we divide by the stretch, only where it is not zero
[v] $\vect{v}_i$ : the starting arrow that produced that axis
:::

::: legge Minimum-norm solution
Among all the vectors that minimise $\lVert A\vect{x}-\vect{b}\rVert$, $\vect{x}^+=A^+\vect{b}$ is the one of minimum length, and it is unique.
:::

| Situation | $A^+$ | What $A^+\vect{b}$ gives |
|---|---|---|
| $A$ invertible | $A^{-1}$ | the solution |
| independent columns | $(A^{\mathsf T}A)^{-1}A^{\mathsf T}$ | the least squares solution |
| independent rows | $A^{\mathsf T}(AA^{\mathsf T})^{-1}$ | the shortest of the exact solutions |
| neither | the decomposition is needed | the shortest among those with least residual |

The four rows are a single formula, seen in different circumstances. In numerical programs it is a ready-made function, and accepts a threshold below which the singular values are considered zero.

::: approfondimento Power method
We start from any arrow and apply $A$, then $A^{\mathsf T}$, then bring the length back to one. Repeating, the component along $\vect{v}_1$ grows at each round by a factor $\sigma_1^2$, more than all the others, and after a few dozen rounds the arrow coincides with $\vect{v}_1$. Then $\sigma_1=\lVert A\vect{v}_1\rVert$, we obtain $\vect{u}_1$, remove the layer from $A$ and start again with the second. The method is slow when two singular values are close, and has a remarkable merit: it only asks us to multiply $A$ by a vector. It therefore works even for matrices with billions of rows, almost all empty, that no memory could transform.
:::

## The proofs {#dimostrazione}

**The pseudoinverse gives the shortest least squares solution.** We complete $\vect{u}_1,\dots,\vect{u}_r$ and $\vect{v}_1,\dots,\vect{v}_r$ to orthonormal bases of $\mathbb{R}^m$ and $\mathbb{R}^n$. We write $\vect{x}=\sum_{i=1}^{n}y_i\vect{v}_i$ and $\vect{b}=\sum_{i=1}^{m}\beta_i\vect{u}_i$, with $\beta_i=\vect{u}_i\cdot\vect{b}$. Since $A\vect{x}=\sum_{i=1}^{r}\sigma_iy_i\vect{u}_i$,

$$\lVert A\vect{x}-\vect{b}\rVert^2=\sum_{i=1}^{r}(\sigma_iy_i-\beta_i)^2+\sum_{i=r+1}^{m}\beta_i^2.$$

The second sum is out of our control: it is the unavoidable residual. The first vanishes by choosing $y_i=\tfrac{\beta_i}{\sigma_i}$ for $i\le r$, and in no other way. The coordinates $y_{r+1},\dots,y_n$ remain free, and have no influence on the residual. The length is $\lVert\vect{x}\rVert^2=\sum y_i^2$, least when the free coordinates are zero. We obtain $\vect{x}=\sum_{i\le r}\tfrac{\beta_i}{\sigma_i}\vect{v}_i=A^+\vect{b}$. $\square$

**The special cases.** If the columns are independent, $A^{\mathsf T}A=\sum\sigma_i^2\vect{v}_i\vect{v}_i^{\mathsf T}$ is invertible, with inverse $\sum\sigma_i^{-2}\vect{v}_i\vect{v}_i^{\mathsf T}$. Multiplying by $A^{\mathsf T}=\sum\sigma_i\vect{v}_i\vect{u}_i^{\mathsf T}$ we find $\sum\sigma_i^{-1}\vect{v}_i\vect{u}_i^{\mathsf T}=A^+$. For independent rows the calculation is the same, from the other side. $\square$

## Worked examples {#esempi}

::: esempio Decomposition of a three-by-two matrix
Decompose $A=\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}$.

**Eigenvalues.** $A^{\mathsf T}A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$: $3$ with $\tfrac1{\sqrt2}(1,1)$ and $1$ with $\tfrac1{\sqrt2}(1,-1)$. Hence $\sigma_1=\sqrt3$, $\sigma_2=1$.

**On the left.** $\vect{u}_1=\tfrac1{\sqrt6}(1,1,2)$ and $\vect{u}_2=\tfrac1{\sqrt2}(1,-1,0)$. The third, orthogonal to both, is $\vect{u}_3=\tfrac1{\sqrt3}(1,1,-1)$.

**The check.** $\tfrac12\begin{pmatrix}1&1\\1&1\\2&2\end{pmatrix}+\tfrac12\begin{pmatrix}1&-1\\-1&1\\0&0\end{pmatrix}=A$.
:::

::: esempio Pseudoinverse of a singular matrix
Find $A^+$ for $A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ and use it with $\vect{b}=(5,10)$ and with $\vect{b}=(5,0)$.

**The decomposition.** $A=(1,2)^{\mathsf T}(1,2)$: a single layer, with $\sigma_1=5$ and $\vect{u}_1=\vect{v}_1=\tfrac1{\sqrt5}(1,2)$.

**The pseudoinverse.** $A^+=\tfrac15\cdot\tfrac15\begin{pmatrix}1&2\\2&4\end{pmatrix}=\tfrac1{25}\begin{pmatrix}1&2\\2&4\end{pmatrix}$.

**First case.** $A^+(5,10)=\tfrac1{25}(25,50)=(1,2)$: the shortest exact solution.

**Second case.** $A^+(5,0)=\left(\tfrac15,\tfrac25\right)$. The system is impossible; $A\vect{x}=(1,2)$ is the projection of $(5,0)$, and the residual $(4,-2)$ is perpendicular to $(1,2)$.
:::

::: esempio Allocation of thrust among three motors
We want $x_1+x_2+x_3=6$ and $x_1-x_3=2$ with the least sum of the squared thrusts.

**The rows.** $(1,1,1)$ and $(1,0,-1)$ are orthogonal, with squares $3$ and $2$. The shortest solution is a combination of them.

**The solution.** $\tfrac63(1,1,1)+\tfrac22(1,0,-1)=(3,2,1)$. Sum $6$, difference $2$, sum of squares $14$.

**An alternative.** $(4,0,2)$ satisfies the same requests and costs $20$. The difference, $(1,-2,1)$, lies in the null space: engines working against each other, consumption without effect.
:::

::: esempio Threshold for uncertain singular values
A matrix of measurements has singular values $8,\,3,\,0.002$, and the data $\vect{b}$ are known with an error of about $0.01$. The coordinates of $\vect{b}$ along the axes are $16,\,6,\,0.009$. Should all three layers be used?

**With all of them.** The coordinates of the solution are $\tfrac{16}8=2$, $\tfrac63=2$ and $\tfrac{0.009}{0.002}=4.5$. The third dominates, and comes from a value smaller than its own error.

**With two.** Treating $0.002$ as zero, the solution has coordinates $2,\,2,\,0$. The residual increases by $0.009$, less than the uncertainty of the measurements, so the two solutions explain the data equally well.

**The choice.** We keep the second. The third layer was asking the data for more than they could tell, and another series of measurements would have given $-4.5$ just as easily.
:::

```python Layers and pseudoinverse, one at a time
from math import sqrt

def times(A, x):
    return [sum(a * b for a, b in zip(r, x)) for r in A]

def transpose(A):
    return [list(c) for c in zip(*A)]

def length(x):
    return sqrt(sum(v * v for v in x))

def layers(A, threshold=1e-9):
    A = [list(map(float, r)) for r in A]
    found = []
    for _ in range(min(len(A), len(A[0]))):
        v = [1.0 / (j + 1) for j in range(len(A[0]))]
        for _ in range(300):                                 # A, then the transpose: the most stretched direction wins
            w = times(transpose(A), times(A, v))
            if length(w) < threshold:
                return found
            v = [x / length(w) for x in w]
        s = length(times(A, v))
        u = [x / s for x in times(A, v)]
        found.append((s, u, v))
        A = [[a - s * p * q for a, q in zip(r, v)] for r, p in zip(A, u)]
    return found

def pseudo(A, b):
    x = [0.0] * len(A[0])
    for s, u, v in layers(A):
        c = sum(p * q for p, q in zip(u, b)) / s
        x = [a + c * q for a, q in zip(x, v)]
    return [round(t, 6) + 0.0 for t in x]

for A, b in (([[1, 0], [0, 1], [1, 1]], [1, 2, 6]),          # too many equations
             ([[1, 1, 1], [1, 0, -1]], [6, 2]),              # too many unknowns
             ([[1, 2], [2, 4]], [5, 0])):                    # no inverse
    print([round(s, 4) for s, _, _ in layers(A)], pseudo(A, b))
>>> uscita
[1.7321, 1.0] [2.0, 3.0]
[1.7321, 1.4142] [3.0, 2.0, 1.0]
[5.0] [0.2, 0.4]
```

## Common mistakes {#errori}

::: errore Inversion of the zero values
In $\Sigma^+$ the zero values stay zero. A program that calculates $\tfrac1{\sigma_i}$ with $\sigma_i=10^{-17}$, a zero soiled by rounding, produces enormous and meaningless numbers.
:::

::: errore Pseudoinverse treated as an inverse
$A^+A$ is the projection onto the row space, $AA^+$ the one onto the column space. They are the identity only when those spaces fill everything.
:::

::: errore Product rule for the pseudoinverse
In general $(AB)^+\neq B^+A^+$. With $A=\begin{pmatrix}1&0\end{pmatrix}$ and $B=\begin{pmatrix}1\\1\end{pmatrix}$ we have $AB=1$, while $B^+A^+=\tfrac12$.
:::

## Exercises {#esercizi}

::: esercizio Elementary pseudoinverses [base]
Find the pseudoinverse of $\begin{pmatrix}2&0\\0&0\end{pmatrix}$ and that of the column $\begin{pmatrix}3\\4\end{pmatrix}$.
>>> soluzione
**The diagonal one.** We invert what is different from zero: $\begin{pmatrix}\tfrac12&0\\0&0\end{pmatrix}$.
---
**The column.** $\tfrac{\vect{a}^{\mathsf T}}{\vect{a}\cdot\vect{a}}=\tfrac1{25}\begin{pmatrix}3&4\end{pmatrix}$. Applied to $\vect{b}$ it gives $\tfrac{\vect{a}\cdot\vect{b}}{\vect{a}\cdot\vect{a}}$, the coefficient of the projection.
:::

::: esercizio Point of a plane nearest to the origin [base]
Find the solution of minimum length of $x+2y+2z=18$.
>>> soluzione
**The direction.** The row $(1,2,2)$, with square $9$.
---
**The solution.** $\tfrac{18}9(1,2,2)=(2,4,4)$, of length $6$. It is the point of the plane nearest to the origin.
:::

::: esercizio Complete decomposition and pseudoinverse [medio]
Decompose $A=\begin{pmatrix}1&0&1\\0&1&1\end{pmatrix}$ and write $A^+$.
>>> soluzione
**On the left.** $AA^{\mathsf T}=\begin{pmatrix}2&1\\1&2\end{pmatrix}$: $\sigma_1=\sqrt3$ with $\tfrac1{\sqrt2}(1,1)$, $\sigma_2=1$ with $\tfrac1{\sqrt2}(1,-1)$.
---
**On the right.** $\vect{v}_i=\tfrac1{\sigma_i}A^{\mathsf T}\vect{u}_i$: $\tfrac1{\sqrt6}(1,1,2)$ and $\tfrac1{\sqrt2}(1,-1,0)$.
---
**The pseudoinverse.** $A^{\mathsf T}(AA^{\mathsf T})^{-1}=\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}\tfrac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}=\tfrac13\begin{pmatrix}2&-1\\-1&2\\1&1\end{pmatrix}$.
---
**The check.** $AA^+=\tfrac13\begin{pmatrix}3&0\\0&3\end{pmatrix}=I$.
:::

::: esercizio Inconsistent and underdetermined system [medio]
Find $A^+\vect{b}$ for the system $x+y=1$, $x+y=5$.
>>> soluzione
**The layer.** $A=(1,1)^{\mathsf T}(1,1)$, $\sigma_1=2$, $\vect{u}_1=\vect{v}_1=\tfrac1{\sqrt2}(1,1)$, so $A^+=\tfrac14\begin{pmatrix}1&1\\1&1\end{pmatrix}$.
---
**The result.** $\tfrac14(6,6)=(1.5;\;1.5)$.
---
**The reading.** The reconstructed sum is $3$, the mean of $1$ and $5$: here is the least residual. And among all the pairs with sum $3$, the one with equal numbers is the shortest.
:::

::: esercizio Moore-Penrose identities [avanzato]
Prove that $AA^+A=A$ and $A^+AA^+=A^+$, using the layers.
>>> soluzione
**The first product.** $A^+A=\sum_{i,j}\tfrac{\sigma_j}{\sigma_i}\vect{v}_i(\vect{u}_i^{\mathsf T}\vect{u}_j)\vect{v}_j^{\mathsf T}=\sum_i\vect{v}_i\vect{v}_i^{\mathsf T}$, because $\vect{u}_i^{\mathsf T}\vect{u}_j=0$ for $i\neq j$.
---
**The second.** $A(A^+A)=\sum_{j,i}\sigma_j\vect{u}_j(\vect{v}_j^{\mathsf T}\vect{v}_i)\vect{v}_i^{\mathsf T}=\sum_i\sigma_i\vect{u}_i\vect{v}_i^{\mathsf T}=A$.
---
**The other equality.** The same calculation with the roles swapped, because $(A^+)^+=A$: inverting the singular values twice brings back the original ones.
---
**The meaning.** After the return only what was already invisible on the way there is lost.
:::

## Did you get it? {#domande}

::: domanda Singular values of the pseudoinverse
$A$ has singular values $4,\,2,\,0$. What are those of $A^+$?
( ) $\tfrac14,\,\tfrac12$ and infinity | Dividing by zero is forbidden, and the definition avoids it.
(x) $\tfrac12,\,\tfrac14,\,0$ | The positive ones are inverted, the zero stays zero.
( ) $4,\,2,\,0$ | Those would be the ones of $A^{\mathsf T}$.
:::

::: domanda Comparison of norms of optimal solutions
$\vect{x}^+=A^+\vect{b}$ and $\vect{z}$ are both exact solutions of $A\vect{x}=\vect{b}$. What is the angle between $\vect{x}^+$ and $\vect{z}-\vect{x}^+$?
( ) It depends on $\vect{z}$. | The difference always lies in the null space, $\vect{x}^+$ always in the row space.
(x) A right angle, if $\vect{z}\neq\vect{x}^+$. | Null space and row space are orthogonal, and by Pythagoras $\vect{z}$ is longer.
( ) Zero: they are parallel. | Moving in that direction would change $A\vect{x}$.
:::

::: domanda Choice between $A^{\mathsf T}A$ and $AA^{\mathsf T}$
$A$ is $2\times 100$. Which is best to diagonalise?
( ) $A^{\mathsf T}A$, always. | It is $100\times 100$, with $98$ zero eigenvalues.
(x) $AA^{\mathsf T}$ | It is $2\times 2$, and has the same non-zero eigenvalues.
( ) Neither: a square matrix is needed. | Both products are square and symmetric, whatever the shape of $A$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- To decompose: eigenvalues of the smaller of $A^{\mathsf T}A$ and $AA^{\mathsf T}$, then $\vect{u}_i=\tfrac1{\sigma_i}A\vect{v}_i$.
- The pseudoinverse inverts the positive singular values and leaves the zeros alone.
- $A^+\vect{b}$ is the shortest solution among those with least residual.
- $A^+A$ and $AA^+$ are projections.
- With real data a threshold is needed to decide which values are zero.
:::

**Before this lesson**: [Factorisation and low-rank approximation](unit:decomposizione-ai-valori-singolari-2) and [The Gram-Schmidt process and least squares](unit:ortogonalita-e-minimi-quadrati-3).

**After this lesson**: [Compression, recommendation, conditioning](unit:decomposizione-ai-valori-singolari-4).

**Further reading**: R. Penrose, “A Generalized Inverse for Matrices”, *Mathematical Proceedings of the Cambridge Philosophical Society*, 1955; G. Golub and C. Van Loan, *Matrix Computations*.
