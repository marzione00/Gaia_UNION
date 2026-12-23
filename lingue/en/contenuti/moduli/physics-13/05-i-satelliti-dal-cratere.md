---
id: m05
titolo: The satellites from the crater
sottotitolo: An experiment on the rim of a crater, where a student times the passages of three of the base’s satellites across the meridian, corrects the times for the rotation of the planet and obtains with Kepler’s third law the height of each of them
tipo: esperimento
livello: applica
minuti: 45
luogo: raro:cratere
concetti: Kepler's third law; orbital period; circular orbital velocity; low orbits; orbit as a continuous fall
fonti: Book of the galaxy, chapter “Circular orbits”, paragraphs “Kepler’s three laws” and “Artificial satellites and space missions”; measurements by Dmitri Volkov, invented data built for the exercise
c-gm: g*(R*1000)^2/1e14
c-r1: (g*(R*1000)^2*7200^2/(4*pi^2))^(1/3)/1000
c-h1: (g*(R*1000)^2*7200^2/(4*pi^2))^(1/3)/1000-R
c-da: acos(R/(R+100))*180/pi
c-ta: acos(R/(R+100))*180/pi/(360/dayH)*60
c-dc: acos(R/(R+2000))*180/pi
c-tc: acos(R/(R+2000))*180/pi/(360/dayH)
---
## The rim of the crater {#cratere}

A day’s drive by rover from {{colonia}}, an impact crater about thirty kilometres wide has a rim raised some hundreds of metres above the plain, free of relief that might cover the horizon. Dmitri Volkov camps there for two nights with a small telescope mounted on a tripod, a stopwatch synchronised with the clock of the base and a suit with reserves for thirty-six hours. The question of his experiment is simple: with a stopwatch and Kepler’s third law, how well can the height of a satellite be obtained?

## The method {#metodo}

Dmitri points the telescope towards the meridian, the north–south direction that passes above his head, and locks it. Three satellites of the base, A, B and C, go round on circular orbits that are almost equatorial, in the same direction as the rotation of the planet. Every time one of them crosses the field of the telescope, Dmitri stops the stopwatch and writes down the instant. Between one passage and the next of the same satellite a time goes by that differs from the orbital period: while the satellite completes its turn, the planet, and with it the crater, rotates in the same direction, and the satellite has to cover an extra stretch to come back above Dmitri.

The time between two passages, the apparent period, is linked to the true orbital period and to the planet’s day by a relation similar to the one that links the lunar month to the Earth’s day:

$$ \frac{1}{T_\text{app}} = \frac{1}{T} - \frac{1}{T_\text{day}} . $$

## The data {#dati}

For each satellite Dmitri measures five consecutive passages and takes the mean of the intervals. The length of the planet’s day is {{dayH|2}} hours.

| satellite | mean interval between two passages (min) | uncertainty (min) |
|---|---:|---:|
| A | 90.83 | 0.02 |
| B | 99.74 | 0.02 |
| C | 136.52 | 0.02 |

## The calculation {#calcolo}

From the relation with the day, Dmitri obtains the true periods: about 86.40 min for A, 94.42 for B, 126.75 for C. The correction for the rotation of the planet is a few minutes, small but much larger than the uncertainty of the stopwatch: neglecting it would lead to errors of hundreds of kilometres in the height.

Then he applies the third law. The radius of the orbit is $r = (GM\,T^2/4\pi^2)^{1/3}$, with $GM$ of the planet about {{gm|3}} × 10¹⁴ m³/s², known from the measurements of the base. Subtracting the radius of the planet, {{R|0}} km, he obtains the heights:

| satellite | true period (min) | height obtained (km) | official height (km) |
|---|---:|---:|---:|
| A | 86.40 | 101 | 100 |
| B | 94.42 | 499 | 500 |
| C | 126.75 | 2002 | 2000 |

## The comparison {#confronto}

The three heights coincide with those communicated by the control room to within a couple of kilometres. Dmitri assesses the uncertainty: the radius is proportional to the period raised to two thirds, and a relative error of two hundredths of a minute on a period of ninety minutes produces a relative error on the radius of about two thirds of that on the period, that is about one kilometre. The observed deviations are of this order. With a stopwatch and a law four centuries old, Dmitri has measured the height of three satellites to the kilometre.

## A check of the law {#verifica}

The three satellites also offer a check of the third law itself. For each of them Dmitri calculates the ratio between the square of the period and the cube of the radius, using the official heights. The three ratios coincide to within one thousandth: Kepler’s law holds for different satellites, at different heights, with the same constant, which depends only on the mass of the planet. It is the same comparison with which Newton checked the law for the moons of Jupiter and of Saturn.

## The sources of error {#errori}

In the notebook, Dmitri lists the limits of the measurement. His reflex in stopping the stopwatch is worth a few tenths of a second, but it counts for little, because it repeats in a similar way at every passage and cancels in the intervals. More important is the shape of the orbits: if they were not perfectly circular, the satellite would cross the meridian at slightly different heights and with different velocities, and the measured period would be that of the ellipse, linked to the semi-major axis and indifferent to the instantaneous height. The control room confirms that the eccentricities are a few thousandths. Finally, the two moons perturb the orbits a little, above all that of C, the highest: the effect, over two nights, is below one kilometre.

## Lights in the shadow {#ombra}

A satellite is seen because it reflects the light of the star, and at night this condition is only partly met. The planet casts behind itself a long shadow, and a satellite that passes above Dmitri’s head at midnight is inside it, at the heights of all three satellites: it is on the side of the planet opposite the star. A satellite stays lit only as long as, from its height, the star can still be seen above the horizon. For satellite A, at 100 km, this happens as long as the star has sunk below the horizon of the crater by less than

$$\delta = \arccos\frac{R}{R+h} \approx {{da|1}}°,$$

that is for about {{ta|0}} minutes after sunset, with the planet’s rotation of {{dayH|1}} hours. For satellite C, at 2000 km, the angle rises to about {{dc|0}} degrees, and the window lengthens to about {{tc|1}} hours. For this reason low satellites are seen shining above all in the first hours of the night and in the last, and disappear suddenly when they enter the shadow, even in the middle of the sky.

The base’s satellites, however, carry flashing position lights, intended precisely for visual checks from the ground, and Dmitri sees them even in the depth of the night, when the light of the star does not reach them. The lights allow him to time all the passages of the two nights, including those far from twilight. In exchange, their flashing imposes on him a small caution: Dmitri stops the stopwatch on the flash closest to the centre of the field, and the interval between two flashes, half a second, enters the uncertainty of the measurement.

## Check questions {#controllo}

::: esercizio The correction for the rotation [base]
Why is the interval between two passages of a satellite above the same point longer than its orbital period, for a satellite that goes round in the same direction as the planet?
>>> soluzione
Because in the meantime the observation point has moved with the rotation of the planet, and the satellite has to cover an extra stretch to catch up with it.
:::

::: esercizio The retrograde satellite [medio]
If a satellite with a true period of 90 minutes went round in the opposite direction to the rotation of the planet, would its apparent period be longer or shorter? Work it out.
>>> soluzione
Shorter: the observation point comes to meet it. $1/T_\text{app} = 1/T + 1/T_\text{day}$, which with $T = 90$ min and a day of about 1771 min gives about 85.6 min.
:::

::: esercizio The height from the period [medio]
A satellite has a true period of 120 minutes. What height does it have, with the planet’s $GM$?
>>> soluzione
$r = (GM\,T^2/4\pi^2)^{1/3}$, about {{r1|0}} km from the centre, that is a height of about {{h1|0}} km.
:::

::: esercizio The satellite that disappears [medio]
Dmitri sees a satellite without position lights go out suddenly in the middle of the sky, an hour and a half after sunset. What can be said of its height?
>>> soluzione
That it is higher than that of A: for A the visibility window after sunset lasts about {{ta|0}} minutes, and a satellite still lit after an hour and a half must be high enough to see the star beyond the horizon of the planet. The satellite goes out when it enters the shadow.
:::
