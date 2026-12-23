---
id: m02
titolo: Synchronous rotation and tides
sottotitolo: Why a close planet always shows the same face
tipo: capitolo
livello: applica
minuti: 60
luogo: base
concetti: synchronous rotation; tidal forces; synchronisation time; orbital period; Kepler's third law; habitable zone
fonti: B. Gladman et al., Synchronous locking of tidally evolving satellites, Icarus, 1996; I. Ribas et al., The habitability of Proxima Centauri b, Astronomy and Astrophysics, 2016; Book of the galaxy, chapter “Habitability around red dwarfs”, section “One face always towards the star”
c-gr: g/9.81
c-dayh: dayH
---

The base of calculation beside the observatory houses the bench where the programme estimates the times of synchronisation of the planets counted, and this module describes its method.

## The mechanism of the tides {#meccanismo}

| Step | Content |
|---|---|
| 1 | the gravity of the star deforms the planet, stretching it in its direction |
| 2 | if the planet rotates faster than the orbit, the bulge is dragged forward |
| 3 | the star pulls it back, and the internal friction dissipates energy of rotation |
| 4 | the process continues until the bulge stays still with respect to the star |
| 5 | the rotation is then synchronous with the orbit |

The third step is the one that dissipates energy, and the register of the dwarfs records that the process requires internal friction, because a perfectly rigid planet would stay with its own original rotation.

| Known example | Content |
|---|---|
| the Moon with respect to the Earth | synchronous rotation reached |
| Mercury with respect to the Sun | resonance 3 to 2 instead of synchrony |
| the Earth with respect to the Sun | not synchronised after 4.5 billion years |

The second row shows that the outcome is not always synchrony, and the module on the limits takes up the case of the resonances again.

## The time of synchronisation {#tempo}

| Element | Content |
|---|---|
| dependence on the distance | as the sixth power |
| dependence on the stellar mass | as the inverse of the square |
| overall form | proportional to $a^6/M^2$ |
| other factors | rigidity of the interior, initial rotation, dissipation |

The third row is the proportionality that the programme uses for the comparisons, and the fourth recalls that the absolute value depends on quantities of the planet that the observation does not supply.

| Planet | $a^6/M^2$ relative to the Earth | Interpretation |
|---|---|---|
| Earth around the Sun | 1 | reference |
| Proxima b | 8.7×10⁻⁷ | a million times more rapid |
| TRAPPIST-1e | 7.7×10⁻⁸ | ten million times more rapid |
| {{pianeta}} around {{stella}} | 80.6 | eighty times slower |

The last row shows that {{pianeta}} is not synchronised, and indeed its day lasts {{dayh|2}} hours against the {{year|1}} terrestrial days of the year.

::: figura libro-marea
{"w":860,"h":300,"items":[{"t":"line","p":[250,40,250,250],"c":"ax","w":1.4},{"t":"text","p":[238,60],"s":"Earth, 1 AU from the Sun","c":"ax","size":11,"a":"end"},{"t":"text","p":[258,60],"s":"1","c":"force2","size":11,"a":"start"},{"t":"text","p":[238,100],"s":"Mercury, 0.387 AU","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,87,123.7,16],"c":"force2","r":2},{"t":"text","p":[381.7,100],"s":"3·10⁻³","c":"force2","size":11,"a":"start"},{"t":"text","p":[238,140],"s":"Proxima b","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,127,302.9,16],"c":"force2","r":2},{"t":"text","p":[560.9,140],"s":"9·10⁻⁷","c":"force2","size":11,"a":"start"},{"t":"text","p":[238,180],"s":"TRAPPIST-1e","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,167,355.5,16],"c":"force2","r":2},{"t":"text","p":[613.5,180],"s":"8·10⁻⁸","c":"force2","size":11,"a":"start"},{"t":"text","p":[238,220],"s":"TRAPPIST-1b","c":"ax","size":11,"a":"end"},{"t":"rect","p":[250,207,476.7,16],"c":"force2","r":2},{"t":"text","p":[734.7,220],"s":"3·10⁻¹⁰","c":"force2","size":11,"a":"start"},{"t":"line","p":[250,250,250,255],"c":"muted","w":1},{"t":"text","p":[250,270],"s":"1","c":"muted","size":10},{"t":"line","p":[350,250,350,255],"c":"muted","w":1},{"t":"text","p":[350,270],"s":"10⁻²","c":"muted","size":10},{"t":"line","p":[450,250,450,255],"c":"muted","w":1},{"t":"text","p":[450,270],"s":"10⁻⁴","c":"muted","size":10},{"t":"line","p":[550,250,550,255],"c":"muted","w":1},{"t":"text","p":[550,270],"s":"10⁻⁶","c":"muted","size":10},{"t":"line","p":[650,250,650,255],"c":"muted","w":1},{"t":"text","p":[650,270],"s":"10⁻⁸","c":"muted","size":10},{"t":"line","p":[750,250,750,255],"c":"muted","w":1},{"t":"text","p":[750,270],"s":"10⁻¹⁰","c":"muted","size":10},{"t":"text","p":[500,290],"s":"synchronisation time relative to the Earth","c":"muted","size":10}]}
---
Time necessary to reach synchronous rotation, relative to that of a planet identical to the Earth at $1$ AU from the Sun, calculated with the proportionality to $a^6/M^2$ for the same properties of the planet. For Proxima b and TRAPPIST-1e the time is from a million to ten million times shorter.
:::

## What the synchrony entails {#comporta}

| Consequence | Content |
|---|---|
| one face always illuminated | perpetual day |
| one face always in the dark | perpetual night |
| a band of boundary | the terminator, with the star on the horizon |
| difference of temperature | up to hundreds of degrees with no atmosphere |

The fourth row is the central problem, and its extent depends on the presence of an atmosphere or of an ocean that redistributes the heat.

| Condition | Difference between illuminated face and dark face |
|---|---|
| no atmosphere | over 200 kelvins |
| atmosphere of 0.1 bar | about 100 kelvins |
| atmosphere of 1 bar | from 30 to 60 kelvins |
| dense atmosphere with an ocean | below 20 kelvins |

The last row describes the condition in which a synchronous planet would stay habitable on a large part of the surface, and the register of the dwarfs records that it requires precisely the atmosphere that the stellar activity tends to remove.

## The collapse of the atmosphere {#collasso}

| Risk | Content |
|---|---|
| the dark face is very cold | below the point of condensation of the gases |
| the atmosphere condenses there | as dry ice or water ice |
| the pressure falls | the transport towards the dark side continues |
| outcome | complete collapse of the atmosphere |

The fourth row describes an irreversible process, and the register of the dwarfs records that the threshold depends on the initial pressure.

| Initial pressure | Outcome for a synchronous planet |
|---|---|
| below 0.01 bar | rapid collapse |
| from 0.01 to 0.1 | collapse probable |
| from 0.1 to 1 | transport sufficient to avoid it, according to the models |
| above 1 | no collapse |

The third row is the threshold that the models place around a tenth of a bar, and the programme uses it as a criterion in assessing the planets counted.

## The case of {{pianeta}} {#caso}

| Quantity | Value |
|---|---|
| duration of the day | {{dayh|2}} hours |
| length of the year | {{year|1}} terrestrial days |
| ratio | 1,692 |
| time of synchronisation relative to the Earth | 80.6 |

The last row explains the third: at {{a|3}} astronomical units from a star of 1.88 solar masses the planet would take far more than the age of the system to synchronise itself, so it preserves the original rotation.

| Comparison | {{pianeta}} | A planet in the habitable zone of TRAPPIST-1 |
|---|---|---|
| distance from the star | {{a|3}} astronomical units | 0.029 |
| ratio between day and year | 1,692 | 1 |
| difference between the two faces | none, the planet rotates | up to 200 kelvins with no atmosphere |

The last row describes the most evident practical difference between the two cases, and Hirschfeld records in the register of the dwarfs that {{pianeta}}, uninhabitable as it is, preserves the cycle of day and night that a habitable planet of a red dwarf would lack.

## The planets counted and the synchrony {#censiti}

| Class of the star | Planets in the habitable zone | Time of synchronisation relative to the Earth |
|---|---|---|
| from M5 to M8 | 4 | 10⁻⁸ to 10⁻⁷ |
| from M2 to M4 | 2 | 10⁻⁷ to 10⁻⁶ |
| M0 and M1 | 1 | about 10⁻⁵ |

The three rows show that all seven of the planets in the habitable zone have times of synchronisation at least a hundred thousand times lower than the terrestrial one, and the register of the dwarfs considers them all synchronous.

| Possible exception | Content |
|---|---|
| resonance instead of synchrony | as with Mercury, with a ratio of 3 to 2 |
| condition that favours it | eccentric orbit |
| eccentricity of the planets counted | below 0.01 for six out of seven |
| consequence | the resonance is improbable |

The third row is the measurement that excludes the alternative almost everywhere, and the programme obtains it from the variation of the times of transit.

## The terminator {#terminatore}

| Element | Content |
|---|---|
| definition | band in which the star lies on the horizon |
| width with no atmosphere | none, a sharp line |
| width with an atmosphere | up to a few hundred kilometres |
| conditions of temperature | intermediate between the two faces |

The fourth row is the reason why the terminator is of interest to astrobiology, and the climatic models place the most favourable conditions there on a synchronous planet.

| Quantity on a synchronous planet with an atmosphere of one bar | Value |
|---|---|
| temperature at the subsolar point | about 320 kelvins |
| temperature at the terminator | about 270 |
| temperature at the antisolar point | about 250 |
| width of the habitable band | about a quarter of the surface |

The last row is the result that the models give for a planet with a dense atmosphere, and the register of the dwarfs records that with no atmosphere the same band is reduced to a line.

## The measurement of the synchrony {#misura}

| Method | Observable quantity | Applicable to the planets counted |
|---|---|---|
| curve of phase in the infrared | difference of temperature between the two faces | yes, for the closest |
| shift of the maximum of the curve | atmospheric transport | yes, indirectly |
| variation of the depth of the transit | no information on the rotation | not applicable |
| modelling of the time of synchronisation | a prediction instead of a measurement | yes |

The first row is the only direct measurement available, and the programme has attempted it on three planets obtaining a result only for the innermost one of TRAPPIST-1.

| Quantity measured on the planet b of TRAPPIST-1 | Value |
|---|---|
| difference between illuminated face and dark face | over 200 kelvins |
| shift of the maximum of the curve of phase | none measurable |
| interpretation | no transport, therefore no atmosphere |

The last row agrees with the exclusion of the atmosphere obtained by the spectroscopic route, and the register of the dwarfs cites it as an example of two independent methods that converge.

## Why the synchrony is not certain {#incerta}

| Factor that hinders it | Content |
|---|---|
| eccentricity of the orbit | it favours the resonances instead of the synchrony |
| dense atmosphere | the thermal tides can maintain a rotation |
| very rapid initial rotation | it lengthens the time |
| rigid interior | it reduces the dissipation |

The second row is the mechanism that keeps Venus in a very slow and retrograde rotation instead of synchronous with the Sun, and the register of the dwarfs records that it requires a very dense atmosphere.

| Planet | Rotation | Cause |
|---|---|---|
| the Moon | synchronous with the Earth | tides, short time |
| Mercury | resonance 3 to 2 | eccentricity |
| Venus | retrograde in 243 days | atmospheric thermal tides |
| {{pianeta}} | {{dayH|2}} hours | long time of synchronisation |

The four rows show four different outcomes of the same process, and the register records that the synchrony is the most frequent case instead of the only possible one.

## The time of synchronisation of the planets counted {#tempi}

| Planet | Semi-axis | Stellar mass | Ratio $a^6/M^2$ relative to the Earth |
|---|---|---|---|
| Proxima b | 0.0485 astronomical units | 0.122 solar masses | 8.7×10⁻⁷ |
| planet e of TRAPPIST-1 | 0.02925 | 0.090 | 7.7×10⁻⁸ |
| Earth | 1 | 1 | 1 |
| {{pianeta}} | {{a|4}} | 1.88 | 80.6 |

The last row is eighty times the terrestrial value, and since the Earth is not synchronised in four and a half billion years, {{pianeta}} never will be.

| Quantity | Proxima b | {{pianeta}} | Ratio |
|---|---|---|---|
| ratio relative to the Earth | 8.7×10⁻⁷ | 80.6 | 9.3×10⁷ |
| outcome expected | synchrony reached | primordial rotation preserved | not applicable |
| rotation observed or foreseen | synchronous | {{dayH|2}} hours | not applicable |

The first row covers eight orders of magnitude, and the register of the dwarfs records that the sixth power of the semi-axis suffices on its own to explain them.

## Questions {#esercizi}

::: esercizio The role of the friction [base]
Why would a perfectly rigid planet not synchronise itself?
>>> soluzione
Because the synchronisation happens by dissipating energy of rotation through the internal friction of the tidal bulge: with no dissipation the rotation would stay unchanged.
:::

::: esercizio The sixth power [medio]
Why does the distance weigh so much on the time of synchronisation?
>>> soluzione
Because the time is proportional to $a^6$: on halving the distance the time is reduced by a factor of sixty-four. Between the Earth at one astronomical unit and Proxima b at 0.0485 the ratio of the distances alone is worth twenty, and the sixth power takes it to seventy-seven million.
:::

::: esercizio The collapse of the atmosphere [avanzato]
Why does a synchronous planet with a thin atmosphere lose it?
>>> soluzione
Because the face always in the dark reaches temperatures lower than the point of condensation of the atmospheric gases. The gas that arrives there condenses on the ground, the overall pressure falls, and the gradient of pressure goes on pushing more gas from the illuminated face towards the dark one. The process feeds itself until the atmosphere is entirely deposited on the cold side. An atmosphere that is dense enough avoids it, because the transport of heat towards the dark face raises its temperature above the point of condensation: the models place the threshold around a tenth of a bar.
:::
