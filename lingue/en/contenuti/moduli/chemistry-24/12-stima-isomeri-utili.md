---
id: m12
titolo: How many isomers are really needed
sottotitolo: An estimate of how far a fraction can be separated, and its limit
tipo: stima
livello: applica
minuti: 40
luogo: raro:cratere
concetti: structural isomerism; homologous series; alkane; empirical formula of a compound; carbon chain
fonti: D. A. Skoog, F. J. Holler, S. R. Crouch, Principles of Instrumental Analysis, 7th edition, Cengage, 2018, chapter 27; T. W. G. Solomons, C. B. Fryhle, S. A. Snyder, Organic Chemistry, 12th edition, Wiley, 2016, chapter 4; F. W. Billmeyer, Textbook of Polymer Science, 3rd edition, Wiley, 1984, chapter 1; Book of the galaxy, chapter “Organic chemistry and carbon skeletons”, section “Structural isomerism”
---

## The question {#domanda}

Signe Dahlberg has to decide whether it is worth installing a more efficient distillation column for the solvent fraction.

The question comes down to an estimate: how many distinct compounds the fraction contains, and how many of them would have to be separated to obtain the products that the laboratory asks for.

## First number: how many compounds there are {#quanti}

The fraction boils between 60 and 100 degrees, and into that interval fall the isomers with six and seven carbon atoms, plus the tails at five and at eight.

From the theoretical count: five isomers for hexane, nine for heptane, three for pentane, eighteen for octane. In addition there are the corresponding alkenes and cycloalkanes, which the chromatogram shows in a smaller quantity.

The sum gives thirty-five alkanes, plus some twenty alkenes and rings, for a total of about fifty-five compounds. The chromatogram resolves thirteen peaks of them, some of which contain several overlapping compounds.

## Second number: how many are needed {#servono}

The laboratory asks for four products from the fraction.

The solvent for optics, which requires 2-methylpentane with less than one per cent of heptanes and heavier compounds.

The general solvent for degreasing, which requires only a boiling interval and tolerates any mixture.

The feed for dehydrogenation, which requires heptanes and tolerates a mixture of isomers.

The analytical reference, that is, small quantities of each pure isomer to calibrate the gas chromatograph.

Only the first and the fourth require separation, and the fourth in quantities of grams instead of kilograms.

## Third number: how much it costs to separate {#costa}

Separating two compounds by distillation requires a number of theoretical plates that depends on the difference between their boiling points.

The approximate relation, which the notebook gives, is that about twenty plates are needed to separate compounds that differ by ten degrees, forty for five degrees, and over a hundred for differences below two degrees.

| Pair to be separated | Difference (°C) | Plates needed |
|---|---|---|
| hexane from heptane | 29 | 8 |
| 2-methylpentane from hexane | 9 | 22 |
| 2-methylpentane from 3-methylpentane | 3 | 65 |
| 2-methylhexane from 3-methylhexane | 1.4 | 140 |

The present column has six plates; a one-metre column with structured packing has thirty; an industrial ten-metre column has about a hundred.

## The estimate and its outcome {#esito}

For the optical solvent twenty-two plates are needed, that is, a one-metre column. The cost is the purchase of the packing, which has to be imported, and twice the distillation time.

For the analytical references a hundred and forty plates would be needed, that is, a fifteen-metre column, and the quantity required is a few grams a year.

The conclusion is to install the one-metre column for the optical solvent, and to buy the analytical references instead of producing them: a few imported grams cost less than a fifteen-metre column.

## The check that changes the answer {#controllo}

The check finds a mistake in the second conclusion.

The analytical references serve to calibrate the gas chromatograph, that is, to assign the retention times to the compounds. The calibration, however, can be done in another way: by injecting a known mixture and identifying the peaks with the mass spectrometer, which the laboratory already has.

The alternative method requires a spectrometer and no pure compound, and the laboratory already uses it for the compounds it does not have as a reference. The request for pure references arose from a habit instead of from a necessity.

Signe notes in the notebook that the estimate served to discover that one of the four requirements was no requirement, and that this is the most common outcome of an estimate done well.

## The lesson about separations {#lezione}

The notebook closes with a general observation about separations.

The cost of separating two compounds grows quickly with their similarity: halving the difference between the boiling points doubles the plates needed, and plates are paid for in height of column and in reflux, that is, in energy.

The consequence is that sharp separations are made only when the product requires them, and that most of the hydrocarbon industry works on mixtures for precisely this reason.

The second consequence concerns design. When a separation is too expensive, it is best to change the synthesis so as to produce fewer isomers instead of separating them afterwards. It is the principle that the department calls selectivity.

## The table of the plates {#piatti}

The relation between difference in boiling point and plates needed deserves a justification, because the number looks arbitrary.

Separation by distillation depends on the relative volatility, that is, on the ratio of the vapour pressures of the two components at the same temperature. For similar hydrocarbons, the relative volatility is estimated from the difference between the boiling points with an approximate relation:

$$\ln \alpha \approx \frac{\Delta T_{\text{eb}}}{T_{\text{eb}}} \times \frac{\Delta H_{\text{vap}}}{R\,T_{\text{eb}}} ,$$

where the temperatures are in kelvins and the enthalpy of vaporisation is taken from Trouton’s rule, equal to about 88 joules per mole per kelvin times the boiling temperature.

For two compounds that boil at around 350 kelvins with a difference of ten degrees, the relation gives $\ln \alpha = (10/350) \times (88 \times 350/(8.314 \times 350)) = 0.30$, that is, a relative volatility of 1.35.

The minimum number of plates is obtained from the Fenske equation:

$$N_{\min} = \frac{\ln\left[\frac{x_A}{x_B}\Big|_{\text{testa}} \times \frac{x_B}{x_A}\Big|_{\text{coda}}\right]}{\ln \alpha} .$$

To obtain a purity of ninety per cent on both sides, the numerator is $\ln(9 \times 9) = 4.4$, so $N_{\min} = 4.4/0.30 = 15$ plates.

The minimum value holds at total reflux, that is, with nothing drawn off, and real operation requires about half as many again, that is, some twenty-two. The table of the module is built on this basis; for ninety-nine per cent the numerator doubles, and with it the plates.

## The trade-off between reflux and plates {#compromesso}

A column can be designed with many plates and little reflux, or with few plates and much reflux, and the two parameters can be exchanged.

Reflux is the part of the distillate that is sent back into the column instead of being drawn off, and it costs energy: every mole sent back has to be vaporised again.

Plates cost height and investment, and leave the energy balance untouched.

For a plant that works continuously and for many years, it is best to invest in plates and save on reflux. For a plant that makes a few campaigns a year, the opposite is best.

Signe Dahlberg points out that on {{pianeta}} the sum always leans towards plates, because energy is the scarce resource and steel is produced in the colony.

## Questions {#esercizi}

::: esercizio The plates needed [medio]
Why does separating 2-methylpentane from 3-methylpentane require sixty-five plates and separating it from hexane only twenty-two?
>>> soluzione
Because the boiling points differ by three degrees in the first case and by nine in the second, and the number of plates needed grows as the difference shrinks: a third of the difference, three times the plates.
:::

::: esercizio The requirement that falls [medio]
Why did the pure analytical references turn out to be unnecessary?
>>> soluzione
Because the gas chromatograph can be calibrated by identifying the peaks with the mass spectrometer, which the laboratory already owns, instead of comparing the retention times with pure compounds.
:::

::: esercizio Separating or not producing [avanzato]
Why is it best to change the synthesis instead of improving the separation, when the isomers to be separated are too similar?
>>> soluzione
Because the cost of separation grows without limit as the difference shrinks, while a more selective synthesis produces fewer isomers upstream. Acting on the reaction costs once, while separation is paid for at every batch.
:::

::: esercizio The count of the compounds [medio]
How many compounds does the fraction contain, approximately, and how many peaks represent them in the chromatogram?
>>> soluzione
About fifty-five compounds, between alkanes, alkenes and cycloalkanes with five, six, seven and eight carbon atoms; the chromatogram resolves thirteen peaks of them, some of which contain several overlapping compounds.
:::
