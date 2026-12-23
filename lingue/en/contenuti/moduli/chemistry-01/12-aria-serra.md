---
id: m12
titolo: How much the air of a greenhouse weighs
sottotitolo: Fermi estimate of the mass of air, of carbon dioxide and of water vapour beneath a dome of the greenhouses of {{colonia}}
tipo: stima
livello: base
minuti: 25
luogo: sito:serre
concetti: density of gases; units of measurement and conversions; matter, mass and weight; density of mixtures; uncertainty and significant figures
fonti: W. Wagner, A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance for general and scientific use, Journal of Physical and Chemical Reference Data 31 (2002) 387-535, for the vapour pressure of water; Book of the galaxy, chapter “Matter, properties and density”; the size of the dome and the humidity are stated assumptions
c-co2p: 100*co2
c-rc: 15
c-vol: 2/3*pi*rc^3
c-mair: co2*44.01+(1-co2)*28.01
c-rair: pPa*mair/1000/(8.314*T)
c-ma: rair*vol/1000
c-wc: co2*44.01/mair
c-mc: ma*wc
c-pv: 0.7*3.08
c-rv: pv*1000*0.018015/(8.314*T)
c-mv: rv*vol
c-pa: ma*1000*g/1000
c-ma2: 1.18*vol/1000
c-dd: (1-ma/ma2)*100
---
## The question {#domanda}

During a visit to the greenhouses of {{colonia}}, a student asks Wanjiru Kamau whether the air beneath the dome “weighs anything”. Wanjiru answers that it weighs more than the pallets of potting soil stacked at the end of the greenhouse, and the student does not believe her. A Fermi estimate, made with rounded numbers and stated assumptions, makes it possible to decide who is right and to understand on which data the answer depends.

## The hypotheses {#ipotesi}

1. The dome of the greenhouse is a hemisphere with a radius of about {{rc|0}} metres. Its internal volume is $\tfrac{2}{3}\pi r^3 \approx {{vol|0}}$ cubic metres. The volume occupied by plants, benches and tools is small compared with this and is neglected.
2. The air of the greenhouse has the same composition and the same pressure as the outside air, because the dome lets the outside air in: {{pBar|2}} bar, about {{co2p|0}}% of carbon dioxide and the rest treated as nitrogen. The inside temperature is {{Tc|0}} degrees.
3. The relative humidity in the greenhouse is 70%. At {{Tc|0}} degrees the saturated vapour pressure of water is about 3.08 kilopascals.

## The mass of the air {#aria}

With the average molar mass of the colony’s air, {{mair|2}} grams per mole, the density is about {{rair|3}} kilograms per cubic metre. The mass of the air contained in the dome is therefore

$$m_{\mathrm{air}} \approx {{rair|3}}\un{kg/m^3} \times {{vol|0}}\un{m^3} \approx {{ma|1}}\un{t} .$$

It is about {{ma|0}} tonnes. A pallet of potting soil weighs a few hundred kilograms; to equal the mass of the air a few dozen of them would be needed. Wanjiru was right, and by a wide margin.

The weight of this air, on the planet {{pianeta}}, is about {{pa|0}} kilonewtons. What holds it up is the air itself: the air inside is supported by the pressure of the air beneath it and, at the base, by the ground. For the same reason the weight of the air of a room goes unnoticed by whoever is in it: air presses in all directions, and on every surface the pressures from the two sides balance.

## The carbon dioxide {#co2}

Carbon dioxide is {{co2p|0}}% of the molecules of the air, but a larger fraction of its mass, because its molecules are heavier than the average. The mass fraction is obtained by multiplying the mole fraction by the ratio between the molar mass of carbon dioxide and the average one: about {{wc|2}}. In the dome there are therefore about {{mc|1}} tonnes of carbon dioxide.

For the plants of the greenhouse this is an interesting figure. On Earth the air contains a few hundred parts per million of carbon dioxide, and greenhouses on Earth often add some to speed up growth. On {{pianeta}} the problem is the opposite: carbon dioxide is extremely abundant, and the crops chosen for the colony have to tolerate concentrations that for many plants from Earth would be excessive.

## Water vapour {#vapore}

With a relative humidity of 70%, the partial pressure of the water vapour is about {{pv|2}} kilopascals. The density of the vapour is derived from the same gas equation used for the air, with the molar mass of water, 18.0 grams per mole:

$$\rho_v = \frac{p_v M_{\mathrm{H_2O}}}{RT} \approx {{rv|4}}\un{kg/m^3} .$$

In the dome there are about {{mv|0}} kilograms of vapour. If it all condensed on the cold walls during the night, it would give about {{mv|0}} litres of water: a quantity that those who work in the greenhouses know well, because they find it in the morning on the panes and on the floor.

## How far we can trust it {#errori}

The estimate depends above all on the radius of the dome, which appears cubed. An error of 10% on the radius becomes an error of about 33% on the volume and on all the calculated masses. The other data weigh less: the pressure and the temperature are measured every day by the colony’s station with uncertainties of a few thousandths, and the composition of the air is known to within a few percentage points. If the air were made entirely of nitrogen, the density would drop by about a fifth; if the greenhouse were slightly pressurised, it would rise.

For an estimate what counts is the order of magnitude. The mass of the air is several tonnes, that of the carbon dioxide a few tonnes, that of the vapour about a hundred kilograms. Writing {{ma|2}} tonnes would give an impression of precision that the data do not justify; two significant figures are already generous. Even with the radius uncertain by 10% the conclusion stands: the air of the greenhouse weighs more than dozens of pallets of potting soil.

## Counting the molecules {#molecole}

The same estimate can be pushed as far as the number of molecules. A cubic metre of the air of the greenhouse contains $p/(k_B T)$ molecules, with $k_B = 1.380649\cdot10^{-23}$ joules per kelvin: about $1.6\cdot10^{25}$. In the whole dome the molecules are therefore of the order of $10^{29}$. The number on its own says little; it becomes interesting if it is compared with the mass. Dividing the mass of the air by the number of molecules one obtains the average mass of a molecule, about $5.7\cdot10^{-26}$ kilograms, which multiplied by Avogadro’s number gives back the average molar mass, about 34 grams per mole. The sum comes back to itself: it is a good sign that the assumptions have been used consistently, and an introduction to the concept of the mole, which chemistry uses precisely to pass from measurable masses to numbers of particles.

## A check with the Earth {#terra}

The same calculation made for a greenhouse on Earth of the same size, at sea level and at 25 degrees, with air of density 1.18 kilograms per cubic metre, would give about {{ma2|1}} tonnes. On {{pianeta}} the mass of air is therefore lower by about {{dd|0}}%, while the pressure alone, lower by over a third, would suggest a greater difference: the carbon dioxide makes the colony’s air heavier per molecule, and partly compensates for the reduced pressure. A check of this type, made with a known case, is the simplest way of discovering a gross error in an estimate.

## Check questions {#controllo}

::: esercizio The larger dome [base]
The new greenhouses will have domes 20 metres in radius instead of 15. By how much does the mass of air they contain grow?
>>> soluzione
The mass is proportional to the volume, that is to the cube of the radius: $(20/15)^3 \approx 2.37$. The mass of air goes from about {{ma|0}} to about {{ma|0}} times 2.37, that is about 2.4 times as much. Anyone who multiplies by $20/15$ forgets that the volume depends on the cube of the dimensions.
:::

::: esercizio Dry air [medio]
On a dry day the relative humidity drops to 20%. How do the mass of the vapour and the total mass of the air in the dome change?
>>> soluzione
The mass of the vapour drops to $20/70$ of the previous value, about 32 kilograms. At the same pressure the place of the missing water molecules is taken by molecules of carbon dioxide and nitrogen, on average almost twice as heavy: the total mass of the air increases, by about one per cent. Humid air is therefore less dense than dry air, a result that surprises those who associate humidity with “heavy” air.
:::
