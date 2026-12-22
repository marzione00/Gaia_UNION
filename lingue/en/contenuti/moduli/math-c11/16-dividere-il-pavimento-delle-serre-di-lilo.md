---
id: m16
titolo: Dividing the floor of the Lilo greenhouses
sottotitolo: [sottotitolo] The colony wants to divide the floor of an abandoned greenhouse among four laboratories; a right-angled trapezium is cut into three rectangles and a triangle of equal area, the perimeters and the acute angles show that equal area is not enough for fairness, and the measurement of land, from the Roman centuriae to land registers, turns out to be a matter of geometry and of agreement
tipo: societa
livello: base
minuti: 30
luogo: sito:serre-abbandonate
concetti: areas of polygons; Pythagorean theorem; sufficient data and auxiliary constructions; similarity and scale ratio
fonti: [fonti] Matematica di base, course book, chapter “Geometria elementare”, paragraphs “Aree: ricondurre a forme conosciute” and “Dati sufficienti e costruzioni ausiliarie”, with the example “Area di un trapezio”; the measurements of the greenhouse are invented
---
## [tit] A greenhouse to be reused {#serra}

The Domus vitreae Lilo were abandoned sixteen years ago, when a parasitic fungus destroyed three crops in a row. The star, with a flux equal to {{flux|2}} times that of the Earth, made it necessary to light the crops with lamps, and the energy cost more than the crop. Among the broken frames a few plants survive, run wild. The structure, however, is still sound, and the council of {{colonia}} wants to seal it again and divide its floor among four laboratories: the carpentry shop, the repair of suits, the electrical workshop and the school laboratory.

Ersilia Mancuso asks the class to propose a “fair” division, and to explain to the assembly what geometry can guarantee and what it cannot.

## [tit] The floor {#pavimento}

The floor is a right-angled trapezium. The long side, along the glass wall facing the star, measures 40 m; the opposite side, parallel to it, 24 m; the end wall, perpendicular to the two, 30 m; the fourth side is slanting. Its area is half the sum of the bases times the height:
$$K=\frac{40+24}{2}\cdot30=960\ \text{m}^2.$$
The slanting side is obtained with Pythagoras: the difference of the bases, 16 m, and the height, 30 m, are the shorter sides of a right-angled triangle, and the hypotenuse is $\sqrt{256+900}=\sqrt{1156}=34$ m.

Each laboratory must receive a quarter of the area, 240 m².

## [tit] A division into four equal parts {#divisione}

Damiano Casadei proposes cuts perpendicular to the bases, parallel to the end wall. The trapezium breaks up into a rectangle of 24 m by 30 m, with an area of 720 m², and a right-angled triangle with sides 16 m and 30 m, with an area of 240 m². The triangle already has the right area. The rectangle, divided into three strips 8 m wide, gives three rectangles of 8 m by 30 m, each of 240 m². Four equal parts with three straight cuts: the geometry of the trapezium lends itself to it.

The inner partitions, three stretches of 30 m, measure 90 m. The four parts, however, have different perimeters: each rectangle measures $2\cdot(8+30)=76$ m, the triangle $16+30+34=80$ m. For equal area the triangle requires more edge, and it has an acute angle, of about $28°$, where a desk or a workbench does not fit.

## [tit] Cuts parallel to the glass wall {#paralleli}

A member of the assembly proposes cuts parallel to the glass wall, so that each laboratory has a strip that crosses the whole greenhouse. Ersilia shows that the calculation is harder. A strip of depth $y$ starting from the glass wall is a trapezium with a long base of 40 m and a short base that shortens by 16 m for every 30 m of depth, that is $40-\tfrac{16}{30}y$. The first strip must have an area of 240 m², and the condition becomes a quadratic equation in $y$, $\tfrac12\left(40+40-\tfrac{16}{30}y\right)y=240$, with the useful solution $y\approx6.3$ m. The following strips are deeper and deeper, because the floor narrows: the fourth, the one along the 24 m side, reaches about 9.1 m. This division too is correct, and each strip has access to both sides, but only the first receives direct light.

## [tit] Equal area, different value {#valore}

At the assembly the discussion soon moves beyond area. The school laboratory wants the light of the glass wall; the carpentry shop wants to be far from the suits, because of the dust; the electrical workshop needs the entry point of the cables, which is in the acute angle of the triangle. The three rectangular strips all touch the glass wall with a side of 8 m, while the triangle touches it with 16 m: the triangle has less useful surface and more light.

Ersilia points out to the class that geometry has solved the part of the problem that belonged to it: four parts with the same area, and the calculation of their perimeters and of their angles. Establishing how much the light, the awkward angle or the nearness of the cables are worth is a decision for the assembly. Two possible solutions, both discussed: assigning the triangle to the electrical workshop, which needs the angle, or redrawing the cuts to give the triangle a few square metres more to make up for the unusable corner.

## [tit] Measuring in order to divide {#storia}

Measuring land in order to divide it is one of the oldest trades of geometry. Roman surveyors divided the land of the colonies into centuriae, squares with sides of twenty actus, about 710 m, with an area of about 50 hectares; each centuria was subdivided into lots to be assigned to the settlers. The roads and ditches that followed the boundaries of the centuriae can still be recognised today in the countryside of the Po plain, where they draw a grid of squares.

In modern times states have built land registers, which describe every parcel of land with its shape, its area and its owner, so as to share out taxes fairly. In Lombardy the register begun in 1718 and brought into force in 1760, called Theresian after the empress Maria Theresa, measured the land with detailed maps and served as a model for other countries. There too geometry gave the areas, and the tables of assessment gave the value: an irrigated field and a pasture of the same area paid different taxes.

## [tit] A division that can be checked {#verifica}

The class proposes one last rule for the assembly. Every division should be accompanied by a scale plan, with the measurements of the sides and the calculation of the areas, so that anyone can check it. Damiano prepares the plan on a scale of 1 to 200: the trapezium becomes a figure of 20 cm by 15 cm, and each part, on paper, measures 60 cm², that is $240\ \text{m}^2/200^2$. An error of one centimetre on the plan corresponds to two metres on the floor; an error of one square centimetre corresponds to four square metres. The measurements are made on the floor, the plan serves to show them.

## What remains {#bilancio}

The area of a trapezium is half the sum of the bases times the height, and a right-angled trapezium breaks up into a rectangle and a right-angled triangle. Parts with the same area may have different perimeters and angles, and therefore different partition costs and uses. Geometry guarantees the equality of the measurements; the value of a part, which depends on light, access and uses, is decided by agreement. From the Roman centuriae to modern land registers, the measurement of land has always joined a precise calculation to a shared assessment. The assembly assigns the triangle to the electrical workshop, and the three strips by lot.

## Check questions {#controllo}

::: esercizio [blocco] A different trapezium [base]
A floor in the shape of a right-angled trapezium has bases of 30 m and 18 m and a height of 16 m. Work out the area, the slanting side and the width of the rectangular strips if it is to be divided into parts equal to the triangle left over.
>>> soluzione
Area $(30+18)\cdot16/2=384$ m². Slanting side $\sqrt{12^2+16^2}=20$ m. Triangle: $12\cdot16/2=96$ m², a quarter of the area; the rectangle of $18\cdot16=288$ m² is divided into three strips 6 m wide.
:::

::: esercizio [blocco] Perimeters for equal area [base]
A rectangle of 240 m² has one side of 8 m. A square has the same area. Compare the perimeters.
>>> soluzione
Rectangle $8\times30$: perimeter 76 m. Square: side $\sqrt{240}\approx15.5$ m, perimeter about 62 m. The square requires less fencing.
:::

::: esercizio [blocco] The centuria [base]
A centuria was a square with sides of about 710 m. Work out its area in hectares and the side of one of the hundred equal square lots into which it could be divided.
>>> soluzione
$710^2=504{,}100$ m², about 50 hectares. A hundred square lots with sides of $710/10=71$ m, each of about half a hectare.
:::
