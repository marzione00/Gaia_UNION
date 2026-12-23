---
id: m05
titolo: Copying in the ice
sottotitolo: Yields, lengths and accuracy measured in the brine veins
tipo: dati
livello: applica
minuti: 45
luogo: sito:stazione
concetti: template copying; activated nucleotides; copying accuracy; polymerase ribozyme
fonti: J. Attwater et al., Nature Chemistry 5, 1011 (2013); L. E. Orgel, Critical Reviews in Biochemistry and Molecular Biology 39, 99 (2004); Surveys of the RNA programme of the colony, seasons 1-4
c-gr: g/9.81
c-co2p: 100*co2
---

The station of {{colonia}} keeps the archive of the copying tests, sorted by temperature, composition of the template and state of the water.

Four seasons have produced two hundred and forty tests with the same protocol.

## Why ice {#perche}

When a brine freezes, the ice excludes the solutes, which collect in veins of liquid between the crystals.

| Quantity | In solution at 20 °C | In the veins at −15 °C |
|---|---|---|
| available volume | 100% | 0.9% |
| concentration of the monomers | 1 mmol/L | 110 mmol/L |
| concentration of the template | 1 µmol/L | 110 µmol/L |
| rate of addition per monomer | reference | 60 times lower |
| rate of hydrolysis of the template | reference | 800 times lower |
| ratio between synthesis and hydrolysis | reference | 13 times higher |

The last row is the reason for the interest: cold slows everything down, and it slows hydrolysis much more than synthesis, so the balance improves.

On {{pianeta}} those conditions exist at the surface. With a pressure of {{pBar|3}} bar and a global mean temperature of {{Tc|1}} degrees, which at the latitude of the polygonal plains drops to fourteen below zero, the ice passes every day from freezing to partial thaw, and the brine veins form and close again.

## The copying tests {#prove}

| Condition | Template | Mean length copied | Accuracy |
|---|---|---|---|
| solution, 20 °C | poly-C | 14 | 0.97 |
| solution, 20 °C | mixed | 5 | 0.89 |
| solution, 0 °C | mixed | 7 | 0.93 |
| ice, −7 °C | mixed | 19 | 0.96 |
| ice, −15 °C | mixed | 28 | 0.975 |
| ice, −25 °C | mixed | 31 | 0.978 |
| local ice, −18 °C | mixed | 26 | 0.974 |

The first row reproduces Orgel’s classic result: on a template of cytosines alone copying works well even in solution.

The second shows the collapse on mixed templates, and the rows of the ice show the recovery.

The overall gain, from the second to the sixth row, is a factor of six in length and nine percentage points in accuracy.

The seventh row, obtained with brine taken from the polygonal plains and used without any preparation in the laboratory, coincides with the fifth within the uncertainty, and this is the result that justifies the local programme.

## Why cold improves accuracy {#precisione}

Accuracy depends on the difference in stability between a correct pair and a wrong one.

| Pair | Pairing energy (kJ/mol) | At −15 °C, ratio to the correct one |
|---|---|---|
| G with C, correct | −13.0 | 1 |
| A with U, correct | −8.4 | 1 |
| G with U, wobble | −5.2 | 2.6×10⁻² |
| G with A, wrong | −2.1 | 6.2×10⁻³ |
| C with U, wrong | −1.8 | 5.4×10⁻³ |

The ratios in the third column are calculated from the Boltzmann factor on the energy difference, and at a lower temperature those differences weigh more.

$$\frac{K_{\text{wrong}}}{K_{\text{correct}}} = e^{-\Delta\Delta G/(RT)}$$

For the pair between guanine and adenine, with a difference of 10.9 kilojoules per mole, the ratio goes from $1.1\times10^{-2}$ at twenty degrees to $6.2\times10^{-3}$ at minus fifteen.

The improvement is modest on the single pairing and accumulates along the chain: with twenty nucleotides, if the accuracy rises from 0.97 to 0.975, the probability of an exact copy goes from 54 to 60 per cent.

## The limit that remains {#limite}

The lengths copied remain a few dozen nucleotides, and a ribozyme able to copy requires at least seventy.

| Length required | Function | Reached in the ice |
|---|---|---|
| 12-15 | minimal aptamer | yes |
| 30 | hammerhead | yes |
| 70 | pair of ribozymes that copy each other | not yet |
| 90 | core of the class I ligase | no |
| 200 | polymerase ribozyme | no |

The first two rows are reached, the third is still a factor of two away, the last two remain out of reach.

The register of the copies notes that ice has moved the boundary from five to thirty nucleotides, and that the next leap requires a catalyst, since better conditions alone will not make it.

## The dependence on temperature {#arrhenius}

The series of measurements at different temperatures makes it possible to derive the activation energy of the copying.

| Temperature | Rate measured | Ratio to the value at 4 °C |
|---|---|---|
| +4 °C | 2.40 nucleotides per day | 1.0 |
| −5 °C | 0.82 | 2.9 |
| −15 °C | 0.23 | 10.4 |
| −19 °C | 0.13 | 18.5 |
| −22 °C | 0.086 | 27.9 |

The fit of the data to the Arrhenius law

$$k = A \exp\!\left(-\frac{E_a}{RT}\right)$$

is made by plotting the logarithm of the rate against the inverse of the absolute temperature, where the points lie on a straight line whose slope is minus the activation energy divided by the gas constant.

From the extreme pair, that is, from +4 and −19 degrees, one obtains

$$E_a = \frac{R \ln(18.5)}{1/254.15 - 1/277.15} = 74\ \text{kJ/mol}$$

The value is consistent with the one expected for a nucleophilic substitution on an activated phosphate, which the literature places between sixty and ninety kilojoules per mole.

The straight line has a practical implication: between minus fifteen and minus twelve degrees the rate grows by half, so moving the samples up by three degrees would be worth as much as extending the exposure by half.

The price is the liquid fraction, which at minus twelve degrees rises to one point two per cent and dilutes the reagents by a quarter with respect to minus fifteen.

The balance between the two effects is the content of the first recommendation in the season report, and the laboratory settled it in favour of the higher temperature because the rate depends on temperature exponentially while the concentration depends on it almost linearly.

## Questions {#esercizi}

::: esercizio The concentration factor [base]
If the liquid volume shrinks to 0.3 per cent, as happens at twenty-two degrees below zero, by how much does the concentration of the solutes grow?
>>> soluzione
By a factor $100/0.3 = 333$, so a solution at one millimole per litre reaches about 330 millimoles per litre.
:::

::: esercizio The balance of cold [medio]
Why does cold improve the ratio between synthesis and hydrolysis, if it slows both down?
>>> soluzione
Because it slows them down to different extents: synthesis by sixty times and hydrolysis by eight hundred, so the ratio improves thirteen times. The difference comes from the activation energies, higher for hydrolysis.
:::

::: esercizio The missing jump [avanzato]
Ice takes copying from five to thirty nucleotides, and a ribozyme requires ninety. Why are better conditions not enough?
>>> soluzione
Because the length limit in uncatalysed copying depends on two factors that the conditions do not touch. The first is processivity: every addition is an independent event, so the probability of reaching ninety nucleotides is the product of ninety probabilities, and even with a yield of ninety-seven per cent per step the overall figure is six per cent. The second is error: with accuracy 0.975 only one copy of ninety nucleotides in ten is exact, and improving the accuracy requires a catalyst.
:::
