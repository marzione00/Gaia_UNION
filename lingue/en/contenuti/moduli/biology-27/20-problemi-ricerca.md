---
id: m20
titolo: Problems on the search for life
sottotitolo: Fourteen exercises on doses, decays and levels of confidence
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: absorbed dose; decimal reduction dose; lifetime of a gas; potential biosignature; confidence scale; organic molecules
fonti: register of the traces of {{colonia}}, collection of exercises; Book of the galaxy, chapter “Searching for life on Mars”, section Exercises
c-albp: 100*albedo
c-fluxp: 100*flux
---

The wreck of the first module of descent, dismantled and readapted, houses the room in which the sessions of exercises take place.

## Constants and data {#costanti}

| Quantity | Value |
|---|---|
| absorbed dose at the surface on Mars | 0.21 milligrays a day |
| equivalent dose | 0.64 millisieverts a day |
| absorbed dose at the surface on {{pianeta}} | 0.41 milligrays a day |
| lifetime of the Martian methane | 300 years |
| background of methane at Gale | 0.41 parts per billion |
| orbital limit of 2021 | 0.02 parts per billion |
| methane in the terrestrial atmosphere | almost 2,000 parts per billion |

The third row is about double the first, because {{pianeta}} is devoid of atmosphere while Mars preserves six millibars of it.

| Decimal dose | Value |
|---|---|
| common bacterium | about 0.3 kilograys |
| bacterial spores | about 2 kilograys |
| *Deinococcus radiodurans* | about 10 kilograys |

The third row is the highest value known among the organisms studied, and it holds for a population that does not repair the damage.

| Class of molecules | Dose that degrades half of them |
|---|---|
| free amino acids | from 0.1 to 1 megagray |
| fatty acids | from 1 to 10 |
| aromatic hydrocarbons | from 10 to 100 |

This table serves in the exercises on the preservation, and the register of the traces recalls that the values have an uncertainty of an order of magnitude.

## Method {#metodo}

| Step | Content |
|---|---|
| to identify the quantity required | with its unit |
| to distinguish absorbed dose from equivalent dose | grays or else sieverts |
| to verify the time of reference | age of the rock or else age of exposure |
| to choose the relation | decay, accumulation of dose, decimal reduction |
| to compare with the value measured | where the table reports it |

The third step is the one that decides the greater part of the problems of preservation, and skipping it produces results wrong by orders of magnitude.

## Recurring mistakes {#errori}

| Error | Effect |
|---|---|
| to use the age of the rock instead of the age of exposure | dose overestimated by tens of times |
| to confuse grays and sieverts | error of a factor of three |
| to use the time of halving in place of the lifetime | error of thirty per cent |
| to add up clues with the same alternative explanation | conclusion not supported |

The last row concerns the reasoning instead of the calculation, and the register of the traces includes it because it appears in the tests as in the published works.

## The relations to remember {#relazioni}

| Relation | Expression |
|---|---|
| decay of a gas | $c(t)=c_0\mathrm e^{-t/\tau}$ |
| time of halving | $t_{1/2}=\tau\ln 2$ |
| stationary value with a source | $c_\infty=S\tau$ |
| dose accumulated | daily dose times number of days |
| reduction of a population | a factor of ten for every decimal dose |
| decomposition of the perchlorate | $\mathrm{ClO_4^-}\to\mathrm{Cl^-}+2\,\mathrm{O_2}$ |

The third row serves in the problems on the sources, and the fifth in those on the dormant organisms.

| Quantity | Useful conversion |
|---|---|
| one year | 365 days |
| one megagray | one million grays |
| one kilogray | one thousand grays |
| one part per billion | $10^{-9}$ by volume |

The last row is the convention adopted for the methane, and the register of the traces recalls that for the organic content of the rocks parts per million by mass are used instead.

## Exercises {#esercizi}

::: esercizio The annual dose on Mars [base]
Calculate the annual absorbed dose at the surface of Mars.
>>> soluzione
$0.21\cdot365=77$ milligrays a year.
:::

::: esercizio The annual equivalent dose [base]
Calculate the annual equivalent dose at the surface of Mars.
>>> soluzione
$0.64\cdot365=234$ millisieverts a year, about a hundred times the mean natural dose on the Earth.
:::

::: esercizio The ratio between the two planets [base]
By how much does the surface dose of {{pianeta}} exceed the Martian one?
>>> soluzione
$0.41/0.21=1.95$ times.
:::

::: esercizio The residual methane [base]
Calculate how much remains of 10 parts per billion of methane after 300 years.
>>> soluzione
$10\cdot\mathrm e^{-1}=3.68$ parts per billion.
:::

::: esercizio The halving time [base]
Calculate the time of halving of the Martian methane.
>>> soluzione
$t_{1/2}=300\cdot\ln2=208$ years.
:::

::: esercizio The reduction of the spores [medio]
In how much time is a population of spores reduced a hundredfold at the surface of Mars?
>>> soluzione
Two decimal doses are needed, that is, 4 kilograys: $4000/0.00021=1.9\times10^{7}$ days, about 52,000 years.
:::

::: esercizio The dose at two metres [medio]
Calculate the dose accumulated in a hundred million years at two metres of depth, where the residual dose is worth eleven per cent of the surface one.
>>> soluzione
$0.21\cdot0.11=0.023$ milligrays a day, so $0.023\times10^{-3}\cdot3.65\times10^{10}=8.4\times10^{5}$ grays, that is, 0.84 megagrays.
:::

::: esercizio The case of Cumberland [medio]
Calculate the dose accumulated by Cumberland in its age of exposure and compare it with that of three billion years.
>>> soluzione
In 78 million years: $0.21\times10^{-3}\cdot365\cdot7.8\times10^{7}=6.0\times10^{6}$ grays, that is, 6.0 megagrays. In three billion years they would be 230 megagrays, that is, thirty-eight times as much.
:::

::: esercizio The factor of stratification [medio]
Calculate the ratio between the background measured by Curiosity and the orbital limit of 2021.
>>> soluzione
$0.41/0.02=20.5$: a model has to produce a stratification of this factor between the air near the ground at night and the mean of the column.
:::

::: esercizio The comparison with the Earth [medio]
How many times is the terrestrial atmosphere richer in methane than the Martian orbital limit?
>>> soluzione
$2000/0.02=100{,}000$ times.
:::

::: esercizio The depth needed [avanzato]
To what depth is it necessary to descend in order to preserve free amino acids for a billion years on Mars?
>>> soluzione
In a billion years the surface dose is worth $0.21\times10^{-3}\cdot365\cdot10^{9}=7.7\times10^{7}$ grays, that is, 77 megagrays. The free amino acids degrade between 0.1 and 1 megagray, so a reduction of at least seventy-seven times is needed in the most favourable case and of seven hundred and seventy in the unfavourable one. With the residual dose of one per cent at five metres 0.77 megagrays accumulate, at the limit of the favourable case; for the unfavourable case it would be necessary to descend further, where no foreseen drill arrives. The conclusion is that the free amino acids stay an unrealistic target over geological times, and for this reason fragments of macromolecular organic matter are looked for instead, which resists beyond a hundred megagrays.
:::

::: esercizio Why the heating is a problem [avanzato]
Why can analysing a Martian sample by heating it produce a false negative?
>>> soluzione
Because the soil contains from 0.4 to 0.6 per cent by mass of perchlorates, which at a few hundred degrees decompose according to $\mathrm{ClO_4^-}\to\mathrm{Cl^-}+2\,\mathrm{O_2}$, liberating two moles of oxygen per mole of salt. At those temperatures the oxygen oxidises the organic molecules to dioxide of carbon, which the instrument records as an inorganic gas. The experiment of 2010 with soil of Atacama and one per cent of perchlorate showed that almost all the organic matter burns, leaving chloromethane and dichloromethane. In the local tests on {{pianeta}}, where the organic content is known by cold extraction, after the heating between seven and eleven per cent of it is found again: the negative result can therefore be produced by the procedure instead of by the sample.
:::

::: esercizio The independence of the signals [avanzato]
Why do vivianite and greigite count as a single clue?
>>> soluzione
Because both are products of the same reduction. The organic matter of the rock gives up electrons, the ferric iron of the red minerals is reduced to ferrous iron and precipitates with the phosphate as vivianite, the dissolved sulphate is reduced to sulphide and precipitates with the iron as greigite. A single explanation, biological or else abiotic, accounts for both: accepting it explains them together, excluding it eliminates them together. In order to rise to the fifth level of the confidence scale a signal would be needed that depends on a different mechanism, for example a distribution of the lengths of the chains of the fatty acids with a prevalence of the even number of atoms of carbon, which the abiotic chemistry does not produce.
:::

::: esercizio Designing the missing control [avanzato]
Which experiment would distinguish the chemistry from the biology in the labelled release today?
>>> soluzione
An experiment based on the reproduction instead of on the sensitivity to the heat. After the first injection a fraction of the treated soil would be taken and transferred into a chamber with sterile soil and new labelled nutrients: a population that had grown would produce a full signal in the new chamber, while an oxidant diluted in the transfer would produce one proportional to the fraction transferred, that is, far smaller. The direct measurement of the hypochlorite and of the perchlorate in the sample would in addition be needed, absent in 1976, and a chamber of control kept at Martian temperature instead of at ambient temperature, because the four original controls varied only the temperature and none of them separated the two hypotheses.
:::

## Sources {#fonti}

Register of the traces of {{colonia}}, collection of exercises of the sixth season. Book of the galaxy, chapter “Searching for life on Mars”, section Exercises.
