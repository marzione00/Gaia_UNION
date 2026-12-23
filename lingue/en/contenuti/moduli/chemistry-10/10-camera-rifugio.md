---
id: m10
titolo: The refuge chamber
sottotitolo: How the mine of {{colonia}} sized the chamber in which eight miners can wait two days for rescue, with the oxygen cylinders, the carbon dioxide absorbent and the sums of the gases that every person consumes and produces
tipo: caso
livello: applica
minuti: 45
luogo: sito:miniera
concetti: stoichiometry of gases; ideal gas equation of state; partial pressures and mole fractions; density and molar mass of gases; orders of magnitude
fonti: NASA, Human Integration Design Handbook, NASA/SP-2010-3407, revision 1, 2014, chapter 6, metabolic consumption; National Institute for Occupational Safety and Health, Refuge Alternatives for Underground Coal Mines, NIOSH, 2007; Book of the galaxy, chapter “Gases and the gaseous state”, sections “Gases in chemical reactions” and “Gas mixtures”
c-pco2: pBar*co2
---
## The problem {#problema}

In the mine east of {{colonia}} the miners work in rigid suits, because the air of the tunnels is that of the planet, at about {{pBar|1}} bars and with {{pco2|2}} bars of carbon dioxide. A rockfall can block the exit, and the reserves of the suits last a few hours. The colony’s regulations therefore require a refuge chamber: a sealed room, halfway along the main tunnel, kept at the colony’s pressure, where a team of eight people can take off their suits and wait for rescue for forty-eight hours. Hamid Rostami has to size it, and the council asks him to show the sums.

## What a person consumes {#consumi}

A person at rest consumes about 0.84 kilograms of oxygen every day and produces about one kilogram of carbon dioxide, according to the values used for the crews of space missions. Eight people for two days therefore need about 13.4 kilograms of oxygen, and produce about 16 kilograms of carbon dioxide. The problem is twofold: supplying the oxygen and removing the carbon dioxide.

## The air of the chamber is not enough {#aria}

The chamber as designed has a volume of thirty cubic metres. It contains air from the colony at one bar and twenty degrees: with $n = PV/RT$, about 1230 moles of gas, of which 21 per cent, about 260 moles, is oxygen, that is, 8.3 kilograms. It would be insufficient even if all of it could be breathed, and breathing all of it is impossible, because below a partial pressure of about 0.16 bars people begin to feel ill.

The tightest limit, however, is carbon dioxide. For prolonged exposure it is best to stay below half a hundredth of a bar, 0.5 per cent at one bar. In the chamber, that limit corresponds to about six moles of carbon dioxide, 270 grams. Eight people produce 330 grams of it an hour. Without an absorber, the chamber would become dangerous in less than an hour.

## The oxygen in cylinders {#ossigeno}

The oxygen needed for two days, 13.4 kilograms, corresponds to 420 moles. Compressed to 200 bars at twenty degrees, by the equation of state it occupies

$$V = \frac{nRT}{P} = \frac{420 \times 8.314 \times 293}{2\cdot10^7} \approx 0.051\ \text{m}^3 ,$$

that is, about fifty litres: three twenty-litre cylinders, with a margin. At such high pressures oxygen departs a little from the ideal gas, and the margin covers that deviation too. A regulator releases the oxygen into the chamber at a rate that keeps the partial pressure between 0.19 and 0.23 bars, monitored by a sensor.

## The absorber {#assorbitore}

For the carbon dioxide Hamid chooses lithium hydroxide, the same as is used on spacecraft. The reaction is

$$2\,\mathrm{LiOH} + \mathrm{CO_2} \longrightarrow \mathrm{Li_2CO_3} + \mathrm{H_2O} .$$

Sixteen kilograms of carbon dioxide are about 364 moles, and require 727 moles of lithium hydroxide, that is, about 17.4 kilograms. In practice the absorbent does not react completely, and the manufacturers recommend counting on at least a third more: Hamid provides for 24 kilograms of it, in cartridges through which the air of the chamber is driven by a small battery fan. Lithium hydroxide is light, and by mass absorbs more carbon dioxide than any other common hydroxide: it is the reason for the choice on spacecraft, where every kilogram counts.

## Heat and moisture {#calore}

One sum that the first design had overlooked concerns heat. A person at rest gives off about a hundred watts, and eight people almost a kilowatt. The absorber’s reaction gives off heat too: about 95 kilojoules for every mole of carbon dioxide absorbed, and with the 7.5 moles produced every hour by the team almost two hundred watts more. A sealed room of thirty cubic metres, with a kilowatt of heat and no exchange with the outside, would warm up by many degrees in a few hours; fortunately the steel walls and the rock around them absorb a good part of the heat, but Hamid adds a small heat exchanger all the same, connected to the tunnel’s cooling water. People, moreover, give off water vapour in their breath and sweat, and the absorber produces more of it: a dehumidifier keeps the condensation from wetting the cartridges, which work less well with too much water.

## The pressures of the chamber {#pressioni}

The chamber has to withstand the difference between the outer and the inner pressure, about fifteen bars: on the door, eighty centimetres wide and one metre ninety high, a push of over two million newtons. The walls are of steel, the door opens outwards, so that the outside pressure keeps it pressed against its seal. A small airlock between the door and the tunnel allows the miners to come in without letting in the planet’s air.

## The decision {#decisione}

The council approves the design with three conditions: the oxygen cylinders are checked every month by reading their pressure and correcting it for the temperature of the tunnel; the lithium hydroxide cartridges are replaced every year, because they slowly absorb the moisture of the air; and a second, identical chamber will be built at the opposite end of the tunnel. The case shows how the equation of state and the stoichiometry of gases, used together, turn a safety rule into numbers of cylinders and kilograms of absorbent.

## The dress rehearsal {#prova}

Before giving the chamber its final approval, the council asks for a trial with real people. Eight volunteers stay shut inside it for four hours, with the absorber on and the oxygen regulated automatically. Every half hour the register notes the total pressure, the temperature, the partial pressure of the oxygen and that of the carbon dioxide. The fraction of carbon dioxide rises in the first hour, while the absorber gets up to speed, then settles below 0.3 per cent; the oxygen stays between 0.20 and 0.22 bars. The cylinders, which started at 200 bars, show about 186 bars at the end: in four hours about 35 moles of oxygen have come out, as many as the consumption sum predicted. The temperature rises by three degrees, less than feared, thanks to the heat exchanger. Hamid compares the numbers with the design and concludes that the supplies are enough, with a margin, for the forty-eight hours required.

## Questions {#esercizi}

::: esercizio One more day [medio]
If rescue were delayed by a third day, how many more moles of oxygen would be needed for eight people, and how many litres at 200 bars and 20 degrees?
>>> soluzione
Eight people consume in one day $8 \times 0.84 = 6.72$ kilograms, that is, 210 moles; at 200 bars they occupy about 25 litres.
:::

::: esercizio The alternative absorbent [medio]
Sodium hydroxide, $\mathrm{NaOH}$, reacts in the same way: $2\,\mathrm{NaOH} + \mathrm{CO_2} \rightarrow \mathrm{Na_2CO_3} + \mathrm{H_2O}$. How many kilograms of it would be needed, in theory, for 16 kilograms of carbon dioxide?
>>> soluzione
727 moles of sodium hydroxide are needed, with molar mass 40.0: about 29 kilograms, almost double the lithium hydroxide.
:::
