---
id: m05
titolo: The tests of the reactor of the probe
sottotitolo: Five tests of a small Sabatier reactor mounted on an automatic probe on {{pianeta}}, with different ratios between hydrogen and carbon dioxide, read as a set of data: the limiting reactant that changes, the yield, the balances of carbon and hydrogen
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: limiting reactant and excess reactant; theoretical yield and percentage yield; conservation of mass; stoichiometric ratios between moles; extent of reaction
fonti: J. A. Hoffman et al., Mars Oxygen ISRU Experiment (MOXIE): preparing for human Mars exploration, Science Advances 8 (2022) eabp8636; P. Sabatier, J.-B. Senderens, Nouvelles synthèses du méthane, Comptes rendus de l’Académie des sciences 134 (1902) 514-516; Book of the galaxy, chapter “Stoichiometry and limiting reactant”, sections “The limiting reactant” and “The extent of a reaction”
c-chday: 9.5e-3*60*dayH*16.04
---
## The data {#dati}

Before building the colony’s large reactor, the founders of {{colonia}} set down on {{pianeta}} an automatic probe with a miniature Sabatier reactor, to verify that the planet’s air could become methane. On Mars, from 2021 onwards, a similar instrument, MOXIE, on board the Perseverance rover, had produced oxygen from the carbon dioxide of the planet’s air. The probe is still in its place, and the reactor’s register preserves its first five tests. In each of them the reactor received ten millimoles a minute of carbon dioxide and a different amount of hydrogen.

| Test | $\mathrm{H_2}$ in | $\mathrm{CO_2}$ in | $\mathrm{CH_4}$ out | $\mathrm{H_2}$ out | $\mathrm{CO_2}$ out |
|---|---|---|---|---|---|
| 1 | 20 | 10 | 4.8 | 0.8 | 5.2 |
| 2 | 30 | 10 | 7.2 | 1.2 | 2.8 |
| 3 | 40 | 10 | 9.5 | 2.0 | 0.5 |
| 4 | 50 | 10 | 9.8 | 10.8 | 0.2 |
| 5 | 60 | 10 | 9.9 | 20.4 | 0.1 |

All the values are in millimoles per minute. The reaction is $\mathrm{CO_2 + 4\,H_2 \rightarrow CH_4 + 2\,H_2O}$; the water produced is condensed and weighed separately.

## First observation: the limiting reactant changes {#limitante}

Dividing the moles at the inlet by the coefficients, in the first two tests hydrogen gives 5 and 7.5, carbon dioxide 10: the limiting reactant is hydrogen. In the third test the two numbers coincide, 10 and 10: the reactants are in the exact ratio of the equation, four to one. In the last two hydrogen gives 12.5 and 15: the limiting reactant becomes carbon dioxide. The methane at the outlet follows the same logic: it grows almost in proportion to the hydrogen in the first tests, and stops close to ten in the last ones, because there is no more carbon dioxide to transform.

## Second observation: the yield {#resa}

The theoretical yield of methane is the smaller number among the moles divided by the coefficients: 5, 7.5, 10, 10 and 10. The yields measured are therefore 96, 96, 95, 98 and 99 per cent. In the tests with one reactant in large excess the yield is higher: the excess pushes the equilibrium towards the products and leaves less of the limiting reactant unreacted. In the third test, with the reactants in the exact proportion, a little of both is left, because the reaction reaches equilibrium before consuming them completely.

## Third observation: the balances {#bilanci}

Carbon enters only as carbon dioxide, ten millimoles a minute, and leaves as methane and as unreacted carbon dioxide. In every test the sum agrees: $4.8 + 5.2 = 10$, $7.2 + 2.8 = 10$, and so on. Hydrogen agrees too: in the first test 20 millimoles of $\mathrm{H_2}$ go in, 0.8 come out as hydrogen, $2 \times 4.8 = 9.6$ in the methane, which has four hydrogen atoms, that is, two molecules of $\mathrm{H_2}$ for every methane, and $2 \times 4.8 = 9.6$ in the water; in all 20. Balances by element are the safest check on the data of a reactor: a difference would indicate a leak or a side reaction, for example the formation of carbon monoxide.

## Fourth observation: what is worth doing {#scelta}

The technicians of the first expedition had to choose the working ratio of the large reactor. With little hydrogen, a lot of carbon dioxide comes out without having reacted; that gas, though, is free, and it is enough to draw it in from the air. With a lot of hydrogen, the methane is almost all that is possible, but the excess hydrogen, expensive to produce, has to be separated and recirculated. The choice fell on a ratio just below four to one, with hydrogen as the limiting reactant and a small excess of carbon dioxide, which the colony still uses today.

## Fifth observation: from the probe to the colony {#scala}

In the third test, the closest to the ratio of the equation, the probe produced 9.5 millimoles of methane a minute. In a terrestrial day of 1440 minutes that is 13.7 moles, about 219 grams of methane, and 27.4 moles of water, about 493 grams. The day of {{pianeta}} lasts about {{dayH|0}} hours: in one of the planet’s days the probe therefore produced about {{chday|0}} grams of methane. The founders used these numbers to size the large reactor of {{colonia}}.

The water produced, split by the electrolyser, gives back only half the hydrogen consumed and releases oxygen. From the water of one terrestrial day of the probe, 27.4 moles, 13.7 moles of oxygen are obtained, about 438 grams: a little more than half of what a person breathes in a day. The other half of the hydrogen stays bound in the methane, two moles for every mole, and this is why the colony’s cycle needs water taken from the planet’s reserves. The probe would have taken more than twelve terrestrial years to fill a one-tonne tank with methane; a reactor a thousand times larger fills it in less than five days. Between the experiment and the plant the moles involved change by a factor of a thousand; the mole ratios, written in the equation, stay the same.

## Questions {#esercizi}

::: esercizio A sixth test [medio]
In a sixth test 35 millimoles a minute of hydrogen and 10 of carbon dioxide go in, and the yield is 96 per cent. How much methane, hydrogen and carbon dioxide come out?
>>> soluzione
The limiting reactant is hydrogen, $35/4 = 8.75$; the methane is $0.96 \times 8.75 = 8.4$. $4 \times 8.4 = 33.6$ millimoles of hydrogen are consumed, 1.4 come out; 8.4 of carbon dioxide are consumed, 1.6 come out.
:::

::: esercizio The water of the third test [medio]
How many grams of water a minute does the reactor produce in the third test?
>>> soluzione
$2 \times 9.5 = 19$ millimoles a minute, that is, $0.019 \times 18.02 \approx 0.34$ grams a minute.
:::

::: esercizio One day of the probe [medio]
How much carbon dioxide does the probe consume in a terrestrial day, under the conditions of the third test?
>>> soluzione
10 millimoles a minute go in and 0.5 come out: 9.5 react, that is, 13.7 moles a day, about 602 grams.
:::
