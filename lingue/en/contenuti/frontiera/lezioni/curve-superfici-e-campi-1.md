---
unit: curve-superfici-e-campi-1
titolo: Parametric curves and curvature
sottotitolo: Velocity, distance travelled and how much the path bends
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema A bend taken at ninety kilometres an hour
A car travels along a mountain road at constant speed. The passengers feel a sideways push that changes from bend to bend, and at some points they grab the handle. The road has a formula. Where will the strongest push be felt, and how long is the route?
:::

The graph of a function $y=f(x)$ describes few roads: a hairpin bend comes back, and passes the same $x$ more than once. We need a way of describing a line by **travelling along it**: at every instant $t$ we say where we are. From this description come three quantities that do not depend on the axes: how fast we are moving, how much road we have covered, how much the road bends.

## The idea in words {#idea}

::: idea A point, an arrow, a circle
At every instant the curve gives a point. The **velocity** is the arrow saying where we would go if we carried on straight. The **osculating circle** is the one that follows the road most closely: the steering wheel, held still in that position, would take us all the way round it. The smaller the circle, the more the road bends.
:::

The road covered is obtained from the velocity as usual: in a tiny interval we cover speed times time, and the integral adds up. With a speedometer and a clock the length of a road is measured without looking at its shape.

Acceleration has two jobs. The part **along** the velocity changes the speed, and is that of the pedals. The part **across** it changes the direction, and is that of the steering wheel. At constant speed only the second remains, and it equals speed squared divided by the radius of the circle.

The image of the journey has two limits.

- The same road can be travelled in infinitely many ways: faster, in jerks, backwards. Velocity and acceleration depend on the way, length and curvature do not.
- If at some instant the velocity vanishes, the road can have a cusp, even with smooth formulas. This is why we almost always ask for a non-zero velocity.

## The guided experiment {#esperimento}

::: previsione Where an ellipse bends most
An ellipse has semi-axes $2$ horizontally and $1$ vertically. The curvature at the right-hand tip, $(2,0)$, compared with that at the top, $(0,1)$, is:
( ) twice as large
( ) four times as large
(x) eight times as large
>>> esito
On the right the osculating circle has radius $\tfrac12$, at the top it has radius $4$: curvatures $2$ and $0.25$. Stretching a circle by a factor of two in one direction changes the curvatures much more than the eye suggests.
:::

::: laboratorio campi
{"vista":"curva","curva":["2*cos(t)","sin(t)"],"t":[0,6.283185307],"x":[-2.8,2.8],"cy":0,"da":0.6,"scelte":[{"nome":"ellipse","curva":["2*cos(t)","sin(t)"],"t":[0,6.283185307],"x":[-2.8,2.8],"cy":0,"da":0.6},{"nome":"parabola","curva":["t","t^2"],"t":[-1.6,1.6],"x":[-2.4,2.4],"cy":1,"da":-1},{"nome":"an S bend","curva":["t","t^3/3"],"t":[-1.8,1.8],"x":[-2.6,2.6],"cy":0,"da":-1.4},{"nome":"a point on a wheel","curva":["t-sin(t)","1-cos(t)"],"t":[0,6.283185307],"x":[-0.6,6.9],"cy":1.4,"da":1.5}]}
---
Travel along the ellipse and watch the dashed circle: where is it smallest? In the S bend look for the point where the circle passes to the other side: what is the curvature there? For the point on the wheel take the slider to the start: what does the velocity do when the point touches the ground?
:::

At the centre of the S the curvature is zero and the circle becomes a line: the steering wheel passes through the straight position. The point on the wheel, at the instant it touches the ground, is **at rest**: this is why a wheel rolling without slipping leaves no marks.

## The formalism {#formalismo}

::: definizione Parametric curve
A **curve** is a function $\mathbf r(t)=(x(t),y(t))$, with $a\le t\le b$; in space we add $z(t)$. If the components are differentiable, $\mathbf r'(t)=(x',y')$ is the **velocity**, $|\mathbf r'(t)|$ the **speed**, $\mathbf r''(t)$ the **acceleration**. The curve is **regular** if $\mathbf r'\neq\mathbf0$.
:::

::: legge Length and curvature
The road covered between $a$ and $b$ is

$$L=\int_a^b|\mathbf r'(t)|\,dt=\int_a^b\sqrt{x'^2+y'^2}\,dt.$$

The **curvature** of a regular plane curve is

$$\kappa=\frac{x'y''-y'x''}{\left(x'^2+y'^2\right)^{3/2}},$$

positive when turning left. The osculating circle has radius $R=\tfrac1{|\kappa|}$.
:::

::: lettura What the traveller feels
{"w":412,"h":236,"items":[{"t":"poly","pts":[[24.8,90.4],[25.3,92.7],[25.9,95.1],[26.5,97.5],[27.2,99.8],[27.8,102.2],[28.6,104.5],[29.3,106.8],[30.1,109.1],[31.0,111.4],[31.8,113.7],[32.8,116.0],[33.7,118.2],[34.7,120.5],[35.7,122.7],[36.8,124.9],[37.9,127.1],[39.0,129.2],[40.2,131.4],[41.4,133.5],[42.6,135.6],[43.9,137.7],[45.2,139.7],[46.6,141.8],[47.9,143.8],[49.4,145.8],[50.8,147.8],[52.3,149.7],[53.8,151.6],[55.3,153.5],[56.9,155.4],[58.5,157.2],[60.1,159.0],[61.8,160.8],[63.5,162.6],[65.2,164.3],[67.0,166.0],[68.8,167.7],[70.6,169.3],[72.4,171.0],[74.3,172.5],[76.2,174.1],[78.1,175.6],[80.0,177.1],[82.0,178.5],[84.0,180.0],[86.0,181.4],[88.0,182.7],[90.1,184.0],[92.1,185.3],[94.2,186.6],[96.3,187.8],[98.5,189.0],[100.6,190.1],[102.8,191.2],[105.0,192.3],[107.2,193.3],[109.5,194.3],[111.7,195.3],[114.0,196.2],[116.2,197.1],[118.5,197.9],[120.8,198.7],[123.2,199.5],[125.5,200.2],[127.8,200.9],[130.2,201.6],[132.6,202.2],[134.9,202.8],[137.3,203.3],[139.7,203.8],[142.1,204.3],[144.5,204.7],[146.9,205.1],[149.3,205.4],[151.8,205.7],[154.2,205.9],[156.6,206.2],[159.1,206.3],[161.5,206.5],[163.9,206.6],[166.4,206.6],[168.8,206.6],[171.3,206.6],[173.7,206.5],[176.2,206.4],[178.6,206.2],[181.0,206.1],[183.5,205.8],[185.9,205.5],[188.3,205.2],[190.7,204.9],[193.1,204.5],[195.5,204.0],[197.9,203.6],[200.3,203.1],[202.7,202.5],[205.1,201.9],[207.4,201.3],[209.8,200.6],[212.1,199.9],[214.4,199.1],[216.8,198.3],[219.1,197.5],[221.3,196.7],[223.6,195.8],[225.9,194.8],[228.1,193.8],[230.3,192.8],[232.5,191.8],[234.7,190.7],[236.9,189.5],[239.0,188.4],[241.2,187.2],[243.3,186.0],[245.4,184.7],[247.4,183.4],[249.5,182.0],[251.5,180.7],[253.5,179.3],[255.5,177.8],[257.4,176.4],[259.3,174.9],[261.2,173.3],[263.1,171.8],[265.0,170.2],[266.8,168.5],[268.6,166.9],[270.3,165.2],[272.1,163.5],[273.8,161.7],[275.5,160.0],[277.1,158.2],[278.7,156.3],[280.3,154.5],[281.9,152.6],[283.4,150.7],[284.9,148.7],[286.4,146.8],[287.8,144.8],[289.2,142.8],[290.6,140.8],[291.9,138.7],[293.2,136.7],[294.4,134.6],[295.7,132.4],[296.9,130.3],[298.0,128.2],[299.1,126.0],[300.2,123.8],[301.2,121.6],[302.3,119.4],[303.2,117.1],[304.2,114.9],[305.1,112.6],[305.9,110.3],[306.7,108.0],[307.5,105.7],[308.2,103.4],[309.0,101.0],[309.6,98.7],[310.2,96.3],[310.8,93.9],[311.4,91.6],[311.9,89.2],[312.3,86.8],[312.8,84.4],[313.1,81.9],[313.5,79.5],[313.8,77.1],[314.1,74.7],[314.3,72.2],[314.5,69.8],[314.6,67.4],[314.7,64.9],[314.8,62.5],[314.8,60.0],[314.8,57.6],[314.7,55.2],[314.6,52.7],[314.5,50.3],[314.3,47.8],[314.1,45.4],[313.8,43.0],[313.5,40.6],[313.1,38.1],[312.8,35.7],[312.3,33.3],[311.9,30.9],[311.4,28.5],[310.8,26.2],[310.2,23.8],[309.6,21.4],[309.0,19.1],[308.2,16.7],[307.5,14.4],[306.7,12.1]],"c":"force3","w":2,"dash":true},{"t":"poly","pts":[[50.6,16.5],[55.8,28.4],[61.1,39.9],[66.3,51.0],[71.6,61.7],[76.8,71.9],[82.0,81.8],[87.3,91.3],[92.5,100.3],[97.8,108.9],[103.0,117.2],[108.3,125.0],[113.5,132.4],[118.7,139.4],[124.0,146.0],[129.2,152.2],[134.5,158.0],[139.7,163.3],[144.9,168.3],[150.2,172.9],[155.4,177.0],[160.7,180.7],[165.9,184.1],[171.2,187.0],[176.4,189.5],[181.6,191.6],[186.9,193.3],[192.1,194.6],[197.4,195.4],[202.6,195.9],[207.8,196.0],[213.1,195.6],[218.3,194.9],[223.6,193.7],[228.8,192.1],[234.1,190.1],[239.3,187.8],[244.5,185.0],[249.8,181.8],[255.0,178.1],[260.3,174.1],[265.5,169.7],[270.8,164.8],[276.0,159.6],[281.2,153.9],[286.5,147.9],[291.7,141.4],[297.0,134.5],[302.2,127.2],[307.4,119.5],[312.7,111.4],[317.9,102.9],[323.2,94.0],[328.4,84.6],[333.6,74.9],[338.9,64.7],[344.1,54.2],[349.4,43.2],[354.6,31.8],[359.9,20.1],[365.1,7.9]],"c":"ax","w":3.4},{"t":"line","p":[261.5,173.1,168.2,60.0],"c":"force3","w":1.6,"dash":true},{"t":"circle","p":[168.2,60.0,4],"c":"force3"},{"t":"arrow","p":[261.5,173.1,338.6,109.5],"c":"force2","w":3.4,"parte":"v"},{"t":"arrow","p":[261.5,173.1,296.9,143.9],"c":"accent","w":4.6,"parte":"t"},{"t":"arrow","p":[261.5,173.1,219.1,121.7],"c":"force","w":4,"parte":"n"},{"t":"circle","p":[261.5,173.1,6],"c":"ax"},{"t":"text","p":[352.6,107.5],"s":"v","size":19,"c":"force2","v":true,"parte":"v"},{"t":"text","p":[312.9,155.9],"s":"T","size":17,"c":"accent","v":true,"parte":"t"},{"t":"text","p":[235.1,121.7],"s":"N","size":17,"c":"force","v":true,"parte":"n"},{"t":"text","p":[160.2,86.0],"s":"R","size":17,"c":"force3","i":true}]}
---
$$\parte{v}{\mathbf v}=|\mathbf v|\,\mathbf T\qquad\mathbf a=\parte{t}{\frac{d|\mathbf v|}{dt}\,\mathbf T}+\parte{n}{\frac{|\mathbf v|^2}{R}\,\mathbf N}$$

[v] $\mathbf v$ : the velocity, always tangent to the road
[t] lungo $\mathbf T$ : pedals: it changes the speed
[n] lungo $\mathbf N$ : steering wheel: it bends towards the centre of the circle of radius $R$
:::

**The natural parameter.** Counting the road covered, $s(t)=\int_a^t|\mathbf r'|\,d\tau$, we can use $s$ instead of time: these are the milestones. With this parameter the speed is always $1$, and the curvature becomes the rate at which the direction turns: $\kappa=\tfrac{d\varphi}{ds}$, where $\varphi$ is the angle of the tangent.

Three cases to remember: a line has $\kappa=0$, a circle of radius $R$ has $\kappa=\tfrac1R$ everywhere, the graph of $f$ has $\kappa=\dfrac{f''}{(1+f'^2)^{3/2}}$. Where the graph is almost flat, the curvature is the second derivative.

::: approfondimento The loop that hurt
At the end of the nineteenth century some roller coasters had a perfectly circular loop. On entering the circle from the flat track the curvature went in an instant from zero to $\tfrac1R$: the push came like a blow, strongest at the very bottom, where the car is fastest. Several passengers hurt their necks, and the circle was abandoned. The solution is a curve that Euler had already studied, the **clothoid**, in which the curvature grows in proportion to the road covered: $\kappa=s/A^2$. Turning the steering wheel at a constant rate we travel precisely along a clothoid. Railways and motorways have used it to join straights and bends since the last century, and in 1976 the engineer Werner Stengel brought it to roller coasters: since then loops have been shaped like a teardrop.
:::

## The proofs {#dimostrazione}

**Length is the limit of the broken lines.** Divide $[a,b]$ into intervals of length $h$ and join the corresponding points. By the mean value theorem, applied to each coordinate, a segment has length

$$\sqrt{\Delta x^2+\Delta y^2}=h\sqrt{x'(\xi)^2+y'(\eta)^2},$$

with $\xi$ and $\eta$ inside the interval. If the derivatives are continuous, for small $h$ the two values differ little from those at a single point, uniformly. The sum is then a Riemann sum of $|\mathbf r'|$ plus an error that vanishes. $\square$

**The length belongs to the road.** If the same curve is travelled with another clock, $t=\theta(\tau)$ with $\theta'>0$, the speed becomes $|\mathbf r'|\,\theta'$, and substitution in the integrals gives the same $L$. $\square$

**The formula for the curvature.** The angle of the tangent is $\varphi=\arctan\tfrac{y'}{x'}$, and $\varphi'=\tfrac{x'y''-y'x''}{x'^2+y'^2}$. Dividing by the speed, $\tfrac{d\varphi}{ds}$ is the given formula. A circle $(R\cos t,R\sin t)$ gives $\tfrac{R^2}{R^3}=\tfrac1R$. $\square$

## Worked examples {#esempi}

::: esempio The handrail of a spiral staircase
The handrail has radius $1$ m and rises $3$ m at every turn. How long is one turn?

**The curve.** $\mathbf r(t)=\left(\cos t,\;\sin t,\;\tfrac{3t}{2\pi}\right)$, with $0\le t\le2\pi$.

**The speed.** $\sqrt{\sin^2t+\cos^2t+\tfrac9{4\pi^2}}$: constant.

**The length.** $\sqrt{4\pi^2+9}=6.96$ m. It is the hypotenuse of a triangle with legs $2\pi$ and $3$: unrolling the cylinder the helix becomes a line.
:::

::: esempio The push in the bend
At $90$ km/h, that is $25$ m/s, we take a bend of radius $125$ m. What sideways acceleration is felt? And at $45$ km/h?

**The calculation.** $\tfrac{25^2}{125}=5$ m/s², about half of gravity: close to the limit of grip on a wet road.

**At half the speed.** A quarter, $1.25$ m/s². The speed counts squared, the radius to the first power.
:::

The program measures the length of the ellipse with ever finer broken lines. No elementary expression for that number exists.

```python The outline of an ellipse
from math import cos, dist, pi, sin

def outline(n):
    points = [(2 * cos(2 * pi * k / n), sin(2 * pi * k / n)) for k in range(n + 1)]
    return sum(dist(p, q) for p, q in zip(points, points[1:]))

almost = outline(100_000)
for n in (4, 8, 16, 32, 64, 128):
    print(f"{n:4} sides  {outline(n):.5f}  missing {almost - outline(n):.5f}")
print(f"100000 sides  {almost:.5f}")
>>> uscita
   4 sides  8.94427  missing 0.74418
   8 sides  9.44982  missing 0.23863
  16 sides  9.62635  missing 0.06210
  32 sides  9.67289  missing 0.01556
  64 sides  9.68456  missing 0.00389
 128 sides  9.68748  missing 0.00097
100000 sides  9.68845
```

At every doubling what is missing is divided by four. The broken lines always stay shorter than the curve: every side is the shortest road between its end points. With a hundred and twenty-eight sides the error is already below one thousandth.

## Common mistakes {#errori}

::: errore Confusing the curve with its graph
$\mathbf r(t)=(\cos t,\sin t)$ is a circle, and the graphs of $\cos t$ and $\sin t$ are waves. The two functions say **where** we are at instant $t$; time is missing from the drawing of the road.
:::

::: errore Using the second derivative as curvature
For $y=x^2$ the second derivative is $2$ everywhere, and the parabola straightens as it rises: at $x=1$ the curvature is $\tfrac2{5^{3/2}}=0.18$. The denominator counts.
:::

::: errore Believing that at constant speed the acceleration is zero
The direction of the velocity changes, hence the velocity. The acceleration is perpendicular to the road, and it is what is felt in a bend.
:::

## Exercises {#esercizi}

::: esercizio A length that can be calculated [base]
Find the length of $\mathbf r(t)=\left(t,\;\tfrac23t^{3/2}\right)$ for $0\le t\le3$.
>>> soluzione
**The speed.** $\mathbf r'=(1,\sqrt t)$, hence $\sqrt{1+t}$.
---
**The integral.** $\tfrac23(1+t)^{3/2}\Big|_0^3=\tfrac23(8-1)=\tfrac{14}3=4.67$.
---
**The check.** The straight-line distance is $\sqrt{9+12}=4.58$: a little less, as it must be.
:::

::: esercizio Velocity and acceleration [base]
For $\mathbf r(t)=(3\cos2t,\;3\sin2t)$ find the speed, the length of the acceleration and the radius. Check that $|\mathbf a|=\tfrac{|\mathbf v|^2}R$.
>>> soluzione
**The derivatives.** $\mathbf r'=6(-\sin2t,\cos2t)$, $\mathbf r''=-12(\cos2t,\sin2t)$: lengths $6$ and $12$.
---
**The check.** $R=3$ and $\tfrac{36}3=12$. The acceleration points to the centre.
:::

::: esercizio The curvatures of an ellipse [medio]
For $\mathbf r=(a\cos t,b\sin t)$ calculate $\kappa(t)$, and the values at the four vertices with $a=2$, $b=1$.
>>> soluzione
**The numerator.** $x'y''-y'x''=ab\sin^2t+ab\cos^2t=ab$.
---
**The formula.** $\kappa=\dfrac{ab}{(a^2\sin^2t+b^2\cos^2t)^{3/2}}$.
---
**The vertices.** At $(\pm2,0)$: $\tfrac a{b^2}=2$. At $(0,\pm1)$: $\tfrac b{a^2}=0.25$. With $a=b$ we recover $\tfrac1a$.
:::

::: esercizio The safe speed [medio]
A road follows the parabola $y=\tfrac{x^2}{200}$, in metres. We want a sideways acceleration of at most $4$ m/s². At what speed can we pass through the vertex?
>>> soluzione
**The curvature.** At the vertex $f'=0$, hence $\kappa=f''=\tfrac1{100}$ and $R=100$ m.
---
**The speed.** $v^2=4\cdot100$: $20$ m/s, that is $72$ km/h.
---
**The rest of the road.** Away from the vertex the parabola straightens, and the allowed speed grows: the vertex is the most severe point.
:::

::: esercizio The road of a point on the wheel [avanzato]
A point on the rim of a wheel of radius $1$ travels along the cycloid $\mathbf r=(t-\sin t,\;1-\cos t)$. Find the speed, the length of a complete arch and what happens at $t=0$.
>>> soluzione
**The speed.** $\sqrt{(1-\cos t)^2+\sin^2t}=\sqrt{2-2\cos t}=2\sin\tfrac t2$.
---
**The length.** $\int_0^{2\pi}2\sin\tfrac t2\,dt=8$: exactly four diameters, without $\pi$. At the top the speed is $2$, twice that of the axle.
---
**On the ground.** At $t=0$ the velocity is zero and the curve has a cusp. With Taylor, $x\approx\tfrac{t^3}6$ and $y\approx\tfrac{t^2}2$: the point comes down and goes up again vertically.
:::

## Did you get it? {#domande}

::: domanda Same road, twice the speed
A road is travelled again at twice the speed at every point. What stays the same?
( ) The sideways acceleration. | It is multiplied by four.
(x) Length and curvature. | They belong to the road, however it is travelled.
( ) The velocity vector. | It has the same direction and twice the length.
:::

::: domanda An enlarged map
The drawing of a curve is enlarged ten times. The curvature at corresponding points:
( ) Stays the same, because the shape is the same. | The angles stay, the road needed to make them gets longer.
( ) Is multiplied by ten. | It is the radius that is multiplied by ten.
(x) Is divided by ten. | It is the inverse of a length.
:::

::: domanda Acceleration across
Along a certain stretch the acceleration is always perpendicular to the velocity. Then:
(x) The speed is constant. | The derivative of $|\mathbf v|^2$ is $2\,\mathbf v\cdot\mathbf a=0$.
( ) The road is straight. | The opposite is true: the direction changes all the time.
( ) The road is a circle. | The length of the acceleration must be constant too.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- A curve is described by travelling along it: $\mathbf r(t)$ gives the point, $\mathbf r'(t)$ the tangent velocity.
- Length is the integral of the speed, and depends only on the road.
- Curvature is the inverse of the radius of the circle that best follows the curve.
- Acceleration splits into a part along the road and one across it, $\tfrac{v^2}R$.
:::

**Before this lesson**: [Differentiability and the tangent plane](unit:funzioni-di-piu-variabili-2).

**After this lesson**: [Surfaces and the flux of a field](unit:curve-superfici-e-campi-2).

**Further reading**: M. do Carmo, *Differential Geometry of Curves and Surfaces*, chapter 1; M. Bramanti, C. D. Pagani and S. Salsa, *Analisi matematica 2*.
