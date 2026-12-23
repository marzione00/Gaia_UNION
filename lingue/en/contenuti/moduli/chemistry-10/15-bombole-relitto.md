---
id: m15
titolo: The cylinders of the wreck
sottotitolo: The chronicle of three days in which the gas laboratory of {{colonia}} recovers four unlabelled cylinders from an old crashed cargo ship and recognises their contents with a balance, a pressure gauge and the equation of state
tipo: cronaca
livello: applica
minuti: 40
luogo: sito:relitto
concetti: ideal gas equation of state; density and molar mass of gases; real gases and compressibility factor; critical temperature and liquefaction
fonti: E. W. Lemmon, I. H. Bell, M. L. Huber, M. O. McLinden, Thermophysical Properties of Fluid Systems, NIST Chemistry WebBook, SRD 69, National Institute of Standards and Technology; J. H. Dymond, K. N. Marsh, R. C. Wilhoit, K. C. Wong, Virial Coefficients of Pure Gases, Landolt-Börnstein IV/21A, Springer, 2002; Book of the galaxy, chapter “Gases and the gaseous state”, sections “The equation of state of ideal gases” and “Real gases”
---
## First day, morning {#ritrovamento}

A team in rigid suits, out to inspect a pylon, reports a half-buried wreck south-east of {{colonia}}: an automatic cargo ship, crashed before the colony was founded, with its shell torn open and its hold partly intact. Among the crates are four steel cylinders of ten litres each, with their valves closed and their labels burnt. The airlock register notes the arrival of the cylinders in Darko Vuković’s laboratory at eleven o’clock, after a passage through the airlock and a check of the valves.

## First day, afternoon {#misure}

Darko and his two assistants leave the cylinders at room temperature, 19 degrees, for some hours, so that the gas inside reaches the same temperature as the laboratory. Then they connect a calibrated gauge to each. Three cylinders show 40 bars; the fourth, the heaviest, 56 bars. They weigh them full, on a balance sensitive to one gram, and record the gross masses.

## Second day {#svuotamento}

On the second day they empty the cylinders, one at a time, into a recovery tank, and weigh them again empty, after taking them down to a vacuum with a pump. The difference between the two weighings gives the mass of the gas contained. The results for the first three:

| Cylinder | Pressure (bar) | Mass of the gas (g) |
|---|---|---|
| A | 40 | 677 |
| B | 40 | 64.7 |
| C | 40 | 542 |

The equation of state gives the number of moles, the same for all three because pressure, volume and temperature are the same:

$$n = \frac{PV}{RT} = \frac{4.0\cdot10^6 \times 0.010}{8.314 \times 292} \approx 16.5\ \text{mol} .$$

Dividing the mass by the moles gives the molar masses: about 41.1 grams per mole for cylinder A, 3.93 for B, 32.9 for C. B almost certainly contains helium, A probably argon, C perhaps oxygen. But the values for A and C exceed by about three per cent the tabulated ones, 39.95 and 32.00, and that for B is two per cent too low. One of the assistants proposes repeating the weighings.

## Second day, evening {#correzione}

Darko explains that the weighings are good, and that the deviation has another cause: at 40 bars no gas is perfectly ideal. For argon and oxygen, at this temperature, the attractions between the molecules prevail, and the compressibility factor $Z = PV/nRT$ is about 0.972: in the cylinder there are more moles than the ideal equation predicts. For helium, whose atoms attract one another very little, the atoms’ own volume prevails, and $Z$ is about 1.019. Correcting with $n = PV/(ZRT)$, the molar masses become 39.9, 4.00 and 32.0: argon, helium and oxygen, with a deviation of about a thousandth at most.

For cylinder C one doubt remains. A molar mass of 32 grams per mole belongs to oxygen, but also to silane, $\mathrm{SiH_4}$, a gas used in the semiconductor industry, which catches fire spontaneously in air. Darko prefers a safe test. He takes a little of it into a test tube and puts in an oxygen sensor, which shows almost a hundred per cent; only then does he slip in a wooden splint that has just been put out, which relights with a lively flame. It is oxygen.

## Third day {#quarta}

The fourth cylinder is the most interesting. It shows 56 bars, and the gas weighs 6.50 kilograms. If it were an ideal gas, it would contain

$$n = \frac{5.6\cdot10^6 \times 0.010}{8.314 \times 292} \approx 23\ \text{mol} ,$$

and would have a molar mass of about 280 grams per mole: an impossible value for a common gas. Darko observes two clues. The first is the pressure: 56 bars at 19 degrees is precisely the vapour pressure of carbon dioxide at that temperature. The second comes from the cylinder itself, which, tilted slowly, lets a sloshing be heard: there is a liquid inside. The cylinder contains carbon dioxide, most of it liquid, beneath its vapour. As long as some liquid remains, the pressure depends only on the temperature, whatever the quantity contained; the gauge does not say how much gas is left, and the only way to know is to weigh the cylinder.

## What the laboratory has learnt {#lezione}

The laboratory register closes the chronicle with three notes. First: to recognise a compressed gas, pressure, volume, temperature and mass are enough, provided the compressibility factor is taken into account above a few tens of bars. Second: two gases with the same molar mass are told apart by a chemical test. Third: a gas below its critical temperature, such as carbon dioxide at 19 degrees, can be in a cylinder as a liquid, and then the gauge measures the vapour pressure. The four cylinders, cleaned and labelled, are now in the colony’s store.

## Third day, evening {#magazzino}

Before taking the cylinders to the store, Darko checks one last thing: what would happen if the niche of the store warmed up. For helium, argon and oxygen Gay-Lussac’s law holds: at constant volume the pressure grows with the absolute temperature, and from 19 to 40 degrees it would go from 40 to about 43 bars, far from the certified limit. For the carbon dioxide cylinder the sum is different. Above 31 degrees, the critical temperature, the liquid disappears, and with 6.5 kilograms in ten litres the pressure would rise above a hundred bars. This is why regulations on Earth limit the filling of carbon dioxide cylinders to about two thirds of a kilogram per litre, and Darko puts that cylinder in the coolest part of the store, far from the walls exposed to the sun.

## Questions {#esercizi}

::: esercizio The helium cylinder [medio]
Without the correction for the compressibility factor, by what percentage is the number of moles of helium in cylinder B wrong?
>>> soluzione
The true number is $n = PV/(ZRT)$ with $Z = 1.019$: the ideal one is larger by about 1.9 per cent.
:::

::: esercizio How much carbon dioxide is left [medio]
After a month’s use, cylinder D still shows 56 bars at 19 degrees, but the gas weighs 2.5 kilograms. How many moles does it contain, and why is the pressure the same?
>>> soluzione
It contains $2500/44.0 \approx 57$ moles. As long as liquid remains, the pressure is the vapour pressure, which depends only on the temperature.
:::
