---
id: m17
titolo: Report on the determination of a pKa
sottotitolo: How a dissociation constant is measured and how it is reported
tipo: relazione
livello: approfondisci
minuti: 45
luogo: sito:spedizione
concetti: half-equivalence point; acid-base titration; titration curve; pKa; ionic strength; apparent pH
fonti: R. G. Bates, Determination of pH: Theory and Practice, 2nd edition, Wiley, 1973, chapters 4 and 7; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapters 14 and 21; K. S. Pitzer, Activity Coefficients in Electrolyte Solutions, 2nd edition, CRC Press, 1991, chapter 3; Book of the galaxy, chapter “Buffer solutions”, section “Acid–base titrations”
---

## Aim {#scopo}

The acid dissociation constant is determined for the morpholine buffer synthesised in the laboratory of {{colonia}}, because the literature value holds at 25 degrees and an ionic strength of 0.1 molar, while the greenhouses work at 22 degrees and an ionic strength of 0.04.

The report is the one deposited by Pietro Sandri in the buffer register, and Linnea Hultgren uses it in class as a model of a determination carried out well.

## Method {#metodo}

Twenty-five millilitres of a 0.0200 molar solution of the compound are titrated with standardised 0.1000 molar sodium hydroxide, recording the pH after every addition of 0.20 millilitres.

The titration is carried out in a cell thermostatted at 22.0 degrees, under a flow of nitrogen to exclude the carbon dioxide of the air of the modules, with magnetic stirring and a wait of sixty seconds per reading.

The pH meter is calibrated on buffers at 4.01 and 7.00 brought to the same temperature, with the slope checked at 99.2 per cent.

The determination is repeated at four ionic strengths, obtained by adding potassium chloride: 0.01, 0.04, 0.10 and 0.25 molar.

## Data {#dati}

| Ionic strength (M) | Equivalence volume (mL) | Apparent $\mathrm{p}K_a$ |
|---|---|---|
| 0.010 | 5.02 | 6.218 |
| 0.040 | 5.01 | 6.174 |
| 0.100 | 5.03 | 6.141 |
| 0.250 | 5.02 | 6.106 |

The equivalence volume is determined from the maximum of the first derivative of the curve, calculated by finite differences, and corresponds to 0.502 millimoles of base, in agreement with the 0.500 expected to within 0.4 per cent.

The apparent pKa is the pH read at the half-equivalence volume, calculated as half of the equivalence volume determined in the same titration.

## Analysis {#elaborazione}

The apparent pKa falls as the ionic strength grows, as the theory of Debye and Hückel predicts for an acid that produces two ions of opposite charge.

The extrapolation to zero ionic strength is made by plotting the apparent pKa against the square root of the ionic strength, which is the variable of the limiting law. The regression gives an intercept of 6.236 and a slope of minus 0.273.

The value at zero ionic strength is therefore $\mathrm{p}K_a = 6.236$, with a statistical uncertainty of 0.006 on the intercept.

The value interpolated from the line at the ionic strength of the greenhouses, 0.04 molar, is 6.181, against the 6.174 measured directly; the department uses the measured value.

## Comparison with the literature {#confronto}

The tabulated value for this compound is 6.15 at 25 degrees and an ionic strength of 0.1 molar.

The determination at 22 degrees and an ionic strength of 0.1 gave 6.141, with a discrepancy of 0.009 from the tabulated value. The first explanation that comes to mind is the difference in temperature: the dependence of the pKa on temperature, for this compound, is minus 0.011 units per degree, so three degrees less ought to raise the pKa by 0.033.

The correction goes in the opposite direction to the discrepancy observed, and the residual difference of 0.042 requires an explanation. The two hypotheses that the report proposes are a difference in ionic composition, because the tabulated value was determined in sodium chloride instead of potassium chloride, and a systematic error in the calibration.

The check proposed consists in repeating the determination in sodium chloride at the same ionic strength, which would distinguish between the two hypotheses in a morning’s work.

## What the report states {#riporta}

The register prescribes that every determination of a pKa state six elements, and the report contains them all.

The value with its uncertainty, and the distinction between statistical uncertainty and departure from the expected value.

The conditions: temperature, ionic strength, background electrolyte, concentration of the compound.

The method of determining the equivalence volume, because the first derivative and the second derivative give slightly different results.

The calibration parameters of the instrument, including the slope.

The dependence on temperature, if known, because it allows the reader to correct for their own conditions.

The remaining discrepancies and the check proposed.

Pietro notes that the fifth element is the one that reports most often omit, and that without it a pKa determined at one temperature is unusable at another.

## The dependence on temperature {#temperatura}

The report includes an additional determination, because the register requires it for every pKa intended for operational use.

The titration is repeated at an ionic strength of 0.040 molar at four temperatures, between 15 and 30 degrees, and the apparent pKa is plotted against temperature.

| T (°C) | Apparent $\mathrm{p}K_a$ |
|---|---|
| 15.0 | 6.251 |
| 20.0 | 6.196 |
| 25.0 | 6.141 |
| 30.0 | 6.086 |

The dependence is linear within the error, with a slope of minus 0.0110 units per degree.

From the slope one obtains the enthalpy of dissociation, with the van ’t Hoff relation applied to the dissociation constant:

$$\frac{\mathrm{d\,p}K_a}{\mathrm{d}T} = -\frac{\Delta H^\circ}{2.303\,R\,T^2} ,$$

from which, at 295 kelvins, $\Delta H^\circ = 0.0110 \times 2.303 \times 8.314 \times 295^2 = 18.3$ kilojoules per mole.

The positive value shows that the dissociation absorbs heat, as is usual when the proton leaves a nitrogen atom: here it leaves the nitrogen of the ring. For carboxylic acids, by contrast, the enthalpy of dissociation is close to zero and their pKa hardly moves with temperature.

The calorimetric value in the literature for this compound is about 15 kilojoules per mole. The discrepancy, a little over twenty per cent, is entered among the remaining ones, and the first thing to be checked is the calibration of the electrode at each of the four temperatures.

## Why the dependence on temperature matters {#conta}

The register insists on this determination for an operational reason.

The greenhouses work at 22 degrees, the laboratory at 20, the certified buffers are calibrated at 25, and the germination tank is at 26. A pKa that changes by 0.011 units per degree shifts by 0.066 units between the two extremes, that is, enough to explain a departure that would otherwise be attributed to an error.

The rule that the register prescribes is to state every pH together with the temperature of measurement, and every pKa together with its dependence on temperature. Without the second figure, the first is useful only to those who work at the same temperature.

Pietro Sandri adds that the same rule holds for commercial calibration buffers, whose labels give a table of pH against temperature for precisely this reason, and that the table is ignored more often than one would think.

## Questions {#esercizi}

::: esercizio The ionic strength [medio]
Why does the apparent pKa fall as the ionic strength grows?
>>> soluzione
Because the activity coefficients of the ions produced by the dissociation fall below one, so the acid appears more dissociated than the thermodynamic constant suggests, and the apparent constant turns out larger.
:::

::: esercizio Extrapolation [avanzato]
Why is the pKa at zero ionic strength obtained by plotting the values against the square root of the ionic strength?
>>> soluzione
Because the limiting law of Debye and Hückel gives the logarithm of the activity coefficient as proportional to the square root of the ionic strength, so in that variable the dependence is linear and the extrapolation is a straight line.
:::

::: esercizio The deviation that remains [avanzato]
After the correction for temperature a discrepancy of 0.042 remains. Which two hypotheses explain it, and how are they distinguished?
>>> soluzione
A difference in the composition of the background electrolyte, sodium chloride instead of potassium chloride, or a systematic calibration error. They are distinguished by repeating the determination in sodium chloride at the same ionic strength.
:::

::: esercizio The element omitted [medio]
Which element do reports omit most often, and why does its absence make the figure unusable?
>>> soluzione
The dependence of the pKa on temperature. Without it, a value determined at one temperature cannot be corrected for the conditions of whoever will use it.
:::
