---
id: m11
titolo: The three-band images
sottotitolo: How a pale cover is distinguished from a mineral crust
tipo: strumento
livello: applica
minuti: 55
luogo: sito:sonda
concetti: vegetation cover; albedo; primary productivity
fonti: notebook of the albedo of {{colonia}}, manual of the instrument; J. W. Rouse et al., Monitoring vegetation systems in the Great Plains, NASA SP-351, 1974; Book of the galaxy, chapter “Biosphere, albedo and Daisyworld”, section “Instruments”
c-albp: 100*albedo
---

The probe in low orbit takes images of the planet in three bands every ten days, and the programme obtains from them the areas of each class of cover.

## The three bands {#bande}

| Band | Interval | Why it serves |
|---|---|---|
| visible red | from 620 to 690 nanometres | absorbed by the pigments |
| near infrared | from 760 to 900 | reflected by the cellular structures |
| short infrared | from 1,550 to 1,750 | sensitive to the content of water |

The second row is the one that distinguishes the vegetation from any mineral, because no rock shows the jump of reflectance between red and near infrared.

| Surface | Reflectance in the red | In the near infrared | Index |
|---|---|---|---|
| bare basalt | 0.10 | 0.12 | 0.09 |
| dark cover | 0.08 | 0.44 | 0.69 |
| intermediate cover | 0.13 | 0.52 | 0.60 |
| pale cover | 0.31 | 0.61 | 0.33 |
| pale mineral crusts | 0.49 | 0.53 | 0.04 |
| frost | 0.70 | 0.61 | minus 0.07 |

The last column reports the normalised index, that is, the difference between the two bands divided by their sum, and it separates the three living covers sharply from the three inert surfaces.

## The calculation of the index {#indice}

The index is calculated as

$$I=\frac{R_{NIR}-R_{rosso}}{R_{NIR}+R_{rosso}}$$

and it assumes high positive values on the vegetation, close to zero on the minerals and negative on snow and frost.

| Class | Lower threshold of the index | Upper threshold |
|---|---|---|
| inert surfaces | minus 0.20 | 0.15 |
| pale cover | 0.15 | 0.45 |
| intermediate cover | 0.45 | 0.65 |
| dark cover | 0.65 | 1.00 |

The thresholds were fixed by comparing the images with the measurements of the twelve albedometers, and the manual of the instrument records that they are to be revised every season.

| Verification of the thresholds | Outcome |
|---|---|
| pixels above stations with a known cover | 91 per cent classified correctly |
| pixels mixed between two classes | 6 per cent |
| pixels not classifiable | 3 per cent |

The second row is the principal limit of the method, and the programme attributes the mixed pixels in proportion instead of assigning them to a single class.

## The problem of the crusts {#croste}

| Difficulty | Content |
|---|---|
| the pale mineral crusts have an index close to zero | as with the bare basalt |
| their albedo is worth 0.51 against 0.11 | enormous difference |
| the index does not distinguish them from the soil | the third band is needed |

The third row is the reason why the instrument carries three bands instead of two, and the band at 1,550 nanometres separates the crusts from the basalt by way of the content of water.

| Surface | Reflectance in the short infrared | Ratio with the near infrared |
|---|---|---|
| bare basalt | 0.14 | 1.17 |
| pale mineral crusts | 0.58 | 1.09 |
| dark cover | 0.21 | 0.48 |
| pale cover | 0.34 | 0.56 |

The first and the second rows have similar ratios and very different reflectances, so the discrimination happens on the absolute value instead of on the ratio.

## The performances of the instrument {#prestazioni}

| Quantity | Value |
|---|---|
| resolution on the ground | 30 metres |
| period of repetition | 10 days |
| cover per passage | a strip of 185 kilometres |
| uncertainty on the areas of class | 0.01 in fraction of surface |

The last row is to be compared with the seasonal variation of 0.19 in the total cover, and the notebook of the albedo records that the signal exceeds the uncertainty by nineteen times.

| Comparison with the albedometers | Images | Albedometers |
|---|---|---|
| quantity measured | area per class | albedo at a point |
| spatial cover | the entire planet | twelve points |
| cadence | ten days | continuous |
| role in the programme | weights of the mean | values of the mean |

The last row says how the two instruments complete each other: the images supply the weights and the albedometers the values to be weighted.

## The treatment of the mixed pixels {#misti}

| Case | Treatment |
|---|---|
| pixel with an index between two thresholds | attributed to the two classes in proportion |
| pixel with cloud cover | excluded |
| pixel in the shadow of relief | excluded if the gradient exceeds twenty degrees |
| pixel on the border of a class | attributed in proportion |

The third row excludes about four per cent of the surface, and the notebook of the albedo records that those areas are attributed in proportion to the surrounding classes.

| Surface treated | Fraction of the planet |
|---|---|
| classified directly | 0.87 |
| attributed in proportion | 0.09 |
| excluded | 0.04 |
| total | 1.00 |

The second row introduces an uncertainty that the programme estimates at 0.01 on the fraction of each class, and this is the dominant item of the uncertainty on the areas.

## The comparison between two passages {#passaggi}

| Quantity | Passage of day 95 | Of day 105 | Difference |
|---|---|---|---|
| dark cover | 0.088 | 0.091 | 0.003 |
| intermediate cover | 0.136 | 0.139 | 0.003 |
| pale cover | 0.097 | 0.101 | 0.004 |
| total | 0.321 | 0.331 | 0.010 |

The last row coincides with the uncertainty declared, and the programme considers for this reason a variation measured over several consecutive passages reliable instead of one measured over two alone.

| Number of passages averaged | Uncertainty on the total cover |
|---|---|
| 1 | 0.010 |
| 4 | 0.005 |
| 9 | 0.003 |
| 36, that is, a whole season | 0.002 |

The last row is the uncertainty with which the programme reports the seasonal covers, and the notebook of the albedo records that it stays dominated by the attribution of the mixed pixels instead of by the noise.

## The calibration on the stations {#calibrazione}

| Station used | Class | Index measured from the images | Index expected |
|---|---|---|---|
| eastern terrace | dark | 0.68 | 0.69 |
| eastern slope | intermediate | 0.61 | 0.60 |
| northern basin | pale | 0.34 | 0.33 |
| western plain | pale crusts | 0.05 | 0.04 |
| plateau | bare basalt | 0.10 | 0.09 |

The two final columns differ by at most 0.01, and this agreement is what allows the thresholds fixed in the third season to be used with no recalibration every time.

| Verification | Cadence | Outcome in the sixth season |
|---|---|---|
| comparison with the stations at the ground | every season | thresholds confirmed |
| control of the spectral response of the sensor | every season | drift lower than one per cent |
| comparison between successive passages | continuous | differences within 0.010 of cover |

The second row is the verification that would condition all the others, because a drift of the response would shift the indices of all the classes together.

## Questions {#esercizi}

::: esercizio The index of the dark cover [base]
Calculate the normalised index of the dark cover from the values of the table.
>>> soluzione
$I=(0.44-0.08)/(0.44+0.08)=0.36/0.52=0.69$.
:::

::: esercizio The frost [medio]
Why does the frost have a negative index?
>>> soluzione
Because it reflects more in the red, 0.70, than in the near infrared, 0.61, where the ice begins to absorb: the difference in the numerator is negative and the index is worth $(0.61-0.70)/(0.61+0.70)=-0.07$.
:::

::: esercizio Why three bands [avanzato]
Why do two bands not suffice in order to measure the albedo of {{pianeta}}?
>>> soluzione
Because the index built on two bands separates the living surfaces from the inert ones without distinguishing among the inert ones. The pale mineral crusts and the bare basalt both have an index close to zero, 0.04 and 0.09, and very different albedos, 0.51 and 0.11. Since the crusts cover seven per cent of the surface, confusing them with the basalt would shift the surface albedo by $0.07\cdot(0.51-0.11)=0.028$, that is, as much as the entire seasonal variation. The third band, sensitive to the content of water, separates the two surfaces on the absolute value of the reflectance.
:::

## Sources {#fonti}

Notebook of the albedo of {{colonia}}, manual of the instrument, edition of the sixth season. J. W. Rouse et al., Monitoring vegetation systems in the Great Plains with ERTS, NASA SP-351, 1974. Book of the galaxy, chapter “Biosphere, albedo and Daisyworld”, section “Instruments”.
