---
id: m01
titolo: The grid of the colony
sottotitolo: [sottotitolo] A field chapter in the symbiotic colony, where a cartographer draws the living pods on a coordinate grid, to learn the distance between two points obtained from Pythagoras’ theorem, the midpoint, the idea of a geometric locus and the perpendicular bisector of a segment checked in both directions
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: Cartesian coordinates; distance between two points; midpoint; geometric locus; perpendicular bisector of a segment
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraphs “Pitagora e distanza cartesiana”, “Coordinate, distanze e punti medi” and “Equazioni di luoghi e appartenenza”; unit “Analytic geometry” of the guided path
c-p10: 10*gRel
---
## [tit] A map to be redone {#mappa}

The colony {{colonia}} grew without a rigid plan. Around the central hall, year after year, living pods, living towers, membrane greenhouses and bioreactors were added, connected by walkways that follow the ground. The air at the surface has a pressure of {{pBar|2}} bar and an average temperature of {{Tc|0}} degrees, and with a gravity {{gRel|2}} times the Earth’s ten tonnes of material weigh as much as {{p10|1}} tonnes on Earth. The old maps are hand-drawn sketches, and the council has asked the cartographer Ercole Canossa to redo them so that anyone can calculate distances and positions without measuring them again.

Ercole welcomes Ludmilla Ghislieri’s class into the laboratory. Fulvio Gherardesca, a student, asks how one can “calculate” a distance instead of measuring it. Ercole answers that all it takes is a grid, an ancient theorem and a little algebra.

## [tit] The grid {#griglia}

Ercole fixes the origin at the centre of the central hall. He draws two perpendicular lines: the $x$ axis towards the east and the $y$ axis towards the north, with the same unit of measurement, one metre. Every point of the colony is identified by an ordered pair of numbers, its coordinates: the first says how many metres we move towards the east, the second how many towards the north. A negative number indicates the opposite displacement, towards the west or towards the south. The school pod is at $A(10,10)$, ten metres to the east and ten to the north of the centre. The main bioreactor is at $B(50,40)$.

The order of the numbers matters. The point $(50,40)$ and the point $(40,50)$ are different, and swapping them is one of the most common mistakes in maps. Coordinates turn every point of the colony into a pair of numbers, and every geometrical question into a calculation.

## [tit] Pythagoras’ theorem {#pitagora}

To calculate a distance we need Pythagoras’ theorem: in a right-angled triangle the square of the hypotenuse is equal to the sum of the squares of the other two sides, called the legs. Ludmilla shows the class the proof she prefers. We take four copies of a right-angled triangle with legs $a$ and $b$ and hypotenuse $c$, and arrange them inside a square of side $a+b$, one in each corner, with the hypotenuses facing inwards. In the centre a square of side $c$ is left: each of its angles is a right angle, because the other two acute angles of each triangle add up to 90 degrees.

Comparing the areas, the large square is $(a+b)^2$, and it contains four triangles of area $ab/2$ and the central square of area $c^2$:
$$(a+b)^2=4\cdot\frac{ab}2+c^2,\qquad a^2+2ab+b^2=2ab+c^2,\qquad c^2=a^2+b^2.$$
The proof holds for every right-angled triangle, even though the drawing shows only one, because it does not use any particular measurement.

Fulvio asks whether the converse also holds: if in a triangle the square of one side is equal to the sum of the squares of the other two, is the triangle right-angled? Ludmilla answers that it is, and that Euclid proves it in proposition 48 of the first book of the Elements, immediately after the theorem. The builders of the colony use it to mark out right angles on the ground with a rope divided into stretches of 3, 4 and 5 metres.

## [tit] The distance between two points {#distanza}

To go from the school $A(10,10)$ to the bioreactor $B(50,40)$ we move $50-10=40$ metres towards the east and $40-10=30$ metres towards the north. The two displacements are the legs of a right-angled triangle with its hypotenuse on the segment $AB$, because the axes are perpendicular. By Pythagoras,
$$AB=\sqrt{40^2+30^2}=\sqrt{2500}=50\ \text{metres}.$$
In general, for $A(x_1,y_1)$ and $B(x_2,y_2)$ the displacements along the axes are $x_2-x_1$ and $y_2-y_1$, which may be negative; the lengths of the legs are their absolute values, but on squaring the sign disappears, and the formula is
$$AB=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}.$$
Swapping the two points changes the sign of the displacements and leaves the distance unchanged. Fulvio checks with the tallest living tower, at $C(-20,25)$: from the school, the displacements are $-30$ and $15$, and the distance is $\sqrt{900+225}=\sqrt{1125}\approx33.5$ metres.

On a single line the formula reduces to $|x_2-x_1|$, the absolute value of the difference of the abscissae: the distance is always positive or zero, while the displacement has a sign and indicates a direction.

## [tit] Distances as the crow flies and along the walkways {#passerelle}

Fulvio points out that nobody walks from the school to the bioreactor as the crow flies: the main walkways run from east to west and from north to south. Along the walkways the route is 40 metres towards the east and 30 towards the north, 70 metres in all, while the straight-line distance is 50. Ercole explains that both measurements are useful. The first, the sum of the absolute values of the displacements, is needed for working out walking times; the second is needed for cables, aerials and everything that goes straight. The straight-line distance never exceeds the one along the walkways, because in a triangle the hypotenuse is shorter than the sum of the legs, and the two coincide only when one of the two displacements is zero.

## [tit] The midpoint {#medio}

The colony wants to install a radio repeater halfway between the school and the bioreactor. The midpoint of a segment halves both displacements, so its coordinates are the means of the coordinates of the end points:
$$M=\left(\frac{x_1+x_2}2,\frac{y_1+y_2}2\right).$$
For $A(10,10)$ and $B(50,40)$ we obtain $M(30,25)$. Fulvio checks with the distances: from $M$ to the school, $\sqrt{20^2+15^2}=25$ metres; from $M$ to the bioreactor, again 25 metres. The midpoint is equidistant from the end points and lies on the segment.

## [tit] Beyond the midpoint {#divisione}

In the end the repeater has to be moved from the midpoint, because the ground there is too soft. Ercole proposes moving it to a quarter of the way from the school. The same reasoning as for the midpoint works with any fraction: a point that lies at a fraction $t$ of the way from $A$ to $B$ is obtained by adding to the coordinates of $A$ the fraction $t$ of each displacement,
$$P=\big(x_1+t\,(x_2-x_1),\;y_1+t\,(y_2-y_1)\big).$$
With $t=\tfrac14$ we obtain $P(10+10,\;10+7.5)=(20;17.5)$. The midpoint is the case $t=\tfrac12$, the end points the cases $t=0$ and $t=1$. Fulvio checks that the distance from $A$ is a quarter of 50 metres: $\sqrt{10^2+7.5^2}=12.5$. The formula describes all the points of the segment when $t$ varies between 0 and 1, and it is the first example of a curve described by a parameter.

## [tit] The scale of the map {#scala}

For printing, Ercole reduces the map to a scale of 1:500: one centimetre on the sheet corresponds to 500 centimetres, that is 5 metres, on the ground. Fulvio wonders whether the formulas still hold on the sheet. Reducing the map means dividing all the coordinates by the same number: the school goes from $(10,10)$ metres to $(2,2)$ centimetres, the bioreactor from $(50,40)$ metres to $(10,8)$ centimetres. The differences of the coordinates are divided by the same factor, and with them the distance, because

$$\sqrt{(kx)^2+(ky)^2}=k\sqrt{x^2+y^2}\quad\text{for every }k>0.$$

On the sheet the school and the bioreactor are $\sqrt{64+36}=10$ centimetres apart, which correspond to the 50 metres calculated on the ground. The midpoint is transformed in the same way too: the midpoint on the sheet corresponds to the midpoint on the ground. A scale preserves shapes, angles and the ratios between distances.

Areas behave differently. A rectangular greenhouse 20 metres by 12, that is 240 square metres, becomes on the sheet a rectangle of 4 centimetres by 2.4, that is 9.6 square centimetres. Both sides are divided by 500, and the area is divided by $500^2=250{,}000$: indeed 240 square metres are 2,400,000 square centimetres, and divided by 250,000 they give 9.6. Ludmilla points out the typical mistake, dividing the area by the scale factor instead of by its square.

## [tit] Geometric loci {#luoghi}

Ercole introduces a more general idea. A geometric locus is the set of all the points that have a certain property, and of those points only. The circle is the locus of the points at a fixed distance from a centre; its equation translates the property into an equality between coordinates. For example, the locus of the points 50 metres from the central hall is described by $x^2+y^2=2500$: the bioreactor $(50,40)$ does not belong to it, because $2500+1600$ exceeds 2500; the point $(30,40)$ does, because $900+1600=2500$. Checking whether a point belongs to a locus means substituting both coordinates into the equation.

An equation in $x$ and $y$ describes a curve, which may also differ from the graph of a function: the circle has two points with the same abscissa, one above and one below the centre, and so it cannot be written as $y$ equal to a single expression in $x$.

## [tit] The perpendicular bisector of a segment {#asse}

The council asks for a place for a new well, equidistant from two living pods, one at $P_1(-20,0)$ and the other at $P_2(20,0)$. Ercole asks the class to find all the possible points. A generic point $P(x,y)$ must satisfy $PP_1=PP_2$. The distances are positive or zero, so their squares can be compared without changing the condition:
$$(x+20)^2+y^2=(x-20)^2+y^2,\qquad x^2+40x+400=x^2-40x+400,\qquad80x=0.$$
What is left is $x=0$, while $y$ is free. The locus is the vertical line through the origin: perpendicular to the segment $P_1P_2$ and passing through its midpoint. It is the perpendicular bisector of the segment.

Ludmilla insists on a check that is often forgotten. The calculation has shown that every equidistant point has $x=0$; we must also show the converse, that is that every point with $x=0$ is equidistant. Taking $P(0,y)$, the two distances both equal $\sqrt{400+y^2}$. The equation therefore describes all the required points and only those. Without the check in both directions, an equation might contain extra points or lose some.

The well can stand at any point of the bisector, and the choice will depend on other things: the ground, the aquifer, the distance from the walkways. Mathematics has reduced an infinity of possible places to one line.

## What remains {#bilancio}

A coordinate grid turns points into pairs of numbers. Pythagoras’ theorem, proved by comparing areas, gives the distance between two points starting from the displacements along the axes; the midpoint has as its coordinates the means of the coordinates. A geometric locus is the set of the points with a property, and its equation is obtained by translating the property for a generic point; the check in both directions guarantees that the equation describes all of those points and no others. The perpendicular bisector of a segment, the locus of the points equidistant from its ends, is the first line found with this method. Ercole’s new map, hanging in the central hall, carries a ten-metre grid and the coordinates of every pod.

## Check questions {#controllo}

::: esercizio [blocco] A distance [base]
Work out the distance between $A(1,2)$ and $B(4,6)$ and the midpoint of the segment.
>>> soluzione
The displacements are $4-1=3$ and $6-2=4$, so $AB=\sqrt{9+16}=5$. The midpoint is $M\left(\tfrac{1+4}2,\tfrac{2+6}2\right)=\left(\tfrac52,4\right)$.
:::

::: esercizio [blocco] Membership [base]
Do the points $(3,4)$, $(-4,3)$ and $(2,2)$ belong to the locus $x^2+y^2=25$? What does the locus describe?
>>> soluzione
$9+16=25$ and $16+9=25$: the first two belong. $4+4=8$, different from 25: the third does not. The locus is the circle with centre at the origin and radius 5, the set of the points at distance 5 from the origin.
:::

::: esercizio [blocco] A perpendicular bisector [base]
Find the locus of the points equidistant from $A(0,0)$ and $B(4,0)$ and check that $P(2,3)$ belongs to it.
>>> soluzione
From $x^2+y^2=(x-4)^2+y^2$ we obtain $8x=16$, that is $x=2$: the vertical line through the midpoint $(2,0)$. For $P(2,3)$ the two distances both equal $\sqrt{4+9}=\sqrt{13}$.
:::
