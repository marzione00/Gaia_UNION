---
unit: curve-superfici-e-campi-3
titolo: Work and conservative fields
sottotitolo: When the path counts, when only the end points count, and what a border knows about its interior
volume: Numerantia, galaxy of mathematics
applica: formalismo esempi esercizi
approfondisci: dimostrazione
---
## The problem {#problema}

::: problema Work along different paths
From the refuge to the summit we can climb along the ridge or through the woods. The weight of the rucksack does the same work in both cases. The wind, which circles round the mountain, helps on one road and hinders on the other. What distinguishes the two fields? Can we tell **before** setting out, looking only at the formulas?
:::

The work of a force that changes along a path that bends is a new kind of integral: we add up along a line. For a special family of fields that integral reduces to a subtraction, as in the fundamental theorem of calculus. For the others the path counts, and the difference between two paths can be read **inside** the region they enclose.

## The idea in words {#idea}

::: idea Rowing in a river
At every step of the journey we look at the current: it pushes, slows down or comes from the side. Only the part **along** the route counts. Adding up the contributions of the whole path we get the work of the river on the boat.
:::

Gravity is a peculiar river: it is the slope of an altitude. Whoever climbs and then returns to the starting point has offset every metre of ascent with one of descent, whatever route was taken. A field like this is called **conservative**, and the altitude it comes from is called a **potential**.

A whirlpool is the opposite. Following the current in a circle we are pushed all the way round, and return to the starting point with a gain. No altitude can produce such a field: it would take a staircase that always goes down and comes back to where it began, as in Escher's engravings.

The image of the river has two limits.

- Work ignores time. Travelling the same route faster the number stays the same; travelling it backwards it changes sign.
- A field may look calm at every point and have a whirlpool hidden in a hole of the region. The last exercise shows one.

## The guided experiment {#esperimento}

::: previsione Circulation of a rotational field
In the field $\mathbf F=(-y,x)$ we go from $(0,0)$ to $(1,1)$ first along the line $y=x$, then along the parabola $y=x^2$. The work is:
( ) the same, because the end points are the same
(x) zero on the line, $\tfrac13$ on the parabola
( ) greater on the line, which is shorter
>>> esito
On the line the field is always perpendicular to the path. On the parabola it pushes a little. The difference, $\tfrac13$, is twice the area enclosed between the two roads, $\tfrac16$: the factor $2$ is the strength of the whirlpool.
:::

::: laboratorio campi
{"vista":"lavoro","scelte":[{"nome":"whirlpool, in a circle","campo":["-y","x"],"curva":["cos(t)","sin(t)"],"t":[0,6.283185307],"x":[-1.9,1.9],"cy":0,"da":1.2},{"nome":"whirlpool, along the line","campo":["-y","x"],"curva":["t","t"],"t":[0,1],"x":[-0.4,1.5],"cy":0.5,"da":0.5},{"nome":"whirlpool, along the parabola","campo":["-y","x"],"curva":["t","t^2"],"t":[0,1],"x":[-0.4,1.5],"cy":0.5,"da":0.5},{"nome":"hill, along the line","campo":["2*x*y","x^2"],"curva":["t","t"],"t":[0,1],"x":[-0.4,1.5],"cy":0.5,"da":0.5},{"nome":"hill, along the parabola","campo":["2*x*y","x^2"],"curva":["t","t^2"],"t":[0,1],"x":[-0.4,1.5],"cy":0.5,"da":0.5}]}
---
Travel the five roads to the end and note the total work. For which field do line and parabola give the same number? That “hill” is the gradient of $x^2y$: what is its value at $(1,1)$ and at $(0,0)$?
:::

In the hill the two roads give $1$, that is the altitude of arrival minus that of departure. The curves below are different, the area under them is the same. In the complete turn of the whirlpool the work is $2\pi$: twice the area of the circle, again.

## The formalism {#formalismo}

::: definizione Work along a curve
The **work** of $\mathbf F=(P,Q)$ along $C$, travelled by $\mathbf r(t)$ with $a\le t\le b$, is

$$\int_C\mathbf F\cdot d\mathbf r=\int_a^b\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)\,dt=\int_CP\,dx+Q\,dy.$$

On a closed curve we write $\oint$ and call it **circulation**; by convention we go anticlockwise, with the interior on the left.
:::

::: legge Conservative fields
If $\mathbf F=\nabla U$, the work from $A$ to $B$ is $U(B)-U(A)$, whatever the road. These are equivalent:

- $\mathbf F$ has a potential;
- the work depends only on the end points;
- the circulation along every closed curve is zero.

In a region without holes a check on the derivatives is enough: $Q_x=P_y$ at every point.
:::

The check comes from Schwarz's theorem: if $P=U_x$ and $Q=U_y$, then $P_y=U_{xy}=U_{yx}=Q_x$. When it is passed, the potential is built by integrating: $U=\int P\,dx+g(y)$, and the function $g$ is found by comparing $U_y$ with $Q$.

::: legge Green's theorem
If $D$ is a region with border $C$ travelled anticlockwise and $P$, $Q$ have continuous derivatives on $D$,

$$\oint_CP\,dx+Q\,dy=\iint_D(Q_x-P_y)\,dA.$$
:::

::: lettura The border knows what happens inside
{"w":412,"h":250,"items":[{"t":"poly","pts":[[123.7,49.9],[121.8,47.0],[119.3,44.6],[116.5,42.6],[113.4,41.1],[110.1,40.2],[106.6,40.0],[103.2,40.4],[99.9,41.4],[96.8,43.0],[94.1,45.1],[91.8,47.6],[90.0,50.6],[88.7,53.8],[88.1,57.2],[88.1,60.6],[88.7,64.0],[89.9,67.2],[91.6,70.2],[93.9,72.8],[96.6,74.9],[99.7,76.5],[103.0,77.6],[106.4,78.0],[109.8,77.8],[113.2,77.0],[116.3,75.5],[119.2,73.6],[121.6,71.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[121.6,71.1,125.6,62.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[123.7,115.9],[121.8,113.0],[119.3,110.6],[116.5,108.6],[113.4,107.1],[110.1,106.2],[106.6,106.0],[103.2,106.4],[99.9,107.4],[96.8,109.0],[94.1,111.1],[91.8,113.6],[90.0,116.6],[88.7,119.8],[88.1,123.2],[88.1,126.6],[88.7,130.0],[89.9,133.2],[91.6,136.2],[93.9,138.8],[96.6,140.9],[99.7,142.5],[103.0,143.6],[106.4,144.0],[109.8,143.8],[113.2,143.0],[116.3,141.5],[119.2,139.6],[121.6,137.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[121.6,137.1,125.6,128.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[123.7,181.9],[121.8,179.0],[119.3,176.6],[116.5,174.6],[113.4,173.1],[110.1,172.2],[106.6,172.0],[103.2,172.4],[99.9,173.4],[96.8,175.0],[94.1,177.1],[91.8,179.6],[90.0,182.6],[88.7,185.8],[88.1,189.2],[88.1,192.6],[88.7,196.0],[89.9,199.2],[91.6,202.2],[93.9,204.8],[96.6,206.9],[99.7,208.5],[103.0,209.6],[106.4,210.0],[109.8,209.8],[113.2,209.0],[116.3,207.5],[119.2,205.6],[121.6,203.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[121.6,203.1,125.6,194.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[189.7,49.9],[187.8,47.0],[185.3,44.6],[182.5,42.6],[179.4,41.1],[176.1,40.2],[172.6,40.0],[169.2,40.4],[165.9,41.4],[162.8,43.0],[160.1,45.1],[157.8,47.6],[156.0,50.6],[154.7,53.8],[154.1,57.2],[154.1,60.6],[154.7,64.0],[155.9,67.2],[157.6,70.2],[159.9,72.8],[162.6,74.9],[165.7,76.5],[169.0,77.6],[172.4,78.0],[175.8,77.8],[179.2,77.0],[182.3,75.5],[185.2,73.6],[187.6,71.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[187.6,71.1,191.6,62.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[189.7,115.9],[187.8,113.0],[185.3,110.6],[182.5,108.6],[179.4,107.1],[176.1,106.2],[172.6,106.0],[169.2,106.4],[165.9,107.4],[162.8,109.0],[160.1,111.1],[157.8,113.6],[156.0,116.6],[154.7,119.8],[154.1,123.2],[154.1,126.6],[154.7,130.0],[155.9,133.2],[157.6,136.2],[159.9,138.8],[162.6,140.9],[165.7,142.5],[169.0,143.6],[172.4,144.0],[175.8,143.8],[179.2,143.0],[182.3,141.5],[185.2,139.6],[187.6,137.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[187.6,137.1,191.6,128.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[189.7,181.9],[187.8,179.0],[185.3,176.6],[182.5,174.6],[179.4,173.1],[176.1,172.2],[172.6,172.0],[169.2,172.4],[165.9,173.4],[162.8,175.0],[160.1,177.1],[157.8,179.6],[156.0,182.6],[154.7,185.8],[154.1,189.2],[154.1,192.6],[154.7,196.0],[155.9,199.2],[157.6,202.2],[159.9,204.8],[162.6,206.9],[165.7,208.5],[169.0,209.6],[172.4,210.0],[175.8,209.8],[179.2,209.0],[182.3,207.5],[185.2,205.6],[187.6,203.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[187.6,203.1,191.6,194.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[255.7,49.9],[253.8,47.0],[251.3,44.6],[248.5,42.6],[245.4,41.1],[242.1,40.2],[238.6,40.0],[235.2,40.4],[231.9,41.4],[228.8,43.0],[226.1,45.1],[223.8,47.6],[222.0,50.6],[220.7,53.8],[220.1,57.2],[220.1,60.6],[220.7,64.0],[221.9,67.2],[223.6,70.2],[225.9,72.8],[228.6,74.9],[231.7,76.5],[235.0,77.6],[238.4,78.0],[241.8,77.8],[245.2,77.0],[248.3,75.5],[251.2,73.6],[253.6,71.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[253.6,71.1,257.6,62.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[255.7,115.9],[253.8,113.0],[251.3,110.6],[248.5,108.6],[245.4,107.1],[242.1,106.2],[238.6,106.0],[235.2,106.4],[231.9,107.4],[228.8,109.0],[226.1,111.1],[223.8,113.6],[222.0,116.6],[220.7,119.8],[220.1,123.2],[220.1,126.6],[220.7,130.0],[221.9,133.2],[223.6,136.2],[225.9,138.8],[228.6,140.9],[231.7,142.5],[235.0,143.6],[238.4,144.0],[241.8,143.8],[245.2,143.0],[248.3,141.5],[251.2,139.6],[253.6,137.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[253.6,137.1,257.6,128.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[255.7,181.9],[253.8,179.0],[251.3,176.6],[248.5,174.6],[245.4,173.1],[242.1,172.2],[238.6,172.0],[235.2,172.4],[231.9,173.4],[228.8,175.0],[226.1,177.1],[223.8,179.6],[222.0,182.6],[220.7,185.8],[220.1,189.2],[220.1,192.6],[220.7,196.0],[221.9,199.2],[223.6,202.2],[225.9,204.8],[228.6,206.9],[231.7,208.5],[235.0,209.6],[238.4,210.0],[241.8,209.8],[245.2,209.0],[248.3,207.5],[251.2,205.6],[253.6,203.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[253.6,203.1,257.6,194.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[321.7,49.9],[319.8,47.0],[317.3,44.6],[314.5,42.6],[311.4,41.1],[308.1,40.2],[304.6,40.0],[301.2,40.4],[297.9,41.4],[294.8,43.0],[292.1,45.1],[289.8,47.6],[288.0,50.6],[286.7,53.8],[286.1,57.2],[286.1,60.6],[286.7,64.0],[287.9,67.2],[289.6,70.2],[291.9,72.8],[294.6,74.9],[297.7,76.5],[301.0,77.6],[304.4,78.0],[307.8,77.8],[311.2,77.0],[314.3,75.5],[317.2,73.6],[319.6,71.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[319.6,71.1,323.6,62.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[321.7,115.9],[319.8,113.0],[317.3,110.6],[314.5,108.6],[311.4,107.1],[308.1,106.2],[304.6,106.0],[301.2,106.4],[297.9,107.4],[294.8,109.0],[292.1,111.1],[289.8,113.6],[288.0,116.6],[286.7,119.8],[286.1,123.2],[286.1,126.6],[286.7,130.0],[287.9,133.2],[289.6,136.2],[291.9,138.8],[294.6,140.9],[297.7,142.5],[301.0,143.6],[304.4,144.0],[307.8,143.8],[311.2,143.0],[314.3,141.5],[317.2,139.6],[319.6,137.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[319.6,137.1,323.6,128.7],"c":"force2","w":2.4,"parte":"m"},{"t":"poly","pts":[[321.7,181.9],[319.8,179.0],[317.3,176.6],[314.5,174.6],[311.4,173.1],[308.1,172.2],[304.6,172.0],[301.2,172.4],[297.9,173.4],[294.8,175.0],[292.1,177.1],[289.8,179.6],[288.0,182.6],[286.7,185.8],[286.1,189.2],[286.1,192.6],[286.7,196.0],[287.9,199.2],[289.6,202.2],[291.9,204.8],[294.6,206.9],[297.7,208.5],[301.0,209.6],[304.4,210.0],[307.8,209.8],[311.2,209.0],[314.3,207.5],[317.2,205.6],[319.6,203.1]],"c":"force2","w":2.4,"parte":"m"},{"t":"arrow","p":[319.6,203.1,323.6,194.7],"c":"force2","w":2.4,"parte":"m"},{"t":"line","p":[140,26,140,224],"c":"muted","w":2,"dash":true,"parte":"c"},{"t":"line","p":[206,26,206,224],"c":"muted","w":2,"dash":true,"parte":"c"},{"t":"line","p":[272,26,272,224],"c":"muted","w":2,"dash":true,"parte":"c"},{"t":"line","p":[74,92,338,92],"c":"muted","w":2,"dash":true,"parte":"c"},{"t":"line","p":[74,158,338,158],"c":"muted","w":2,"dash":true,"parte":"c"},{"t":"poly","pts":[[74,26],[338,26],[338,224],[74,224]],"close":true,"c":"force","w":4,"parte":"b"},{"t":"arrow","p":[174,224,234,224],"c":"force","w":4.6,"parte":"b"},{"t":"arrow","p":[338,154,338,94],"c":"force","w":4.6,"parte":"b"},{"t":"arrow","p":[238,26,178,26],"c":"force","w":4.6,"parte":"b"},{"t":"arrow","p":[74,96,74,156],"c":"force","w":4.6,"parte":"b"},{"t":"text","p":[362,46],"s":"C","c":"force","size":20,"i":true,"parte":"b"}]}
---
$$\parte{b}{\oint_C\mathbf F\cdot d\mathbf r}=\sum\parte{m}{\text{small turns}}=\iint_D(Q_x-P_y)\,dA$$

[m] un giro in ogni cella : measures how much the field turns there
[c] lati in comune : travelled twice in opposite directions: the contributions cancel
[b] bordo esterno : it is all that remains
:::

The quantity $Q_x-P_y$ is called the **curl** of the plane field: it is the circulation per unit of area, the subject of the next lesson. For $\mathbf F=(-y,x)$ it equals $2$ everywhere, and the circulation is twice the area. An unexpected formula follows: an area can be measured by walking along its border,

$$|D|=\frac12\oint_Cx\,dy-y\,dx.$$

::: approfondimento George Green and his theorem
George Green left school at nine to work in his father's mill. He studied alone, at night, on the top floor of the windmill. In 1828 he published at his own expense an essay on the application of mathematics to electricity, sold by subscription to fifty-two people, many of whom in all probability did not understand a page of it. In it are found the word “potential” and the ideas from which comes the theorem bearing his name. He died in 1841 almost unknown. Four years later the young William Thomson, the future Lord Kelvin, found a copy of the essay and took it to Paris, where the mathematicians were astonished. Meanwhile in Schaffhausen Jakob Amsler in 1854 turned the same principle into an instrument, the **planimeter**: a jointed arm with a small wheel, which by following the outline on a map recorded its area.
:::

## The proofs {#dimostrazione}

**The conservative case.** If $\mathbf F=\nabla U$, by the chain rule $\mathbf F(\mathbf r(t))\cdot\mathbf r'(t)=\tfrac d{dt}U(\mathbf r(t))$, and the fundamental theorem of calculus gives $U(B)-U(A)$. $\square$

**Green on a rectangle.** Let $D=[a,b]\times[c,d]$. With Fubini and the fundamental theorem

$$\iint_DQ_x\,dA=\int_c^d\big(Q(b,y)-Q(a,y)\big)\,dy.$$

It is the contribution of $Q\,dy$ on the right side, travelled upwards, and on the left side, travelled downwards; on the horizontal sides $dy=0$. In the same way $-\iint P_y\,dA$ is the contribution of $P\,dx$ on the horizontal sides. Adding up we have the claim.

**From a rectangle to a region.** Placing two rectangles side by side the common side is travelled twice in opposite directions, and disappears: the formula holds for every union of rectangles. A region with piecewise regular border is approximated by ever finer unions, and the limit preserves the equality. $\square$

## Worked examples {#esempi}

::: esempio Construction of a potential
Is the field $\mathbf F=(2xy+3,\;x^2-2y)$ conservative? How much work does it do from $(0,0)$ to $(2,1)$?

**The check.** $P_y=2x$, $Q_x=2x$: equal, on the whole plane.

**The potential.** $\int(2xy+3)\,dx=x^2y+3x+g(y)$. Differentiating in $y$: $x^2+g'=x^2-2y$, hence $g=-y^2$ and $U=x^2y+3x-y^2$.

**The work.** $U(2,1)-U(0,0)=4+6-1=9$, along any road.
:::

::: esempio Area of the ellipse by Green's theorem
Find the area of the ellipse $\mathbf r=(a\cos t,b\sin t)$.

**The formula.** $\tfrac12\int_0^{2\pi}\big(a\cos t\cdot b\cos t+b\sin t\cdot a\sin t\big)dt=\tfrac12\int_0^{2\pi}ab\,dt=\pi ab$.

**The comparison.** For the length of the same border an elementary formula was missing; for the area inside the border is more than enough.
:::

The program measures a field from the six points recorded while walking along its boundary, and checks the area by counting the points of a fine grid that fall inside.

```python A field measured on foot
boundary = [(0, 0), (60, 10), (90, 50), (70, 90), (20, 80), (-10, 40)]
sides = list(zip(boundary, boundary[1:] + boundary[:1]))

from_border = sum(x * q - y * p for (x, y), (p, q) in sides) / 2

def inside(u, v):
    """To the left of every side, going anticlockwise round the boundary."""
    return all((p - x) * (v - y) - (q - y) * (u - x) > 0 for (x, y), (p, q) in sides)

step = 0.5
counted = sum(inside(-10 + (i + 0.5) * step, (j + 0.5) * step) for i in range(200) for j in range(180))
print(f"from the border {from_border:.1f} m²")
print(f"from the grid   {counted * step**2:.1f} m²")
>>> uscita
from the border 6050.0 m²
from the grid   6047.5 m²
```

A few products against thirty-six thousand checks, which give the same value to within one part in a thousand. It is the calculation a satellite navigator makes when it gives the area of a plot after we have walked round it.

## Common mistakes {#errori}

::: errore Irrotational field on a region with a hole
$Q_x=P_y$ guarantees a potential if the region has no holes. Around a point where the field is missing, the circulation can be non-zero.
:::

::: errore Green's theorem on an open curve
The theorem is about the **closed** border of a region. An open curve can be closed with a convenient stretch, provided its contribution is then removed.
:::

::: errore Neglected direction of traversal
Travelling the curve backwards the work changes sign. A negative area from the border formula says that we went clockwise.
:::

## Exercises {#esercizi}

::: esercizio Work along a segment [base]
Calculate the work of $\mathbf F=(y,2x)$ along the segment from $(0,0)$ to $(1,3)$. Is the field conservative?
>>> soluzione
**The curve.** $\mathbf r=(t,3t)$, $\mathbf r'=(1,3)$, $\mathbf F=(3t,2t)$.
---
**The integral.** $\int_0^1(3t+6t)\,dt=4.5$.
---
**The check.** $Q_x=2$ and $P_y=1$: different. Another road would give another number.
:::

::: esercizio Work of gravity [base]
The weight of a hiker is $\mathbf F=(0,-mg)$, with $m=70$ kg. Find a potential and the work of the weight in a climb of $800$ m of altitude, whatever the path.
>>> soluzione
**The potential.** $U=-mgy$.
---
**The work.** $-70\cdot9.81\cdot800=-549\,000$ J: about $131$ kilocalories, which the muscles must supply at least four times over, given their efficiency.
:::

::: esercizio Potential with an exponential term [medio]
Show that $\mathbf F=(e^y,\;xe^y+1)$ is conservative and calculate the work from $(0,0)$ to $(1,1)$.
>>> soluzione
**The check.** $P_y=e^y=Q_x$.
---
**The potential.** $\int e^y\,dx=xe^y+g(y)$, and $xe^y+g'=xe^y+1$: $U=xe^y+y$.
---
**The work.** $U(1,1)-U(0,0)=e+1=3.72$.
:::

::: esercizio Circulation by Green's theorem [medio]
Calculate $\oint(x^2-y)\,dx+(x+y^2)\,dy$ on the circle of radius $2$, anticlockwise.
>>> soluzione
**With Green.** $Q_x-P_y=1-(-1)=2$.
---
**The result.** $2\cdot4\pi=8\pi=25.1$. The terms $x^2$ and $y^2$ have disappeared: they are the conservative part of the field, and over a complete turn they count zero.
:::

::: esercizio Vortex field [avanzato]
For $\mathbf F=\left(\dfrac{-y}{x^2+y^2},\dfrac x{x^2+y^2}\right)$ check that $Q_x=P_y$ away from the origin. Then calculate the circulation on the unit circle. How are the two facts reconciled?
>>> soluzione
**The derivatives.** $Q_x=\tfrac{y^2-x^2}{(x^2+y^2)^2}$, and by symmetry $P_y$ is the same.
---
**The turn.** On the circle $\mathbf F=(-\sin t,\cos t)=\mathbf r'$, and the work is $2\pi$.
---
**The explanation.** The field is missing at the origin, and the region has a hole: Green holds on a ring around the origin, and on the whole disc its hypothesis fails. Locally a potential exists, and it is the angle $\theta$; after a complete turn the angle has grown by $2\pi$, and comes back to the same point with another value.
:::

## Did you get it? {#domande}

::: domanda Work on an outward and return path
In **any** field we go from $A$ to $B$ and come back along the same road. The total work:
(x) Is zero. | On the way back every stretch is travelled backwards, with the opposite sign.
( ) Is zero only if the field is conservative. | That condition is needed when the return is along another road.
( ) Is twice that of the outward journey. | That would happen with a quantity that ignores the direction, such as the distance travelled.
:::

::: domanda Consequence of different mixed derivatives
For a certain field $Q_x\neq P_y$ at a point. Then:
( ) A complicated potential might exist. | If it existed, the mixed derivatives would coincide.
(x) There is a small turn with non-zero circulation. | Near that point $Q_x-P_y$ has a constant sign, and Green gives a non-zero number.
( ) The work is non-zero on every closed curve. | On some curves the contributions may cancel.
:::

::: domanda Area from a line integral
Going anticlockwise round a boundary we find $\oint x\,dy-y\,dx=600$ m². The area of the plot is:
( ) $1200$ m² | The field has curl $2$, so the circulation is already twice the area.
( ) $600$ m² | The factor $\tfrac12$ is missing.
(x) $300$ m² | The circulation of $(-y,x)$ is twice the enclosed area.
:::

## Summary and links {#sintesi}

::: sintesi What to take away
- Work adds up the part of the field along the road.
- A gradient does work that depends only on the end points: a difference of potential.
- Without holes, $Q_x=P_y$ is enough to recognise a conservative field.
- The turn along the border is the sum of what turns inside: Green's theorem.
:::

**Before this lesson**: [Surfaces and the flux of a field](unit:curve-superfici-e-campi-2). For the gradient: [Differentiability and the tangent plane](unit:funzioni-di-piu-variabili-2).

**After this lesson**: [Divergence, curl, Stokes' theorem](unit:curve-superfici-e-campi-4).

**Further reading**: H. M. Schey, *Div, Grad, Curl, and All That*; D. M. Cannell, *George Green, Mathematician and Physicist*.
