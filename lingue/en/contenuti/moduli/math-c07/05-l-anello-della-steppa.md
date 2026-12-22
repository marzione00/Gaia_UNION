---
id: m05
titolo: The ring of the steppe
sottotitolo: [sottotitolo] A laboratory at the Excubitorium Toca, where a ring of cushion plants is measured to find its centre and radius with two methods, the crossing of the perpendicular bisectors of two chords and a linear system in the coefficients of the equation, and where the extra measurements serve to estimate the error
tipo: laboratorio
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: circle, centre and radius; perpendicular bisector of a segment; midpoint; parallel and perpendicular lines; distance between two points; geometric locus
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraphs “Equazioni di luoghi e appartenenza” and “Circonferenze: distanza costante”; the measurements are invented, rounded to the decimetre
---
## [tit] A ring in the steppe {#anello}

The Excubitorium Toca, one kilometre from the base of {{colonia}}, houses ten researchers who study the drought, the resistance of the plants of the steppe and the endemic species Stylorinia steppica. Saverio Lambertini, the botanist, has found a few hundred metres from the outpost an almost perfect ring of cushion plants of the species Pulviveria viridis. In the centre the earth is bare. Saverio has a hypothesis: a single plant, long ago, began to grow in the centre and spread outwards; the old part, in the centre, died, and what is left is a ring that goes on expanding. To test it he has to measure the radius of the ring today and again in a few years’ time.

Fulvio Gherardesca and Ludmilla Ghislieri’s class help him with the laboratory. The task is to find the centre and the radius of the ring without being able to stand in the centre with a tape measure, because there the ground is fragile and treading on it would alter the experiment.

## [tit] The measurements {#misure}

Saverio plants a stake outside the ring as the origin, and with the rangefinder he measures the coordinates of three plants on the ring, in metres: $A(3,5)$, $B(8,10)$ and $C(12,8)$. Before calculating, Fulvio recalls that through three points that form a triangle there passes one and only one circle, the one circumscribed about the triangle $ABC$.

## [tit] First method: the perpendicular bisectors of the chords {#assi}

The centre of a circle is equidistant from all its points, so it lies on the perpendicular bisector of every chord. It is enough to find the bisectors of two chords and intersect them.

For the chord $AB$, the midpoint is $(5.5;7.5)$ and the gradient of $AB$ is $(10-5)/(8-3)=1$. The bisector is perpendicular, with gradient $-1$, and passes through the midpoint: $y-7.5=-(x-5.5)$, that is $x+y=13$.

For the chord $BC$, the midpoint is $(10,9)$ and the gradient of $BC$ is $(8-10)/(12-8)=-\tfrac12$. The bisector has gradient 2: $y-9=2(x-10)$, that is $y=2x-11$.

Substituting the second into the first, $x+2x-11=13$, that is $x=8$, and then $y=5$. The centre is $(8,5)$. The radius is the distance from the centre to one of the three points: from $A$, $\sqrt{25+0}=5$ metres. Fulvio checks with the other two: from $B$, $\sqrt{0+25}=5$; from $C$, $\sqrt{16+9}=5$. The three points lie on the circle $(x-8)^2+(y-5)^2=25$.

The third bisector, that of the chord $AC$, must pass through the centre too: it is the reason why the three perpendicular bisectors of the sides of a triangle always meet at one point. Fulvio checks it: the midpoint of $AC$ is $(7.5;6.5)$, the gradient of $AC$ is $\tfrac39=\tfrac13$, the bisector has gradient $-3$ and equation $y-6.5=-3(x-7.5)$, which for $x=8$ gives $y=5$.

## [tit] Second method: a linear system {#sistema}

Ludmilla proposes a second method, which uses the expanded form of the equation, $x^2+y^2+Dx+Ey+F=0$. Every point of the circle must satisfy it, and substituting the coordinates of the three points we obtain three linear equations in the unknowns $D$, $E$, $F$:
$$\begin{cases}3D+5E+F=-34\\8D+10E+F=-164\\12D+8E+F=-208.\end{cases}$$
The equations are linear because the squares of the coordinates are known numbers, which end up in the constant term. Subtracting the first from the second we obtain $5D+5E=-130$, that is $D+E=-26$; subtracting the second from the third, $4D-2E=-44$, that is $2D-E=-22$. Adding the two, $3D=-48$, so $D=-16$, $E=-10$, and from the first $F=-34+48+50=64$. The equation is $x^2+y^2-16x-10y+64=0$, and completing the squares we find $(x-8)^2+(y-5)^2=25$ again.

The two methods give the same result by different routes: the first uses the geometry of the bisectors, the second the algebra of systems. Fulvio remarks that the second lends itself better to a program, because it is always the same system, whatever the points.

## [tit] A system for every triple {#programma}

Fulvio wants to write the second method in general form, for a program that receives any three points. The centre $X(x,y)$ is equidistant from $A$, $B$ and $C$. Equating the squares of the distances from $A$ and from $B$, the terms $x^2$ and $y^2$ cancel and a linear equation is left; the same happens for $A$ and $C$. With the points of the laboratory we obtain
$$10x+10y=130,\qquad 18x+6y=174,$$
that is $x+y=13$ and $3x+y=29$, from which once more $x=8$ and $y=5$. The first equation is the bisector of the chord $AB$, the second that of the chord $AC$: the algebraic method and the geometrical one are the same method written in two ways.

The program has to know when to stop. The system has one and only one solution if the determinant of the coefficients is different from zero; here it is $10\cdot6-10\cdot18=-120$. The determinant vanishes when the displacements from $A$ to $B$ and from $A$ to $C$ are proportional, that is when the three points are in line, and then the bisectors of the chords are parallel. Fulvio adds a check to the program: if the determinant is very small compared with the coefficients, the three points are almost in line, the centre turns out to be very far away and very sensitive to errors of measurement, and it is best to choose other plants of the ring.

## [tit] The extra measurements {#errori}

Three measurements determine the circle exactly, and precisely for this reason they are silent about errors, because any triple of points not in line has its own circle. Saverio therefore measures another two plants of the ring: $D(8.2;-0.1)$ and $E(13.1;4.6)$. Their distances from the centre found are $\sqrt{0.04+26.01}\approx5.10$ and $\sqrt{26.01+0.16}\approx5.12$ metres, a little more than 5. The deviations, one or two decimetres, are of the order of the size of a cushion plant, and they say that the ring is not a perfect circle, or that the centre is slightly displaced.

With five points the problem is overdetermined: no circle passes exactly through all of them. We can look for the circle that passes closest to the whole set of points, with the method of least squares, which once again leads to a linear system in $D$, $E$, $F$. For the laboratory Saverio is content with a simpler estimate: the mean of the five distances from the centre, about 5.04 metres, with an uncertainty of about one decimetre.

## [tit] The age of the ring {#eta}

Saverio has read in an old report of the outpost that similar rings grow by about ten centimetres a year. If the growth has been constant, the ring would be about fifty years old. The estimate depends on a strong hypothesis, constant growth, and Saverio will check it by repeating the measurement in two years’ time: if the radius has increased by about 20 centimetres, the hypothesis will hold. With an uncertainty of one decimetre on each measurement, Fulvio points out that two years are barely enough to distinguish the growth from the error, and he proposes repeating the measurement with ten points instead of five.

## What remains {#bilancio}

Three points not in line determine a circle. The centre is found by intersecting the perpendicular bisectors of two chords, because it is equidistant from all the points of the curve; or by solving a linear system in the coefficients of the expanded equation. The extra measurements serve to estimate the error, and they turn the problem into an overdetermined one, which is solved by looking for the curve closest to the data. The determinant of the system flags points that are in line or almost in line, for which the centre becomes unstable. The stake at the origin stays planted outside the ring, with a tag that gives the centre and the radius measured, for whoever repeats the measurements.

## Check questions {#controllo}

::: esercizio [blocco] The circle through three points [medio]
Find the centre and radius of the circle through $(0,0)$, $(6,0)$ and $(0,8)$.
>>> soluzione
The bisector of the chord between $(0,0)$ and $(6,0)$ is $x=3$; that of the chord between $(0,0)$ and $(0,8)$ is $y=4$. The centre is $(3,4)$ and the radius is $\sqrt{9+16}=5$. The centre is the midpoint of the hypotenuse of the right-angled triangle formed by the three points.
:::

::: esercizio [blocco] Three points in line [medio]
Why does no circle pass through the points $(1,1)$, $(2,2)$ and $(4,4)$? What happens to the bisectors of the chords?
>>> soluzione
The three points lie on the line $y=x$. The bisectors of the chords are all perpendicular to that line, and so parallel to one another and without common points. There is no point equidistant from the three points, and with it the centre is missing.
:::

::: esercizio [blocco] A deviation [medio]
A sixth point of the ring measures $(3.2;4.6)$. Work out its distance from the centre $(8,5)$ and the deviation from the radius of 5 metres.
>>> soluzione
The distance is $\sqrt{4.8^2+0.4^2}=\sqrt{23.04+0.16}\approx4.82$ metres. The deviation is about $-0.18$ metres: the point lies a little inside the circle.
:::
