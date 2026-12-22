---
id: m12
titolo: The fragments of the Toora wreck
sottotitolo: [sottotitolo] The positions of six fragments of a crashed courier, surveyed on a grid, give distances with Pythagoras, the centroid of the three largest pieces with the mean of the coordinates and with the medians, the area of the triangle that joins them with Heron’s formula and by decomposition, and the radius of the area to be fenced off
tipo: dati
livello: applica
minuti: 35
luogo: sito:relitto
concetti: Pythagorean theorem; medians and centroid; Heron's formula; areas of polygons; circumference and circle
fonti: [fonti] Matematica di base, course book, chapter “Geometria elementare”, paragraphs “Pitagora e teoremi di Euclide”, “Quattro centri, quattro costruzioni” and “Aree: ricondurre a forme conosciute”; the positions and the masses of the fragments are invented
---
## [tit] The courier and its pieces {#relitto}

The Naufragium Toora is a courier that crashed thirty-one years ago during the descent towards {{colonia}}, because of a failure of the braking engines. Without an atmosphere to slow it, the descent depended entirely on the engines, and on impact the hull broke in two. Ottorino Pagliarini wants to recover the panels that can still be used, and before sending the rovers he asks for the area of the fragments to be marked off, since it is still dangerous because of the sharp metal sheets. Ersilia Mancuso entrusts the class with the survey already made by the technicians and asks it to draw from it everything that can be drawn.

## The data {#dati}

The technicians planted a peg beside the front half of the hull and measured the positions of the main fragments on a grid oriented with the $x$ axis towards the east and the $y$ axis towards the north, in metres, also estimating the masses.

| Fragment | $x$ (m) | $y$ (m) | Mass (t) |
|---|---|---|---|
| F1, front half of the hull | 0 | 0 | 14 |
| F2, rear half of the hull | 60 | 25 | 16 |
| F3, engine block | 95 | $-10$ | 3 |
| F4, tank | 30 | 70 | 1.5 |
| F5, aerial | $-20$ | 40 | 0.5 |
| F6, cover panel | 75 | 55 | 1 |

They also measured with the tape the distances between the three largest pieces: F1–F2 65.0 m, F2–F3 49.5 m, F1–F3 95.5 m.

## [tit] The distances from the grid {#distanze}

Damiano Casadei checks the tape measurements with the coordinates. The distance between two points of the grid is the hypotenuse of a right-angled triangle whose shorter sides equal the differences of the coordinates. Between F1 and F2 these sides are 60 and 25 m, and the distance $\sqrt{3600+625}=\sqrt{4225}=65$ m. Between F2 and F3 they are 35 and 35 m, and the distance $\sqrt{2450}\approx49.5$ m. Between F1 and F3 they are 95 and 10 m, and the distance $\sqrt{9125}\approx95.5$ m. The measurements agree to a tenth of a metre. The triangle of the three largest pieces satisfies the triangle inequality with a wide margin, $65+49.5=114.5>95.5$, and the longest side, F1–F3, lies opposite the angle at F2, the greatest of the triangle.

## [tit] The centroid of the three pieces {#baricentro}

The centroid of a triangle is the point where the three medians meet, the segments that join each vertex to the midpoint of the opposite side. In coordinates it is the mean of the coordinates of the vertices:
$$G=\left(\frac{0+60+95}{3},\ \frac{0+25-10}{3}\right)\approx(51.7;\ 5.0).$$
Damiano checks with a median. The midpoint of the side F2–F3 is $(77.5;\ 7.5)$. The centroid divides each median in the ratio $2:1$ starting from the vertex: leaving F1 and covering two thirds of the segment towards $(77.5;\ 7.5)$ we arrive at $(51.7;\ 5.0)$, the same point.

The centroid of the triangle is the point of balance of a uniform triangular plate, and it coincides with the point of balance of three equal masses placed at the vertices. The three fragments, however, have different masses. Ersilia shows that the mean of the coordinates weighted with the masses gives the centre of mass of the six fragments: with a total mass of 36 t,
$$\bar x=\frac{14\cdot0+16\cdot60+3\cdot95+1.5\cdot30+0.5\cdot(-20)+1\cdot75}{36}\approx37.6\ \text{m},$$
and similarly $\bar y\approx15.3$ m. The two halves of the hull, which on their own make 30 t, pull the point towards the segment F1–F2.

## [tit] The area of the triangle, in two ways {#area}

To estimate the surface to be cleared, the class works out the area of the triangle of the three largest pieces. With Heron’s formula, from the three sides measured with the tape: the semiperimeter is $s=(65.0+49.5+95.5)/2=105.0$ m, and
$$K=\sqrt{105.0\cdot40.0\cdot55.5\cdot9.5}\approx1488\ \text{m}^2.$$

Damiano also works out the area from the coordinates, reducing it to known shapes. The triangle lies inside the rectangle with $x$ between 0 and 95 and $y$ between $-10$ and 25, of area $95\cdot35=3325$ m². Between the triangle and the rectangle three right-angled triangles are left: one with sides 25 and 60 m, at the top left, of area 750 m²; one with sides 35 and 35 m, at the top right, of area 612.5 m²; one with sides 10 and 95 m, at the bottom, of area 475 m². Taking them away, the area of the triangle is $3325-1837.5=1487.5$ m². The two methods agree within one square metre, and the small difference comes from the rounding of the distances.

## [tit] The area to be fenced off {#zona}

Ottorino wants a circular fence that contains all the fragments, with its centre at the centroid of the three largest pieces, where the rovers will be parked. The class works out the distance of each fragment from $G$ with Pythagoras: F2 21.7 m, F3 45.9 m, F1 51.9 m, F6 55.2 m, F4 68.5 m, F5 79.8 m. The most distant fragment is the aerial, and with a margin of 10 m the radius of the fence is 90 m. The fenced area is $\pi\cdot90^2\approx25{,}400$ m², more than sixteen times the area of the triangle: the light fragments flew far from the two halves of the hull.

Damiano observes that the smallest circle containing all the fragments would have another centre. The centroid is a convenient choice for the rovers, and it leaves wide empty areas to the south-east; a tighter fence would require searching for the centre that makes the distance from the farthest fragment as small as possible.

## [tit] What the data do not say {#limiti}

Damiano would like to reconstruct the direction from which the courier was arriving. The three largest pieces are lined up roughly from west to east-south-east, and the light fragments lie scattered to the north. The arrangement suggests a motion towards the east, but to assert it essential data are missing, beginning with the point of first contact with the ground, and without an atmosphere the light fragments flew off in all directions after the impact, guided only by the velocity they had at the moment of the break-up. To reconstruct the trajectory the crater of the crash and the orientation of the furrows in the ground would be needed. Ersilia points out that recognising when the data are not enough is part of the work, as much as the calculation.

## What the data say {#bilancio}

The distances between points of a grid are calculated with Pythagoras, and they check the measurements made by hand. The centroid of a triangle is the mean of the coordinates of the vertices, and divides each median in the ratio $2:1$; with different masses, the weighted mean gives the centre of mass. The area of a triangle is obtained from the sides with Heron’s formula, or from the coordinates by subtracting from a rectangle the right-angled triangles left over, and the two methods check each other. The area of the fragments is much larger than the triangle of the largest pieces, and Ottorino sends the rovers with a fence of 90 metres.

## Check questions {#controllo}

::: esercizio [blocco] The centroid of three points [medio]
Work out the centroid of the triangle with vertices $(0;0)$, $(6;0)$ and $(0;8)$, and check that its distance from the vertex $(0;0)$ is two thirds of the median that starts from that vertex.
>>> soluzione
$G=(2;\ 8/3)$. The median from $(0;0)$ goes to the midpoint $(3;4)$, and is 5 long; the distance of $G$ from the origin is $\sqrt{4+64/9}=\sqrt{100/9}=10/3$, that is two thirds of 5.
:::

::: esercizio [blocco] Heron and the right angle [medio]
Check with Heron’s formula the area of the triangle with sides 6, 8 and 10, and compare it with half the product of the two shorter sides.
>>> soluzione
$s=12$, $K=\sqrt{12\cdot6\cdot4\cdot2}=\sqrt{576}=24$, like $6\cdot8/2$.
:::

::: esercizio [blocco] A triangle from the coordinates [medio]
Work out the area of the triangle with vertices F2, F4 and F6 by decomposition within the rectangle that contains it.
>>> soluzione
F2 $(60;25)$, F4 $(30;70)$, F6 $(75;55)$. The rectangle with $x$ between 30 and 75 and $y$ between 25 and 70 has area $45\cdot45=2025$ m², and F2 lies on the lower side, F4 at the top left corner, F6 on the right side. Three right-angled triangles are left out: at the bottom left, with sides 30 and 45 m, area 675 m²; at the top right, with sides 45 and 15 m, area 337.5 m²; at the bottom right, with sides 15 and 30 m, area 225 m². The area sought is $2025-1237.5=787.5$ m².
:::
