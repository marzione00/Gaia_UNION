---
id: m08
titolo: The repair plan of the Isar outpost
sottotitolo: [sottotitolo] Among the papers of an outpost pierced by meteoroids, the repair plan that was never carried out contains six mistakes of geometry: the slanting side used as the height, a double module with double the air, a sector calculated in degrees with the formula for radians, the slant height in place of the height, Pythagoras without a right angle and three rods that do not close a triangle
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: areas of polygons; scaling laws for areas and volumes; circumference and circle; pyramids and cones; Pythagorean theorem; triangle inequality
fonti: [fonti] Matematica di base, course book, chapter “Geometria elementare”, paragraphs “Triangoli: esistenza e classificazione”, “Pitagora e teoremi di Euclide”, “Aree: ricondurre a forme conosciute”, “Circonferenza, cerchio e angoli”, “Solidi: superfici e volumi” and “Progettare una misura e controllare le unità”
---
## [tit] The pierced outpost {#avamposto}

The Excubitorium Isar was abandoned thirty-one years ago. A swarm of meteoroids pierced two modules: without an atmosphere to slow the fragments, every grain arrived at the speed at which it was travelling through space, and the repair cost more than a new outpost. On the benches the instruments have stayed where they were, under a layer of dust that came from the impact basin. In the drawer of the office Ottorino Pagliarini found the repair plan, written by hand by the engineer of the outpost, and took it to the school of {{colonia}}.

The plan stayed on paper, and perhaps it is better so: it contains six mistakes. Ersilia Mancuso asks the class to find them, to explain them and to indicate the check that would have revealed them.

## [tit] First mistake: the slanting side as the height {#altezza}

The first page works out the area of a panel in the shape of a trapezium, with bases of 1.2 m and 0.8 m and slanting sides of 0.5 m. The engineer writes $(1.2+0.8)/2\cdot0.5=0.5$ m². The area of a trapezium uses the height, the perpendicular distance between the bases. If the trapezium is isosceles, the difference of the bases is divided into two stretches of 0.2 m, and the height is obtained with Pythagoras: $\sqrt{0.5^2-0.2^2}=\sqrt{0.21}\approx0.46$ m. The area is $1.0\cdot0.46\approx0.46$ m², about 8% less. The check: in a drawing the height is always shorter than the slanting side, unless the side is perpendicular to the bases.

## [tit] Second mistake: double module, double air {#scala}

To replace the two pierced modules, the engineer proposes a single cylindrical module “twice as large”, with radius and length doubled, and writes that twice the air and twice the panels will be needed. Doubling all the lengths, the surface of the panels becomes four times as large and the volume of air eight times. The new module would require four times the panels and eight times the air of an old module. The check is to count the dimensions: an area is the product of two lengths, a volume of three.

## [tit] Third mistake: degrees in the formula for radians {#settore}

An anti-meteoroid shield in the shape of a circular sector, with a radius of 2 m and an angle of $60°$, is calculated with the formula $r^2\theta/2$ and $\theta=60$: the result is 120 m², larger than the whole circle, which measures $\pi\cdot4\approx12.6$ m². The formula $r^2\theta/2$ holds with the angle in radians; with degrees the area is the fraction $\theta/360°$ of the circle. The shield measures $\tfrac{60}{360}\cdot\pi\cdot4\approx2.09$ m², and with $\theta=\pi/3$ the formula for radians gives the same value. The check is the comparison with the whole circle: a sector cannot exceed it.

## [tit] Fourth mistake: the slant height in the volume {#apotema}

On top of the module a conical cover was planned for the aerial, with a base radius of 0.6 m and a slant height of 1.0 m. To know how much insulating foam is needed to fill it, the engineer calculates $\pi\cdot0.6^2\cdot1.0/3\approx0.377$ m³. The volume of the cone uses the perpendicular height, which with Pythagoras is $\sqrt{1.0^2-0.6^2}=0.8$ m: the correct volume is $\pi\cdot0.36\cdot0.8/3\approx0.302$ m³. The slant height is needed for the lateral surface, $\pi rl$. The check is to ask which length the formula requires, and to draw the section of the cone, where the height is one of the shorter sides and the slant height the hypotenuse.

## [tit] Fifth mistake: Pythagoras without a right angle {#pitagora}

Two struts of 3 m and 4 m start from the same point of the frame with an angle of $60°$ between them, and the engineer calculates the distance between their ends with Pythagoras: $\sqrt{9+16}=5$ m. Pythagoras’ theorem holds only with a right angle between the two sides. With $60°$ the third side is shorter: the cosine rule, met with trigonometry, gives $\sqrt{9+16-2\cdot3\cdot4\cdot\tfrac12}=\sqrt{13}\approx3.61$ m. The check is qualitative: closing the angle from $90°$ to $60°$ the ends come closer, and the distance must fall below 5 m.

## [tit] Sixth mistake: three rods that do not close {#aste}

The last page orders three rods of 2 m, 3 m and 6 m for a triangular support. A triangle requires every side to be less than the sum of the other two, and $2+3=5$ is less than 6: the three rods cannot close, and any assembly would leave a gap of at least one metre. For a triangle with sides of 2 m and 3 m, the third side must lie between 1 m and 5 m. The check is the triangle inequality, to be verified before every order.

## Where the errors come from {#origine}

Ersilia groups the mistakes. The first and the fourth confuse two lengths, the height and the slanting side, the height and the slant height, which appear in the same figure and have different roles. The second and the third concern units: the powers of lengths in areas and in volumes, degrees and radians. The fifth and the sixth apply a rule without checking its hypotheses: the right angle for Pythagoras, the triangle inequality for the existence of the triangle. For all of them the remedy is the same: draw the figure, write the data with their units, ask which length the formula requires and compare the result with a known case.

## [tit] How the plan should have been written {#progetto}

Ottorino asks the class to rewrite the first page of the plan as it should be written. For each piece the figure should be given, with the measurements marked and the right angle highlighted when there is one; the formula used, with the names of the lengths it requires; the calculation with the units; and a check, that is a comparison with a known case or an estimate by eye. For the trapezium panel, for example, the check is that the area should lie between that of the rectangle built on the shorter base, $0.8\cdot0.46\approx0.37$ m², and that of the rectangle on the longer base, $1.2\cdot0.46\approx0.55$ m². A plan written in this way is corrected in a few minutes, even thirty years later.

## What remains {#bilancio}

Areas and volumes use perpendicular heights, and the slanting side or the slant height serve elsewhere. With similar figures areas scale with the square and volumes with the cube of the linear ratio. The formula of the sector $r^2\theta/2$ asks for radians. Pythagoras requires a right angle, and a triangle exists only if every side is less than the sum of the other two. Ottorino keeps the plan, with the class’s corrections, in the colony’s archive.

## Check questions {#controllo}

::: esercizio [blocco] A trapezium [base]
An isosceles trapezium has bases of 10 cm and 4 cm and slanting sides of 5 cm. Work out the height and the area.
>>> soluzione
The difference of the bases is divided into two stretches of 3 cm; height $\sqrt{25-9}=4$ cm; area $(10+4)\cdot4/2=28$ cm².
:::

::: esercizio [blocco] A sector [base]
Work out the area of a sector with a radius of 3 m and an angle of $120°$, first with the fraction of the circle and then with the formula for radians.
>>> soluzione
Fraction: $\tfrac{120}{360}\cdot9\pi=3\pi\approx9.42$ m². Radians: $\theta=2\pi/3$, $\tfrac12\cdot9\cdot\tfrac{2\pi}3=3\pi$.
:::

::: esercizio [blocco] A triple module [base]
A module is enlarged with linear ratio 3. By what factor do the surface of the panels and the volume of air change?
>>> soluzione
Surface by $3^2=9$, volume by $3^3=27$.
:::
