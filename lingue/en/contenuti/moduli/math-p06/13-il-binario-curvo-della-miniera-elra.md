---
id: m13
titolo: The curved track of the Elra mine
sottotitolo: An advanced case on the reuse of an abandoned mine as a store, where a track has to join two galleries at right angles without jolts for trolleys loaded with sheets of glass; the exact circular arc, Bézier cubics with the control points shifted towards the corner, the curvature at the ends and at the centre, the lateral acceleration and the choice of the compromise
tipo: caso
livello: approfondisci
minuti: 45
luogo: sito:miniera-abbandonata
concetti: Bézier curves and de Casteljau's algorithm; Bernstein polynomials and joins; conics and quadratic forms
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, paragraphs “I polinomi di Bernstein e il controllo della forma”, “Suddividere senza alterare e raccordare senza spigoli” and “Recuperare esattamente un arco di cerchio”, and problem AV-P06.06; the reuse project, the constraints and the curvature calculations are invented
---
## A store in a closed mine {#miniera}

The Elra mine was closed twenty-three years ago, when the vein of silicates ran out; taking the ore away from the planet, beyond the escape velocity of 8 kilometres per second, had come to cost more than the value of the load. Tanks, containers and machines at a standstill remain. The colony {{colonia}} wants to use the galleries as a store for the sheets of glass produced with the silica of the active mines, which need a stable temperature. Tarquinio Benincasa has to design the track for the trolleys, which at one point passes from a gallery heading east to one heading north.

In the coordinates of the project, in metres, the corner between the two galleries is at the origin, the track of the first arrives from the west as far as the point $A=(-4,0)$ and that of the second leaves again from the point $B=(0,4)$ towards the north. A curve is needed from $A$ to $B$ tangent to the two straight stretches. The trolleys travel at 1.5 metres per second, and the sheets crack if the lateral push changes suddenly. The regulations of the store fix two limits: the lateral acceleration must not exceed 1.5 metres per second squared, and in the passage between straight and curve it must not jump by more than 0.3. Tarquinio brings the problem to Domitilla Ciampolini’s class.

## Curvature commands the push {#curvatura}

A trolley that travels at speed $v$ along a curve with curvature $\kappa$, that is with radius of curvature $1/\kappa$, undergoes a lateral acceleration $v^2\kappa$. On the straight the curvature is zero. To respect the regulations, with $v^2=2.25$, the curvature must not exceed about 0.67 per metre at any point, and at the entrance of the curve it must not exceed about 0.13 per metre, because the straight arrives with zero curvature. Gisella Frassinelli sums up: the curve must be wide everywhere and begin gently.

## First solution: a circular arc {#arco}

The simplest solution is a quarter of a circle with centre $(-4,4)$ and a radius of 4 metres, which starts from $A$ heading east and arrives at $B$ heading north. The curvature is constant, $1/4$ per metre, and the lateral acceleration is $2.25/4\approx0.56$ metres per second squared, below the first limit. The track bending machine works with Bézier curves, and Domitilla recalls that a polynomial curve never traces a circular arc exactly; with the controls $A$, the corner $(0,0)$ and $B$, and the weights 1, $1/\sqrt2$ and 1, the rational Bézier curve instead traces it exactly.

The problem lies at the entrance. On the straight the curvature is zero, on the arc it is $1/4$, and at the point $A$ the lateral acceleration jumps from 0 to 0.56, almost twice the jump allowed. A trolley that enters the curve receives a sudden push. It is the same defect that railway builders have known for a long time, and that they correct with transition stretches in which the curvature grows gradually.

## Second solution: cubics {#cubiche}

Tarquinio tries the Bézier cubics with controls $P_0=A=(-4,0)$, $P_1=(-4+k,0)$, $P_2=(0,4-k)$ and $P_3=B=(0,4)$. The first two controls lie on the extension of the first track and the last two on that of the second, so the curve is tangent to the two straights for every value of $k$ between 0 and 4: the tangents at the ends are given by the first and the last side of the control polygon. The curve is symmetrical with respect to the bisector, and the central point, for $t=1/2$, is
$$\tfrac18P_0+\tfrac38P_1+\tfrac38P_2+\tfrac18P_3,$$
with the Bernstein weights of degree three.

Domitilla obtains from the second derivative the curvature at the first end:
$$\kappa(0)=\frac23\,\frac{|(P_1-P_0)\times(P_2-P_1)|}{|P_1-P_0|^3}=\frac23\,\frac{4-k}{k^2}.$$
The cross product measures how far the second side of the polygon departs from the direction of the first. With $k\approx2.21$ the curvature at the ends is about 0.245 and the curve departs from the quarter of a circle of radius 4 by at most a millimetre: it is the cubic that designers use to imitate an arc, and it inherits its defect at the entrance. With $k=4$ the two central controls coincide with the corner, the second side of the polygon has zero length and the curvature at the ends is zero: the entrance is perfect.

The class also works out on the computer the maximum curvature, which is reached at the centre of the curve, and sums up the results in a table, with the lateral accelerations at 1.5 metres per second.

| curve | curvature at the entrance (1/m) | maximum curvature (1/m) | jump at the entrance (m/s²) | maximum acceleration (m/s²) |
|---|---|---|---|---|
| circular arc | 0.250 | 0.250 | 0.56 | 0.56 |
| cubic, $k=2.21$ | 0.245 | 0.252 | 0.55 | 0.57 |
| cubic, $k=3$ | 0.074 | 0.453 | 0.17 | 1.02 |
| cubic, $k=3.5$ | 0.027 | 0.652 | 0.06 | 1.47 |
| cubic, $k=4$ | 0 | 0.943 | 0 | 2.12 |

## A compromise {#decisione}

The table shows the compromise. Moving the controls towards the corner makes the entrance gentler, and at the same time tightens the curve at the centre: the track comes closer to the corner, the minimum radius of curvature falls from 4 metres to little more than one metre, and the acceleration at the centre grows. No curve between $A$ and $B$ can have both zero curvature at the ends and small curvature everywhere, because the direction still has to turn through a right angle in a limited space. The circular arc and the cubic that imitates it violate the limit on the jump; the cubic with $k=4$ violates the limit on the maximum acceleration. The cubics with $k=3$ and $k=3.5$ respect both limits, the second with a minimal margin on the acceleration.

Tarquinio chooses $k=3$: the jump at the entrance is little more than half of what is allowed, the maximum acceleration two thirds of the limit. The central point of the curve, with the Bernstein weights $\tfrac18$, $\tfrac38$, $\tfrac38$ and $\tfrac18$ applied to the controls $(-4,0)$, $(-1,0)$, $(0,1)$ and $(0,4)$, is $(-0.875;0.875)$, about 1.24 metres from the corner, and the gallery is wide enough to contain it. Gisella checks the symmetry: the transformation $(x,y)\mapsto(-y,-x)$, the reflection in the bisector $y=-x$ of the angle between the galleries, exchanges the controls in pairs, and the curve coincides with its own image. For the bending machine Domitilla suggests subdividing the cubic with de Casteljau’s algorithm into eight stretches, each with its control polygon close to the arc: the stretches reproduce exactly the same curve, and the machine guides the tool along polygons that follow it closely.

## What the drawing does not say {#limiti}

Gisella observes that a designer, looking at the five curves, would perhaps choose the circular arc, the most elegant. Domitilla recalls that a curve that is smooth on paper may hide a jump in curvature, and that a curve may have a continuous tangent and a discontinuous curvature. For a track curvature is what counts, because it is curvature that decides the push on the load. The way of travelling along the curve counts too: if the trolleys slowed down to 1 metre per second in the curve, the accelerations would be reduced to less than half and even the circular arc would respect the regulations. Tarquinio prefers not to rely on the discipline of the drivers, and keeps the curve that works at normal speed.

## Check questions {#controllo}

::: esercizio The central point [base]
Work out the central point of the cubic with $k=4$, whose controls are $(-4,0)$, $(0,0)$, $(0,0)$ and $(0,4)$, and its distance from the corner.
>>> soluzione
$\tfrac18(-4,0)+\tfrac68(0,0)+\tfrac18(0,4)=(-0.5;0.5)$, about 0.71 metres from the corner.
:::

::: esercizio The curvature at the entrance [medio]
With the formula $\kappa(0)=\frac23(4-k)/k^2$, which value of $k$ gives a curvature at the entrance of 0.1 per metre?
>>> soluzione
We need $\frac23(4-k)=0.1k^2$, that is $0.1k^2+\frac23k-\frac83=0$, or $3k^2+20k-80=0$, with positive root $k=(-20+\sqrt{1360})/6\approx2.81$.
:::

::: esercizio A lower speed [medio]
At what maximum speed would the circular arc respect the limit of 0.3 metres per second squared on the jump at the entrance?
>>> soluzione
We need $v^2\cdot\frac14\le0.3$, that is $v^2\le1.2$ and $v\le1.10$ metres per second or so.
:::
