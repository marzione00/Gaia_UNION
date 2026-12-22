---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from an ellipse that may disappear to a tetrahedron that does not coincide with its mirror image, by way of a border between two centres, a vanishing point, a point of a Bézier curve, the orbits of a triangle, a Pythagorean triple, a sum on a cubic, a key exchange, a join, the Euler line, a transformation of the half-plane, hyperbolic distances, a polyhedron and the Koch snowflake
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: conics and quadratic forms; Voronoi cells; Euler line; rational points on conics; projective plane and points at infinity; elliptic curves and group law; elliptic curves over finite fields and cryptography; Bézier curves and de Casteljau's algorithm; Bernstein polynomials and joins; symmetry groups and dihedral group; actions, orbits and stabilisers; orientation and chirality; spherical geometry and Girard's formula; Euler's formula and characteristic; Möbius transformations and cross-ratio; Poincaré disc and hyperbolic geometry; fractals and similarity dimension
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, problems AV-P06.01–AV-P06.12; original problems written for this planet
---
## The data {#dati}

Some problems take up situations met in the colony {{colonia}} and in the nearby sites, such as the radio link’s curve modulo 17 or the joins of the tracks; the others are abstract problems. The coordinates are pure numbers, unless otherwise stated. On the curve $y^2=x^3+2x+2$ modulo 17 the point $P=(5,1)$ has order 19, and its first multiples are $2P=(6,3)$, $3P=(10,6)$, $4P=(3,1)$, $5P=(9,16)$, $6P=(16,13)$, $7P=(0,6)$, $8P=(13,7)$, $12P=(0,11)$ and $16P=(10,11)$.

## How to check a result {#verifica}

A conic is checked by completing the squares, and a border between two centres by substituting the midpoint of the segment. A point of a curve is checked by substituting it in the equation, modulo a prime too. A point of a Bézier curve is checked with the formula of the Bernstein polynomials, and a join by comparing the velocities on the two sides. An orbit is checked with the formula that links it to the stabiliser, a spherical area with the sum of the angles, an Euler characteristic with a second count.

The problems of the basic level apply a definition or a rule. Those of the intermediate level combine two steps, for example a sum of points and a check on the curve. Those of the advanced level ask you to choose the method and to verify the hypotheses. Domitilla Ciampolini advises always drawing the figure, even when the calculation does not need it, and comparing the result with the drawing.

## Basic level {#base}

::: esercizio An ellipse that may disappear [base]
Classify the locus $4x^2-8x+y^2+6y+c=0$ as $c$ varies, and give centre and semi-axes when it is an ellipse.
>>> soluzione
Completing the squares we have $4(x-1)^2+(y+3)^2=13-c$. For $c<13$ it is an ellipse with centre $(1,-3)$, with horizontal semi-axis $\sqrt{13-c}/2$ and vertical one $\sqrt{13-c}$; for $c=13$ it is the centre alone; for $c>13$ it is empty. The discriminant is always $-16$.
:::

::: esercizio The border between two centres [base]
Find the border between the Voronoi cells of the centres $(1,1)$ and $(5,3)$ and check that it passes through the midpoint.
>>> soluzione
Equating the squares of the distances we obtain $8x+4y=32$, that is $2x+y=8$. The midpoint $(3,2)$ satisfies it.
:::

::: esercizio A vanishing point [base]
At what point of the projective plane do the lines $3x-y+1=0$ and $3x-y-4=0$ meet?
>>> soluzione
With the homogeneous equations $3X-Y+Z=0$ and $3X-Y-4Z=0$, the difference gives $5Z=0$, so $Z=0$ and $Y=3X$: the point is $[1:3:0]$, the common direction.
:::

::: esercizio A point of a quadratic curve [base]
For the controls $(0,0)$, $(2,4)$ and $(4,0)$, find the point of the Bézier curve for $t=1/3$.
>>> soluzione
The weights are $(2/3)^2=4/9$, $2\cdot\frac13\cdot\frac23=4/9$ and $1/9$. The point is $\frac49(2,4)+\frac19(4,0)=(4/3,\,16/9)$.
:::

::: esercizio The orbits of a triangle [base]
The equilateral triangle has six symmetries. What is the stabiliser of a vertex, and how many orbits do the colourings of the vertices with two colours form?
>>> soluzione
The stabiliser contains the identity and the reflection in the axis through that vertex: the orbit has $6/2=3$ elements. The colourings are distinguished only by the number of coloured vertices, from zero to three: four orbits.
:::

## Intermediate level {#medio}

::: esercizio A triple from a slope [medio]
Use the slope $t=3/4$ to find a rational point of the unit circle and the associated Pythagorean triple, then reconstruct $t$.
>>> soluzione
$x=(1-9/16)/(1+9/16)=7/25$ and $y=(3/2)/(25/16)=24/25$: the triple is 7, 24, 25. We have $t=y/(x+1)=(24/25)/(32/25)=3/4$.
:::

::: esercizio A sum on a cubic [medio]
On the curve $y^2=x^3-x+1$ work out the sum of $(1,1)$ and $(-1,1)$, and check that the result lies on the curve.
>>> soluzione
The line is horizontal, $m=0$, and the third x-coordinate is $0-1+1=0$: the third point is $(0,1)$, and the sum is its reflection $(0,-1)$. Indeed $(-1)^2=0-0+1$.
:::

::: esercizio A key exchange [medio]
On the curve modulo 17 given in the data, with $a=3$ and $b=4$, which points travel over the channel and what is the common point?
>>> soluzione
$A=3P=(10,6)$ and $B=4P=(3,1)$ travel. The common point is $12P=(0,11)$, which both obtain, one as $3B$ and the other as $4A$.
:::

::: esercizio A join with different durations [medio]
A cubic ends with the controls $P_2=(0,2)$ and $P_3=(1,2)$ and is covered in three seconds. A second cubic starts from $Q_0=P_3$ and is covered in one second. Find $Q_1$ so that the velocity is continuous at the join.
>>> soluzione
The final velocity of the first stretch is $3(P_3-P_2)/3=(1,0)$. We need $3(Q_1-Q_0)=(1,0)$, so $Q_1=(4/3,\,2)$.
:::

::: esercizio An Euler line [medio]
In the triangle $A(0,0)$, $B(4,0)$, $C(1,3)$ find the circumcentre $O$ and the centroid $G$, obtain the orthocentre as $H=3G-2O$ and check it with two altitudes.
>>> soluzione
The perpendicular bisector of $AB$ is $x=2$, that of $AC$ is $x+3y=5$: $O=(2,1)$. The centroid is $G=(5/3,1)$, and $H=(5-4,3-2)=(1,1)$. The altitude from $C$ is $x=1$, the one from $A$, perpendicular to $BC$, is $y=x$: both pass through $(1,1)$.
:::

## Advanced level {#avanzato}

::: esercizio A transformation of the half-plane [avanzato]
For $f(z)=(z-i)/(z+i)$, work out the images of $i$, $2i$, 0, 1 and $\infty$. Where is the pole, and why does the real line go to the border of the unit disc?
>>> soluzione
The images are 0, $1/3$, $-1$, $-i$ and 1. The pole is $-i$, in the lower half-plane. For real $x$, numerator and denominator have the same modulus $\sqrt{x^2+1}$, so $|f(x)|=1$; the point 1 of the border is the image of $\infty$.
:::

::: esercizio Distances in the disc [avanzato]
In the Poincaré disc with scale $R$, work out the distance from the centre of the real points $1/3$ and $3/5$, and the distance between them with the formula $\rho=|w-z|/|1-\bar zw|$.
>>> soluzione
$d(0,1/3)=R\ln\frac{4/3}{2/3}=R\ln2$ and $d(0,3/5)=R\ln\frac{8/5}{2/5}=R\ln4$. We have $\rho=(3/5-1/3)/(1-1/5)=1/3$, and the distance is $R\ln\frac{4/3}{2/3}=R\ln2$, equal to the difference of the distances from the centre, as must happen on the same radius.
:::

::: esercizio A polyhedron and a spherical triangle [avanzato]
A convex polyhedron has 20 vertices and only triangular faces. Find edges and faces. Then work out the area of a spherical triangle with angles of 100, 80 and 60 degrees on a sphere of radius $R$.
>>> soluzione
From $V-E+F=2$ and $3F=2E$ we have $E=3V-6=54$ and $F=2V-4=36$. The angles add up to 240 degrees, the excess is 60 degrees, that is $\pi/3$, and the area is $\pi R^2/3$.
:::

::: esercizio The snowflake after three steps [avanzato]
For the Koch snowflake built on a triangle of area $A_0$, work out the area after three steps and the area that remains to be added in the limit. Why is the mere divergence of the lengths of the broken lines insufficient to conclude that the limit curve is infinitely long?
>>> soluzione
The increments are $A_0/3$, $4A_0/27$ and $16A_0/243$, and the area after three steps is $376A_0/243$. In the limit the area is $8A_0/5$, and $64A_0/1215$ is missing. A sequence of broken lines may oscillate more and more densely and converge to a shorter curve, like a staircase that approaches the diagonal; for Koch we use the fact that the vertices of every broken line lie on the limit curve in the same order.
:::

::: esercizio A labelled tetrahedron [avanzato]
Work out the oriented determinant of the tetrahedron $A=(0,0,0)$, $B=(2,0,0)$, $C=(0,1,0)$, $D=(0,0,1)$, then that of its image in the plane $y=0$, and the effect of an exchange of the labels $B$ and $C$. Can a rotation superimpose the tetrahedron on its image preserving the labels?
>>> soluzione
The matrix of the differences with respect to $A$ is diagonal with elements 2, 1 and 1: the determinant is 2. The reflection changes the sign of the second coordinate and the determinant becomes $-2$. Exchanging $B$ and $C$ exchanges two columns and changes the sign once more; for vertices with different labels, however, the exchange is forbidden. A rotation preserves the determinant, so it cannot superimpose the corresponding vertices.
:::
