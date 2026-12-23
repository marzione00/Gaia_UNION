---
id: m19
titolo: Summary of gases
sottotitolo: The laws, the units, the numbers of the air of {{pianeta}} and the links between the modules, from the school’s syringe to the sounding balloons, from the cylinders of the wreck to the travertine terraces, with the mistakes that come back most often
tipo: sintesi
livello: base
minuti: 25
luogo: minore:affioramento, minore:cippo
concetti: pressure and its units; Boyle's law; Charles's law and absolute temperature; Avogadro's law and molar volume; ideal gas equation of state; density and molar mass of gases; stoichiometry of gases; partial pressures and mole fractions; kinetic model and temperature; molecular speeds; effusion and Graham's law; real gases and compressibility factor; critical temperature and liquefaction
fonti: P. Atkins, J. de Paula, J. Keeler, Atkins’ Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 1A-1C; Bureau International des Poids et Mesures, The International System of Units (SI), 9th edition, 2019; Book of the galaxy, chapter “Gases and the gaseous state”, summary
c-pco2: pBar*co2
c-co2p: 100*co2
c-vm: 8.314*T/pPa*1000
---
## What it brings together {#riunisce}

The modules of {{pianeta}} have followed gases from the airlocks of {{colonia}} to the weather station, from the school’s syringe to the sounding balloons, from the mine’s refuge chamber to the cylinders of the wreck, from the dunes to the travertine terraces. Gathered here in a small space are the laws, the units, the planet’s numbers and the most frequent mistakes, to be reread before the problems.

## The laws {#leggi}

| Law | What stays constant | Relation |
|---|---|---|
| Boyle | $n$ and $T$ | $PV$ constant |
| Charles | $n$ and $P$ | $V/T$ constant |
| Gay-Lussac | $n$ and $V$ | $P/T$ constant |
| Avogadro | $P$ and $T$ | $V/n$ constant |
| State of ideal gases | nothing | $PV = nRT$ |
| Dalton | $V$ and $T$ | $P = \sum P_i$, $P_i = x_i P$ |
| Graham | $P$ and $T$ | rate of effusion $\propto 1/\sqrt{M}$ |

The first four laws are particular cases of the equation of state, obtained by keeping two of the four quantities fixed. It is best to remember only the equation of state and derive the others when they are needed: this avoids confusing direct proportionalities with inverse ones.

## The units {#unita}

Pressure is measured in pascals; one bar is a hundred thousand pascals, one standard atmosphere 101,325, seven hundred and sixty millimetres of mercury one atmosphere. The volume, in the equation of state, goes in cubic metres if the pressure is in pascals and $R$ is 8.314 joules per mole per kelvin; in litres if the pressure is in bars and $R$ is 0.08314. The temperature always goes in kelvins. Most mistakes in gas problems arise from one of these three choices.

## The numbers of {{pianeta}} {#numeri}

| Quantity | Value |
|---|---|
| pressure at the ground | about {{pBar|1}} bars |
| average temperature | about {{Tc|0}} degrees, {{T|0}} kelvins |
| carbon dioxide | {{co2p|1}} per cent, {{pco2|2}} bars |
| molar volume in the open | about {{vm|2}} litres |
| density of the air | about 19 kilograms per cubic metre |
| average molar mass | about 28.5 grams per mole |
| mean free path | about 4 nanometres |
| mass of the column of air | about 177 tonnes per square metre |

The molar volume in the open is sixteen times smaller than on Earth, and the density sixteen times larger: the two things are the same law of Boyle seen from two sides.

## Molecules in motion {#cinetico}

The kinetic model explains pressure by the impacts of the molecules on the walls. The average kinetic energy of a molecule depends only on the absolute temperature, and is the same for all gases at the same temperature; the root mean square speed is $\sqrt{3RT/M}$, about 510 metres per second for nitrogen at 19 degrees and about 1350 for helium. Graham’s law follows from the same formula. Diffusion, on the other hand, is much slower than the molecules, because each molecule changes direction billions of times a second; in the air of {{pianeta}}, where collisions are sixteen times more frequent than on Earth, it is sixteen times slower.

## Real gases {#reali}

The compressibility factor $Z = PV/nRT$ measures the departure from the ideal model. At sixteen bars and 19 degrees it is about 1.008 for helium, 0.997 for nitrogen and 0.92 for carbon dioxide. The van der Waals equation explains the direction of the deviation by the volume of the molecules and by their attractions. Below the critical temperature, 31 degrees for carbon dioxide, a gas compressed enough liquefies, and a cylinder containing liquid shows the vapour pressure, independent of the quantity.

## The mistakes that come back {#errori}

| Mistake | Correction |
|---|---|
| using degrees Celsius in the equation of state | always convert to kelvins |
| reading the gauge pressure as absolute | add the outside pressure |
| adding partial volumes instead of pressures | use partial pressures |
| believing that the mole fraction changes with altitude | the partial pressure changes, the fraction stays |
| confusing effusion and diffusion | a small hole in the first case, mixing in the second |
| calculating the moles in a cylinder with liquid | weigh the cylinder |
| neglecting the temperature in a leak test | calculate the moles at every reading |

## Links {#collegamenti}

The laws of Boyle and Charles return in the school’s syringe, in the lighthouse gauge and in the faulty airlock; the equation of state in the cylinders of the refuge chamber and of the wreck; partial pressures in the miners’ detectors, in the dialogue on suits and in the travertine terraces; density in the sounding balloons and in the estimate of the weight of the air; the kinetic model in the box of beads and in the proof on pressure; real gases in the cylinders of the wreck and in the limits of the ideal gas.

## Reasoning with proportions {#proporzioni}

Many problems on gases are solved without calculating the moles, by comparing two states of the same gas. If the quantity stays the same, the equation of state gives $P_1 V_1/T_1 = P_2 V_2/T_2$, and it is enough to write the ratios. Doubling the pressure at constant temperature halves the volume; doubling the absolute temperature at constant pressure doubles it; taking a balloon from {{pBar|0}} bars to one bar makes it grow sixteen times. The same reasoning holds for mixtures: for the same volume and temperature, the partial pressures are to one another as the moles. It is best to use this method whenever the text speaks of a gas that changes conditions, and to keep the full calculation with $R$ for problems that ask for a quantity, in moles or in grams. In both cases a quick check of the direction of the result avoids most mistakes.

## Questions {#esercizi}

::: esercizio Recognising the law [base]
For each case say which law applies: a sounding balloon swells as it rises; a cylinder warms in the sun and the pressure increases; two litres of hydrogen react with one litre of oxygen.
>>> soluzione
Boyle’s law, with a contribution from the temperature; Gay-Lussac’s law, at constant volume; Avogadro’s law, applied to the volumes of the reacting gases.
:::

::: esercizio The molar volume [base]
With the equation of state, calculate the molar volume in the open on {{pianeta}}, at {{T|0}} kelvins and {{pPa|0}} pascals.
>>> soluzione
With $V = RT/P$, putting in 8.314 joules per mole per kelvin, {{T|0}} kelvins and {{pPa|0}} pascals, one obtains the volume in cubic metres: about {{vm|2}} litres, sixteen times less than the roughly 24 litres of a mole of the Earth’s air.
:::
