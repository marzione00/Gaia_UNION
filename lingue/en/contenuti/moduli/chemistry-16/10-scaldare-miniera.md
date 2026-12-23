---
id: m10
titolo: Three ways to heat a tunnel
sottotitolo: The case that the mine of {{pianeta}} has been discussing for a winter: heating the working face by burning methane, with electric resistances or with a heat pump, with the energy balances of the three systems, the sum of how much energy it costs to produce the methane and the reason why the answer changes with the hour and the season
tipo: caso
livello: applica
minuti: 50
luogo: sito:miniera
concetti: calorific value of fuels; heat and work; first law of thermodynamics; enthalpy and enthalpy change; orders of magnitude
fonti: ASHRAE Handbook, HVAC Systems and Equipment, 2020, chapter 9; Ullmann’s Encyclopedia of Industrial Chemistry, entry “Methanation”, Wiley-VCH; M. W. Chase, NIST-JANAF Thermochemical Tables, 4th edition, 1998, entries “CH4” and “H2O”; Book of the galaxy, chapter “Thermochemistry and calorimetry”, sections “Fuels” and “The first law of thermodynamics”
c-giorno: 34*dayH*3.6
---
## The question {#questione}

The working face of the mine of {{pianeta}} needs 34 kilowatts of continuous heating, because the rock is cold and the air that circulates there has to be kept above zero. Until this year the heat came from a methane stove; the team has proposed replacing it with electric resistances powered by the panels, and Imani Okoro has added a third possibility, a heat pump that draws heat from the deep rock. Eleni Vasilakis has asked Kiran Mehta to prepare the comparison, and Tiago Ferreira takes the class there.

## The requirement {#fabbisogno}

The starting point is the same for all three: 34 kilowatts for one day of {{pianeta}}, that is, {{dayH|0}} hours, make {{giorno|0}} megajoules, equal to 1506 thermal kilowatt-hours. It is the amount of energy that has to reach the air of the tunnel, whatever the road.

## First road: the methane stove {#metano}

The stove burns methane and discharges its gases into the ventilation shaft, so the lower heating value applies, 50.0 megajoules per kilogram, with an efficiency of 90 per cent: about 120 kilograms of methane a day are needed.

But the methane is produced by the colony, and its cost has to be measured in electrical energy. The plant obtains it from the carbon dioxide of the air and from the hydrogen of electrolysis, and the chain has an overall efficiency that the plant’s register puts at around 55 per cent: every megajoule of methane takes 1.8 of electricity. The 1506 thermal kilowatt-hours therefore require about 3000 electrical kilowatt-hours, counting the efficiency of the stove as well.

## Second road: the resistances {#resistenze}

An electric resistance turns into heat all the energy it receives, with an efficiency of a hundred per cent that no device could improve, because heat is the form in which every other energy ends up. So 1506 electrical kilowatt-hours a day are needed, half of the previous road.

The students are surprised, because the stove seemed the natural choice. Kiran explains the reason: methane is a way of storing electricity in chemical form, and every act of storage has a cost. Heating by burning methane produced with electricity means paying the losses of the chain twice.

## Third road: the heat pump {#pompa}

A heat pump moves heat instead of producing it. It draws thermal energy from the deep rock, which stays at an almost constant temperature, and brings it into the air of the tunnel using mechanical work. The ratio between the heat delivered and the work spent, called the coefficient of performance, is typically from three to four when the jump in temperature is moderate.

With a coefficient of three 502 electrical kilowatt-hours a day are needed, a third of the resistances and a sixth of the stove. The first law remains satisfied, because the missing two thirds come from the rock: the pump creates no energy, it collects it from a cold reservoir and delivers it to a warmer one, and the work is the price of that transfer.

## The comparison {#confronto}

| Road | Electrical energy a day | Mass of fuel | Critical parts |
|---|---|---|---|
| methane stove | 3000 kWh | 120 kg | burner, flue |
| resistances | 1506 kWh | none | none |
| heat pump | 502 kWh | none | compressor, probes in the rock |

## Why the stove still exists {#ancora}

Read like this, the table seems to close the discussion. Kiran invites the class to look at the missing columns.

The first is availability over time. The panels produce electricity only by day, and the night of {{pianeta}} lasts twenty-two hours: heating with electricity means storing it, in heavy batteries or as heat in large masses of water, while methane is already a store, dense and lasting. The stove works at the end of the night, when the batteries are flat.

The second is the cost of installation. Resistances cost almost nothing; the heat pump needs a compressor, a circuit and probes driven into the rock for tens of metres, and in the mine those probes have to be redone every time the face advances.

The third is the double use. The colony’s methane also serves as a propellant, and a plant that produces it works anyway: using part of it for heating needs no new installations.

## The decision {#decisione}

The meeting chose a mixed solution: the heat pump for the base requirement, resistances powered by the panels in the hours of sunlight for the peaks, the methane stove as a reserve for the end of the night and for breakdowns. The criterion written in the minutes is that none of the three roads should cover by itself more than two thirds of the requirement.

Tiago draws the lesson for the class from it. The energy balance says how much energy is needed and how much of it is wasted along each road; it does not say when that energy will be available, how much the plant that converts it costs, or what other uses the same carrier has. A comparison between energy processes made on a single column is, almost always, a wrong comparison.

## The waste heat {#scarto}

There is a fourth possibility that the meeting examined last, and that Imani considers the most interesting: using the heat that the plants produce anyway. The reactor that makes the methane works at three hundred degrees and its reaction is exothermic; the electrolyser gives off heat; the compressors give off heat; and all that heat, today, is dispersed in the external radiators.

The sum is simple and impressive. The reaction that forms methane releases about 165 kilojoules for every mole produced, and the plant produces on average twenty moles a minute: that is 55 thermal kilowatts, more than the requirement of the working face. The problem is the distance, because the plant is on the other side of the colony, and the temperature, because heat at three hundred degrees has to be brought down before it is fed into a water circuit.

The meeting gave a mandate to study a dedicated circuit. Kiran points out the general principle to the students: in a closed system the waste heat of a process is the cheapest source there is, because its cost has already been paid. The difficulty is always the same, that is, bringing it where it is needed at the right temperature, and it is the reason why the colony’s new plants are designed close to one another.

## Questions {#esercizi}

::: esercizio The requirement of a month [medio]
How much electricity does the heat pump with a coefficient of 3.5 use for thirty terrestrial days of a requirement of 34 kilowatts?
>>> soluzione
The thermal energy is $34 \times 24 \times 30 = 24{,}480$ kilowatt-hours; divided by 3.5 they give about 6990 electrical kilowatt-hours.
:::

::: esercizio The cost of the methane [medio]
If the efficiency of the chain that produces the methane rose from 55 to 70 per cent, how much electricity would the stove require for the 1506 thermal kilowatt-hours a day, with a stove efficiency of 90 per cent?
>>> soluzione
$1506/(0.70 \times 0.90) \approx 2390$ kilowatt-hours: still more than the resistances.
:::
