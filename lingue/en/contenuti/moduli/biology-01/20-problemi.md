---
id: m20
titolo: Problems on what life is
sottotitolo: Fourteen exercises of calculation and reasoning
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: vapour pressure; Clausius-Clapeyron relation; triple point; sublimation; water activity; habitable environment; metabolism; elements of life; liquid water at depth; properties of living things
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 3, 4 and 5; D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 97th edition, CRC Press, 2016, section 6; J. E. Hallsworth et al., Limits of Life in MgCl₂-Containing Environments: Chaotropicity Defines the Window, Environmental Microbiology 9 (2007) 801-813; N. A. Campbell, J. B. Reece, Biology, 12th edition, Pearson, 2021, chapters 1, 3 and 8; C. E. Cleland, C. F. Chyba, Defining “Life”, Origins of Life and Evolution of Biospheres 32 (2002) 387-393; Book of the galaxy, chapter “What life is”, section “Exercises”
c-co2p: 100*co2
c-Teb: 1730.63/(8.07131-log10(pBar*750.062))-233.426
---

## The data that recur {#dati}

The problems use the conditions of {{pianeta}}, gathered here for convenience.

| Quantity | Value |
|---|---|
| atmospheric pressure | {{pBar|3}} bar |
| mean temperature | {{Tc|1}} °C |
| carbon dioxide | {{co2p|1}}% |
| gravity | {{g|2}} m/s² |
| year | {{year|0}} terrestrial days |
| day | {{dayH|1}} hours |
| geothermal gradient | 14 °C/km |

Constants for use: gas constant 8.314 J/(mol·K); triple point of water 611.7 Pa and 0.01 °C; enthalpy of vaporisation of water 40.7 kJ/mol; enthalpy of sublimation of ice 51.0 kJ/mol; enthalpy of fusion 6.01 kJ/mol; density of ice 917 kg/m³; density of basalt 2,700 kg/m³.

## How a solution is presented {#presentazione}

The notebook of definitions asks three things of every solution: the starting datum with its units, the relation used, the result with the significant figures that the data allow, which here are three.

## Problems {#esercizi}

::: esercizio The local boiling point [base]
At what temperature does water boil at the pressure of this planet, with the Antoine equation $\log_{10} p_{\text{mmHg}} = 8.07131 - 1730.63/(233.426+T)$?
>>> soluzione
The pressure is {{pBar|3}} bar, that is, 202 mmHg. $\log_{10} 202 = 2.306$, so $233.426+T = 1730.63/(8.07131-2.306) = 300.2$ and $T = ${{Teb|1}} degrees.
:::

::: esercizio The triple point [base]
Is the pressure of this planet above or below that of the triple point of water, and what consequence does it have?
>>> soluzione
The pressure is {{pPa|0}} pascals against the 611.7 of the triple point, so it is forty-four times greater. The ice, when heated, would melt before evaporating.
:::

::: esercizio The vapour pressure of ice [avanzato]
Calculate the vapour pressure of ice at −50 °C, starting from the triple point and with an enthalpy of sublimation of 51.0 kJ/mol.
>>> soluzione
$\ln(p/611.7) = -(51{,}000/8.314)(1/223.15 - 1/273.16) = -6134 \times 8.205\times10^{-4} = -5.033$, so $p = 611.7 \times e^{-5.033} = 4.0$ pascals.
:::

::: esercizio The enthalpy from two points [avanzato]
The vapour pressure of ice is 13.3 Pa at −39.8 °C and 4.0 Pa at −50.0 °C. Obtain the enthalpy of sublimation.
>>> soluzione
$\ln(13.3/4.0) = 1.201$. $(1/223.15 - 1/233.36) = 1.961\times10^{-4}$. $\Delta H = 8.314 \times 1.201/1.961\times10^{-4} = 5.09\times10^{4}$ joules per mole, that is, 50.9 kJ/mol.
:::

::: esercizio The depth of the liquid [medio]
At what depth does the temperature reach zero, starting from the surface at {{Tc|1}} degrees with a gradient of 14 degrees per kilometre?
>>> soluzione
$z = 39.8/14 = 2.84$ kilometres.
:::

::: esercizio The pressure at that depth [medio]
What is the lithostatic pressure at 2,840 metres, with a density of 2,700 kg/m³?
>>> soluzione
$p = \rho g z = 2700 \times {{g|2}} \times 2840 = 5.86\times10^{7}$ pascals, that is, 586 bar, to which is added the atmospheric pressure, which is negligible.
:::

::: esercizio The water activity [medio]
A brine contains 2.0 moles of magnesium chloride in 20.0 moles of water. Estimate the water activity with Raoult’s law, taking the dissociation as complete.
>>> soluzione
The salt gives 6.0 moles of ions. $a_w = 20.0/(20.0+6.0) = 0.769$. The real value is much lower, because the concentrated solution departs from ideal behaviour.
:::

::: esercizio The threshold of life [base]
A sample has a water activity of 0.58. Which known organisms would grow in it?
>>> soluzione
None: the value lies below 0.61, which is the lower limit documented for growth, reached by the most resistant xerophilic fungi.
:::

::: esercizio The specific consumption [medio]
A sample of 15 grams dissipates 0.21 watts. Is the value compatible with an active bacterial population?
>>> soluzione
The specific consumption is $0.21/0.015 = 14$ watts per kilogram, that is, far above a multicellular organism and far below a bacterium in active growth, which lies between 1,000 and 10,000. It is compatible with a small living fraction, around one per cent, or with a slowed metabolism.
:::

::: esercizio The entropy balance [avanzato]
A cell builds structures with a decrease in entropy of 0.45 J/K and gives off 2.6 kJ of heat at 280 K. Is the process compatible with the second law?
>>> soluzione
The surroundings gain $2600/280 = 9.29$ joules per kelvin. The balance is $-0.45 + 9.29 = +8.84$ joules per kelvin, positive, and therefore compatible.
:::

::: esercizio The yearly sublimation [avanzato]
With a flux of sublimation of $3.1\times10^{-7}$ kg/(m²·s), how many millimetres of ice are lost in a local year?
>>> soluzione
The year is {{year|0}} terrestrial days, that is, $2.10\times10^{7}$ seconds. The mass lost is $3.1\times10^{-7} \times 2.10\times10^{7} = 6.5$ kilograms per square metre, that is, $6.5/917 = 7.1\times10^{-3}$ metres, about 7.1 millimetres.
:::

::: esercizio The water in the pores [medio]
A cubic kilometre of basalt has a porosity of 0.031 and pores filled with water for 80%. How much water does it contain?
>>> soluzione
$10^9 \times 0.031 \times 0.80 = 2.5\times10^{7}$ cubic metres, that is, twenty-five million cubic metres.
:::

::: esercizio Habitable or inhabited [medio]
A sample shows liquid water, organic carbon, an exploitable chemical disequilibrium and no cells. What can be concluded?
>>> soluzione
That the environment satisfies at least three of the four requirements of habitability. The presence of organisms remains unproven, because the absence of cells in a sample may depend on the volume examined, on the method or on their real absence.
:::

::: esercizio The two explanations [avanzato]
A wall shows regular rounded structures with carbon. Which measurements would distinguish a biological origin from a mineral one?
>>> soluzione
The chemical form of the carbon, organic instead of carbonate; the ratio of carbon-12 to carbon-13, which organisms alter; the distribution of the sizes, wide in populations and narrow in deposits; the presence of internal structures on different scales, which minerals do not produce.
:::
