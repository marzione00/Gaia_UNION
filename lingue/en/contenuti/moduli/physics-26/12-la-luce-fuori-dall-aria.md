---
id: m12
titolo: Light outside the air
sottotitolo: Data from the log kept at the camp of the first expedition, which measured the direct light of the star at different heights above the horizon during a clear morning and a dusty one, and an analysis that obtains with Langley’s method the flux of the star outside the atmosphere and the transparency of the air without ever leaving the ground
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: solar constant and flux of the planets; windows of the atmosphere; intensity and Poynting vector; inverse-square law
fonti: Book of the galaxy, chapter “Electromagnetic waves and light pressure”, paragraphs “The inverse square and the solar constant” and “The electromagnetic spectrum and the windows of the sky”; the data of the log are invented
c-wm: flux*1361
---
## The register {#registro}

In the camp of the first expedition, preserved as a museum by the settlers of {{colonia}}, there is a crate with the instruments of the first months: a radiometer for direct light, mounted on a tripod with a motor that keeps it pointed at the star, and a log with the measurements. The expedition wanted to know how much light arrived from the star before the atmosphere, in order to size its solar panels, but it had no satellite. Benedetta Ruggeri and Joaquín Paredes work out from the log how it managed.

## The idea {#idea}

The direct light of the star, in passing through the atmosphere, loses a fixed fraction for every layer of air it meets. If the layer crossed vertically reduces the flux by a factor $e^{-\tau}$, where $\tau$ is the optical depth of the atmosphere, a ray that arrives inclined at an angle $z$ to the vertical crosses a longer path, about $m = 1/\cos z$ times the vertical one. The number $m$ is called the air mass. The direct flux measured at the ground is therefore

$$I = I_0\,e^{-\tau m},$$

where $I_0$ is the flux outside the atmosphere. Taking logarithms,

$$\ln I = \ln I_0 - \tau m.$$

The logarithm of the measured flux is a linear function of the air mass. If the light is measured at different heights of the star on a stable morning, the points fall on a straight line; its slope is the optical depth, and its extension to $m = 0$, that is to a zero path in the air, gives the flux outside the atmosphere. It is the method that the American astronomer Samuel Langley used at the end of the nineteenth century to estimate the solar constant from the ground.

## The data of a clear morning {#limpida}

| Angle from the vertical | Air mass $m$ | Direct flux (W/m²) | $\ln I$ |
|---|---|---|---|
| 70.5° | 3.00 | 724 | 6.585 |
| 66.4° | 2.50 | 764 | 6.639 |
| 60.0° | 2.00 | 800 | 6.685 |
| 48.2° | 1.50 | 844 | 6.738 |
| 36.9° | 1.25 | 862 | 6.759 |
| 24.6° | 1.10 | 877 | 6.777 |

## The line {#retta}

Benedetta plots $\ln I$ against $m$. The six points lie on a straight line with deviations of a few thousandths. The slope is about $-0.100$, and so the optical depth of the air along the vertical, that day, was $\tau \approx 0.100$: a vertical ray lost $1 - e^{-0.1} \approx 9.5\%$ of its energy in passing through the atmosphere. The intercept is about 6.886, and

$$I_0 = e^{6.886} \approx 979\ \text{W/m}^2.$$

It is the value that the colony’s satellites would later measure directly above the atmosphere, about {{wm|0}} watts per square metre. With a radiometer on a tripod and a morning’s patience, the expedition had weighed the light of the star outside the air.

## The data of a dusty morning {#polverosa}

A few weeks later, a distant storm had raised fine dust. The log gives three measurements:

| Air mass $m$ | Direct flux (W/m²) |
|---|---|
| 3.00 | 571 |
| 2.00 | 683 |
| 1.25 | 783 |

The logarithms, 6.347, 6.526 and 6.663, still lie on a straight line, but a steeper one: the slope gives an optical depth of about 0.18, almost twice that of the clear morning. Extended to $m = 0$, the line still arrives at about 980 watts per square metre. Dust changes the transparency of the air, while the light of the star outside the atmosphere stays the same: the method works because it separates the two things.

## The conditions of the method {#condizioni}

Joaquín lists for Benedetta the conditions that the method requires, and that the expedition’s log respects with care. The atmosphere must stay the same throughout the measurements: a cloud or an increase in dust in the middle of the morning would bend the line. This is why the measurements were made in the first hours after dawn, when the air mass changes rapidly and the air is calm. The radiometer must measure only the direct light, with a narrow tube that excludes the sky around the star. And the formula $m = 1/\cos z$ holds for a flat atmosphere: beyond 80 degrees from the vertical the curvature of the planet and the refraction of the air make it inexact, and the expedition stayed within that limit.

There is one last subtlety. The optical depth changes with the wavelength, because air scatters blue more than red, and a radiometer that measures all wavelengths together adds up different exponentials, whose sum is only approximately an exponential. For precise measurements filters are used and the method is applied to each band separately.

## What it was used for {#pannelli}

With the flux outside the atmosphere and the optical depth in hand, the expedition could predict the direct light at every hour of the day and in every season, knowing only the height of the star. On the pages that follow, the log contains a table of the energy gathered in one day by a square metre of panel facing the star, built by adding up hour by hour the fluxes predicted by the formula. The figures served to decide how many panels to bring from the ship to the first cluster of living modules and how many batteries were needed for the night.

Joaquín points out to Benedetta that the same method is still in use at the weather station, applied every clear morning to a photometer with six filters. The Langley lines of each band say how much dust there is in the air and of what size, because large grains attenuate all colours alike and small ones attenuate blue more.

## Summary {#riassunto}

The direct light of the star falls as $I_0e^{-\tau m}$, where $m = 1/\cos z$ is the air mass and $\tau$ the optical depth. The logarithm of the flux is linear in $m$: the slope gives $\tau$ and the intercept at $m = 0$ gives the flux outside the atmosphere. On the clear morning of the log $\tau \approx 0.10$ and $I_0 \approx 979$ W/m²; on a dusty morning $\tau \approx 0.18$ and the intercept stays the same. Langley’s method requires a stable atmosphere, direct light alone and angles not too close to the horizon, and it becomes precise when applied to narrow bands.

## Check questions {#controllo}

::: esercizio The air mass [base]
What is the air mass with the star 75° from the vertical?
>>> soluzione
$m = 1/\cos 75° \approx 3.86$.
:::

::: esercizio The prediction [medio]
With $I_0 = 979$ W/m² and $\tau = 0.100$, what direct flux is measured with the star 45° from the vertical?
>>> soluzione
$m = 1/\cos 45° \approx 1.414$, and $I = 979\,e^{-0.1414} \approx 850$ W/m².
:::

::: esercizio The dusty slope [medio]
Check the optical depth of the dusty morning with the first and the last point of the table.
>>> soluzione
$\tau = (6.663 - 6.347)/(3.00 - 1.25) = 0.316/1.75 \approx 0.18$.
:::

::: esercizio The zenith in the dust [avanzato]
What fraction of the direct light does a vertical ray lose on the dusty morning, and what fraction with the star 70° from the vertical?
>>> soluzione
Along the vertical $1 - e^{-0.18} \approx 16\%$. At 70° the air mass is $1/\cos 70° \approx 2.92$, and the loss is $1 - e^{-0.18 \times 2.92} \approx 41\%$.
:::

::: esercizio The energy of noon [medio]
A panel perpendicular to the direct light receives 870 W/m² for two hours around noon. How much energy does one square metre gather with an efficiency of 22%?
>>> soluzione
$870 \times 7200 \times 0.22 \approx 1.38 \times 10^{6}$ J, about 0.38 kWh.
:::
