---
id: m20
titolo: Problems
sottotitolo: Exercises on water activity, doses, combined limits and habitability
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: water activity; eutectic point; brine; half-value dose; growth and survival; dormancy; temperature limit; water-activity limit; psychrophile; halophile; radiotolerant; extremophile
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §24.1-24.5, exercises; Book of the galaxy, chapter “Extremophiles”, section “Exercises”
c-gr: g/9.81
c-dayh: dayH
---

The wreck of the descent module, preserved two kilometres from {{colonia}}, houses the pressurised station in which the programme has the end-of-chapter exercises carried out.

## The reference data {#dati}

| Quantity | Value |
|---|---|
| limit of temperature for growth | −15 degrees |
| limit of water activity | 0.605 |
| enthalpy of fusion of the ice | 6,008 joules per mole |
| gas constant | 8.314 joules per mole and kelvin |
| local year | {{year|0}} terrestrial days |
| local day | {{dayh|1}} hours |

The third row and the fourth appear in the formula of the equilibrium with the ice, and their ratio is worth 722.6 kelvins.

| Formula | Expression |
|---|---|
| water activity | $a_w=p/p_0$ |
| equilibrium with the ice | $\ln a_w=-722.6\left(\dfrac1T-\dfrac1{273.15}\right)$ |
| survival to the radiation | $S=10^{-D/D_{10}}$ |
| exponential growth | $N=N_0\,2^{t/t_g}$ |

The last row serves in the exercises on the seasonal balance, where the number of generations is derived from the ratio between the duration and the time of generation.

## The tables of the exercises {#tabelle}

| Strain | Minimum temperature | Minimum activity | Dose for the tenth |
|---|---|---|---|
| X-1 | −9 degrees | 0.88 | 250 grays |
| X-2 | −11 | 0.81 | 300 |
| X-3 | 1 | 0.74 | 1,800 |

The three strains have complementary profiles, and the exercises ask which is suited to which site to be established.

| Site | Temperature | Contact with the ice |
|---|---|---|
| S-1 | −8.3 degrees | yes |
| S-2 | −24.0 | yes |
| S-3 | −35.0 | yes |
| S-4 | −18.0 | absent, isolated brine |

The first three rows allow the activity to be calculated from the temperature alone, and the fourth only an upper limit.

| Datum of population | Value |
|---|---|
| density at the beginning of summer | 1,500 cells per millilitre |
| density at the end of summer | 48,000 |
| duration of the favourable window | 190 terrestrial days |
| winter survival | 3 per cent |

The four values serve the exercises on the annual balance of the population.

## Warnings {#avvertenze}

| Warning | Content |
|---|---|
| to declare growth or survival | in every answer |
| water activity | three decimal figures |
| temperatures | in degrees, with one decimal |
| doses | in grays, with the organism of reference |

The first row is the rule that the programme applies in the exercises as well, and an answer that neglects it counts as incomplete.

| Final check | Question |
|---|---|
| consistency with the known limits | the result respects them |
| applicability of the formula | the brine touches the ice |
| order of magnitude | is the value plausible |

The second row is the check that the exercises make fail most often, because the formula of the equilibrium is applied with no thought for the contact with the ice.

## Problems {#esercizi}

::: esercizio Activity of site S-1 [base]
Calculate the water activity of site S-1.
>>> soluzione
$\ln a_w=-722.6(1/264.85-1/273.15)=-0.0834$, so $a_w=0.920$.
:::

::: esercizio Activity of site S-2 [base]
Calculate the water activity of site S-2.
>>> soluzione
$\ln a_w=-722.6(1/249.15-1/273.15)=-0.2547$, so $a_w=0.775$.
:::

::: esercizio Activity of site S-3 [medio]
Calculate the activity of site S-3 and indicate which strains could grow there.
>>> soluzione
$a_w=0.678$. None of the three strains, because even X-3, which tolerates 0.74, requires temperatures above 1 degree.
:::

::: esercizio The isolated site [medio]
What can be said about the activity of site S-4?
>>> soluzione
Only that it is lower than 0.830, the value of the equilibrium with the ice at −18 degrees: with no contact the brine can be more concentrated, and a direct measurement is needed.
:::

::: esercizio Matching strains and sites [medio]
Which strain could grow at site S-1?
>>> soluzione
X-1 and X-2: the activity of 0.920 exceeds both thresholds, and the temperature of −8.3 degrees falls within the limits of both. X-3 requires temperatures above 1 degree.
:::

::: esercizio Dose and survival [base]
Which fraction of X-1 survives 750 grays?
>>> soluzione
$S=10^{-750/250}=10^{-3}$, that is, a thousandth.
:::

::: esercizio Dose for the millionth [medio]
Which dose reduces X-1 to one cell in a million?
>>> soluzione
Six times the dose for the tenth, that is, 1,500 grays.
:::

::: esercizio Comparison between strains [medio]
By how many times is X-3 more resistant than X-1 to the radiation?
>>> soluzione
The ratio between the doses for the tenth is 1,800 divided by 250, that is, 7.2: at an equal dose the fraction of survivors differs a great deal more, because the effect is exponential.
:::

::: esercizio Generations in summer [medio]
How many generations separate 1,500 from 48,000 cells per millilitre?
>>> soluzione
The factor of growth is 32, so five generations, given that $2^5=32$.
:::

::: esercizio Time of generation [medio]
Which time of generation does that growth imply in the window of 190 days?
>>> soluzione
190 divided by 5, that is, 38 terrestrial days per generation.
:::

::: esercizio The annual balance [avanzato]
Does the population maintain itself from one local year to the next?
>>> soluzione
The factor of summer growth is 32 and the winter survival 0.03: the product is worth 0.96, so the population falls a little every local year and maintains itself only with an external contribution or with a slightly greater growth.
:::

::: esercizio Growth or survival [base]
Was a strain recovered viable from S-3 growing there?
>>> soluzione
No. At 0.678 of activity and −35 degrees no known strain grows: the viability indicates survival in dormancy, and the site belongs to the class of conservation.
:::

::: esercizio Combined trials [avanzato]
X-2 tolerates −11 degrees and 0.81 of activity. Will it grow at a site at −11 degrees with an activity of 0.81?
>>> soluzione
It cannot be deduced. The two values are the limits measured separately, and the combined trials show that the simultaneous application narrows the interval: a trial with two factors is needed in order to answer.
:::

::: esercizio The screen of ice [avanzato]
Why can a niche at two millimetres of depth be habitable while the surface is not?
>>> soluzione
Because two millimetres of ice attenuate the ultraviolet by a factor of forty, bringing the dose back below the threshold that prevents the growth, while the temperature and the water activity change very little over that distance. The depth removes one limiting factor without worsening the other two.
:::
