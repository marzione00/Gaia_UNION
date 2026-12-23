---
id: m17
titolo: The copper in the water of the mine
sottotitolo: A laboratory report on the measurement of copper by atomic absorption in the drainage water of the old mine on {{pianeta}}, with calibration line, limit of detection and recovery test
tipo: relazione
livello: applica
minuti: 60
luogo: sito:miniera-abbandonata
concetti: absorption spectroscopy and Beer–Lambert law; energy levels and transitions; flame tests; orders of magnitude
fonti: A. Walsh, The application of atomic absorption spectra to chemical analysis, Spectrochimica Acta 7 (1955) 108-117; D. C. Harris, Quantitative Chemical Analysis, 9th edition, W. H. Freeman, 2015, chapters 5 and 21; R. S. Ayers, D. W. Westcot, Water quality for agriculture, FAO Irrigation and Drainage Paper 29, revision 1, FAO, 1985; World Health Organization, Guidelines for drinking-water quality, 4th edition, 2017; Book of the galaxy, chapter “Atomic levels and spectra”, section “Spectroscopy: reading matter with light”
---
## The context {#contesto}

The first mine of {{colonia}}, abandoned for years, still discharges a trickle of water that crosses the old tunnels and ends up in a stream. Downstream, the colony’s council would like to use that stream to irrigate a new group of greenhouses. But water that washes sulfide minerals can carry dissolved metals with it, and copper, useful to plants in traces, becomes toxic at a few tenths of a milligram per litre. Hanne Sørli measured the copper with an atomic absorption spectrometer and wrote the report that follows, used in the school as a model. The module gives the report in its parts and explains, at the end, how to write one of your own.

## Principle of the method {#principio}

Copper atoms in the ground state absorb light only at the wavelengths of their transitions, the most intense of which falls at 324.75 nanometres, in the near ultraviolet. The instrument exploits this selectivity. A hollow-cathode lamp, whose cathode is made of copper, emits just the lines of copper, extremely thin. The sample is sprayed into a flame of air and acetylene, where the solvent evaporates and the compounds decompose, releasing copper atoms, almost all of them in the ground state. The light of the lamp passes through the flame and a monochromator isolates the line at 324.75 nanometres. The copper atoms in the flame absorb a fraction of it, and by the Beer-Lambert law the absorbance $A = \log_{10}(I_0/I)$ is proportional to the concentration of copper in the solution drawn in.

The method was proposed by Alan Walsh, a physicist at the Australian laboratory CSIRO, who had the idea in 1952 and published it in 1955. The decisive point was to use as the source a lamp made of the element itself: its lines are narrower than the absorption lines of the atoms in the flame, and so they are absorbed almost only by the atoms being sought. In the flame test one observes the light emitted by excited atoms, a minute fraction of the total; in atomic absorption one observes the atoms in the ground state, which are almost all of them.

## Instruments and reagents {#strumenti}

Atomic absorption spectrometer with an air-acetylene flame; copper hollow-cathode lamp; copper stock solution at 1000 milligrams per litre; dilute nitric acid; deionised water; volumetric flasks of 50 and 100 millilitres; calibrated pipettes; 0.45-micrometre filters.

## Procedure {#procedura}

1. Collection of one litre of water at the mouth of the main tunnel, in a bottle washed with acid; filtration and acidification with nitric acid to keep the copper in solution.
2. Preparation of four calibration solutions at 0.50, 1.00, 2.00 and 4.00 milligrams per litre by dilution of the stock solution, and of a blank of acidified water.
3. Dilution of the sample: 10.00 millilitres made up to 50.00 millilitres, that is, a fivefold dilution.
4. Lighting of the lamp and of the flame, optimisation of the signal with the solution at 2.00 milligrams per litre.
5. Measurement of the blank ten times, of the calibration solutions, and of the diluted sample three times.
6. Recovery test: addition to the diluted sample of a quantity of copper corresponding to 1.00 milligram per litre, and a new measurement.

## Data {#dati}

| Solution | Concentration (mg/L) | Absorbance |
|---|---|---|
| blank | 0.00 | 0.002 |
| calibration 1 | 0.50 | 0.051 |
| calibration 2 | 1.00 | 0.099 |
| calibration 3 | 2.00 | 0.198 |
| calibration 4 | 4.00 | 0.392 |
| diluted sample, three measurements | ? | 0.136; 0.137; 0.139 |
| diluted sample with addition | ? | 0.236 |

The ten measurements of the blank have a standard deviation of 0.0015 absorbance units.

## Processing {#elaborazione}

The least-squares line through the five calibration points has a slope of 0.0976 litres per milligram and an intercept of 0.0021, with a correlation coefficient of 0.99999. The mean of the three measurements of the sample is 0.1373, with a standard deviation of 0.0015. The concentration in the diluted sample is

$$c = \frac{0.1373 - 0.0021}{0.0976} \simeq 1.39\un{mg/L},$$

and in the original water, multiplying by the dilution factor, about 6.9 milligrams per litre. The limit of detection, estimated as three times the standard deviation of the blank divided by the slope, is about 0.046 milligrams per litre in the solution measured, that is, about 0.23 in the original water with the dilution used. With the addition, the absorbance rises by 0.099, which corresponds to 1.01 milligrams per litre: the recovery is 101 per cent, and indicates that the salts dissolved in the mine water do not disturb the measurement.

## Discussion {#discussione}

The water from the tunnel contains about 6.9 milligrams of copper per litre. The FAO guidelines for irrigation water recommend not exceeding 0.20 milligrams per litre in continuous use; the World Health Organization’s guidelines for drinking water set two milligrams per litre. The drainage water exceeds the first value by a factor of about thirty-five. The uncertainty of the measurement, dominated by repeatability and calibration, is a few per cent, much smaller than the distance from the limit: the conclusion does not depend on it.

Two observations on the method. The calibration curve stays linear up to four milligrams per litre, and for this reason the sample was diluted: measuring it as it was would have taken the absorbance outside the calibrated range. The limit of detection in the original water, about 0.23 milligrams per litre, is close to the guideline value for irrigation: to check the water after a possible treatment it will be necessary to measure without diluting, or with a more sensitive technique.

## Conclusions {#conclusioni}

The drainage water of the old mine is not suitable for irrigation without treatment. A simple treatment, the addition of lime to raise the pH, would precipitate most of the copper as hydroxide; its effectiveness will have to be verified with the same measurement on the treated water.

## How to write your own report {#consegna}

A laboratory report answers a question and allows a reader to repeat the work. It must contain the context and the question, the principle of the method, the instruments and reagents, the procedure in the order in which it was carried out, all the raw data in tables with units, the calculations with one worked example, the uncertainty and the checks performed, the comparison with reference values cited with their source, and conclusions that answer the initial question. Opinions and hypotheses must be declared as such, separate from the results.

## Questions {#esercizi}

::: esercizio A more heavily loaded sample [medio]
A second sample, diluted ten times, gives an average absorbance of 0.305. Calculate the copper concentration in the original water with the calibration line of the report.
>>> soluzione
$c = (0.305 - 0.0021)/0.0976 \approx 3.10$ milligrams per litre in the diluted solution, that is, about 31 in the original water.
:::

::: esercizio Why the copper lamp [medio]
Why does the instrument use a lamp that emits the lines of copper instead of a continuous-spectrum lamp with a monochromator?
>>> soluzione
The lines of the lamp are narrower than the absorption lines of the atoms in the flame, which therefore absorb a large, measurable fraction of them. A band isolated from a continuous spectrum would be much wider than the line, and the absorption would reduce its intensity only slightly.
:::
