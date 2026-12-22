---
id: m11
titolo: The columns of the Tenne outpost
sottotitolo: [sottotitolo] At the outpost that studies the ancient basalt flows, a dialogue on the columns with polygonal cross-sections: the interior angle of a regular polygon, the only three regular polygons that cover the plane, the area with the apothem, the hexagon that for equal area has the smallest perimeter, and the real columns, which have from four to eight sides
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:avamposto
concetti: areas of polygons; sum of the angles of a triangle; classification of triangles; circumference and circle; sufficient data and auxiliary constructions
fonti: [fonti] Matematica di base, course book, chapter “Geometria elementare”, paragraphs “Triangoli: esistenza e classificazione” and “Aree: ricondurre a forme conosciute”; Thomas C. Hales, The honeycomb conjecture, Discrete and Computational Geometry, volume 25, 2001; the count of the columns is invented and the dialogue is invented
---
## The scene {#scena}

The Excubitorium Tenne stands 1.9 km from the base of {{colonia}}, on the margin of an ancient basalt flow. Eight researchers study the flows there, and their favourite place of work is a wall where the lava, cooling, split into vertical columns with polygonal cross-sections, set side by side like the cells of a honeycomb. Ottorino Pagliarini has to choose the shape of the tiles for the floor of the school’s new module, and has asked to see the columns. Ersilia Mancuso and Damiano Casadei accompany him. Beneath the wall, in the low-angled light, a conversation begins.

## The dialogue {#dialogo}

**Damiano.** The cross-sections are almost all hexagons. Why precisely six sides?

**Ersilia.** Let us start with a simpler question. How large is the interior angle of a regular hexagon?

**Damiano.** From the centre I can divide it into six triangles. The angles at the centre add up to $360°$, so each is $60°$, and the triangles are equilateral. The interior angle of the hexagon is made of two angles of $60°$: $120°$.

**Ersilia.** And for a regular polygon with $n$ sides?

**Damiano.** I divide it into $n-2$ triangles by drawing the diagonals from one vertex. The sum of the interior angles is $(n-2)\cdot180°$, and each angle is $(n-2)\cdot180°/n$. For the triangle $60°$, for the square $90°$, for the pentagon $108°$, for the hexagon $120°$.

**Ottorino.** For the tiles I need a shape that covers the floor without gaps and without overlaps, with tiles all equal and regular.

**Ersilia.** Then around each vertex the angles of the tiles must add up to $360°$. How many angles of each type fit?

**Damiano.** Six triangles, four squares, three hexagons. With the pentagon, $360/108$ is about 3.33: three pentagons leave a gap of $36°$, four overlap. From seven sides upwards the angle exceeds $120°$, and two angles add up to less than $360°$ while three exceed it.

**Ersilia.** So only three regular polygons cover the plane on their own: the triangle, the square and the hexagon. The Greeks already knew it.

**Ottorino.** Of the three, which is best? The joints between the tiles have to be sealed, and the sealant is priced by the metre.

**Ersilia.** Then for tiles of equal area the best shape is the one with the smallest perimeter. Damiano, work out the perimeter of each shape for a tile of one square metre.

**Damiano.** The square has a side of 1 m and a perimeter of 4 m. The equilateral triangle with side $l$ has area $\tfrac{\sqrt3}4l^2$: for one square metre $l\approx1.52$ m, and the perimeter is about 4.56 m. The hexagon is made of six equilateral triangles with side $l$, with area $\tfrac{3\sqrt3}{2}l^2$: for one square metre $l\approx0.62$ m, and the perimeter is about 3.72 m.

**Ersilia.** The hexagon wins, with seven per cent less than the square. Each joint is shared by two tiles, so the total length of the joints is half the sum of the perimeters, but the comparison stays the same.

**Ottorino.** And could any other shape, even an irregular one, do better than the hexagon?

**Ersilia.** It is an ancient question. Pappus of Alexandria, in the fourth century, already praised the bees for having chosen the hexagon. The complete answer is recent: in 1999 Thomas Hales proved that, among all the ways of dividing the plane into cells of the same area, the network of regular hexagons is the one with the smallest total length of edges, even when curved edges are allowed.

**Damiano.** But lava knows nothing of perimeters.

**Ersilia.** Indeed, and yet the result is similar. When the flow cools, the basalt contracts, and the surface fills with fractures that release the stress. The fractures tend to meet three at a time, with angles that, as the fracture advances towards the inside of the flow, approach $120°$. A network of three-way nodes with angles of $120°$ is precisely the network of hexagons.

**Ottorino.** How large is a column?

**Damiano.** This one has sides of about 30 cm. The regular hexagon divides into six equilateral triangles with their altitude equal to the apothem, $a=l\sqrt3/2\approx0.26$ m. The area is perimeter times apothem divided by two: $1.80\cdot0.26/2\approx0.234$ m².

**Ersilia.** Before generalising, let us count. Let us take twenty columns at random on the wall and count their sides.

**Damiano.** Twelve hexagons, four pentagons, three heptagons and one quadrilateral. The mean is $(12\cdot6+4\cdot5+3\cdot7+1\cdot4)/20=117/20=5.85$ sides.

**Ersilia.** Close to six, as is observed on Earth too: at the Giant’s Causeway, in Northern Ireland, about forty thousand basalt columns are mostly hexagonal, but many have from four to eight sides. The real columns are irregular polygons, and the regular hexagon is the model towards which they tend.

**Ottorino.** Then I choose hexagons for the tiles. But at the edge of the floor, which is a rectangle, I shall have to cut them.

**Ersilia.** And that is why almost all human floors are made of squares and rectangles: they fit straight walls. The choice of the tiles too depends on which data count: the sealant favours hexagons, the cuts at the edge favour squares.

**Ottorino.** I shall count the metres of joint and the cuts, and decide on the numbers.

## [tit] The tile count {#conto}

Back at the colony, Ottorino does the count for the floor of the school, a rectangle of 6 m by 8 m, that is 48 m². With regular hexagons with sides of 20 cm, each tile has an area of $\tfrac{3\sqrt3}{2}\cdot0.2^2\approx0.104$ m², and about 462 are needed, plus those to be cut along the edges. Each tile has a perimeter of 1.2 m, and each joint is shared by two tiles: the inner joints measure in all about $462\cdot0.6\approx277$ m. With square tiles of the same area, with sides of about 32.2 cm, the joints would measure about 298 m, seven per cent more; with 40 cm squares, which fit a whole number of times into both the 6 m and the 8 m, the cuts along the walls would disappear altogether. Ottorino notes both numbers and refers the choice to the school council.

## What remains {#bilancio}

The interior angle of a regular polygon with $n$ sides is $(n-2)\cdot180°/n$, obtained by dividing the polygon into triangles. Only regular triangles, squares and hexagons cover the plane on their own, because only their angles divide $360°$ exactly. The area of a regular polygon is the perimeter times the apothem divided by two. For equal area the hexagon has the smallest perimeter of the three shapes, and the network of hexagons divides the plane with the least length of edges. The basalt columns approximate this network with irregular polygons, whose mean number of sides is close to six. The choice of a shape depends on the costs that are to be reduced.

## Check questions {#controllo}

::: esercizio [blocco] The angle of the octagon [avanzato]
Work out the interior angle of a regular octagon. Can regular octagons and squares cover the plane together?
>>> soluzione
$(8-2)\cdot180°/8=135°$. Around a vertex two octagons and one square give $135°+135°+90°=360°$: the combination covers the plane, as in many floors.
:::

::: esercizio [blocco] A hexagon of given area [avanzato]
A regular hexagonal column has a cross-section of 0.50 m². How long are its side and its perimeter?
>>> soluzione
$\tfrac{3\sqrt3}2l^2=0.50$ gives $l^2\approx0.192$ and $l\approx0.44$ m; perimeter about 2.63 m.
:::

::: esercizio [blocco] Radius and apothem [avanzato]
In a regular hexagon inscribed in a circle of radius $R$, how long are the side and the apothem? Check with the formulas $l=2R\sin(\pi/n)$ and $a=R\cos(\pi/n)$.
>>> soluzione
The six triangles are equilateral, so $l=R$ and $a=R\sqrt3/2$. With $n=6$: $2R\sin30°=R$ and $R\cos30°=R\sqrt3/2$.
:::

::: esercizio [blocco] Triangular tiles [avanzato]
How many equilateral triangular tiles with sides of 20 cm are needed for a floor of 48 m², neglecting the cuts? How many metres of joint do they require, counting each shared side only once?
>>> soluzione
Area of a tile $\tfrac{\sqrt3}4\cdot0.04\approx0.0173$ m²: about 2770 tiles. Each tile has a perimeter of 0.6 m, and the joints measure about $2770\cdot0.3\approx831$ m, three times those of the hexagons with sides of 20 cm, which however are six times as large.
:::
