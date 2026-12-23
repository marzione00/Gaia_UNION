---
id: m17
titolo: Report on the enzymes of the colony
sottotitolo: Four seasons of measurements on greenhouses, plants and chimneys
tipo: relazione
livello: approfondisci
minuti: 45
luogo: sito:sonda
concetti: Michaelis-Menten equation; turnover number; denaturation; mineral catalysts; catalytic efficiency
fonti: Annual report of the enzymology laboratory, seasons 1-4; A. Bar-Even et al., Biochemistry 50, 4402 (2011); Book of the galaxy, chapter “Energy, enzymes and catalysis”, sections “The kinetics of Michaelis and Menten” and “Temperature, pH and inhibitors”
c-gr: g/9.81
---

The probe station houses the archive of the laboratory and the room in which the annual report is discussed.

The report of the fourth season is the document that this module goes through, section by section.

## The database {#base}

| Quantity | Value |
|---|---|
| enzymes characterised | 23 |
| kinetic runs measured | 740 |
| conditions per enzyme | up to 12 |
| mineral samples tested | 96 |
| typical uncertainty on kcat | 6% |
| typical uncertainty on Km | 11% |

The uncertainty on the Michaelis constant is almost twice that on the turnover number, and the report explains the reason: the constant is obtained from the curvature of the curve, which depends on the points at low concentration, that is, on the least accurate ones.

## The enzymes of the greenhouses {#serre}

| Enzyme | Source | Km (mmol/L) | kcat (s⁻¹) | Use in the colony |
|---|---|---|---|---|
| catalase | potato | 22 | 6.1×10⁶ | breakdown of the peroxide in the circuits |
| urease | broad bean seeds | 24 | 5.8×10³ | recovery of nitrogen from urine |
| invertase | yeast | 25 | 1.2×10² | production of syrups |
| peroxidase | horseradish | 1.9 | 9.0×10² | colorimetric analyses |
| amylase | germinated barley | 1.2 | 3.0×10² | production of malt |
| protease | papaya | 0.8 | 15 | treatment of protein waste |

The second row has the most important use: the recovery of nitrogen from urine through the hydrolysis of urea closes a cycle that would otherwise require the import of fertilisers.

The report gives the balance: the plant treats 46 litres per day and recovers 0.35 kilograms of nitrogen, that is, about seventy per cent of what is excreted.

## The temperature of the greenhouses {#temperatura}

The greenhouses work at eighteen degrees to save heating, and the report quantifies the cost of that choice.

| Enzyme | kcat at 25 °C | kcat at 18 °C | Ratio |
|---|---|---|---|
| catalase | 1.0×10⁷ | 6.1×10⁶ | 0.61 |
| urease | 1.0×10⁴ | 5.8×10³ | 0.58 |
| invertase | 2.0×10² | 1.2×10² | 0.60 |
| peroxidase | 1.5×10³ | 9.0×10² | 0.60 |

The four ratios coincide within three per cent, and this indicates similar activation energies, around fifty kilojoules per mole.

The practical consequence is that the whole set of enzymes of the greenhouses works at sixty per cent of its rate at twenty-five degrees, and that recovering that forty per cent would cost about nine kilowatts of additional heating.

The report recommends keeping the eighteen degrees, because the bottleneck of the colony lies in the cultivable area and in the light, instead of in the enzymatic processes.

## The mineral catalysts {#minerali}

| Material | Products | Formate yield (µmol/g) | Ea (kJ/mol) |
|---|---|---|---|
| purified awaruite | formate, acetate, pyruvate | 410 | 58 |
| chimney 3, inner wall | the same | 142 | 61 |
| chimney 7, inner wall | the same | 118 | 60 |
| purified magnetite | formate, traces of acetate | 61 | 66 |
| purified pyrrhotite | formate | 28 | 71 |
| quartz | none | below the threshold | none |

The activation energies grow as the yield falls, from 58 to 71 kilojoules per mole, and the correlation is expected: the yield in sixteen hours depends on the rate, and the rate on the barrier.

The quantitative comparison is made with the ratios.

$$\frac{r_{\text{awaruite}}}{r_{\text{pyrrhotite}}} = \frac{410}{28} = 14.6 ,$$

while the difference in barrier of 13 kilojoules per mole predicts, at a hundred degrees,

$$e^{13{,}000/(8.314 \times 373)} = 66 .$$

The two numbers differ by a factor of 4.5, and the report interprets the gap as an effect of the density of active sites: awaruite is a compact alloy with little surface per gram, pyrrhotite is porous and exposes four or five times more of them.

## The recommendations {#raccomandazioni}

The report closes with four recommendations, listed in decreasing order of priority.

**First.** Repeat the tests on the minerals in a flow reactor, because in nature the products are carried away.

**Second.** Measure the density of active sites by adsorption of carbon monoxide, to separate the effect of the barrier from that of the number of sites.

**Third.** Characterise the insoluble organic fraction of the products, which in the balance amounts to 1.3 per cent of the carbon and remains unknown.

**Fourth.** Extend the archive of enzymes to those of the waste, because the treatment is the least efficient process of the colony.

The notebook of barriers notes that the first two are already funded, the third requires an instrument that is missing, the fourth is a matter of time.

## The balance of the nitrogen recovery plant {#azoto}

The report devotes a section to the plant that urease feeds, because it is the most important enzymatic application of the colony.

| Item | Daily value |
|---|---|
| urine treated | 46 L |
| urea contained | 0.92 kg |
| corresponding nitrogen | 0.43 kg |
| conversion of the urea | 84% |
| nitrogen recovered as ammonium | 0.35 kg |
| nitrogen lost as gaseous ammonia | 0.01 kg |
| urease consumed by regeneration | 2.1 g |

The conversion of the urea stops at 84 per cent, and a second, smaller loss comes afterwards: the ammonium produced is in equilibrium with gaseous ammonia, and a fraction escapes with the process air.

The fraction lost depends on the pH, because the equilibrium between ammonium and ammonia shifts with it.

| pH of the reactor | Fraction of nitrogen lost | Residual activity of the urease |
|---|---|---|
| 7.0 | 1.2% | 61% |
| 7.6 | 2.9% | 84% |
| 8.2 | 6.3% | 100% |
| 8.8 | 13% | 92% |
| 9.4 | 24% | 71% |

The activity of urease has its maximum at pH 8.2, and precisely there the loss of ammonia begins to count.

The plant works at 7.6, that is, to the left of the enzymatic optimum, because the report has calculated the compromise.

$$\text{nitrogen recovered} = (1 - f_{\text{lost}}) \times \text{activity} \times 0.43$$

| pH | Product of the two factors | Nitrogen recovered (kg/day) |
|---|---|---|
| 7.0 | 0.603 | 0.26 |
| 7.6 | 0.816 | 0.35 |
| 8.2 | 0.937 | 0.40 |
| 8.8 | 0.800 | 0.34 |
| 9.4 | 0.540 | 0.23 |

The maximum falls at pH 8.2 instead of at 7.6, so the calculation contradicts the choice of the plant.

The report explains the discrepancy with a constraint that the model neglects: the gaseous ammonia has to be recovered by a scrubbing column, whose energy cost grows with the amount to be treated, and at pH 8.2 that column would require twice the power.

The notebook of barriers notes the case as an example of an optimisation that changes its answer when the perimeter is widened, and the report recommends redoing the calculation with the consumption of the column included.

## Questions {#esercizi}

::: esercizio The larger uncertainty [base]
Why is the Michaelis constant measured less well than the turnover number?
>>> soluzione
Because it depends on the curvature of the curve, that is, on the points at low concentration of substrate, which are the least accurate; the turnover number depends instead on the plateau, measured at high concentrations where the signal is strong.
:::

::: esercizio The cost of the eighteen degrees [medio]
What would it cost to work at twenty-five degrees instead of at eighteen, and why does the report advise against it?
>>> soluzione
It would cost about nine kilowatts of additional heating and would give back the forty per cent of enzymatic rate that is lost. The report advises against it because the production of the colony is limited by the cultivable area and by the available light, instead of by the enzymatic processes.
:::

::: esercizio Barrier and active sites [avanzato]
The ratio between the yields is 14.6 and the one predicted by the barriers is 66. Discuss the interpretation proposed and which measurements would verify it.
>>> soluzione
The interpretation attributes the gap to the density of active sites: the overall rate is the product of the number of sites and the rate per site, and the barrier determines only the second factor.
:::
