---
id: m04
titolo: The inertia of water
sottotitolo: Analogy told at the water intake of the spring, where a long pipe carries water to the greenhouses and a valve closed too quickly makes the pipeline shake, to understand self-induction as an inertia of the current, the energy stored in the magnetic field, the spark that jumps when a circuit is opened and Lenz’s law
tipo: analogia
livello: base
minuti: 25
luogo: raro:sorgente
concetti: self-inductance and transformers; Lenz's law and eddy currents; magnetic flux and Faraday's law; generators and alternating current
fonti: Book of the galaxy, chapter “Electromagnetic induction”, paragraph “Induction and Maxwell’s equations”
---
## The knock in the pipeline {#colpo}

The Peos spring gushes from a rock wall upstream of the colony, and a pipeline two kilometres long carries its water to the Rine greenhouses. At the intake there is a valve, and Tommaso Rizzi, sent to close it for a repair, turns it sharply. From the pipeline comes a dull thud, like a hammer blow, and the pipe vibrates for a few seconds. Thandiwe Mokoena, who was waiting for him further down the valley, explains to him over the radio that he has just caused a water hammer, and that this blow is the best way of understanding what a coil does in a circuit.

## The flow of water has inertia {#inerzia}

Tonnes of water flow in the pipeline. To set them moving, when the valve is opened, the pressure of the spring has to accelerate them, and it takes time: the flow rate grows gradually, until the friction of the pipes balances the push. To stop them, when the valve is closed, all their momentum has to be taken from them. If the valve closes in an instant, the column of water arriving presses against the closed valve, and the pressure rises sharply, enough to make the pipe vibrate or, in the worst cases, to burst it.

A coil in a circuit behaves in the same way. In the analogy the current corresponds to the flow rate of the water, the voltage to the difference in pressure and the inductance of the coil to the mass of the water in the pipe. A coil opposes changes in the current with a voltage $L\,\mathrm{d}I/\mathrm{d}t$, as a mass opposes changes in velocity with a force $m\,\mathrm{d}v/\mathrm{d}t$. When a circuit with a coil is closed, the current grows gradually; when it is opened, the current tries to go on.

## The spark of the switch {#scintilla}

The water hammer has an electrical twin. If a switch is opened abruptly on a circuit with a large coil, the current has to go in an instant from a finite value to zero. The rate of change is enormous, and the voltage $L\,\mathrm{d}I/\mathrm{d}t$ that the coil produces in opposition rises to thousands of volts: enough to strike a spark between the separating contacts of the switch. This is why motors and relays often have a diode or a small circuit in parallel, which offers the current a gradual way out, as pipelines have slow-closing valves and expansion tanks that absorb the blow.

## The energy in the field {#energia}

The water moving in the pipeline has a kinetic energy, $\frac12mv^2$, which is released in the water hammer. The coil carrying a current has an energy $\frac12LI^2$, which lies in the magnetic field around its turns. In the spark of the switch it is precisely that energy that is released. The two formulas have the same form because they describe the same behaviour: in both cases the energy builds up while the quantity in motion grows, and comes back when it is stopped.

## Lenz as inertia {#lenz}

The analogy also helps us remember Lenz’s law. The induced current opposes the change of flux that generates it, as water opposes changes in its flow rate. A coil in which the magnetic flux is growing produces a current that makes it grow more slowly; a coil in which the flux is falling produces one that sustains it. Magnetic flux has, in a certain sense, inertia: it tends to keep the value it had.

## The generator and the turbine {#turbina}

Further down the valley the pipeline passes through a small turbine, which feeds the pumps of the greenhouses. The turbine is the analogue of a generator: the water coming down under pressure gives up energy to the blades, as the charges that pass through a load give up energy to the circuit. If the generator has to feed a larger load, the induced current brakes the rotor more, and the turbine feels the water opposed more: it is Lenz’s law again, which turns every demand for electrical energy into a mechanical resistance.

## The transformer as a lever {#leva}

Thandiwe extends the image to the transformer of the power station. Two pipelines that exchange energy through a turbine and a pump mounted on the same shaft behave like primary and secondary: a pipeline with a lot of water at low pressure can turn the turbine, and the pump on the same shaft can push a little water at high pressure into another pipeline. The power, the product of flow rate and pressure, stays almost the same in the two pipelines, minus the losses. In the transformer of {{colonia}} the role of the common shaft is played by the magnetic flux in the iron core, shared by the two coils: on the side with few turns a large current passes at low voltage, on the side with many turns a small current at high voltage, and the power is almost the same. As a lever exchanges force for displacement, the transformer exchanges current for voltage.

::: esercizio The electric lever [base]
A transformer receives 20 A at 1200 V and transforms them to 15,000 V. What current leaves the secondary, neglecting losses?
>>> soluzione
$I_2 = 20 \cdot 1200/15{,}000 = 1.6$ A.
:::

## Where the analogy stops {#limiti}

Water is made of matter, and its inertia is that of its mass. The inertia of the current in a coil comes instead from the magnetic field that the current produces around the turns, and the mass of the electrons plays a negligible part in it. A straight wire has a small inductance; the same wire wound in many turns around an iron core has a very large one, because the turns share the field. No water pipeline becomes heavier by being wound on itself.

The water hammer, moreover, travels along the pipe as a pressure wave, at the speed of sound in water. The field of a coil changes at the same instant in all its turns, as long as the coil is small compared with the wavelength of the signals. And the analogy neglects the charges: in water there is nothing that corresponds to the repulsion between electrons, or to the electric fields that guide the current along the wires.

## Summary {#riassunto}

A coil behaves like the water in a long pipeline: the current grows and falls gradually, like the flow rate, because the coil opposes its changes with a voltage $L\,\mathrm{d}I/\mathrm{d}t$, analogous to the force of inertia $m\,\mathrm{d}v/\mathrm{d}t$. Interrupting the current abruptly produces an overvoltage and a spark, as closing a valve sharply produces a water hammer. The energy $\frac12LI^2$ of the coil corresponds to the kinetic energy of the water. Lenz’s law can be read as an inertia of the flux. The analogy stops because the inertia of the coil comes from the magnetic field, grows when the wire is wound into turns and does not depend on the mass of the charges.

## Check questions {#controllo}

::: esercizio The overvoltage [base]
A current of 2.0 A in a 0.50 H coil is interrupted in 1.0 ms. What average voltage does the coil produce?
>>> soluzione
$V = L\,\Delta I/\Delta t = 0.50 \cdot 2.0/0.001 = 1000$ V.
:::

::: esercizio Slow closing [base]
Why does a slow-closing valve prevent the water hammer, and what is the electrical analogue?
>>> soluzione
It reduces the rate at which the flow changes, and so the overpressure. In a circuit, letting the current fall over a longer time reduces the voltage $L\,\mathrm{d}I/\mathrm{d}t$: this is the role of the diode in parallel with the coil.
:::

::: esercizio The energy of the coil [medio]
How much energy does the coil of the previous exercise release, and where does it end up if the switch makes a spark?
>>> soluzione
$\frac12 \cdot 0.50 \cdot 2.0^2 = 1.0$ J, which is dissipated in the spark as light, sound and heat and in part wears away the contacts.
:::
