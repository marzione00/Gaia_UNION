---
unit: teorema-spettrale-e-forme-quadratiche-3
titolo: Principal axes, inertia, Sylvester's criterion
sottotitolo: Orthogonal diagonalisation and classification of conics
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Recognition of a conic
The equation $5x^2-4xy+8y^2=36$ describes a curve. Without the term $-4xy$ we would recognise at once an ellipse with its axes along $x$ and $y$. With that term the curve is turned. By how much? How long are its axes? And how do we ask the same question about a surface in ten dimensions, where nobody can draw it?
:::

The spectral theorem assures us that the axes exist. This lesson lines up the steps for finding them and two shortcuts. The first says what type the form is without calculating the eigenvalues, by counting the signs of the pivots. The second, for three or more variables, uses a chain of larger and larger determinants.

## The idea in words {#idea}

::: idea Choosing between the true axes and a quick description
There are two ways of reducing a form to a sum of squares. The eigenvectors give the true, perpendicular axes, with the right lengths: they cost the solution of an equation of degree $n$. Completing the squares, which is Gaussian elimination under another name, gives slanted axes in a few multiplications. The coefficients are different, the signs are the same. To know whether we are in a valley the signs are enough.
:::

To describe a piece of furniture to someone who must build it we need measurements taken at right angles. To know whether it goes through the door a rough estimate is enough.

The analogy has two limits.

- A rough estimate can be wrong. Counting the signs is exact, and it is guaranteed by a theorem.
- The measurements of a piece of furniture do not depend on who takes them. The coefficients of the completed squares change with the order of the variables, and only how many are positive and how many negative stays the same.

## The guided experiment {#esperimento}

::: previsione Length of the semi-axes
The matrix of $5x^2-4xy+8y^2$ is $\begin{pmatrix}5&-2\\-2&8\end{pmatrix}$, with eigenvalues $4$ and $9$. The curve is $q=36$. How long are the semi-axes?
( ) $4$ and $9$
( ) $2$ and $3$, with the long one in the direction of the eigenvalue $9$
(x) $3$ and $2$, with the long one in the direction of the eigenvalue $4$
( ) $6$ and $6$, because $36=6^2$
>>> esito
In its own axes the equation is $4u^2+9v^2=36$, that is $\tfrac{u^2}{9}+\tfrac{v^2}{4}=1$. Along the direction of the small eigenvalue the surface rises slowly, and to reach height $36$ we must go further: the semi-axis is $\sqrt{36/4}=3$.
:::

::: laboratorio trasformazioni
{"vista":"forma","matrice":[[2,-1],[-1,3]]}
---
This form resembles the one of the problem, with smaller numbers. Read the direction of the two axes and the eigenvalues. Then make the two pure coefficients equal and see where the axes settle.
:::

With $a=c$ the axes are always at $45°$, whatever the mixed term. In general the angle $\theta$ between the $x$ axis and one of the form's own axes satisfies $\tan 2\theta=\tfrac{2b}{a-c}$: what counts is the ratio between the mixed term and the difference between the two pure ones. If $b$ is small with respect to $a-c$ the axes stay close to the usual ones. If the difference is small, even a tiny mixed term makes them rotate a great deal, and the direction of the axes becomes delicate information.

## The formalism {#formalismo}

**Orthogonal diagonalisation.** For a symmetric matrix $A$ we follow five steps.

1. Find the eigenvalues, by solving $\det(A-\lambda I)=0$.
2. For each eigenvalue find a basis of the null space of $A-\lambda I$.
3. If an eigenvalue is repeated, straighten its basis with Gram-Schmidt.
4. Divide each vector by its own length and place them as columns in $Q$.
5. Check: $Q^{\mathsf T}Q=I$ and $AQ=Q\Lambda$.

::: lettura An ellipse in its own axes
{"w":430,"h":264,"items":[{"t":"arrow","p":[20,132,400,132],"c":"muted","w":1.4,"head":8},{"t":"arrow","p":[206,252,206,12],"c":"muted","w":1.4,"head":8},{"t":"text","p":[394,150],"s":"x","size":15,"i":true,"c":"muted"},{"t":"text","p":[194,24],"s":"y","size":15,"i":true,"c":"muted"},{"t":"poly","pts":[[308.0,81.0],[304.6,75.3],[300.5,70.0],[295.7,65.2],[290.2,60.8],[284.0,57.1],[277.3,53.9],[270.0,51.2],[262.3,49.3],[254.1,47.9],[245.5,47.2],[236.6,47.1],[227.5,47.6],[218.3,48.8],[208.9,50.7],[199.6,53.1],[190.2,56.2],[181.0,59.8],[172.0,64.0],[163.3,68.7],[154.8,73.9],[146.8,79.5],[139.2,85.6],[132.1,91.9],[125.6,98.6],[119.7,105.6],[114.4,112.7],[109.9,120.0],[106.0,127.4],[103.0,134.8],[100.7,142.2],[99.2,149.5],[98.6,156.7],[98.7,163.7],[99.7,170.4],[101.5,176.9],[104.0,183.0],[107.4,188.7],[111.5,194.0],[116.3,198.8],[121.8,203.2],[128.0,206.9],[134.7,210.1],[142.0,212.8],[149.7,214.7],[157.9,216.1],[166.5,216.8],[175.4,216.9],[184.5,216.4],[193.7,215.2],[203.1,213.3],[212.4,210.9],[221.8,207.8],[231.0,204.2],[240.0,200.0],[248.7,195.3],[257.2,190.1],[265.2,184.5],[272.8,178.4],[279.9,172.1],[286.4,165.4],[292.3,158.4],[297.6,151.3],[302.1,144.0],[306.0,136.6],[309.0,129.2],[311.3,121.8],[312.8,114.5],[313.4,107.3],[313.3,100.3],[312.3,93.6],[310.5,87.1]],"close":true,"c":"accent","w":2.6},{"t":"line","p":[63.2,203.4,348.8,60.6],"c":"force","w":1.4,"dash":true,"parte":"u"},{"t":"line","p":[255.3,230.6,156.7,33.4],"c":"force2","w":1.4,"dash":true,"parte":"v"},{"t":"arrow","p":[206.0,132.0,308.0,81.0],"c":"force","w":3.2,"parte":"u"},{"t":"arrow","p":[206.0,132.0,172.0,64.0],"c":"force2","w":3.2,"parte":"v"},{"t":"text","p":[266.4,126.8],"s":"3","size":17,"c":"force","parte":"u"},{"t":"text","p":[171.3,96.6],"s":"2","size":17,"c":"force2","parte":"v"},{"t":"text","p":[360.8,62.6],"s":"u","size":18,"i":true,"c":"force","parte":"u"},{"t":"text","p":[142.7,43.4],"s":"v","size":18,"i":true,"c":"force2","parte":"v"}]}
---
$$5x^2-4xy+8y^2=36\;\longrightarrow\;\parte{u}{4u^2}+\parte{v}{9v^2}=36\;\longrightarrow\;\frac{u^2}{\parte{u}{3^2}}+\frac{v^2}{\parte{v}{2^2}}=1$$

[u] $u$ : the coordinate along $(2,1)$, eigenvalue $4$: long axis, semi-axis $\sqrt{36/4}=3$
[v] $v$ : the coordinate along $(-1,2)$, eigenvalue $9$: short axis, semi-axis $\sqrt{36/9}=2$
:::

**Conics with first-degree terms.** For $\vect{x}^{\mathsf T}A\vect{x}+\vect{d}\cdot\vect{x}=k$ we first look for the **centre**, the point where the gradient $2A\vect{x}+\vect{d}$ vanishes. Moving the origin there the first-degree terms disappear, and then the axes are rotated. If $\det A=0$ the centre may be missing: this is the case of the parabola.

::: legge Law of inertia
However a quadratic form is reduced to a sum of squares with independent vectors, the numbers of positive, negative and zero coefficients are always the same, equal to the numbers of positive, negative and zero eigenvalues.
:::

::: legge Sylvester's criterion
Let $\Delta_k$ be the determinant of the top left $k\times k$ square of the symmetric matrix $A$. $A$ is positive definite exactly when $\Delta_1,\Delta_2,\dots,\Delta_n$ are all positive. It is negative definite exactly when the signs alternate starting with a minus: $\Delta_1<0$, $\Delta_2>0$, $\Delta_3<0$, and so on.
:::

| Question | Quickest tool |
|---|---|
| is the form positive definite? | pivots of elimination, or Sylvester |
| how many directions rise and how many fall? | signs of the pivots |
| which are the axes, how long are they? | eigenvalues and eigenvectors |
| what is the maximum on the sphere? | largest eigenvalue |

::: approfondimento Jacobi method
For large matrices nobody writes the characteristic polynomial: its coefficients are too sensitive to rounding. An old and robust method, due to Jacobi, reasons as follows. Look for the largest element off the diagonal, rotate the plane of the two coordinates involved so as to cancel it, and repeat. Each rotation may bring back small numbers where there was a zero, and yet the sum of the squares off the diagonal always decreases. After a few rounds the matrix is diagonal within the precision of the computer, and the product of the rotations contains the axes.
:::

## The proofs {#dimostrazione}

**The pivots and the determinants.** We carry out elimination without swaps on the symmetric matrix $A$, with pivots $d_1,\dots,d_n$. The moves preserve the determinants $\Delta_k$, so $\Delta_k=d_1d_2\cdots d_k$ and $d_k=\tfrac{\Delta_k}{\Delta_{k-1}}$, with $\Delta_0=1$. Completing the squares produces exactly

$$\vect{x}^{\mathsf T}A\vect{x}=d_1\ell_1^2+d_2\ell_2^2+\dots+d_n\ell_n^2,$$

where $\ell_k=x_k+(\text{terms with }x_{k+1},\dots,x_n)$ is row $k$ divided by its pivot. In matrix form it is $A=LDL^{\mathsf T}$, which is obtained from $A=LU$ by observing that by symmetry $U=DL^{\mathsf T}$.

**The criterion.** If all the $\Delta_k$ are positive, elimination proceeds smoothly and all the pivots are positive. The form is a sum of squares with positive coefficients, and vanishes only if $\ell_n=\dots=\ell_1=0$, that is for $\vect{x}=\vect{0}$: it is positive definite.

Conversely, let $A$ be positive definite. The top left $k\times k$ square is the matrix of the form restricted to the vectors with $x_{k+1}=\dots=x_n=0$, so it too is positive definite. Its eigenvalues are positive, and the determinant $\Delta_k$, which is their product, is positive. For the negative case we apply the criterion to $-A$, whose determinants are $(-1)^k\Delta_k$. $\square$

**The inertia.** Suppose that one reduction has $p$ positive coefficients and another $p'>p$. The vectors on which the second is positive fill, together with zero, a subspace of dimension $p'$. Those on which the first is negative or zero fill one of dimension $n-p$. Since $p'+(n-p)>n$, the two subspaces share a non-zero vector, on which the form would be both positive and less than or equal to zero: impossible. $\square$

## Worked examples {#esempi}

::: esempio Principal axes of an ellipse
Find the axes of $5x^2-4xy+8y^2=36$.

**The eigenvalues.** $\lambda^2-13\lambda+36=0$: $4$ and $9$.

**The eigenvectors.** For $4$: $x-2y=0$, direction $(2,1)$. For $9$ the perpendicular, $(-1,2)$. Indeed $A(-1,2)=(-9,18)$.

**The curve.** $4u^2+9v^2=36$: an ellipse with semi-axes $3$ and $2$, major axis along $(2,1)$, inclined by about $26.6°$. One vertex is $\tfrac{3}{\sqrt5}(2,1)$, and substituting: $\tfrac95(20-8+8)=36$.
:::

::: esempio Conic with a translated centre
Recognise $x^2-4xy+y^2+2x+2y=5$.

**The centre.** $2x-4y+2=0$ and $-4x+2y+2=0$: $x=1$, $y=1$. There the left-hand side equals $1-4+1+2+2=2$.

**The form.** Measuring from the centre what remains is $X^2-4XY+Y^2=5-2=3$. Eigenvalues: $3$ along $(1,-1)$, $-1$ along $(1,1)$.

**The curve.** $3u^2-v^2=3$, that is $u^2-\tfrac{v^2}{3}=1$: a hyperbola with centre $(1,1)$ and vertices at distance $1$ from the centre, in the direction $(1,-1)$.
:::

::: esempio Sylvester's criterion in three variables
Say whether $\begin{pmatrix}4&2&0\\2&5&3\\0&3&6\end{pmatrix}$ is positive definite.

**With Sylvester.** $\Delta_1=4$, $\Delta_2=20-4=16$, $\Delta_3=4(30-9)-2(12-0)=60$. All positive: yes.

**With the pivots.** $4$; then $5-1=4$; then $6-\tfrac94=\tfrac{15}4$. Their product is $60$, as it must be.

**The sum of squares.** $4\left(x+\tfrac12y\right)^2+4\left(y+\tfrac34z\right)^2+\tfrac{15}4z^2$. The true axes would require the roots of an equation of third degree, and for the question asked they are superfluous.
:::

```python The axes with Jacobi rotations
from math import atan2, cos, sin, sqrt

def jacobi(A):
    n = len(A)
    A = [list(map(float, r)) for r in A]
    Q = [[float(i == j) for j in range(n)] for i in range(n)]
    rounds = 0
    while True:
        p, q = max(((i, j) for i in range(n) for j in range(i)), key=lambda t: abs(A[t[0]][t[1]]))
        if abs(A[p][q]) < 1e-12:
            return [A[i][i] for i in range(n)], Q, rounds
        t = atan2(2 * A[p][q], A[p][p] - A[q][q]) / 2       # tan 2t = 2b / (a - c)
        c, s = cos(t), sin(t)
        for M in (A, Q):                                    # rotate columns p and q
            for r in M:
                r[p], r[q] = c * r[p] + s * r[q], -s * r[p] + c * r[q]
        A[p], A[q] = ([c * x + s * y for x, y in zip(A[p], A[q])],
                      [-s * x + c * y for x, y in zip(A[p], A[q])])
        rounds += 1

for A in ([[5, -2], [-2, 8]], [[4, 2, 0], [2, 5, 3], [0, 3, 6]]):
    values, Q, rounds = jacobi(A)
    print("eigenvalues:", sorted(round(v, 4) for v in values), "rotations:", rounds)
    error = max(abs(sum(A[i][k] * Q[k][j] for k in range(len(A))) - values[j] * Q[i][j])
                 for i in range(len(A)) for j in range(len(A)))
    print("AQ = QΛ:", error < 1e-10)
>>> uscita
eigenvalues: [4.0, 9.0] rotations: 1
AQ = QΛ: True
eigenvalues: [1.4516, 4.6395, 8.9089] rotations: 9
AQ = QΛ: True
```

## Common mistakes {#errori}

::: errore Correspondence between eigenvalues and semi-axes
The semi-axis of $q=k$ along $\vect{q}_i$ is $\sqrt{k/\lambda_i}$: large eigenvalue, short axis. For clouds of data, where the matrix measures the spread, the opposite happens, and it is always best to ask what the matrix represents.
:::

::: errore Criterion limited to the determinant
The diagonal matrix with elements $1,-1,-1$ has determinant $1$ and describes an indefinite form. All the $\Delta_k$ are needed.
:::

::: errore Sylvester with weak inequalities
$\begin{pmatrix}0&0\\0&-1\end{pmatrix}$ has $\Delta_1=0$ and $\Delta_2=0$, and is negative semidefinite. For positive semidefinite forms all the squares placed along the diagonal, chosen in every way, must be checked.
:::

## Exercises {#esercizi}

::: esercizio Ellipse rotated by 45 degrees [base]
Recognise $3x^2+2xy+3y^2=8$ and find the semi-axes.
>>> soluzione
**The eigenvalues.** $\begin{pmatrix}3&1\\1&3\end{pmatrix}$: $4$ along $(1,1)$, $2$ along $(1,-1)$.
---
**The curve.** $4u^2+2v^2=8$: an ellipse with semi-axes $\sqrt2$ along $(1,1)$ and $2$ along $(1,-1)$.
:::

::: esercizio Definiteness as a parameter varies [base]
For which $k$ is $\begin{pmatrix}1&1&1\\1&2&2\\1&2&k\end{pmatrix}$ positive definite?
>>> soluzione
**The first two.** $\Delta_1=1$, $\Delta_2=2-1=1$: positive.
---
**The third.** $1(2k-4)-1(k-2)+1(2-2)=k-2$.
---
**The answer.** For $k>2$. With $k=2$ the form is semidefinite: the last two rows become equal.
:::

::: esercizio Rotation angle of the axes [medio]
Find by how much to rotate the axes for $7x^2-6\sqrt3\,xy+13y^2=16$ and write the curve.
>>> soluzione
**The angle.** $a=7$, $c=13$, $b=-3\sqrt3$: $\tan2\theta=\tfrac{-6\sqrt3}{-6}=\sqrt3$, so $\theta=30°$.
---
**The eigenvalues.** Sum $20$, product $91-27=64$: $4$ and $16$. Along $\left(\tfrac{\sqrt3}2,\tfrac12\right)$ the form equals $\tfrac{21-18+13}{4}=4$.
---
**The curve.** $4u^2+16v^2=16$, that is $\tfrac{u^2}{4}+v^2=1$: an ellipse with semi-axes $2$ and $1$.
:::

::: esercizio Signature from the pivots [medio]
Without calculating the eigenvalues, find how many are positive and how many negative for $\begin{pmatrix}1&2&0\\2&1&1\\0&1&1\end{pmatrix}$.
>>> soluzione
**The elimination.** First pivot $1$. With $R_2\leftarrow R_2-2R_1$ the second row is $(0,-3,1)$: second pivot $-3$.
---
**The third.** $R_3\leftarrow R_3+\tfrac13R_2$ gives $\left(0,0,\tfrac43\right)$: third pivot $\tfrac43$.
---
**The count.** Two positive and one negative. Check: the determinant is $1\cdot(-3)\cdot\tfrac43=-4$, negative as it must be with a single negative eigenvalue.
:::

::: esercizio Entries of a positive definite matrix [avanzato]
$A$ is positive definite. Prove that $a_{ii}>0$, that $a_{ij}^2<a_{ii}a_{jj}$ for $i\neq j$, and that the element largest in absolute value lies on the diagonal.
>>> soluzione
**The diagonal.** $a_{ii}=\vect{e}_i^{\mathsf T}A\vect{e}_i>0$.
---
**The pairs.** On vectors with only components $i$ and $j$ the form is that of the matrix $\begin{pmatrix}a_{ii}&a_{ij}\\a_{ij}&a_{jj}\end{pmatrix}$, still positive definite, hence with positive determinant.
---
**The largest.** If $m$ is the maximum of the diagonal, $a_{ij}^2<a_{ii}a_{jj}\le m^2$, so $|a_{ij}|<m$ for $i\neq j$.
---
**A use.** It is an instant check: a matrix with an off-diagonal element larger than all those on the diagonal cannot be positive definite.
:::

## Did you get it? {#domande}

::: domanda Sylvester's law of inertia
The pivots of a symmetric matrix are $2,\,5,\,-1$. What do we know about the eigenvalues?
( ) They are $2$, $5$ and $-1$. | The values differ in general; what coincides is the signs and the product.
(x) Two are positive and one negative, with product $-10$. | The law of inertia preserves the signs, and the determinant is the product of both groups.
( ) Their sum is $6$. | The sum of the eigenvalues is the trace of the original matrix, which the pivots do not preserve.
:::

::: domanda Minors of a negative definite matrix
For a symmetric $3\times 3$ matrix we find $\Delta_1=-2$, $\Delta_2=3$, $\Delta_3=-1$. What type is the form?
( ) Indefinite, because the signs differ. | For the negative case the signs must indeed alternate, starting with a minus.
(x) Negative definite. | The pivots are $-2,\,-\tfrac32,\,-\tfrac13$, all negative.
( ) Positive definite. | Three positive determinants would be needed.
:::

::: domanda Semi-axes from the eigenvalues
An ellipse $\vect{x}^{\mathsf T}A\vect{x}=1$ has eigenvalues $\tfrac1{25}$ and $\tfrac14$. How long is it from end to end in the major direction?
( ) $5$ | It is the semi-axis, $\tfrac{1}{\sqrt{1/25}}$.
(x) $10$ | Twice the semi-axis $5$.
( ) $4$ | It is the length in the other direction, with semi-axis $2$.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Eigenvalues, eigenvectors, straighten, normalise, check: $A=Q\Lambda Q^{\mathsf T}$.
- The curve $q=k$ has semi-axes $\sqrt{k/\lambda_i}$ along the eigenvectors.
- With first-degree terms we find the centre first.
- The signs of the pivots are the signs of the eigenvalues.
- All the determinants $\Delta_k$ positive: positive definite form.
:::

**Before this lesson**: [The spectral theorem](unit:teorema-spettrale-e-forme-quadratiche-2) and [The Gram-Schmidt process and least squares](unit:ortogonalita-e-minimi-quadrati-3).

**After this lesson**: [Normal modes, inertia, covariance](unit:teorema-spettrale-e-forme-quadratiche-4).

**Further reading**: C. Meyer, *Matrix Analysis and Applied Linear Algebra*, the chapter on eigenvalues and quadratic forms; G. Golub and C. Van Loan, *Matrix Computations*, on the Jacobi method.
