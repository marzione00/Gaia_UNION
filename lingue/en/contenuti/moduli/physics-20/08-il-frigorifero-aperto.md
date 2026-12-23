---
id: m08
titolo: The open refrigerator
sottotitolo: Error reconstructed in the wreck of a transport vehicle left without cooling, where a driver, to survive the heat, opened the medicine refrigerator hoping to cool the cabin, on the energy balance of a refrigerating machine, on the coefficient of performance that seems to create energy and on temperatures in degrees Celsius in Carnot’s formula
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: refrigerators and heat pumps; first law of thermodynamics; Carnot cycle; second law
fonti: Book of the galaxy, chapter “Thermodynamics and efficiency”, paragraph “Cycles, engines, refrigerators and heat pumps”
c-wf: 100
c-qf: 250
c-ewr: (1-(67+273.15)/(720+273.15))*100
c-ewc: (1-67/720)*100
---
## The scorching cabin {#cabina}

The Naufragium Verca is a six-wheeled transport vehicle, stuck in the sand in a hollow among the dunes half a day from {{colonia}}. Years ago its air conditioner failed during a journey, and the driver was stranded for a night and a day waiting for help, with the temperature of the cabin rising. In the logbook, which Fatou Ndiaye has found under the seat, the driver tells of a desperate idea: opening wide the door of the small medicine refrigerator, which was still working, to cool the cabin.

The log notes that the cabin, in the following hours, warmed up more quickly than before. Hamid Rahimi, reading the log with Fatou, asks her to work out why.

## The error: the refrigerator produces cold {#errore}

The driver’s idea comes from a very common way of thinking: the refrigerator “produces cold”, and on opening it the cold spreads into the room. In reality a refrigerator is a heat pump. It takes heat from inside its compartment and gives it up outside, through the metal grille that is usually at the back, and to do so it consumes electrical work.

The first law, applied to the whole refrigerator, says that in every cycle the heat given up by the grille, $Q_h$, is the sum of the heat taken from the compartment, $Q_c$, and of the electrical work $W$:

$$Q_h = Q_c + W.$$

The driver’s refrigerator drew about {{wf|0}} watts of electrical power and, with a coefficient of performance of 2.5, took from its compartment about {{qf|0}} watts of heat. The grille at the back gave up to the cabin about 350 watts.

## The balance of the cabin {#bilancio}

With the door closed, the compartment was a small cold island inside the cabin: the refrigerator took the heat that entered the compartment through its insulated walls and poured it into the cabin, together with its work. The balance for the cabin was a net gain of 100 watts, the electrical energy consumed.

With the door open, the compartment becomes part of the cabin. The refrigerator goes on taking heat from the air that passes through it and giving it up, together with the work, to the same cabin, from the grille at the back. The heat taken and the heat returned compensate each other, and the cabin is left with the electrical work, a hundred watts, hour after hour. In addition the motor, which now works without a break, heats the compressor more than usual. The cabin receives heat instead of losing it: opening the refrigerator warms it.

The driver would have obtained real cooling only if the hot grille had been outside the cabin, in the open. It is precisely what an air conditioner does: its cold part is inside, its hot part outside.

## How an air conditioner works {#condizionatore}

Hamid shows Fatou the air conditioner of a rover, taken apart on the workshop bench. It is a refrigerator divided in two. The cold part, the evaporator, is in the cabin: a fluid evaporates there at low pressure, and in evaporating it absorbs heat from the air that a fan blows against it. The hot part, the condenser, is outside: the compressor pushes the vapour into it at high pressure, and the vapour, on condensing, gives up heat to the air outside or, on this planet, to a small radiator that radiates towards the sky.

Between the two parts run only two pipes. The heat enters the fluid inside the cabin and leaves outside, and the compressor pays for the journey. For the cabin the balance is a net loss of heat, the one that the driver of the Naufragium Verca would have liked to obtain. The medicine refrigerator, instead, had both its parts inside the same cabin: it could cool its compartment, while the room around it could only get warmer.

## A second error: free energy {#cop}

Fatou notices another thing that confuses her. The refrigerator was drawing 250 watts of heat out of the compartment while spending only 100 of electricity. The heat pumps that Hamid uses in the modules move as much as three or four joules of heat for every joule of work. Doesn’t it violate the first law, to obtain more energy than is spent?

Hamid reassures her. The coefficient of performance compares the heat moved with the work spent, and the heat moved already existed, in the cold compartment or in the air outside: the machine carries it elsewhere. The work serves to make it go against its spontaneous direction, from cold to hot. A coefficient of performance greater than one is perfectly compatible with the conservation of energy, and the second law fixes its upper limit, which is higher the smaller the difference in temperature.

## A third error: degrees Celsius {#celsius}

Hamid sets Fatou one last exercise, with an error that often appears in homework. A student calculates the Carnot efficiency of the power station’s engines, which work between 720 °C and 67 °C, and writes

$$\eta = 1 - \frac{67}{720} \approx {{ewc|0}}\ \%.$$

The result is too high. The Carnot efficiency is calculated with absolute temperatures, because it arises from the ratio between the heats exchanged by an ideal gas, proportional to the temperature measured from absolute zero. With 340 K and 993 K the correct efficiency is about {{ewr|0}} per cent. The rule is the same as for the gas laws: whenever a temperature appears in a ratio, it has to be written in kelvins.

## Summary {#riassunto}

A refrigerator moves heat from its compartment to the surroundings in which it stands, consuming work; by the first law the heat given up is the sum of the heat taken and of the work. If its door is opened in a closed room, the heat taken and the heat returned compensate each other, and the room is left with the electrical work: the room warms up. An air conditioner cools because it gives up the heat outside. A coefficient of performance greater than one respects the conservation of energy, because it measures how much heat the machine carries for every joule of work. In the Carnot efficiency, as in every ratio between temperatures, kelvins have to be used.

## Check questions {#controllo}

::: esercizio The room with the refrigerator [base]
In a closed, insulated room a refrigerator draws 150 W and works with its door closed. Does the room warm up or cool down, and with what power?
>>> soluzione
It warms up with 150 W: the heat taken from the compartment and given up by the grille stays in the room, and the electrical work is added to it.
:::

::: esercizio The air conditioner [base]
An air conditioner takes 2 kW of heat from a room consuming 0.6 kW. How much heat does it give up outside?
>>> soluzione
$Q_h = Q_c + W = 2 + 0.6 = 2.6$ kW.
:::

::: esercizio The limit of the refrigerator [medio]
What is the greatest coefficient of performance of a refrigerator with its compartment at 5 °C in a cabin at 45 °C?
>>> soluzione
$\text{COP}_f \le T_c/(T_h - T_c) = 278/40 \approx 7$. Real refrigerators reach a fraction of it.
:::
