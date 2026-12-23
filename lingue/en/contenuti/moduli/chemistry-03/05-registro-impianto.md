---
id: m05
titolo: Six weeks of records
sottotitolo: Electric charge, oxygen and hydrogen produced by the plant at {{colonia}}, read in moles to find out where the gas is being lost
tipo: dati
livello: applica
minuti: 40
luogo: sito:miniera
concetti: moles of electrons and Faraday constant; mole ratios in reactions; conversions between mass, moles and particles; molar mass; significant figures in molar calculations
fonti: E. Tiesinga et al., CODATA recommended values of the fundamental physical constants 2018, Reviews of Modern Physics 93 (2021) 025010, for the Faraday constant; F. M. Sapountzi, J. M. Gracia, C. J. Weststrate, H. O. A. Fredriksson, J. W. Niemantsverdriet, Electrocatalysts for the generation of hydrogen, oxygen and synthesis gas, Progress in Energy and Combustion Science 58 (2017) 1-35; Book of the galaxy, chapter “The mole and the amount of substance”
c-f: 96485.33
c-k: 1e9/f/4*31.998/1000
c-kh: 1e9/f/2*2.016/1000
c-o1: 4.41*k
c-o2: 4.38*k
c-o3: 4.45*k
c-o4: 4.47*k
c-o5: 4.40*k
c-o6: 4.43*k
c-e1: 354.8/o1*100
c-e2: 352.1/o2*100
c-e3: 357.9/o3*100
c-e4: 343.0/o4*100
c-e5: 341.2/o5*100
c-e6: 357.0/o6*100
c-h4: 45.4/(4.47*kh)*100
c-h5: 44.7/(4.40*kh)*100
c-lost: (o4*0.97-343.0)+(o5*0.97-341.2)
---
## The register {#registro}

Beside the ice mine, in the control room of the electrolysis plant, Amara Okonkwo keeps a weekly register with three main columns: the electric charge that has passed through the cells, measured by the power supplies, and the masses of oxygen and hydrogen measured by the meters at the outlet, after the gases have been dried. The six most recent weeks are these.

| Week | Charge (10⁹ C) | Oxygen (kg) | Hydrogen (kg) |
|---:|---:|---:|---:|
| 1 | 4.41 | 354.8 | 44.7 |
| 2 | 4.38 | 352.1 | 44.4 |
| 3 | 4.45 | 357.9 | 45.1 |
| 4 | 4.47 | 343.0 | 45.4 |
| 5 | 4.40 | 341.2 | 44.7 |
| 6 | 4.43 | 357.0 | 45.0 |

The masses are given to four significant figures, the charge to three. At first glance the weeks look alike. A reading in moles shows that they are not.

## From charge to expected oxygen {#atteso}

Every mole of molecular oxygen requires four moles of electrons, and the charge of a mole of electrons is the Faraday constant, about 96,485 coulombs. A billion coulombs therefore corresponds to

$$\frac{10^9\un{C}}{96{,}485\un{C/mol}} \approx 10{,}364\un{mol}\ \text{of electrons},$$

that is, to 2591 moles of oxygen, or about {{k|2}} kilograms. Multiplying by the charge of each week gives the oxygen the plant would produce if every electron formed its share of gas. The ratio between the oxygen measured and that expected is the faradaic efficiency.

| Week | Expected oxygen (kg) | Efficiency |
|---:|---:|---:|
| 1 | {{o1|1}} | {{e1|1}}% |
| 2 | {{o2|1}} | {{e2|1}}% |
| 3 | {{o3|1}} | {{e3|1}}% |
| 4 | {{o4|1}} | {{e4|1}}% |
| 5 | {{o5|1}} | {{e5|1}}% |
| 6 | {{o6|1}} | {{e6|1}}% |

## The reading {#lettura}

In weeks 1, 2, 3 and 6 the efficiency stays steadily around 97%, the normal value for the colony’s cells. In weeks 4 and 5 it falls to between 92 and 94%. The difference, around four points, is much larger than the oscillations of the other weeks, which are a few tenths of a point; with masses measured to a tenth of a kilogram in over three hundred, the uncertainty of the measurement is not enough to explain it. Something has changed.

There are two possible causes, and the register makes it possible to tell them apart. The first is gas crossing the membrane that separates the compartments of the cells: the hydrogen that migrates towards the oxygen recombines to form water, and uses up hydrogen and oxygen in the ratio of two to one, the mole ratio of the reaction that forms water. In this case both gases would decrease. The second is a loss after production, for example from a fitting on the oxygen line: in this case only the oxygen would decrease.

The hydrogen efficiency, calculated in the same way with two moles of electrons per mole of hydrogen, is {{h4|1}}% in week 4 and {{h5|1}}% in week 5: it is normal. The hydrogen is produced regularly; it is the oxygen that is missing on arrival. The conclusion is a leak on the oxygen line, and indeed the inspection in week 5 found a loose fitting between the compressors and the tanks. With the fitting repaired, week 6 went back to 97%.

## A check with the water {#acqua}

Amara has a third series of data, absent from the main table: the level of the purified-water tanks that feed the cells. In week 4 the water consumed, obtained from the difference in level and from the density, was about 403 kilograms, that is, about 22,370 moles. If all that water was split, it produced about 11,190 moles of oxygen, about 358 kilograms: just the quantity expected with the normal efficiency of 97%. The water was therefore split regularly, and the missing gas was produced and then lost. It is an independent confirmation of the diagnosis made with the hydrogen, obtained with a different instrument, and it is the kind of cross-check that makes a conclusion drawn from a register reliable.

## The register as a graph {#grafico}

Plotted on a graph against the week, the hydrogen efficiencies form an almost flat line around 97%, while those of oxygen show a dip in weeks 4 and 5. On the graph Amara has drawn a band of normality, as wide as the oscillations observed in the preceding months, about three tenths of a point above and below the average value. A point outside the band is a signal to be investigated. It is the principle of the control charts used in industry: instead of asking whether a value is “good”, one asks whether it is compatible with the usual variability of the process.

## How much oxygen was lost {#perdita}

Comparing weeks 4 and 5 with the normal efficiency of 97%, the oxygen lost in the two weeks is about {{lost|0}} kilograms. With a consumption of about 0.84 kilograms a day per person, it corresponds to a little more than half a day’s breathing for the whole colony, or to a little more than a month for a single person. The leak never put the settlers in danger, because the tanks always hold a reserve of many weeks, but had it stayed hidden for months it would have reduced that reserve significantly.

## Precautions {#cautele}

The reading of the register rests on some assumptions that Amara states in her note. The first is that the gas meters are correctly calibrated: an oxygen meter that drifts slowly would mimic a leak. For this reason the meters are compared every month with an independent measurement, by weighing a tank filled in a known time. The second is that the charge measured by the power supplies all passes through the cells; a stray current towards the frame of the plant would lower the efficiency of both gases. The third concerns the figures: an efficiency calculated to four figures makes sense only if the charge is known with the same precision, and here it is known to three. Differences of a few tenths of a point between the normal weeks should therefore not be interpreted.

## Check questions {#controllo}

::: esercizio A damaged membrane [medio]
In a week with a charge of $4.40\cdot10^9$ coulombs the register reports 330.0 kilograms of oxygen and 41.6 of hydrogen. Calculate the two efficiencies and give the most likely cause.
>>> soluzione
The expected oxygen is about {{o5|1}} kilograms and the efficiency about 90.5%; the expected hydrogen is about 46.0 kilograms and the efficiency about 90.5%. Both fall in the same proportion: the most likely cause is gas crossing the membrane, with recombination into water.
:::

::: esercizio The water consumed [base]
How much water did the plant consume in week 1, if the faradaic efficiency is 97% and the missing gas recombined into water inside the cells?
>>> soluzione
The net water split corresponds to the gases that came out: 354.8 kilograms of oxygen are about 11,088 moles, which require 22,176 moles of water, about 399.5 kilograms. The water recombined in the cells is not consumed, because it goes back to being water.
:::
