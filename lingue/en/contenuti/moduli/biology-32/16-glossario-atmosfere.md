---
id: m16
titolo: Glossary of atmospheric spectra
sottotitolo: Terms, relations and confusions to avoid
tipo: glossario
livello: base
minuti: 45
luogo: minore:attrezzatura
concetti: transmission spectrum; scale height; secondary eclipse; brightness temperature; thermal inversion; stellar contamination; Bayesian inversion; significance
fonti: register of the occultations of {{colonia}}, glossary of programme; Book of the galaxy, chapter “Atmospheres of exoplanets and JWST”, section Glossary
c-albp: 100*albedo
---

The store of equipment beside the cell keeps the table of the terms, posted above the work bench.

## The terms of the transmission {#trasmissione}

| Term | Definition |
|---|---|
| spectrum of transmission | apparent radius of the planet as a function of the wavelength |
| atmospheric ring | corona of gas around the opaque disc of the planet |
| terminator | line that separates the daytime hemisphere from the night-time one |
| scale height | altitude over which the pressure reduces by a factor equal to the base of the natural logarithms |
| mean molar mass | mean of the molar masses of the components, weighted on the fractions |
| Rayleigh scattering | scattering by small particles, with a cross section proportional to the inverse of the fourth power of the wavelength |
| band of absorption | spectral interval in which a species absorbs through transitions of vibration or rotation |
| saturation | condition in which the absorption is complete and the abundance is no longer obtained |

The last row designates the condition that makes the most intense bands useless for the measurement of the abundances, and the module on the data reports the local cases of it.

## The terms of the emission {#emissione}

| Term | Definition |
|---|---|
| secondary eclipse | passage of the planet behind the star, with the disappearance of its light |
| phase curve | course of the total light along the orbit |
| brightness temperature | temperature that a black body would have to have to emit the radiance observed |
| thermal inversion | increase of the temperature with the altitude in the high layers |
| displaced hot point | maximum of the emission displaced with respect to the point below the star |

The third row designates the quantity that a measurement supplies directly, and it coincides with the physical temperature only for a black-body emitter.

## The terms of the limits {#limiti}

| Term | Definition |
|---|---|
| stellar contamination | alteration of the spectrum due to spots and faculae not covered by the planet |
| spots and faculae | regions of the photosphere colder or warmer than the mean |
| clouds and hazes | layers of condensed or photochemical particles that cut the bands |
| Bayesian inversion | procedure that obtains the probability of the parameters of a model from the data |
| significance | number of standard deviations by which a signal exceeds the noise |
| cosmic shoreline | threshold beyond which the small planets lose the atmosphere |

The fifth row designates the quantity on which the threshold of five standard deviations adopted by the community for the detections is founded.

## The relations {#relazioni}

| Relation | Expression | Where it is used |
|---|---|---|
| signal of transmission | $\Delta\delta\approx 2HR_p/R_s^2$ | estimate of the expected signal |
| scale height | $H=RT/(\mathcal Mg)$ | every atmospheric calculation |
| depth of the eclipse | $(R_p/R_s)^2 B_\lambda(T_p)/B_\lambda(T_s)$ | thermal emission |
| ratio of the radiances | $(\mathrm e^{x_s}-1)/(\mathrm e^{x_p}-1)$ | with $x=14{,}388/(\lambda T)$ |
| number of events necessary | square of the ratio between significance wanted and obtained | sizing of a programme |

The last row descends from the dependence of the noise on the root of the number of photons, and the module on the estimate applies it to the local targets.

## The numbers to remember {#numeri}

| Quantity | Value |
|---|---|
| signal of one scale height, Earth in front of the Sun | 0.22 parts per million |
| signal of one scale height, Earth in front of a red dwarf of 0.12 solar radii | about 16 |
| signal of one scale height, {{pianeta}} in front of {{stella}} | 4.4 |
| signal of one scale height, hot Jupiter with hydrogen | about 170 |
| depth of the transit of {{pianeta}} | 3,449 parts per million |
| depth of the eclipse of {{pianeta}} at fifteen micrometres | 57 parts per million with an atmosphere, 25 as a bare rock |
| threshold of detection adopted | five standard deviations |

The first four rows cover almost three orders of magnitude, and show that the choice of the target weighs more than any instrumental improvement.

## Terms not to be confused {#confusioni}

| First term | Second | Difference |
|---|---|---|
| transmission | emission | the first probes the terminator, the second the daytime hemisphere |
| brightness temperature | physical temperature | they coincide only for a black body |
| flat spectrum | absence of an atmosphere | the first admits three explanations |
| band seen | molecule detected | significance and several bands are needed |
| scale height | thickness of the atmosphere | the first is a scale of decrease, the second a boundary |
| stellar contamination | noise | the first is systematic and depends on the wavelength |

The last row indicates the most important distinction in practice, because the noise is reduced by summing events while the contamination is not.

Eudora Vassilakis recommends bearing in mind that the definitions of the table follow the Book of the galaxy, and that the literature sometimes uses narrower senses. The term haze, for example, designates in some texts only the particles of photochemical origin, distinct from the clouds of condensation, while the table gathers them together: the programme follows the wide sense and declares it in the reports.

## The units and the conversions {#unita}

The discipline expresses the depths of the transits and of the eclipses in parts per million or in percentage, with a factor of ten thousand between the two conventions, and the wavelengths in micrometres or in nanometres, with a factor of a thousand. The table gathers the conversions because a factor of ten thousand escapes notice with ease, above all when one depth is compared with another expressed in the other convention.

| Quantity | Conventions in use | Equivalence |
|---|---|---|
| depth of the transit | parts per million, percentage | one per cent is worth 10,000 parts per million |
| wavelength | micrometres, nanometres | one micrometre is worth 1,000 nanometres |
| abundance | molar fraction, parts per million by volume | one part per million is worth $10^{-6}$ in molar fraction |
| molar mass | grams per mole, kilograms per mole | divide by a thousand for the international system |
| temperature | always kelvins | no conversion |

The fourth row is the most frequent source of errors in the calculations of scale height, because the constant of the gases requires kilograms per mole while the molar masses are tabulated in grams.

A second difficulty concerns the comparison between quantities expressed with respect to different references. The radius of a planet is expressed in terrestrial radii or those of Jupiter, that of a star in solar radii, and the depth of the transit requires that the two be in the same units: expressing the first in terrestrial radii and the second in solar radii produces an error equal to the square of 109.2, that is, almost twelve thousand. The programme requires everything to be converted into kilometres before any ratio.

| Conversion | Factor |
|---|---|
| solar radius in terrestrial radii | 109.2 |
| radius of Jupiter in terrestrial radii | 11.22 |
| micrometre in metres | $10^{-6}$ |
| grams per mole in kilograms per mole | $10^{-3}$ |

The last row is to be applied before using the relation of the scale height, and its omission produces a result wrong by a thousand times, an error large enough to be recognised at once.

## Questions {#esercizi}

::: esercizio Brightness temperature [base]
When does the brightness temperature coincide with the physical temperature?
>>> soluzione
Only when the object emits as a black body at that wavelength: a rocky surface approximates it well, an atmosphere poorly, because it emits a great deal in the bands and little in the windows.
:::

::: esercizio Noise and contamination [medio]
Why is the stellar contamination worse than the noise?
>>> soluzione
Because the noise decreases as the root of the number of events summed, while the contamination is a systematic effect that depends on the wavelength and stays present whatever the number of transits observed.
:::

::: esercizio Why the four numbers suffice [avanzato]
Why does the table report the signals of four targets instead of a formula?
>>> soluzione
Because the four values cover almost three orders of magnitude and allow any new target to be placed by comparison, with no need to redo the calculation. A hot Jupiter with an atmosphere of hydrogen produces about one hundred and seventy parts per million per scale height, an Earth in front of a red dwarf about sixteen, {{pianeta}} in front of its own star 4.4, an Earth in front of the Sun 0.22. Given a new planet it suffices to estimate in which of these regimes it falls, and the comparison supplies at once the order of magnitude of the hours necessary. The formula stays indispensable for the precise calculations, and these four numbers serve to decide whether a target deserves the calculation.
:::

## Sources {#fonti}

Register of the occultations of {{colonia}}, glossary of programme. Book of the galaxy, chapter “Atmospheres of exoplanets and JWST”, section Glossary.
