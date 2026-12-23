---
id: m11
titolo: The instrument that measures colours
sottotitolo: How the spectrophotometer in the outpost of {{pianeta}} turns the intensity of a colour into a concentration, with the Lambert–Beer law, a series of standard solutions prepared by dilution and the iron in the water of a tank
tipo: strumento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: molarity; dilution; parts per million and per billion; preparing a solution; orders of magnitude
fonti: American Public Health Association, Standard Methods for the Examination of Water and Wastewater, 23rd edition, 2017, method 3500-Fe B, phenanthroline; D. C. Harris, Quantitative Chemical Analysis, 9th edition, Freeman, 2015, chapter 17; World Health Organization, Guidelines for Drinking-water Quality, 4th edition with addenda, 2022, entry on iron; Book of the galaxy, chapter “Solutions and concentration”, sections “Parts per million and parts per billion” and “Dilution”
---
## What it is for {#scopo}

The outpost east of {{colonia}} receives its water from a tank that is filled once a month. For some weeks the staff have noticed that the water leaves reddish rings in the basins and has a vague metallic taste. Teresa Oyelaran suspects iron, released by the corrosion of a pipe. To measure it she uses the spectrophotometer of the outpost’s small laboratory, an instrument the size of a shoe box that answers a simple question: how much light of a certain colour passes through a solution?

## How it works {#principio}

A lamp produces white light; a grating splits it into its colours, and a slit lets through only a narrow band of wavelengths, chosen by the operator. The light passes through a cuvette, a small container of glass or plastic with flat walls, which holds the solution, and reaches a detector. The instrument compares the intensity arriving through the solution, $I$, with that arriving through a cuvette of pure solvent, $I_0$, and calculates the absorbance,

$$A = \log_{10}\frac{I_0}{I} .$$

An absorbance of 1 means that a tenth of the light gets through; of 2, a hundredth.

## The Lambert–Beer law {#legge}

For a dilute solution the absorbance is proportional to the concentration of the absorbing substance and to the path of the light in the solution:

$$A = \varepsilon\,\ell\,c ,$$

where $\ell$ is the length of the cuvette, usually one centimetre, $c$ the molarity, and $\varepsilon$ the molar absorption coefficient, a constant of the substance at the chosen wavelength. The law makes it possible to turn a measurement of light into a concentration. When the concentration doubles, the absorbance doubles; the fraction of light that gets through, on the other hand, is squared.

## Making iron visible {#fenantrolina}

Iron ions dissolved in water are almost colourless, and the spectrophotometer would not see them. Teresa makes them react with a substance, phenanthroline, which forms with iron a complex of an intense orange-red colour. First she adds a reducing agent, which turns all the iron into the form with two positive charges, then the phenanthroline and a buffer that fixes the acidity. The complex absorbs mainly green light, at around 510 nanometres, with a molar absorption coefficient of about 11,100 litres per mole per centimetre.

## The calibration line {#taratura}

Instead of trusting the value of the coefficient, Teresa prepares a series of standard solutions. She starts from an iron stock solution of 100 milligrams per litre, prepared by weighing an iron salt of known purity, and dilutes it in hundred-millilitre flasks: with 0.50, 1.00, 2.00 and 3.00 millilitres she obtains standards of 0.50, 1.00, 2.00 and 3.00 milligrams per litre. She treats every standard like the sample, and measures the absorbances.

| Iron (mg/L) | Absorbance at 510 nm |
|---|---|
| 0 | 0.000 |
| 0.50 | 0.099 |
| 1.00 | 0.199 |
| 2.00 | 0.398 |
| 3.00 | 0.596 |

The points lie on a straight line passing through the origin, with a slope of about 0.199 absorbance units per milligram per litre. This is the calibration line. Multiplying the slope by the molar mass of iron, in milligrams per mole, one finds the molar absorption coefficient again: $0.199 \times 55{,}845 \approx 11{,}100$ litres per mole per centimetre.

## Measuring the sample {#campione}

The water of the tank, treated in the same way, gives an absorbance of 0.262. On the calibration line it corresponds to $0.262/0.199 \approx 1.32$ milligrams of iron per litre, that is, about 1.3 parts per million, $2.4\cdot10^{-5}$ moles per litre. For iron the drinking-water guidelines avoid a health limit and indicate rather that above about 0.3 milligrams per litre the water takes on an unpleasant colour and taste and stains the fittings. The outpost’s water exceeds that threshold four times over: Teresa’s suspicion is confirmed. The team replaces the corroded length of pipe, and two weeks later a new measurement gives 0.12 milligrams per litre.

## The limits of the instrument {#limiti}

The Lambert–Beer law holds for dilute solutions. At high absorbances, above about one and a half, so little light reaches the detector that the light scattered inside the instrument falsifies the measurement, and the line bends; a sample that is too concentrated must be diluted before the measurement, taking the dilution factor into account. Other coloured substances in the sample, or cloudiness, can add absorbance: this is why one also measures a blank, that is, the water of the sample without phenanthroline, and subtracts it. Finally, the measurement is only as precise as the standard solutions: an error in the stock solution spreads to the whole line.

## Other colours, other ions {#altri}

The same instrument measures many other substances, each with its colour reaction and its wavelength. The nitrate of the greenhouses is measured by making it react with reagents that produce a pink dye; phosphate with a molybdenum reagent that forms an intense blue compound; copper can be seen directly, because its solutions are blue, but with a suitable reagent it is measured much further down. For every substance the procedure is the same: a series of standards prepared by dilution, a calibration line, and the sample read on the line. In the outpost’s laboratory Teresa keeps a notebook with the calibration lines of twelve substances, updated every month, and checks an intermediate standard each time: if its reading shifts by more than three per cent, the line has to be redone.

## Why green light of all colours {#verde}

A student asks why the instrument works at 510 nanometres, if the solution looks red. Teresa explains that the colour we see is the one the solution lets through: the complex absorbs mainly green and blue light, and lets the red and the orange reach the eye. To measure the concentration it is therefore best to use the very light that is most absorbed, where a small change in concentration produces the largest change in absorbance. At a wavelength far from the maximum, the same solution would give small absorbances and less precise measurements. For every substance, before drawing the calibration line, one therefore records the spectrum, that is, the absorbance at all wavelengths, and chooses the maximum.

## Questions {#esercizi}

::: esercizio A dilution before the measurement [medio]
A sample of water richer in iron gives too high an absorbance. Teresa dilutes it ten times and measures 0.358. How much iron does the original sample contain?
>>> soluzione
The diluted sample contains $0.358/0.199 \approx 1.80$ milligrams per litre; the original ten times as much, about 18 milligrams per litre.
:::

::: esercizio The light that gets through [medio]
What fraction of the light passes through a solution with an absorbance of 0.262? And through one with an absorbance of 0.524?
>>> soluzione
$10^{-0.262} \approx 0.55$, about 55 per cent; $10^{-0.524} \approx 0.30$, about 30 per cent, that is, $0.55^2$.
:::
