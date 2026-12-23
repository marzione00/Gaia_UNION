---
id: m05
titolo: The thermometer of the seracs
sottotitolo: Experiment with a constant-volume gas thermometer built with a rigid bottle and a pressure gauge, calibrated in ice and in boiling water and taken among the seracs, to extrapolate the straight line of the pressure to absolute zero and to understand why all rarefied gases indicate the same point
tipo: esperimento
livello: applica
minuti: 40
luogo: raro:seracchi
concetti: temperature scales; gas laws; temperature and the zeroth law; ideal gas equation
fonti: Book of the galaxy, chapter “Ideal gases”, paragraph “Temperature and the zeroth law”; J. L. Gay-Lussac, “Recherches sur la dilatation des gaz et des vapeurs”, Annales de chimie 43 (1802)
c-pz: 100*273.15/293.15
c-pb: 100*372.75/293.15
c-pe: 100*T/293.15
c-s: 100/293.15
c-te: T-273.15
c-gl: 100/0.37500
---
## The bottle and the gauge {#strumento}

Oluwaseun Adeyemi has built his thermometer from salvaged material: a half-litre steel bottle, a capillary tube a few centimetres long and an electronic gauge that measures absolute pressure. The bottle, closed in the laboratory of the modules at 20 °C, contains air at 100.0 kPa. The volume stays almost constant, because steel expands very little; the pressure of the enclosed air changes with the temperature, and the gauge reads it.

It is a constant-volume gas thermometer, the same principle that the Frenchman Guillaume Amontons used at the beginning of the eighteenth century. Amontons observed that, at a fixed volume, the pressure of air grows by a constant quantity for every degree of heating, and deduced that at an intense enough cold the pressure ought to vanish. Oluwaseun wants to see where.

## Four points {#misure}

The first point is in melting ice: the bottle stays for half an hour in a bucket of water and crushed ice, at 0 °C, and the gauge settles. The second is the temperature of the laboratory, 20 °C, that at which the bottle was closed. The third is water boiling in a laboratory pot: at the pressure of the modules, 100 kPa, water boils at about 99.6 °C, a little below the hundred degrees of sea level on Earth.

The fourth point is outside, among the Scopuli Osrin, the towers of ice that rise where the glacier comes down towards the coast and splits, a few hundred metres from the colony. Defne Kaya goes with Oluwaseun into the airlock and outside, in a suit. They leave the bottle in the shade of a serac, hanging from a tripod, beside the station’s resistance thermometer, which reads {{te|1}} °C.

The readings of the gauge, corrected for the zero error of the instrument, are these:

| temperature (°C) | pressure (kPa) |
|---|---|
| {{te|1}} | {{pe|1}} |
| 0.0 | {{pz|1}} |
| 20.0 | 100.0 |
| 99.6 | {{pb|1}} |

The points lie on a straight line with a slope of about {{s|3}} kPa per degree.

## The line and the zero {#estrapolazione}

Oluwaseun draws the line and extends it to the left, beyond the point of the seracs, as far as the point at which the pressure vanishes. The line meets the temperature axis at about −273 °C.

The result has a deep meaning. The pressure of a rarefied gas, at constant volume, is proportional to the temperature measured starting from −273 °C. That is the zero of the [absolute scale](unit:physics-18#s-6-3), the Kelvin scale: in kelvins, the pressure is simply proportional to the temperature, $p \propto T$. The gas in the bottle would become liquid long before getting there, and no real gas goes as far as zero; the line is an extrapolation, and absolute zero is the point towards which all the lines converge.

The most surprising fact comes from repeating the measurement with different gases. If Oluwaseun fills the bottle with nitrogen, with carbon dioxide or with helium, and if the pressure is low enough, the lines have different slopes according to the quantity of gas, but they all converge at the same point. Absolute zero is independent of the substance, and this is why the gas thermometer served for more than a century as the standard of temperature.

## What had been found before {#storia}

At the beginning of the nineteenth century Joseph Louis Gay-Lussac carefully measured the expansion of gases between melting ice and boiling water, at constant pressure. He found that air expanded by 37.5 per cent of its initial volume, and that the value was almost the same for all the gases that he had tried. With his figure, the extrapolated zero would lie at about −{{gl|0}} °C. The more accurate measurements of Henri Victor Regnault, around the middle of the century, lowered the coefficient and took the zero close to −273 °C. It was then William Thomson, the future Lord Kelvin, who proposed in 1848 an absolute scale of temperature, which with later work found its zero at that point.

## The sources of error {#errori}

Defne lists the sources of error that an experiment like this has to face.

The first is the bottle itself. Steel expands with temperature, and the volume of the bottle grows by three or four thousandths every hundred degrees. It is a small effect, which is easily corrected.

The second is the tube. The gas in the tube and in the gauge stays at the temperature of the laboratory, or of the suit, while that in the bottle changes. This “dead volume” distorts the measurement, and the larger it is compared with the bottle the more it does so; this is why the tube is a capillary and the bottle is large.

The third is time. In the open, in the planet’s thin air, the bottle exchanges heat with the air much more slowly than in a laboratory, because the convective motions of such rarefied air carry away little heat. The bottle takes more than an hour to reach the temperature of the air, and Oluwaseun has to wait patiently, checking that the reading settles.

The fourth is radiation. If the bottle is left in the sun, it absorbs the light of the star and warms up above the temperature of the air; if it is left exposed to the night sky, it radiates and cools below it. This is why the tripod is in the shade of the serac, and why the measurement has to be made beside the station’s thermometer, which has a screen.

## Summary {#riassunto}

A constant-volume gas thermometer links the temperature to the pressure of a fixed quantity of gas. By measuring the pressure at known points, in melting ice, at room temperature, in boiling water and in the open, we obtain a straight line. Extended to zero pressure, the line meets the temperature axis at about −273 °C, the zero of the absolute scale, and the point is the same for all rarefied gases. The main sources of error are the expansion of the bottle, the dead volume of the tube, the time needed to reach equilibrium in thin air and radiation.

## Check questions {#controllo}

::: esercizio Two points are enough [base]
The bottle reads {{pz|1}} kPa at 0 °C and {{pb|1}} kPa at 99.6 °C. With these two points alone, at what temperature does the pressure vanish?
>>> soluzione
The slope is $({{pb|1}} - {{pz|1}})/99.6 \approx {{s|3}}$ kPa per degree. The pressure vanishes on going down by ${{pz|1}}/{{s|3}} \approx 273$ degrees below zero: at about −273 °C.
:::

::: esercizio In kelvins [base]
Express in kelvins the four temperatures of the table and verify that the ratio between pressure and temperature is the same.
>>> soluzione
The temperatures are about {{T|0}} K, 273 K, 293 K and 373 K. The ratio $p/T$ is about {{s|3}} kPa/K in all four cases.
:::

::: esercizio The dead volume [medio]
The tube and the gauge contain a volume of gas equal to 2 per cent of the bottle, which always stays at 20 °C. When the bottle goes into the ice, is the pressure measured higher or lower than it would be without the dead volume?
>>> soluzione
Higher. The gas in the tube stays at 20 °C, and the average temperature of all the enclosed gas is a little higher than that of the bottle. The pressure falls less than it should, and the line turns out less steep.
:::

::: esercizio The sun on the serac [medio]
If the bottle had been left in the sun and had warmed up by 3 degrees above the air, by how much would the reading have changed?
>>> soluzione
By about $3 \times {{s|3}} \approx 1$ kPa more.
:::
