---
id: m03
titolo: Domes and tunnels in the Orato greenhouses
sottotitolo: [sottotitolo] A field chapter in the colony’s pressurised greenhouses, among half-cylinder tunnels, a hemispherical dome, tanks, hoppers and pots in the shape of truncated cones, to learn surfaces and volumes of prisms, cylinders, pyramids, cones and spheres, Cavalieri’s principle, frustums and the scale laws that link glass to air
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:serre
concetti: prisms and cylinders; pyramids and cones; sphere and Cavalieri's principle; scaling laws for areas and volumes; sufficient data and auxiliary constructions
fonti: [fonti] Matematica di base, course book, chapter “Geometria elementare”, paragraphs “Solidi: superfici e volumi”, with the sub-paragraphs from “Prismi: base e altezza” to “Tronchi di piramide e di cono”, and “Progettare una misura e controllare le unità”
---
## [tit] Greenhouses to be filled with air {#serre}

In the Domus vitreae Orato eight growers produce part of the food of {{colonia}}. The star gives at this distance a flux equal to {{flux|2}} times that which the Earth receives from the Sun, and lamps with red and blue light make up for what is missing. A year lasts {{year|0}} Earth days, and the greenhouses follow seasons of their own. Outside there is no air, and every greenhouse is a sealed envelope, filled with air at the pressure of the living modules.

Ottorino Pagliarini is preparing the extension of the greenhouses, and two quantities decide the cost of every structure. The surface of the envelope decides how much glass and how many panels are needed, and how much air may escape through the joints. The inner volume decides how much air must be produced to fill it. Ersilia Mancuso takes the class to work out both for the shapes that Ottorino is considering.

## [tit] Surfaces and volumes {#unita}

A surface is measured in square units, a volume in cubic units. The lateral surface of a solid leaves out the bases, the total surface includes them. To derive the formulas it is best to imagine two operations: opening up the faces of a solid and laying them out on the plane, its net, or cutting it with planes parallel to the base and comparing the sections. Damiano Casadei adds a third rule, which the class has learned at its own expense: before applying a formula, check what the problem is asking, because a greenhouse resting on the ground has a floor that requires no glass.

## [tit] Prisms and cylinders {#prismi}

The control room of the greenhouses is a cuboid 5 m by 4 m, 3 m high. Its volume is the product of the three dimensions, $5\cdot4\cdot3=60$ m³; the lateral surface, that is the four walls, is $2\cdot3\cdot(5+4)=54$ m², and the total surface adds floor and ceiling, $54+2\cdot20=94$ m². For any right prism, with a base of area $B$ and perimeter $P$ and height $h$, the volume is $Bh$ and the lateral surface $Ph$, because the lateral net is a rectangle of base $P$ and height $h$.

The right circular cylinder follows the same logic: the base is a disc of area $\pi r^2$, and the volume is $\pi r^2h$. The net of the lateral surface is a rectangle: one side is the height, the other is the circumference of the base, $2\pi r$, which closes up on itself. The lateral surface is $2\pi rh$, the total surface $2\pi rh+2\pi r^2$. The water tank of the greenhouses has a radius of 1.2 m and a height of 3.0 m: it contains $\pi\cdot1.44\cdot3.0\approx13.6$ m³, that is about 13,600 litres, and its sheet metal, lid and bottom included, measures $2\pi\cdot1.2\cdot3.0+2\pi\cdot1.44\approx22.6+9.0=31.6$ m².

## [tit] The half-cylinder tunnel {#tunnel}

Ottorino’s first proposal is a tunnel: a half cylinder resting on its flat side, with a radius of 4 m and a length of 30 m. The volume is half that of the whole cylinder, $\tfrac12\pi\cdot4^2\cdot30\approx754$ m³. The curved surface is half the lateral surface, $\pi\cdot4\cdot30\approx377$ m². The two ends are two half discs, which together make a whole disc of $\pi\cdot16\approx50$ m². The floor, a rectangle of 8 m by 30 m, rests on the ground and is left out of the glass count. In all about 427 m² of envelope are needed.

## [tit] Pyramids and cones {#coni}

The growing medium goes down into the beds from a hopper in the shape of an upside-down cone, with a radius of 1.0 m and a height of 1.5 m. The volume of a pyramid is one third of that of the prism with the same base and the same height, $V=Bh/3$, and the same holds for the cone: $V=\pi r^2h/3$. The hopper contains $\pi\cdot1.0^2\cdot1.5/3\approx1.57$ m³.

The factor of one third can be seen on a cube. Once a vertex of the cube has been chosen, the three faces that do not contain it are the bases of three pyramids with their apex at that point; the three pyramids are congruent and fill the cube, and each has volume $l^3/3$, that is one third of base times height. To extend the result to every pyramid and to the cone we need a principle about sections, which the class will meet shortly with the sphere.

The lateral surface of the cone requires another length. Opening up the cone we obtain a circular sector whose radius is the slant height $l$, the distance from the apex to the edge of the base, and whose arc is as long as the circumference of the base. The area of the sector is $\pi rl$. For the hopper the slant height is $\sqrt{1.0^2+1.5^2}=\sqrt{3.25}\approx1.80$ m, by Pythagoras’ theorem, and the lateral sheet metal measures $\pi\cdot1.0\cdot1.80\approx5.66$ m². For a regular pyramid, which has a regular polygon as its base and congruent lateral faces, the lateral surface is written in a similar way, $Pl/2$, where $P$ is the perimeter of the base and $l$ the slant height, that is the height of each triangular face; for any other pyramid the areas of the single faces are added instead. Damiano notes the difference that generates most mistakes: the volume uses the perpendicular height, 1.5 m, the lateral surface uses the slant height, 1.80 m.

## [tit] The pots in the shape of truncated cones {#tronchi}

The largest plants grow in pots in the shape of a truncated cone: radius 0.40 m at the top, 0.30 m at the bottom, height 0.50 m. A frustum is what is left of a cone after removing, with a cut parallel to the base, a smaller cone similar to the first. Subtracting the two volumes and using similarity we obtain
$$V=\frac{\pi h}{3}\left(R^2+Rr+r^2\right).$$
For the pot, $V=\tfrac{\pi\cdot0.50}{3}(0.16+0.12+0.09)\approx0.524\cdot0.37\approx0.194$ m³, about 194 litres of soil. The formula has two checks: with $r=0$ it gives back the cone, with $r=R$ it gives back the cylinder, $\pi R^2h$. A cylindrical pot with the mean radius, 0.35 m, would contain $\pi\cdot0.1225\cdot0.50\approx0.192$ m³, a close and slightly smaller value.

## [tit] The dome and Cavalieri’s principle {#cupola}

Ottorino’s second proposal is a hemispherical dome with a radius of 6 m. For the volume of the sphere the class follows an argument that goes back to Archimedes and that in the seventeenth century Bonaventura Cavalieri turned into a principle: two solids which, cut by every plane parallel to a fixed plane, give sections of equal area have the same volume.

We compare a hemisphere of radius $r$ and a cylinder of radius $r$ and height $r$ from which a cone has been removed, with its apex at the centre of the lower base and its base coinciding with the upper one. At height $z$ above the base, the section of the hemisphere is a disc of radius $\sqrt{r^2-z^2}$, by Pythagoras, with area $\pi(r^2-z^2)$. The section of the cylinder without the cone is a ring: the disc of radius $r$ minus the disc of the cone, which at height $z$ has radius $z$; the area is $\pi r^2-\pi z^2$. The two areas coincide at every height, and by Cavalieri’s principle the two solids have the same volume:
$$V_{\text{hemisphere}}=\pi r^3-\frac{\pi r^3}{3}=\frac23\pi r^3,\qquad V_{\text{sphere}}=\frac43\pi r^3.$$
The surface of the sphere, $4\pi r^2$, is derived with more advanced tools, and here it is assumed.

The dome contains $\tfrac23\pi\cdot216\approx452$ m³ of air, and its envelope measures $2\pi\cdot36\approx226$ m².

## [tit] Glass and air {#confronto}

Ottorino compares the two proposals with a single number: how many cubic metres of air each square metre of envelope encloses. For the dome the ratio is $452/226=2.0$ m, that is $r/3$. For the tunnel, neglecting the ends, it is $754/377=2.0$ m, that is $r/2$. With these radii the two ratios coincide by chance. Counting the ends, the tunnel falls to $754/427\approx1.8$ m.

The ratio changes with size. Doubling the radius of the dome, all the lengths double: the surface becomes four times as large, the volume eight times, and the ratio between volume and surface doubles. It is the scale law of similar solids, $k^2$ for areas and $k^3$ for volumes. A dome with a radius of 12 m encloses about 3620 m³ with about 905 m² of glass, 4.0 m³ per square metre. Large structures are more efficient, but a failure of the envelope puts much more air and many more plants at risk. Ottorino proposes two domes with a radius of 6 m connected by a short tunnel, and calculates that doubling the growing area, $2\cdot\pi\cdot36\approx226$ m² of floor, requires twice the glass of one dome.

## What remains {#bilancio}

The volume of a prism or of a cylinder is base times height; the lateral surface can be read on the net, a rectangle. Pyramids and cones have one third of the volume of the prism or cylinder with the same base and height; the lateral surface of the cone uses the slant height, the volume the perpendicular height. The frustum is obtained as the difference of two similar solids, and its formulas are checked with the limiting cases. Cavalieri’s principle compares the sections at every height, and gives the volume of the sphere, $\tfrac43\pi r^3$. For similar solids surfaces grow like $k^2$ and volumes like $k^3$, and the ratio between air and envelope grows with size. Before applying a formula, decide which surfaces really enter the count.

## Check questions {#controllo}

::: esercizio [blocco] An open tank [avanzato]
A cylindrical tank open at the top has a radius of 0.50 m and a height of 1.20 m. Work out the capacity in litres and the sheet metal surface needed.
>>> soluzione
Capacity $\pi\cdot0.25\cdot1.20\approx0.942$ m³, about 942 litres. Sheet metal: lateral surface $2\pi\cdot0.50\cdot1.20\approx3.77$ m² plus the bottom $\pi\cdot0.25\approx0.79$ m², in all about 4.56 m².
:::

::: esercizio [blocco] A cone of radius 3 [avanzato]
A cone has a radius of 3 m and a height of 4 m. Work out the slant height, total surface and volume.
>>> soluzione
Slant height $\sqrt{9+16}=5$ m. Lateral surface $\pi\cdot3\cdot5=15\pi$, base $9\pi$, total $24\pi\approx75.4$ m². Volume $\pi\cdot9\cdot4/3=12\pi\approx37.7$ m³.
:::

::: esercizio [blocco] The small dome [avanzato]
A hemispherical dome has an envelope of 57 m². What is its radius, how much air does it contain and which similar dome would have an envelope four times as large?
>>> soluzione
$2\pi r^2=57$ gives $r^2\approx9.07$ and $r\approx3.0$ m. Volume $\tfrac23\pi\cdot27\approx56.5$ m³. With four times the envelope the radius doubles, 6 m, and the volume becomes eight times as large, about 452 m³.
:::
