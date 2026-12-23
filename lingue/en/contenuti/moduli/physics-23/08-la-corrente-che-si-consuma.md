---
id: m08
titolo: The current that gets used up
sottotitolo: Error discussed in the cabin of a fallen lander, where a row of emergency lamps fed by a battery is tested with an ammeter, on the widespread idea that bulbs use up the current, on the difference between current and energy and on the battery that supplies an almost fixed voltage
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: electric current and current density; Kirchhoff's laws; resistors in series and in parallel; power and Joule effect; electromotive force and internal resistance
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraphs “Resistors in series and in parallel”, “Kirchhoff’s laws” and “Power and the Joule effect”
---
## The lamps of the lander {#lampade}

The Marra wreck is a transport lander that crashed during a night landing, in the early days of {{colonia}}, and has lain ever since tilted on one side to the north of the landing pads. Its cabin was emptied long ago, but the emergency circuit is intact: three identical lamps connected in series along the corridor, fed by a 24 V battery. Ingvild Haugen has to recover its components for the suits, and Pietro Sartori, who has come with her, is sure he knows why the third lamp of the row, the furthest from the battery, is also the dimmest: the current, he says, is used up a little in each lamp, and less of it reaches the last one.

Ingvild hands him an ammeter and asks him to check.

## The measurement {#misura}

Pietro inserts the ammeter in series in the wire that goes from the battery to the first lamp and reads 0.40 A. Then he moves it between the first and the second lamp: 0.40 A. Between the second and the third: 0.40 A. Finally in the return wire to the battery, after the third lamp: again 0.40 A. The current is the same at every point of the circuit. And looking more closely, Pietro realises that the third lamp is dim for another reason: its glass is blackened by a deposit of tungsten evaporated from the filament in years of use.

## Why the current is not used up {#perche}

Current is a flow of charge, and charge is conserved. In a circuit in a steady state the charge that enters a lamp in one second leaves it in the same second, because it does not build up inside the lamp. It is Kirchhoff’s junction rule applied to every point of a wire without branches. If the current decreased along the circuit, charge would accumulate somewhere, and the field produced by that accumulation would very quickly stop the current itself.

What the lamps use up is energy. Every coulomb that passes through the battery receives 24 joules, and gives them up along the way: eight joules in each lamp, if the lamps are identical. As many charges leave the first lamp as entered it, but with a smaller potential energy: the potential, downstream of each lamp, is eight volts lower. With a voltmeter Pietro checks this: 8 V across each lamp, 24 V across the series.

The power of each lamp is $8 \cdot 0.40 = 3.2$ W, that supplied by the battery $24 \cdot 0.40 = 9.6$ W. The energy adds up, and the current stays what it was.

## What the battery supplies {#batteria}

A second misunderstanding often goes with the first: the idea that a battery always supplies the same current, which the lamps then share out. Ingvild puts it to the test by disconnecting the third lamp and closing the circuit with the first two only. The current rises to about 0.55 A, a little less than the 0.60 A there would be if the resistance of the filaments stayed constant, and the two lamps shine more brightly than before. When instead she adds a fourth lamp in series, the current goes down to about 0.32 A, and they all grow dimmer.

The battery supplies, apart from its small internal resistance, an almost fixed voltage, its electromotive force. The current depends on the resistance of the circuit: $I = \mathcal{E}/(R + r)$. More lamps in series mean more resistance and less current; more lamps in parallel, each connected directly across the battery, mean less overall resistance and more current. In parallel each lamp receives the full 24 V and shines as brightly as it would alone, while the battery supplies the sum of the currents and runs down sooner.

## The first instant {#istante}

Pietro asks how all the charges of the circuit manage to agree on the same current, as soon as the switch closes. Ingvild explains to him that at the first instant the circuit is not yet in a steady state. When the switch closes, the field of the battery propagates along the wires almost at the speed of light, and in the first billionths of a second the currents in the various stretches may be different. Where the current arriving exceeds the one leaving, a very small charge builds up on the surface of the wires, which modifies the field in the neighbouring stretch: it strengthens it where the current is too weak and weakens it where it is too strong. In a very short time the surface charges settle so that the current is the same everywhere, and from that moment the circuit is steady. On one planet or another, in the wreck as in the village, the result is the same: the junction rule is where that settling ends up.

::: esercizio The fourth lamp [base]
If the battery supplies 0.40 A through three lamps in series, what current passes through the second lamp, and what current through the battery itself?
>>> soluzione
The same, 0.40 A: in a series circuit in a steady state the current is equal at every point, battery included.
:::

## Where the error comes from {#origine}

The idea of current being used up comes from everyday language, in which we say that an appliance consumes electricity, and from the image of something that flows and runs out along the way, like the petrol in a tank. What we pay for in the bill, or what runs out in a battery, is energy, measured in kilowatt-hours. The charge in motion is always the same: the electrons that pass through the lamps are those that were already in the wires and in the lamps themselves, and they return to the battery after giving up energy, ready to receive more.

## Summary {#riassunto}

In a circuit without branches the current is the same at every point: charge is conserved and does not build up. The lamps use up energy, which the charges have received from the generator; downstream of each lamp the potential is lower. A battery supplies an almost fixed voltage, and the current depends on the resistance of the circuit: adding lamps in series reduces it, adding them in parallel increases it.

## Check questions {#controllo}

::: esercizio Four lamps [base]
With four identical lamps in series on the 24 V battery, what voltage is there across each, and what power does each dissipate if the current is 0.30 A?
>>> soluzione
6 V each; $P = 6 \cdot 0.30 = 1.8$ W.
:::

::: esercizio Two lamps in parallel [base]
Two lamps of 24 V and 0.40 A each are connected in parallel to the battery. What current does the battery supply?
>>> soluzione
Each lamp receives 24 V and carries 0.40 A: the battery supplies 0.80 A.
:::

::: esercizio The burnt-out lamp [medio]
In a series of three lamps one burns out. What happens to the others? And if the three were in parallel?
>>> soluzione
In series the circuit is broken and they all go out. In parallel the other two stay lit with the same brightness, because each stays connected across the battery.
:::
