---
id: m13
titolo: The night the outpost warmed up
sottotitolo: Case of the outpost abandoned after the failure of its heat pump, reconstructed with the balance between the heat coming in through the walls, that produced inside and the heat capacity of the interior, to estimate how much time the occupants had, beside the story of the Skylab station that in 1973 overheated after losing its shield
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: thermal inertia; thermal conduction; specific heat and heat capacity; Newton's cooling; heat radiation
fonti: Book of the galaxy, chapter “Heat and heat capacity”, paragraph “Energy transfer: conduction, convection and radiation”; for Skylab, the reconstructions published by NASA for the fiftieth anniversary of the mission (“Skylab 2: We can fix anything”)
c-qw: 150*0.05*(Tc-30)/0.2
c-qt: 150*0.05*(Tc-30)/0.2+740
c-mhe: pPa*0.004/(8.314*303)*60
c-che: pPa*0.004/(8.314*303)*60*3118/1e6
c-ct: pPa*0.004/(8.314*303)*60*3118/1e6+2.0
c-r0: (150*0.05*(Tc-30)/0.2+740)/((pPa*0.004/(8.314*303)*60*3118/1e6+2.0)*1e6)*3600
c-teq: Tc+740/37.5
c-tau: (pPa*0.004/(8.314*303)*60*3118/1e6+2.0)*1e6/37.5/3600
c-t35: tau*ln((teq-30)/(teq-35))
c-t40: tau*ln((teq-30)/(teq-40))
c-t50: tau*ln((teq-30)/(teq-50))
---
## The failure {#guasto}

The Excubitorium Orari was a module of sixty cubic metres, built with mycelium panels like the houses of {{colonia}}, on a level stretch beside the rock chimneys, where two researchers were studying the currents of hot air that rise from the fissures. One night the heat pump that cooled it stopped, because of a fault in the compressor. The module was at 30 °C, the air outside at {{Tc|0}}.

The two researchers noticed after a little more than an hour, when the alarm went off at 35 °C. They tried to repair the compressor for two hours, then put on their cooled suits and reached the rover. Nobody was hurt. The outpost has been closed ever since: the investigation showed that the compressor had a design flaw, and the colony decided against rebuilding there. Wanjiru Kamau, who led the investigation, later turned it into a case study for the new technicians, and goes over it with Lukas Steiner.

## The heat coming in {#entrate}

The first question is how much power was entering the module after the failure. The walls and the roof, a hundred and fifty square metres of mycelium twenty centimetres thick, let through by conduction

$$\dot{Q}_\text{walls} = \frac{k\,A\,\Delta T}{L} = \frac{0.05 \times 150 \times ({{Tc|0}} - 30)}{0.2} \approx {{qw|0}}\ \text{W}.$$

To this was added the heat produced inside: about 500 watts from the instruments and the lights, and about 240 watts from the two researchers, who like everyone release about a hundred watts at rest and more when they are working. In all, at the beginning, about {{qt|0}} watts.

## The heat capacity of the interior {#capacita}

The second question is how much heat was needed to raise the temperature of the interior by one degree. Wanjiru adds up two terms.

The first is the gas. The module was full of helium and oxygen at almost twenty bar, and at that pressure sixty cubic metres contain about {{mhe|0}} kilograms of helium. With a specific heat at constant volume of about 3100 J/(kg·K), the gas has a heat capacity of about {{che|2}} MJ/K, much more than the air of a room of the same size on Earth, which would have less than a tenth of a megajoule per kelvin.

The second is the objects: the furniture, the instruments, the supplies of water, the inner part of the walls. Wanjiru estimates them at about 2 MJ/K, the equivalent of half a tonne of water. In all, the heat capacity of the interior was about {{ct|1}} MJ/K.

With these numbers, in the first hour the temperature rose by about {{r0|1}} degrees.

## The course over time {#andamento}

As the interior warmed up, the difference in temperature with the outside shrank, and with it the heat coming in through the walls. The module behaved like a body that follows Newton’s law, with one peculiarity: the temperature towards which it tended was higher than that outside, because heat went on being produced inside. Equilibrium would have been reached when the walls carried out, towards the outside, the 740 watts produced inside. With a conductance of the walls of $kA/L = 37.5$ W/K, this happens with the interior at about {{teq|0}} °C.

The temperature inside therefore followed the curve

$$T(t) = T_\text{eq} - (T_\text{eq} - 30)\,e^{-t/\tau}, \qquad \tau = \frac{C}{kA/L} \approx {{tau|0}}\ \text{h}.$$

With this curve the interior reached 35 °C after about {{t35|1}} hours, 40 °C after {{t40|1}} and 50 °C after {{t50|1}}. The data from the outpost’s recorder confirm the estimate: the alarm at 35 °C went off a little more than an hour after the failure, and the researchers left with the interior close to 40 °C.

## What it teaches {#lezioni}

Wanjiru lists three lessons. The first concerns time. Thanks to the large heat capacity of the dense gas and of the objects, the module warmed up slowly, and the researchers had hours in which to react; a light module, with little heat capacity, would have warmed up much more quickly.

The second concerns insulation. Thick walls slow down the entry of heat, but they also make the equilibrium temperature higher when heat is produced inside, because they prevent that heat from getting out. In a prolonged failure, switching off the instruments that are not needed lowers both the rate of warming and the final temperature.

The third concerns redundancy. After the accident, every module of the colony has two independent heat pumps, and a reserve of ice sufficient to absorb a few hours of heat if both of them fail: the latent heat of fusion, once again, as insurance.

## The Skylab station {#skylab}

A case with the same physics happened in space. On 14 May 1973 NASA launched Skylab, the first American space station. A little more than a minute after take-off, aerodynamic forces tore away the shield that was meant to protect the station from micrometeoroids and from the sun. In orbit, without the shield, the wall of the workshop exposed to the light heated up, and the temperature inside rose above 50 °C. Those in charge feared that the heat would damage the supplies of food and medicines and release toxic gases from the materials.

While the engineers turned the station to reduce its exposure to the sun, on the ground an umbrella of reflecting fabric was built in a few days. The first crew, Charles Conrad, Joseph Kerwin and Paul Weitz, left on 25 May, found the workshop at a temperature close to 55 °C and the following day opened the umbrella through a small hatch for experiments. The temperature inside dropped gradually towards 24 °C, and the station was saved. There too, the time available for reacting depended on the heat capacity of the station and on the balance between the heat coming in and the heat that could be carried away.

## Summary {#riassunto}

After the failure of its heat pump, the Excubitorium Orari was receiving heat through its walls by conduction and producing it inside. Its heat capacity, dominated by the dense gas and by the objects, made the warming slow: a few degrees an hour. The temperature followed an exponential course towards an equilibrium higher than the outside, because the heat produced inside had to get out through insulating walls; the characteristic time was many hours. The reconstruction confirmed the times recorded, and led to the rule of the two pumps and of the reserve of ice. In 1973 Skylab, without its shield, overheated beyond 50 °C until the first crew opened a reflecting umbrella.

## Check questions {#controllo}

::: esercizio Instruments switched off [base]
If the researchers had switched off the instruments at once, reducing the heat produced inside to 240 W, what would the equilibrium temperature have been?
>>> soluzione
$T_\text{eq} = {{Tc|0}} + 240/37.5 \approx {{Tc|0}} + 6.4$ °C: about six degrees above the outside instead of twenty.
:::

::: esercizio The light module [medio]
What characteristic time would an identical module have, with a heat capacity of 0.5 MJ/K instead of {{ct|1}}?
>>> soluzione
$\tau = 500{,}000/37.5 \approx 13{,}300$ s, about 3.7 hours: more than five times faster.
:::

::: esercizio The reserve of ice [medio]
How much ice at 0 °C is needed to absorb, by melting and warming up to 30 °C, the heat that enters a module over three hours, with an average power of 2.5 kW?
>>> soluzione
The heat is $2500 \times 3 \times 3600 = 27$ MJ. Every kilogram of ice absorbs $334 + 4.18 \times 30 \approx 460$ kJ of it: about 59 kg of ice are needed.
:::
