---
id: m13
titolo: The radiators under the sand
sottotitolo: Case of the outpost abandoned after a storm half buried its radiators, reconstructed with the balance of a heat pump that has to give up more heat to a smaller surface, with the coefficient of performance that collapses when the hot reservoir warms up, beside the failure of the cooling circuit of the International Space Station in the summer of 2010
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: refrigerators and heat pumps; Carnot cycle; second law; first law of thermodynamics; entropy production and quality of energy
fonti: Book of the galaxy, chapter “Thermodynamics and efficiency”, paragraph “Cycles, engines, refrigerators and heat pumps”; for the International Space Station, the reports on the spacewalks of August 2010 published by NASA
c-cc: 285/(323-285)
c-cd: 285/(374-285)
---
## The storm {#tempesta}

The Excubitorium Tomar was a geology laboratory in the middle of the dunes, a day’s rover journey from {{colonia}}, inhabited by three researchers. Like every module of the planet, it was cooled by a heat pump: a circuit that took heat from the air inside and gave it up to a row of radiators laid on the sand, forty square metres of black panels radiating towards the sky.

A windstorm lasted two days. When it ended, the dunes had moved, and three fifths of the radiators were covered with sand. In the following hours the temperature inside began to rise, slowly at first, then more quickly; in the evening the compressor stopped, blocked by its thermal protection. The researchers reached the colony with the rover, and the outpost was never opened again. Hamid Rahimi, who was in charge of the investigation, reconstructs the case with Fatou Ndiaye.

## The balance of the heat pump {#bilancio}

In normal conditions the heat pump took from the module about 6 kW, the sum of the heat that came in through the walls, of that of the instruments and of that of the people. The fluid of the circuit, in the evaporator inside, worked at about 285 K, a few degrees below the air of the module, in order to be able to absorb its heat.

By the first law, the radiators had to give up outside the heat taken from the module plus the work of the compressor. To manage this by radiation, they had to be hot enough: with forty square metres, an emissivity of 0.9 and surroundings that by day, between the sky and the scorching sand, radiated towards them like a body at about 290 K, the radiators worked at around 323 K. The Carnot limit of the coefficient of performance was $285/(323-285) \approx {{cc|1}}$, and the real machine obtained about 45 per cent of it, around 3.4: the compressor drew about 1.8 kW, and the radiators gave up about 7.8 kW.

## After the storm {#dopo}

With three fifths of the radiators buried, the useful surface dropped to sixteen square metres. The sand on top of the panels, hot and insulating, prevented them from radiating. To give up the same heat with less surface, the radiators had to get hotter, because the power radiated grows with the fourth power of the temperature.

But the hotter the radiators get, the more the jump in temperature that the pump has to overcome grows, and the more its coefficient of performance falls. Hamid solves the balance with the outpost’s numbers: to dispose of the 6 kW of the module with sixteen square metres, the radiators would have had to rise to about 374 K, the Carnot limit would have dropped to about {{cd|1}}, and the compressor would have had to draw about 4.2 kW, more than twice the normal value. The radiators, in their turn, would have had to give up more than 10 kW.

The outpost’s compressor could not exceed 2.5 kW. At its maximum power, with the radiators buried, the pump managed to take from the module about 4.6 kW instead of 6. About 1.4 kW of excess heat stayed in the module, and the temperature rose. The compressor, forced to work always at its maximum, heated up until its protection cut in: at that point the cooling stopped completely.

## Why sand insulates {#sabbia}

Fatou asks why the sand on top of the panels was such a serious problem: could a covered radiator not give up its heat to the sand by conduction, and the sand to the air? Hamid answers that sand is an excellent insulator. Its grains touch at few points, and between them there is air, which on this planet is so rarefied that it conducts heat even worse than on Earth, because the mean free path of the molecules becomes comparable to the spaces between the grains. A layer of a few centimetres of dry sand has a very low thermal conductivity, and opposes to the heat a resistance tens of times greater than that of direct radiation towards the sky.

What is more, the surface of the sand is heated by the star. A buried panel sees above it a hot layer instead of the cold sky, and the jump in temperature on which it relied to dispose of the heat disappears. From the point of view of the radiator, the sand replaced the sky with a blanket.

## What it teaches {#lezioni}

Hamid sums up the case in two lessons of thermodynamics.

The first is that a heat pump is sensitive to the temperature of its hot reservoir. The coefficient of performance depends on the difference in temperature that the machine has to overcome, and a radiator that gets hotter by fifty degrees can halve it. Every obstacle to the disposal of heat, a covered surface, hotter air, a stronger sun, costs the compressor more work.

The second is that the waste heat is always greater than the heat taken away. The first law adds the work of the compressor to the heat to be disposed of, and the second law makes that work grow when conditions get worse. A cooling system has to be designed with an ample margin on the surface of the radiators, as well as on the power of the compressor.

After the accident, all the colony’s radiators were mounted on supports one metre tall, tilted so that the sand slides off, and every isolated module has a second, back-up circuit.

## The space station {#iss}

A failure with the same physics happened in the summer of 2010 on the International Space Station. The station is cooled by two independent circuits of liquid ammonia, which collect the heat of the modules and carry it to large external radiators, which radiate it into space. On 31 July one of the pumps of the first circuit stopped, and the station lost half of its cooling capacity.

The crews switched off the instruments that were not essential to reduce the heat to be disposed of, and ground control redistributed the load on the remaining circuit. Replacing the pump took three spacewalks, in August, by the astronauts Douglas Wheelock and Tracy Caldwell Dyson, hindered by a jammed ammonia connector. In the end the new pump was installed, and the cooling returned to normal. There too, as long as the heat could not get out, the only defence was to produce less of it.

## Summary {#riassunto}

A heat pump has to give up to the radiators the heat taken from the module plus the work of the compressor. When a storm buried three fifths of the radiators of the Excubitorium Tomar, the panels that were left had to get much hotter to radiate the same heat; the jump in temperature that the pump had to overcome grew, its coefficient of performance collapsed, and the compressor, at the limit of its power, managed to take away only part of the heat, until it stopped. The lesson is that the coefficient of performance depends on the temperature of the hot reservoir, and that the surface of the radiators has to be designed with an ample margin. In 2010 the International Space Station lost half of its cooling because of the failure of a pump, and recovered it with three spacewalks.

## Check questions {#controllo}

::: esercizio The heat of the radiators [base]
A heat pump takes 6 kW from a module with a coefficient of performance of 3. How much work does it draw, and how much heat do the radiators give up?
>>> soluzione
$W = 6/3 = 2$ kW; $Q_h = 6 + 2 = 8$ kW.
:::

::: esercizio The hotter radiator [medio]
By how much does the Carnot limit of the coefficient of performance fall if the radiators go from 323 to 374 K, with the evaporator at 285 K?
>>> soluzione
From $285/38 \approx 7.5$ to $285/89 \approx 3.2$: it is reduced to less than half.
:::

::: esercizio Switching off the instruments [medio]
Why, on the space station, after the failure, was the first move to switch off the instruments that were not essential?
>>> soluzione
Every watt of electrical power used by the instruments becomes heat inside the station, and has to be disposed of. With half of the cooling available, reducing the heat produced was the only way of keeping the balance.
:::
