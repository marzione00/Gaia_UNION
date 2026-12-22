---
id: m13
titolo: The tanks of the Neri mine
sottotitolo: [sottotitolo] A closed mine leaves cylindrical tanks that the colony would like to reuse; for equal volume the sphere exposes the smallest surface and loses less heat, but the rover’s flatbed does not let it through, the insulation widens the measurements and the final choice comes from the comparison between geometry, constraints and data that are sufficient
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: prisms and cylinders; sphere and Cavalieri's principle; scaling laws for areas and volumes; sufficient data and auxiliary constructions; circumference and circle
fonti: [fonti] Matematica di base, course book, chapter “Geometria elementare”, paragraphs “Solidi: superfici e volumi”, “Progettare una misura e controllare le unità” and “Dati sufficienti e costruzioni ausiliarie”; the measurements of the tanks and of the rover are invented
---
## [tit] A closed mine {#miniera}

The Fodina Neri was abandoned seventeen years ago, when the vein of ore and rare earths ran out. Every load sent into orbit had to exceed the planet’s escape velocity, and in the end shipping cost more than the ore was worth. On the yard containers, idle machines and tanks were left. Agostina Ferrante, who worked here before moving to the Fodina Neel, knows the tanks: three steel cylinders lying on their sides, each with an inner radius of 1.5 m and a length of 7.0 m.

The colony {{colonia}} needs a water reserve of 100 m³ for the school’s new module. Ottorino Pagliarini has to decide whether to reuse two of the old tanks or build new ones, and asks Ersilia Mancuso’s class to prepare the comparison. Outside, the mean temperature is {{Tc|0}} degrees, and the water has to be kept liquid: the heat lost through the walls will have to be replaced, and for the same insulation it is proportional to the surface of the tank.

## [tit] The old tanks {#vecchi}

A cylindrical tank with a radius of 1.5 m and a length of 7.0 m contains $\pi\cdot1.5^2\cdot7.0\approx49.5$ m³, and two contain about 99 m³, which is enough. The surface of each, ends included, is
$$2\pi\cdot1.5\cdot7.0+2\pi\cdot1.5^2\approx66.0+14.1=80.1\ \text{m}^2,$$
and for two tanks 160 m².

## [tit] Which shape loses least {#forme}

Damiano Casadei asks which shape, for equal volume, would have the smallest surface. The class compares four shapes for a volume of 50 m³.

- A sphere: $\tfrac43\pi r^3=50$ gives $r\approx2.29$ m and a surface of $4\pi r^2\approx65.6$ m².
- A cylinder as tall as its diameter, $h=2r$: $2\pi r^3=50$ gives $r\approx2.00$ m and a surface of $2\pi rh+2\pi r^2=6\pi r^2\approx75.1$ m².
- A cube: side $\sqrt[3]{50}\approx3.68$ m, surface $6\cdot3.68^2\approx81.4$ m².
- The old tank, elongated: 80.1 m² for 49.5 m³.

The sphere wins, with about 18% less surface than the old tank. The cylinder with height equal to its diameter is the best of the cylinders, and the old one, almost two and a half times as long as it is wide, loses a little by comparison. Ersilia recalls that the sphere is the shape which, among all solids with the same volume, has the smallest surface: a property known since antiquity and proved in full only in the nineteenth century.

## [tit] The rover’s constraint {#rover}

Agostina introduces a figure that the comparison ignored. The tank has to travel from the Fodina Neri to the colony on the flatbed of a rover, 3.2 m wide and 8.0 m long, and the colony’s corridors do not let wider loads through. The 50 m³ sphere has a diameter of 4.57 m, the cylinder with $h=2r$ a diameter of 4.0 m: neither of the two passes. A 25 m³ sphere, half the size, would have a diameter of 3.63 m, and it does not pass either.

The largest sphere that fits on the flatbed has a diameter of 3.0 m, leaving a margin for the anchorages: it contains $\tfrac43\pi\cdot1.5^3\approx14.1$ m³, and for 100 m³ eight would be needed, with an overall surface of $8\cdot4\pi\cdot1.5^2\approx226$ m². Many small spheres lose more than two large cylinders, because the surface per unit of volume grows when the dimensions decrease: for a sphere it is $3/r$.

The widest cylinder that fits on the flatbed has a radius of 1.6 m. For 50 m³ it must be $50/(\pi\cdot1.6^2)\approx6.22$ m long, and its surface is about 78.6 m², less than 2% below that of the old tanks. The gain does not justify building new tanks.

## [tit] One tank or two {#uno-due}

Damiano proposes a single 100 m³ tank, assembled on site. For similar shapes the surface grows like the volume raised to two thirds: doubling the volume, the surface grows by $2^{2/3}\approx1.59$ times. A single tank, similar to one of the old ones but with double the volume, would have about $80.1\cdot1.59\approx127$ m² instead of 160 m², a fifth less. Agostina objects that a single tank would have to be welded in the colony from metal sheets, with much greater time and cost, and that two tanks make it possible to empty one for maintenance without being left without water.

## [tit] Insulation changes the measurements {#isolante}

Ottorino recalls one last figure. The tanks have to be wrapped in a layer of insulating foam 15 cm thick, and with the insulation the outer diameter of an old tank becomes $3.0+0.30=3.30$ m, wider than the flatbed. The insulation will therefore have to be applied at the colony, after the transport. The volume of foam per tank is estimated with surface times thickness, $80.1\cdot0.15\approx12$ m³; the exact calculation, as the difference between the outer cylinder and the inner one, gives about 13.0 m³, because the outer surface is larger than the inner one.

## [tit] How much heat goes away {#calore}

Ottorino translates the surfaces into power. A typical insulating foam has a conductivity of about 0.03 W per metre and per kelvin; with a layer of 15 cm and a temperature difference of about 75 degrees between the water, kept a little above zero, and the outside, each square metre loses about $0.03\cdot75/0.15=15$ W. The two old tanks, with 160 m², lose about 2.4 kW, day and night; the single tank would lose about 1.9 kW. The difference, half a kilowatt, is the power that the colony will pay for at every moment for having chosen tanks that are transportable and already made. Geometry fixes the ratio between the two solutions, the physics of the insulation fixes its absolute value.

## The decision {#decisione}

The class sums up the comparison in a table for Ottorino. Two old tanks: 99 m³, 160 m² of surface, transportable, available at once. Two new cylinders of the maximum width: 100 m³, 157 m², to be built. A single similar tank: 100 m³, about 127 m², to be built on site, with no possibility of maintenance without interruptions. Eight spheres: 113 m³, 226 m², transportable, much more expensive to insulate. Ottorino chooses the two old tanks, and notes that the heat loss will be about a quarter higher than that of the single tank.

## What remains {#bilancio}

For equal volume the sphere has the smallest surface, and among cylinders the best is the one as tall as its diameter. For similar shapes the surface grows like the volume raised to two thirds, and this is why many small containers lose more than a few large ones. A geometrical comparison has to be completed with the real constraints, such as the width of a flatbed or of a corridor, which may rule out the best shape. The thickness of a covering changes the outer measurements, and surface times thickness gives a value that is too low for its volume when the inner surface is the one used. The decision comes from geometry and from the data that the problem imposes.

## Check questions {#controllo}

::: esercizio [blocco] The hundred cubic metre sphere [avanzato]
Work out the radius and the surface of a 100 m³ sphere, and compare the surface with that of two 50 m³ spheres.
>>> soluzione
$r=\sqrt[3]{300/(4\pi)}\approx2.88$ m; surface $4\pi r^2\approx104$ m². Two 50 m³ spheres expose $2\cdot65.6\approx131$ m², about $2^{1/3}\approx1.26$ times as much.
:::

::: esercizio [blocco] The exact insulation [avanzato]
Check the volume of foam for an old tank, considering the outer cylinder with a radius of 1.65 m and a length of 7.30 m, which includes the two ends, minus the tank.
>>> soluzione
Outer: $\pi\cdot1.65^2\cdot7.30\approx62.4$ m³. Inner: 49.5 m³. Difference about 13.0 m³.
:::

::: esercizio [blocco] The best cylinder [avanzato]
For a 50 m³ cylinder, work out the total surface with radius 1.5 m, 2.0 m and 2.5 m. Which value is the smallest?
>>> soluzione
Heights: $50/(\pi r^2)\approx7.07$, 3.98, 2.55 m. Surfaces: $2\pi rh+2\pi r^2\approx66.7+14.1=80.8$; $50.0+25.1=75.1$; $40.0+39.3=79.3$ m². The minimum is close to $r=2.0$ m, where the height is about equal to the diameter.
:::
