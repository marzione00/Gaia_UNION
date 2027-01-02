---
unit: ottimizzazione-libera-e-vincolata-3
titolo: Lagrange multipliers
sottotitolo: Looking for the highest point while staying on a road, and the meaning of the multiplier
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Optimal choice under a budget constraint
You have $60$ euros for two goods, at $3$ and $2$ euros each. The pleasure you get from them grows with both, and without a spending limit you would like to buy endlessly. The gradient never vanishes. And yet the best choice exists, and lies where the money runs out. How do we find it, and what would one more euro be worth?
:::

Most real problems have limits: a budget, a maximum weight, a length of fence, a sum of probabilities that must be one. The best point often lies exactly on the limit, where the condition $\nabla f=\mathbf0$ is useless. Joseph-Louis Lagrange found a way of treating these cases almost like the free ones, adding one unknown for every constraint. That unknown has a concrete meaning: it is the price of the constraint.

## The idea in words {#idea}

::: idea Where the road is level
Walk along a path crossing a hill without passing over the summit. As long as the path cuts the level curves we go up or down. At the highest point of the route the path **grazes** a level curve and for an instant is level. There the gradient is perpendicular to the path.
:::

If the path is described by $g(x,y)=0$, then $\nabla g$ is perpendicular to it too, because the path is a level curve of $g$. Two vectors perpendicular to the same direction, in the plane, lie on the same line: $\nabla f=\lambda\,\nabla g$. That is all there is to it.

A mechanical image helps with the sign and with $\lambda$. A ball slides in a bowl, held by a rail. It stops where the push of the slope is balanced by the rail, which can only press sideways. The force of the rail is $\lambda\nabla g$: the more the constraint opposes the descent, the larger $\lambda$ is.

The analogy has two limits.

- The ball stops at the minima. The gradients are aligned also at the maxima and at certain passing points: the condition produces candidates.
- A rail holds from both sides. Many real constraints, such as “spend at most $60$”, hold from one side only, and may have no effect.

## The guided experiment {#esperimento}

::: previsione Maximum of a linear function on a circle
$f=x+2y$ is an inclined plane. Among the points of the circle of radius $1$, where is $f$ largest?
( ) at $(0,1)$, because $y$ counts more
( ) at $45°$, at $(0.71;\,0.71)$
(x) in the direction $(1,2)$
>>> esito
The gradient of the circle is radial, that of $f$ is $(1,2)$ everywhere. They are aligned when the radius points like $(1,2)$: $(0.447;\,0.894)$, with $f=\sqrt5=2.24$. At $(0,1)$ we would have $2$, at $45°$ $2.12$.
:::

::: laboratorio livelli
{"vista":"vincolo","f":"x+2*y","g":"x^2+y^2-1","curva":["cos(t)","sin(t)"],"t":[0,6.283185307],"x":[-1.9,1.9],"da":0.3,"scelte":[{"nome":"plane and circle","f":"x+2*y","g":"x^2+y^2-1","curva":["cos(t)","sin(t)"],"t":[0,6.283185307],"x":[-1.9,1.9],"da":0.3},{"nome":"rectangle in an ellipse","f":"4*x*y","g":"x^2/4+y^2-1","curva":["2*cos(t)","sin(t)"],"t":[0,1.5707963],"x":[-0.3,2.5],"cy":0.7,"da":0.3},{"nome":"bowl and line","f":"x^2+y^2","g":"x+2*y-3","curva":["t","(3-t)/2"],"t":[-1.5,3],"x":[-2,3.4],"cy":0.9,"da":2.6}]}
---
The orange curve is the constraint, the green one the level of $f$ through the point. Move along the constraint: what do the two curves do at the highest point? What is the angle between the arrows there? On the circle there are two points with aligned gradients: which is the other?
:::

At the maximum the two curves touch without crossing and the angle between the arrows is zero. The second point of the circle is the opposite one, the minimum, with negative $\lambda$. In the ellipse the best rectangle has its vertex at $(1.41;\,0.71)$; on the line the point closest to the origin is $(0.6;\,1.2)$.

## The formalism {#formalismo}

::: legge Lagrange multipliers
Let $f$ and $g$ be smooth. If $P$ is a maximum or a minimum of $f$ on the set $g=0$ and $\nabla g(P)\neq\mathbf0$, there is a number $\lambda$ with

$$\nabla f(P)=\lambda\,\nabla g(P),\qquad g(P)=0.$$
:::

::: lettura Two gradients on the same line
{"w":412,"h":224,"items":[{"t":"poly","pts":[[14.4,79.1],[17.5,81.5],[20.8,84.1],[23.4,86.1],[27.2,89.0],[29.4,90.7],[33.5,93.8],[35.5,95.2],[39.9,98.5],[41.7,99.8],[46.3,103.2],[48.0,104.4],[52.7,107.7],[54.5,109.0],[59.1,112.2],[61.1,113.6],[65.4,116.6],[67.8,118.1],[71.8,120.8],[74.6,122.7],[78.2,125.0],[81.7,127.3],[84.6,129.2],[88.9,131.9],[91.0,133.2],[96.2,136.4],[97.3,137.1],[103.7,141.0],[103.8,141.0],[110.1,144.7],[111.6,145.6],[116.5,148.4],[119.6,150.1],[122.9,152.0],[127.9,154.7],[129.2,155.4],[135.6,158.8],[136.5,159.3],[142.0,162.2],[145.4,163.9],[148.4,165.4],[154.6,168.4],[154.8,168.5],[161.1,171.6],[164.3,173.0],[167.5,174.5],[173.9,177.4],[174.4,177.6],[180.3,180.2],[185.1,182.2],[186.7,182.8],[193.0,185.4],[196.4,186.8],[199.4,188.0],[205.8,190.4],[208.4,191.3],[212.2,192.7],[218.6,195.0],[221.4,195.9],[224.9,197.1],[231.3,199.2],[235.5,200.5],[237.7,201.2],[244.1,203.0],[250.5,204.9],[251.2,205.1],[256.8,206.6],[263.2,208.2],[269.2,209.6],[269.6,209.7],[276.0,211.2],[282.4,212.5],[288.7,213.8],[290.9,214.2]],"c":"muted","w":1.6,"parte":"l"},{"t":"poly","pts":[[14.4,36.8],[18.9,40.3],[20.8,41.8],[24.8,44.9],[27.2,46.7],[30.8,49.5],[33.5,51.5],[36.9,54.1],[39.9,56.3],[43.2,58.7],[46.3,60.9],[49.5,63.2],[52.7,65.5],[56.0,67.8],[59.1,69.9],[62.6,72.4],[65.4,74.3],[69.4,77.0],[71.8,78.6],[76.3,81.5],[78.2,82.8],[83.3,86.1],[84.6,86.9],[90.5,90.7],[91.0,90.9],[97.3,94.9],[98.0,95.2],[103.7,98.7],[105.6,99.8],[110.1,102.5],[113.5,104.4],[116.5,106.1],[121.5,109.0],[122.9,109.7],[129.2,113.2],[129.9,113.6],[135.6,116.6],[138.6,118.1],[142.0,119.9],[147.5,122.7],[148.4,123.1],[154.8,126.3],[156.9,127.3],[161.1,129.3],[166.6,131.9],[167.5,132.3],[173.9,135.1],[176.9,136.4],[180.3,137.9],[186.7,140.6],[187.6,141.0],[193.0,143.2],[199.1,145.6],[199.4,145.7],[205.8,148.1],[211.3,150.1],[212.2,150.5],[218.6,152.7],[224.5,154.7],[224.9,154.9],[231.3,156.9],[237.7,158.9],[239.0,159.3],[244.1,160.8],[250.5,162.6],[255.2,163.9],[256.8,164.3],[263.2,165.9],[269.6,167.5],[273.9,168.4],[276.0,168.9],[282.4,170.3],[288.7,171.6],[295.1,172.7],[296.8,173.0],[301.5,173.8],[307.9,174.8],[314.3,175.7],[320.6,176.6],[327.0,177.3],[330.0,177.6],[333.4,177.9],[339.8,178.5],[346.2,179.0],[352.5,179.4],[358.9,179.6],[365.3,179.8],[371.7,180.0],[378.1,180.0],[384.4,179.9],[390.8,179.8],[397.2,179.5]],"c":"muted","w":1.6,"parte":"l"},{"t":"poly","pts":[[38.4,12.9],[39.9,14.0],[44.6,17.5],[46.3,18.7],[51.0,22.0],[52.7,23.2],[57.5,26.6],[59.1,27.7],[64.2,31.2],[65.4,32.1],[70.9,35.8],[71.8,36.4],[77.9,40.3],[78.2,40.6],[84.6,44.7],[85.0,44.9],[91.0,48.7],[92.3,49.5],[97.3,52.6],[99.7,54.1],[103.7,56.5],[107.4,58.7],[110.1,60.2],[115.3,63.2],[116.5,63.9],[122.9,67.5],[123.5,67.8],[129.2,71.0],[131.9,72.4],[135.6,74.4],[140.6,77.0],[142.0,77.7],[148.4,80.9],[149.7,81.5],[154.8,84.0],[159.1,86.1],[161.1,87.1],[167.5,90.0],[169.0,90.7],[173.9,92.9],[179.3,95.2],[180.3,95.7],[186.7,98.4],[190.2,99.8],[193.0,101.0],[199.4,103.5],[201.9,104.4],[205.8,105.9],[212.2,108.2],[214.3,109.0],[218.6,110.5],[224.9,112.6],[227.8,113.6],[231.3,114.7],[237.7,116.7],[242.6,118.1],[244.1,118.6],[250.5,120.4],[256.8,122.1],[259.3,122.7],[263.2,123.7],[269.6,125.2],[276.0,126.7],[278.7,127.3],[282.4,128.0],[288.7,129.3],[295.1,130.5],[301.5,131.6],[303.2,131.9],[307.9,132.6],[314.3,133.5],[320.6,134.3],[327.0,135.1],[333.4,135.7],[339.8,136.3],[342.0,136.4],[346.2,136.7],[352.5,137.1],[358.9,137.4],[365.3,137.6],[371.7,137.7],[378.1,137.7],[384.4,137.7],[390.8,137.5],[397.2,137.3]],"c":"muted","w":1.6,"parte":"l"},{"t":"poly","pts":[[172.1,12.9],[173.9,13.7],[180.3,16.5],[182.7,17.5],[186.7,19.2],[193.0,21.8],[193.8,22.0],[199.4,24.3],[205.6,26.6],[205.8,26.7],[212.2,29.0],[218.3,31.2],[218.6,31.3],[224.9,33.4],[231.3,35.5],[232.2,35.8],[237.7,37.5],[244.1,39.4],[247.6,40.3],[250.5,41.2],[256.8,42.9],[263.2,44.5],[265.0,44.9],[269.6,46.0],[276.0,47.5],[282.4,48.8],[285.7,49.5],[288.7,50.1],[295.1,51.3],[301.5,52.4],[307.9,53.4],[312.7,54.1],[314.3,54.3],[320.6,55.1],[327.0,55.9],[333.4,56.5],[339.8,57.1],[346.2,57.5],[352.5,57.9],[358.9,58.2],[365.3,58.4],[371.7,58.5],[378.1,58.5],[384.4,58.5],[390.8,58.3],[397.2,58.1]],"c":"muted","w":1.6,"parte":"l"},{"t":"poly","pts":[[101.5,12.9],[103.7,14.2],[109.2,17.5],[110.1,18.0],[116.5,21.7],[117.2,22.0],[122.9,25.2],[125.4,26.6],[129.2,28.7],[133.9,31.2],[135.6,32.1],[142.0,35.4],[142.7,35.8],[148.4,38.7],[151.8,40.3],[154.8,41.8],[161.1,44.8],[161.3,44.9],[167.5,47.8],[171.3,49.5],[173.9,50.7],[180.3,53.4],[181.8,54.1],[186.7,56.1],[192.9,58.7],[193.0,58.7],[199.4,61.2],[204.7,63.2],[205.8,63.7],[212.2,66.0],[217.3,67.8],[218.6,68.2],[224.9,70.4],[231.1,72.4],[231.3,72.5],[237.7,74.4],[244.1,76.3],[246.3,77.0],[250.5,78.1],[256.8,79.8],[263.2,81.5],[263.5,81.5],[269.6,83.0],[276.0,84.4],[282.4,85.8],[283.8,86.1],[288.7,87.1],[295.1,88.3],[301.5,89.3],[307.9,90.3],[310.2,90.7],[314.3,91.3],[320.6,92.1],[327.0,92.8],[333.4,93.5],[339.8,94.0],[346.2,94.5],[352.5,94.9],[358.9,95.2],[361.6,95.2],[365.3,95.4],[371.7,95.5],[378.1,95.5],[384.4,95.4],[390.8,95.3],[391.8,95.2],[397.2,95.0]],"c":"force3","w":3,"parte":"l"},{"t":"poly","pts":[[24.3,194.4],[29.9,186.0],[35.5,177.9],[41.1,170.0],[46.7,162.4],[52.4,155.1],[58.0,148.1],[63.6,141.4],[69.2,134.9],[74.8,128.8],[80.4,122.9],[86.0,117.3],[91.6,112.0],[97.2,107.0],[102.8,102.3],[108.5,97.9],[114.1,93.7],[119.7,89.9],[125.3,86.3],[130.9,83.0],[136.5,80.0],[142.1,77.3],[147.7,74.9],[153.3,72.7],[158.9,70.8],[164.5,69.3],[170.2,68.0],[175.8,67.0],[181.4,66.3],[187.0,65.8],[192.6,65.7],[198.2,65.8],[203.8,66.3],[209.4,67.0],[215.0,68.0],[220.7,69.3],[226.3,70.8],[231.9,72.7],[237.5,74.9],[243.1,77.3],[248.7,80.0],[254.3,83.0],[259.9,86.3],[265.5,89.9],[271.1,93.7],[276.8,97.9],[282.4,102.3],[288.0,107.0],[293.6,112.0],[299.2,117.3],[304.8,122.9],[310.4,128.8],[316.0,134.9],[321.6,141.4],[327.2,148.1],[332.8,155.1],[338.5,162.4],[344.1,170.0],[349.7,177.9],[355.3,186.0],[360.9,194.4]],"c":"force2","w":3.6,"parte":"v"},{"t":"arrow","p":[228.2,71.5,246.9,13.7],"c":"force","w":4,"parte":"f"},{"t":"arrow","p":[228.2,71.5,238.8,38.8],"c":"accent","w":4,"parte":"g"},{"t":"circle","p":[228.2,71.5,6],"c":"accent"},{"t":"text","p":[268.9,19.7],"s":"∇f","size":19,"c":"force","parte":"f"},{"t":"text","p":[212.8,44.8],"s":"∇g","size":19,"c":"accent","parte":"g"},{"t":"text","p":[87.4,169.5],"s":"g = 0","size":16,"c":"force2","parte":"v"}]}
---
$$\parte{f}{\nabla f}=\lambda\,\parte{g}{\nabla g}\qquad\parte{v}{g(x,y)=0}\qquad\parte{l}{f(x,y)=c}$$

[v] $g(x,y)=0$ : the constraint: the road on which we may stay
[l] $f(x,y)=c$ : the highest level the road manages to touch
[f] $\nabla f$ : where $f$ would like to go
[g] $\nabla g$ : perpendicular to the road: aligned with $\nabla f$ only at the candidate points
:::

With two variables they are three equations in three unknowns, $x$, $y$, $\lambda$. A compact way of remembering them: build the **Lagrangian** $\mathcal L(x,y,\lambda)=f-\lambda g$ and look for its free critical points. With more constraints we add one multiplier for each: $\nabla f=\lambda_1\nabla g_1+\lambda_2\nabla g_2$.

The procedure is short.

1. Write the constraint as $g=0$ and calculate the two gradients.
2. Eliminate $\lambda$, usually by dividing or equating the two expressions that give it.
3. Solve together with the constraint. Add the points with $\nabla g=\mathbf0$ and any end points of the curve.
4. Compare the values of $f$. If the set $g=0$ is closed and bounded, Weierstrass guarantees that the largest is the maximum.

::: legge Interpretation of the multiplier
If the constraint is $g(x,y)=c$ and $V(c)$ is the optimal value, then $V'(c)=\lambda$: relaxing the constraint by one unit improves the result by about $\lambda$.
:::

**Constraints with an inequality.** For $g\le c$ there are two cases. The free minimum falls in the allowed zone: the constraint is inactive, $\lambda=0$, and we proceed as if it were missing. Or it falls outside: the constrained minimum lies on the border, and we use Lagrange. This is summed up by $\lambda\,(g-c)=0$: either the constraint is active, or its price is zero.

| Situation | $\lambda$ | What to do |
|---|---|---|
| active constraint | non-zero | relaxing it improves the result |
| inactive constraint | zero | relaxing it is useless |

::: approfondimento Multipliers and constraint forces
Lagrange introduced the multipliers in the *Analytical Mechanics* of 1788, a book that boasted of having no figures: mechanics reduced to algebra. The problem was a body forced to move on a surface or tied to a string. The equations of free motion must be corrected with a force nobody knows in advance, the reaction of the constraint. Lagrange inserted it as an unknown multiplied by the gradient of the constraint, and by solving found both the motion and the force. The multiplier of a pendulum is the tension of the string. A century and a half later, in the years of the Second World War, Leonid Kantorovich in the Soviet Union and Tjalling Koopmans in the United States met the same numbers again while organising plywood factories and ship cargoes: they said how much one more hour of machine or one more hold is worth. In 1975 they received together the Nobel prize in economics.
:::

## The proofs {#dimostrazione}

**Lagrange's condition.** Since $\nabla g(P)\neq\mathbf0$, the implicit function theorem says that near $P$ the set $g=0$ is a smooth curve $\mathbf r(t)$ with $\mathbf r(0)=P$ and $\mathbf r'(0)\neq\mathbf0$. The function $f(\mathbf r(t))$ has an extremum at $t=0$, hence

$$0=\frac d{dt}f(\mathbf r(t))\Big|_{t=0}=\nabla f(P)\cdot\mathbf r'(0).$$

Also $g(\mathbf r(t))=0$ for every $t$, hence $\nabla g(P)\cdot\mathbf r'(0)=0$. In the plane the vectors perpendicular to $\mathbf r'(0)$ form a line, and $\nabla g(P)$ spans it. $\square$

**The meaning of λ.** Let $\mathbf p(c)$ be the optimal point with constraint $g=c$, and $V(c)=f(\mathbf p(c))$. By the chain rule $V'=\nabla f\cdot\mathbf p'=\lambda\,\nabla g\cdot\mathbf p'$. Differentiating $g(\mathbf p(c))=c$ we have $\nabla g\cdot\mathbf p'=1$, hence $V'(c)=\lambda$. $\square$

## Worked examples {#esempi}

::: esempio Optimal allocation of an expenditure
Make $U=x^{0.6}y^{0.4}$ largest with $3x+2y=60$.

**The gradients.** $U_x=0.6\,\tfrac Ux=3\lambda$, $U_y=0.4\,\tfrac Uy=2\lambda$.

**Eliminating λ.** $3x=0.6\,\tfrac U\lambda$ and $2y=0.4\,\tfrac U\lambda$: the spending on the two goods is as $0.6$ to $0.4$. Hence $36$ euros for the first and $24$ for the second: $x=12$, $y=12$.

**One more euro.** $\lambda=\tfrac U{60}=\tfrac{12}{60}=0.2$. Redoing the calculation with $61$ euros $U$ goes from $12$ to $12.2$: exactly what $\lambda$ promised.
:::

::: esempio Minimum-variance portfolio
Two independent securities have variance $0.04$ and $0.01$. How should a capital be divided, $x+y=1$, to have the least risk?

**The function.** $V=0.04x^2+0.01y^2$.

**Lagrange.** $0.08x=\lambda$, $0.02y=\lambda$: $y=4x$, hence $x=0.2$, $y=0.8$.

**The result.** $V=0.008$, less than the calmer security alone. The shares are inversely proportional to the variances, the same rule with which two measurements of different precision are combined.
:::

::: esempio Active and inactive constraint
Minimise $f=(x-3)^2+(y-2)^2$ with $x+y\le c$, for $c=6$ and for $c=3$.

**$c=6$.** The free minimum is $(3,2)$, with sum $5\le6$: allowed. The constraint is inactive.

**$c=3$.** $(3,2)$ is forbidden. On the border $2(x-3)=\lambda$, $2(y-2)=\lambda$: $x-3=y-2$, and with $x+y=3$ we have $(2,1)$, $f=2$, $\lambda=-2$.

**The sign.** Raising $c$ a little the minimum falls by $2$ per unit: relaxing a limit can only help.
:::

The program checks the price of the constraint for the first question, solving the problem with different budgets without using $\lambda$.

```python The value of one euro
def best(budget):
    U = lambda x: x**0.6 * ((budget - 3 * x) / 2) ** 0.4
    a, b = 0.0, budget / 3
    while b - a > 1e-10:
        m, n = a + (b - a) / 3, b - (b - a) / 3
        a, b = (m, b) if U(m) < U(n) else (a, n)
    x = (a + b) / 2
    return x, (budget - 3 * x) / 2, U(x)

for budget in (30, 60, 90):
    x, y, u = best(budget)
    price = (best(budget + 0.01)[2] - u) / 0.01
    print(f"{budget} €: x = {x:.3f}, y = {y:.3f}, U = {u:.3f}, one more euro is worth {price:.4f}")
>>> uscita
30 €: x = 6.000, y = 6.000, U = 6.000, one more euro is worth 0.2000
60 €: x = 12.000, y = 12.000, U = 12.000, one more euro is worth 0.2000
90 €: x = 18.000, y = 18.000, U = 18.000, one more euro is worth 0.2000
```

With this function the value of one more euro is the same at every budget, because doubling everything doubles $U$ too.

## Common mistakes {#errori}

::: errore Constraint omitted from the system
$\nabla f=\lambda\nabla g$ alone gives a curve of points. The equation $g=0$ chooses some of them, and is part of the system.
:::

::: errore Division by a possibly zero quantity
From $2x=2\lambda x$ we get $\lambda=1$ **or** $x=0$. Cancelling $x$ eliminates half of the candidates, often the right half.
:::

::: errore Free Hessian applied to the constrained problem
The Hessian of $f$ looks at all directions, and on the constraint only some are allowed. $xy$ has a saddle at the origin, and on $x+y=10$ has a maximum at $(5,5)$. To decide we compare the values.
:::

## Exercises {#esercizi}

::: esercizio Three-sided enclosure with multipliers [base]
With $40$ metres of netting we fence a rectangle on three sides, the fourth is the river: $x+2y=40$. Find the largest area and the value of one more metre of netting.
>>> soluzione
**Lagrange.** $A=xy$: $y=\lambda$, $x=2\lambda$.
---
**The constraint.** $2\lambda+2\lambda=40$, $\lambda=10$: $x=20$, $y=10$, area $200$.
---
**One more metre.** It is worth about $10$ m². With $41$ metres the area is $\tfrac{41^2}8=210.1$.
:::

::: esercizio Distance from a point to a plane [base]
Find the point of the plane $x+2y+2z=9$ closest to the origin.
>>> soluzione
**The function.** It pays to minimise $f=x^2+y^2+z^2$, the square of the distance.
---
**Lagrange.** $2x=\lambda$, $2y=2\lambda$, $2z=2\lambda$: $(x,y,z)=\tfrac\lambda2(1,2,2)$.
---
**The point.** $\tfrac\lambda2\cdot9=9$: $(1,2,2)$, at distance $3$. The direction is that of the normal, as expected.
:::

::: esercizio Quadratic form on the unit circle [medio]
Find maximum and minimum of $f=x^2+4xy+y^2$ on the circle $x^2+y^2=1$. What are the values of $\lambda$?
>>> soluzione
**The system.** $2x+4y=2\lambda x$, $4x+2y=2\lambda y$, that is $\begin{pmatrix}1&2\\2&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\lambda\begin{pmatrix}x\\y\end{pmatrix}$.
---
**The surprise.** It is the eigenvector equation: $\lambda=3$ with $(1,1)/\sqrt2$, $\lambda=-1$ with $(1,-1)/\sqrt2$.
---
**The values.** There $f=\lambda$: maximum $3$, minimum $-1$. The eigenvalues of a symmetric matrix are the extreme values of its form on the circle, and this is how one proves that they exist.
:::

::: esercizio Parcel of maximum volume [medio]
A courier accepts parcels in which length plus girth, $x+2y+2z$, is at most $300$ cm. Which box has the largest volume?
>>> soluzione
**The constraint is active.** A larger box holds more, hence $x+2y+2z=300$.
---
**Lagrange on $xyz$.** $yz=\lambda$, $xz=2\lambda$, $xy=2\lambda$: $x=2y=2z$.
---
**The shape.** $x=100$, $y=z=50$: $250$ litres. The three terms of the constraint come out equal, as always happens when a product is maximised with a fixed sum.
:::

::: esercizio Maximum entropy principle [avanzato]
Among the probabilities $p_1,\dots,p_n$ with $\sum p_i=1$ find the one with the largest entropy $H=-\sum p_i\ln p_i$. What form does it take if the mean $\sum p_ix_i=\mu$ is fixed too?
>>> soluzione
**One constraint.** $-\ln p_i-1=\lambda$ for every $i$: all the $p_i$ are equal, $p_i=\tfrac1n$. Without other information we distribute in equal parts.
---
**Two constraints.** $-\ln p_i-1=\lambda+\beta x_i$, hence $p_i=\tfrac1Ze^{-\beta x_i}$, with $Z$ normalising.
---
**Where we meet it.** If the $x_i$ are energies it is Boltzmann's distribution, and the multiplier $\beta$ is the inverse of the temperature. The same formula is the last layer of a classifier, where it is called softmax.
:::

## Did you get it? {#domande}

::: domanda Tangency to the level curves
At a point of the constraint the level curve of $f$ crosses it at an angle of $30°$. That point:
( ) Is a constrained maximum. | By crossing, on one side $f$ grows and on the other it falls.
(x) Can be discarded. | At a constrained extremum the two curves are tangent.
( ) Is an extremum if $\nabla f$ is large. | What counts is the direction of the gradient relative to the constraint.
:::

::: domanda Meaning of a zero multiplier
In a production plan the multiplier of the constraint on lathe hours is zero. What is it best to do?
( ) Buy more lathe hours. | Their value, for the moment, is nil.
( ) Stop using the lathe. | It is needed as much as it is needed: it is the surplus that is superfluous.
(x) Look for another bottleneck. | The lathe is already in surplus, and what holds back is a constraint with a non-zero multiplier.
:::

::: domanda Number of equations of the system
We look for the minimum of a function of $5$ variables with $2$ equality constraints. Lagrange's system has:
( ) $5$ equations in $5$ unknowns. | The multipliers and the constraints are missing.
(x) $7$ equations in $7$ unknowns. | Five from the gradient, two from the constraints; five variables and two multipliers.
( ) $3$ equations in $3$ unknowns. | That would happen by solving the constraints for two variables, when possible.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- At a constrained extremum the gradients of $f$ and $g$ are parallel: $\nabla f=\lambda\nabla g$.
- The system includes the constraint; then the values are compared.
- $\lambda$ is how much the result improves on relaxing the constraint by one unit.
- An inequality constraint is active, or has zero price.
:::

**Before this lesson**: [Sufficient conditions and convexity](unit:ottimizzazione-libera-e-vincolata-2).

**After this lesson**: [Gradient descent and conditioning](unit:ottimizzazione-libera-e-vincolata-4).

**Further reading**: S. Boyd and L. Vandenberghe, *Convex Optimization*, chapter 5; E. T. Jaynes, *Information Theory and Statistical Mechanics*, 1957.
