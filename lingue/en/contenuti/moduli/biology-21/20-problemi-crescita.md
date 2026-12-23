---
id: m20
titolo: Problems on population growth
sottotitolo: Fourteen exercises on the data of {{colonia}}
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: doubling time; specific growth rate; exponential growth; carrying capacity; logistic growth; inflection point; Monod equation; colony-forming units
fonti: register of the cultures of {{colonia}}; J. R. Morris et al., Biology: How Life Works, 2nd ed., §46.1-46.2; Book of the galaxy, chapter “Growth of microbial populations”, section “Exercises”
c-gr: g/9.81
c-dayh: dayH
---

The wreck of the module of descent, kept where it set down, houses the station of calculation of the programme, and the data of these problems come from the register kept there.

## Reference data {#dati}

| Quantity | Symbol | Value |
|---|---|---|
| specific rate in the reactors | $r$ | 0.35 per hour |
| carrying capacity, waste water of the greenhouses | $K$ | 1.0×10⁹ cells per millilitre |
| carrying capacity, waste water of the washrooms | $K$ | 7.1×10⁸ |
| population at the inoculum | $N_0$ | 1.0×10⁴ |
| maximum rate of growth | $\mu_{max}$ | 0.42 per hour |
| constant of half saturation | $K_s$ | 3.1 milligrams per litre |
| duration of the local day | not applicable | {{dayh|2}} hours |

The first four rows serve the problems on the growth, and the two following ones those on the dependence on the nutrient.

| Relation | Expression |
|---|---|
| exponential growth | $N=N_0e^{rt}$ |
| rate and doubling | $r=\ln 2/g$ |
| logistic growth | $N=K/[1+(K/N_0-1)e^{-rt}]$ |
| time of the inflection | $t^*=\ln(K/N_0-1)/r$ |
| equation of Monod | $\mu=\mu_{max}S/(K_s+S)$ |
| equilibrium in a continuous culture | $S^*=K_sD/(\mu_{max}-D)$ |

The last row holds for a continuous culture with a rate of dilution $D$, and it is obtained by imposing that the rate of growth equal the rate of dilution.

## Warnings {#avvertenze}

| Indication | Content |
|---|---|
| significant figures | three, unless indicated otherwise |
| unit of time | hours, unless indicated otherwise |
| comparison with the value measured | reported where available |

The third row concerns the problems in which the register reports the value observed in the reactors as well: in those cases the answer comprises the comparison between the calculation and the measurement.

## Method of resolution {#metodo}

| Step | Content |
|---|---|
| to identify the quantity required | with its unit |
| to choose the model | exponential, logistic or of Monod |
| to write the relation in symbolic form | before substituting |
| to check the units | the times in particular |
| to substitute and calculate | with three significant figures |

The second step decides the rest of the problem, and the criterion is simple: exponential as long as the population stays well below the carrying capacity, logistic when it approaches it, Monod when the known quantity is the concentration of the substrate.

| Recurrent conversion | Factor |
|---|---|
| from doubling time to rate | to divide the natural logarithm of two |
| from decimal logarithm to natural | to multiply by 2.303 |
| from hours to terrestrial days | to divide by 24 |
| from terrestrial days to local days | to divide by 1.78 |
| from colony-forming units to cells | no permissible conversion |

The last row is a prohibition instead of a missing conversion, because the two counts measure different properties and their ratio depends on the state of the population.

## Exercises {#esercizi}

::: esercizio From the doubling to the rate [base]
A strain doubles every two hours. Calculate the specific rate.
>>> soluzione
$r=\ln 2/g=0.693/2=0.347$ per hour.
:::

::: esercizio Twelve hours of growth [base]
Calculate the population after twelve hours of exponential phase starting from the inoculum.
>>> soluzione
$N=1.0\times10^{4}e^{0.35\cdot12}=1.0\times10^{4}\cdot66.7=6.67\times10^{5}$ cells per millilitre.
:::

::: esercizio Time for four decades [base]
How much time is needed in order to pass from 1.0×10⁴ to 1.0×10⁸ cells per millilitre?
>>> soluzione
$t=\ln(10^{4})/0.35=9.21/0.35=26.3$ hours.
:::

::: esercizio Generations in the cycle [base]
How many generations separate the inoculum from the value of 9.4×10⁶?
>>> soluzione
$\log_2(9.4\times10^{6}/1.0\times10^{4})=\log_2 940=9.88$, that is, almost ten generations.
:::

::: esercizio A serial dilution [base]
From a dilution at 10⁻⁵ 0.1 millilitres are spread and 220 colonies grow. Calculate the concentration.
>>> soluzione
$220/0.1\cdot10^{5}=2.2\times10^{8}$ colony-forming units per millilitre.
:::

::: esercizio The inflection of the waste water of the washrooms [medio]
Calculate the time of the inflection with a carrying capacity of 7.1×10⁸ and a rate of 0.31 per hour.
>>> soluzione
$t^*=\ln(7.1\times10^{8}/1.0\times10^{4}-1)/0.31=\ln(7.1\times10^{4})/0.31=11.17/0.31=36.0$ hours.
:::

::: esercizio Monod at an intermediate concentration [medio]
Calculate the rate of growth with the substrate at 6.2 milligrams per litre.
>>> soluzione
$\mu=0.42\cdot6.2/(3.1+6.2)=2.60/9.30=0.280$ per hour.
:::

::: esercizio The continuous culture [medio]
With a rate of dilution of 0.25 per hour, calculate the concentration of substrate at equilibrium.
>>> soluzione
$S^*=K_sD/(\mu_{max}-D)=3.1\cdot0.25/(0.42-0.25)=0.775/0.17=4.56$ milligrams per litre.
:::

::: esercizio The limit of washout [medio]
Which rate of dilution would empty the reactor?
>>> soluzione
A value equal to or higher than the maximum rate of growth, 0.42 per hour: beyond that limit the cells are removed more rapidly than they reproduce, and the concentration of substrate at equilibrium diverges.
:::

::: esercizio The carrying capacity from the yield [medio]
With 410 milligrams of carbon per litre and a yield of 0.41, estimate the final biomass.
>>> soluzione
$0.41\cdot410=168$ milligrams of cells per litre. With a cellular mass of about 1.7×10⁻¹⁰ milligrams this corresponds to about 1.0×10⁹ cells per millilitre, in agreement with the value measured.
:::

::: esercizio The doubling of the gallery [avanzato]
The population passes from 2.4×10⁵ to 2.8×10⁵ in 3,587 terrestrial days. Calculate the doubling time.
>>> soluzione
$r=\ln(2.8/2.4)/3587=0.1542/3587=4.30\times10^{-5}$ per day. So $g=\ln 2/r=0.693/4.30\times10^{-5}=16{,}100$ terrestrial days, that is, about forty-four terrestrial years. The uncertainty of fifteen per cent on the two counts makes the absence of growth compatible with the data as well, though.
:::

::: esercizio From the inoculum to the present population [avanzato]
Estimate how many generations are needed in order to pass from 10 cells to 2.5×10¹⁵, and the corresponding time with a doubling of 16,100 days.
>>> soluzione
$\log_2(2.5\times10^{14})=47.8$ generations. The time is worth $47.8\cdot16{,}100=7.70\times10^{5}$ terrestrial days, that is, 2,110 years, against the 3,590 days elapsed since the arrival of the expedition. The discrepancy makes it necessary to admit an inoculum much greater than ten cells, or an initial growth far more rapid.
:::

::: esercizio The maintenance [avanzato]
At 0.3 milligrams per litre the model of Monod foresees 0.0371 per hour and the measurement gives 0.019. Explain the discrepancy and estimate the term of maintenance.
>>> soluzione
The discrepancy is worth 0.0181 per hour, that is, forty-nine per cent of the value foreseen. Interpreting it as a constant consumption spent in order to stay alive with no growth, the term of maintenance is worth about 0.018 per hour. The same subtraction applied to the value at 1.0 milligrams per litre gives $0.1024-0.018=0.084$, against 0.082 measured, so the correction is coherent on two independent points. At 0.1 milligrams per litre the corrected model foresees a negative value, that is, no growth, as observed.
:::

::: esercizio Count and population [avanzato]
In the water of the gallery the microscope counts 2.8×10⁵ cells per millilitre and the plate 1.1×10². Discuss which value to use in order to estimate the carrying capacity.
>>> soluzione
The value of the microscope, because the carrying capacity concerns the biomass that the nutrient can sustain, and all the cells present consume nutrient, those that form no colonies in the laboratory medium included. The count on a plate measures a different property, that is, the fraction able to grow in those conditions, and in the natural samples the underestimate reaches a factor of 2,550. For the normative question about the replication a measurement of activity is needed instead, because both the counts say how many cells there are without saying whether they divide.
:::
