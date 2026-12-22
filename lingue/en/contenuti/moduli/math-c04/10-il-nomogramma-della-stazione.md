---
id: m10
titolo: The nomogram of the station
sottotitolo: [sottotitolo] In the automatic weather station a laminated sheet makes it possible to solve equations by laying a ruler between two graduated scales; how a nomogram for sums works, how one is built for quadratic equations and what remains of an instrument born at the end of the nineteenth century
tipo: strumento
livello: applica
minuti: 30
luogo: sito:stazione
concetti: quadratic formula and discriminant; relations between coefficients and roots; linear systems and position of the lines; linear equations
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Completing the square” and “Relations between coefficients and roots”; Maurice d’Ocagne, Procédé nouveau de calcul graphique, Annales des Ponts et Chaussées, 1884; Maurice d’Ocagne, Traité de nomographie, Paris, 1899
---
## [tit] A sheet in the station {#scheda}

The Statio tempestatum Camo works on its own: it records the ground temperature, 87 degrees on average, and the pressure, 20.70 bar, and transmits the data to {{colonia}}. The technicians visit it once a month. Ortensia Balestrieri and Livia Righini go along on the December visit, and in the drawer of the control panel Livia finds a laminated sheet, yellowed, covered with graduated scales: parallel lines with numbers, a curve with more numbers, and a transparent ruler tied on with a string. A note by the first technicians explains that it is for doing sums when the station’s computer is switched off.

Ortensia recognises a nomogram, an instrument of graphical calculation that was very widely used between the end of the nineteenth century and the middle of the twentieth. It was invented by the French engineer Maurice d’Ocagne, who in 1884 published in the Annales des Ponts et Chaussées a new procedure of graphical calculation and in 1899 collected the theory in a treatise. The principle is always the same: the known values are read on two scales, a ruler is laid between the two points, and the result is read where the ruler cuts a third scale.

## [tit] The nomogram of a sum {#somma}

The first part of the sheet solves sums. There are three parallel vertical lines: scale $A$ on the left, scale $B$ on the right, scale $C$ exactly in the middle. On $A$ and $B$ the numbers are marked with the same spacing, for example one centimetre per degree. On $C$ the notches are half a centimetre per degree apart. When the ruler is laid from the value $a$ on $A$ to the value $b$ on $B$, the point where it cuts $C$ is at a height equal to the mean of the heights of the two ends, because it lies halfway: it is the property of the segment that joins the midpoints of the slanting sides of a trapezium. With the scale halved, that mean is read as the sum $a+b$.

The station uses this part for a recurring sum. The radiative equilibrium temperature of the planet, the one it would have without an atmosphere to hold back the heat, is 69 degrees; the greenhouse effect raises it by 18. Livia lays the ruler between 69 on scale $A$ and 18 on scale $B$, and on the central scale she reads 87: the mean ground temperature. If the greenhouse effect changed, the same ruler would give the new temperature without calculation.

The nomogram of the sum also solves the inverse equation. To know which greenhouse effect would produce a ground temperature of 95 degrees, we lay the ruler between 69 on $A$ and 95 on $C$, and extend it to $B$: we read 26. The same figure solves $69+x=95$, a linear equation, without algebraic transformations. In general a nomogram represents an equation in three variables, and solves it for the one we choose to read.

## [tit] The nomogram of a quadratic equation {#secondo}

The second part of the sheet is more surprising. Two vertical lines carry the coefficients $p$ and $q$ of the equation $z^2+pz+q=0$, the first on the left with the scale of $p$, the second on the right with the scale of $q$. Between the two runs a curve graduated with the values of $z$. To solve an equation we lay the ruler between the value of $p$ and that of $q$, and read the numbers of the curve at the points where the ruler cuts it: they are the roots.

Ortensia explains how the curve is built. We place the scale of $p$ on the line $x=0$, with the point of value $p$ at height $y=p$, and the scale of $q$ on the line $x=1$, with the point of value $q$ at height $y=q$. The line that joins the two points has equation $y=p+(q-p)\,x$. For each number $z$, we look for a point $(x_z,y_z)$ that lies on that line exactly when $z^2+pz+q=0$. The calculation leads to
$$x_z=\frac1{1+z},\qquad y_z=-\frac{z^2}{1+z},$$
for every $z$ different from $-1$. Indeed, substituting, the condition of alignment $y_z=p(1-x_z)+q\,x_z$ becomes, multiplied by $1+z$, the equation $-z^2=pz+q$, that is $z^2+pz+q=0$. The curve is drawn only once, working out the points for many values of $z$, and then serves for all equations.

Livia tries with $z^2-5z+6=0$. She lays the ruler between $-5$ on the scale of $p$ and $6$ on the scale of $q$: it cuts the curve at the points marked 2 and 3. With $z^2-4z+4=0$ the ruler grazes the curve at a single point, marked 2: the discriminant is zero and the root is double. With $z^2+z+3=0$ the ruler passes far from the curve: no real root, negative discriminant. The number of intersections of a line and a curve is a picture of the sign of the discriminant.

## [tit] Graduating the curve {#graduare}

Livia wants to understand how the first technicians drew the curve, and works out a few points. For $z=1$ we have $x=1/2$ and $y=-1/2$; for $z=2$, $x=1/3$ and $y=-4/3$; for $z=3$, $x=1/4$ and $y=-9/4$. As $z$ grows the points approach the scale of $p$ and go down lower and lower. For negative values the curve lies on the other side: with $z=-2$ we have $x=-1$ and $y=4$, to the left of the scale of $p$. The value $z=-1$ is excluded, because it makes the denominator zero. A graduated curve is therefore built point by point, with a table of values, and once drawn it turns every equation of the family into a gesture with the ruler.

## [tit] What the sheet can do, and what it cannot {#limiti}

The precision of a nomogram depends on the size of the drawing and on the care taken in reading: two or three significant figures, rarely more. Each sheet holds for a single equation, or for one family, and building it takes far more calculation than it saves in a single solution. The advantage lay in repeated use: an engineer who had to solve the same formula a hundred times with different data laid the ruler a hundred times, without mistakes in calculation. Nomograms were used for sizing pipes and beams, for ballistics, for navigation and for medicine, until electronic computers replaced them almost everywhere.

Two lessons remain. The first is that an equation in three variables can be thought of as a figure in which every alignment is a solution. The second is that an instrument without electricity goes on working when everything else is switched off, and this is why the first technicians had left it in the drawer.

Ortensia adds that many of today’s instruments keep the idea of the nomogram without showing it: a graph with two scales and a slider, on the screen of a tablet, does what the ruler did on the laminated sheet.

## Check questions {#controllo}

::: esercizio [blocco] The halved scale [medio]
Explain why, in the nomogram of the sum, the central scale must have notches with half the spacing of the side scales. What would be read if it had the same spacing?
>>> soluzione
The central point of the ruler lies at the mean height of the ends, $(a+b)/2$ in centimetres. For that point to carry the number $a+b$, the central scale must count one unit every half centimetre. With the same spacing as the side scales we would read the mean $(a+b)/2$ instead of the sum.
:::

::: esercizio [blocco] The ruler and the roots [medio]
Using the relations between coefficients and roots, predict where the ruler laid between $p=-7$ and $q=10$ cuts the curve of the nomogram for quadratic equations.
>>> soluzione
The roots of $z^2-7z+10=0$ have sum 7 and product 10: they are 2 and 5. The ruler cuts the curve at the points marked 2 and 5. The discriminant, $49-40=9$, is positive and confirms two intersections.
:::

::: esercizio [blocco] A point on the curve [medio]
Work out the coordinates of the point of the curve that carries the value $z=1$, and check that the ruler laid between $p=-3$ and $q=2$ passes through that point.
>>> soluzione
With $z=1$ we have $x=1/2$ and $y=-1/2$. The line between $(0,-3)$ and $(1,2)$ has equation $y=-3+5x$, and for $x=1/2$ it gives $y=-1/2$: the point is on the line. Indeed 1 is a root of $z^2-3z+2=0$.
:::
