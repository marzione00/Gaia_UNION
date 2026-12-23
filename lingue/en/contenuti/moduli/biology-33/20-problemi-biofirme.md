---
id: m20
titolo: Problems on biosignatures
sottotitolo: Balances, lifetimes, disequilibria and probabilities
tipo: problemi
livello: applica
minuti: 65
luogo: sito:relitto
concetti: steady-state balance; lifetime; available Gibbs energy; Bayes' theorem; likelihood ratio
fonti: notebook of the basins of {{colonia}}, collection of problems; Book of the galaxy, chapter “Biosignatures and false positives”, section Exercises
c-gr: g/9.81
c-albp: 100*albedo
c-co2p: 100*co2
---

The wreck of the first transport vehicle, left on the edge of the crater as a store, houses the exercise sessions of the programme.

## The data {#dati}

| Quantity | Value |
|---|---|
| terrestrial methane | 1.95 parts per million, lifetime 9.1 years |
| terrestrial nitrous oxide | 0.339 parts per million, lifetime 116 years |
| mass of the terrestrial atmosphere | $5.1\times10^{18}$ kilograms |
| molar mass of the methane | 16 grams per mole |
| mean molar mass of the terrestrial air | 29 grams per mole |

The five rows serve in the problems on the terrestrial case.

| Quantity of {{pianeta}} | Value |
|---|---|
| pressure at the ground | {{pBar|4}} bar |
| gravity | {{g|2}} metres per second squared |
| radius | {{R|0}} kilometres |
| mean molar mass | 41.8 grams per mole |
| methane | 12 parts per million, lifetime 240 years |
| monoxide of carbon | 0.9 parts per million |

The six rows serve in the problems on the local case.

## Warnings {#avvertenze}

The solutions of this collection stop at two significant figures. The abundances are understood as molar fractions. In the problems on the probabilities the form of the theorem of Bayes in ratios is used, that is, the posterior ratio equal to the prior ratio multiplied by the ratio of likelihood.

## How to set up the problems {#impostazione}

The problems of this section belong to three families. The first concerns the balance of the gases, and is solved with a single relation, that is, the flux equal to the ratio between abundance and lifetime. The most frequent error consists in confusing the units: the abundance is a molar fraction, the flux is expressed in molar fraction a year, and the conversion into mass requires multiplication by the number of moles of the atmosphere and by the molar mass of the gas. The check consists in verifying that the flux in mass turns out to be of the order of tens or hundreds of millions of tonnes a year, typical values for a biological gas on a rocky planet.

The second family concerns the atmospheric masses, and is solved with the mass per unit of area, that is, the ratio between pressure and gravity, multiplied by the surface of the planet. The check consists in comparing the result with the mass of the terrestrial atmosphere, five times ten to the eighteenth kilograms: an atmosphere of 0.32 bar on a planet that is slightly larger has to turn out to be a fraction of it.

The third family concerns the probabilities, and is solved with the theorem of Bayes in the form of ratios. The passage from probability to ratio and back is the principal source of errors: the ratio is the probability divided by its complement, and the probability is the ratio divided by the ratio plus one. The check consists in verifying that the probabilities stay between zero and one and that a unit ratio of likelihood leaves the probability unchanged.

| Family | Principal relation | Control |
|---|---|---|
| balance of the gases | flux equal to abundance divided by lifetime | flux in mass of the order expected |
| atmospheric masses | pressure divided by gravity times the surface | comparison with the terrestrial mass |
| probabilities | theorem of Bayes in ratios | probability between zero and one |

One recommendation holds for all three: the abundances are expressed in parts per million and the lifetimes in years, and it is worth keeping those units to the end, converting into mass only in the last step.

## Problems {#esercizi}

::: esercizio The terrestrial flux [base]
Calculate the flux necessary to maintain the terrestrial methane, in parts per million a year.
>>> soluzione
$F=c/\tau=1.95/9.1=0.21$ parts per million a year.
:::

::: esercizio The local flux [base]
Calculate the flux necessary to maintain the methane of {{pianeta}}.
>>> soluzione
$F=12/240=0.050$ parts per million a year, that is, four times less than the terrestrial value.
:::

::: esercizio Nitrous oxide [base]
Calculate the flux necessary for the terrestrial nitrous oxide, in parts per billion a year.
>>> soluzione
$F=0.339/116=0.0029$ parts per million a year, that is, 2.9 parts per billion a year.
:::

::: esercizio The response time [base]
After how much time does the abundance reach ninety per cent of the steady-state value, for the local methane?
>>> soluzione
$\tau\ln 10=240\cdot 2.30=552$ years.
:::

::: esercizio The mass of the local atmosphere [medio]
Calculate the mass of the atmosphere of {{pianeta}}.
>>> soluzione
The mass per unit of area is worth $p/g=32{,}137/10.72=2998$ kilograms per square metre; multiplying by the surface $4\pi R^2=6.09\times10^{14}$ square metres one obtains $1.83\times10^{18}$ kilograms.
:::

::: esercizio The mass of methane [medio]
Calculate the mass of methane present in the atmosphere of {{pianeta}}.
>>> soluzione
The moles of atmosphere are worth $1.83\times10^{18}/0.0418=4.37\times10^{19}$; twelve parts per million give $5.24\times10^{14}$ moles, that is, $8.4\times10^{12}$ kilograms, equal to 8,400 million tonnes.
:::

::: esercizio The flux in mass [medio]
Convert the local flux into millions of tonnes a year.
>>> soluzione
Dividing the mass of methane by the lifetime one obtains $8.4\times10^{12}/240=3.5\times10^{10}$ kilograms a year, that is, about 35 million tonnes.
:::

::: esercizio The comparison of the fluxes [medio]
How many times does the terrestrial flux exceed the local one, in mass?
>>> soluzione
About eighteen times: six hundred million tonnes a year against thirty-four, despite the local abundance being six times greater.
:::

::: esercizio The disequilibrium of the terrestrial methane [medio]
Estimate the contribution of the pair methane and oxygen to the terrestrial disequilibrium, per mole of atmosphere.
>>> soluzione
The energy released is worth about 818 kilojoules per mole of methane, and the methane is present at two parts per million: the contribution is worth $818{,}000\cdot 2\times10^{-6}=1.6$ joules per mole of atmosphere.
:::

::: esercizio A single indication [avanzato]
Starting from a prior probability of one per cent, how far does it rise with an indication of a ratio of likelihood of ten?
>>> soluzione
The prior ratio is worth $0.01/0.99=0.0101$; multiplied by ten it gives 0.101, whence a probability of $0.101/1.101=0.092$, that is, about nine per cent.
:::

::: esercizio Two independent indications [avanzato]
Repeat the calculation with two independent indications of a ratio of ten each.
>>> soluzione
The ratios multiply, so the overall ratio is worth one hundred: $0.0101\cdot 100=1.01$, whence a probability of $1.01/2.01=0.50$, that is, about fifty per cent.
:::

::: esercizio How many indications are needed [avanzato]
How many independent indications of a ratio of ten are needed to reach ninety per cent, starting from one per cent?
>>> soluzione
A posterior ratio of $0.9/0.1=9$ is needed, and therefore an overall ratio of likelihood of $9/0.0101=891$: three indications give a thousand, so three suffice, which bring the probability to ninety-one per cent.
:::

::: esercizio The consumption of the monoxide of carbon [avanzato]
If the photochemical production of monoxide of carbon is worth 0.15 parts per million a year and the abundance is 0.9, which lifetime follows from this, and what does it imply?
>>> soluzione
$\tau=c/F=0.9/0.15=6$ years. The purely chemical lifetime estimated exceeds three hundred years, so the value deduced is more than fifty times smaller: the destruction happens by a route that the atmospheric chemistry does not supply, and the measurements on the sediments attribute it to the microbial consumption. The low abundance of a gas produced continuously therefore constitutes an indication favourable to life, contrary to what the intuition would suggest.
:::

## Sources {#fonti}

Notebook of the basins of {{colonia}}, collection of problems. Book of the galaxy, chapter “Biosignatures and false positives”, section Exercises.
