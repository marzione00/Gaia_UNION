---
id: m13
titolo: The battery that seemed charged
sottotitolo: Case of the outpost evacuated at dawn after a long winter night, when a battery that still showed seventy per cent of its charge failed to start the heating, reconstructed with the electromotive force, the internal resistance that grows in the cold, the voltage drop at the terminals and the greatest power that a generator can give
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: electromotive force and internal resistance; Kirchhoff's laws; power and Joule effect; Ohm's law and resistance; resistors in series and in parallel
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraphs “Kirchhoff’s laws” and “Power and the Joule effect”; for the increase in the internal resistance of lithium-ion cells in the cold, the technical notes of battery testing laboratories; the story of the outpost is invented
---
## The long night {#notte}

The Riar outpost was a shelter for the convoys bound for the northern mines, a day by rover from the village. It lived on a small solar field and on a bank of lithium-ion batteries with an electromotive force of 48 V, housed in an outer compartment set against the living module. One winter night, while two technicians were sleeping there waiting for the convoy, the darkness lasted almost fifteen hours, and at dawn one of the moons passed in front of the star just as the solar field was beginning to produce, leaving it almost in the dark for a few minutes.

To save energy, the control system had switched off the small heater of the battery compartment during the night. In the morning the panel of the module showed a charge of seventy per cent. When the thermostat of the module called for heating and the air fan started together with the compressor, the whole installation went dead. The control system had disconnected the batteries: their terminal voltage had fallen below the safety threshold of 42 V. The two technicians shut themselves in their suits, climbed into the rover and reached the village. The outpost was never reopened.

Aigerim Nurlanova, who had only just joined the village grid at the time, had the registers handed over to her and reconstructed what had happened.

## The terminal voltage {#morsetti}

A battery is a generator with an electromotive force $\mathcal{E}$ and an internal resistance $r$. Applying the loop rule to the circuit that connects the battery to a load, the voltage at the terminals is

$$V = \mathcal{E} - rI.$$

The state of charge, the seventy per cent shown on the panel, says how much chemical energy is left in the battery, and determines the electromotive force: at that charge, about 48 V. The internal resistance, on the other hand, depends above all on temperature. In lithium-ion cells the ions move more slowly in the cold electrolyte, and the reactions at the electrodes slow down: at −20 degrees the internal resistance is from three to five times that at room temperature, and at even lower temperatures it grows further.

The registers showed that the battery compartment, without its heater, had cooled during the night to about −30 degrees. The colony’s laboratory tests on batteries of the same type gave at that temperature an internal resistance of about 0.25 Ω, against 0.05 Ω at room temperature.

## The sum {#conto}

At start-up, the heating, the fan and the compressor together called for about 40 A. With the battery warm the terminal voltage would have been

$$V = 48 - 0.05 \cdot 40 = 46\ \text{V},$$

well above the threshold. With the battery cold:

$$V = 48 - 0.25 \cdot 40 = 38\ \text{V}.$$

Four volts below the threshold: the control system, which interprets a low voltage as the sign of a flat battery and disconnects it to protect it, did exactly what it had been programmed to do. The battery had the energy, but could not supply it that fast. The greatest current it could supply while staying above 42 V was $(48 - 42)/0.25 = 24$ A, a little more than half of what was asked of it.

## The missing power {#potenza}

The case can also be read in terms of power. A generator with electromotive force $\mathcal{E}$ and internal resistance $r$ can give at most $\mathcal{E}^2/4r$, when the load has the same resistance as the generator. At room temperature the Riar bank could therefore in theory give more than eleven kilowatts; at −30 degrees only 2.3 kW. In the 40 A of the start-up, moreover, the cold battery was dissipating $rI^2 = 400$ W inside itself, a loss that by day would have warmed it and helped it, but that had no time to do so before the disconnection.

## The vicious circle {#circolo}

Aigerim also reconstructs the sequence that led to the cold. The decision to switch off the heater of the compartment, taken by an energy-saving program, had its logic: the heater consumed 150 W, and in the long winter night every watt-hour counted. But a cold battery can give less power, and so becomes less able to feed the very heating that would keep it warm. The program weighed the energy left, and overlooked the power available. At Riar the second number was missing.

## Warming the battery with its own current {#preriscaldo}

In Aigerim’s reconstruction there is also a solution that nobody had tried at Riar. A cold battery has a high internal resistance, and every current that passes through it dissipates the power $rI^2$ there. That loss, which one usually tries to reduce, becomes useful in the cold: a moderate current, drawn for a few tens of minutes by a load that the battery can sustain without falling below the threshold, warms it evenly from within. With 20 A and 0.25 Ω the Riar battery would have dissipated 100 W inside itself, staying at 43 V at its terminals, above the threshold; as it warmed up, its internal resistance would have fallen, and the current available would have grown. Many electric vehicles on Earth use similar strategies before a rapid charge on winter days. On {{pianeta}}, where winter nights are long and freezing, the control system of the outposts now carries out this preheating every morning, before starting the large loads.

::: esercizio Preheating [medio]
A battery with $\mathcal{E} = 48$ V and $r = 0.25$ Ω must stay above 42 V. What is the greatest current it can supply, and what power does it dissipate inside itself with that current?
>>> soluzione
$I_{\max} = (48 - 42)/0.25 = 24$ A; $rI^2 = 0.25 \cdot 576 = 144$ W.
:::

## The conclusions {#conclusioni}

Aigerim’s report led to three changes in the rules of the grid, still in force. The battery compartments of all the outposts are thermally insulated and kept above −10 degrees, at whatever cost: the battery heater is the last load to be switched off. Large loads always start one at a time: the control system starts the compressor, the fan and the heating a few seconds apart, so that the peak current stays low. And the disconnection threshold takes the current into account: a low voltage with a high current means a high internal resistance, and the right response is to reduce the load, instead of disconnecting the battery.

## Summary {#riassunto}

The terminal voltage of a battery is the electromotive force minus the drop across the internal resistance, $\mathcal{E} - rI$. The state of charge sets the electromotive force and the energy available; the internal resistance, which in lithium-ion cells grows several times over in the cold, limits the current and the power. At the Riar outpost a cold battery with seventy per cent of its charge, called on to give 40 A, fell below the disconnection threshold. The greatest power of a generator is $\mathcal{E}^2/4r$, and it falls when the internal resistance grows.

## Check questions {#controllo}

::: esercizio The threshold [base]
With what internal resistance would the Riar battery have given 40 A while staying exactly at 42 V?
>>> soluzione
$r = (48 - 42)/40 = 0.15$ Ω.
:::

::: esercizio The staggered start [medio]
If the 25 A compressor started alone, and the 15 A fan and heating only afterwards, would the cold battery stay above the threshold in each phase?
>>> soluzione
With 25 A: $48 - 0.25 \cdot 25 \approx 41.8$ V, just below; with 40 A it would be at 38 V in any case. Staggering alone is enough for a lukewarm battery; the cold one also needs the heater of the compartment.
:::

::: esercizio Maximum power [medio]
What is the greatest power that a 48 V battery with an internal resistance of 0.10 Ω can give, and at what current?
>>> soluzione
$P = \mathcal{E}^2/4r = 2304/0.40 = 5760$ W, at the current $\mathcal{E}/2r = 240$ A, when the terminal voltage has fallen to 24 V.
:::
