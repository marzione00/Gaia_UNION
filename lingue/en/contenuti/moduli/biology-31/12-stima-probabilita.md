---
id: m12
titolo: The probability of transit
sottotitolo: How many stars to observe to find a planet
tipo: stima
livello: applica
minuti: 55
luogo: minore:grotta
concetti: transit probability; biases of a method
fonti: notebook of the observatory of {{colonia}}, notebook of calculation; Book of the galaxy, chapter “Discovering exoplanets”, section Transits
c-albp: 100*albedo
c-dayh: dayH
---

The cave of lava under the observatory houses the sessions of calculation of the programme, where the temperature stays constant and the portable instruments work with no drifts.

## The scheme {#schema}

| Step | Operation |
|---|---|
| 1 | calculate the geometrical probability of alignment |
| 2 | multiply by the fraction of stars that possesses the type of planet sought |
| 3 | multiply by the efficiency of detection of the instrument |
| 4 | invert to obtain the number of stars to observe |

The third step depends on the duration of the survey and on the photometric precision, and the module on the dialogue describes how it is estimated by injecting artificial transits into the data.

The geometrical probability is worth about the ratio between the radius of the star and the radius of the orbit, because the transit happens when the observer is found within a band of that angular width around the orbital plane. The relation holds for circular orbits and for planets that are small with respect to the star; for a planet of appreciable radius the numerator becomes the sum of the two radii, a correction that for a giant in front of a red dwarf exceeds ten per cent.

::: figura libro-geometria
{"w":760,"h":300,"items":[{"t":"circle","p":[250,150,30],"c":"force"},{"t":"poly","pts":[[450,150],[449.5,152.8],[448.1,155.6],[445.6,158.3],[442.3,161],[437.9,163.7],[432.7,166.3],[426.6,168.8],[419.6,171.2],[411.8,173.5],[403.2,175.7],[393.9,177.8],[383.8,179.7],[373.1,181.5],[361.8,183.2],[350,184.6],[337.7,186],[324.9,187.1],[311.8,188],[298.4,188.8],[284.7,189.4],[270.9,189.8],[257,190],[243,190],[229.1,189.8],[215.3,189.4],[201.6,188.8],[188.2,188],[175.1,187.1],[162.3,186],[150,184.6],[138.2,183.2],[126.9,181.5],[116.2,179.7],[106.1,177.8],[96.8,175.7],[88.2,173.5],[80.4,171.2],[73.4,168.8],[67.3,166.3],[62.1,163.7],[57.7,161],[54.4,158.3],[51.9,155.6],[50.5,152.8],[50,150],[50.5,147.2],[51.9,144.4],[54.4,141.7],[57.7,139],[62.1,136.3],[67.3,133.7],[73.4,131.2],[80.4,128.8],[88.2,126.5],[96.8,124.3],[106.1,122.2],[116.2,120.3],[126.9,118.5],[138.2,116.8],[150,115.4],[162.3,114],[175.1,112.9],[188.2,112],[201.6,111.2],[215.3,110.6],[229.1,110.2],[243,110],[257,110],[270.9,110.2],[284.7,110.6],[298.4,111.2],[311.8,112],[324.9,112.9],[337.7,114],[350,115.4],[361.8,116.8],[373.1,118.5],[383.8,120.3],[393.9,122.2],[403.2,124.3],[411.8,126.5],[419.6,128.8],[426.6,131.2],[432.7,133.7],[437.9,136.3],[442.3,139],[445.6,141.7],[448.1,144.4],[449.5,147.2]],"c":"muted","w":1.3,"close":true},{"t":"circle","p":[450,150,8],"c":"force2"},{"t":"text","p":[450,134],"s":"planet","c":"force2","size":10},{"t":"line","p":[250,150,450,150],"c":"ax","w":1,"dash":true},{"t":"text","p":[350,164],"s":"a","c":"ax","size":12},{"t":"poly","pts":[[250,120],[740,46.5]],"c":"force4","w":1.3,"dash":true},{"t":"poly","pts":[[250,180],[740,253.5]],"c":"force4","w":1.3,"dash":true},{"t":"text","p":[600,154],"s":"observers who see the transit","c":"force4","size":10},{"t":"text","p":[600,170],"s":"angle about Rₛ/a","c":"force4","size":10},{"t":"text","p":[250,202],"s":"star, radius Rₛ","c":"force","size":10},{"t":"text","p":[380,282],"s":"transit probability about Rₛ/a: 0.47% for the Earth, about 10% at 0.05 AU","c":"muted","size":10}]}
---
The geometry of a transit. An observer sees the transit only if within an angle of about $R_s/a$ radians of the plane of the orbit; for narrow orbits the band is wider and the probability greater. The diagram is not to scale.
:::

## The numbers {#numeri}

| System | Stellar radius | Radius of the orbit | Probability |
|---|---|---|---|
| Earth and Sun | 695,700 kilometres | 1 astronomical unit | 0.47 per cent |
| Jupiter and Sun | 695,700 | 5.2 astronomical units | 0.089 |
| hot Jupiter at 0.05 astronomical units | 695,700 | 0.05 | about 9.3 |
| {{pianeta}} and {{stella}} | 136,357 | {{a|4}} | 4.47 |

The third row explains why the hot Jupiters were abundant in the first catalogues of the transits: almost one system in ten shows the transit.

| Objective | Probability | Fraction of stars with that planet | Stars to observe for one detection |
|---|---|---|---|
| hot Jupiter | 9.3 per cent | one per cent | about 1,100 |
| annual terrestrial planet | 0.47 | uncertain estimate, assumed at twenty per cent | about 1,100 |
| {{pianeta}} around a red dwarf | 4.47 | assumed at fifty per cent | about 45 |

The last row clarifies the strategy of the searches dedicated to the red dwarfs: a few tens of stars surveyed with continuity suffice in principle for one detection.

The calculation stays optimistic, because it neglects the efficiency of detection. A transit of fifty-four minutes repeated every two and a half days requires a high temporal coverage, and a survey that observes only one night in three loses a corresponding fraction of the transits. Including the efficiency, the number of stars to observe grows by a factor between two and ten according to the strategy.

## The correction for the radius of the planet {#correzione}

| Case | Corrected numerator | Variation of the probability |
|---|---|---|
| terrestrial planet in front of the Sun | 695,700 plus 6,371 | plus 0.9 per cent |
| giant in front of a red dwarf | 136,357 plus 71,492 | plus 52 |
| {{pianeta}} in front of {{stella}} | 136,357 plus 7,008 | plus 5.1 |

The second row shows a case in which the correction changes the result substantially, and concerns the grazing transits, in which the planet covers only a part of the stellar edge.

The grazing transits deserve attention because they produce light curves of a different form, with a V profile instead of with a flat bottom, and with a depth lower than the one foreseen by the ratio between the areas. Their inclusion in the count therefore depends on the definition adopted, and the programme records them in a separate column.

## The verification on the local sample {#verifica}

| Quantity | Value in the four seasons |
|---|---|
| stars surveyed | 62 |
| overall hours of survey | 2,840 |
| candidates identified | 9 |
| candidates validated | 3 |
| candidates discarded as binaries | 5 |
| candidates still under verification | 1 |

The fifth row corresponds to a fraction of false positives of fifty-six per cent, a value in line with that of the first searches from the ground and much higher than that of the space missions.

Awa Diagne attributes the high fraction to the limited angular resolution of the observatory, which sums the light within an aperture of four seconds of arc: in a field rich in stars the probability of including a diluted eclipsing binary stays high. The remedy consists in photographing each candidate with the smallest aperture available on the nights of good transparency, an operation that has discarded three of the five false positives.

## What is gained by observing for longer {#durata}

The geometrical probability fixes a limit that no strategy gets around, and the efficiency of detection depends instead on the time of survey and on its distribution. To establish a period at least three transits observed are necessary, so the survey has to cover at least two periods with a temporal coverage sufficient to catch the transits. For a period of two and a half days ten or so days of almost continuous observation suffice; for a period of eighty days more than two hundred are needed.

| Period of the planet | Minimum duration of the survey | Coverage required |
|---|---|---|
| 2.5 days | about 10 days | moderate, the transits repeat often |
| 20 days | about 60 | high, few transits available |
| 80 days | more than 200 | high and continuous |

The third row explains why the searches from the ground find almost only planets with short periods, and why the space missions with fixed fields, like Kepler, have been necessary for the long periods.

The temporal distribution counts as much as the duration. A survey that observes twelve hours out of twenty-four systematically loses the transits that fall in the half not covered, and for periods close to whole numbers of days the loss becomes total instead of partial: a planet with a period of exactly two days would always transit at the same local hour, and therefore always by day or always by night. The networks of telescopes distributed in longitude arise precisely to eliminate this blindness.

| Period in local days | Risk of blindness |
|---|---|
| close to a whole number | high, the transits fall always at the same hour |
| close to a half-integer | moderate, half of the transits falls at night |
| incommensurable with the day | nil, the transits drift in the local phase |

The first row imposes on the programme of {{colonia}} a particular caution, because the local day lasts {{dayh|2}} hours and the periods that are multiples of that value turn out to be poorly sampled.

## Questions {#esercizi}

::: esercizio The geometrical probability [base]
On what does the probability that a planet transits depend?
>>> soluzione
On the ratio between the radius of the star and the radius of the orbit: the large stars and the tight orbits make it greater.
:::

::: esercizio The forty-five stars [medio]
Why do a few tens of red dwarfs surveyed suffice for one detection?
>>> soluzione
Because the probability of alignment is worth 4.47 per cent and the fraction of red dwarfs with a planet of that type is assumed at around fifty per cent: the product gives about one detection every forty-five stars, before taking account of the efficiency.
:::

::: esercizio The correction of the radius [avanzato]
When does the size of the planet modify the probability substantially?
>>> soluzione
When the radius of the planet is an appreciable fraction of that of the star. The condition for a transit, even a merely grazing one, is that the distance between the centres of the projected discs stay lower than the sum of the radii, so the numerator of the probability becomes that sum instead of the stellar radius alone. For a terrestrial planet in front of the Sun the correction is worth less than one per cent; for a giant in front of a red dwarf, with 71,492 kilometres of radius against 136,357, it is worth fifty-two per cent. The transits thus included are grazing, however, with V profiles and reduced depths, so their detection requires better photometry and the count depends on the definition adopted.
:::

## Sources {#fonti}

Notebook of the observatory of {{colonia}}, notebook of calculation. Book of the galaxy, chapter “Discovering exoplanets”, section Transits.
