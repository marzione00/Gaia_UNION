---
id: m04
titolo: A transit on the table
sottotitolo: A lamp, three balls and a light sensor
tipo: esperimento
livello: base
minuti: 55
luogo: sito:serre
concetti: transit; transit depth; limb darkening
fonti: notebook of the observatory of {{colonia}}, didactic protocol; Book of the galaxy, chapter “Discovering exoplanets”, section An experiment: a transit on the table
c-albp: 100*albedo
---

The greenhouses of the port have a darkenable room reserved for the practical sessions, where the classes of {{colonia}} reproduce a transit with common material.

## What is measured {#misura}

The trial verifies the relation between the depth of a transit and the radius of the object that passes in front of the source. A frosted spherical bulb acts as the star, three balls of different diameter act as the planets, and a sensor of ambient light measures the illuminance in lux. The quantity to be verified is the proportionality between the relative fall of light and the square of the diameter of the ball, that is, the relation that links the depth to the ratio between the radii.

| Material | Function |
|---|---|
| frosted spherical bulb | star with an extended disc |
| balls of one, two and four centimetres | planets of increasing radius |
| light sensor of the terminal | photometer |
| thin thread and tape | suspension for the passage |
| ruler | measurement of the diameters and of the distances |

The first row is to be chosen with care, because a bulb with a visible filament produces a source of irregular form and the relation loses its sense.

## The protocol {#protocollo}

| Step | Operation |
|---|---|
| 1 | measure the diameter of the luminous part of the bulb |
| 2 | place the sensor at one metre, turned towards the lamp, and note the reading |
| 3 | slowly swing a hanging ball between lamp and sensor, close to the lamp |
| 4 | record the minimum reading or the graph of the application |
| 5 | repeat with the other balls |
| 6 | repeat with the smaller ball at different distances from the lamp |

The sixth step introduces the dependence on the geometry, because a ball close to the sensor covers a greater fraction of the field of view without covering a greater fraction of the source.

The classes record the data in a table with the diameter of the ball, the ratio between the diameters, its square and the relative fall measured. Bruno Zaccagnini asks that the column of the square be filled in before the measurement, so that the prediction precedes the datum, and that the differences be discussed instead of being attributed to a generic error.

## The typical outcomes {#esiti}

| Ball | Ratio between the diameters | Square foreseen | Fall measured |
|---|---|---|---|
| 1 centimetre | 0.17 | 0.029 | 0.026 |
| 2 centimetres | 0.33 | 0.111 | 0.094 |
| 4 centimetres | 0.67 | 0.444 | 0.392 |

The bulb used in the greenhouses has a luminous diameter of six centimetres, and the falls measured turn out to be systematically lower than the prediction by about a tenth.

The systematic difference has three causes that the classes identify with some discussion. The first is the light scattered by the walls of the room, which reaches the sensor without passing beside the ball and reduces the relative fall: it is verified by repeating the trial with the walls covered with dark cloth. The second is the finite size of the source with respect to the ball, which produces a penumbra instead of a sharp shadow. The third is the limb darkening of the bulb, which in frosted bulbs acts in the direction contrary to the stellar one, because the edge appears brighter than the centre.

## The connection with the real transits {#collegamento}

| Element of the trial | Astronomical counterpart |
|---|---|
| light scattered by the room | contamination from nearby stars in the same pixel |
| penumbra from an extended source | duration of ingress and egress of the transit |
| limb darkening of the bulb | stellar limb darkening |
| central or grazing passage | parameter of impact |
| noise of the reading | photometric noise of the instrument |

The five rows show that the difficulties of the trial are the same as those of astronomy, on a different scale.

The trial moreover makes the question of the sensitivity perceptible. With this apparatus a fall of one per cent is barely distinguished from the noise of the reading, and the transit of the Earth in front of the Sun, 84 parts per million deep, is more than a hundred times smaller. The transit of {{pianeta}} in front of {{stella}}, 2,641 parts per million deep, would in any case stay four times below the threshold of the apparatus: the trial therefore shows that the space photometry works in a regime inaccessible to any improvised instrument.

| Depth | Case |
|---|---|
| 39 per cent | ball of four centimetres in the trial |
| one per cent | threshold of the apparatus |
| 0.264 per cent | {{pianeta}} in front of {{stella}} |
| 0.0084 per cent | Earth in front of the Sun |

The four rows cover almost four orders of magnitude, and the programme posts them beside the apparatus.

## Why the trial stays useful despite its limits {#utilita}

The apparatus reproduces the relation between depth and radius with a difference of ten per cent, and this imprecision constitutes part of its didactic value. A trial that reproduced the law precisely would teach the law, while a trial that departs from it in a systematic way teaches how to seek the cause of the difference, a skill that the programme considers more important. The three causes identified by the classes, the scattered light, the penumbra and the limb darkening of the bulb, correspond to three real phenomena of astronomy, and their identification requires reasoning on the geometry instead of applying a formula.

The trial moreover introduces the notion of noise. The light sensor of a terminal supplies readings that oscillate by some units even with the source still, and the discussion on how many figures of the reading are significant anticipates the problem of the photometric precision. The classes measure the dispersion of the readings with the ball still, calculate its root mean square deviation and establish in this way the threshold below which a fall stays confused with the noise, which in the greenhouses falls around one per cent.

| Quantity | Value in the greenhouses |
|---|---|
| reading with the source free | between 180 and 220 lux according to the position |
| dispersion of the readings with the ball still | about 2 lux |
| threshold of detection, three times the dispersion | about 6 lux |
| corresponding fraction | about three per cent |

The last row shows that the effective threshold is worse than the per cent estimated by eye, and the difference teaches how to calculate a threshold instead of estimating it.

Bruno Zaccagnini adds a variant for the advanced classes: repeating the passage ten times with the same ball and averaging the minima, verifying that the dispersion of the mean falls as the root of the number of trials. The verification introduces the principle on which the summing of the transits in the space missions rests, and requires only ten swings of a ball hanging from a thread.

## Questions {#esercizi}

::: esercizio The prediction [base]
Why is the expected fall obtained from the square of the ratio between the diameters?
>>> soluzione
Because the relative fall is the ratio between the areas of the discs, and the area grows with the square of the diameter.
:::

::: esercizio The systematic difference [medio]
Why do the falls measured turn out to be smaller than the prediction?
>>> soluzione
Above all because of the light scattered by the walls, which reaches the sensor without passing beside the ball and reduces the relative fall, as the light of a nearby star in the same pixel dilutes the depth of a transit.
:::

::: esercizio The distance from the lamp [avanzato]
Why does the fall change if the ball approaches the sensor instead of the lamp?
>>> soluzione
Because the quantity that counts is the fraction of the luminous disc covered, measured from the point of view of the sensor. A ball close to the lamp projects a shadow that covers a well defined fraction of the source, and the fall approaches the ratio between the areas. A ball close to the sensor subtends a greater angle and intercepts a greater fraction of the arriving light, so the fall grows beyond the geometrical prediction, until on contact with the sensor the covering becomes total. In the astronomical case the planet is always found much closer to the star than to the observer, so the first regime holds, and for this reason the protocol prescribes passing the ball close to the lamp.
:::

## Sources {#fonti}

Notebook of the observatory of {{colonia}}, didactic protocol. Book of the galaxy, chapter “Discovering exoplanets”, section An experiment: a transit on the table.
