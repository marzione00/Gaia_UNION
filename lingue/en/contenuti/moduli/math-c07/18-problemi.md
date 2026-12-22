---
id: m18
titolo: Problems
sottotitolo: [sottotitolo] Fifteen problems on three levels, from the distance between two points to the reduction to canonical form, with the rover of the mine, a stone thrown from a rock chimney, the cross-section of a petrified trunk, two radio stations and the orbit of a satellite
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: distance between two points; midpoint; line through two points; parallel and perpendicular lines; distance of a point from a line; circle, centre and radius; position of a line relative to a circle; tangent lines; parabola, focus and directrix; ellipse, foci and semi-axes; eccentricity; hyperbola and asymptotes; reduction to canonical form; geometric locus
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraph “Ripasso e collegamenti”; original problems written for this planet
c-xc: sqrt(800/g)
c-pf: 12.5/g
c-yf: 16-12.5/g
c-zf: 16+12.5/g
c-rp: R+300
c-ra: R+2000
c-ap: R+1150
c-ep: 850/(R+1150)
c-bp: sqrt(pow(R+1150,2)-722500)
c-rr: (R+2000)/(R+300)
---
## The data {#dati}

Some of the problems concern places around {{colonia}}. The planet has a gravity of {{g|2}} m/s² and a radius of {{R|0}} km. The rover of the Fodina Pamo covers 0.7 km to carry the ore to the colony, and the Excubitorium Toca is 1.0 km from the base. The pinnacles of the Obelisci Rinter reach 16 m, the Silva lapidea Tonler has seven trunks, the longest 18 m, and the Scaturigo Lerfen is 24 m wide. All other data are given in the text of the problem.

## How to check a result {#verifica}

A point that has been found is checked by substituting its coordinates into all the equations it has to satisfy. A perpendicular line is checked with the product of the gradients, a tangent with the distance from the centre, which must equal the radius. An equation derived from a geometric locus is checked with a point of the locus chosen separately, and a canonical form by expanding the squares again. A sketch with the axes, even a rough one, reveals errors of sign and results that are out of scale.

## Basic level {#base}

::: esercizio [blocco] Distance and midpoint [base]
Work out the distance between $A(-2,3)$ and $B(4,-5)$ and the coordinates of the midpoint.
>>> soluzione
The displacements are 6 and $-8$: $|AB|=\sqrt{36+64}=10$. The midpoint is $\left(\tfrac{-2+4}2;\tfrac{3-5}2\right)=(1,-1)$. Check: from $M$ to $A$ the distance is $\sqrt{9+16}=5$, half of 10.
:::

::: esercizio [blocco] The line through two points [base]
Write the equation of the line through $(1,2)$ and $(5,10)$ and check whether it passes through $(3,6)$.
>>> soluzione
$m=\tfrac{10-2}{5-1}=2$, and $y-2=2(x-1)$ gives $y=2x$. The point $(3,6)$ satisfies the equation, so the three points are in line.
:::

::: esercizio [blocco] Parallel and perpendicular [base]
For the point $(2,-1)$ write the parallel and the perpendicular to the line $3x-y+4=0$.
>>> soluzione
The given line has $m=3$. Parallel: $y+1=3(x-2)$, that is $3x-y-7=0$. Perpendicular, with $m=-\tfrac13$: $y+1=-\tfrac13(x-2)$, that is $x+3y+1=0$. The product of the gradients is $-1$.
:::

::: esercizio [blocco] Centre and radius [base]
Find the centre and radius of the circle $x^2+y^2+4x-10y+20=0$.
>>> soluzione
Completing the squares: $(x+2)^2+(y-5)^2=4+25-20=9$. Centre $(-2,5)$, radius 3.
:::

::: esercizio [blocco] The route of the rover [base]
On the map of the colony, in kilometres, the colony is at the origin and the Fodina Pamo at $(0.42;0.56)$. Check that the distance is 0.7 km, write the equation of the straight route and find the point at which the rover has covered 0.3 km from the colony.
>>> soluzione
$\sqrt{0.42^2+0.56^2}=\sqrt{0.49}=0.7$. The gradient is $0.56/0.42=\tfrac43$, so $y=\tfrac43x$. The point sought is at $\tfrac37$ of the route: $\left(\tfrac37\cdot0.42;\tfrac37\cdot0.56\right)=(0.18;0.24)$, which is $\sqrt{0.0324+0.0576}=0.3$ km from the origin.
:::

## Intermediate level {#medio}

::: esercizio [blocco] A path to the road [medio]
With the colony at the origin and the Excubitorium Toca at $A(0.6;0.8)$, in kilometres, a new straight road has equation $x+y-2=0$. How far is the outpost from the road? At which point is it best to join a perpendicular path?
>>> soluzione
$d=|0.6+0.8-2|/\sqrt2=0.6/\sqrt2\approx0.42$ km. The path follows the direction $(1,1)$, perpendicular to the road: the foot is $A+0.3\cdot(1,1)=(0.9;1.1)$, which satisfies $0.9+1.1=2$. The distance from $A$ to the foot is $\sqrt{0.09+0.09}\approx0.42$ km, as expected.
:::

::: esercizio [blocco] The tangent at a point [medio]
Write the tangent to the circle $x^2+y^2=25$ at the point $(3,4)$.
>>> soluzione
The radius towards $(3,4)$ has gradient $\tfrac43$; the tangent is perpendicular, with gradient $-\tfrac34$: $y-4=-\tfrac34(x-3)$, that is $3x+4y-25=0$. Check: the distance from the centre is $25/5=5$, equal to the radius.
:::

::: esercizio [blocco] A sliding line [medio]
As $k$ varies, study the position of the line $x-y+k=0$ with respect to the circle $x^2+y^2=8$.
>>> soluzione
The radius is $\sqrt8=2\sqrt2$, the distance of the line from the centre $|k|/\sqrt2$. The line is secant for $|k|<4$, tangent for $k=\pm4$, external for $|k|>4$.
:::

::: esercizio [blocco] A stone from the chimney [medio]
From the top of a pinnacle of the Obelisci Rinter, 16 m high, a stone leaves horizontally at 5 m/s. Neglecting air resistance, with the origin at the foot of the pinnacle, the trajectory is $y=16-\dfrac{g}{50}x^2$. Where does the stone hit the ground? Where are the focus and the directrix of the parabola?
>>> soluzione
With $y=0$: $x=\sqrt{800/g}\approx{{xc|2}}$ m. Rewritten as $x^2=-\tfrac{50}{g}(y-16)$, the parabola has vertex $(0,16)$, faces downwards and has $4p=50/g$, so $p\approx{{pf|2}}$ m. The focus is $(0;{{yf|1}})$ and the directrix the line $y\approx{{zf|1}}$.
:::

::: esercizio [blocco] The cross-section of a trunk [medio]
A trunk of the Silva lapidea Tonler, flattened during burial, has an elliptical cross-section 1.2 m wide and 0.8 m high. Write the equation of the section with its centre at the origin, find foci and eccentricity, and work out the area, which for an ellipse is $\pi ab$.
>>> soluzione
$a=0.6$, $b=0.4$: $\dfrac{x^2}{0.36}+\dfrac{y^2}{0.16}=1$. $c=\sqrt{0.36-0.16}=\sqrt{0.2}\approx0.45$, foci $(\pm0.45;0)$, $e\approx0.75$. The area is $\pi\cdot0.6\cdot0.4\approx0.75$ m², that of a circle of radius about 0.49 m.
:::

## Advanced level {#avanzato}

::: esercizio [blocco] Two radio stations [avanzato]
Two stations are at $A(-5,0)$ and $B(5,0)$, in kilometres. A receiver measures that the signal from $A$ travels 6 km more than the one from $B$. Write the hyperbola on which the receiver lies, its asymptotes, and the position of the receiver if it is on the line $y=8$.
>>> soluzione
$2a=6$, $a=3$, $c=5$, $b=\sqrt{25-9}=4$: $\dfrac{x^2}9-\dfrac{y^2}{16}=1$, right-hand branch, closer to $B$. Asymptotes $y=\pm\tfrac43x$. With $y=8$: $x^2=9(1+4)=45$, $x\approx6.71$. Check: the distances from $A$ and from $B$ are about 14.18 and 8.18 km, with a difference of 6.
:::

::: esercizio [blocco] A canonical form [avanzato]
Reduce $4x^2+9y^2-16x+54y+61=0$ to canonical form and find centre, semi-axes and foci.
>>> soluzione
$4(x-2)^2-16+9(y+3)^2-81+61=0$, that is $4(x-2)^2+9(y+3)^2=36$, and dividing: $\dfrac{(x-2)^2}9+\dfrac{(y+3)^2}4=1$. Ellipse with centre $(2,-3)$, $a=3$, $b=2$, $c=\sqrt5$; foci $(2\pm\sqrt5;-3)$.
:::

::: esercizio [blocco] A locus to be recognised [avanzato]
Find the locus of the points equidistant from $F(0,2)$ and from the line $y=-2$, and check the result in both directions.
>>> soluzione
$\sqrt{x^2+(y-2)^2}=|y+2|$; squaring, $x^2+y^2-4y+4=y^2+4y+4$, that is $x^2=8y$: a parabola with $p=2$. Conversely, if $x^2=8y$ then $y\ge0$ and the distance from $F$ is $\sqrt{8y+(y-2)^2}=\sqrt{(y+2)^2}=y+2$, equal to the distance from the line.
:::

::: esercizio [blocco] The views of the spring [avanzato]
The edge of the Scaturigo Lerfen is a circle of radius 12 m with its centre at the origin. A photographer stands at $(20,0)$. Find the two lines tangent to the edge that pass through the photographer, the points of contact and the angle between the two lines of sight.
>>> soluzione
The tangent segment measures $\sqrt{400-144}=16$ m. The points of contact have $x=144/20=7.2$ and $y=\pm\sqrt{144-51.84}=\pm9.6$. The tangents are $3x+4y-60=0$ and $3x-4y-60=0$, both at distance $60/5=12$ from the centre. The sine of the half angle is $12/20=0.6$, so the half angle is about 36.9° and the lines of sight form about 73.7°.
:::

::: esercizio [blocco] The orbit of a satellite [avanzato]
A satellite travels around the planet on an ellipse with the centre of the planet at one focus, at an altitude of 300 km at its lowest point and of 2000 km at its highest. Find the semi-major axis, the eccentricity, the semi-minor axis and the ratio between the speed at the lowest point and that at the highest.
>>> soluzione
The distances from the centre are $r_p\approx{{rp|0}}$ km and $r_a\approx{{ra|0}}$ km. $a=(r_p+r_a)/2\approx{{ap|0}}$ km, $c=(r_a-r_p)/2=850$ km, $e=c/a\approx{{ep|3}}$, $b=\sqrt{a^2-c^2}\approx{{bp|0}}$ km. By Kepler’s second law the ratio between the speeds is $r_a/r_p\approx{{rr|2}}$.
:::
