---
id: m11
titolo: Measuring a solubility of two milligrams
sottotitolo: How the conductivity meter in the outpost laboratory of {{pianeta}} measures the solubility of the least soluble salts, silver chloride and barium sulfate, from the very small current their ions carry, and why the planet’s air makes the measurement almost impossible without precautions
tipo: strumento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: solubility product; molar solubility; solubility equilibrium; orders of magnitude
fonti: F. Kohlrausch, F. Rose, Die Löslichkeit einiger schwer löslicher Körper im Wasser, beurtheilt aus der elektrischen Leitungsfähigkeit der Lösungen, Zeitschrift für physikalische Chemie 12 (1893) 234-243; D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 85th edition, CRC Press, 2004, section 5, limiting ionic conductivities; ASTM D1125-14, Standard Test Methods for Electrical Conductivity and Resistivity of Water; Book of the galaxy, chapter “Solubility and heterogeneous equilibrium”, section “From the solubility to the solubility product”
c-pco2: pBar*co2
---
## What it is for {#scopo}

In the laboratory of the outpost west of {{colonia}}, Sunniva Bakke wants to check the solubility product of silver chloride at the temperature of the outpost, because the tables she uses are all at 25 degrees. The problem is that a saturated solution of silver chloride contains less than two milligrams of salt per litre: evaporating a litre and weighing the residue would give a result full of errors. Sunniva uses instead a method invented at the end of the nineteenth century by Friedrich Kohlrausch: measuring how much current the dissolved ions carry.

## The principle {#principio}

A solution of ions conducts current, and its conductivity is proportional to the number of ions per unit volume and to their mobility. For a very dilute solution, the conductivity $\kappa$ is

$$\kappa = \Lambda_0\,c ,$$

where $c$ is the concentration of the salt and $\Lambda_0$ its limiting molar conductivity, the sum of the contributions of its ions, measured once and for all in very dilute solutions. For silver chloride, at 25 degrees, the silver ion contributes about 61.9 and the chloride ion about 76.3 siemens centimetres squared per mole: $\Lambda_0 \approx 138.2$. By measuring the conductivity of the saturated solution one obtains its concentration, that is, the solubility.

## The measurement {#misura}

Sunniva prepares a little silver chloride by precipitating silver nitrate with sodium chloride, and washes it many times with ultrapure water, to remove every trace of the excess ions. She puts it in a bottle with ultrapure water and shakes it for a day, at constant temperature, until the solution is saturated. Then she measures its conductivity: 1.90 microsiemens per centimetre. Ultrapure water by itself gives 0.06, due to the ions of the water itself and to the traces that no purification removes completely. The difference, 1.84 microsiemens per centimetre, is due to the ions of silver chloride:

$$s = \frac{\kappa - \kappa_{\mathrm{water}}}{\Lambda_0} = \frac{1.84\cdot10^{-6}}{138.2}\ \text{mol/cm}^3 \approx 1.33\cdot10^{-5}\ \text{mol/L} ,$$

and the solubility product is $s^2 \approx 1.77\cdot10^{-10}$, in agreement with the tables. The factor of a thousand between moles per cubic centimetre and moles per litre is the only trap in the calculation.

## Barium sulfate {#bario}

The same method works for barium sulfate, the salt with which the colony’s doctor prepares contrast media for X-rays. Its ions have two charges each, and carry more current: the limiting molar conductivity is about 287 siemens centimetres squared per mole. With a solubility of about $1.04\cdot10^{-5}$ moles per litre, the saturated solution conducts about three microsiemens per centimetre, more than ultrapure water and less than any tap water. In 1893 Kohlrausch and Rose measured in this way the solubility of several sparingly soluble salts, including barium sulfate and silver chloride themselves.

## The enemy in the air {#aria}

The measurement has an invisible enemy: the carbon dioxide of the air. Dissolved in water, it forms carbonic acid, which releases hydrogen and hydrogencarbonate ions, and these conduct current. On Earth, ultrapure water left in the air reaches about one microsiemens per centimetre in a few hours, half the signal of silver chloride. On {{pianeta}}, where carbon dioxide has a partial pressure of about {{pco2|3}} bars, more than a hundred times that on Earth, water in equilibrium with the outside air would reach about fifteen microsiemens per centimetre: eight times the signal to be measured. This is why Sunniva prepares all the solutions in a hood filled with nitrogen, uses closed bottles and a sealed measuring cell, and checks the ultrapure water immediately before every measurement.

## The other precautions {#cautele}

Conductivity changes by about two per cent for every degree, because ions move faster in warm water: the cell of the instrument has a thermometer, and the temperature must be recorded with every reading. The salt must be pure and washed, because even a milligram per litre of a soluble salt left in the precipitate would produce a signal comparable with the one sought. And the method holds only for sparingly soluble salts: for more soluble ones, the conductivity is no longer proportional to the concentration, because the ions get in one another’s way.

## Other ways of measuring {#altri}

Conductivity works well for salts that release only their own ions in very pure water. For other cases the laboratory uses different instruments. Fluoride is measured with an electrode whose membrane is a crystal of lanthanum fluoride: the potential of the electrode depends on the logarithm of the concentration of the fluoride ion, and the instrument reads it even in a water that contains many other ions. Metals are measured with a plasma spectrometer, down to fractions of a microgram per litre. Each method has its field: conductivity for saturated solutions of pure salts, the electrode for a specific ion, the spectrometer for traces of many elements together.

## What Kohlrausch was measuring {#kohlrausch}

Friedrich Kohlrausch devoted much of his career to the conductivity of solutions. In the 1870s he discovered that, in very dilute solutions, every ion contributes to the conductivity independently of the others: the contribution of the chloride ion is the same in sodium chloride, in potassium chloride and in silver chloride. It is the law that makes it possible to calculate the limiting molar conductivity of a salt that cannot be dissolved enough to measure it directly, by adding the contributions of its ions obtained from soluble salts. Without that law, Sunniva’s method would have no number to divide by.

## Questions {#esercizi}

::: esercizio The solubility from the signal [medio]
A saturated solution of silver bromide, with $\Lambda_0 \approx 140$ siemens centimetres squared per mole, has a conductivity of 0.162 microsiemens per centimetre, while ultrapure water has 0.060. Calculate the solubility and the solubility product.
>>> soluzione
$s = 0.102\cdot10^{-6}/140 \times 1000 \approx 7.3\cdot10^{-7}$ moles per litre; $K_{\mathrm{sp}} = s^2 \approx 5.3\cdot10^{-13}$.
:::

::: esercizio The signal of barium sulfate [medio]
What conductivity does a saturated solution of barium sulfate have, with $s = 1.04\cdot10^{-5}$ moles per litre and $\Lambda_0 = 287$, before adding that of the water?
>>> soluzione
$\kappa = 287 \times 1.04\cdot10^{-5}/1000 \approx 2.98\cdot10^{-6}$ siemens per centimetre, about three microsiemens.
:::

::: esercizio The contaminated water [medio]
If the ultrapure water, exposed by mistake to the laboratory air, reached 1.0 microsiemens per centimetre, by what percentage would the solubility of silver chloride be wrong if the old value for the water, 0.06, were used?
>>> soluzione
The signal attributed to the salt would be $1.90 - 0.06 = 1.84$ instead of $1.90 - 1.00 = 0.90$: the solubility would be overestimated by about a hundred per cent, that is, doubled.
:::
