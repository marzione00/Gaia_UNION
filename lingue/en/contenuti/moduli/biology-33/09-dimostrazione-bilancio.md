---
id: m09
titolo: The steady-state balance
sottotitolo: From the differential equation to the law of approach
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: steady-state balance; lifetime
fonti: notebook of the basins of {{colonia}}, notebook of calculation; Book of the galaxy, chapter “Biosignatures and false positives”, section The balance of a gas
c-albp: 100*albedo
---

The natural arch on the northern edge of the crater houses the calculation room of the programme, and the session on the relation of the balance is held there.

## The statement {#enunciato}

If a gas with abundance $c$ and lifetime $\tau$ is resupplied by a source with a constant flux $F$, the abundance evolves according to

$$\frac{\mathrm dc}{\mathrm dt}=F-\frac{c}{\tau}$$

and starting from zero abundance it reaches the steady-state value $F\tau$ according to the law

$$c(t)=F\tau\left(1-\mathrm e^{-t/\tau}\right).$$

## The steps {#passi}

The first step concerns the form of the term of destruction. If every molecule of the gas has the same probability of being destroyed in the unit of time, the number of molecules destroyed is proportional to the number present, and the constant of proportionality is the inverse of the lifetime. The term of loss is therefore worth $c/\tau$.

The second step identifies the steady state. By imposing that the derivative be nil one obtains immediately $F=c/\tau$, that is, the equality between production and destruction, from which $c=F\tau$.

The third step solves the equation. The variable $u=c-F\tau$ is introduced, which measures the departure from the steady-state value; differentiating one obtains $\mathrm du/\mathrm dt=\mathrm dc/\mathrm dt$, and substituting in the equation one finds

$$\frac{\mathrm du}{\mathrm dt}=-\frac{u}{\tau}$$

an equation that describes an exponential decay of the departure, with solution $u(t)=u_0\mathrm e^{-t/\tau}$.

The fourth step returns to the variable of departure. With $c(0)=0$ one has $u_0=-F\tau$, so $c(t)=F\tau-F\tau\mathrm e^{-t/\tau}$, that is, the law stated. The departure from the steady-state value decays with the same lifetime that governs the destruction of the gas.

## The time of approach {#avvicinamento}

| Fraction of the steady-state value reached | Time necessary |
|---|---|
| 50 per cent | $\tau\ln 2=0.69\,\tau$ |
| 63 per cent | $\tau$ |
| 90 per cent | $\tau\ln 10=2.30\,\tau$ |
| 99 per cent | $4.61\,\tau$ |

The four rows hold for any gas, because the law depends only on the ratio between the time elapsed and the lifetime.

| Gas | Lifetime | Time for ninety per cent |
|---|---|---|
| terrestrial methane | 9.1 years | 21 years |
| terrestrial nitrous oxide | 116 | 267 |
| methane of {{pianeta}} | 240 | 552 |

The last row has a consequence for the local measurements: the current abundance reflects the mean production of the last centuries, so recent variations of the microbial mats would stay invisible in the atmosphere.

## Where the demonstration halts {#limiti}

| Hypothesis | Reality |
|---|---|
| constant flux | it varies with the seasons and with the history of the planet |
| destruction proportional to the abundance | it falls when the gas alters the chemistry that destroys it |
| well mixed atmosphere | it falls for gases with short lifetimes |
| constant lifetime | it depends on the composition, which the gas itself modifies |

The last row describes the self-inhibition: at large abundances the methane consumes the radicals that destroy it and lengthens its own lifetime, making the balance non-linear.

The non-linearity has a measurable effect on the models of the Archaean, where at a thousand parts per million the lifetime of the methane exceeds a thousand years. On {{pianeta}}, with twelve parts per million, the correction stays within ten per cent, and the register reports it as an additional term of uncertainty.

## The local verification {#verifica}

| Quantity | Measured value |
|---|---|
| abundance of the methane | 12 parts per million |
| production of the mats | about 31 million tonnes a year |
| geological emissions | about 3 million tonnes a year |
| total flux in parts per million | 0.049 a year |
| lifetime deduced | 247 years |
| lifetime from kinetic calculation | 220 years |

The agreement between the last two rows, within twelve per cent, constitutes the crossed verification of the relation, because the two values come from independent chains of measurement.

## The inverse use of the relation {#inverso}

The relation is used in two directions, and the second is the one that matters for astrobiology. In the direct direction, the flux and the lifetime being known, the abundance expected is calculated, an operation useful for foreseeing what a model of a biosphere would produce. In the inverse direction, the abundance being known from a spectroscopic measurement and the lifetime being estimated from a photochemical model, the flux that a source has to supply is obtained.

| Direction | Data of departure | Result | Use |
|---|---|---|---|
| direct | flux and lifetime | abundance expected | prediction of models |
| inverse | abundance and lifetime | flux necessary | evaluation of a biosignature |

The inverse direction is the one practised on the exoplanets, and its reliability depends entirely on the estimate of the lifetime, because the abundance is measured while the lifetime is calculated.

The propagation of the uncertainty deserves an explicit calculation. Since the flux is the ratio between the abundance and the lifetime, the relative uncertainty on the flux is the sum in quadrature of those on the two terms: twenty per cent on the abundance and a factor of two on the lifetime give a factor of two on the flux, because the greater contribution dominates. The lifetime is therefore the term on which it is worth investing, and its estimate depends on the photochemical model of the atmosphere.

| Uncertainty on the abundance | Uncertainty on the lifetime | Resulting uncertainty on the flux |
|---|---|---|
| 20 per cent | 20 per cent | 28 per cent |
| 20 | factor of 2 | factor of 2 |
| factor of 2 | factor of 2 | factor of 2.8 |

The second row describes the typical situation of an exoplanet, and shows that improving the measurement of the abundance would not reduce the final uncertainty as long as the lifetime stays uncertain by a factor of two.

Teodoro Scalise notes that the calculation has a consequence for the planning of the observations. A programme that employs tens of hours to measure an abundance with a precision of ten per cent produces a flux uncertain by a factor of two, because the bottleneck lies in the photochemical model: it is therefore worth investing in the laboratory measurements of the constants of velocity, which reduce that uncertainty, instead of in additional telescope time.

## The case of a source that ceases {#cessa}

The same equation describes the decay after the cessation of a source, and the case is of interest for two reasons. The first is practical: if the biological production of a planet ceased, the gas would stay measurable for a time of the order of a few times the lifetime, so a biosignature can survive the biosphere that produced it. The second is methodological: the observed decay of a gas would supply a direct measurement of the lifetime, as the second method of the module on the balance describes.

Setting the flux to zero and starting from the steady-state value, the solution becomes a pure exponential decay, with the abundance falling to a tenth after 2.3 times the lifetime and to a hundredth after 4.6 times.

| Time elapsed | Residual fraction |
|---|---|
| $\tau$ | 0.37 |
| $2.3\,\tau$ | 0.10 |
| $4.6\,\tau$ | 0.01 |
| $6.9\,\tau$ | 0.001 |

For the methane of {{pianeta}}, with two hundred and forty years of lifetime, the four rows correspond to two hundred and forty, five hundred and fifty, one thousand one hundred and one thousand six hundred years.

The result has a consequence for the evaluation of the biosignatures that the programme reports in the reports: a detection of methane on a planet establishes that a source has operated in the last millennia, instead of today. The distinction seems academic and becomes relevant for the planets with reducing atmospheres, where the lifetimes reach thousands of years: there a biosignature could survive an extinct biosphere for a time comparable with the history of a civilisation.

| Atmosphere | Lifetime of the methane | Memory of the biosignature |
|---|---|---|
| oxidising, like the Earth | 9 years | decades |
| {{pianeta}} | 240 | millennia |
| strongly reducing | thousands of years | tens of millennia |

The third row describes the case in which the distinction between an active biosphere and an extinct one becomes inaccessible to the spectroscopy.

## Questions {#esercizi}

::: esercizio The auxiliary variable [base]
Why does the demonstration introduce the departure from the steady-state value?
>>> soluzione
Because that departure obeys a pure exponential decay, an equation whose solution is known: returning to the variable of departure the law of approach is obtained.
:::

::: esercizio The three fractions [medio]
How much time is needed to reach ninety per cent of the steady-state value?
>>> soluzione
The lifetime multiplied by the natural logarithm of ten, that is, 2.30 times the lifetime: for the methane of {{pianeta}}, with two hundred and forty years, about five hundred and fifty years are needed.
:::

::: esercizio The memory of the atmosphere [avanzato]
What does a lifetime of two hundred and forty years imply for the local measurements?
>>> soluzione
That the abundance measured reflects the mean production of about the last five hundred years instead of the current production. The departure from the steady-state value decays with the same lifetime, so a change of the flux that happened ten years ago has modified the abundance by only four per cent of the final variation, a difference lower than the uncertainty of the measurements. The atmosphere therefore works as a filter that averages the rapid variations and preserves the slow ones, and to study the recent dynamics of the mats it is necessary to measure the production on the sediments instead of the atmospheric abundance. The same property, applied to an exoplanet, implies that an abundance measured describes a mean over centuries or millennia.
:::

## Sources {#fonti}

Notebook of the basins of {{colonia}}, notebook of calculation. Book of the galaxy, chapter “Biosignatures and false positives”, section The balance of a gas.
