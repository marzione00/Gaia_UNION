---
id: m12
titolo: How much energy a metal costs
sottotitolo: An estimate from the potential, and the comparison with real consumption
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: electrolysis; Faraday's laws; Faraday constant; overpotential; Gibbs energy and electrochemistry; standard reduction potential
fonti: A. J. Bard, R. Parsons, J. Jordan, Standard Potentials in Aqueous Solution, Marcel Dekker, 1985; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 20-8; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 6C; Book of the galaxy, chapter “Oxidation, reduction and electrochemistry”, section “Faraday’s laws”
---

## The question {#domanda}

The council of {{colonia}} has to decide which metals to produce locally and which to import, and the decision requires knowing how much energy each of them costs.

The estimate is made from the standard potential, in three lines per metal, and the module carries it out for the five metals that the mine can supply.

## The theoretical sum {#teorico}

The minimum energy for depositing one mole of metal is $nFE$, where $E$ is the thermodynamic voltage of the cell and $n$ the number of electrons.

For an extraction from aqueous solution, the anode reaction is the evolution of oxygen, with a potential of plus 1.23 volts, so the cell voltage is $1.23 - E^\circ_{\text{metallo}}$.

Dividing by the molar mass one obtains the energy per kilogram:

$$\frac{W}{m} = \frac{nF(1.23 - E^\circ)}{M} .$$

| Metal | $E^\circ$ (V) | $n$ | $M$ (g/mol) | Voltage (V) | Theoretical energy (kWh/kg) |
|---|---|---|---|---|---|
| copper | +0.34 | 2 | 63.55 | 0.89 | 0.75 |
| lead | −0.13 | 2 | 207.2 | 1.36 | 0.35 |
| nickel | −0.26 | 2 | 58.69 | 1.49 | 1.36 |
| zinc | −0.76 | 2 | 65.38 | 1.99 | 1.63 |
| iron | −0.44 | 2 | 55.85 | 1.67 | 1.60 |

The column of the theoretical energy is the lower limit: no plant can do better.

## The comparison with the plant {#confronto}

The plant of {{colonia}} produces copper, zinc and nickel, and for the first two the measured consumptions are these.

| Metal | Theoretical (kWh/kg) | Plant (kWh/kg) | Ratio |
|---|---|---|---|
| copper, extraction | 0.75 | 1.52 | 2.0 |
| copper, refining | 0 | 0.25 | infinite |
| zinc, extraction | 1.63 | 3.30 | 2.0 |

The ratio of two between real and theoretical is the typical value of electrometallurgy, and it breaks down into three contributions.

The current efficiency, which is 94 per cent for copper and 89 for zinc: a part of the charge goes into parasitic reactions, above all the evolution of hydrogen at the cathode, which for zinc is the main problem because its potential is very negative.

The overpotentials, that is, the excess voltage needed for the reaction to proceed at a useful speed: for the evolution of oxygen at the anode it is between 0.4 and 0.7 volts, and it is the largest contribution.

The ohmic drop, in the electrolyte and at the contacts, which is between 0.3 and 0.6 volts.

The notebook gives the breakdown for zinc: 1.99 theoretical volts, plus 0.70 of anode overpotential, plus 0.30 of cathode overpotential, plus 0.59 ohmic, for a total of 3.58 volts, which with the current efficiency of 89 per cent gives the 3.30 kilowatt hours per kilogram measured.

## The decision {#decisione}

The comparison that the council had to make concerns the cost of transport.

Carrying a kilogram of metal from the nearest planet costs the equivalent of 4,200 kilowatt hours, and producing it locally costs between 0.25 and 3.3. The difference is three orders of magnitude, and the decision would seem obvious.

The check finds that energy is not the only cost. Producing locally requires the plant, the reagents, the staff and the handling of the residues, and those costs are spread over the quantity produced: for a metal of which the colony consumes a few kilograms a year, the depreciation of the plant exceeds the transport.

The threshold, calculated by the council, stands at around two hundred kilograms a year. Above that threshold it is best to produce, below it to import.

| Metal | Yearly consumption (kg) | Decision |
|---|---|---|
| copper | 2,400 | produce |
| zinc | 1,100 | produce |
| nickel | 310 | produce |
| lead | 140 | import |
| silver | 12 | import |

Nickel stands just above the threshold, and its production was started in the eighth year after two meetings and a recalculation. The table counts the colony’s internal consumption alone: whatever the plant produces beyond it leaves with the return cargoes.

## What the estimate neglects {#trascura}

The notebook lists three things that the sum does not contain and that the decision had to consider separately.

The availability of the ore. The lead of the mine is in the form of a sulfide mixed with zinc, so extracting it separately would require a dedicated circuit. The energy sum does not say so.

Dependence. Importing means depending on a cargo that arrives every seven months, and for critical metals the colony accepts a greater cost in exchange for autonomy.

By-products. The refining of copper produces anode slimes containing silver and gold, and their recovery changes the balance: twelve kilograms of silver a year come out of the copper plant at no additional cost, and the row of the table on silver ought to be rewritten.

Tove Lindqvist uses the last point in class as an example of an estimate that corrects itself: the sum for copper, done well, already contains the answer for the silver row.

## Questions {#esercizi}

::: esercizio The theoretical energy [medio]
Calculate the theoretical energy for depositing one kilogram of nickel, with $E^\circ = -0.26$ volts and evolution of oxygen at the anode.
>>> soluzione
The voltage is $1.23 + 0.26 = 1.49$ volts. One kilogram requires $1000/58.69 = 17.04$ moles, that is, $17.04 \times 2 \times 96{,}485 = 3.29\times10^{6}$ coulombs. The energy is $3.29\times10^{6} \times 1.49 = 4.90\times10^{6}$ joules, that is, 1.36 kilowatt hours.
:::

::: esercizio Lead comes cheap [medio]
Why does lead have the lowest theoretical energy per kilogram, although its cell voltage is greater than that of copper?
>>> soluzione
Because it has the highest molar mass: 207.2 grams per mole against the 63.55 of copper. For the same number of electrons per atom, a heavier atom carries more mass per unit of charge.
:::

::: esercizio Factorisation [avanzato]
For zinc, break down the 3.30 kilowatt hours per kilogram into their contributions.
>>> soluzione
1.99 theoretical volts, 0.70 of anode overpotential, 0.30 of cathode overpotential, 0.59 ohmic, for 3.58 volts in all; with the current efficiency of 89 per cent, this gives the measured consumption.
:::

::: esercizio The row to be rewritten [avanzato]
Why ought the silver row in the table of decisions to be rewritten?
>>> soluzione
Because silver comes out as a by-product of the anode slimes of copper refining, in a quantity equal to the yearly consumption, at no additional cost in energy. The decision to import it rests on a sum that ignores the by-product.
:::
