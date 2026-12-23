---
id: m14
titolo: From the stone to the planet
sottotitolo: Density as a bridge between chemistry, the geology of planets, biology and astronomy, starting from a meteorite found near {{colonia}}
tipo: ponte
livello: approfondisci
minuti: 35
luogo: minore:meteorite
concetti: definition of density; density of mixtures; states of aggregation; floating and relative density; density of gases
fonti: J. T. Wasson, Meteorites. Classification and Properties, Springer, 1974, for the densities of meteorites; A. M. Dziewonski, D. L. Anderson, Preliminary reference Earth model, Physics of the Earth and Planetary Interiors 25 (1981) 297-356; NASA, Planetary Fact Sheet, National Space Science Data Center; Book of the galaxy, chapter “Matter, properties and density”
c-vp: 4/3*pi*(R*1000)^3
c-rp: M/vp
c-x3: (rp-4500)/(11000-4500)
c-xc: x3^(1/3)
c-rcore: xc*R
c-rpg: rp/1000
---
## A stone fallen from the sky {#meteorite}

An hour’s walk from {{colonia}} a group of prospectors has found two meteorites a few metres from each other. The first is a dark rock, with small grey spheres embedded in it, that weighs more than a common stone of the same size; the second is a block of metal with a brown crust, extremely heavy. In the laboratory hydrostatic weighing gives for the first a density of 3.5 grams per cubic centimetre, for the second of 7.8. These are the typical values of an ordinary chondrite, a rocky meteorite with grains of metal, and of an iron meteorite, an alloy of iron and nickel.

The two numbers are enough to open a subject that goes far beyond laboratory chemistry. Density is one of the few properties that can be measured in the same way on a grain, on a person, on a planet and on a star, and its values link distant disciplines.

## Geology: what there is inside {{pianeta}} {#pianeta}

The average density of a planet is obtained from two numbers: the mass, which is measured from the motion of the satellites or probes that orbit it, and the radius. For {{pianeta}}, with a mass of {{M|3}} kilograms and a radius of {{R|0}} kilometres, the volume is $\tfrac{4}{3}\pi R^3 \approx {{vp|3}}$ cubic metres and the average density is

$$\bar\rho = \frac{M}{\tfrac{4}{3}\pi R^3} \approx {{rp|0}}\un{kg/m^3} ,$$

that is {{rpg|2}} grams per cubic centimetre. The rocks of the surface, like those of the outcrop near the colony, have densities of around 2.7. If the planet were made entirely of those rocks, its average density would be much lower. The conclusion is that inside there must be much denser material.

A two-layer model makes the reasoning quantitative. Suppose there is an iron core, which compressed by the internal pressures has an average density of about 11 grams per cubic centimetre, wrapped in a mantle of compressed rocks with an average density of about 4.5. If the core has radius $x R$, the average density of the planet is the average of the two layers weighted by their volumes:

$$\bar\rho = \rho_m\,(1 - x^3) + \rho_c\, x^3 \quad\Rightarrow\quad x^3 = \frac{\bar\rho - \rho_m}{\rho_c - \rho_m} .$$

With the numbers of {{pianeta}} one obtains $x \approx {{xc|2}}$: the core would have a radius of about {{rcore|0}} kilometres. For the Earth, with an average density of 5.51 grams per cubic centimetre, the same model gives a core with a radius equal to a little more than half that of the planet, in good agreement with the value measured by seismology, about 3480 kilometres out of 6371. It is the laboratory’s rule of mixtures, applied to a whole planet.

## Meteorites as samples of the interior {#campioni}

The prospectors’ two meteorites are something more than a curiosity. According to the interpretation most widely accepted today, iron meteorites are fragments of the cores of small bodies that melted and differentiated in the first few million years of the planetary system: the iron, being denser, sank to the centre, the lighter rocks stayed outside. Chondrites are instead fragments of bodies that never melted, and preserve the original mixture of rock and metal. In a museum of meteorites density therefore lets one see, on a small scale, the same separation by density that produced the cores of the planets.

## Biology: floating while alive {#biologia}

The human body has an average density very close to that of water, a little above or a little below it depending on the quantity of air in the lungs and on the ratio between fat and muscle: fat has a density of about 0.9, muscle of about 1.06. With their lungs full almost everybody floats in fresh water, with their lungs empty many sink. In very salty water, like that of a salt lake on Earth with a density above 1.2, one floats without effort with a considerable part of the body out of the water.

Many fish regulate their own density with the swim bladder, a sac full of gas whose volume they vary: by increasing it, the average density of the fish decreases and the fish rises. On {{pianeta}}, with a gravity of {{g|2}} metres per second squared, a swimmer would float with the same fraction of the body out of the water as on Earth, because the immersed fraction depends only on the ratio between the densities. Gravity changes instead the weight and the buoyant force in proportion, and hence the effort of swimming vertically or of getting out of the water.

## Astronomy: from Saturn to dead stars {#astronomia}

The densities of astronomical objects cover an extremely wide range. Saturn, a giant made above all of hydrogen and helium, has an average density of about 0.69 grams per cubic centimetre, less than that of water. The Sun has about 1.41, a little more than water, even if at the centre, compressed by its own weight, the gas reaches densities of over a hundred grams per cubic centimetre. A white dwarf, the residue of a star like the Sun, has a density of about one tonne per cubic centimetre; a neutron star reaches hundreds of millions of tonnes per cubic centimetre, a density comparable to that of atomic nuclei.

In all these cases the definition is the same as in the laboratory of {{colonia}}, mass divided by volume. What changes is the way of measuring the two quantities: with a balance and a graduated cylinder for a stone, with orbits and telescopes for a planet or a star.

## Check questions {#controllo}

::: esercizio A planet of rock alone [medio]
What average density would a planet the size of {{pianeta}} have if it were made only of rocks like those of the surface, with 2.7 grams per cubic centimetre, neglecting compression? What mass would it have?
>>> soluzione
The density would be 2.7 grams per cubic centimetre, and the mass $2700 \times {{vp|3}} \approx 3.2\cdot10^{24}$ kilograms, about half the true one. The difference shows that the interior contains denser material, or that the rocks are strongly compressed, or both.
:::

::: esercizio The denser core [avanzato]
In the two-layer model, how does the estimated radius of the core change if one assumes that the iron has an average density of 12 instead of 11, everything else being equal?
>>> soluzione
The denominator $\rho_c - \rho_m$ grows from 6.5 to 7.5, so $x^3$ decreases by about 13% and $x$ by about 5%. A denser core is enough to explain the same average density with a smaller volume.
:::
