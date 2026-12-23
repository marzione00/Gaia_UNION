---
id: m17
titolo: Report on the measurement of an enthalpy of reaction
sottotitolo: How an enthalpy is obtained from equilibrium measurements
tipo: relazione
livello: approfondisci
minuti: 45
luogo: sito:spedizione
concetti: van 't Hoff equation; standard enthalpy of reaction; equilibrium constant; pressure constant; operating conditions
fonti: J. H. van ’t Hoff, Études de dynamique chimique, Frederik Muller, Amsterdam, 1884; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 6B; M. W. Chase, NIST-JANAF Thermochemical Tables, 4th edition, 1998, entries “NO2” and “N2O4”; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapter 23; Book of the galaxy, chapter “Disturbing the equilibrium”, section “The van ’t Hoff equation”
---

## Aim {#scopo}

The standard enthalpy of the dimerisation of nitrogen dioxide is determined by measuring the equilibrium constant at five temperatures, and the result is compared with the tabulated calorimetric value.

The report is the one deposited by Ingrid Solberg in the notebook, and serves in class as a model because the comparison with an independent value makes it possible to judge the method.

## Method {#metodo}

The measurements were made in a two-hundred-and-fifty-millilitre autoclave with sapphire windows, which allows spectrophotometric reading in the cell.

For each temperature a known quantity of dioxide is charged, one waits forty minutes, the absorbance at 420 nanometres is read and the pressure recorded. From the pressure and the temperature one obtains the total concentration of molecules; from the absorbance, with the extinction coefficient, the concentration of dioxide; by difference, that of the dimer.

The extinction coefficient was determined separately, at 150 degrees, where the dimerisation is negligible and all the nitrogen is present as dioxide.

## Data {#dati}

| T (°C) | T (K) | $1/T$ (10⁻³ K⁻¹) | $K_c$ (L/mol) | $\ln K_c$ |
|---|---|---|---|---|
| 40 | 313.15 | 3.194 | 72.6 | 4.285 |
| 60 | 333.15 | 3.002 | 18.3 | 2.907 |
| 80 | 353.15 | 2.832 | 5.56 | 1.716 |
| 100 | 373.15 | 2.680 | 1.95 | 0.668 |
| 120 | 393.15 | 2.544 | 0.771 | −0.260 |

Each value is the mean of three determinations, with a standard deviation of five per cent on the constant, corresponding to 0.05 on the logarithm.

## Analysis {#elaborazione}

The linear regression of $\ln K_c$ against $1/T$ gives a slope of $6.99\times10^{3}$ kelvins, with a coefficient of determination of 0.9999.

From the van ’t Hoff relation, the slope is $-\Delta H^\circ/R$ when the constant is expressed in pressures. The constant measured is in concentrations, so the slope gives the internal energy of reaction instead of the enthalpy, and the conversion requires a term:

$$\Delta H^\circ = \Delta U^\circ + \Delta n\,RT ,$$

with $\Delta n = -1$ for this reaction.

From the slope one obtains $\Delta U^\circ = -8.314 \times 6.99\times10^{3} = -58.1$ kilojoules per mole. At the average temperature of the interval, 353 kelvins, the correction term is $-1 \times 8.314 \times 353 = -2.9$ kilojoules per mole, so

$$\Delta H^\circ = -58.1 - 2.9 = -61.0 \ \text{kJ/mol} .$$

## Comparison {#confronto}

The tabulated value, obtained from the enthalpies of formation, is minus 57.2 kilojoules per mole at 298 kelvins.

The discrepancy is 3.8 kilojoules per mole, that is, six and a half per cent, and exceeds the statistical uncertainty of the regression, which is 0.4 kilojoules per mole.

The discrepancy therefore requires an explanation, and the report proposes three of them, in order of plausibility.

The first is the dependence of the enthalpy on temperature. The tabulated value holds at 298 kelvins, the measured one is an average over the interval 313-393. With a difference in heat capacity of minus 10 joules per mole per kelvin, the correction is minus 0.6 kilojoules per mole: it explains a sixth of the discrepancy.

The second is the non-ideality of the gas. At pressures of a few bars nitrogen dioxide departs from ideal behaviour, and the calculation of the total concentration from the pressure introduces a systematic error. The correction with the second virial coefficient has been estimated and is about 1.1 kilojoules per mole in the right direction.

The third is the extinction coefficient, determined at 150 degrees and used at lower temperatures. The coefficient depends slightly on temperature, and a systematic error of two per cent on it shifts the enthalpy by 1.8 kilojoules per mole.

## Conclusions {#conclusioni}

The van ’t Hoff method gives, on this system, an enthalpy accurate to within seven per cent without a calorimeter, and the three corrections identified explain together almost the whole discrepancy.

The next measurement proposed consists in determining the extinction coefficient at three temperatures instead of at one, which is the easiest correction to carry out and the largest in size.

Ingrid notes that the report is valuable above all as an exercise in comparison: a measurement that agrees with the tabulated value within the uncertainty teaches nothing about the method, while one that departs from it a little forces one to list all the approximations and to estimate them one by one.

## Why this method instead of the calorimeter {#perche}

The report includes a section justifying the method, which the notebook requires for every measurement made indirectly.

The calorimeter measures directly the heat exchanged, and requires the reaction to be fast, complete and isolable. For the dimerisation of nitrogen dioxide none of the three conditions is convenient: the reaction is extremely fast, so the heat is released before the calorimeter stabilises; it is incomplete by definition, because it is an equilibrium; and the reactant is a toxic gas that requires a gas-tight calorimeter.

The van ’t Hoff method gets round all three. Instead of the heat it requires measuring compositions, and the incompleteness of the reaction is what makes the measurement possible instead of hindering it.

The price lies in the accuracy and in the approximations, which the section on the corrections has listed. On {{pianeta}}, where the outpost has only one calorimeter, shared among three departments, the indirect method is also the one available.

## What is needed to repeat it {#rifare}

The report closes with the list of what is needed by anyone who wants to repeat the measurement, because a report that does not allow itself to be repeated is worth little.

The autoclave with sapphire windows and its serial number, because the extinction coefficients were determined on that cell.

The spectrophotometer with the tungsten lamp and the 420-nanometre filter, with the date of the last wavelength calibration.

The certified nitrogen dioxide, with the certificate of analysis, because traces of nitric acid alter the absorbance.

The five thermostatted baths, with the calibration certificates of the thermometers.

The spreadsheet with the regression, deposited together with the report, because the result depends on the choice of the points included and that choice has to be documented.

Ingrid notes that the last item is the one that reports omit most often, and that a regression without the raw data is a result that nobody can check.

## Questions {#esercizi}

::: esercizio Internal energy or enthalpy [medio]
Why does the slope of the graph with $K_c$ give the internal energy instead of the enthalpy?
>>> soluzione
Because the van ’t Hoff relation in the form with the enthalpy holds for the constant expressed in pressures. With concentrations one obtains the internal energy, and the conversion requires the term $\Delta n\,RT$.
:::

::: esercizio The significant discrepancy [medio]
Why does a discrepancy of 3.8 kilojoules per mole require an explanation, while one of 0.3 would not?
>>> soluzione
Because the statistical uncertainty of the regression is 0.4 kilojoules per mole: a discrepancy ten times greater indicates a systematic error, while one comparable with the uncertainty falls within the scatter.
:::

::: esercizio The three corrections [avanzato]
List the three causes of the discrepancy and estimate how much of it each explains.
>>> soluzione
The dependence of the enthalpy on temperature, 0.6 kilojoules per mole; the non-ideality of the gas, 1.1; the error on the extinction coefficient, up to 1.8. Together they cover 3.5 of the 3.8 of the discrepancy.
:::
