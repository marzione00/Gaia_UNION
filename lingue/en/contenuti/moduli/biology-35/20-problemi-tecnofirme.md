---
id: m20
titolo: Problems on technosignatures
sottotitolo: Radiometer, reaches, Drake and paradox
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: radiometer equation; equivalent isotropic power; Drake equation; Fermi paradox; system temperature; signal-to-noise ratio; lifetime of a civilisation
fonti: register of the observatory of {{colonia}}, collection of problems; Book of the galaxy, chapter “Technosignatures, SETI and the Drake equation”, section Problems
c-gr: g/9.81
c-albp: 100*albedo
c-fluxp: 100*flux
c-dayh: dayH
---

The wreck of the first transport craft, placed beside the landing field as a monument, houses the last session of the volume.

## The data of {{pianeta}} {#dati}

| Quantity | Value |
|---|---|
| surface gravity | {{g|3}} metres per second squared |
| escape velocity | {{vesc|3}} kilometres per second |
| radius | {{R|1}} kilometres |
| surface temperature | {{T|1}} kelvin |
| distance from the star | {{a|4}} astronomical units |
| duration of the year | {{year|3}} days |
| duration of the day | {{dayh|2}} hours |
| flux received | {{fluxp|1}} per cent of the terrestrial one |

Every solution gives two or three significant figures, while the intermediate values are to be kept in full.

## The recurring constants {#costanti}

| Constant | Value |
|---|---|
| effective area of the dish | 483 square metres |
| temperature of system | 25 kelvin |
| constant of Boltzmann | 1.38 times ten to the minus twenty-third joules over kelvin |
| light year | 9.46 times ten to the fifteenth metres |
| threshold at five standard deviations, channel of 1 hertz, 300 seconds | 4.1 times ten to the minus twenty-fifth watts per square metre |

The last row descends from the first three and is to be recalculated in the first problem.

## How to use the collection {#uso}

The problems are divided into three families that follow the order of the cycle. The first concerns the instrument, that is, the radiometer equation and the quantities that appear in it, and requires only substitutions. The second concerns the reaches, that is, the passage from the threshold of detection to the distance, and requires the dependence on the square of the distance to be handled. The third concerns the estimates on the number of civilisations, and requires the measured factors to be kept separate from the conjectural ones.

| Family | Problems | What it exercises |
|---|---|---|
| instrument | from the first to the third, plus the fifth and the sixth | substitution in a relation and use of the decibels |
| reaches | from the fourth, seventh and eighth | dependence on the square of the distance |
| estimates | from the ninth to the eleventh | products of factors and their interpretation |
| planning | twelfth and thirteenth | practical consequences of the relations |

The third row comprises the problems on which the programme insists most, because the numerical result counts for less there than the reading that is given of it.

One warning holds for the whole collection. The problems on the estimates produce numbers that seem precise and that depend on unknown factors, so every solution has to indicate which factors are measured and which assumed: in the problem on the Drake equation the astronomical factors are measured and the three biological ones are set equal to one by hypothesis, a choice that has no observational justification and that serves only to isolate the effect of the duration.

| Factor of the problem on the equation | State |
|---|---|
| rate of stellar formation | measured, between one and three stars a year |
| fraction of stars with planets | measured, close to one |
| suitable planets per star | estimated, around 0.2 with a wide margin |
| fraction on which life arises | set equal to one by hypothesis |
| fraction with intelligence | set equal to one by hypothesis |
| fraction with detectable communications | set equal to one by hypothesis |
| mean duration | set at ten thousand years by hypothesis |

The last four rows are hypotheses, so the result of four thousand civilisations is to be read as the answer to the question of what would happen if those values were the right ones, instead of as an estimate.

The same warning holds for the problem on the typical distance between civilisations, whose result of one thousand two hundred and fifty light years inherits the arbitrariness of the preceding factors and adds the hypothesis of a uniform distribution in the disc. The real distribution of the stars is not uniform, because the density grows towards the centre and falls with the distance from the plane, so even for the same number the typical distance would vary with the position.

| Region of the disc | Relative stellar density | Effect on the typical distance |
|---|---|---|
| vicinity of the Sun | 1 | reference |
| halfway towards the centre | about 3 | distance smaller by 1.4 times |
| outer regions | about 0.3 | distance greater by 1.5 times |
| out of the plane, at a thousand light years | about 0.1 | distance greater by 2.2 times |

The four rows show that the hypothesis of uniformity introduces an uncertainty of about a factor of two on the typical distance, much smaller than the one due to the biological factors and to be declared all the same.

## Questions {#esercizi}

::: esercizio The sensitivity of the dish [base]
Calculate the minimum flux density detectable with a channel of 1 hertz and 300 seconds of integration.
>>> soluzione
The relation gives twice the product of the constant of Boltzmann and the temperature of system, divided by the product of the effective area and the root of the product of band and time: 2 times 1.38 times ten to the minus twenty-third times 25, divided by 483 times the root of 300, that is, 8.3 times ten to the minus twenty-sixth watts per square metre per hertz, equal to 8.3 jansky.
:::

::: esercizio From the sensitivity to the threshold [base]
Obtain the threshold of detection at five standard deviations.
>>> soluzione
Five times the minimum flux density, multiplied by the width of the channel: 5 times 8.3 times ten to the minus twenty-sixth times 1 hertz, that is, 4.1 times ten to the minus twenty-fifth watts per square metre.
:::

::: esercizio The effect of the time [base]
How much does the sensitivity improve by integrating for an hour instead of for 300 seconds?
>>> soluzione
The time passes from 300 to 3,600 seconds, that is, a factor of twelve, and the sensitivity improves with the root: the root of twelve is worth 3.46, so the minimum flux density falls from 8.3 to 2.4 jansky.
:::

::: esercizio The reach of a beacon [medio]
At what distance does a beacon with an equivalent isotropic power of 20 terawatts stay detectable?
>>> soluzione
The distance is worth the root of the ratio between the power and the product of four pi and the threshold: the root of 20 times ten to the twelfth divided by 4 pi times 4.1 times ten to the minus twenty-fifth gives 1.96 times ten to the eighteenth metres, that is, 208 light years.
:::

::: esercizio The gain of the dish [medio]
Calculate the gain of the dish at 2.38 gigahertz.
>>> soluzione
The gain is worth four pi times the effective area divided by the square of the wavelength. At 2.38 gigahertz the wavelength is worth 0.126 metres, so the gain is worth 4 pi times 483 divided by 0.0159, that is, 382,000, equal to 55.8 decibels.
:::

::: esercizio The equivalent isotropic power [medio]
Which equivalent isotropic power does a transmitter of 300 kilowatts connected to that dish produce?
>>> soluzione
The product of power and gain: 300,000 times 382,000 gives 1.15 times ten to the eleventh watts, that is, 0.115 terawatts.
:::

::: esercizio The visibility of the Earth [medio]
At what distance would an observer with our dish detect a terrestrial television transmitter of 5 megawatts?
>>> soluzione
The root of 5 times ten to the sixth divided by 4 pi times 4.1 times ten to the minus twenty-fifth gives 9.8 times ten to the fourteenth metres, that is, 0.10 light years: much less than the distance of the nearest star.
:::

::: esercizio The area necessary [avanzato]
Which effective area would be needed to detect that transmitter from ten light years?
>>> soluzione
The flux at ten light years is worth 5 times ten to the sixth divided by four pi times the square of 9.46 times ten to the sixteenth metres, that is, 4.4 times ten to the minus twenty-ninth watts per square metre. Setting that value equal to the threshold and solving for the area one obtains 4.5 times ten to the sixth square metres, that is, a dish of 2,400 metres of diameter.
:::

::: esercizio The Drake equation [avanzato]
With a rate of stellar formation of two stars a year, a fraction with planets equal to one and 0.2 suitable planets per star, how many detectable civilisations exist if the biological factors are all worth one and the mean duration is worth ten thousand years?
>>> soluzione
The product of the astronomical factors is worth 2 times 1 times 0.2, that is, 0.4 suitable planets a year. Multiplying by the three biological factors equal to one and by the duration of ten thousand years one obtains four thousand detectable civilisations.
:::

::: esercizio The distance between civilisations [avanzato]
With those four thousand civilisations distributed in a disc of a hundred thousand light years of diameter and a thousand of thickness, which typical distance separates them?
>>> soluzione
The volume of the disc is worth pi times the square of fifty thousand light years times a thousand, that is, 7.85 times ten to the twelfth cubic light years. Dividing by four thousand one obtains 1.96 times ten to the ninth cubic light years per civilisation, and the cube root of that value gives 1,250 light years: more than six times the reach of the dish for a beacon of twenty terawatts.
:::

::: esercizio The time of crossing [avanzato]
How much time is needed to cross the galactic disc at a hundredth of the velocity of light, and how does it compare with the age of the Galaxy?
>>> soluzione
A hundred thousand light years travelled at a hundredth of the velocity of light require ten million years. The age of the Galaxy exceeds ten billion years, so the ratio exceeds the factor of a thousand: even including pauses to settle, which bring the estimate to between five and fifty million years, the time available stays more than two hundred times the necessary one.
:::

::: esercizio The cost of the stars on the galactic plane [avanzato]
A star that projects onto the galactic plane brings the effective temperature of system from 25 to 38 kelvin. How much time is needed to reach the same sensitivity, and why?
>>> soluzione
The minimum flux density is proportional to the temperature of system and inversely proportional to the root of the time, so maintaining the same sensitivity with a greater temperature requires a time proportional to the square of the ratio between the temperatures. The ratio is worth 38 divided by 25, that is, 1.52, and its square is worth 2.31: three hundred seconds become six hundred and ninety. The programme takes account of it in the planning, assigning different times to the stars according to their position with respect to the galactic plane, and for the stars towards the galactic centre, where the effective temperature reaches fifty-five kelvin, the time necessary rises to one thousand four hundred and fifty seconds.
:::

::: esercizio The shielding in decibels [avanzato]
The rise that separates the observatory from the colony supplies a shielding of seventy decibels. By which factor does it attenuate a signal, and what does this involve for a plant of one kilowatt at four kilometres?
>>> soluzione
Seventy decibels correspond to ten raised to the seventh, that is, an attenuation of ten million times. A plant of one kilowatt that radiates isotropically produces at four kilometres a flux equal to 1,000 divided by four pi times the square of 4,000 metres, that is, 5 times ten to the minus sixth watts per square metre; attenuated by ten million times it falls to 5 times ten to the minus thirteenth watts per square metre, a value still enormously higher than the threshold of detection of 4.1 times ten to the minus twenty-fifth. The shielding therefore makes the interference treatable and does not eliminate it, and this explains why the catalogue of the local sources numbers more than four thousand entries.
:::

## Sources {#fonti}

Register of the observatory of {{colonia}}, collection of problems. Book of the galaxy, chapter “Technosignatures, SETI and the Drake equation”, section Problems.
