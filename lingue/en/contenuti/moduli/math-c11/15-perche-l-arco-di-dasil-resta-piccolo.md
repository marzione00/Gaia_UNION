---
id: m15
titolo: Why the Dasil arch stays small
sottotitolo: [sottotitolo] Under a rock arch 44 metres wide, the square-cube law passes from geometry to physics: weight grows with volume, strength with the cross-section, and stress with size and with gravity; from here come Galileo’s bones of giants, the tallest possible granite column and an arch that, on this planet, must stay smaller than on Earth
tipo: ponte
livello: applica
minuti: 35
luogo: raro:arco
concetti: scaling laws for areas and volumes; similarity and scale ratio; prisms and cylinders; sufficient data and auxiliary constructions
fonti: [fonti] Matematica di base, course book, chapter “Geometria elementare”, paragraphs “Congruenza e similitudine” and “Solidi: superfici e volumi”, with the example “Distinguere scala lineare, area e volume”; Galileo Galilei, Discorsi e dimostrazioni matematiche intorno a due nuove scienze, Leiden 1638, second day; for the compressive strength of granite, from 100 to 250 MPa, the tables of geotechnics
c-hmax: 200000000/(2700*g)
c-pc: 2700*g*25/1000000
c-lr: 1/gRel
---
## [tit] The arch {#arco}

The Arcus Dasil is 44 m wide and 25 m high. The temperature swings between day and night, which on a planet without air are violent, split the rock of a soft layer beneath a more resistant one, until they opened the gap. The weight of the arch compresses the rock along the curve, as happens to the voussoirs of a masonry arch, and the structure stands as long as its shape follows the line of the thrusts. Ersilia Mancuso brings the class of {{colonia}} under the arch with a question that seems one of physics and that begins instead with geometry: why are there no rock arches a kilometre wide?

## [tit] The square and the cube {#legge}

Damiano Casadei recalls the scale laws: if all the lengths of a solid are multiplied by $k$, the areas are multiplied by $k^2$ and the volumes by $k^3$. Ersilia asks him to apply them to an imaginary arch, similar to the Dasil arch but twice as large in every direction.

Its volume, and therefore its mass and its weight, is eight times as great. The weight bears on the cross-sections of the rock, in particular on those of the two piers: their areas are only four times as great. The stress, that is the force per unit of area, doubles. In general, for similar structures made of the same material the stress due to weight is proportional to the linear size:
$$\text{stress}\propto\frac{\text{weight}}{\text{cross-section}}\propto\frac{\rho g L^3}{L^2}=\rho g L.$$
Every rock has a maximum stress beyond which it breaks. For every shape there is therefore a maximum size beyond which the structure collapses under its own weight, and this size is inversely proportional to the density of the rock and to gravity.

## [tit] A heavier planet {#gravita}

Here gravity is {{gRel|2}} times that of the Earth. For the same rock and shape, the stress in a 44 m arch is 1.24 times that of an equal arch on Earth, and the maximum size of an arch of this rock is about {{lr|2}} times the one it would have on Earth. On Earth the largest natural arches exceed a hundred metres in span; an arch of the same rock and the same shape, here, would stop at around eighty per cent of that measurement.

Ersilia warns that the rule compares similar structures made of the same material. A stockier arch, with piers that are thicker in proportion, bears larger sizes, and a stronger rock shifts the limit. Geometry says how stress changes with scale; the material says where the limit lies.

## [tit] The bones of giants {#galileo}

The same idea is found in Galileo Galilei’s Discorsi, published in 1638. Galileo observed that neither nature nor art could enlarge an animal, a ship or a palace without limit while keeping its proportions, because weight grows faster than the strength of the bones or of the beams. A bone of an animal three times as large, in order to bear a weight twenty-seven times as great with the same stress, must have a cross-section twenty-seven times as great, and so a diameter $\sqrt{27}\approx5.2$ times as great, well beyond the factor of three of the other dimensions. Galileo drew two bones, a normal one and an enlarged one, and the large one looks disproportionately thick: it is the shape that large animals, such as elephants, really show.

Damiano proposes an example from the colony. A trestle for panels bears a load, and Ottorino Pagliarini wants to build one with all the dimensions doubled, for a load eight times as great. The cross-sections of the legs grow only four times, and the stress doubles: if the small trestle works at half the limit of its steel, the large one will work at the limit. Ottorino will have to thicken the legs by more than double.

## [tit] The tallest column {#colonna}

The simplest case is a vertical column, a prism, that supports only itself. At the base, the stress is the weight of the column divided by the cross-section: $\rho\,g\,h\,A/A=\rho g h$, independent of the cross-section. For a granite column as tall as the arch, 25 m, the stress at the base is about {{pc|2}} MPa. Granite resists compressions between 100 and 250 MPa; with 200 MPa, the tallest column that stands on its own would be $h=\sigma/(\rho g)\approx{{hmax|0}}$ m high, against about 7500 m on Earth. Real mountains are limited by other factors, such as weaker rocks and the slow deformation of the crust, but the order of magnitude explains why on heavier planets the relief is on average lower.

## [tit] The square and the cube in the colony {#colonia}

The square-cube law is found also in problems far removed from strength. A living module produces heat in proportion to the people and the machines it houses, that is roughly to its volume, and loses it through its envelope, in proportion to its surface. When the dimensions are doubled, the production grows eight times and the loss four: large modules struggle to get rid of heat, small ones to keep it. For a meteoroid, the mass and therefore the impact energy grow like the cube of the diameter, while the cross-section that hits the shield grows like the square: a fragment twice as wide brings eight times the energy over four times the area, and the shield must withstand twice the energy per square metre.

## What remains {#bilancio}

For similar solids weight grows like the cube of the size and cross-sections like the square, and the stress due to weight grows like size, density and gravity. Every shape made of a given material therefore has a maximum size, inversely proportional to gravity, and on this planet arches and columns stay smaller than on Earth. Galileo drew from it the rule of the bones of giants, which have to thicken more than the other dimensions. The same law governs the heat of the modules and the energy of the meteoroids. Geometry fixes how quantities change with scale, the physics of materials fixes the limits.

## Check questions {#controllo}

::: esercizio [blocco] An arch three times as large [medio]
An arch similar to the Dasil arch is three times as large in every direction. By what factor do the weight, the cross-section of the piers and the stress grow?
>>> soluzione
Weight by $27$, cross-section by $9$, stress by $3$.
:::

::: esercizio [blocco] The diameter of the bone [medio]
An animal has all its dimensions multiplied by 2, and its bones have to work with the same stress. By what factor must the diameter of the bones grow?
>>> soluzione
The weight grows 8 times, the cross-section must grow 8 times, the diameter $\sqrt8\approx2.83$ times, more than the factor 2 of the other dimensions.
:::

::: esercizio [blocco] The column on Earth [medio]
Check that a granite column with a density of 2700 kg/m³ and a strength of 200 MPa reaches about 7500 m on Earth, with $g=9.81$ m/s².
>>> soluzione
$h=2\cdot10^8/(2700\cdot9.81)\approx7550$ m.
:::
