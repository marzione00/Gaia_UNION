---
id: m07
titolo: Three proofs on the observatory track
sottotitolo: [sottotitolo] On the circular track of a collapsed dome, three proofs: the angle at the circumference is half the angle at the centre, every angle subtended by a diameter is a right angle and from this the lost centre is found again, and the area of a triangle is the semiperimeter times the radius of the inscribed circle
tipo: dimostrazione
livello: approfondisci
minuti: 40
luogo: sito:osservatorio
concetti: central and inscribed angles; circumference and circle; perpendicular bisectors, angle bisectors and circles; sum of the angles of a triangle; classification of triangles
fonti: [fonti] Matematica di base, course book, chapter “Geometria elementare”, paragraphs “Circonferenza, cerchio e angoli” and “Quattro centri, quattro costruzioni”, with the sub-paragraph “Gli stessi vertici, quattro centri diversi”
---
## [tit] The track without a centre {#binario}

The Observatorium Ramar was built by the first expedition and left when the colony {{colonia}} built its own. From here the planet’s year was measured, {{year|0}} Earth days, and the distance from the star. The dome has collapsed and the telescope has been taken to the colony; what remains, set into the floor, is the circular track on which the dome turned, 8 m wide. Ottorino Pagliarini wants to reuse the base for a small radio telescope, which has to be mounted exactly at the centre of the track. The central pivot, however, has disappeared under the debris.

Ersilia Mancuso proposes finding the centre with geometry, and proving first the properties that will be used. Damiano Casadei, as always, wants to know why they work.

## [tit] First proof: the angle at the circumference {#inscritto}

An angle at the centre has its vertex at the centre of the circle; an angle at the circumference has its vertex on the circle and its sides along two chords. The two angles are said to be subtended by the same arc when their sides cut the circle at the same two points and the arc considered is the one that does not contain the vertex of the angle at the circumference.

**Statement.** An angle at the circumference is half the angle at the centre subtended by the same arc.

**Proof.** Let $O$ be the centre, $P$ the vertex of the angle at the circumference, $A$ and $B$ the end points of the arc. We first consider the case in which the centre lies inside the angle $APB$. We draw the diameter $PD$, an auxiliary construction that divides the angle into two parts, $\alpha=\angle APD$ and $\beta=\angle DPB$. The triangle $OPA$ is isosceles, because $OP$ and $OA$ are radii: the base angles are equal, and both are $\alpha$. The angle $\angle AOD$ is exterior to the triangle $OPA$, and is the sum of the two remote interior angles: $\angle AOD=2\alpha$. In the same way, in the isosceles triangle $OPB$, $\angle DOB=2\beta$. Adding, the angle at the centre is $\angle AOB=2\alpha+2\beta=2\,\angle APB$.

If the centre lies outside the angle, the diameter $PD$ falls outside, and the same relations hold for the angles $\angle APD$ and $\angle BPD$; the angle $APB$ is their difference, and the angle at the centre is the difference of their doubles, once again the double. If the centre lies on one side of the angle, one of the two parts is zero, and a single isosceles triangle is left. In all cases the factor is 2.

Damiano observes a consequence: all the angles at the circumference subtended by the same arc are equal to one another, because they are all half of the same angle at the centre. From any point of the track, the same pair of points is seen under the same angle.

## [tit] Second proof: the angle on the diameter {#diametro}

**Statement.** An angle at the circumference subtended by a diameter is a right angle. Conversely, if from a point $P$ a segment $AB$ is seen under a right angle, $P$ lies on the circle with diameter $AB$.

**Proof.** If $AB$ is a diameter, the angle at the centre $AOB$ is a straight angle, $180°$, and the angle at the circumference, which is half of it, is $90°$. For the converse, let $M$ be the midpoint of $AB$ and let $APB$ be a triangle right-angled at $P$. We double the triangle by extending $PM$ by an equal length to a point $Q$: the quadrilateral $APBQ$ has diagonals that bisect each other, and is a parallelogram; having a right angle at $P$, it has all its angles right, and is a rectangle. The diagonals of a rectangle are equal, so $PQ=AB$ and $MP=MA=MB$. The point $P$ is as far from $M$ as $A$ and $B$ are, and lies on the circle with centre $M$ and diameter $AB$.

## [tit] Finding the centre again {#centro}

With the second proof the centre is found with a set square. Ottorino places the vertex of a large metal square at any point of the track and marks the two points $A$ and $B$ where its arms cut the track again: by the proof just given, $AB$ is a diameter. He repeats the operation from another point and obtains a second diameter $CD$. The two diameters meet at the centre.

The class checks in a second way, with the first construction that is used for triangles: the perpendicular bisectors of two chords. The perpendicular bisector of a chord, the perpendicular at its midpoint, is the locus of the points equidistant from its end points, and so it passes through the centre. Two non-parallel chords give two perpendicular bisectors that meet at the centre. The two methods give the same point, within two centimetres.

## [tit] Third proof: the area with the inscribed circle {#inscritto-area}

Among the debris there is a triangular slab of the floor, with sides of 3, 4 and 5 m, which Ottorino wants to use as the base of an aerial. The support of the aerial is circular, and it must fit inside the slab as large as possible: it is the inscribed circle, tangent to the three sides, which has its centre at the incentre.

**Statement.** The bisectors of the angles of a triangle pass through one and the same point $I$, equidistant from the three sides. If $r$ is this distance and $s$ the semiperimeter, the area of the triangle is $K=s\,r$.

**Proof.** A point of the bisector of an angle is equidistant from the two sides: the two right-angled triangles that join it to the sides, with the feet of the perpendiculars, have the hypotenuse in common and two equal angles, and are congruent. The point $I$ where the bisectors of $A$ and $B$ meet is equidistant from $AB$ and $AC$, and from $AB$ and $BC$, therefore also from $AC$ and $BC$, and it lies on the bisector of $C$. Let us now join $I$ to the three vertices: the triangle is divided into three triangles with bases $a$, $b$, $c$ and the same height $r$. The sum of their areas is $\tfrac12ar+\tfrac12br+\tfrac12cr=\tfrac{a+b+c}2\,r=s\,r$.

For the slab, $K=\tfrac12\cdot3\cdot4=6$ m² and $s=6$ m, so $r=K/s=1$ m. The largest support that fits in the slab has a diameter of 2 m. The circumcentre of the same slab, the centre of the circle that passes through the three vertices, lies instead at the midpoint of the hypotenuse, by the second proof, 2.5 m from each vertex: the two centres do not coincide, and they solve different problems.

## [tit] A corollary: the tangent {#tangente}

Before leaving the track Damiano asks why a line tangent to a circle is perpendicular to the radius at the point of contact. Ersilia answers with Pythagoras. Let $T$ be the point of contact and suppose that the tangent line does not form a right angle with the radius $OT$. Then the foot $H$ of the perpendicular from $O$ to the line is a point different from $T$, and in the right-angled triangle $OHT$ the hypotenuse $OT$ is longer than the side $OH$. The point $H$ would therefore lie inside the circle, and the line, entering the disc, would cross it, cutting the circle at two points, against the hypothesis that it touches it at only one. So $H=T$, and the radius is perpendicular to the tangent. At the colony’s lighthouse the class will use precisely this property to calculate the distance of the horizon.

## What remains {#bilancio}

The angle at the circumference is half the angle at the centre on the same arc, by a proof that uses isosceles triangles and the exterior angle, divided into three cases according to the position of the centre. Every angle subtended by a diameter is a right angle, and whoever sees a segment under a right angle stands on the circle that has it as its diameter: a set square placed on a circle finds its diameters and its centre. The bisectors of a triangle meet at the incentre, equidistant from the sides, and the area is the semiperimeter times the inscribed radius. The radio telescope will be mounted at the point found twice.

## Check questions {#controllo}

::: esercizio [blocco] An angle at the circumference [avanzato]
An angle at the centre measures $140°$. How large are the angles at the circumference subtended by the same arc? And those subtended by the complementary arc?
>>> soluzione
On the same arc $70°$. The complementary arc corresponds to an angle at the centre of $360°-140°=220°$, and the angles at the circumference are $110°$. An inscribed quadrilateral therefore has supplementary opposite angles.
:::

::: esercizio [blocco] The inscribed radius [avanzato]
Work out the radius of the circle inscribed in the right-angled triangle with sides 6, 8 and 10.
>>> soluzione
$K=24$, $s=12$, $r=24/12=2$.
:::

::: esercizio [blocco] An equilateral triangle [avanzato]
In an equilateral triangle with side $l$, work out the inscribed radius with $K=sr$ and compare it with the altitude.
>>> soluzione
$K=\tfrac{\sqrt3}4l^2$, $s=\tfrac32l$, $r=\tfrac{\sqrt3}{6}l$. The altitude is $\tfrac{\sqrt3}2l$, that is $3r$: the incentre lies at a third of the altitude from the base, and coincides with the centroid.
:::
