---
id: m10
titolo: The propellant of the shuttle
sottotitolo: How much ice, how much energy and how much extra oxygen are involved in one flight of the shuttle of {{colonia}}, and which propellant is worth choosing
tipo: caso
livello: applica
minuti: 45
luogo: sito:spedizione
concetti: mole ratios in reactions; conversions between mass, moles and particles; molar mass; moles of electrons and Faraday constant; amount of substance
fonti: G. P. Sutton, O. Biblarz, Rocket Propulsion Elements, 9th edition, Wiley, 2017, chapters on liquid propellants and on the mixture ratio; NASA, Mars Design Reference Architecture 5.0, NASA/SP-2009-566, 2009, for the use of local resources in propellant production; Book of the galaxy, chapter “The mole and the amount of substance”
c-mp: 12000
c-of: 6
c-mox: mp*of/(of+1)
c-mf: mp/(of+1)
c-nox: mox*1000/31.998
c-nf: mf*1000/2.016
c-rmol: nf/nox
c-ex: (rmol/2-1)*100
c-nw: nf
c-mw: nw*18.015/1000
c-no2p: nw/2
c-mo2p: no2p*31.998/1000
c-extra: mo2p-mox
c-days: extra/(60*0.84)
c-en: nf*2*96485.33*1.8/3.6e6
c-liq: mf*10
c-of2: 3.5
c-mch: mp/(of2+1)
c-mox2: mp-mch
---
## The request {#richiesta}

The shuttle of {{colonia}} links the camp of the first expedition, where the launch pad is, with the port in orbit. Yuki Takahashi, the engineer who keeps it in service, has presented the colony’s council with the requirements for the coming season: each return flight takes about {{mp|0}} kilograms of propellant, a mixture of liquid hydrogen and oxygen burnt at a mixture ratio of {{of|0}} kilograms of oxygen for every kilogram of hydrogen. The council asks two things: how much water and how much energy it takes to produce it, and whether there is a better alternative.

## The moles of propellant {#moli}

With a mixture ratio of {{of|0}} to 1, the {{mp|0}} kilograms of propellant comprise about {{mox|0}} kilograms of oxygen and {{mf|0}} of hydrogen. In moles, that is about {{nox|0}} moles of molecular oxygen and {{nf|0}} moles of molecular hydrogen. The ratio between the moles of hydrogen and of oxygen is about {{rmol|2}}, more than the stoichiometric ratio of 2 to 1 of the reaction

$$2\,\mathrm{H_2} + \mathrm{O_2} \rightarrow 2\,\mathrm{H_2O} .$$

The hydrogen is in excess of about {{ex|0}}% over the oxygen. The choice is deliberate: hydrogen and oxygen engines work with hydrogen-rich mixtures because the exhaust gases, containing lighter molecules, leave the nozzle faster, and the thrust per kilogram of propellant increases. By mass, the stoichiometric mixture would have a ratio of about eight to one; the ratio of six to one is a compromise between exhaust velocity, temperature of the combustion chamber and volume of the tanks, because liquid hydrogen has a very low density.

## How much water {#acqua}

The hydrogen and oxygen come from the electrolysis of water, which produces them in the fixed ratio of two moles of hydrogen to one of oxygen. To obtain {{nf|0}} moles of hydrogen, as many moles of water are needed, that is, about {{mw|0}} kilograms. But the same electrolysis produces {{no2p|0}} moles of oxygen, about {{mo2p|0}} kilograms, more than the shuttle needs. Hydrogen is the limiting product: to have enough of it, oxygen is produced in excess.

The excess, about {{extra|0}} kilograms per flight, has a precious use. With a consumption of about 0.84 kilograms of oxygen a day per person, it is enough for the sixty settlers to breathe for about {{days|0}} days. The council can therefore treat the production of propellant and that of breathable oxygen as a single activity, and reduce the normal work of the cells accordingly.

## How much energy {#energia}

Every mole of hydrogen requires two moles of electrons. With the colony’s cells, which work at about 1.8 volts, the electrical energy for the electrolysis is

$$E = n_{\mathrm{H_2}} \times 2 F \times 1.8\un{V} \approx {{en|0}}\un{kWh}$$

for each flight. To this must be added the energy for melting and purifying the ice, small by comparison, and that for liquefying the gases. The liquefaction of hydrogen is the heaviest item after electrolysis: terrestrial plants consume about ten kilowatt-hours per kilogram, that is, about {{liq|0}} kilowatt-hours per flight. The cold of the planet helps little, because liquid hydrogen must be kept below minus 253 degrees, far lower than the {{Tc|0}} degrees of the ground; it helps more with oxygen, which liquefies at minus 183 degrees and needs less cooling work when the surroundings are already cold.

## The methane alternative {#metano}

A few months ago Bastien Leclerc’s laboratory found methane trapped in the ice of a new working face. Yuki proposes to evaluate a propellant of methane and oxygen, already used by some terrestrial engines. The complete combustion is

$$\mathrm{CH_4} + 2\,\mathrm{O_2} \rightarrow \mathrm{CO_2} + 2\,\mathrm{H_2O} ,$$

and the engines work at a mixture ratio of around 3.5 kilograms of oxygen per kilogram of methane. For the same mass of propellant, about {{mch|0}} kilograms of methane and {{mox2|0}} of oxygen would be needed.

| Criterion | Hydrogen and oxygen | Methane and oxygen |
|---|---|---|
| Thrust per kilogram | higher | lower, about 20% less |
| Storage temperature | −253 °C for hydrogen | −161 °C for methane |
| Density of the liquid fuel | 0.07 kg/L | 0.42 kg/L |
| Source of the fuel | water, abundant | methane in the ice, quantity to be ascertained |
| Energy to produce the fuel | electrolysis, very high | extraction and purification, low |

The comparison does not give a clear-cut answer. Methane is easier to store and needs smaller tanks, and if the ice contains enough of it, it costs far less energy. But the thrust per kilogram is lower, and more propellant would be needed for the same flight. Above all, the quantity of methane available is still unknown, because Bastien has analysed only one face.

## The safety of the tanks {#sicurezza}

Yuki adds to her report a note on safety, which can also be read in moles. Liquid hydrogen tanks absorb a little heat from outside even if well insulated, and a small fraction of the liquid evaporates every day. The gas that forms must be vented so that the pressure does not rise. On the expedition’s pad, in the open, in the vacuum of the planet, the vented gas disperses without danger; in the closed rooms of the colony, though, every mole of hydrogen released into surroundings that contain oxygen is a potential flammable mixture. For this reason the propellant is produced and stored far from the inhabited domes, and is transferred to the shuttle through outdoor pipes.

## The decision {#decisione}

For the coming season the council decides to keep the hydrogen and oxygen propellant, which uses a secure resource, and to fund a campaign of ice analyses to estimate the methane reserves. If the campaign confirms sufficient reserves, the shuttle can be modified to burn methane, freeing electrical energy for the greenhouses. The decision has a quantitative basis, made of moles and kilowatt-hours, and a prudential one: between two options, the colony chooses the one that does not depend on a datum still uncertain.

## Check questions {#controllo}

::: esercizio The stoichiometric ratio [base]
What is the mixture ratio by mass that corresponds to the stoichiometric mixture of hydrogen and oxygen?
>>> soluzione
Two moles of hydrogen, 4.032 grams, to one mole of oxygen, 31.998 grams: the ratio is $31.998/4.032 \approx 7.94$ kilograms of oxygen per kilogram of hydrogen.
:::

::: esercizio A different mixture ratio [medio]
If the engine worked with a mixture ratio of 5 to 1, for the same total mass of propellant, would the water to be electrolysed increase or decrease? Why?
>>> soluzione
It would increase. With a ratio of 5 to 1 the hydrogen rises to a sixth of the total mass, that is, 2000 kilograms instead of {{mf|0}}; the water needed depends on the hydrogen, the limiting product, and grows in the same proportion, by about 17%.
:::
