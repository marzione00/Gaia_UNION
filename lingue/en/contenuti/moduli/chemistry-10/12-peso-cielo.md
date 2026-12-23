---
id: m12
titolo: How much the sky weighs
sottotitolo: An estimate, made among the crescent dunes of the coast of {{pianeta}}, of the mass of air above every square metre and of the planet’s whole atmosphere, of the number of its molecules and of the quantity of carbon dioxide it contains, compared with the Earth
tipo: stima
livello: applica
minuti: 40
luogo: raro:barcane
concetti: pressure and its units; density and molar mass of gases; partial pressures and mole fractions; Avogadro's law and molar volume; orders of magnitude
fonti: K. E. Trenberth, L. Smith, The mass of the atmosphere: a constraint on global analyses, Journal of Climate 18 (2005) 864-875; J. M. Wallace, P. V. Hobbs, Atmospheric Science: An Introductory Survey, 2nd edition, Academic Press, 2006, chapter 1; Book of the galaxy, chapter “Gases and the gaseous state”, sections “Pressure” and “Gas mixtures”
c-col: pPa/g
c-col1: pPa/g/1000
c-sup: 4*pi*(R*1000)^2
c-matm: pPa/g*4*pi*(R*1000)^2
c-nmol: pPa/g*4*pi*(R*1000)^2/0.0285
c-mco2: pPa/g*4*pi*(R*1000)^2*co2*44/28.5
---
## The wind on the dunes {#dune}

On the coast south of {{colonia}} the wind shapes crescent dunes, barchans, which advance slowly with their horns pointing downwind. Ingibjörg Eiríksdóttir is accompanying a group of students there to install an anemometer. As they work, the sand runs over their rigid suits, pushed by a wind of three metres per second, which in the dense air pushes like a strong wind on Earth. A student asks how much all that air weighs. Ingibjörg answers with an estimate in five steps.

## First step: the column of air {#colonna}

The pressure at the ground is the weight of the air standing above every square metre, divided by the area. On one square metre of {{pianeta}}, with a pressure of about {{pBar|1}} bars, that is, {{pPa|0}} pascals, and a gravity of {{g|2}} metres per second squared, the mass of the column of air is

$$m = \frac{P}{g} ,$$

that is, about {{col|0}} kilograms, {{col1|0}} tonnes. On Earth the same column weighs about ten tonnes: on {{pianeta}} every square metre of ground bears the mass of about seventeen of the Earth’s columns of air. The pressure is sixteen times the Earth’s, and the slightly lower gravity adds the rest, because more mass is needed to sustain the same pressure.

## Second step: the whole atmosphere {#totale}

Multiplying by the surface of the planet, a sphere of radius {{R|0}} kilometres and area $4\pi R^2 \approx {{sup}}$ square metres, gives the mass of the whole atmosphere: about {{matm}} kilograms. The Earth’s atmosphere has about $5.1\cdot10^{18}$: that of {{pianeta}} is about fifteen times more massive. The calculation neglects the fact that the air above mountains is shorter, and that gravity decreases a little with altitude, but for an order of magnitude it is enough.

## Third step: the molecules {#molecole}

With an average molar mass of about 28.5 grams per mole, like the one measured by the sounding balloons, that mass corresponds to about {{nmol}} moles, that is, multiplying by the Avogadro number, to about $1.6\cdot10^{45}$ molecules. It is a number that defeats the imagination: if every molecule were a grain of sand one millimetre across, all together they would form a cube more than a billion kilometres wide, about eight times the distance between the Earth and the Sun.

## Fourth step: carbon dioxide {#co2}

The air contains 2.9 per cent of carbon dioxide in moles. By mass the percentage is a little higher, because carbon dioxide molecules, 44 grams per mole, are heavier than the average: about 4.5 per cent. The atmosphere of {{pianeta}} therefore contains about {{mco2}} kilograms of carbon dioxide. The Earth’s atmosphere, with about 420 parts per million, contains about $3\cdot10^{15}$: a thousand times less. It is this enormous quantity of carbon dioxide, together with the dense air that holds it, that gives the planet its strong greenhouse effect.

## Fifth step: the wind and the room {#vento}

As the group goes back, Ingibjörg adds two estimates closer to experience. The density of the outside air is, by the equation of state,

$$\rho = \frac{PM}{RT} \approx \frac{1.6\cdot10^{6} \times 0.0285}{8.314 \times 293} \approx 19\ \text{kg/m}^3 ,$$

almost sixteen times that of the Earth’s air at sea level. The wind pushes an obstacle with a pressure proportional to $\tfrac{1}{2}\rho v^2$: at three metres per second, about 84 pascals. On Earth, the same push would take a wind of about twelve metres per second, the kind that sways the large branches of trees. This is why the dunes of the coast move even with winds that to someone from Earth would seem breezes: the sand feels the push, which depends on the density, more than the speed.

The second estimate concerns a room of sixty cubic metres. Filled with outside air, it would contain more than a tonne of gas, about 1100 kilograms; filled with the colony’s air, at one bar, it contains about 72. The difference explains why the airlocks of {{colonia}} have sturdy pumps: to empty one of only ten cubic metres, almost two hundred kilograms of gas have to be moved.

## What is learnt {#lezione}

The estimate shows how far a single measurement, the pressure at the ground, can take us. Together with the planet’s gravity and radius, it gives the mass of the atmosphere; together with the molar mass, the number of molecules; together with the composition, the mass of each gas. The same operations, repeated with the data of the probes, make it possible to compare the atmosphere of one planet with that of another without ever really weighing them.

## What the estimate neglects {#trascura}

Before closing the notebook, Ingibjörg lists the simplifications. She has treated the planet as a smooth sphere, while mountains and sea beds change the pressure at the ground from one place to another: above a plateau the column is shorter, above an ocean trench, in place of the air, there is water. She has used the gravity at the ground for the whole column, while at an altitude of a hundred kilometres gravity is a little lower: for an atmosphere concentrated almost entirely in the first thirty kilometres, the error is a few thousandths. She has neglected water vapour, which changes the average molar mass by a few thousandths. None of these simplifications changes the order of magnitude, and this is precisely the strength of an estimate: a few reliable numbers, combined with simple laws, give a result trustworthy to within a few per cent, and show at once which data would serve to improve it.

## Questions {#esercizi}

::: esercizio The Earth’s column [medio]
Calculate the mass of the column of air on one square metre of the Earth, with a pressure of 101,325 pascals and a gravity of 9.81 metres per second squared.
>>> soluzione
$m = 101{,}325/9.81 \approx 10{,}300$ kilograms, a little over ten tonnes.
:::

::: esercizio The carbon dioxide above a square metre [medio]
How many kilograms of carbon dioxide are there in the column of air above one square metre of {{pianeta}}, with a mass fraction of 4.5 per cent?
>>> soluzione
$0.045 \times {{col|0}} \approx 8000$ kilograms: about eight tonnes of carbon dioxide above every square metre, against about 6.6 kilograms on Earth.
:::
