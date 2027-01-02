---
unit: integrali-multipli-3
titolo: Change of variables
sottotitolo: What a cell is worth when the grid bends, and the area under the bell
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Volume under a radial function
A sprinkler wets a field equally in every direction: at distance $r$ it gives $e^{-r^2}$ centimetres of water. How much comes out in all? In $x$ and $y$ we have to integrate $e^{-x^2-y^2}$, and no antiderivative helps. And yet the drawing is made of circles: can a grid of squares really be the right choice?
:::

Describing a disc with $x$ and $y$ forces square roots into the limits. With distance and angle the same disc is a rectangle: $0\le r\le R$, $0\le\theta\le2\pi$. There is a single price to pay. The cells of the new grid have different areas, and we need to know what they are worth.

## The idea in words {#idea}

::: idea A squared rubber sheet
Take a squared rubber sheet with coordinates $u$ and $v$, and lay it on the plane pulling and bending it. Every small square arrives with a different area. To add up correctly a quantity spread over the plane, the contribution of every small square must be multiplied by how much it has been **stretched** right there.
:::

How much it has been stretched is told by a determinant. Close up every smooth map resembles a linear map, that of the partial derivatives, and a linear map multiplies all areas by the absolute value of its determinant. The novelty is that here the determinant changes from point to point.

For polar coordinates it can be seen even by eye. A cell of width $dr$ and opening $d\theta$ is almost a rectangle: one side is $dr$, the other is the arc $r\,d\theta$, which grows with the distance from the centre. The area is $r\,dr\,d\theta$.

The analogy of the rubber sheet has two limits.

- The sheet must cover the region just once. If $\theta$ runs from $0$ to $4\pi$ the disc is covered twice, and the result doubles.
- At some points the rubber may tear or collapse. In polar coordinates the whole side $r=0$ ends up at the origin: it is a single point, without area, and the integral does not notice.

## The guided experiment {#esperimento}

::: previsione Area of two polar cells
Two polar cells have the same $dr=0.4$ and $d\theta=30°$. One is centred at distance $0.2$, the other at distance $1.8$. The second is larger by a factor of:
( ) $3$
(x) $9$
( ) $81$
>>> esito
The area is $r\,dr\,d\theta$: it grows in proportion to $r$, and $\tfrac{1.8}{0.2}=9$. A factor of $81$ would come from enlarging the cell in both directions; here the width $dr$ stays the same.
:::

::: laboratorio doppi
{"vista":"cambio","scelte":[{"nome":"polar","mappa":["u*cos(v)","u*sin(v)"],"nomi":["r","θ"],"u":[0,2],"v":[0,6.283185307],"x":[-2.2,2.2],"cy":0,"nu":5,"nv":12,"cella":[3,1],"tex":"x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad |\\det J|=r"},{"nome":"a sideways push","mappa":["u+v/2","v"],"nomi":["u","v"],"u":[0,2],"v":[0,2],"x":[-0.4,3.4],"cy":1,"nu":5,"nv":5,"cella":[2,2],"tex":"x=u+\\tfrac v2,\\quad y=v,\\quad |\\det J|=1"},{"nome":"an ellipse","mappa":["2*u*cos(v)","u*sin(v)"],"nomi":["r","θ"],"u":[0,1],"v":[0,6.283185307],"x":[-2.2,2.2],"cy":0,"nu":4,"nv":12,"cella":[2,1],"tex":"x=2r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad |\\det J|=2r"},{"nome":"a grid of parabolas","mappa":["u^2-v^2","2*u*v"],"nomi":["u","v"],"u":[0,1.2],"v":[0,1.2],"x":[-1.6,1.6],"cy":1.4,"nu":6,"nv":6,"cella":[4,2],"tex":"x=u^2-v^2,\\quad y=2uv,\\quad |\\det J|=4(u^2+v^2)"}]}
---
Move the cell towards the centre of the disc and away from it: how does the ratio of the areas change? In the sideways push the shape changes, the area does not. With the parabolas shrink the cell and watch the two last numbers come together.
:::

In the polar case and in the ellipse the ratio always coincides with the determinant taken at the centre of the cell. With the parabolas a large cell gives a slightly different number, because the determinant changes inside it: the formula speaks of very tiny cells.

## The formalism {#formalismo}

::: legge Change of variables
Let $x=X(u,v)$, $y=Y(u,v)$ be a smooth map carrying $S$ onto $D$ just once. With

$$J=\begin{pmatrix}X_u&X_v\\Y_u&Y_v\end{pmatrix},\qquad\iint_Df(x,y)\,dx\,dy=\iint_Sf\big(X(u,v),Y(u,v)\big)\,|\det J|\,du\,dv.$$

The map may collapse or overlap on a set of zero area, such as a border.
:::

::: lettura The polar cell
{"w":412,"h":242,"items":[{"t":"line","p":[46,214,388,214],"c":"muted","w":1.4},{"t":"poly","pts":[[134.0,214.0],[134.0,211.8],[133.9,209.7],[133.8,207.5],[133.6,205.4],[133.3,203.2],[133.1,201.1],[132.7,199.0],[132.3,196.9],[131.9,194.8],[131.4,192.7],[130.8,190.6],[130.2,188.5],[129.6,186.4],[128.9,184.4],[128.1,182.4],[127.3,180.4],[126.5,178.4],[125.6,176.4],[124.6,174.5],[123.6,172.6],[122.6,170.7],[121.5,168.8],[120.4,167.0],[119.2,165.2],[118.0,163.4],[116.7,161.7],[115.4,159.9],[114.1,158.3],[112.7,156.6],[111.3,155.0],[109.8,153.4],[108.3,151.9],[106.8,150.4],[105.2,148.9],[103.6,147.5],[101.9,146.1],[100.3,144.7],[98.5,143.4],[96.8,142.1],[95.0,140.9]],"c":"muted","w":1.3},{"t":"poly","pts":[[222.0,214.0],[221.9,209.7],[221.8,205.4],[221.5,201.1],[221.2,196.8],[220.7,192.5],[220.1,188.2],[219.4,184.0],[218.6,179.7],[217.7,175.5],[216.7,171.3],[215.6,167.1],[214.4,163.0],[213.1,158.9],[211.7,154.8],[210.2,150.8],[208.6,146.8],[207.0,142.8],[205.2,138.9],[203.3,135.0],[201.3,131.2],[199.2,127.4],[197.0,123.7],[194.8,120.0],[192.4,116.4],[190.0,112.8],[187.5,109.3],[184.9,105.9],[182.2,102.5],[179.4,99.2],[176.6,96.0],[173.6,92.8],[170.6,89.7],[167.5,86.7],[164.4,83.8],[161.2,80.9],[157.9,78.1],[154.5,75.4],[151.1,72.8],[147.6,70.3],[144.0,67.8]],"c":"muted","w":1.3},{"t":"poly","pts":[[288.0,214.0],[287.9,208.1],[287.7,202.1],[287.3,196.2],[286.8,190.3],[286.2,184.4],[285.4,178.6],[284.4,172.7],[283.4,166.9],[282.1,161.1],[280.8,155.3],[279.3,149.6],[277.6,143.9],[275.8,138.2],[273.9,132.6],[271.8,127.1],[269.6,121.5],[267.3,116.1],[264.8,110.7],[262.3,105.4],[259.5,100.1],[256.7,94.9],[253.7,89.8],[250.6,84.7],[247.4,79.8],[244.0,74.9],[240.5,70.1],[237.0,65.3],[233.3,60.7],[229.4,56.2],[225.5,51.7],[221.5,47.4],[217.4,43.1],[213.1,39.0],[208.8,34.9],[204.3,31.0],[199.8,27.2],[195.2,23.5],[190.5,19.9],[185.7,16.4],[180.8,13.0]],"c":"muted","w":1.3},{"t":"line","p":[46,214,298.0,101.5],"c":"muted","w":1.3},{"t":"line","p":[46,214,226.1,4.8],"c":"muted","w":1.3},{"t":"poly","pts":[[206.7,142.2],[205.1,138.7],[203.4,135.2],[201.6,131.8],[199.8,128.4],[197.9,125.0],[195.9,121.7],[193.8,118.4],[191.7,115.2],[189.4,112.0],[187.2,108.9],[184.8,105.8],[182.4,102.8],[179.9,99.8],[177.4,96.9],[174.8,94.0],[172.1,91.2],[169.4,88.5],[166.6,85.8],[163.7,83.2],[160.8,80.6],[203.9,30.6],[207.9,34.1],[211.8,37.7],[215.6,41.4],[219.4,45.2],[223.1,49.0],[226.7,53.0],[230.2,57.0],[233.6,61.1],[236.9,65.2],[240.1,69.5],[243.2,73.8],[246.3,78.2],[249.2,82.6],[252.1,87.1],[254.8,91.7],[257.4,96.3],[260.0,101.0],[262.4,105.7],[264.7,110.5],[267.0,115.3]],"close":true,"c":"force3","w":2},{"t":"poly","pts":[[206.7,142.2],[205.1,138.7],[203.4,135.2],[201.6,131.8],[199.8,128.4],[197.9,125.0],[195.9,121.7],[193.8,118.4],[191.7,115.2],[189.4,112.0],[187.2,108.9],[184.8,105.8],[182.4,102.8],[179.9,99.8],[177.4,96.9],[174.8,94.0],[172.1,91.2],[169.4,88.5],[166.6,85.8],[163.7,83.2],[160.8,80.6]],"c":"force","w":4.5,"parte":"a"},{"t":"line","p":[206.7,142.2,267.0,115.3],"c":"force2","w":4.5,"parte":"r"},{"t":"poly","pts":[[93.5,192.8],[92.9,191.5],[92.2,190.2],[91.6,189.0],[90.9,187.7],[90.1,186.5],[89.4,185.3],[88.5,184.1],[87.7,182.9],[86.8,181.8],[85.9,180.7],[85.0,179.6],[84.0,178.6],[83.1,177.5],[82.0,176.5],[81.0,175.5],[79.9,174.6]],"c":"accent","w":2.4},{"t":"text","p":[105.4,169.8],"s":"dθ","c":"accent","size":16},{"t":"text","p":[163.1,126.8],"s":"r dθ","c":"force","size":17,"parte":"a"},{"t":"text","p":[250.8,150.8],"s":"dr","c":"force2","size":17,"parte":"r"},{"t":"text","p":[213.6,89.2],"s":"dA","c":"force3","size":17},{"t":"text","p":[146,234],"s":"r","c":"muted","size":17,"i":true}]}
---
$$dA=\parte{a}{r\,d\theta}\cdot\parte{r}{dr}\qquad\iint_Df\,dA=\iint_Sf(r\cos\theta,r\sin\theta)\;\parte{a}{r}\,dr\,d\theta$$

[r] $dr$ : the thickness of the cell, the same at every distance
[a] $r\,d\theta$ : the arc: for the same angle it grows with $r$
:::

It is the two-dimensional version of substitution. In one variable $dx=g'(u)\,du$, and the derivative says how much a tiny segment is lengthened; here the determinant says how much a tiny square is enlarged. The absolute value is needed because areas stay positive even when the map turns the sheet over.

| Coordinates | Map | Area or volume element |
|---|---|---|
| polar | $x=r\cos\theta$, $y=r\sin\theta$ | $r\,dr\,d\theta$ |
| elliptical | $x=ar\cos\theta$, $y=br\sin\theta$ | $ab\,r\,dr\,d\theta$ |
| cylindrical | polar, with $z$ free | $r\,dr\,d\theta\,dz$ |
| spherical | $z=\rho\cos\varphi$, $r=\rho\sin\varphi$ | $\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$ |

Two signs suggest a change. One comes from the region: discs, rings, wedges call for polar coordinates; a parallelogram calls for the combinations giving its sides. The other comes from the integrand: $x^2+y^2$ becomes $r^2$, a function of $x+y$ and $x-y$ asks for those two as variables.

**A check always at hand.** With $f=1$ the formula must give the area of the region. For the disc of radius $R$ in polar coordinates $\int_0^{2\pi}\int_0^Rr\,dr\,d\theta=\pi R^2$; for the ellipse with semi-axes $a$ and $b$, which is the image of the disc of radius one, the factor $ab\,r$ gives $\pi ab$. A wrong determinant is found out in one line. A composition rule holds too: making two changes one after the other the factors multiply, and going back the factor is the inverse, as happens with the determinants of matrices.

::: approfondimento Characterisation of the Gaussian function
The sprinkler trick, made popular by Poisson, looks like a stroke of luck: the product of two equal bells, $e^{-x^2}e^{-y^2}$, depends only on the distance. John Herschel in 1850 and James Clerk Maxwell in 1860 realised that the argument can be turned round. If the horizontal and vertical errors of shots at a target are independent, and if no direction is privileged, then their law **must** be a bell. Maxwell applied the reasoning to the velocities of the molecules of a gas, obtaining the distribution that bears his name without following a single collision. The function that makes the integral easy is the same one that symmetry imposes, and it is symmetry that makes the integral easy.
:::

## The proofs {#dimostrazione}

**A small cell is almost a parallelogram.** Let $Q$ be a small square of side $h$ with a vertex at $(u_0,v_0)$. By the definition of differential, the image of its points is

$$P_0+J\begin{pmatrix}u-u_0\\v-v_0\end{pmatrix}+\text{error},$$

with an error that divided by $h$ tends to zero. The image of $Q$ thus lies between two concentric parallelograms with sides almost equal to $h\,(X_u,Y_u)$ and $h\,(X_v,Y_v)$, and its area is $|\det J|\,h^2$ plus a remainder negligible with respect to $h^2$.

**The sum.** Adding $f$ times the area over all the cells we obtain a Riemann sum of $f\,|\det J|$ on $S$, plus a total remainder equal to the number of cells, about $\tfrac{|S|}{h^2}$, times a quantity negligible with respect to $h^2$: it tends to zero. $\square$

**The area under the bell.** Let $I=\int_{-\infty}^\infty e^{-x^2}dx$. Then

$$I^2=\iint_{\mathbb R^2}e^{-x^2-y^2}\,dA=\int_0^{2\pi}\!\int_0^\infty e^{-r^2}\,r\,dr\,d\theta=2\pi\cdot\tfrac12=\pi.$$

The factor $r$, a gift of the cell, is what was missing to have an antiderivative: $-\tfrac12e^{-r^2}$. Hence $I=\sqrt\pi$. $\square$

## Worked examples {#esempi}

::: esempio Gaussian integral in polar coordinates
With $r$ in metres and $e^{-r^2}$ in centimetres, how much water falls within the first metre, and how much in all?

**Within R.** $2\pi\int_0^Re^{-r^2}r\,dr=\pi\left(1-e^{-R^2}\right)$.

**The numbers.** In all $\pi$ centimetres times square metres, that is $31.4$ litres. Within the first metre $63\%$, $19.9$ litres.
:::

::: esempio Volume under a paraboloid
Find the volume between $z=4-x^2-y^2$ and the plane $z=0$.

**The region.** The roof touches the ground on $x^2+y^2=4$: a disc of radius $2$.

**The calculation.** $\int_0^{2\pi}\int_0^2(4-r^2)\,r\,dr\,d\theta=2\pi\left(8-4\right)=8\pi=25.1$.

**The check.** The cylinder containing it has volume $16\pi$: the dome fills half of it, as Archimedes already knew.
:::

::: esempio Integral over a parallelogram
$D$ is given by $0\le x+y\le2$, $0\le x-y\le1$. Calculate $\iint_D(x+y)^2e^{x-y}\,dA$.

**The variables.** $u=x+y$, $v=x-y$, hence $x=\tfrac{u+v}2$, $y=\tfrac{u-v}2$.

**The determinant.** $J=\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $\det J=-\tfrac12$: the factor is $\tfrac12$.

**The calculation.** $\tfrac12\int_0^2u^2\,du\int_0^1e^v\,dv=\tfrac12\cdot\tfrac83\,(e-1)=2.29$.
:::

The program calculates $\iint(x^2+y^2)\,dA$ over the disc of radius $2$, which is also $8\pi$, with square cells and with polar cells, equal in number.

```python Squares and wedges
from math import pi

f = lambda r2: r2

def squares(n):
    h = 4 / n
    c = [-2 + (k + 0.5) * h for k in range(n)]
    return sum(f(x * x + y * y) for x in c for y in c if x * x + y * y < 4) * h * h

def polar(n):
    dr, dt = 2 / n, 2 * pi / n
    radii = [(k + 0.5) * dr for k in range(n)]
    return sum(f(r * r) * r * dr * dt for r in radii for _ in range(n))

for n in (5, 10, 20, 40):
    q, p = squares(n), polar(n)
    print(f"{n * n:5} cells   square {q - 8 * pi:+.4f}   polar {p - 8 * pi:+.4f}")
>>> uscita
   25 cells   square +2.7201   polar -0.5027
  100 cells   square +0.8769   polar -0.1257
  400 cells   square +0.2849   polar -0.0314
 1600 cells   square +0.2937   polar -0.0079
```

The numbers are the errors. In polar cells the error is divided by four at every doubling, regularly. In the square ones it depends on how the squares cut the border: it falls in jerks, and from $400$ to $1600$ cells it stays put.

## Common mistakes {#errori}

::: errore Omission of the factor $r$
$\int_0^{2\pi}\int_0^2dr\,d\theta=4\pi$ looks like the area of a disc of radius $2$, by chance. With radius $3$ it would give $6\pi$ instead of $9\pi$. The area element is $r\,dr\,d\theta$.
:::

::: errore Determinant of the inverse transformation
With $u=x+y$, $v=x-y$ the determinant of $(u,v)$ with respect to $(x,y)$ is $-2$; the one needed, of $(x,y)$ with respect to $(u,v)$, is its inverse. A quick check: the unit square in $u,v$ corresponds to a smaller area.
:::

::: errore Region not transformed
The limits must be rewritten in the new variables. The square $[0,1]\times[0,1]$ in polar coordinates has an awkward border, $r=\tfrac1{\cos\theta}$: sometimes it is a sign that it was better to stay in $x$ and $y$.
:::

## Exercises {#esercizi}

::: esercizio Integral of $x^2+y^2$ over a disc [base]
Calculate $\iint_D(x^2+y^2)\,dA$ over the disc of radius $3$.
>>> soluzione
**In polar coordinates.** $\int_0^{2\pi}\int_0^3r^2\cdot r\,dr\,d\theta$.
---
**The calculation.** $2\pi\cdot\tfrac{81}4=\tfrac{81\pi}2=127.2$.
:::

::: esercizio Area of an annular sector [base]
Find the area of the region $1\le r\le2$, $0\le\theta\le\tfrac\pi3$.
>>> soluzione
**The calculation.** $\tfrac\pi3\int_1^2r\,dr=\tfrac\pi3\cdot\tfrac32=\tfrac\pi2$.
---
**The check.** The whole ring has area $4\pi-\pi=3\pi$, and the wedge is a sixth of it, because $\tfrac\pi3$ is a sixth of a turn.
:::

::: esercizio Rayleigh distribution [medio]
The horizontal and vertical errors of a shot are independent, each with density $\tfrac1{\sqrt{2\pi}}e^{-x^2/2}$, in centimetres. With what probability do we hit within $1$ cm of the centre? Which circle collects half of the shots?
>>> soluzione
**The joint density.** $\tfrac1{2\pi}e^{-r^2/2}$.
---
**Within R.** $\int_0^Re^{-r^2/2}\,r\,dr=1-e^{-R^2/2}$. For $R=1$ it is $0.393$, less than the probability $0.683$ of staying within $1$ on a single axis.
---
**Half.** $e^{-R^2/2}=\tfrac12$: $R=\sqrt{2\ln2}=1.18$ cm.
:::

::: esercizio Volume of the sphere in polar coordinates [medio]
In polar coordinates the half ball of radius $R$ is the volume under $z=\sqrt{R^2-r^2}$. Find the volume of the ball. Then find it again with spherical coordinates.
>>> soluzione
**With polar coordinates.** $2\cdot2\pi\int_0^R\sqrt{R^2-r^2}\,r\,dr=4\pi\Big[-\tfrac13(R^2-r^2)^{3/2}\Big]_0^R=\tfrac43\pi R^3$.
---
**With spherical coordinates.** $\int_0^{2\pi}d\theta\int_0^\pi\sin\varphi\,d\varphi\int_0^R\rho^2\,d\rho=2\pi\cdot2\cdot\tfrac{R^3}3$.
---
**Worth noticing.** In spherical coordinates the ball is a box, and the integral splits into three factors: the turn, the height, the distance from the centre.
:::

::: esercizio Convergence near a singularity [avanzato]
For which $\alpha$ does $\iint_{r\le1}\dfrac{dA}{r^\alpha}$ converge? Compare with $\int_0^1\tfrac{dx}{x^\alpha}$, and predict what happens in three dimensions.
>>> soluzione
**In polar coordinates.** $2\pi\int_0^1r^{1-\alpha}\,dr$, which converges for $1-\alpha>-1$, that is $\alpha<2$.
---
**The comparison.** In one dimension we need $\alpha<1$. In three the element is $\rho^2d\rho$, and $\alpha<3$ is enough: the more dimensions there are, the less room there is near a point.
---
**The consequence.** The gravitational field of a point mass grows like $\tfrac1{\rho^2}$, and remains integrable: this is why the attraction inside the Earth is finite.
:::

## Did you get it? {#domande}

::: domanda Dependence of the area on the radius
A polar cell with fixed $dr$ and $d\theta$ is moved to twice the distance from the centre. Its area:
( ) Stays the same. | What stays the same is its picture in the $(r,\theta)$ plane.
(x) Doubles. | The arc $r\,d\theta$ doubles, the thickness $dr$ stays.
( ) Becomes four times larger. | That would happen if the thickness doubled too.
:::

::: domanda Absolute value of the determinant
In a change of variables $\det J=-3$ everywhere. In the double integral we must put the factor:
( ) $-3$ | It would give a negative area.
(x) $3$ | The sign says that the map turns the sheet over; areas are multiplied by three.
( ) $\tfrac13$ | It is the factor of the inverse transformation.
:::

::: domanda Gaussian integral on a line
The volume under $e^{-x^2-y^2}$ over the whole plane is $\pi$. The area under $e^{-x^2}$ over the whole line is:
( ) $\tfrac\pi2$ | Dividing by two would suppose that the volume is a sum.
( ) $\pi$ | It is the square of what we are looking for.
(x) $\sqrt\pi$ | The volume is the product of two equal areas.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- On changing variables every cell must be weighted by $|\det J|$, how much the map enlarges areas at that point.
- In polar coordinates $dA=r\,dr\,d\theta$.
- We change in order to simplify the region, the integrand, or both; the limits must be rewritten.
- $\int_{-\infty}^\infty e^{-x^2}dx=\sqrt\pi$, going through the plane.
:::

**Before this lesson**: [Integration over general regions](unit:integrali-multipli-2).

**After this lesson**: [Masses, centroids, probabilities](unit:integrali-multipli-4).

**Further reading**: M. Bramanti, C. D. Pagani and S. Salsa, *Analisi matematica 2*; J. C. Maxwell, *Illustrations of the Dynamical Theory of Gases*, 1860.
