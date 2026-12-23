---
id: m15
titolo: The current that looks for ice
sottotitolo: Bridge between circuits and geology, told beside an outcrop of veined rock where the colony is looking for water beneath the regolith, on the four-electrode method that measures the resistivity of the ground, on the current that spreads in the subsoil and on the electrical signature of ice, dry rock and brines
tipo: ponte
livello: approfondisci
minuti: 40
luogo: minore:affioramento
concetti: resistivity and its dependence on temperature; Ohm's law and resistance; electric current and current density; Kirchhoff's laws; resistors in series and in parallel
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraphs “Current and the local conservation of charge” and “Resistance and resistivity”; for the resistivities of permafrost, the studies of electrical tomography on Arctic permafrost published in The Cryosphere and Frontiers in Earth Science (2022); the values of the survey are invented
---
## The outcrop {#affioramento}

The Terpe vein is a strip of pale rock that cuts across an outcrop of dark basalt, a few kilometres from the village. The geologists of the colony suspect that beneath the surrounding regolith there is ice, and ice, for a village that today extracts its water from the hydrated minerals of the regolith with a great deal of energy, would be worth more than any metal. Digging test pits costs days of work; Ignacio Valdivia proposes instead to question the subsoil with a current. With Pietro Sartori he lays on the regolith a cable a hundred metres long, with steel electrodes driven in at regular intervals.

## Resistivity as a signature {#firma}

Different materials have very different resistivities, and the subsoil is no exception. Dry rock and dry regolith are very poor conductors: without water, the current has to pass through the mineral grains, which are almost insulating, and the resistivity reaches thousands or tens of thousands of ohm metres. Pure ice too is a poor conductor. Brines, water laden with salts that stays liquid even well below zero, are instead excellent conductors, with resistivities of a few ohm metres.

On Earth resistivity measurements are one of the main tools for studying permafrost, the ground that stays frozen all year round. Areas rich in ice give resistivities of thousands of ohm metres, unfrozen sediments a few tens or hundreds, pockets of brine less than ten. The contrast is strong enough to make it possible to map, from the surface, where the ground is frozen and where it is not.

## The current in the subsoil {#semisfera}

An electrode driven into the ground, from which a current $I$ leaves, sees it spread out in all directions downwards. In uniform ground of resistivity $\rho$ the current crosses larger and larger hemispheres, and the current density at a distance $r$ is $J = I/2\pi r^2$. By the local form of Ohm’s law, $E = \rho J$, and the potential that follows from it is

$$V(r) = \frac{\rho I}{2\pi r},$$

the same expression that served to calculate the step voltage around a lightning strike. With two current electrodes, one from which the current enters the ground and one from which it leaves, the potential at a point is the sum of the two contributions.

## The four-electrode method {#wenner}

Measuring the resistance between two electrodes alone would give a useless number: in dry regolith the contact resistance between the steel and the grains around the electrode is enormous, and varies from one electrode to another. Ignacio therefore uses four electrodes in a row, at equal distances $a$. Through the two outer ones he passes a known current; between the two inner ones he measures the voltage with a voltmeter of very high input resistance, which draws no current. It is the same principle as the four-wire connection of the thermometer at the station: the resistance of the current contacts drops out of the calculation, because no current passes through the contacts of the voltmeter.

With the current electrodes at $0$ and $3a$ and the voltage electrodes at $a$ and $2a$, the sum of the potentials of the two current electrodes gives at the inner points

$$V_1 = \frac{\rho I}{2\pi}\left(\frac1a - \frac1{2a}\right) = \frac{\rho I}{4\pi a}, \qquad V_2 = -\frac{\rho I}{4\pi a},$$

and the difference measured is $\Delta V = \rho I/2\pi a$. The resistivity is then obtained as

$$\rho = 2\pi a\,\frac{\Delta V}{I}.$$

The result holds for uniform ground. In layered ground the number obtained is an apparent resistivity, a weighted average of the layers that the current crosses. When the distance between the electrodes is widened the current goes deeper, and the apparent resistivity begins to feel the lower layers: roughly speaking, the measurement concerns the layers down to a depth of about half the distance $a$.

## The survey {#rilievo}

Ignacio passes ten milliamperes and measures the voltage with four different distances:

| Distance between the electrodes (m) | Voltage (V) | Apparent resistivity (Ω·m) |
|---|---|---|
| 2 | 3.98 | 5000 |
| 5 | 1.34 | 4200 |
| 10 | 1.35 | 8500 |
| 20 | 0.95 | 12,000 |

With the small distances the apparent resistivity is a few thousand ohm metres, that of dry regolith. Between two and five metres it falls a little, perhaps because of a finer, more compact layer. With the greater distances, on the other hand, it grows decidedly, up to twelve thousand ohm metres. Beneath four or five metres of regolith there is a material that conducts much less well: its properties correspond to those of ground rich in ice, far more than to those of a brine, which would have made the resistivity fall. The measurement alone does not distinguish ice from compact rock, which also conducts poorly, and this is why the colony will dig a test pit at the point indicated; but a single pit, instead of ten at random.

## Why the current changes direction {#alternata}

Ignacio passes the current through the ground reversing its direction every half second. The reason is that the contact between a metal electrode and damp or salty ground is not a simple resistor. A direct current passing through that contact causes chemical reactions on the surface of the electrode, which becomes covered with a layer of ions and gas: the electrode is polarised, and between it and the ground there appears a small electromotive force that opposes the current and distorts the measurement of the voltage. When the direction is periodically reversed, the effects of polarisation cancel on average, and the voltmeter measures only the voltage drop due to the resistivity of the ground. In the dry regolith of the plain the problem is smaller; it becomes important at the points where the regolith contains salts, the very points that a resistivity measurement tries to locate.

::: esercizio The half second [base]
Why can the reversal of the current not be too rapid, for example thousands of times a second, in a survey with cables a hundred metres long?
>>> soluzione
At high frequencies the capacitance and the inductance of the cables and of the ground come into play, and the measured voltage would contain contributions that have nothing to do with resistivity; half a second is slow enough for a measurement in an almost steady state.
:::

## A bridge with planetary science {#planetologia}

The same reasoning guides the search for water on other worlds. On Earth the current injected into the soil reveals permafrost, aquifers, areas polluted by conducting liquids. On a cold, dry planet the contrast between dry regolith, ice and brines is even sharper, and electrical methods and radar ones, which exploit the same properties at much higher frequencies, are among the cheapest ways of choosing where to dig. Ignacio’s circuit, with a generator, two electrodes and a voltmeter, is a Kirchhoff network in which one of the resistors is a piece of planet.

## Summary {#riassunto}

The resistivity of the subsoil depends on its composition and its state: dry regolith and ice are poor conductors, brines excellent ones. The current that leaves an electrode spreads over hemispheres, and the potential falls as $\rho I/2\pi r$. With four electrodes in a row, two for the current and two for the voltage, the contact resistance is eliminated and the resistivity is obtained from $2\pi a\,\Delta V/I$; when the electrodes are set further apart the measurement goes deeper. An increase in the apparent resistivity with distance indicates an underlying layer that conducts poorly, such as ground rich in ice.

## Check questions {#controllo}

::: esercizio Apparent resistivity [base]
With electrodes 8 m apart, a current of 20 mA produces a voltage of 2.5 V between the inner electrodes. What is the apparent resistivity?
>>> soluzione
$\rho = 2\pi \cdot 8 \cdot 2.5/0.020 \approx 6.3 \times 10^3$ Ω·m.
:::

::: esercizio The brine [medio]
If beneath the regolith there were a layer of brine with a resistivity of 5 Ω·m, how would the apparent resistivity change as the electrodes were set further apart?
>>> soluzione
It would fall, because the current, going deeper, would find a highly conducting layer and would flow largely along it: the measured voltage would decrease.
:::

::: esercizio The contact [medio]
Why does the contact resistance of the current electrodes not affect the measurement, while that of the voltage electrodes is negligible only if the voltmeter has a very high input resistance?
>>> soluzione
The contact resistance of the current electrodes changes only the voltage that the generator has to apply, and the current is measured directly. Through the voltage electrodes passes the current of the voltmeter, and the drop at their contacts stays negligible only if that current is very small.
:::
