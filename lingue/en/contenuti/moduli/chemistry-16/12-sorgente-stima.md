---
id: m12
titolo: How many kilowatts come out of a spring
sottotitolo: An estimate made on the edge of the hot spring of {{pianeta}}, with a thermometer, a bucket and a stopwatch: the thermal power that the water brings to the surface, the comparison with the colony’s requirement and the sum of what would be needed to use it in earnest
tipo: stima
livello: applica
minuti: 40
luogo: raro:sorgente
concetti: heat capacity and specific heat; heat and work; enthalpy of phase changes; orders of magnitude
fonti: M. L. Sorey, Measurement of vertical groundwater velocity from temperature profiles in wells, Water Resources Research 7 (1971) 963-970; D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 85th edition, CRC Press, 2004, section 6; ASHRAE Handbook, HVAC Systems and Equipment, 2020, chapter 9; Book of the galaxy, chapter “Thermochemistry and calorimetry”, section “Heat and heat capacity”
---
## The hollow {#conca}

Half a day by rover from {{colonia}}, at the bottom of a hollow of mineral deposits, there is a spring of hot water about twenty metres wide, with rings of different colours going from the centre to the edge. The water comes out at the centre almost boiling and flows off in a stream that is lost among the rocks after a few hundred metres. Imani Okoro takes Tiago Ferreira’s class there with three instruments: a thermometer, a graduated bucket and a stopwatch.

“At the next meeting,” she says, “somebody will propose heating the tunnels with this spring. Before we discuss it we need to know how many kilowatts come out of here.”

## First step: the temperature {#temperatura}

The thermometer, immersed at the centre, reads 98 degrees. The students expected a hundred, and Imani explains why the number is different: the boiling temperature depends on the pressure, and on {{pianeta}}, with {{pBar|1}} bars of air, water boils at about a hundred and thirty-eight degrees. The water of the spring is therefore a long way from boiling, even if to the touch it seems boiling hot.

Towards the edge the thermometer falls: 71 degrees three metres from the centre, 44 at six, 24 at the outlet of the stream. The rings of colour follow that scale, because each is home to microorganisms adapted to a different range of temperature.

## Second step: the flow {#portata}

The flow is measured where the stream narrows. The ten-litre bucket fills in 3.3 seconds: about three litres a second, that is, 259 cubic metres a day. The students repeat the measurement five times and find values between 2.8 and 3.2: the uncertainty is ten per cent, and it will be the largest in the estimate.

## Third step: the power {#potenza}

The water comes out at 98 degrees and, as it cools to the temperature of the surroundings, gives up heat. If it were cooled to 18 degrees, the jump would be eighty degrees, but part of the heat is already dispersed in the hollow; for a cautious estimate the class considers the jump between 95 and 18 degrees, that is, 77 kelvins:

$$P = \dot{m}\,c\,\Delta T = 3.0 \times 4186 \times 77 \approx 9.7 \times 10^5\ \text{watts}.$$

Almost a megawatt. The working face of the mine asks for thirty-four kilowatts of it, and the whole colony, in the coldest months, a little over a hundred: the spring, by itself, brings to the surface almost ten times the thermal requirement of the colony.

## Fourth step: an independent check {#verifica}

Imani asks for a second estimate, obtained by another road, because a single estimate cannot be checked. The surface of the pool is about 250 square metres, and water at eighty degrees on average, exposed to air at eighteen, loses heat by radiation, by convection and by evaporation. In hot pools on Earth the overall loss, at these jumps in temperature, is of the order of a few kilowatts per square metre.

With three kilowatts per square metre the pool would disperse about 750 kilowatts, of the same order as the sum done on the flow. The two estimates, obtained from independent measurements, agree within thirty per cent, and it is as much as can be asked of an estimate.

## Fifth step: what would be needed to use it {#usarla}

The hard part begins here. The spring is half a day away by rover, that is, about thirty kilometres from the tunnels, and the heat has to be brought there. An insulated pipe of that length, on a planet without vegetation and with a dense air that cools well, would lose along the way a considerable fraction of the power, and would cost more in material than the colony can manufacture in a decade.

There are two alternatives. The first is to carry the water in tanks: a five-cubic-metre rover transports, with a jump of seventy degrees, 1.5 gigajoules, that is, as much as thirty kilograms of methane; the journey takes a day, and methane is produced in the colony. The second is to generate electricity on the spot with a heat engine and carry the current: but with a spring at a hundred degrees and surroundings at eighteen the maximum efficiency of an ideal engine is twenty-two per cent, and the real one half that, so the thermal megawatt would become about a hundred electrical kilowatts, to be carried over thirty kilometres of cable.

## What the estimate says {#dice}

The conclusion that Imani takes to the meeting is that the spring has energy in abundance and in the wrong place. This is precisely what the estimate is for: it establishes the order of magnitude, one megawatt, and shifts the discussion from “how much energy is there” to “how much does it cost to bring it where it is needed”, which is the hard question.

Tiago adds an observation for the class. The whole estimate rests on a measurement with a bucket and on a specific heat from a table. The first number is uncertain by ten per cent, the second is known to four figures: in an estimate, the overall uncertainty is decided by the worst datum, and improving the others is useless.

## What would be measured with more time {#piu}

The class lists the measurements that would turn the estimate into a project. The first is the flow measured for days instead of for an afternoon, because a spring can vary with the planet’s tides or with the seasons, and sizing a plant on the value of one day is a gamble. The second is the temperature at depth, which is obtained by lowering a probe into the conduit and which says how much heat the rock can supply without cooling. The third is the composition of the water: water rich in salts would deposit scale in every exchanger, and the hollow of mineral deposits around the pool suggests that it is.

Imani adds the measurement that she considers decisive: the thermal power that the rock replenishes. A hot spring is the mouth of a larger system, and drawing heat from it differs from drawing its water. If the flow of heat from the depths were smaller than what a plant draws, the spring would cool within a few years, and the plant would stay there as a witness to a sum badly done. It is the same mistake that is made with an aquifer when more water is extracted than flows back in.

## Questions {#esercizi}

::: esercizio The smaller flow [medio]
If the flow were 1.8 litres a second, with the same jump of 77 kelvins, how many kilowatts would the spring bring?
>>> soluzione
$1.8 \times 4186 \times 77 \approx 5.8 \times 10^5$ watts, that is, 580 kilowatts.
:::

::: esercizio The tank [medio]
How much energy does a tank of five cubic metres of water at ninety degrees transport, if on arrival it is cooled to twenty?
>>> soluzione
$5000 \times 4186 \times 70 \approx 1.5 \times 10^9$ joules, that is, 1.5 gigajoules.
:::

::: esercizio The maximum efficiency [medio]
What is the maximum efficiency of a heat engine working between a spring at 98 degrees and surroundings at 18, expressed in kelvins?
>>> soluzione
$1 - 291/371 \approx 0.22$: 22 per cent, and a real engine reaches about half of it.
:::
