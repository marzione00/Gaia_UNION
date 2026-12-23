---
id: m05
titolo: The Huygens data
sottotitolo: Two hours and twenty-seven minutes of descent, and what remains of it
tipo: dati
livello: applica
minuti: 55
luogo: sito:stazione
concetti: scale height; density of the atmosphere; mass spectrometry
fonti: register of the pools of {{colonia}}, tables of comparison; Book of the galaxy, chapter “Titan, chemistry without water”, sections Before you start and An atmosphere denser than ours
c-gr: g/9.81
c-albp: 100*albedo
---

The meteorological station of the port keeps the tables of comparison between the measurements of Huygens and the local ones, posted beside the registers of the pools.

## The descent {#discesa}

| Element | Value |
|---|---|
| date | 14 January 2005 |
| release from Cassini | three weeks earlier |
| duration of the descent | two hours and twenty-seven minutes |
| velocity at the ground | about 4.5 metres per second |
| transmission after the landing | seventy-two minutes |
| reason for the end | Cassini went below the horizon |

The last row indicates that the probe stopped transmitting because the repeater was missing, instead of because of a failure.

The profile of the descent supplies a measurement of the atmosphere that no observation from afar would have given. The deceleration of the parachute, recorded by the accelerometers, depends on the density of the air crossed, and therefore on the integral of the density along the trajectory: from the data of deceleration the profile of density is obtained, and from this, with the law of the gases, the profile of temperature. The two hours and twenty-seven minutes of descent thus supplied the vertical structure of the atmosphere from the one hundred and sixty kilometres of altitude down to the ground.

## The measurements at the ground {#suolo}

| Quantity | Measured value |
|---|---|
| temperature | 93.65 kelvins |
| pressure | 1,467 hectopascals |
| relative humidity of the methane | about 50 per cent |
| appearance of the ground | plain with rounded pebbles of water ice |
| colour of the sky | orange |

The third row indicates a damp ground, confirmed by the methane that was being liberated from the ground warmed by the probe itself.

| Quantity | Titan | {{pianeta}} |
|---|---|---|
| temperature at the ground | 93.65 kelvins | {{T|1}} |
| pressure at the ground | 1.467 bars | {{pBar|3}} |
| density of the air | 5.2 kilograms per cubic metre | 0.73 |
| scale height | 20.6 kilometres | 4.56 |
| gravity | 1.352 metres per second squared | {{g|2}} |

The last row separates the two cases by a factor of nine, and it is the first cause of the differences in the preceding rows.

## The composition {#composizione}

| Component | Fraction by volume |
|---|---|
| molecular nitrogen | about 95 per cent |
| methane at the ground | about 5.7 |
| methane in the stratosphere | about 1.5 |
| molecular hydrogen | some parts per thousand |
| argon-40 | traces |
| primordial argon-36 | almost absent |

The last two rows decided the question of the origin of the atmosphere, because the primordial argon would have been captured together with the nitrogen if the atmosphere had come from the nebula.

| Isotopic ratio | Titan | Earth |
|---|---|---|
| nitrogen fourteen over nitrogen fifteen | about 168 | about 272 |

The lower value indicates that the light nitrogen has in part escaped over time, or that the source had a composition different from the terrestrial one: in both cases the atmosphere has a long history.

## The images {#immagini}

The photographs taken during the descent show hills furrowed by branched channels, which descend towards a darker plain. The morphology is read as a system of drainage, with tributaries that flow together into larger courses, and indicates a liquid that has flowed on the surface. The plain of landing appears strewn with rounded pebbles, of sizes between a few centimetres and some decimetres, composed of water ice: the rounding indicates transport in a liquid, as for the pebbles of the terrestrial rivers.

| Visible element | Interpretation |
|---|---|
| branched channels | drainage of precipitation |
| contrast between light hills and dark plain | different materials, perhaps organic in the plain |
| rounded pebbles | transport and smoothing in a liquid |
| absence of evident craters in the images | surface reworked recently |

The last row is to be taken with caution, because the images cover a limited area and the resolution varies with the altitude.

## What the tables leave out {#fuori}

The measurements of Huygens concern one point and one moment. The point falls at about ten degrees of southern latitude, in a dry equatorial region, and the moment corresponds to the boreal winter of Titan: the quantities measured hold for that position and for that season, and their use as global values requires a model. The teams of {{colonia}} face the same problem on a smaller scale, because the twenty-three pools of the field differ among themselves in temperature, viscosity and composition, and a measurement on a single pool would describe the whole set poorly.

| Quantity | Larger pool | Mean of the twenty-three | Spread among the pools |
|---|---|---|---|
| temperature of the liquid | 14.2 degrees | 13.1 | 1.8 |
| viscosity relative to the water | 420 | 260 | 190 |
| fraction of aromatics | 0.24 | 0.21 | 0.06 |

The second row shows the greater spread, and the register of the pools notes that the viscosity depends strongly on the temperature, and therefore on the hour of the sampling.

## How a profile of temperature is obtained from a deceleration {#profilo}

The probe measured its own deceleration with three accelerometers, and from that series the structure of the atmosphere crossed is obtained. The procedure starts from the equation of the motion: the force of drag is worth the product of the density of the air, of the square of the velocity, of the frontal area and of a coefficient of drag, divided by two. The area, the coefficient and the mass of the probe being known, the deceleration measured supplies the product of the density by the square of the velocity, and by integrating the deceleration in time the velocity is obtained: the density follows by division.

From the density one goes back to the pressure with the hydrostatic equilibrium, integrating the weight of the column above from the top downwards, and from the pair of density and pressure the temperature is obtained with the law of the gases, the molar mass being known. The chain therefore comprises three integrations and two instrumental constants, and each passage introduces an uncertainty that propagates: the profile published reports error bars that grow towards the top, where the density is small and the deceleration barely measurable.

Huygens had moreover direct sensors of pressure and temperature, active in the lower part of the descent, and the comparison between the profile reconstructed and the one measured directly constitutes the verification of the method. The agreement in the lower thirty kilometres turned out to be good, and the concordance supports the use of the method in the upper part, where direct measurements were lacking. The register of the pools reports the case as an example of a deduced quantity that is validated in one interval and then extended beyond it, a legitimate practice when the extension is declared.

## Questions {#esercizi}

::: esercizio The end of the transmission [base]
Why did Huygens stop transmitting after seventy-two minutes?
>>> soluzione
Because Cassini, which acted as a repeater towards the Earth, went below the horizon of the probe: the link was interrupted with no failure of the probe.
:::

::: esercizio The missing argon [medio]
What does the almost complete absence of argon-36 in the atmosphere of Titan indicate?
>>> soluzione
That the atmosphere was not captured as a gas from the solar nebula, because in that case the primordial argon would be present together with the nitrogen. The nitrogen therefore probably derives from ammonia contained in the original ices, transformed into molecular nitrogen.
:::

::: esercizio One point and one moment [avanzato]
Why do the measurements of Huygens require caution when they are used as global values?
>>> soluzione
Because they come from a single point of landing, at about ten degrees of southern latitude in a dry equatorial region, and from a single moment of the year of Saturn, which lasts twenty-nine and a half years. The temperature at the ground, the humidity of the methane and the appearance of the ground depend on the latitude and on the season: at the poles lakes are found, at the equator dunes, and the balance between rain and evaporation changes with the inclination of the light. The extension of the values to the whole satellite therefore passes through a climatic model, which is to be declared together with the datum. The twenty-three local pools show the same difficulty on a small scale, with a viscosity that varies by a factor of two from one pool to the other.
:::

## Sources {#fonti}

Register of the pools of {{colonia}}, tables of comparison, first season. Book of the galaxy, chapter “Titan, chemistry without water”, sections Before you start and An atmosphere denser than ours.
