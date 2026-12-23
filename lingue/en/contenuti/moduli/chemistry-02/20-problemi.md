---
id: m20
titolo: Problems
sottotitolo: Thirteen problems on three levels, from counting the particles of an ion to dating a lava flow, by way of spectrometers, average masses, binding energies and tracers
tipo: problemi
livello: applica
minuti: 80
luogo: base
concetti: laws of chemical combination; law of multiple proportions; protons, neutrons and electrons; atomic number and mass number; nuclide notation; isotopes; ions; sizes of the atom and of the nucleus; atomic mass unit; mass spectrometry; isotopic abundance; average atomic mass; mass defect and binding energy; radioactivity and decays; half-life; isotopes as tracers
fonti: original problems written for this planet; masses of the nuclides from M. Wang et al., The AME 2020 atomic mass evaluation, Chinese Physics C 45 (2021) 030003; abundances from J. Meija et al., Isotopic compositions of the elements 2013 (IUPAC Technical Report), Pure and Applied Chemistry 88 (2016) 293-306; Book of the galaxy, chapter “Atoms, isotopes and average mass”, exercises
c-rk: sqrt(2*39*1.66054e-27*2000/1.602176634e-19)/0.4*100
c-rk41: rk*sqrt(41/39)
c-dk: (rk41-rk)*10
c-sep: 2*dk
---
## The data {#dati}

The problems use, when needed, these values. Atomic masses in units: hydrogen-1 1.007825, neutron 1.008665, helium-4 4.002603, carbon-12 exactly 12, oxygen-16 15.994915, lithium-6 6.015123, lithium-7 7.016003, silver-107 106.905092, silver-109 108.904756. One atomic mass unit is $1.66054\cdot10^{-27}$ kilograms and 931.494 megaelectronvolts; the elementary charge $1.602\cdot10^{-19}$ coulombs; Avogadro’s number $6.022\cdot10^{23}$ per mole. Potassium-40 has a half-life of 1.25 billion years and 10.7% of its decays produce argon-40.

## How to work {#metodo}

In every problem it is worth asking, first of all, whether the numbers given refer to a single atom or to a population of atoms: the mass number and the mass of a nuclide concern an atom, the average mass and the abundances concern a sample. The second check concerns units: masses in atomic mass units must be converted into kilograms before being used with voltages and magnetic fields, and half-lives must be expressed in the same unit as the time elapsed. The third check is one of plausibility. An average mass must fall between the masses of the isotopes; a binding energy per nucleon lies between one and nine megaelectronvolts; an abundance lies between zero and one.

Matteo Brizzi, who solved these problems during his first month in the laboratory of {{colonia}}, left a piece of advice in the diary: write the relation to be used in symbolic form, check the units, and only at the end substitute the numbers.

## Basic level {#base}

::: esercizio The particles of an ion [base]
How many protons, neutrons and electrons does the $^{56}\mathrm{Fe^{3+}}$ ion have, given that iron has atomic number 26?
>>> soluzione
26 protons, $56 - 26 = 30$ neutrons and $26 - 3 = 23$ electrons.
:::

::: esercizio A nuclide to be identified [base]
A neutral nuclide has 20 neutrons and 18 electrons. Which element is it and what is its mass number?
>>> soluzione
The electrons of a neutral atom are equal to the protons: $Z = 18$, argon. The mass number is $18 + 20 = 38$: argon-38.
:::

::: esercizio The average mass of silver [base]
Silver has two isotopes: silver-107, at 51.84%, and silver-109, at 48.16%. Work out the average mass.
>>> soluzione
$\bar m = 0.5184 \times 106.905092 + 0.4816 \times 108.904756 \approx 107.868$. Check: the average is almost halfway between the two masses, because the abundances are almost equal.
:::

::: esercizio Three halvings [base]
A sample contains 80 micrograms of an isotope with a half-life of 8 days. How much of it is left after 24 days?
>>> soluzione
24 days are three half-lives: $80/2^3 = 10$ micrograms are left.
:::

::: esercizio The proportions of copper [base]
Two oxides of copper contain, for every gram of oxygen, 3.97 and 7.94 grams of copper. Check the law of multiple proportions.
>>> soluzione
The ratio between the masses of copper that combine with the same mass of oxygen is $7.94/3.97 = 2.00$, a ratio between small whole numbers. Compatible formulas are $\mathrm{CuO}$ and $\mathrm{Cu_2O}$.
:::

## Intermediate level {#medio}

::: esercizio Potassium in the spectrometer [medio]
$\mathrm{K^+}$ ions accelerated with 2000 volts enter a magnetic field of 0.4 teslas. Work out the radii of the trajectories of potassium-39 and potassium-41 and their separation on the diameter.
>>> soluzione
$r = \sqrt{2mV/e}/B$: for potassium-39 about {{rk|2}} centimetres, for potassium-41 about {{rk41|2}}. The ions arrive after half a turn, so the separation is twice the difference between the radii, about {{sep|1}} millimetres.
:::

::: esercizio The abundances of lithium [medio]
A sample of lithium has an average mass of 6.941. Work out the abundances of lithium-6 and lithium-7.
>>> soluzione
With the lever rule $x_6 = (7.016003 - 6.941)/(7.016003 - 6.015123) \approx 0.0749$: about 7.5% of lithium-6 and 92.5% of lithium-7.
:::

::: esercizio The binding energy of oxygen [medio]
Work out the binding energy per nucleon of oxygen-16 and compare it with that of helium-4, about 7.07 megaelectronvolts.
>>> soluzione
Mass defect: $8 \times 1.007825 + 8 \times 1.008665 - 15.994915 = 0.137005$ units, that is about 127.6 megaelectronvolts, 7.98 per nucleon. Oxygen is more tightly bound than helium, as the curve that climbs to iron predicts.
:::

::: esercizio The tracer that is diluted [medio]
A tank of 40,000 litres labelled with 10 extra parts per million of deuterium is mixed with three other equal, unlabelled tanks. What excess of deuterium is left?
>>> soluzione
The added deuterium is distributed over a volume four times larger: the excess drops to 2.5 parts per million, comparable with the natural variations.
:::

## Advanced level {#avanzato}

::: esercizio The oldest lava flow [avanzato]
In a basalt the ratio between radiogenic argon-40 and potassium-40 is 0.0600. Work out the age of the rock.
>>> soluzione
$\lambda = \ln 2/(1.25\cdot10^9) \approx 5.55\cdot10^{-10}$ per year. $t = \ln(1 + 0.0600/0.107)/\lambda \approx \ln(1.561)/\lambda \approx 8.0\cdot10^8$ years.
:::

::: esercizio The density of the nucleus [avanzato]
Estimate the density of an oxygen-16 nucleus with the radius formula $1.2\un{fm}\cdot A^{1/3}$ and compare it with that of water.
>>> soluzione
Radius about 3.02 femtometres, volume about $1.15\cdot10^{-43}$ cubic metres, mass about $2.66\cdot10^{-26}$ kilograms: density about $2.3\cdot10^{17}$ kilograms per cubic metre, over two hundred thousand billion times that of water. The result hardly depends on $A$, because volume and mass both grow in proportion to the number of nucleons.
:::

::: esercizio Isotope dilution [avanzato]
To a sample of natural copper, with 30.85% of copper-65, 2.00 micromoles of copper enriched to 99.0% in copper-65 are added. The mixture contains 45.00% of copper-65. How many micromoles of copper did the sample contain?
>>> soluzione
$n_x/n_s = (0.990 - 0.450)/(0.450 - 0.3085) = 0.540/0.1415 \approx 3.82$, so $n_x \approx 7.63$ micromoles.
:::

::: esercizio An activity to compare [avanzato]
How many nuclei of an isotope with a half-life of six hours are needed to have the same activity as a kilogram of potassium chloride, about 16,600 becquerels?
>>> soluzione
$\lambda = \ln 2/21{,}600 \approx 3.21\cdot10^{-5}$ per second, so $N = A/\lambda \approx 5.2\cdot10^{8}$ nuclei, a minute number compared with the $9\cdot10^{20}$ nuclei of potassium-40 in the fertiliser. For the same activity, a short-lived isotope is present in infinitesimal quantities.
:::
