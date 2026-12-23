---
id: m09
titolo: Why the equilibrium point is stable
sottotitolo: The sign of the derivative and the direction of the correction
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: equilibrium point; stability; negative feedback; Daisyworld model
fonti: notebook of the albedo of {{colonia}}, notes of modelling; A. J. Watson and J. E. Lovelock, Biological homeostasis of the global environment, Tellus B, 1983; Book of the galaxy, chapter “Biosphere, albedo and Daisyworld”, section “Daisyworld”
c-albp: 100*albedo
---

The natural arch on the southern ridge offers the only shady shelter of the slope, and the sessions of modelling are held there in the central hours of the day.

## What is demonstrated {#enunciato}

The aim is to show that the point at which the two covers coexist is stable, that is, that a perturbation of the temperature is followed by a correction of the opposite sign.

| Element | Content |
|---|---|
| hypothesis | two covers with different albedo, the same curve of growth |
| hypothesis | local temperature given by the relation with the parameter of transport |
| thesis | the point of coexistence is stable |
| instrument | sign of the derivative of the albedo with respect to the temperature |

The fourth row is the heart of the demonstration, because the stability depends on the sign of that derivative alone.

## The steps {#passi}

| Step | Content |
|---|---|
| 1 | the local temperature of the dark cover exceeds the one of the pale cover by 7.57 kelvins |
| 2 | the growth depends on the departure from the optimum through a parabola |
| 3 | if the temperature rises, the pale one approaches the optimum and the dark one moves away from it |
| 4 | therefore the pale area grows and the dark one falls |
| 5 | the planetary albedo rises |
| 6 | the equilibrium temperature falls |

The sixth step closes the reasoning, because the final variation has the sign opposite to the initial one.

The first step follows from the relation

$$T_i^4=q\,(A_p-A_i)+T_{eq}^4$$

which with $q=2.0\times10^{9}$ and the two albedos 0.16 and 0.42 gives 261.81 and 254.24 kelvins starting from a planetary albedo of {{albedo|4}}.

| Quantity | Dark cover | Pale cover |
|---|---|---|
| albedo | 0.16 | 0.42 |
| local temperature | 261.81 kelvins | 254.24 |
| departure from the optimum | 0.79 degrees | 8.36 |
| growth | 0.998 | 0.772 |

The third row shows that at this temperature the dark cover stands almost at the optimum, and this explains why the point of coexistence requires a higher temperature.

## The calculation of the sign {#segno}

| Perturbation | Effect on the dark cover | On the pale one | On the albedo | On the temperature |
|---|---|---|---|---|
| plus 2 kelvins | growth from 0.998 to 0.995 | from 0.772 to 0.868 | it rises | it falls |
| minus 2 kelvins | growth from 0.998 to 0.975 | from 0.772 to 0.650 | it falls | it rises |

The two rows have opposite effects on the albedo, and the cause is that the parabola of the growth is symmetrical around the optimum while the two covers are found on different sides of it.

| Condition for the stability | Check on {{pianeta}} |
|---|---|
| the two covers stand on opposite sides of the optimum | yes at the point of coexistence |
| the derivative of the albedo with respect to the temperature is positive | yes, from the calculation of the sign |
| the derivative of the temperature with respect to the albedo is negative | yes, minus 89.8 kelvins per unit |
| the product of the two derivatives is negative | yes, therefore negative feedback |

The last row is the general criterion, and the notebook of the albedo records that it holds for any system with two coupled quantities.

## Where the demonstration halts {#limiti}

| Fact | Consequence |
|---|---|
| it holds at the point of coexistence | outside it one cover is absent |
| it holds for the local stability | it says nothing about large perturbations |
| it assumes the same curve of growth | with different curves the sign can change |
| it assumes the parameter of transport constant | on the real planet it depends on the circulation |

The second row is the most important limitation, because the collapse beyond the luminosity 1.38 is precisely a large perturbation that the demonstration does not cover.

| Type of stability | Content | Demonstrated |
|---|---|---|
| local | small perturbations return | yes |
| global | any perturbation returns | no |
| structural | small changes of the parameters do not change the outcome | partially, from the comparison between values of $q$ |

The last row has been verified numerically for three values of the parameter of transport, and the notebook records that a check on three values does not constitute a demonstration.

## A numerical control of the stability {#controllo}

| Perturbation imposed | Albedo after one unit of time | After ten | After a hundred |
|---|---|---|---|
| plus 2 kelvins | 0.2056 | 0.2074 | 0.2050 |
| minus 2 kelvins | 0.2044 | 0.2029 | 0.2050 |
| plus 5 kelvins | 0.2065 | 0.2103 | 0.2050 |
| minus 5 kelvins | 0.2035 | 0.2003 | 0.2050 |

The last column is identical in all four of the rows, and this is the result that the demonstration foresees: the system returns to the same equilibrium from any small perturbation.

| Quantity | Value |
|---|---|
| albedo of equilibrium | 0.2050 |
| temperature of equilibrium | 16.34 degrees |
| time of return for a perturbation of 2 kelvins | 38 units |
| time of return for one of 5 kelvins | 61 |

The fourth row exceeds the third by sixty per cent, and the notebook of the albedo records that the time of return grows with the amplitude of the perturbation because the areas have to shift more.

## The general criterion {#criterio}

| System with two quantities | Condition of stability |
|---|---|
| temperature and albedo | product of the crossed derivatives negative |
| temperature and water vapour | product positive, unstable and amplifying |
| temperature and ice | product positive |
| temperature and alteration of the rocks | product negative |

The first and the fourth rows are negative feedbacks, the other two positive, and the criterion distinguishes the ones from the others with the sign of the product alone.

| Feedback | Derivative of the effect on the temperature | Derivative of the temperature on the effect | Product |
|---|---|---|---|
| albedo in the model | positive | negative | negative |
| water vapour | positive | positive | positive |
| ice and albedo | negative | negative | positive |

The last row has both the derivatives negative and the product positive, and this shows that the sign of the product counts while the one of the factors taken separately does not.

## The role of the curve of growth {#curva}

| Property of the curve | Consequence for the demonstration |
|---|---|
| symmetry around the optimum | the two covers react in a specular way |
| vanishing at seventeen and a half degrees | it defines the interval of growth |
| single maximum | a single point of coexistence |
| null derivative at the optimum | the cover at the optimum is insensitive to small variations |

The last row explains why the dark cover, which at {{Tc|2}} degrees stands almost at the optimum, changes little while the pale one changes a great deal.

| Local temperature | Growth of the cover | Derivative of the growth |
|---|---|---|
| 14 degrees, at the optimum | 1.000 | null |
| 11 degrees | 0.971 | 0.0196 per degree |
| 8 degrees | 0.882 | 0.0392 |
| 5 degrees | 0.736 | 0.0588 |

The last column grows linearly with the departure, because the curve is a parabola, and this makes the cover furthest from the optimum also the most sensitive to the temperature.

## Questions {#esercizi}

::: esercizio The first step [base]
Calculate the difference between the local temperatures of the two covers.
>>> soluzione
$261.81-254.24=7.57$ kelvins.
:::

::: esercizio The sign of the product [medio]
Why does the product of the two derivatives have to be negative?
>>> soluzione
Because a negative product means that an increase of temperature produces, through the albedo, a decrease of temperature: the correction opposes the perturbation, which is the definition of negative feedback. On {{pianeta}} the first derivative is positive and the second is worth minus 89.8 kelvins per unit of albedo.
:::

::: esercizio Local and global stability [avanzato]
Why does the demonstration not exclude the collapse observed beyond the luminosity 1.38?
>>> soluzione
Because it concerns the local stability, that is, the response to small perturbations around the point of equilibrium. The collapse corresponds instead to a variation of the parameter of control that takes the local temperature of both the covers outside the interval of growth: at that point the areas go to zero and the system abandons the stable branch. A criterion of local stability does not say where that branch ends, and in order to identify the limit the model has to be solved over the whole interval of luminosity, as the table of the regulation does for eleven values.
:::

## Sources {#fonti}

Notebook of the albedo of {{colonia}}, notes of modelling of the sixth season. A. J. Watson and J. E. Lovelock, Biological homeostasis of the global environment: the parable of Daisyworld, Tellus B, 1983. Book of the galaxy, chapter “Biosphere, albedo and Daisyworld”, section “Daisyworld”.
