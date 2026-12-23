---
id: m02
titolo: Density, reactions and gas mixtures
sottotitolo: How the equation of state gives the density of a gas and its molar mass, how it enters into the stoichiometry of reactions that produce gases and how it describes mixtures by partial pressures, at the weather station of {{pianeta}}
tipo: capitolo
livello: applica
minuti: 65
luogo: sito:stazione
concetti: density and molar mass of gases; stoichiometry of gases; partial pressures and mole fractions; ideal gas equation of state; Avogadro's law and molar volume; orders of magnitude
fonti: J. Dalton, Experimental enquiry into the proportion of the several gases or elastic fluids, constituting the atmosphere, Memoirs of the Literary and Philosophical Society of Manchester 1 (1805) 244-258; Lord Rayleigh, W. Ramsay, Argon, a new constituent of the atmosphere, Philosophical Transactions of the Royal Society A 186 (1895) 187-241; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 6-4 and 6-6; Book of the galaxy, chapter “Gases and the gaseous state”, sections from “Density and molar mass” to “Gas mixtures”
c-ra: pPa*(28.0*(1-co2)+44.0*co2)/1000/(8.314*T)
c-rhe: pPa*0.004/(8.314*T)
c-pco2: pBar*co2
c-co2p: 100*co2
---
## The station {#stazione}

The weather station of {{pianeta}} stands on a hill a few kilometres from {{colonia}}, above the line of the coast. Ingibjörg Eiríksdóttir runs it: every morning she launches a sounding balloon that rises for tens of kilometres, measuring the pressure, temperature, humidity and composition of the air. Before each launch she has to do three sums: how much gas to put into the balloon, how much the air the balloon displaces will weigh, which gases it will meet on the way up. All three are done with the equation of state of ideal gases, applied in different ways.

## The density of a gas {#densita}

Since the number of moles is the mass divided by the molar mass, $n = m/M$, the equation of state can be written in terms of the density $\rho = m/V$:

$$\rho = \frac{PM}{RT} .$$

The density of a gas is proportional to its molar mass and to the pressure, and inversely proportional to the absolute temperature. On Earth, at 25 degrees and one bar, air has a density of 1.17 grams per litre, helium 0.16. On {{pianeta}}, at a pressure of about {{pBar|1}} bars and at the average temperature, helium has a density of about {{rhe|2}} kilograms per cubic metre; the air, if the rest of its gases were nitrogen as on Earth, about {{ra|1}}. Every cubic metre of helium in the balloon displaces a cubic metre of air that weighs sixteen kilograms more: a balloon of one cubic metre lifts the weight of a suitcase.

## From density to molar mass {#massa-molare}

Turning the formula round, $M = \rho RT/P$: by measuring the density of a gas at known temperature and pressure one obtains its molar mass. In the nineteenth century this was the method for determining the molar masses of many volatile substances. In 1894 Lord Rayleigh noticed that the nitrogen obtained from air, by removing its oxygen, moisture and carbon dioxide, was denser by about half a per cent than nitrogen obtained from chemical compounds such as ammonia. Together with William Ramsay he discovered the cause: air contained an unknown gas, heavier and inert, which they called argon. A difference of half a per cent in a density had revealed a new element.

Ingibjörg uses the same method to check the gases collected by the balloons: a glass vessel of known volume, weighed empty and then full at known pressure and temperature, gives the average molar mass of the mixture to an accuracy of a few thousandths. For a mixture, the average molar mass is the sum of the molar masses of the components weighted by their mole fractions.

## Gases in reactions {#reazioni}

The equation of state links the volume to the amount of substance, and makes it possible to apply stoichiometry to reactions in which gases appear. When gaseous reactants and products are measured at the same temperature and pressure, their volumes stand in the same ratios as the coefficients of the reaction: Gay-Lussac had observed it in 1808, and it is a direct consequence of Avogadro’s law. In the combustion of methane,

$$\mathrm{CH_4} + 2\,\mathrm{O_2} \longrightarrow \mathrm{CO_2} + 2\,\mathrm{H_2O} ,$$

one litre of methane consumes two litres of oxygen and produces one litre of carbon dioxide and two of water vapour, if all the volumes are measured under the same conditions.

The station produces the hydrogen for some balloons by electrolysis of water, $2\,\mathrm{H_2O} \rightarrow 2\,\mathrm{H_2} + \mathrm{O_2}$. One kilogram of water, 55.5 moles, gives 55.5 moles of hydrogen and half as many of oxygen. At one bar and 25 degrees the hydrogen would occupy about 1380 litres; compressed to the outside pressure of {{pianeta}}, to inflate a balloon that has to leave from the ground, it occupies sixteen times less, about 85 litres.

## Mixtures and partial pressures {#miscele}

In a mixture of gases that do not react with one another, each component behaves as if it were alone in the container. The pressure it would exert by itself, at the same temperature and in the same volume, is called its partial pressure. In 1801 John Dalton observed that the total pressure is the sum of the partial pressures. Since every partial pressure is proportional to the number of moles of the component, the ratio between partial pressure and total pressure is the mole fraction:

$$P_\mathrm{A} = x_\mathrm{A}\, P_{\mathrm{tot}} .$$

The air of {{pianeta}} contains {{co2p|1}} per cent of carbon dioxide. The percentage seems modest, but at the total pressure of {{pBar|1}} bars it corresponds to a partial pressure of about {{pco2|2}} bars, more than a thousand times that of carbon dioxide in the Earth’s air, about 0.0004 bars, and far above the level beyond which the gas is dangerous to anyone breathing it. On Earth the limit for exposure over a working day is half a hundredth of a bar. What decides is the partial pressure, much more than the percentage, and this is why the teams always go out with cylinders.

::: figura libro-aria
{"w":660,"h":246,"items":[{"t":"text","p":[330,24],"s":"partial pressures of dry air (kPa)","c":"ax","size":12},{"t":"text","p":[140,74],"s":"sea level","c":"ax","size":12,"a":"end"},{"t":"rect","p":[150,58,316.4,26],"c":"force2","r":1},{"t":"text","p":[308.2,102],"s":"N₂ 79.1","c":"ax","size":11},{"t":"rect","p":[466.4,58,84.9,26],"c":"force4","r":1},{"t":"text","p":[508.8,102],"s":"O₂ 21.2","c":"ax","size":11},{"t":"rect","p":[551.3,58,3.8,26],"c":"force3","r":1},{"t":"text","p":[563,76],"s":"total 101.3","c":"muted","size":11,"a":"start"},{"t":"text","p":[140,164],"s":"summit of Everest","c":"ax","size":12,"a":"end"},{"t":"rect","p":[150,148,105.3,26],"c":"force2","r":1},{"t":"text","p":[202.6,192],"s":"N₂ 26.3","c":"ax","size":11},{"t":"rect","p":[255.3,148,28.2,26],"c":"force4","r":1},{"t":"text","p":[269.4,192],"s":"O₂ 7.1","c":"ax","size":11},{"t":"rect","p":[283.5,148,1.3,26],"c":"force3","r":1},{"t":"text","p":[292.7,166],"s":"total 33.7","c":"muted","size":11,"a":"start"},{"t":"text","p":[330,232],"s":"the mole fraction of each gas stays the same; the total pressure changes","c":"muted","size":11}]}
---
Partial pressures of the components of dry air at sea level and at the summit of Everest. The mole fractions are the same; the partial pressure of oxygen at the summit, about $7.1\un{kPa}$, is one third of that to which the human body is accustomed.
:::

## Water vapour in dense air {#vapore}

Partial pressures also explain a fact that surprises newcomers: the air of {{pianeta}}, even over a humid coast, contains very little water vapour in proportion. The maximum partial pressure of the vapour depends only on the temperature: at the average surface temperature, some twenty degrees, it is about 2.3 kilopascals, on Earth as on {{pianeta}}. But on {{pianeta}} the total pressure is sixteen times greater, and the mole fraction of the vapour in saturated air falls to a little over a thousandth, against the more than two hundredths of the Earth’s air at the same temperature. Clouds and rain depend on the partial pressure of the vapour much more than on its percentage, and the station in fact measures humidity as a partial pressure, in kilopascals.

## How much gas for a balloon {#quanto}

For the morning balloon, an envelope that has to contain two cubic metres at ground level, Ingibjörg calculates the amount of helium with $n = PV/RT$: at sixteen bars and 19 degrees it takes about 1300 moles, that is, more than five kilograms of helium, sixteen times what would be needed on Earth. The upward push, however, grows in the same proportion, because the displaced air too is sixteen times denser. The ratio between the weight the balloon lifts and the mass of the gas it contains stays almost the same as for balloons on Earth, around six: the pressure multiplies the push and the gas needed in the same way.

## Gases collected over water {#acqua}

In the station’s laboratory, when a gas produced by a reaction is collected by bubbling it into an upturned cylinder full of water, the gas collected also contains water vapour. Its partial pressure is the vapour pressure of water at the temperature of the experiment, 3.17 kilopascals at 25 degrees, and it has to be subtracted from the total pressure to obtain that of the gas collected. It is a detail of a few percentage points, which nevertheless decides whether a calculation is correct or wrong by a few per cent.

## A sample from above {#campione}

When the balloons come back, Darko Vuković, the chemist of the gas laboratory, analyses the samples collected aloft. A steel vessel filled at an altitude of ten kilometres arrives in the laboratory at a pressure of 5.0 bars. The analysis finds 2.9 per cent of carbon dioxide and 0.05 per cent of water vapour. The partial pressures are obtained by multiplying the fractions by the total pressure: about 0.15 bars of carbon dioxide and 0.0025 of water vapour. Darko always checks that the sum of the partial pressures of all the components measured gives back the total pressure read on the gauge: if something is missing, there is a gas the instrument has not seen, or a leak in the vessel. It is the same check, made more accurately, that led Rayleigh to argon.

## The balloon rises {#sale}

As it rises, the sounding balloon meets air that is less and less dense and at less and less pressure. The gas in the balloon expands, as Boyle’s law requires, and the balloon, which set out as large as a beach umbrella, reaches altitude as wide as a room, until the rubber gives way. The mole fractions of the gases of the air stay almost the same at every altitude, because the winds mix it continually; the partial pressures, on the other hand, decrease with the total pressure. This is what Gay-Lussac discovered in 1804, going up in a balloon to seven thousand metres: the air aloft contained the same proportion of oxygen as the air at the ground.

## Three uses of the same equation {#usi}

Ingibjörg sums up for the trainees the three sums of the morning. To find out how much gas to put in the balloon, she solves the equation of state for the number of moles. To find out how much the displaced air weighs, she writes it in terms of the density. To find out which gases it will meet on the way up, she applies it to each component of the mixture separately. It is the same equation, $PV = nRT$, read three times from three different sides, and its strength lies in this: with a single relation, the station predicts the quantities, weights and compositions of any gas, at any pressure that is not too high.

## Questions {#esercizi}

::: esercizio The unknown gas [medio]
A gas collected by the station has a density of 1.79 grams per litre at 25 degrees and one bar. What is its molar mass, and which gas can it be?
>>> soluzione
$M = \rho RT/P = 1.79 \times 0.08314 \times 298/1 \approx 44.4$ grams per mole: probably carbon dioxide, or nitrous oxide, which has the same molar mass.
:::

::: esercizio How much oxygen [medio]
How many litres of oxygen, measured at 25 degrees and one bar, are needed to burn 10 litres of propane under the same conditions, according to $\mathrm{C_3H_8} + 5\,\mathrm{O_2} \rightarrow 3\,\mathrm{CO_2} + 4\,\mathrm{H_2O}$?
>>> soluzione
Five times the volume of the propane: 50 litres of oxygen, with 30 litres of carbon dioxide produced.
:::
