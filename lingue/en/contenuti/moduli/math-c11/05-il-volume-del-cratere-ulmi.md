---
id: m05
titolo: The volume of the Ulmi crater
sottotitolo: [sottotitolo] In a recent crater, 81 metres wide and 8 deep, the class measures diameters and rings at different heights, stacks truncated cones to estimate the volume dug out, compares it with a cone, a cylinder and a spherical cap, and sets the ejected rock against the iron body that ejected it
tipo: laboratorio
livello: applica
minuti: 40
luogo: raro:cratere
concetti: pyramids and cones; prisms and cylinders; circumference and circle; sphere and Cavalieri's principle; sufficient data and auxiliary constructions
fonti: [fonti] Matematica di base, course book, chapter “Geometria elementare”, paragraphs “Solidi: superfici e volumi”, with the sub-paragraphs “Cilindro e cono: sviluppare la superficie” and “Tronchi di piramide e di cono”, and “Progettare una misura e controllare le unità”; the measurements of the rings are invented, rounded to a tenth of a metre
c-ek: 0.5*pow(vesc*1000,2)/1000000
c-wej: 20240*2500*g
---
## [tit] A recent crater {#cratere}

The Crater Ulmi is 81 m wide and 8 m deep, with its rim still sharp, a sign that it is recent. There is no air here, which elsewhere burns and slows the smaller fragments, and a body coming from afar touches the ground at least at escape velocity, with a kinetic energy of about {{ek|0}} MJ for every kilogram. Fragments of iron and nickel are scattered on the rim. Cornelio Biffi, the researcher who studies the fractures of the crust, wants to know how much rock the impact displaced, and entrusts the measurement to Ersilia Mancuso’s class, which arrives with suits, two measuring tapes, a steel cable and a laser level.

## [tit] First step: the diameter {#diametro}

The rim of a crater has an almost circular shape, but the “almost” has to be checked. The class plants four pegs on the edge of the rim, in opposite pairs, along two perpendicular directions, and measures the two distances with the tape: 81.0 m and 80.6 m. The difference is half a per cent, and the rim can be treated as a circle with a diameter of 80.8 m, which the class rounds to 81 m. Damiano Casadei observes that two equal diameters say little about the shape between one peg and the next, and the class adds two diameters inclined at $45°$: 80.9 m and 80.7 m. The circle holds.

## [tit] Second step: the depth {#profondita}

For the depth the class stretches the steel cable from one peg to the opposite one, across the crater. The cable marks the plane of the rim. At the centre, the vertical distance between the cable and the bottom, measured with a graduated rod lowered from a scaffold tower, is 8.0 m. On a planet with {{gRel|2}} times the Earth’s gravity the cable sags a little more than on Earth, and the class tightens it until the sag falls below a tenth of a metre.

## [tit] Third step: the rings {#anelli}

A diameter and a depth are not enough to give the volume, because two cavities with the same two measurements may have different shapes: a cone, a bowl, a cylinder. Data on the shape of the walls are needed. With the laser level the class traces three horizontal lines on the inner slope, 2, 4 and 6 m above the bottom, and measures the diameter of each ring with the tape. The radii turn out to be:

| Height above the bottom | 0 m | 2 m | 4 m | 6 m | 8 m |
|---|---|---|---|---|---|
| Radius of the ring | 0 | 20.5 m | 28.9 m | 35.2 m | 40.5 m |

The walls are steeper at the top and gentler at the bottom: to climb the first 2 m from the bottom the radius grows by 20.5 m, for the last 2 m by only 5.3 m. The crater is a bowl.

## [tit] Fourth step: stacking frustums {#tronchi}

Between two consecutive rings the cavity resembles a truncated cone, with the two rings as bases and a height of 2 m. The class works out the four volumes with the formula of the frustum, $V=\tfrac{\pi h}{3}(R^2+Rr+r^2)$; the lowest layer, with lower radius zero, is a cone.

- da 0 a 2 m: $\tfrac{2\pi}{3}\cdot20.5^2\approx880$ m³;
- da 2 a 4 m: $\tfrac{2\pi}{3}(20.5^2+20.5\cdot28.9+28.9^2)\approx3870$ m³;
- da 4 a 6 m: $\tfrac{2\pi}{3}(28.9^2+28.9\cdot35.2+35.2^2)\approx6475$ m³;
- da 6 a 8 m: $\tfrac{2\pi}{3}(35.2^2+35.2\cdot40.5+40.5^2)\approx9016$ m³.

The sum is about 20,240 m³. The highest layer, the widest, contains almost half the volume on its own.

Damiano asks whether the estimate is too high or too low. In the vertical section of the crater, the frustums replace the curved wall with straight segments between the points measured. The wall of the bowl curves towards the outside of the cavity, and the segments lie inside the cavity: the frustums fill it a little less than they should. The estimate is too low, and it would improve with rings closer together.

## [tit] Fifth step: comparison with three models {#modelli}

The class compares the result with three simple solids with the same radius, 40.5 m, and the same depth, 8 m. A cone would have volume $\pi\cdot40.5^2\cdot8/3\approx13{,}700$ m³, too little: the walls of the crater are steeper than those of a cone near the rim. A cylinder would have $\pi\cdot40.5^2\cdot8\approx41{,}200$ m³, too much: its walls are vertical. The closest shape is a spherical cap, a slice of a sphere cut by a plane, whose volume, assumed here, is
$$V=\frac{\pi h}{6}\left(3a^2+h^2\right),$$
with $a$ the radius of the base and $h$ the height of the cap. With $a=40.5$ m and $h=8$ m we obtain about 20,880 m³. The sum of the frustums is 3% lower, as expected. Ersilia points out that the measured radii are compatible with a sphere with a radius of about 106.5 m: by Pythagoras’ theorem, on that sphere the radius of the ring at height $z$ from the bottom is $\sqrt{2\cdot106.5\,z-z^2}$, and at a height of 4 m it gives 28.9 m, like the measurement.

## [tit] Sixth step: the rock and the projectile {#massa}

With a density of the ejected material of about 2500 kg/m³, the more than twenty thousand cubic metres of the crater correspond to about fifty million kilograms. The body that dug it, by the rule that a crater is about twenty times as wide as the projectile, measured around 4 m. A sphere of iron and nickel with a diameter of 4.1 m has volume $\tfrac43\pi\cdot2.05^3\approx36$ m³ and, with a density of 7800 kg/m³, a mass of about 280,000 kg. The crater therefore displaced about 180 times the mass of the body that produced it. Cornelio notes the number, and the class adds the main uncertainty: the density of the rock, which is estimated, counts as much as all the geometry.

## What remains {#bilancio}

A diameter and a depth are enough for a cone or a cylinder; for a cavity of unknown shape they are insufficient, and measurements of the shape are needed, such as the radii of the rings at different heights. Stacking truncated cones between consecutive rings gives an estimate of the volume, too low if the wall curves outwards, and the better the closer together the rings are. The comparison with simple models checks the order of magnitude and the shape. The volume becomes a mass only with a density, which brings its own uncertainty. Cornelio asks for the measurement to be repeated with rings at every metre.

## Check questions {#controllo}

::: esercizio [blocco] The cone and the cap [medio]
For a crater 40 m wide and 4 m deep, work out the volume of the cone and of the spherical cap with the same base and the same height.
>>> soluzione
Cone: $\pi\cdot20^2\cdot4/3\approx1676$ m³. Cap: $\tfrac{\pi\cdot4}{6}(3\cdot400+16)\approx2547$ m³.
:::

::: esercizio [blocco] A similar crater [medio]
A crater with the same shape as the Ulmi crater is 27 m wide. What depth and what volume are to be expected?
>>> soluzione
Linear ratio $27/81=1/3$. Depth $8/3\approx2.7$ m, volume about $20{,}880/27\approx773$ m³, using the cap, or $20{,}240/27\approx750$ m³ with the sum of the frustums.
:::

::: esercizio [blocco] The highest layer [medio]
Recalculate the volume of the layer between 6 and 8 m as if it were a cylinder with the mean radius, 37.85 m. By how much does it differ from the frustum?
>>> soluzione
$\pi\cdot37.85^2\cdot2\approx9001$ m³, about 15 m³ less than the frustum, 9016 m³: with radii close to each other the mean cylinder is a good approximation to the frustum.
:::

::: esercizio [blocco] The ejected rock [medio]
With a density of 2500 kg/m³, what mass of rock corresponds to 20,240 m³? What weight would it have on the planet, with $g={{g|2}}$ m/s²?
>>> soluzione
Mass $20{,}240\cdot2500\approx5.06\cdot10^7$ kg. Weight about $5.06\cdot10^7\cdot{{g|2}}\approx{{wej}}$ N.
:::
