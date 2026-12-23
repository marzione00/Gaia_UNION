---
id: m09
titolo: From the Beer–Lambert law to Eddington's formula
sottotitolo: Derivation of the surface temperature of a grey atmosphere
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:inselberg
concetti: optical depth; Beer–Lambert law; grey atmosphere; greenhouse effect; equilibrium temperature; Stefan–Boltzmann law
fonti: P. W. Atkins, J. de Paula, Physical Chemistry, 11th ed., chapter 12; notebook of the climate of {{colonia}}; Book of the galaxy, chapter “Atmospheres, greenhouse effect and climate”, section “A model of the greenhouse effect”
c-gr: g/9.81
---

The inselberg that emerges from the plain to the north of the settlement offers the point from which the whole field of ice is observed, and the programme holds the exercises of calculation there in a suit.

## The starting point {#partenza}

| Element | Content |
|---|---|
| attenuation along a path | $\mathrm dI=-I\,\mathrm d\tau$ |
| integration | $I=I_0e^{-\tau}$ |
| optical depth | $\mathrm d\tau=\kappa\rho\,\mathrm ds$ |
| coefficient of absorption | $\kappa$, in square metres per kilogram |

The third row defines the optical depth as an integral along the path, and the notebook of the climate records that for a stratified atmosphere it is convenient to measure it from the top downwards.

## The radiative equilibrium {#equilibrio}

| Condition | Content |
|---|---|
| net flux upwards constant with the altitude | no net heating of the layers |
| value of the net flux | equal to the one absorbed from the star |
| in terms of temperature | $\sigma T_{eq}^4$ |

The first row is the condition of radiative equilibrium, and it holds in every atmosphere that transports no heat by convection.

| Step | Result |
|---|---|
| equation of the transport for a grey atmosphere | two equations for the fluxes upwards and downwards |
| approximation of Eddington | the radiation is almost isotropic at every altitude |
| result for the temperature | $\sigma T^4(\tau)=\sigma T_{eq}^4(1+3\tau/4)$ |
| at the ground, with the total $\tau$ | $T_s=T_{eq}(1+3\tau/4)^{1/4}$ |

The second row is the approximation that gives the formula its name, and it consists in treating the intensity as the sum of an isotropic part and a small correction proportional to the cosine of the angle.

## The borderline cases {#limiti}

| Optical depth | Factor | Behaviour |
|---|---|---|
| zero | 1 | no absorbing atmosphere |
| much smaller than one | $1+3\tau/16$ | linear growth |
| one | 1.1502 | intermediate regime |
| much greater than one | $(3\tau/4)^{1/4}$ | growth as the fourth root |

The second row follows from the series expansion of the fourth root, and on {{pianeta}}, with $\tau=0.207$, it gives a factor of 1.0388 against the exact value of 1.0367: the linear approximation errs by two parts in a thousand.

| Quantity on {{pianeta}} | Exact value | Linear approximation |
|---|---|---|
| factor | 1.0367 | 1.0388 |
| surface temperature | 225.16 kelvins | 225.61 |
| greenhouse effect | 7.99 degrees | 8.44 |

The last row shows a discrepancy of half a degree, and the notebook of the climate prescribes the exact formula in the reports and allows the linear one in the rapid estimates.

## The temperature at the level of emission {#livello}

| Step | Result |
|---|---|
| condition | $T(\tau)=T_{eq}$ |
| from the formula | $1+3\tau/4=1$ |
| solution | $\tau=0$ |
| interpretation | the equilibrium temperature is found at the summit of the atmosphere |

The fourth row seems to contradict the concept of the level of emission, and the following section resolves the apparent contradiction.

| Quantity | In the grey radiative model | In the description by levels |
|---|---|---|
| altitude at which the temperature is worth $T_{eq}$ | summit of the atmosphere | level of emission |
| why they differ | the grey model has $T(0)=T_{eq}$ by construction | the level is where the cumulated transmittance is worth $1/e$ |
| on {{pianeta}} | the difference is below 0.1 kelvins | because the atmosphere is little opaque |

The last row closes the question for this planet, and the notebook of the climate records that on an opaque atmosphere the two altitudes would differ a great deal.

## Check on the data of {{colonia}} {#verifica}

| Quantity | Calculated | Measured |
|---|---|---|
| total optical depth | 0.207 from the inversion | 0.21 from the attenuation |
| surface temperature | 225.16 kelvins | 225.2 from the network of probes |
| temperature at an optical depth of 0.1 | 221.1 kelvins | 221.6 from the soundings |
| net flux upwards | 126.1 watts per square metre | 125 from the radiometer |

The third row is the check internal to the profile, because the model predicts the temperature at every intermediate optical depth instead of at the ground alone.

| Discrepancy | Value |
|---|---|
| on the surface temperature | 0.04 kelvins |
| on the intermediate temperature | 0.5 kelvins |
| on the net flux | 0.9 per cent |

The last row falls within the uncertainty of the radiometer, which is worth two per cent, and Sparacino records in the notebook of the climate that the agreement holds because the local atmosphere is truly close to the grey case.

## The approximation with two fluxes {#dueflussi}

| Step | Content |
|---|---|
| intensity divided into a part upwards and one downwards | simplification |
| net flux | difference between the two |
| density of energy | sum of the two |
| closure of the system | relation between net flux and gradient of the density |

The fourth row is the approximation that makes the system solvable, and it consists in assuming that the radiation is almost isotropic at every altitude.

| Quantity | Expression |
|---|---|
| net flux upwards | constant, equal to $\sigma T_{eq}^4$ |
| density of energy as a function of the optical depth | it grows linearly |
| temperature as a function of the optical depth | $\sigma T^4=\sigma T_{eq}^4(1+3\tau/4)$ |
| at the ground | the total optical depth is substituted |

The third row is the central result, and the factor of three quarters follows from the coefficient of the relation of closure: a more accurate derivation replaces it with a slowly varying function.

| Treatment | Factor in front of $\tau$ |
|---|---|
| approximation of Eddington | 0.750 |
| exact solution for a grey atmosphere | from 0.710 to 0.760 |
| difference on {{pianeta}} | below 0.2 kelvins |

The last row falls within the uncertainty of the measurements, and the notebook of the climate records that for {{pianeta}}, with an optical depth of 0.207, the choice of the treatment is irrelevant.

## From the model to the profile {#profilo}

| Optical depth from the top | Temperature calculated | Corresponding altitude |
|---|---|---|
| 0.000 | 217.2 kelvins | summit |
| 0.050 | 219.2 | 6.8 kilometres |
| 0.100 | 221.1 | 4.1 |
| 0.150 | 223.0 | 1.9 |
| 0.207 | 225.2 | ground |

The five rows compose the radiative profile of the model, and the comparison with the soundings shows that the model overestimates the temperature at altitude because it ignores the convection.

| Altitude | Radiative model | Measurement | Difference |
|---|---|---|---|
| ground | 225.2 kelvins | 225.2 | 0.0 |
| 2 kilometres | 212.4 | 201.6 | 10.8 |
| 5 | 192.8 | 172.4 | 20.4 |

The last row shows a discrepancy of twenty kelvins, and the notebook of the climate records that the formula of Eddington is to be used for the surface temperature alone, where the agreement is within the tenth of a degree.

## Questions {#esercizi}

::: esercizio The case of a small optical depth [base]
What does the formula reduce to for an optical depth much smaller than one?
>>> soluzione
To $T_s\approx T_{eq}(1+3\tau/16)$, because the fourth root of $1+x$ is worth about $1+x/4$ for $x$ small.
:::

::: esercizio The opaque regime [medio]
How does the surface temperature grow for very opaque atmospheres?
>>> soluzione
As the fourth root of the optical depth: the factor tends to $(3\tau/4)^{1/4}$, so in order to multiply the temperature tenfold the optical depth would have to be multiplied by ten thousand.
:::

::: esercizio The intermediate check [avanzato]
Why is the comparison at an optical depth of 0.1 a more stringent check than the one at the ground?
>>> soluzione
Because the value at the ground was used in order to obtain the optical depth: the agreement is automatic. The temperature at an intermediate optical depth follows instead from the structure of the model, that is, from the relation $\sigma T^4=\sigma T_{eq}^4(1+3\tau/4)$ applied to a value of $\tau$ that no measurement has fixed. The comparison with the soundings, which measure temperature and cumulated transmittance together, therefore puts the form of the relation to the test instead of its parameter, and the discrepancy of 0.5 kelvins on an uncertainty of 0.4 confirms it within a little over one deviation.
:::
