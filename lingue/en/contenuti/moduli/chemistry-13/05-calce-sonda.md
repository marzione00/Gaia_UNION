---
id: m05
titolo: The lime that dissolves less when hot
sottotitolo: The solubility of calcium hydroxide between zero and a hundred degrees, the table that the probe of the lime tank on {{pianeta}} uses to regulate the dosing, read as a set of data: calculated solubility products, a straight line that goes down and a comparison with the values in the tables
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: solubility product; molar solubility; solubility product and temperature; ion pairs and activity; orders of magnitude
fonti: D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 85th edition, CRC Press, 2004, section 8, solubility of inorganic compounds in water at different temperatures; D. W. Green, R. H. Perry (ed.), Perry’s Chemical Engineers’ Handbook, 8th edition, McGraw-Hill, 2008, section 2; Book of the galaxy, chapter “Solubility and heterogeneous equilibrium”, sections “From the solubility to the solubility product” and “Solubility product and temperature”
---
## The data {#dati}

To neutralise the acidic water of the mine, Halvor Strand uses milk of lime: calcium hydroxide suspended in water, in a tank set beside the automatic probe on the plain, which records its temperature and cloudiness. How much lime is really dissolved, and so ready to react, depends on the temperature. In the memory of the probe there is a solubility table, taken from handbooks on Earth, and Iker Olabarria proposes it to the class as an exercise in reading data.

| Temperature (°C) | Solubility (g per 100 g of water) | $s$ (mmol/L) | $K_{\mathrm{sp}} = 4s^3$ |
|---|---|---|---|
| 0 | 0.189 | 25.5 | $6.6\cdot10^{-5}$ |
| 20 | 0.173 | 23.4 | $5.1\cdot10^{-5}$ |
| 40 | 0.141 | 19.0 | $2.8\cdot10^{-5}$ |
| 60 | 0.121 | 16.3 | $1.7\cdot10^{-5}$ |
| 80 | 0.094 | 12.7 | $8.2\cdot10^{-6}$ |
| 100 | 0.076 | 10.3 | $4.3\cdot10^{-6}$ |

The third column is obtained by dividing the solubility by the molar mass of calcium hydroxide, 74.09 grams per mole, and treating a kilogram of water as a litre of solution; the fourth with the formula for a salt that releases one calcium and two hydroxides.

## First observation: a solubility that falls {#scende}

The solubility of calcium hydroxide decreases as the temperature rises: at a hundred degrees it is about two fifths of its value at zero. It is the opposite of the behaviour of most salts. The solubility product, which contains the solubility cubed, falls faster still, by a factor of about fifteen. For Halvor the consequence is practical: in winter, when the water in the tank is cold, more lime is dissolved, and the neutralisation is faster; in summer, or near the furnaces, less.

## Second observation: the van ’t Hoff line {#retta}

When the natural logarithm of the solubility product is plotted against the inverse of the absolute temperature, the six points lie almost on a straight line, with a positive slope of about 2800 kelvins. It is the same type of graph used for vapour pressures: the slope is $-\Delta H/R$, where $\Delta H$ is the heat of dissolution. A positive slope indicates a negative $\Delta H$: as it dissolves, calcium hydroxide releases heat. By Le Chatelier’s principle, on heating the equilibrium shifts towards the solid, and the solubility decreases. From the slope one obtains a heat of dissolution of about $-23$ kilojoules per mole.

## Third observation: the comparison with the calorimeter {#calorimetro}

Direct measurements with the calorimeter give for the dissolution of calcium hydroxide a heat of about $-16$ kilojoules per mole: the sign is the same, but the value obtained from the line is about forty per cent larger. The difference arises from the fact that the table gives concentrations, while the van ’t Hoff relation holds for activities, the effective concentrations. In a saturated solution of calcium hydroxide the ions are numerous enough to interact, and part of the calcium and hydroxide stays joined in pairs; these effects change with temperature, and add to the slope.

## Fourth observation: the table and the handbook {#manuale}

The school’s chemistry handbook gives for calcium hydroxide a solubility product of about $5\cdot10^{-6}$ at 25 degrees, ten times less than the value the table gives at 20 degrees. Both numbers are correct. The handbook gives the product of the activities, corrected for the interactions between the ions, the probe’s table the product of the concentrations. For so soluble a salt, with an ion concentration of a few hundredths of a mole per litre, the difference is large. For very sparingly soluble salts, such as silver chloride, the two quantities almost coincide. It is a lesson to remember: a solubility product must always be read with its definition beside it.

## What Halvor does with it {#uso}

To regulate the dosing, Halvor uses the measured solubility, which is what interests him: how much dissolved lime reaches the tanks. At ten degrees, the typical temperature of the water in the tunnels, the table gives about 1.8 grams per litre, that is, about 24 millimoles of calcium and twice that of hydroxide. Every litre of saturated solution can neutralise about 49 millimoles of acid; the suspended lime dissolves as the dissolved lime reacts, and keeps the solution saturated as long as any of it is left.

## Winter and summer {#stagioni}

Halvor also uses the table to plan the work of the plant. In the long winters of {{pianeta}}, when the water in the tank falls close to zero degrees, the dissolved lime reaches almost 1.9 grams per litre, and the neutralisation in the tanks is fast. In summer, when the tank warms in the light of the star to about twenty degrees, it falls to 1.7: about a tenth less. The difference seems small, but the rate at which the suspended lime dissolves to replace what has been used up also depends on the distance from saturation, and in summer the plant needs more vigorous stirring to keep up the same flow. The probe records the temperature every hour, and the control program regulates the speed of the stirrers accordingly.

## Why lime releases heat {#calore}

Iker asks the class to explain why calcium hydroxide, unlike most salts, releases heat as it dissolves. The answer lies in the balance between the two energies of dissolution. The calcium ion is small and has two charges, and strongly attracts water molecules: its hydration energy is very large. The hydroxide ion, for its part, forms hydrogen bonds with water. The two hydrations together release a little more energy than is needed to take the lattice apart, and the dissolution is slightly exothermic. By Le Chatelier’s principle, an equilibrium that releases heat shifts towards the reagents when it is heated: the solid forms again, and the solubility falls. The same reasoning holds for calcium carbonate and for gypsum above forty degrees.

## Questions {#esercizi}

::: esercizio The solubility at 50 degrees [medio]
Estimate the solubility of calcium hydroxide at 50 degrees by interpolating between 40 and 60 degrees, and calculate the solubility product of the concentrations.
>>> soluzione
About 0.131 grams per hundred grams of water, that is, about 17.7 millimoles per litre; $K_{\mathrm{sp}} = 4s^3 \approx 2.2\cdot10^{-5}$.
:::

::: esercizio The acid neutralised [medio]
How many litres of saturated solution of calcium hydroxide at 20 degrees are needed to neutralise 0.50 moles of acid?
>>> soluzione
The solution contains 23.4 millimoles of calcium and 46.8 of hydroxide per litre: it takes $0.50/0.0468 \approx 10.7$ litres.
:::

::: esercizio The difference between the seasons [medio]
How many more millimoles of hydroxide does a litre of saturated solution contain at 0 degrees than one at 20 degrees?
>>> soluzione
At 0 degrees the hydroxide is $2 \times 25.5 = 51.0$ millimoles, at 20 degrees $2 \times 23.4 = 46.8$: about 4.2 millimoles more.
:::
