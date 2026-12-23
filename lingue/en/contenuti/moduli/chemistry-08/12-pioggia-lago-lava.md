---
id: m12
titolo: How acid the rain is under the plume
sottotitolo: An estimate, made on the edge of the lava lake of {{pianeta}}, of the acidity of the rain produced by the carbon dioxide of the atmosphere and by a trace of sulfur dioxide, which shows how much the shape of a molecule weighs
tipo: stima
livello: applica
minuti: 40
luogo: raro:lava
concetti: shape and polarity; vector sum of dipoles; orders of magnitude; multiple bonds and unpaired electrons
fonti: R. Sander, Compilation of Henry’s law constants (version 5.0.0) for water as solvent, Atmospheric Chemistry and Physics 23 (2023) 10901-12440; J. H. Seinfeld, S. N. Pandis, Atmospheric Chemistry and Physics, 3rd edition, Wiley, 2016, chapter 7; C. Oppenheimer, P. Francis, J. Stix, Depletion rates of sulfur dioxide in tropospheric volcanic plumes, Geophysical Research Letters 25 (1998) 2671-2674; Book of the galaxy, chapter “Molecular geometry and VSEPR”, section “Shape and polarity”
c-co2p: 100*co2
c-pco2: pBar*co2
---
## The lava lake {#lago}

At the bottom of a pit crater some ten metres deep, a few hours from {{colonia}}, a lava lake about thirty metres across is seething. From its surface rises a continuous plume of vapour and gas, which the wind carries southwards. Obiageli Ezeh goes there every month with an ultraviolet spectrometer which, pointed through the plume, measures how much sulfur dioxide passes: on average some twenty tonnes a day, that is, a few moles a second. Part of that gas ends up in the rain of the farming villages downwind, and the council asks how acid that rain can become. Obiageli answers with an estimate.

## The hypotheses {#ipotesi}

The estimate rests on three simplifying assumptions. The raindrops are in equilibrium with the air they fall through. The quantity of gas that dissolves is proportional to its partial pressure, according to Henry’s law, with the constants measured at 25 degrees. Part of the dissolved gas reacts with the water and releases hydrogen ions, according to a known equilibrium constant. The temperature of the clouds of {{pianeta}}, above 25 degrees in the lower layers, would reduce the solubility a little; for an order of magnitude the constants at 25 degrees are enough.

## Rain without a volcano {#anidride}

The atmosphere of {{pianeta}} contains {{co2p|1}} per cent of carbon dioxide at a pressure of about {{pBar|1}} bars: the partial pressure of the gas is about {{pco2|3}} bars, more than two hundred times the Earth’s. With a Henry constant of 0.034 moles per litre per bar, a drop of water dissolves about 0.003 moles of it per litre. A small part reacts with the water, forming hydrogen ions and hydrogencarbonate ions, with a constant of $4.5\cdot10^{-7}$; the concentration of hydrogen ions is about the square root of the product of the constant and the dissolved concentration:

$$[\mathrm{H^+}] \approx \sqrt{4.5\cdot10^{-7} \times 0.003} \approx 3.7\cdot10^{-5}\ \text{mol/L} ,$$

that is, a pH of about 4.4. On {{pianeta}}, therefore, even the rain far from the volcanoes is acid, much more so than rain on Earth, which from carbon dioxide alone has a pH of about 5.6. Carbon dioxide, non-polar and not very soluble, makes up for it by quantity: there is a very great deal of it.

## Rain under the plume {#diossido}

Under the plume, a few kilometres from the lake, the sulfur dioxide has been diluted to about one part per million of the air, that is, a partial pressure of about two millionths of a bar: over forty thousand times less than carbon dioxide. Its Henry constant, however, is about 1.2 moles per litre per bar, thirty-five times larger, and the fraction that reacts with the water is much greater, with a constant of $1.3\cdot10^{-2}$. The dissolved concentration is about $1.2 \times 2\cdot10^{-6} = 2.4\cdot10^{-6}$ moles per litre, and

$$[\mathrm{H^+}] \approx \sqrt{1.3\cdot10^{-2} \times 2.4\cdot10^{-6}} \approx 1.8\cdot10^{-4}\ \text{mol/L} ,$$

a pH of about 3.75. A trace of polar gas, present in a quantity forty thousand times smaller, makes the rain five times more acid than all the carbon dioxide of the atmosphere.

## Where the difference comes from {#differenza}

Two factors multiply the effect of sulfur dioxide. The first is solubility: the bent molecule, with a dipole moment of 1.63 debyes, interacts with water molecules much more than linear, non-polar carbon dioxide. The second is the reaction with water: dissolved sulfur dioxide gives up hydrogen ions with a constant thirty thousand times larger. This difference too has to do with the structure of the molecules, and will be taken up again in the chapters on acids. The estimate shows the weight of the first factor: with the solubility of carbon dioxide, the trace of sulfur dioxide would by itself produce a pH of about 4.5, and would lower that of ordinary rain by barely a tenth of a unit.

## The shape hidden in the constants {#costanti}

The council asks where the numbers used in the estimate come from. Obiageli explains that Henry constants are measured in the laboratory, by dissolving the gas in water at a known pressure, and that their values sum up in a single number all the interactions between the dissolved molecule and the water that surrounds it. A bent, polar molecule like sulfur dioxide orients the water molecules around it, which turn their hydrogens towards its oxygens and their oxygen towards its sulfur; a linear, non-polar molecule like carbon dioxide finds only weak attractions there. The shape, in this sense, is already contained in the constants, and the estimate uses it without naming it.

## What the estimate is worth {#incertezze}

Obiageli lists in the register the reasons for treating the estimate with caution. Dissolved sulfur dioxide is oxidised within a few hours to sulfuric acid, which is much stronger, and the real rain under a plume can be more acid than the estimate, with a pH close to 3 or even less. The concentration of the gas in the plume varies with the wind by a factor of ten from one day to the next. Cloud drops, much smaller than raindrops, reach equilibrium quickly, while large drops may pass through the plume too fast. For an order of magnitude, however, the conclusion holds: under the plume the rain has a pH between 3 and 4, against about 4.4 on the rest of the planet.

## The council {#consiglio}

The council decides to move the most sensitive crops out of the prevailing wind and to collect rainwater for the greenhouses only on days when the plume goes elsewhere, checking the pH of every collection. The estimate, made in an hour with three constants and two square roots, has guided a decision that concerns the food of the whole colony.

## Questions {#esercizi}

::: esercizio The flow of the lake [base]
The lake emits twenty tonnes of sulfur dioxide a day. How many moles a second is that, with a molar mass of 64.07 grams per mole?
>>> soluzione
$2\cdot10^{7}/64.07 \approx 3.1\cdot10^{5}$ moles a day, that is, about $3.1\cdot10^{5}/86{,}400 \approx 3.6$ moles a second.
:::

::: esercizio Ten times more [medio]
If the wind brought to the village a plume ten times more concentrated, with a partial pressure of sulfur dioxide of $2\cdot10^{-5}$ bars, what pH would the rain have according to the same estimate?
>>> soluzione
The dissolved concentration rises to $2.4\cdot10^{-5}$, and $[\mathrm{H^+}] \approx \sqrt{1.3\cdot10^{-2} \times 2.4\cdot10^{-5}} \approx 5.6\cdot10^{-4}$: a pH of about 3.25, half a unit lower.
:::
