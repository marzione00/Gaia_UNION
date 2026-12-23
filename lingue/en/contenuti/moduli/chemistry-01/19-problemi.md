---
id: m19
titolo: Problems
sottotitolo: Thirteen problems on three levels, from the conversion of the units of density to the porosity of a rock, by way of balloons, drums, mixtures and crowns
tipo: problemi
livello: applica
minuti: 80
luogo: base
concetti: matter, mass and weight; definition of density; units of measurement and conversions; density of gases; density and temperature; Archimedes' principle; floating and relative density; measuring the density of solids and liquids; uncertainty and significant figures; propagation of uncertainty in a ratio; density of mixtures; separation techniques; conservation of mass
fonti: original problems written for this planet; density data from W. M. Haynes (ed.), CRC Handbook of Chemistry and Physics, 97th edition, CRC Press, 2016; Book of the galaxy, chapter “Matter, properties and density”, exercises
c-mair: co2*44.01+(1-co2)*28.01
c-rair: pPa*mair/1000/(8.314*T)
c-w1: 80*g
c-rn2: pPa*0.02801/(8.314*T)
c-mb: rair*50
c-ma: rair*4/3*pi*0.15^3*1000
---
## The data {#dati}

Some problems use the numbers of {{pianeta}} and of the places around {{colonia}}: the gravity of {{g|2}} metres per second squared, the pressure of {{pBar|2}} bar, the temperature of {{Tc|0}} degrees, that is {{T|1}} kelvins, and air with an average molar mass of {{mair|1}} grams per mole and a density of about {{rair|3}} kilograms per cubic metre. The others are general. When needed, use these densities in grams per cubic centimetre: water 0.997 at the colony’s temperature, ice 0.917, ethanol 0.789, quartz 2.65, aluminium 2.70, iron 7.87, copper 8.96, silver 10.49, gold 19.32. The gas constant is 8.314 joules per mole per kelvin.

## How to tackle them {#metodo}

Every density problem comes down to three questions. What is known among mass, volume and density, and in which units? Does the problem involve a fluid and a buoyant force, and in this case are two densities being compared? Are the implicit assumptions, such as the temperature, the rule of additive volumes or the absence of pores, reasonable for the material in question? Before passing to the numbers it is worth writing the relation to be used in symbolic form and checking that the units are consistent.

A result should always be put through a plausibility check. The density of a common solid lies between half a gram and some twenty grams per cubic centimetre; that of a gas at ordinary pressures is of the order of one kilogram per cubic metre, a thousand times less than a liquid. An immersed fraction greater than one means that the body sinks, and the problem has to be reformulated. The solutions that follow indicate, where it is useful, the check used.

## Basic level {#base}

::: esercizio Conversions [base]
Express in kilograms per cubic metre the density of copper and in grams per cubic centimetre that of the air of {{pianeta}}.
>>> soluzione
Copper: $8.96 \times 1000 = 8960$ kilograms per cubic metre. Air: {{rair|3}} divided by 1000, that is about $9\cdot10^{-4}$ grams per cubic centimetre. Check: a gas is about a thousand times less dense than a liquid.
:::

::: esercizio The weight of a settler [base]
A settler with a suit has a mass of 80 kilograms. How much does he weigh on {{pianeta}}? What mass would an electronic balance calibrated on Earth show?
>>> soluzione
The weight is $80 \times {{g|2}} \approx {{w1|0}}$ newtons. The balance, which divides by 9.81, would show ${{w1|0}}/9.81 \approx 82$ kilograms.
:::

::: esercizio An ingot [base]
An ingot of 5.0 by 4.0 by 2.0 centimetres has a mass of 314 grams. Which metal may it be?
>>> soluzione
Volume 40 cubic centimetres, density $314/40 \approx 7.85$: compatible with iron or with a common steel.
:::

::: esercizio Ice in ethanol [base]
Does an ice cube float or sink in pure ethanol?
>>> soluzione
It sinks, because the density of ice, 0.917, exceeds that of ethanol, 0.789. It is a quick way of telling ethanol from water.
:::

## Intermediate level {#medio}

::: esercizio The density of nitrogen [medio]
Work out the density of pure nitrogen at the temperature and pressure of {{colonia}}, with a molar mass of 28.01 grams per mole, and compare it with that of the colony’s air.
>>> soluzione
$\rho = pM/(RT) \approx {{rn2|3}}$ kilograms per cubic metre, less than that of the air, {{rair|3}}, because the air contains carbon dioxide, which is heavier. Check: the ratio between the densities coincides with the ratio between the molar masses, 28.01 and {{mair|1}}.
:::

::: esercizio Hydrostatic weighing [medio]
A sample has a mass of 245.0 grams in air and 151.2 grams immersed in water at 0.997. Work out the density and its uncertainty, if every weighing is uncertain by 0.1 grams.
>>> soluzione
The loss is 93.8 grams, the volume about 94.1 cubic centimetres, the density $245.0/93.8 \times 0.997 \approx 2.60$. The uncertainty of the loss is about 0.14 grams, that is 0.15%, and it dominates: the density is $2.604 \pm 0.004$.
:::

::: esercizio The gold alloy [medio]
An alloy of gold and silver has a density of 17.0. With the rule of additive volumes, what is the mass fraction of gold?
>>> soluzione
$w = (1/17.0 - 1/10.49)/(1/19.32 - 1/10.49) \approx (0.05882 - 0.09533)/(0.05176 - 0.09533) \approx 0.84$.
:::

::: esercizio The raft [medio]
A wooden raft with a density of 0.60 and a volume of 0.50 cubic metres floats on the lake. What maximum load can it carry without sinking?
>>> soluzione
Fully submerged it displaces 500 kilograms of water; its mass is 300 kilograms. The maximum load is about 200 kilograms, on any planet.
:::

::: esercizio The sounding balloon [medio]
A sounding balloon of 50 cubic metres full of light gas has to lift its envelope and instruments. How much mass of air does it displace in {{colonia}}?
>>> soluzione
It displaces about ${{rair|3}} \times 50 \approx {{mb|1}}$ kilograms of air. The total mass of gas, envelope and instruments must stay below this value for the balloon to rise.
:::

## Advanced level {#avanzato}

::: esercizio The mixed sand [avanzato]
A sand of quartz and magnetite, with grain densities of 2.65 and 5.18, has a grain density of 3.40. Work out the volume fraction and the mass fraction of magnetite.
>>> soluzione
With the volume fractions: $3.40 = 2.65 + \varphi(5.18 - 2.65)$, so $\varphi \approx 0.30$. By mass: $w = 0.30 \times 5.18/3.40 \approx 0.45$. Check: the denser component weighs more than its share of the space.
:::

::: esercizio Water freezing in the pipe [avanzato]
A closed pipe contains one litre of water at zero degrees, with a density of 0.99984. By how much does the volume increase when it all freezes?
>>> soluzione
The mass, 999.8 grams, is conserved. The ice occupies $999.8/0.917 \approx 1090$ cubic centimetres, about 90 more: an increase of 9%, which the pipe cannot accommodate.
:::

::: esercizio Porosity [avanzato]
A brick has a dry mass of 2.10 kilograms, a saturated mass of 2.31 and an immersed mass of 1.24. Work out the open porosity and the bulk density.
>>> soluzione
Open porosity: $(2.31 - 2.10)/(2.31 - 1.24) \approx 0.196$, about 20%. External volume about 1.07 litres, bulk density $2.10/1.07 \approx 1.96$ kilograms per litre.
:::

::: esercizio The air in the ball [avanzato]
A ball 15 centimetres in radius contains the colony’s air at the outside pressure. How much mass of air does it contain, and is it worth taking account of it when weighing the ball on kitchen scales?
>>> soluzione
The volume is about 14.1 litres and the mass of air about {{ma|1}} grams. The buoyant force of the outside air compensates for this mass, so the scales measure only the casing: the air inside counts if the ball is inflated to a pressure greater than the outside one.
:::
