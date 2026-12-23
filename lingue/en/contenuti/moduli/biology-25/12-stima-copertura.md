---
id: m12
titolo: How much a cover changes the climate
sottotitolo: From the area covered to the degrees of temperature
tipo: stima
livello: applica
minuti: 50
luogo: minore:affioramento
concetti: albedo; radiative balance; vegetation cover; negative feedback
fonti: notebook of the albedo of {{colonia}}, estimates of the sixth season; Book of the galaxy, chapter “Biosphere, albedo and Daisyworld”, section “Balance”
c-albp: 100*albedo
c-fluxp: 100*flux
---

The basaltic outcrop by the eastern path carries a series of patches of cover of all three of the classes, and it serves as a sample of reference for the estimates.

## The scheme of the estimate {#schema}

| Step | Operation |
|---|---|
| 1 | measure the area of the cover and its reflectance |
| 2 | calculate the variation of the surface albedo |
| 3 | transfer it to the planetary albedo |
| 4 | apply the sensitivity of 0.898 kelvins per hundredth |

The third step requires a hypothesis about the clouds, and the programme assumes that their contribution stays unchanged when the cover changes.

| Quantity | Relation |
|---|---|
| variation of the surface albedo | $\Delta A=\Delta\alpha\,(A_{cop}-A_{suolo})$ |
| variation of the equilibrium temperature | $\Delta T=-\Delta A\,T_{eq}/(4(1-A))$ |

The second relation holds for small variations, and the notebook of the albedo prescribes the direct calculation when the variation of albedo exceeds 0.05.

## The estimates by class {#classi}

| Class | Reflectance | Difference from the soil | Effect for every hundredth of area |
|---|---|---|---|
| dark | 0.16 | plus 0.05 | minus 0.045 kelvins |
| intermediate | 0.27 | plus 0.16 | minus 0.144 |
| pale | 0.42 | plus 0.31 | minus 0.278 |

The last row is six times the first, and this ratio explains why the programme follows the pale cover with more attention than the other two.

| Scenario | Variation of area | Variation of albedo | Variation of temperature |
|---|---|---|---|
| the dark cover doubles | plus 0.09 | plus 0.0045 | minus 0.41 kelvins |
| the pale cover doubles | plus 0.10 | plus 0.0310 | minus 2.83 |
| all three double | plus 0.33 | plus 0.0579 | minus 5.38 |
| the cover disappears | minus 0.33 | minus 0.0579 | plus 5.05 |

The last two rows have different values in modulus, because the relation between albedo and temperature is not linear, and for variations of this amplitude the direct calculation replaces the derivative.

## The comparison with the variation observed {#osservata}

| Quantity | Value |
|---|---|
| variation of the area covered between maximum and minimum of the year | 0.19 |
| variation of the surface albedo | 0.0270 |
| variation of the equilibrium temperature | 2.39 kelvins |
| uncertainty on the mean temperature | 0.5 |

The third row exceeds the fourth by almost five times, and for this reason the programme considers the signal real.

| Contribution to the variation observed | Variation of area | Contribution to the albedo |
|---|---|---|
| dark cover | minus 0.04 | minus 0.0020 |
| intermediate cover | minus 0.07 | minus 0.0112 |
| pale cover | minus 0.08 | minus 0.0248 |
| frost | plus 0.02 | plus 0.0110 |
| sum | not applicable | minus 0.0270 |

The third row supplies 0.0248 on its own, that is, almost the whole net variation, because the increase of the frost in the cold season acts in the opposite direction: the classification of the tones therefore counts more than the measurement of the total area.

## The limits of the estimate {#limiti}

| Hypothesis | Validity |
|---|---|
| the clouds do not change with the cover | not verified |
| the mean reflectance of a class is constant | approximated, it varies with the hour |
| the surface albedo sums linearly | exact, it is a weighted mean |
| the temperature follows the radiative balance | valid on the annual mean |

The first row is the principal gap, because a more extensive vegetation cover could increase the evaporation and with it the cloudiness.

| Possible effect of the clouds | Sign | Amplitude estimated |
|---|---|---|
| greater evaporation, more clouds | it increases the albedo | not measured |
| lower and warmer clouds | it reduces the emission | not measured |
| sum | contested | not measured |

All three of the rows stay with no measurement, and the programme declares this as the greatest uncertainty of its own estimates.

## The estimates for the other surfaces {#altre}

| Surface | Reflectance | Difference from the soil | Effect for every hundredth of area |
|---|---|---|---|
| pale crusts | 0.51 | plus 0.40 | minus 0.359 kelvins |
| frost | 0.66 | plus 0.55 | minus 0.494 |

The second row is the greatest effect of all the surfaces of the planet, and the notebook of the albedo records that the seasonal frost therefore acts in the direction opposite to the withdrawal of the vegetation.

| Contribution in the cold season | Variation of area | Contribution to the albedo |
|---|---|---|
| withdrawal of the vegetation | minus 0.19 | minus 0.038 |
| appearance of the frost | plus 0.02 | plus 0.011 |
| net sum | not applicable | minus 0.027 |

The last row is the variation observed, and it shows that the frost compensates for a little over a quarter of the effect of the withdrawal.

## The control with the temperature measured {#controllo}

| Season | Surface albedo | Temperature calculated | Temperature measured |
|---|---|---|---|
| first | 0.2206 | 10.52 degrees | 10.18 |
| second | 0.2242 | 10.19 | 9.91 |
| third | 0.2143 | 11.07 | 9.53 |
| fourth | 0.2237 | 10.24 | 10.05 |
| fifth | 0.2190 | 10.66 | 9.73 |
| sixth | 0.2289 | {{Tc|2}} | {{Tc|2}} |

The two final columns differ by up to 1.54 degrees, and the reason is that the calculation uses the contribution of the clouds of the sixth season for all the rows.

| Source of the difference | Contribution |
|---|---|
| variation of the contribution of the clouds | up to 1.4 degrees |
| uncertainty on the surface albedo | 0.36 |
| uncertainty on the temperature measured | 0.5 |

The first row accounts for the greater part of the discrepancy, and the notebook of the albedo cites it as the reason why the estimates of temperature are to be made with the planetary albedo instead of with the surface one.

## Questions {#esercizi}

::: esercizio The effect of one hundredth [base]
Calculate the effect on the temperature of one hundredth of area covered by pale vegetation.
>>> soluzione
$\Delta A=0.01\cdot(0.42-0.11)=0.0031$, so $\Delta T=-0.0031\cdot89.8=-0.278$ kelvins.
:::

::: esercizio The doubling of the pale cover [medio]
Calculate the effect of the doubling of the pale cover from its present area.
>>> soluzione
The area passes from 0.10 to 0.20, so $\Delta A=0.10\cdot0.31=0.0310$ and the derivative gives $\Delta T=-0.0310\cdot89.8=-2.78$ kelvins, which the direct calculation corrects to minus 2.83.
:::

::: esercizio Why the derivative almost always suffices [avanzato]
Why does the derivative give acceptable results for the variations observed and not for the extreme scenarios?
>>> soluzione
Because the relation between albedo and equilibrium temperature is a fourth root, so the derivative is a good approximation only as long as the variation of albedo stays small with respect to $1-A$, which on {{pianeta}} is worth 0.7191. For the seasonal variation of 0.0270 the ratio is worth four per cent and the derivative errs by three hundredths of a kelvin. For the scenario of the disappearance of the cover, with 0.0579, the ratio is worth eight per cent, the derivative would give 5.20 kelvins against the 5.05 of the direct calculation, and the error of three per cent exceeds the precision with which the programme reports its own estimates.
:::

## Sources {#fonti}

Notebook of the albedo of {{colonia}}, estimates of the sixth season. Book of the galaxy, chapter “Biosphere, albedo and Daisyworld”, section “Balance”.
