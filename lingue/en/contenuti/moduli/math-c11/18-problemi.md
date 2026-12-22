---
id: m18
titolo: Problems
sottotitolo: [sottotitolo] Fifteen problems on three levels, from the angles between two corridors to the horizon seen from the top of a monolith, with the observatory track, the triangle between the colony and two outposts, a tank in the shape of a truncated cone, the circle inscribed in a slab and a crater twice as large
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: parallel lines and transversals; sum of the angles of a triangle; triangle inequality; similarity and scale ratio; Pythagorean theorem; Euclid's theorems; perpendicular bisectors, angle bisectors and circles; areas of polygons; Heron's formula; circumference and circle; central and inscribed angles; prisms and cylinders; pyramids and cones; sphere and Cavalieri's principle; scaling laws for areas and volumes
fonti: [fonti] Matematica di base, course book, chapter “Geometria elementare”, paragraphs “Ripasso e collegamenti” and “Quesiti a scelta multipla”; original problems written for this planet
c-hm: sqrt(2*R*1000*44)/1000
---
## The data {#dati}

The problems concern {{colonia}} and its surroundings. The planet is a sphere with a radius of {{R|0}} km. The Excubitorium Dune is 1.5 km from the base, the Excubitorium Tenne 1.9 km. The Monolithus Rinbe is 44 m high and 182 m long; the Crater Ulmi is 81 m wide and 8 m deep. The track of the dome of the Observatorium Ramar has a diameter of 8 m. The other data are in the texts.

## How to check a result {#verifica}

Before calculating, draw the figure and mark the data, distinguishing the lengths given from those to be found. An area is expressed in square units and a volume in cubic units, and a result with the wrong units reveals a mistake in the formula. Heights are shorter than slanting sides, and the slant heights of cones are longer than their heights. For similar figures, check which power of the scale ratio is being used. A theorem applies only when its hypotheses hold: the right angle for Pythagoras and for Euclid, parallelism for alternate angles, the triangle inequality for the existence of a triangle.

## Basic level {#base}

::: esercizio [blocco] Two parallel corridors [base]
Two parallel corridors are cut by a third corridor that forms an acute angle of $65°$ with the first. What values do the eight angles have?
>>> soluzione
Four angles of $65°$ and four of $115°$.
:::

::: esercizio [blocco] The third angle [base]
In a triangle two angles measure $48°$ and $67°$. Find the third and classify the triangle by angles and by sides.
>>> soluzione
$180°-48°-67°=65°$. Three acute and different angles: the triangle is acute-angled and scalene.
:::

::: esercizio [blocco] Three rods [base]
Can the lengths 4, 6 and 11 m be the sides of a triangle? And 4, 6 and 9 m?
>>> soluzione
$4+6=10<11$: no. $4+6=10>9$, $4+9>6$, $6+9>4$: sì.
:::

::: esercizio [blocco] A triangle and its similar one [base]
A triangle has a base of 8 m and a corresponding height of 5 m. Find its area and that of a similar triangle with linear ratio $3/2$.
>>> soluzione
Area $8\cdot5/2=20$ m². The similar one has area $20\cdot(3/2)^2=45$ m².
:::

::: esercizio [blocco] The observatory track [base]
Work out the length of the circular track of the observatory and the area of the circle it encloses.
>>> soluzione
Length $2\pi\cdot4\approx25.1$ m, area $\pi\cdot16\approx50.3$ m².
:::

## Intermediate level {#medio}

::: esercizio [blocco] Shorter sides and altitude [medio]
In a right-angled triangle the hypotenuse measures 25 cm and the projection of one of the shorter sides on it 16 cm. Find the two shorter sides and the altitude to the hypotenuse.
>>> soluzione
First theorem: $a^2=25\cdot16=400$, $a=20$ cm; the other projection is 9 cm, $b^2=25\cdot9=225$, $b=15$ cm. Second theorem: $h^2=16\cdot9=144$, $h=12$ cm. Check: $400+225=625$.
:::

::: esercizio [blocco] A section of the cone [medio]
A cone has a height of 12 cm and a base radius of 4 cm. A section parallel to the base is 3 cm from the apex. Find the radius of the section and the ratio between its area and that of the base.
>>> soluzione
Linear ratio $3/12=1/4$: radius 1 cm. Ratio of the areas $1/16$.
:::

::: esercizio [blocco] The colony and the two outposts [medio]
The colony, the Excubitorium Dune and the Excubitorium Tenne form a triangle; the two outposts are 2.6 km apart. Check that the triangle exists and work out its area.
>>> soluzione
$1.5+1.9=3.4>2.6$, and the other two inequalities hold. Semiperimeter $s=3.0$ km; $K=\sqrt{3.0\cdot1.5\cdot1.1\cdot0.4}=\sqrt{1.98}\approx1.41$ km².
:::

::: esercizio [blocco] An inscribed quadrilateral [medio]
A quadrilateral has its four vertices on a circle, and one of its angles measures $72°$. How large is the opposite angle? Justify with the angles at the centre.
>>> soluzione
The two opposite angles are subtended by two arcs that together make the whole circle; their angles at the centre add up to $360°$, and the angles at the circumference, half of those, add up to $180°$. The opposite angle measures $108°$.
:::

::: esercizio [blocco] An open container [medio]
A cylindrical container open at the top has a radius of 15 cm and a height of 30 cm. Work out the capacity in litres and the surface of the material.
>>> soluzione
Capacity $\pi\cdot225\cdot30\approx21{,}200$ cm³, about 21.2 litres. Material: lateral surface $2\pi\cdot15\cdot30\approx2827$ cm² plus the bottom $\pi\cdot225\approx707$ cm², about 3530 cm².
:::

## Advanced level {#avanzato}

::: esercizio [blocco] A tank in the shape of a truncated cone [avanzato]
A tank in the shape of a truncated cone has radii of 1.2 m and 0.8 m and a height of 1.5 m. Work out the volume and the lateral surface.
>>> soluzione
$V=\tfrac{\pi\cdot1.5}{3}(1.44+0.96+0.64)\approx1.571\cdot3.04\approx4.78$ m³. Slant height $l=\sqrt{1.5^2+0.4^2}=\sqrt{2.41}\approx1.55$ m; lateral surface $\pi(1.2+0.8)\cdot1.55\approx9.75$ m².
:::

::: esercizio [blocco] Cavalieri halfway up [avanzato]
For a hemisphere of radius $r$ and for the cylinder of radius $r$ and height $r$ with the cone removed, check that at height $z=r/2$ the two sections have the same area.
>>> soluzione
Hemisphere: disc of radius $\sqrt{r^2-r^2/4}$, area $\pi\cdot\tfrac34r^2$. Cylinder without cone: ring between the radii $r$ and $r/2$, area $\pi r^2-\pi\tfrac{r^2}4=\tfrac34\pi r^2$. The areas coincide.
:::

::: esercizio [blocco] Two centres in a slab [avanzato]
A triangular slab has vertices $A(0;0)$, $B(6;0)$ and $C(0;8)$, in metres. Find the incentre, the inscribed radius and the circumcentre, and the distance between the two centres.
>>> soluzione
$K=24$ m², $s=12$ m, $r=2$ m; the incentre is equidistant from the two shorter sides, so $I(2;2)$. The circumcentre is the midpoint of the hypotenuse, $O(3;4)$. Distance $\sqrt{1+4}=\sqrt5\approx2.24$ m.
:::

::: esercizio [blocco] The horizon from the monolith [avanzato]
A person climbs to the top of the Monolithus Rinbe, 44 m above the plain. How far away is their horizon, neglecting their height? By what factor would the distance change on a planet with double the radius?
>>> soluzione
$d\approx\sqrt{2Rh}\approx{{hm|1}}$ km. With double the radius the distance grows $\sqrt2\approx1.41$ times.
:::

::: esercizio [blocco] A crater twice as large [avanzato]
A crater similar to the Crater Ulmi is 162 m wide. What is its depth? If the volume of the Crater Ulmi is about 20,900 m³, what volume does the new crater have? How much more inner wall surface, in proportion?
>>> soluzione
Linear ratio 2: depth 16 m, volume about $8\cdot20{,}900\approx167{,}000$ m³, wall surface four times as large.
:::
