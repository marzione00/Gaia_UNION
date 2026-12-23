---
id: m07
titolo: Five errors about atmospheres
sottotitolo: Coverage, flat spectra, attributions, models and significance
tipo: errore
livello: base
minuti: 50
luogo: sito:avamposto
concetti: transmission spectrum; clouds and hazes; stellar contamination; Bayesian inversion; significance
fonti: register of the occultations of {{colonia}}, didactic notes; Book of the galaxy, chapter “Atmospheres of exoplanets and JWST”, section Common mistakes
c-albp: 100*albedo
c-co2p: 100*co2
---

The outpost halfway up the slope houses the didactic sessions of the programme, and on the wall the list of the errors gathered in the first seasons is posted.

## The five errors {#cinque}

| Mistake | Correction |
|---|---|
| the spectrum of transmission describes the whole planet | it describes the ring of the terminator, in the high layers |
| a flat spectrum demonstrates the absence of an atmosphere | it is compatible also with a heavy atmosphere or with high clouds |
| every band of the spectrum belongs to the planet | the stellar spots produce bands of their own |
| the result of an inversion is the composition | it is the most probable composition given a model |
| a band seen is a molecule found | a high significance and independent analyses are needed |

The order of the list follows the frequency with which each error appeared in the reports of the classes during the first three seasons.

## The error about the coverage {#copertura}

The stellar light crosses the atmosphere along chords tangent to the limb, so it meets only the gas of the ring around the terminator, the line that separates the day from the night. The altitudes probed lie between some millibars and some tens, because lower down the atmosphere becomes opaque along a path of hundreds of kilometres. There stay invisible therefore the surface, the low clouds, the deep layers and the distinction between the daytime hemisphere and the night-time one.

The practical consequence concerns the interpretation of the abundances. An abundance obtained from the transmission holds for the high layers of the terminator, which can differ from the rest of the atmosphere by virtue of the condensation, of the photochemistry and of the circulation. On a planet with synchronous rotation the terminator is precisely the region in which the differences between the two hemispheres make themselves felt most, so the measurement concerns a particular zone instead of a typical one.

## The error about the flat spectrum {#piatto}

| Situation | Why it produces a flat spectrum |
|---|---|
| planet devoid of an atmosphere | no ring of gas |
| heavy and compact atmosphere | small scale height, bands below the noise |
| high clouds | uniform opacity above a certain altitude |

The three are distinguished with the thermal emission, which measures the temperature of the daytime hemisphere, or with measurements at very different wavelengths, where the clouds have different opacities.

The case of {{pianeta}} illustrates the second row with local numbers. The atmosphere weighs {{pBar|3}} bars and contains {{co2p|1}} per cent of dioxide of carbon, so it has a mean molar mass of 40.2 grams per mole and a scale height of 5.11 kilometres: the signal of one scale height is worth 4.4 parts per million on a depth of transit of 3,449, that is, 0.13 per cent. A distant observer with current instruments would measure a flat spectrum, and would correctly conclude that the planet is devoid of an atmosphere of hydrogen, erring if they concluded from it the absence of an atmosphere.

## The last three errors {#ultimi}

The stellar contamination arises from the fact that the planet covers a strip of the stellar disc instead of the entire disc. If the rest of the disc contains spots that the planet does not cross, the light blocked turns out to be brighter than the mean and the transit appears deeper than it should; the effect depends on the wavelength and can imitate an atmospheric band. In the red dwarfs the spots are cold enough to contain water vapour, and produce bands of the water that do not belong to the planet.

The Bayesian inversion supplies the distribution of probability of the parameters of a model given the spectrum observed, so its result depends on the model chosen: on the molecules included, on the hypotheses about the clouds and on the reduction of the data. Analyses of the same spectrum with different choices can lead to different conclusions, as happened for the planet K2-18 b, and the module on the dialogue discusses the case of it.

The last error concerns the threshold of proof. Many authors require a significance of at least five standard deviations before speaking of a detection, and moreover ask for bands in several spectral intervals, preferably with different instruments, and independent analyses that arrive at the same result. A band seen once with a modest significance constitutes an indication instead of a discovery.

## How the programme corrects the errors {#correzione}

Every field report is read by a member of the programme other than the author, with the list of the errors beside it. In the first three seasons the crossed reading found forty-seven occurrences in thirty-eight reports, with a prevalence of the first and of the fourth error, and in the fourth season the occurrences fell to thirteen in thirty-two reports. The reduction follows a modification of the model of report, which now requires that it be indicated for every abundance reported to which altitude and to which region it refers.

| Error | Occurrences in the first three seasons | Occurrences in the fourth |
|---|---|---|
| the spectrum describes the whole planet | 16 | 3 |
| flat spectrum read as absence of an atmosphere | 9 | 2 |
| bands attributed to the planet with no verification | 7 | 2 |
| result of an inversion read as a measurement | 11 | 4 |
| band seen read as a detection | 4 | 2 |

The fourth error stays the most frequent after the correction, and the reason lies in the form in which the results are presented: an inversion supplies a central value with an interval of confidence, and that form resembles a direct measurement while depending on the model chosen.

The programme has for this reason adopted a convention of writing: every abundance obtained from an inversion is reported together with the list of the molecules included in the model and with the hypotheses about the clouds, in the same row of the table. The convention lengthens the tables and makes it impossible to read a value without seeing its conditions, and Ilario Bevilacqua considers it the most effective intervention among those attempted.

| Intervention | Effect measured |
|---|---|
| crossed reading with the list beside it | reduction of 40 per cent in the first two seasons |
| obligatory indication of altitude and region | first error almost reduced to zero |
| conditions of the model in the same row | reduction of the fourth error from 11 to 4 |
| threshold of five standard deviations declared | fifth error reduced to 2 |

The four rows show that the interventions on the format of the documents have produced more than the insistence on the contents, an observation that the register reports in the methodological notes of every season.

## Questions {#esercizi}

::: esercizio The region probed [base]
Which part of the atmosphere of a planet does a spectrum of transmission probe?
>>> soluzione
The ring around the terminator, in the high layers, at pressures of some millibars or a few tens: the surface, the low clouds and the two hemispheres stay invisible.
:::

::: esercizio The flat spectrum of {{pianeta}} [medio]
What would a distant observer correctly conclude, and what would they get wrong, faced with a flat spectrum of {{pianeta}}?
>>> soluzione
They would correctly conclude the absence of a light atmosphere rich in hydrogen, which would produce large bands. They would err by concluding the absence of an atmosphere, because the local one, heavy and compact, produces a signal of 4.4 parts per million per scale height.
:::

::: esercizio The false bands of the water [avanzato]
Why do the spots of a red dwarf produce bands of the water in the spectrum of a planet?
>>> soluzione
Because the transit measures the ratio between the light blocked by the planet and the mean light of the stellar disc, and that ratio depends on how much the strip covered differs from the rest of the disc. The spots of a red dwarf have temperatures some hundreds of kelvins lower than the photosphere, low enough for the water vapour to stay stable there and to produce bands of absorption there. If the planet crosses a region devoid of spots while the rest of the disc contains them, the light blocked lacks those bands with respect to the mean, and the ratio shows an excess of depth precisely at the wavelengths of the water. The signal has the form of an atmospheric band and belongs to the star, and in the smaller red dwarfs it can exceed several times the atmospheric signal of a rocky planet.
:::

## Sources {#fonti}

Register of the occultations of {{colonia}}, didactic notes. Book of the galaxy, chapter “Atmospheres of exoplanets and JWST”, section Common mistakes.
