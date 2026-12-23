---
id: m14
titolo: The gas that builds the terraces
sottotitolo: A bridge between the gas laws and geology: why the water of a spring on {{pianeta}} loses carbon dioxide when it gushes out, why with air so rich in this gas the terraces grow more slowly than on Earth, and why the bubbles are sixteen times smaller
tipo: ponte
livello: approfondisci
minuti: 50
luogo: raro:travertino
concetti: partial pressures and mole fractions; ideal gas equation of state; stoichiometry of gases; orders of magnitude
fonti: W. Stumm, J. J. Morgan, Aquatic Chemistry, 3rd edition, Wiley, 1996, chapter 4; R. Sander, Compilation of Henry’s law constants (version 5.0.0) for water as solvent, Atmospheric Chemistry and Physics 23 (2023) 10901-12440; A. Pentecost, Travertine, Springer, 2005; Book of the galaxy, chapter “Gases and the gaseous state”, section “Gas mixtures”
c-pco2: pBar*co2
c-co2p: 100*co2
---
## The pools on the slope {#vasche}

A few kilometres from {{colonia}}, on a slope of limestone, a spring feeds a staircase of travertine pools: shallow basins, edged by banks of pale stone, that go down one from another like steps. Darko Vuković climbs up there with two students to collect samples of water in steel bottles that seal tightly, because water just out of the rock contains a lot of dissolved gas and would lose it in an open bottle. The pools are a natural laboratory of gas chemistry: partial pressures and stoichiometry are enough to understand them.

## How much gas dissolves {#henry}

A gas in contact with water dissolves in it up to a concentration proportional to its partial pressure. It is the law that William Henry stated in 1803:

$$c = k_H\, P_{\mathrm{CO_2}} .$$

For carbon dioxide, at about twenty degrees, the constant $k_H$ is about 0.039 moles per litre per bar. With the partial pressure of the air of {{pianeta}}, about {{pco2|2}} bars, the water of the pools contains about 0.018 moles per litre of dissolved carbon dioxide. On Earth, at 0.00042 bars, it contains about 0.000016: a thousand times less. What counts is the partial pressure of the gas, that is, {{co2p|1}} per cent of the total pressure, and the dense air of nitrogen around it counts for little.

## Natural acid rain {#ph}

Part of the dissolved carbon dioxide reacts with the water to form carbonic acid, which releases hydrogen ions:

$$\mathrm{CO_2 + H_2O \rightleftharpoons H^+ + HCO_3^-} .$$

With an equilibrium constant of about $4\cdot10^{-7}$, rainwater in equilibrium with the air of {{pianeta}} has a pH close to 4, against about 5.6 for unpolluted rain on Earth. It is rain thirty times more acid, from natural causes alone. When it filters into the ground, it dissolves limestone much faster than rain on Earth does, and carries it away in the form of calcium and hydrogencarbonate ions.

## Water under pressure {#profondo}

Underground, the water that passes through the rock is further enriched in carbon dioxide, produced by the decomposition of organic matter or risen from the depths. In an aquifer where the partial pressure of the gas reaches about five bars, limestone dissolves up to about eleven millimoles of calcium per litre. The calculation follows from three combined equilibria, and the result has a simple form: the concentration of calcium grows with the cube root of the partial pressure of the carbon dioxide,

$$[\mathrm{Ca^{2+}}] \propto P_{\mathrm{CO_2}}^{1/3} .$$

## What happens when the water gushes out {#degassamento}

When the water comes to the surface, the partial pressure of the carbon dioxide to which it is exposed falls from the five bars of the aquifer to the {{pco2|2}} bars of the air. The water then contains too much gas, and loses it in bubbles. In losing carbon dioxide, it also loses the ability to keep the calcium in solution, and calcium carbonate precipitates:

$$\mathrm{Ca^{2+} + 2\,HCO_3^- \longrightarrow CaCO_3 + CO_2 + H_2O} .$$

Equilibrium with the planet’s air allows about five millimoles of calcium per litre: every litre of water therefore deposits about six millimoles of carbonate, 0.6 grams. On Earth, where the air contains very little carbon dioxide, the equilibrium falls to about half a millimole, and the same water would deposit more than a gram per litre. The carbon dioxide-rich air of {{pianeta}} thus slows the growth of the travertine, which continues as long as the aquifer stays much richer in gas than the air.

## The small bubbles {#bolle}

Every litre of water that gushes out releases about 0.18 moles of carbon dioxide: almost all of it is gas that was dissolved in excess, a small part comes from the reaction that forms the carbonate. At the pressure of the air of {{pianeta}}, by the equation of state,

$$V = \frac{nRT}{P} \approx \frac{0.18 \times 8.314 \times 293}{1.6\cdot10^{6}}\ \text{m}^3 \approx 0.28\ \text{L} .$$

On Earth, at one bar, the same gas would occupy about 4.4 litres. This is why the pools of {{pianeta}} froth much less than springs on Earth; the bubbles are small and rise slowly in water that is almost still. Darko’s students notice it at once, and he takes the opportunity to explain that the same quantity of gas, in moles, occupies a volume inversely proportional to the pressure.

## Why the pools have banks {#argini}

Carbonate is deposited fastest where the water flows in a fast, thin sheet, on the edge of each pool, because there it loses the gas more easily: the area of contact with the air is large and the water is stirred. The banks therefore grow more than the bottom, and the pools stay full. The same mechanism builds the terraces of Pamukkale, in Turkey, or those of Mammoth Hot Springs, in Yellowstone Park. On {{pianeta}} the terraces grow more slowly, but with the same shape: the geometry depends on the way the water loses the gas, more than on the quantity.

## Questions {#esercizi}

::: esercizio The spring on Earth [avanzato]
On a planet with a carbon dioxide partial pressure of 0.05 bars, how much calcium would remain in solution at equilibrium, if at {{pco2|2}} bars 5.0 millimoles per litre remain? Use the cube root law.
>>> soluzione
The ratio of the pressures is about $0.05/0.46 \approx 0.108$, its cube root about 0.48: about 2.4 millimoles per litre remain.
:::

::: esercizio The volume of the bubbles [medio]
A spring brings 3 litres of water a second, and each litre releases 0.18 moles of carbon dioxide. What volume of gas comes out every second into the air of {{pianeta}}, at 293 kelvins and 16 bars?
>>> soluzione
0.54 moles a second come out: $V = 0.54 \times 8.314 \times 293/(1.6\cdot10^6) \approx 8.2\cdot10^{-4}$ cubic metres, that is, about 0.8 litres a second.
:::
