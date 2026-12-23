---
id: m05
titolo: Michaelis constants and turnover numbers
sottotitolo: Ten measured enzymes, and what their numbers say
tipo: dati
livello: applica
minuti: 45
luogo: sito:stazione
concetti: Michaelis-Menten equation; turnover number; catalytic efficiency; enzyme
fonti: A. Bar-Even et al., Biochemistry 50, 4402 (2011); L. Michaelis, M. L. Menten, Biochemische Zeitschrift 49, 333 (1913); Book of the galaxy, chapter “Energy, enzymes and catalysis”, section “The kinetics of Michaelis and Menten”
c-gr: g/9.81
---

The station of {{colonia}} keeps the archive of the constants measured on the enzymes that the colony uses, and the main table of that archive is the content of this module.

## The ten enzymes {#dieci}

| Enzyme | Km (mmol/L) | kcat (s⁻¹) | kcat/Km (L/(mol·s)) |
|---|---|---|---|
| catalase | 25 | 1.0×10⁷ | 4.0×10⁸ |
| carbonic anhydrase | 12 | 1.0×10⁶ | 8.3×10⁷ |
| triose phosphate isomerase | 0.47 | 4.3×10³ | 9.1×10⁶ |
| fumarase | 0.005 | 8.0×10² | 1.6×10⁸ |
| acetylcholinesterase | 0.095 | 1.4×10⁴ | 1.5×10⁸ |
| urease | 25 | 1.0×10⁴ | 4.0×10⁵ |
| chymotrypsin | 15 | 1.0×10² | 6.7×10³ |
| lysozyme | 0.006 | 0.5 | 8.3×10⁴ |
| DNA polymerase | 0.01 | 15 | 1.5×10⁶ |
| rubisco | 0.012 | 3.3 | 2.8×10⁵ |

The last column, the catalytic efficiency, covers almost five orders of magnitude, from the six thousand seven hundred litres per mole per second of chymotrypsin to the four hundred million of catalase.

## What the diffusion limit means {#diffusione}

The maximum possible value of the catalytic efficiency is fixed by the rate at which the substrate reaches the active site by diffusion.

The estimate is obtained from Smoluchowski’s formula for the frequency of the encounters between two molecules in solution:

$$k_{\text{diff}} = 4\pi (D_1 + D_2) (r_1 + r_2) N_A ,$$

with diffusion coefficients of the order of $10^{-9}$ square metres per second for a small molecule and radii of a few nanometres.

With $D_1 + D_2 = 1.1\times10^{-9}$ and $r_1 + r_2 = 3.5$ nanometres:

$$k_{\text{diff}} = 4\pi \times 1.1\times10^{-9} \times 3.5\times10^{-9} \times 6.022\times10^{23} = 2.9\times10^{7} \ \text{m}^3/(\text{mol}\cdot\text{s}) ,$$

that is, $2.9\times10^{10}$ litres per mole per second.

The value is the order of magnitude of the limit, and the best enzyme of the table, catalase, reaches a little more than one per cent of it.

The enzymes that approach the limit are called perfect catalysts, in the sense that almost every encounter with the substrate produces a reaction.

| Enzyme | Fraction of the diffusion limit |
|---|---|
| catalase | 1.4% |
| fumarase | 0.55% |
| acetylcholinesterase | 0.52% |
| triose phosphate isomerase | 0.031% |
| chymotrypsin | 2×10⁻⁵% |

The value of triose phosphate isomerase refers to the total substrate. The enzyme acts only on the free aldehyde form, a few per cent of the total, and referred to that form its efficiency rises to 2.4×10⁸, close to the first ones in the table.

The last row shows how ample the room for improvement is for most enzymes, and the literature draws an important conclusion from it: natural selection pushes towards the diffusion limit only the enzymes whose rate really limits the cell.

## Why rubisco is slow {#rubisco}

Rubisco, the enzyme that fixes carbon dioxide in photosynthesis, has a turnover number of 3.3 per second, that is, three million times smaller than that of catalase.

It is also the most abundant enzyme of the terrestrial biosphere, with an estimated mass of hundreds of millions of tonnes.

The two things are connected: since the enzyme is slow, plants have to produce enormous amounts of it to fix the carbon they need.

| Quantity | Rubisco | Catalase |
|---|---|---|
| turnover number (s⁻¹) | 3.3 | 1.0×10⁷ |
| molecules needed for 1 mol/s of product | 1.8×10²³ | 6.0×10¹⁶ |
| corresponding mass (kg) | 164 | 2.5×10⁻⁵ |

The second row is obtained by dividing Avogadro’s number by the turnover number, the third by multiplying by the molar mass of the enzyme, about 540 kilograms per mole for rubisco and 250 for catalase.

The comparison explains why the slowness of an enzyme is paid in mass, and why rubisco is the classic example of an enzyme that selection has left slow. Its slowness depends on the difficulty of distinguishing carbon dioxide from oxygen, and every increase in rate observed so far in the natural variants comes with a loss of selectivity.

## The local measurements {#locali}

The laboratory has remeasured four enzymes of the greenhouses at different temperatures, because the greenhouses work at eighteen degrees instead of at twenty-five.

| Enzyme | Km at 25 °C | Km at 18 °C | kcat at 25 °C | kcat at 18 °C |
|---|---|---|---|---|
| catalase | 25 | 22 | 1.0×10⁷ | 6.1×10⁶ |
| urease | 25 | 24 | 1.0×10⁴ | 5.8×10³ |
| invertase | 26 | 25 | 2.0×10² | 1.2×10² |
| peroxidase | 2.1 | 1.9 | 1.5×10³ | 9.0×10² |

The Michaelis constants change little, the turnover numbers fall by about forty per cent.

The difference has a thermodynamic explanation: the Michaelis constant depends on a ratio between rate constants, so the dependences on temperature partly compensate, while the turnover number depends on a single constant.

The ratio between the turnover numbers gives the activation energy of the catalytic step:

$$E_a = R \, \frac{\ln(1.0\times10^{7}/6.1\times10^{6})}{1/291 - 1/298} = 8.314 \times \frac{0.494}{8.07\times10^{-5}} = 50.9 \ \text{kJ/mol} ,$$

a typical value for an enzymatic reaction.

The practical result for the colony is that lowering the temperature of the greenhouses by seven degrees reduces the rate of the enzymatic processes by forty per cent, and this enters the balance between the cost of heating and the yield of the crops.

## Why Michaelis constants resemble physiological concentrations {#fisiologiche}

A recurring observation in the archive concerns the comparison between the Michaelis constant of an enzyme and the concentration of its substrate in the cell.

| Enzyme | Km (mmol/L) | Physiological concentration of the substrate (mmol/L) | Ratio |
|---|---|---|---|
| hexokinase | 0.05 | 0.1 | 2.0 |
| pyruvate kinase | 0.3 | 0.5 | 1.7 |
| glyceraldehyde phosphate dehydrogenase | 0.09 | 0.06 | 0.7 |
| phosphofructokinase | 0.1 | 0.2 | 2.0 |
| aldolase | 0.02 | 0.03 | 1.5 |
| median | | | 1.7 |

The ratios all lie between 0.5 and 3, that is, the physiological concentrations fall close to the Michaelis constant.

The coincidence has an evolutionary explanation that the literature considers solid.

An enzyme with a constant much larger than the concentration would work very far from saturation, so it would waste catalytic capacity: the cell would produce unused protein.

An enzyme with a much smaller constant would always work saturated, so its rate would be insensitive to the concentration of the substrate and the pathway could not be regulated.

| Regime | Consequence | Evolutionary verdict |
|---|---|---|
| Km much larger than the concentration | wasted protein | disadvantageous |
| Km close to the concentration | half of the capacity used, sensitivity still high | optimal |
| Km much smaller | permanent saturation, no regulation | disadvantageous |

The middle row is the compromise, and the sensitivity is its main reason: at a concentration equal to the constant, a variation of one per cent in the substrate produces a variation of 0.5 per cent in the rate, that is, the largest response compatible with a reasonable use of the enzyme.

Kovalenko uses this observation for a diagnostic check: when a measurement gives a Michaelis constant very far from the known physiological concentration, it is best to suspect a measurement error or a wrong substrate, before concluding that the enzyme is poorly adapted.

The laboratory has applied the criterion three times, and in two cases it found an error: once a buffer that inhibited the enzyme, once a contaminated substrate.

## Questions {#esercizi}

::: esercizio The catalytic efficiency [base]
An enzyme has a Michaelis constant of 0.2 mmol/L and a turnover number of 500 s⁻¹. What is the catalytic efficiency?
>>> soluzione
$500/2.0\times10^{-4} = 2.5\times10^{6}$ litres per mole per second.
:::

::: esercizio The mass of enzyme [medio]
How many kilograms of an enzyme with a turnover number of 10 s⁻¹ and a molar mass of 300 kg/mol are needed to produce one mole of product per second?
>>> soluzione
$6.022\times10^{23}/10 = 6.0\times10^{22}$ molecules are needed, that is, 0.10 moles, so 30 kilograms.
:::

::: esercizio The compromise of rubisco [avanzato]
Why has natural selection not made rubisco fast, if its slowness costs plants an enormous mass of protein?
>>> soluzione
Because the rate and the selectivity depend on the same step of the mechanism. Rubisco has to distinguish carbon dioxide from oxygen, two molecules of similar size, and it does so by stabilising a transition state that resembles the product of the reaction with carbon dioxide: the more this state is stabilised, the more selective the enzyme is and the more slowly it releases the product.
:::
