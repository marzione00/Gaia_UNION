---
id: m05
titolo: Triangles on a globe from the Camar mine
sottotitolo: A laboratory on a globe of glass blown from the mine’s silica, on which triangles are traced along great circles and their angles measured; the angular excess and the area according to Girard, the comparison with known areas, the weight of measurement errors in small triangles and the count of vertices, edges and faces of a geodesic lamp
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:miniera
concetti: spherical geometry and Girard's formula; Euler's formula and characteristic
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, paragraphs “Triangoli che abitano una sfera”, “Contare le lune per misurare un triangolo” and “Dagli angoli al numero delle facce”; the globe, the lamp and the measurements are invented
---
## Glass from the mine {#vetro}

In the Camar mine nine people extract silicates for the glass and the semiconductors of the colony {{colonia}}, which a rover takes to the city, 1.7 kilometres away. With a gravity 0.71 times that of the Earth loads weigh less than on Earth, and the conveyor belts are lighter. In the mine’s laboratory the glass produced by the colony’s furnace is tested, and Tarquinio Benincasa, who directs the mine, has made available to Domitilla Ciampolini’s class a globe of blown glass, a hollow sphere with a radius of 15 centimetres, and a geodesic lamp made of little triangular plates.

The aim of the laboratory is to check Girard’s formula by hand: the area of a triangle traced on a sphere of radius $R$ with arcs of great circles is $R^2(\alpha+\beta+\gamma-\pi)$, with the angles in radians. On the globe $R^2=225$ square centimetres.

## The materials and the method {#metodo}

To trace an arc of a great circle the class uses an elastic band stretched between two points of the globe: the elastic settles along the shortest path on the surface, which is precisely an arc of a great circle. The angles at the vertices are measured with a flexible protractor laid on the surface, between the tangents to the two arcs. Every angle is measured twice, by two different students, and the estimated uncertainty is one degree.

Gisella Frassinelli first traces two triangles of known area. The first has one vertex at the “pole” of the globe, marked by a dot of paint, and two on the “equator”, a quarter turn apart: it is an octant, an eighth of the sphere, with an area of $4\pi R^2/8=\pi R^2/2\approx353$ square centimetres. The second also has one vertex at the pole and two on the equator, a sixth of a turn apart: it occupies half of a slice of 60 degrees, and its area is $R^2\cdot\pi/3\approx236$ square centimetres. Then she traces a free triangle, with vertices chosen at random, and a small triangle, with sides of about 3 centimetres.

## The measurements {#misure}

The class gathers the angles in a table and works out the area with Girard’s formula, converting the excess from degrees to radians.

| triangle | angles measured (degrees) | sum | excess (rad) | Girard area (cm²) | expected area (cm²) |
|---|---|---|---|---|---|
| octant | 90, 91, 90 | 271 | 1.588 | 357 | 353 |
| half slice | 59, 90, 91 | 240 | 1.047 | 236 | 236 |
| free | 101, 74, 66 | 241 | 1.065 | 240 | unknown |
| small | 61, 60, 61 | 182 | 0.035 | 8 | about 4 |

For the octant the area calculated exceeds the expected one by four square centimetres, little more than one per cent; for the half slice it coincides. No triangle has a sum of the angles equal to 180 degrees: on the sphere the sum always exceeds the straight angle, and the excess is proportional to the area.

## The weight of uncertainty {#incertezza}

Domitilla asks the class to assess the uncertainty of the area. With one degree of uncertainty on each angle, the sum is uncertain by about two degrees, that is by $0.035$ radians, and the area by about $0.035\cdot225\approx8$ square centimetres. For large triangles it is a relative error of a few per cent, and the measurements of the octant and of the half slice lie within this margin.

For the small triangle the uncertainty is as large as the area itself. A plane equilateral triangle with sides of 3 centimetres has an area of about 3.9 square centimetres, and on a sphere with a radius of 15 centimetres such a small triangle has almost the same area, with an excess of about $3.9/225\approx0.017$ radians, that is one degree. The class measured an excess of two degrees: a single degree of error spread over the three angles is enough to double the area calculated. Gisella concludes that to measure curvature with angles triangles large compared with the radius are needed, or very precise instruments. It is the reason why on the surface of the planet, with a radius of thousands of kilometres, the excess of a triangle of a few kilometres is invisible to a school protractor.

## A whole slice {#spicchio}

To check Girard’s argument on lunes, Gisella traces on the globe two great semicircles from the pole to the opposite pole, with an angle of 60 degrees between them: a whole slice, which contains the half slice measured before and its copy in the southern hemisphere. Its area should be $2\alpha R^2=2\cdot\frac\pi3\cdot225\approx471$ square centimetres, twice that of the half slice, and a sixth of the surface of the globe, $4\pi R^2\approx2827$ square centimetres. The class checks the sixth with adhesive tape: six equal slices, side by side, cover the globe without overlapping. Domitilla observes that Girard’s formula is born precisely of this count, repeated with the six lunes generated by the sides of a triangle.

## A lamp to be counted {#lampada}

The geodesic lamp is an almost spherical polyhedron, made of little triangular plates joined along their edges. Tarquinio asks the class to count its vertices, edges and faces without skipping any, marking every element counted with a felt pen. The class finds 42 vertices, 120 edges and 80 faces. Domitilla has them work out $V-E+F=42-120+80=2$, the number predicted by Euler’s formula for every polyhedron that can be inflated until it becomes a sphere.

Domitilla shows the link with the globe. Projecting the lamp from its centre onto the sphere, every plate becomes a spherical triangle. At every vertex the angles make a complete turn, and the sum of all the angles is $2\pi V$. Adding the Girard areas of all the triangles we obtain the area of the sphere: $4\pi R^2=R^2(2\pi V-\pi F)$, that is $2V-F=4$. With 42 vertices, the formula predicts $F=80$ faces, and since every face has three edges shared two by two, $E=3F/2=120$. The count made by hand confirms the formula.

Gisella checks another rule. In the lamp every vertex is common to five or to six faces, and the sum of the degrees of the vertices, that is of the number of edges that arrive there, is $2E=240$. With twelve vertices of degree five and thirty of degree six we obtain $60+180=240$. They are the twelve “points” of the icosahedron from which the lamp was obtained.

## What remains {#bilancio}

On the globe the sum of the angles of a triangle always exceeds 180 degrees, and Girard’s formula turns the excess into an area that coincides with the expected one within the uncertainty of the measurements. The uncertainty weighs mainly on small triangles, whose excess is minimal. The same formula, added over all the faces of a geodesic lamp, produces Euler’s relation, which the direct count confirms.

## Check questions {#controllo}

::: esercizio A triangle with two right angles [base]
On the globe with a radius of 15 centimetres, a triangle has one vertex at the pole and two on the equator separated by 45 degrees. Work out the sum of the angles and the area.
>>> soluzione
The angles are 45, 90 and 90 degrees, with sum 225. The excess is 45 degrees, that is $\pi/4$, and the area is $225\pi/4\approx177$ square centimetres.
:::

::: esercizio A lamp with more faces [base]
Another geodesic lamp has 92 vertices and faces that are all triangular. How many faces and how many edges must it have?
>>> soluzione
From $2V-F=4$ we have $F=180$, and $E=3F/2=270$. Indeed $92-270+180=2$.
:::

::: esercizio The free triangle [medio]
For the free triangle of the table, what interval of areas is compatible with an uncertainty of one degree on each angle?
>>> soluzione
The sum lies between 238 and 244 degrees in the worst case, with an excess between 58 and 64 degrees, that is between 1.012 and 1.117 radians, and the area between about 228 and 251 square centimetres.
:::
