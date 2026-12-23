---
id: m20
titolo: Problems
sottotitolo: Fifteen problems on three levels, from conversions between mass, moles and molecules to formulas obtained from analyses, to electrolysis and to the colony’s gases
tipo: problemi
livello: applica
minuti: 85
luogo: base
concetti: counting by weighing; Avogadro constant; amount of substance; molar mass; conversions between mass, moles and particles; molar volume of gases; Avogadro's law; percentage composition; empirical formula; molecular formula; elemental analysis by combustion; hydrates and water of crystallisation; mole ratios in reactions; moles of electrons and Faraday constant; significant figures in molar calculations; orders of magnitude
fonti: original problems written for this planet; atomic masses from T. Prohaska et al., Standard atomic weights of the elements 2021 (IUPAC Technical Report), Pure and Applied Chemistry 94 (2022) 573-600; Book of the galaxy, chapter “The mole and the amount of substance”, exercises
c-vg: 0.25*8.314*T/1e5*1000
---
## The data {#dati}

The atomic masses to be used are: hydrogen 1.008, carbon 12.011, nitrogen 14.007, oxygen 15.999, magnesium 24.305, sulfur 32.06, calcium 40.078, iron 55.845, copper 63.546. The Avogadro constant is $6.022\cdot10^{23}$ per mole, the Faraday constant 96,485 coulombs per mole, the gas constant 8.314 joules per mole per kelvin. Some problems use the ground temperature of {{pianeta}}, about {{T|1}} kelvins, or the conditions of the laboratory at {{colonia}}, 20 degrees and one bar.

## How to work {#metodo}

Every problem on this planet comes down to a chain of steps between four quantities: mass, amount of substance, number of entities and, for gases, volume. Before calculating it is worth writing down the chain, stating which entities are meant at each step, and checking the units. Chemical equations are read in moles; the moles are converted into grams only at the end. In problems with hydrates it is worth separating from the start the mass of the anhydrous salt from that of the water of crystallisation; in those with electrolysis, writing the half-reaction to know how many electrons are needed for each entity produced.

Two checks hold for almost all the problems. Conservation of mass: in a complete reaction the mass of the products equals that of the reactants. Order of magnitude: a gram of any common substance contains between $10^{21}$ and $10^{23}$ molecules, and a mole of any substance has a mass between a few grams and a few hundred grams, polymers excepted. Amara Okonkwo suggests writing beside each result the check used, so that whoever rereads it can repeat it.

## Basic level {#base}

::: esercizio The iron in a bolt [base]
An iron bolt has a mass of 5.58 grams. How many moles and how many atoms of iron does it contain?
>>> soluzione
$5.58/55.845 \approx 0.0999$ moles, about $6.02\cdot10^{22}$ atoms. Check: almost a tenth of a mole, because the mass is almost a tenth of the molar mass.
:::

::: esercizio The mass of a molecule [base]
Calculate the mass in grams of a carbon dioxide molecule.
>>> soluzione
$M = 12.011 + 2 \times 15.999 = 44.009$ grams per mole; one molecule has a mass of $44.009/6.022\cdot10^{23} \approx 7.31\cdot10^{-23}$ grams.
:::

::: esercizio The nitrogen in urea [base]
Calculate the percentage by mass of nitrogen in urea, $\mathrm{CO(NH_2)_2}$, a fertiliser used in the greenhouses.
>>> soluzione
The molar mass is about 60.06 grams per mole; nitrogen contributes $2 \times 14.007 = 28.014$ grams, that is, about 46.6%.
:::

::: esercizio Moles of electrons [base]
A current of 10.0 amperes passes through an electrolytic cell for one hour. How many moles of electrons have passed? How many moles of hydrogen form?
>>> soluzione
$Q = 10.0 \times 3600 = 36{,}000$ coulombs, that is, $36{,}000/96{,}485 \approx 0.373$ moles of electrons. With two electrons per molecule, about 0.187 moles of hydrogen form.
:::

::: esercizio A gas in the cold [base]
What volume do 0.25 moles of ideal gas occupy at the ground temperature of {{pianeta}} and at a pressure of one bar?
>>> soluzione
$V = nRT/p \approx {{vg|2}}$ litres. Check: at zero degrees it would be about 5.7 litres; in the cold the volume is smaller, in proportion to the absolute temperature.
:::

## Intermediate level {#medio}

::: esercizio The formula of an oxide [medio]
An iron oxide contains 69.94% iron by mass. Find the empirical formula.
>>> soluzione
In a hundred grams: 69.94 grams of iron, 1.2524 moles, and 30.06 grams of oxygen, 1.8789 moles. The ratio is 1 : 1.500, which multiplied by two gives 2 : 3: $\mathrm{Fe_2O_3}$.
:::

::: esercizio A hydrocarbon [medio]
The combustion of 2.000 milligrams of a hydrocarbon gives 6.270 milligrams of carbon dioxide and 2.566 milligrams of water. The mass spectrometer indicates a molar mass of 70. Find the two formulas.
>>> soluzione
Carbon: $6.270 \times 12.011/44.009 \approx 1.711$ milligrams, 0.1425 millimoles. Hydrogen: $2.566 \times 2.016/18.015 \approx 0.2872$ milligrams, 0.2849 millimoles. The ratio is 1 : 2, empirical formula $\mathrm{CH_2}$ with mass 14.03; the molecular formula is $\mathrm{C_5H_{10}}$. Check: $1.711 + 0.287 \approx 2.00$ milligrams.
:::

::: esercizio Hydrated calcium chloride [medio]
Heating 2.940 grams of hydrated calcium chloride gives 2.220 grams of anhydrous salt, $\mathrm{CaCl_2}$, with molar mass 110.98. How many water molecules does the hydrate contain?
>>> soluzione
Water lost 0.720 grams, that is, 0.03997 moles; salt 0.02000 moles. The ratio is about 2.00: $\mathrm{CaCl_2\cdot 2H_2O}$.
:::

::: esercizio The oxygen for a shift [medio]
A team of four settlers works outdoors for six hours, each consuming about 0.035 kilograms of oxygen an hour. How much water must be electrolysed to produce that oxygen?
>>> soluzione
Oxygen: $4 \times 6 \times 0.035 = 0.84$ kilograms, that is, about 26.3 moles. Twice as many moles of water are needed, 52.5, or about 0.946 kilograms. Check: the water weighs about nine eighths of the oxygen.
:::

::: esercizio Molar mass from density [medio]
A gas has a density of 1.250 grams per litre at zero degrees and one bar. What is its molar mass? Which gas might it be?
>>> soluzione
$M = \rho V_m = 1.250 \times 22.71 \approx 28.4$ grams per mole: compatible with nitrogen or with carbon monoxide, both around 28. Density alone does not distinguish them.
:::

## Advanced level {#avanzato}

::: esercizio The glucose of the greenhouses [avanzato]
In photosynthesis, $6\,\mathrm{CO_2} + 6\,\mathrm{H_2O} \rightarrow \mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2}$. How many grams of glucose does a greenhouse that releases 1.00 kilogram of oxygen produce? How much carbon dioxide does it absorb?
>>> soluzione
1.00 kilogram of oxygen is 31.25 moles; the glucose is a sixth, 5.21 moles, that is, about 938 grams. The carbon dioxide absorbed equals the moles of oxygen, 31.25, that is, about 1.375 kilograms.
:::

::: esercizio The faradaic yield [avanzato]
In one day $5.00\cdot10^{7}$ coulombs pass through a cell, which produces 3.98 kilograms of oxygen. Calculate the faradaic efficiency.
>>> soluzione
Expected oxygen: $5.00\cdot10^{7}/(4 \times 96{,}485) \approx 129.6$ moles, that is, 4.145 kilograms. Efficiency: $3.98/4.145 \approx 0.960$, or 96.0%.
:::

::: esercizio The magnesium in the recipe [avanzato]
A tank of 5000 litres must contain 1.5 millimoles per litre of magnesium. How much magnesium sulfate heptahydrate, with molar mass 246.47, must be dissolved? How much would be needed of the anhydrous salt?
>>> soluzione
Moles of magnesium: $5000 \times 1.5\cdot10^{-3} = 7.5$. Heptahydrate: $7.5 \times 246.47 \approx 1.85$ kilograms; anhydrous, at 120.37: about 0.903 kilograms.
:::

::: esercizio Counting with the sphere [avanzato]
A silicon-28 sphere, with molar mass 27.977 grams per mole, has a mass of 1.0000 kilograms. How many atoms does it contain? How much does a single atom weigh?
>>> soluzione
$1000/27.977 \approx 35.74$ moles, that is, about $2.152\cdot10^{25}$ atoms. One atom weighs about $4.646\cdot10^{-26}$ kilograms, that is, 27.977 daltons.
:::

::: esercizio The methane in the ice [avanzato]
On melting, a kilogram of ice from a new working face releases 2.4 litres of methane measured at 20 degrees and one bar. How many moles and how many grams of methane does it contain, and what is its mass fraction in the ice?
>>> soluzione
$n = pV/(RT) = 10^5 \times 2.4\cdot10^{-3}/(8.314 \times 293.15) \approx 0.0985$ moles, that is, about 1.58 grams. The mass fraction is about 0.16%: little, but enough to require ventilation in the melting plant.
:::
