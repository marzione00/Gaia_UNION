---
id: m20
titolo: Problems on panspermia
sottotitolo: Escape, doses, loads and probabilities
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: escape velocity; specific escape energy; decimal reduction dose; annual dose; shielding; bioburden; forward contamination
fonti: register of the collection of {{colonia}}, collection of problems; Book of the galaxy, chapter “Panspermia and planetary protection”, section Problems
c-gr: g/9.81
c-albp: 100*albedo
c-co2p: 100*co2
c-dayh: dayH
---

The wreck of the survey craft, recovered from the floor of the crater and placed beside the station as a monument, houses the last session of the cycle.

## The data of {{pianeta}} {#dati}

| Quantity | Value |
|---|---|
| surface gravity | {{g|3}} metres per second squared |
| escape velocity | {{vesc|3}} kilometres per second |
| atmospheric pressure | {{pBar|4}} bar |
| mean temperature | {{T|1}} kelvin |
| radius | {{R|1}} kilometres |
| fraction of dioxide of carbon | {{co2p|1}} per cent |
| duration of the day | {{dayh|2}} hours |

The solutions adopt two or three significant figures, and the intermediate values are to be kept with no rounding.

## The recurring constants {#costanti}

| Constant | Value |
|---|---|
| annual dose at the surface behind light shielding | 0.17 grays a year |
| annual dose at twenty metres of depth | 0.001 grays a year |
| decimal dose of a resistant spore | 2 kilograys |
| local column of air | 129.3 kilograms per square metre |
| bioburden at the most severe level | 30 spores |

The first three rows suffice for all the problems on the survival, and the last two for those on planetary protection.

## Questions {#esercizi}

::: esercizio Specific energy of escape [base]
Calculate the energy per unit of mass necessary to eject material from {{pianeta}}.
>>> soluzione
The specific energy is worth half the square of the escape velocity. With {{vesc|3}} kilometres per second one obtains 49.7 megajoules per kilogram, against the 62.6 of the Earth and the 12.7 of Mars.
:::

::: esercizio Comparison with Mars [base]
How many times more does it cost to eject material from {{pianeta}} than from Mars?
>>> soluzione
The ratio between the specific energies is worth 49.7 divided by 12.7, that is, 3.9 times.
:::

::: esercizio Time of a reduction of ten times [base]
How much time is needed for the population of spores at the surface to fall to a tenth?
>>> soluzione
The time is worth the ratio between decimal dose and annual dose: 2,000 divided by 0.17 gives about 11,800 years, that is, a little less than twelve thousand.
:::

::: esercizio The same quantity in depth [base]
How much is the same time worth at twenty metres of depth?
>>> soluzione
2,000 divided by 0.001 gives 2 million years, one hundred and seventy times more than at the surface.
:::

::: esercizio Survival of a flight [medio]
A flight towards the basins lasts four weeks behind light shielding. Which fraction of the spores survives?
>>> soluzione
The dose accumulated is worth 0.17 multiplied by 4 divided by 52, that is, 0.0131 grays; the number of reductions is worth 0.0131 divided by 2,000, that is, 0.0000065; the survival is worth ten raised to minus that number, that is, 99.998 per cent.
:::

::: esercizio A million years at the surface [medio]
Which fraction of spores survives a million years behind light shielding?
>>> soluzione
The dose is worth 170,000 grays, that is, 85 reductions of ten times: the fraction is ten raised to minus 85, a number with no physical meaning. No spore survives.
:::

::: esercizio A million years in depth [medio]
And at twenty metres of depth?
>>> soluzione
The dose is worth 1,000 grays, that is, 0.5 reductions: the fraction is worth ten raised to minus 0.5, that is, 32 per cent. The difference with the preceding problem depends only on the shielding.
:::

::: esercizio The column of air [medio]
Verify the local column of air starting from the pressure and the gravity.
>>> soluzione
The column is worth the pressure divided by the gravity: 1,130 pascals divided by {{g|3}} metres per second squared gives 129 kilograms per square metre, against the 164 of Mars and the 10,329 of the Earth.
:::

::: esercizio The rack and the law [medio]
The rack exposed for three years accumulates which dose, and which loss does the law foresee?
>>> soluzione
The dose is worth 0.17 times 3, that is, 0.51 grays; the reductions are worth 0.51 divided by 2,000, that is, 0.00026; the survival foreseen is worth 99.9 per cent. The measurement gives twelve per cent, so other mechanisms dominate.
:::

::: esercizio Probability per flight [avanzato]
With the six factors of the estimate, calculate the expected number of events of colonisation per flight and the probability of at least one over a hundred flights.
>>> soluzione
The product is worth 30 times 1 times 0.01 times 0.3 times 0.001 times 0.01, that is, 9 times ten to the minus seventh. Over a hundred flights the expected number is worth 9 times ten to the minus fifth, and since it stays much smaller than one the probability of at least one event practically coincides with it, that is, about one chance in eleven thousand.
:::

::: esercizio The effect of the sterilisation [avanzato]
How does the preceding result change with no dry sterilisation, that is, with three hundred thousand spores?
>>> soluzione
The bioburden enters as a linear factor, so the expected number is multiplied by ten thousand: from 9 times ten to the minus seventh to 9 times ten to the minus third, that is, 0.009 per flight. Over a hundred flights the expected number becomes 0.9 and the probability of at least one event rises to 59 per cent. The international requirement, one part in ten thousand per mission, would be exceeded by ninety times at the first flight already.
:::

::: esercizio The number of swabs necessary [avanzato]
How many swabs of 25 square centimetres would be needed to sample one per cent of a surface of thirty-eight square metres, and what does this involve?
>>> soluzione
One per cent of 380,000 square centimetres is worth 3,800 square centimetres, that is, 152 swabs against the forty adopted. The sampling would in any case stay insufficient to verify a requirement of thirty spores, because even a nil count on that fraction would be compatible with some hundreds of spores on the overall surface. The verification stays entrusted to the process of sterilisation, and the sampling checks the conditions of validity of it.
:::

::: esercizio The fragment and its shielding [avanzato]
A block of three metres of diameter offers at its centre a shielding of one and a half metres of rock, corresponding to an annual dose of 0.004 grays. How long does a resistant spore survive at its centre, and what does the result imply for lithopanspermia?
>>> soluzione
The time for a reduction of ten times is worth 2,000 divided by 0.004, that is, 500,000 years. In five million years the population undergoes ten reductions, falling to one part in ten billion: for an initial population of ten to the twelfth spores about a hundred would remain. The result implies that the transfer on a scale of millions of years requires blocks of metric dimension with the organisms close to the centre, and this constraint adds to that of the ejection, which favours the small fragments: the window in which both constraints are satisfied stays narrow and not documented experimentally.
:::

## Sources {#fonti}

Register of the collection of {{colonia}}, collection of problems. Book of the galaxy, chapter “Panspermia and planetary protection”, section Problems.
