---
unit: ottimizzazione-libera-e-vincolata-2
titolo: Sufficient conditions and convexity
sottotitolo: The second derivative test, the cases in which a minimum surely exists, the functions that have only one
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Classification of critical points
$f=x^3-3xy+y^3$ has zero gradient at $(0,0)$ and at $(1,1)$. On the axes the origin looks like any other point, and at $(1,1)$ the drawing suggests a bowl. Drawing is not a proof, and with ten variables drawing is impossible. We need a calculation that, given a critical point, says what it is.
:::

With one variable the sign of the second derivative is enough. With two there are four of them, gathered in the Hessian, and their “sign” is a richer notion: what counts is how the matrix acts in every direction. In this lesson we build the test, then face two questions that stay open even when the test succeeds. Does a global minimum really exist? And if I find a local one, how can I know that there is nothing better elsewhere?

## The idea in words {#idea}

::: idea Looking at the curvature in every direction
At a critical point the first order is silent and the second speaks. If the surface bends upwards in **all** directions it is a minimum, if it bends downwards in all it is a maximum, if upwards in some and downwards in others it is a saddle. Two well-chosen directions are enough to know everything: those of the eigenvectors of the Hessian.
:::

For the global question another idea is needed. Think of a bowl: however we join two points of its surface with a taut thread, the thread stays above the ceramic. A surface made like this is called **convex**, and has a precious property: a point low compared with its neighbours is low compared with all. If there were a lower point elsewhere, the thread joining them would go down at once, and something better would already be found next door.

The bowl has two limits as an image.

- It has a rim and a bottom. A convex function can go down for ever without ever touching its lowest value, like $e^x$ towards the left.
- The bottom of a bowl is a point. A convex function can have a flat bottom, with many minima all at the same height.

## The guided experiment {#esperimento}

::: previsione Hessian with negative determinant
At a critical point $f_{xx}=2$, $f_{yy}=3$, $f_{xy}=4$. What is it?
( ) a minimum, because the two pure derivatives are positive
(x) a saddle
( ) impossible to say
>>> esito
$2\cdot3-4^2=-10<0$. Along $(1,-1)$ the curvature is $2-8+3=-3$: it goes down, while along the axes it goes up. A large mixed term always wins.
:::

::: laboratorio livelli
{"vista":"gradiente","f":"x^3-3*x*y+y^3","x":[-1.6,2.4],"cy":0.5,"x0":1,"y0":1,"angolo":45,"scelte":[{"nome":"x³ − 3xy + y³","f":"x^3-3*x*y+y^3","x":[-1.6,2.4],"cy":0.5,"x0":1,"y0":1,"angolo":45},{"nome":"x⁴ + y⁴ − 4xy","f":"x^4+y^4-4*x*y","x":[-2,2],"x0":0,"y0":0,"angolo":45},{"nome":"x⁴ + y⁴","f":"x^4+y^4","x":[-2,2],"x0":0,"y0":0,"angolo":0},{"nome":"x³ + y²","f":"x^3+y^2","x":[-2,2],"x0":0,"y0":0,"angolo":0}]}
---
Bring the point onto the critical points: for the first function they are $(1,1)$ and $(0,0)$, for the second $(0,0)$, $(1,1)$ and $(-1,-1)$. Read the sentence and turn the direction to check it in the profile. In the last two the laboratory says that the test is silent: what do you see?
:::

In $x^4+y^4$ the origin is an evident minimum, and all the second derivatives are zero. In $x^3+y^2$ it is a kind of saddle, and the determinant is zero there too. When the determinant vanishes the second order is insufficient, and we look at the function directly.

## The formalism {#formalismo}

::: legge Second derivative test
Let $P$ be a critical point of $f$ with continuous second derivatives, and $D=f_{xx}f_{yy}-f_{xy}^2$ at $P$.

- $D>0$ and $f_{xx}>0$: local minimum. $D>0$ and $f_{xx}<0$: local maximum.
- $D<0$: saddle.
- $D=0$: the test is silent.
:::

In more variables we look at the eigenvalues of the Hessian: all positive, minimum; all negative, maximum; of different signs, saddle. With two variables it is the same rule, because $D$ is the product of the two eigenvalues.

::: legge Weierstrass's theorem
A continuous function on a closed and bounded set has a global minimum and maximum. If $f$ is continuous on the whole plane and $f\to+\infty$ when we move away in every direction, it has a global minimum.
:::

The theorem makes the comparison of candidates rigorous: if we know that the minimum exists, and that it must be among a few points, the lowest of them is the answer.

::: definizione Convex function
$f$ is **convex** if for every pair of points and every $t$ between $0$ and $1$

$$f\big((1-t)\,\mathbf p+t\,\mathbf q\big)\le(1-t)\,f(\mathbf p)+t\,f(\mathbf q).$$
:::

::: lettura The chord above, the tangent below
{"w":412,"h":232,"items":[{"t":"line","p":[8.8,206,398.8,206],"c":"muted","w":1.4},{"t":"line","p":[47.8,82.3,332.5,71.1],"c":"force2","w":3,"parte":"c"},{"t":"poly","pts":[[28.3,56.3],[33.8,63.8],[39.2,71.2],[44.7,78.3],[50.1,85.3],[55.6,92.1],[61.1,98.7],[66.5,105.0],[72.0,111.2],[77.4,117.2],[82.9,122.9],[88.4,128.5],[93.8,133.8],[99.3,138.8],[104.7,143.7],[110.2,148.3],[115.7,152.6],[121.1,156.7],[126.6,160.6],[132.0,164.1],[137.5,167.4],[143.0,170.5],[148.4,173.3],[153.9,175.8],[159.3,178.0],[164.8,179.9],[170.3,181.5],[175.7,182.8],[181.2,183.8],[186.6,184.5],[192.1,184.9],[197.6,185.0],[203.0,184.7],[208.5,184.1],[213.9,183.2],[219.4,182.0],[224.9,180.4],[230.3,178.4],[235.8,176.1],[241.2,173.4],[246.7,170.4],[252.2,167.0],[257.6,163.2],[263.1,159.1],[268.5,154.5],[274.0,149.6],[279.5,144.3],[284.9,138.6],[290.4,132.4],[295.8,125.9],[301.3,119.0],[306.8,111.6],[312.2,103.8],[317.7,95.6],[323.1,86.9],[328.6,77.8],[334.1,68.3],[339.5,58.3],[345.0,47.9],[350.4,37.0],[355.9,25.6]],"c":"ax","w":3.6,"parte":"f"},{"t":"line","p":[137.5,220.0,375.4,113.8],"c":"force","w":2.8,"parte":"t"},{"t":"circle","p":[47.8,82.3,5],"c":"force2","parte":"c"},{"t":"circle","p":[332.5,71.1,5],"c":"force2","parte":"c"},{"t":"circle","p":[235.0,176.4,5.5],"c":"accent","parte":"t"},{"t":"text","p":[180.4,65.1],"s":"chord","size":16,"c":"force2","parte":"c"},{"t":"text","p":[369.9,25.6],"s":"f","size":19,"c":"ax","i":true,"parte":"f"},{"t":"text","p":[369.4,155.8],"s":"tangent","size":16,"c":"force","parte":"t"},{"t":"text","p":[235.0,226],"s":"p","size":17,"c":"accent","i":true}]}
---
$$\parte{t}{f(\mathbf p)+\nabla f(\mathbf p)\cdot(\mathbf q-\mathbf p)}\;\le\;\parte{f}{f(\mathbf q)}\;\le\;\parte{c}{\text{chord}}$$

[c] corda : the segment between two points of the graph: it always stays above
[f] $f$ : the function, prisoner between the two
[t] tangente : at every point it is a floor for the whole function
:::

::: legge Convexity and global minima
If $f$ is convex and differentiable, every critical point is a global minimum. If it has second derivatives, it is convex when the Hessian has eigenvalues greater than or equal to zero at **every** point.
:::

Sums of convex functions, positive multiples, the maximum of two of them and composition with a linear function remain convex. This is why least squares, $\sum(\mathbf a_i\cdot\mathbf x-b_i)^2$, always have an answer that can be found: they are sums of parabolas.

| Function | Hessian | Convex |
|---|---|---|
| $x^2+xy+y^2$ | $\begin{pmatrix}2&1\\1&2\end{pmatrix}$, eigenvalues $1$ and $3$ | yes |
| $x^2+3xy+y^2$ | $\begin{pmatrix}2&3\\3&2\end{pmatrix}$, eigenvalues $-1$ and $5$ | no |
| $e^{x+y}$ | $e^{x+y}\begin{pmatrix}1&1\\1&1\end{pmatrix}$, eigenvalues $0$ and $2e^{x+y}$ | yes, without a minimum |

::: approfondimento Minimal surfaces and soap films
A soap film tends to reduce its own area, because every square centimetre costs energy. Dipping a wire frame and pulling it out we see a minimal surface appear, without any calculation. Joseph Plateau, a Belgian physicist, spent decades studying them and described their laws in 1873, dictating the observations to others: he had lost his sight many years before. Between two sheets of glass with four pegs the film draws the shortest road network connecting four cities, with junctions at $120$ degrees. There is an instructive detail: sometimes the film stops in a network longer than the best one, and a jolt is needed to pass to the other. Nature finds local minima. Proving that under any frame a surface of least area really exists kept mathematicians busy until 1931.
:::

## The proofs {#dimostrazione}

**The second derivative test.** At a critical point Taylor gives $f(P+\mathbf h)-f(P)=\tfrac12\mathbf h^TH\mathbf h+o(|\mathbf h|^2)$. If $f_{xx}\neq0$ we complete the square:

$$f_{xx}h^2+2f_{xy}hk+f_{yy}k^2=f_{xx}\left(h+\frac{f_{xy}}{f_{xx}}k\right)^2+\frac D{f_{xx}}\,k^2.$$

If $D>0$ the two coefficients have the same sign, that of $f_{xx}$: the form has constant sign, and dominates the remainder near $P$. If $D<0$ the signs are opposite: choosing $k=0$ or $h=-\tfrac{f_{xy}}{f_{xx}}k$ we find directions that go up and others that go down. $\square$

**In convex functions local means global.** Let $\nabla f(\mathbf p)=\mathbf0$. From the definition, for $t>0$, $\tfrac{f(\mathbf p+t(\mathbf q-\mathbf p))-f(\mathbf p)}t\le f(\mathbf q)-f(\mathbf p)$. For $t\to0$ the left-hand side tends to $\nabla f(\mathbf p)\cdot(\mathbf q-\mathbf p)=0$. Hence $f(\mathbf q)\ge f(\mathbf p)$ for every $\mathbf q$. $\square$

## Worked examples {#esempi}

::: esempio Classification of two critical points
$f=x^3-3xy+y^3$.

**The candidates.** $3x^2-3y=0$ and $3y^2-3x=0$: $y=x^2$, $x=y^2=x^4$, hence $x=0$ or $x=1$.

**The Hessian.** $\begin{pmatrix}6x&-3\\-3&6y\end{pmatrix}$, $D=36xy-9$.

**The answers.** At $(0,0)$ $D=-9$: saddle. At $(1,1)$ $D=27$, $f_{xx}=6$: local minimum, with $f=-1$. There is no global minimum, because $f\to-\infty$ along $x\to-\infty$.
:::

::: esempio Existence and computation of a global minimum
$f=x^4+y^4-4xy$.

**It exists.** The fourth degree terms win far away, $f\to+\infty$ in every direction: the minimum is there.

**The candidates.** $4x^3=4y$, $4y^3=4x$: $x^9=x$, hence $(0,0)$, $(1,1)$, $(-1,-1)$.

**The comparison.** $f(0,0)=0$, $f(\pm(1,1))=-2$. The last two are both global minima, and the Hessian served only out of curiosity: at them $D=128$, at the origin $-16$.
:::

::: esempio Least-squares line
Find $m,q$ making $E=\sum(mx_i+q-y_i)^2$ smallest for the points $(0,1)$, $(1,3)$, $(2,4)$.

**Convexity.** A sum of squares of functions linear in $m$ and $q$: convex, hence the critical point is the global minimum.

**The system.** $E_m=0$: $5m+3q=11$. $E_q=0$: $3m+3q=8$.

**The line.** $m=1.5$, $q=\tfrac76\approx1.17$. They are the normal equations met with projections.
:::

The program classifies the critical points by itself, with the second derivatives estimated by finite differences.

```python A classifier of critical points
def nature(f, x, y, h=1e-3):
    xx = (f(x + h, y) - 2 * f(x, y) + f(x - h, y)) / h**2
    yy = (f(x, y + h) - 2 * f(x, y) + f(x, y - h)) / h**2
    xy = (f(x + h, y + h) - f(x + h, y - h) - f(x - h, y + h) + f(x - h, y - h)) / (4 * h**2)
    D = xx * yy - xy * xy
    if abs(D) < 1e-3:
        return "the test is silent"
    return "saddle" if D < 0 else "minimum" if xx > 0 else "maximum"

cases = [
    ("x³ - 3xy + y³", lambda x, y: x**3 - 3 * x * y + y**3, [(0, 0), (1, 1)]),
    ("x⁴ + y⁴ - 4xy", lambda x, y: x**4 + y**4 - 4 * x * y, [(0, 0), (1, 1), (-1, -1)]),
    ("x⁴ + y⁴", lambda x, y: x**4 + y**4, [(0, 0)]),
    ("4xy - x² - 5y²", lambda x, y: 4 * x * y - x**2 - 5 * y**2, [(0, 0)]),
]
for name, f, points in cases:
    for p in points:
        print(f"{name:15} {str(p):9} {nature(f, *p)}")
>>> uscita
x³ - 3xy + y³   (0, 0)    saddle
x³ - 3xy + y³   (1, 1)    minimum
x⁴ + y⁴ - 4xy   (0, 0)    saddle
x⁴ + y⁴ - 4xy   (1, 1)    minimum
x⁴ + y⁴ - 4xy   (-1, -1)  minimum
x⁴ + y⁴         (0, 0)    the test is silent
4xy - x² - 5y²  (0, 0)    maximum
```

## Common mistakes {#errori}

::: errore Test limited to the pure derivatives
Both positive leave the door open to a saddle. It is $f_{xy}$ that decides, through $D$.
:::

::: errore Zero determinant interpreted as absence of an extremum
$D=0$ suspends judgement. $x^4+y^4$ has a minimum, $-x^4-y^4$ a maximum, $x^3+y^2$ neither, and all have $D=0$ at the origin.
:::

::: errore Convexity inferred from a single point
A positive Hessian at $P$ says that there is a bowl nearby. For convexity the eigenvalues must be greater than or equal to zero at all points.
:::

## Exercises {#esercizi}

::: esercizio Application of the Hessian test [base]
Find and classify the critical points of $f=x^2-xy+y^2+3x$ and of $g=x^2-4xy+y^2$.
>>> soluzione
**The first.** $2x-y+3=0$, $2y-x=0$: $(-2,-1)$. $D=4-1=3$, $f_{xx}=2$: minimum, $f=-3$.
---
**The second.** Only $(0,0)$, with $D=4-16=-12$: saddle.
:::

::: esercizio Four critical points of a polynomial [base]
Classify with the second derivative test the four critical points of $f=x^3-3x+y^3-12y$.
>>> soluzione
**The Hessian.** $f_{xx}=6x$, $f_{yy}=6y$, $f_{xy}=0$: $D=36xy$.
---
**The points.** $(1,2)$: $D>0$, $f_{xx}>0$, minimum. $(-1,-2)$: $D>0$, $f_{xx}<0$, maximum. $(1,-2)$ and $(-1,2)$: $D<0$, saddles. It agrees with the analysis made by separating the variables.
:::

::: esercizio Global extrema on a square [medio]
Find the global minimum and maximum of $f=x^2+y^2-2x$ on the square $0\le x\le3$, $0\le y\le2$.
>>> soluzione
**Inside.** $2x-2=0$, $2y=0$: $(1,0)$, which lies on the border; there are no internal critical points.
---
**On the border.** $f=(x-1)^2+y^2-1$: it is the square of the distance from $(1,0)$, minus $1$.
---
**The values.** Minimum $-1$ at $(1,0)$. Maximum at the farthest vertex, $(3,2)$: $f=4+4-1=7$. Weierstrass guarantees that both exist.
:::

::: esercizio Convexity as a parameter varies [medio]
For which $a$ is the function $f=x^2+a\,xy+y^2$ convex? What happens at the origin for $a=2$ and for $a=3$?
>>> soluzione
**The Hessian.** $\begin{pmatrix}2&a\\a&2\end{pmatrix}$, eigenvalues $2\pm a$. Both greater than or equal to zero for $-2\le a\le2$.
---
**$a=2$.** $f=(x+y)^2$: a flat valley, with minima along the whole line $x+y=0$.
---
**$a=3$.** Eigenvalues $5$ and $-1$: saddle. It is the example of the laboratory in the previous station.
:::

::: esercizio Inequality of arithmetic and geometric means [avanzato]
Using the convexity of $-\ln x$ prove that for $a,b>0$ we have $\sqrt{ab}\le\tfrac{a+b}2$. How does it extend to $n$ numbers?
>>> soluzione
**Convexity.** $(-\ln x)''=\tfrac1{x^2}>0$. With $t=\tfrac12$: $-\ln\tfrac{a+b}2\le-\tfrac{\ln a+\ln b}2$.
---
**The conclusion.** Changing sign, $\ln\sqrt{ab}\le\ln\tfrac{a+b}2$, and the logarithm is increasing.
---
**In general.** The chord inequality holds for means of many points (Jensen's inequality): $\sqrt[n]{a_1\cdots a_n}\le\tfrac{a_1+\dots+a_n}n$. The same idea gives the non-negativity of the divergence between distributions, seen in the probability sector.
:::

## Did you get it? {#domande}

::: domanda Signs of the Hessian eigenvalues
At a critical point the eigenvalues of the Hessian are $-2$ and $-7$. It is:
( ) A minimum, because the product is positive. | The positive product rules out a saddle; the common sign says which extremum.
(x) A maximum. | The surface bends downwards in every direction.
( ) A saddle. | Opposite signs would be needed.
:::

::: domanda Consequences of convexity
$f$ is convex and the descent has stopped at a point with zero gradient. Then:
(x) That point is a global minimum. | For a convex function the horizontal tangent is a floor for the whole graph.
( ) It is better to restart from other points to be safe. | The value found would be the same.
( ) There is certainly only one minimum. | The value is unique; the points reaching it can be many.
:::

::: domanda Conditions for the existence of a minimum
Which continuous function certainly has a global minimum?
( ) Any, defined on the whole plane. | $x$ goes down without end.
( ) One that is positive on the whole plane. | $e^x$ is positive and its infimum, zero, is never reached.
(x) Any, on a disc with its border. | It is Weierstrass's theorem: a closed and bounded set.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- $D=f_{xx}f_{yy}-f_{xy}^2$: positive, an extremum; negative, a saddle; zero, look elsewhere.
- In more variables the signs of the eigenvalues of the Hessian decide.
- On a closed and bounded set minimum and maximum always exist.
- In a convex function every local minimum is global.
:::

**Before this lesson**: [Minima and critical points](unit:ottimizzazione-libera-e-vincolata-1). For the eigenvalues of a form: [The spectral theorem](unit:teorema-spettrale-e-forme-quadratiche-2).

**After this lesson**: [Lagrange multipliers](unit:ottimizzazione-libera-e-vincolata-3).

**Further reading**: S. Boyd and L. Vandenberghe, *Convex Optimization*, chapters 2 and 3; C. Isenberg, *The Science of Soap Films and Soap Bubbles*.
