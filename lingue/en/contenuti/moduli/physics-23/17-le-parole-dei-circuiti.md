---
id: m17
titolo: The words of circuits
sottotitolo: Thirty terms of currents and circuits, from electric current to skin depth, each with the meaning it has in these modules and, where it helps, with the misunderstanding people fall into most often between a field of panels and a buried line
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: electric current and current density; drift velocity; continuity equation; Ohm's law and resistance; resistivity and its dependence on temperature; resistors in series and in parallel; voltage divider; Kirchhoff's laws; electromotive force and internal resistance; power and Joule effect; RC transients; RL transients; RLC circuit, impedance and resonance; Drude model; Sommerfeld's Fermi gas; plasma frequency and skin depth
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, from the paragraph “Current and the local conservation of charge” to the paragraph “Power and the Joule effect”, and glossary
---
## How the entries are ordered {#ordine}

The entries follow the path of the planet’s modules: current, resistance, circuits, transients, microscopic models. Aigerim Nurlanova has collected them for those who come to work in the command node of {{colonia}}, where a current mistaken for a voltage can leave a whole quarter in the dark.

## Current {#corrente}

**Electric current.** The charge that crosses a section per unit time, $I = \Delta Q/\Delta t$. By convention it has the direction of motion of the positive charges.

**Ampere.** The unit of current, one coulomb per second.

**Current density.** The vector $\vec J$ that gives the current per unit area and the direction in which it flows; it is $nq\vec v_d$.

**Drift velocity.** The mean velocity with which charge carriers advance under the action of the field, superimposed on their disordered motion. *Common misunderstanding:* thinking that the lamp lights when the electrons that left the switch arrive; the drift is fractions of a millimetre per second, and what propagates rapidly is the field.

**Continuity equation.** The local form of the conservation of charge, $\partial\rho/\partial t + \nabla \cdot \vec J = 0$: the charge in a volume changes only because of the current that crosses its boundary.

## The resistance {#resistenza}

**Resistance.** The ratio $R = V/I$ between the voltage across a component and the current that passes through it.

**Ohm.** The unit of resistance, one volt per ampere.

**Ohm’s law.** The proportionality between voltage and current, with $R$ constant, valid for ohmic conductors at constant temperature. *Common misunderstanding:* regarding it as a universal law; bulbs, diodes and discharges in gases depart from it a great deal.

**Resistivity.** The property of the material that sets the resistance of a conductor together with its shape, $R = \rho L/A$; for copper it is about $1.7 \times 10^{-8}$ Ω·m at 20 degrees.

**Temperature coefficient.** The relative change of resistivity per degree, about 0.004 per degree for copper and aluminium. Positive in metals, negative in semiconductors.

**Conductivity.** The inverse of resistivity, $\sigma = 1/\rho$, which links the current density to the field: $\vec J = \sigma\vec E$.

## Circuits {#circuiti}

**Connection in series.** Components through which the same current passes, one after the other; the voltages and the resistances add up.

**Connection in parallel.** Components connected to the same two nodes, with the same voltage; the currents and the inverses of the resistances add up.

**Voltage divider.** Two resistors in series that divide a voltage in proportion to their resistances. It serves to reduce a high voltage to a value that a sensor can measure.

**Node.** A point of the circuit where three or more conductors meet. Charge does not build up at a node, and the currents entering equal those leaving.

**Loop.** A closed path within a circuit. Going all the way round it we return to the starting potential, and the sum of the voltages met is zero.

**Kirchhoff’s laws.** The junction rule, which expresses the conservation of charge, and the loop rule, which expresses the conservative character of the electrostatic field.

**Electromotive force.** The energy that a generator supplies to each unit of charge that passes through it, measured in volts. *Common misunderstanding:* taking it for a force; it is a voltage, and the name comes from nineteenth-century physics.

**Internal resistance.** The resistance of a generator itself, which makes the terminal voltage fall when it supplies current, $V = \mathcal{E} - rI$.

**Electric power.** The energy given up per unit time to a component, $P = VI$. *Common misunderstanding:* saying that appliances consume current; the current stays the same along a series circuit, and what is consumed is energy.

**Joule effect.** The turning into heat of the energy given up by the charges to a resistor, with power $RI^2 = V^2/R$.

## Transients {#transitori}

**Time constant.** The characteristic time of a transient, $RC$ for a circuit with a capacitor and $L/R$ for one with a coil; after one time constant the quantity has completed about 63% of its change.

**Inductance.** The quantity $L$ by which a coil opposes changes in the current with a voltage $L\,\mathrm{d}i/\mathrm{d}t$; it is measured in henries.

**Impedance.** The overall opposition of a circuit to an alternating current, which includes the resistance and the reactances of the coil and the capacitor and depends on the frequency. It is measured in ohms, like resistance.

**Resonance.** The condition of an RLC circuit fed at the frequency $1/\sqrt{LC}$, in which the reactances cancel and the current is greatest.

## Microscopic models {#modelli}

**Drude model.** The description of conduction electrons as a gas of free particles accelerated by the field and stopped by collisions; it gives $\sigma = ne^2\tau/m$.

**Time between collisions.** The mean time $\tau$ between two collisions of a conduction electron, about $2.5 \times 10^{-14}$ s in copper at room temperature.

**Fermi gas.** Sommerfeld’s model, in which electrons obey the exclusion principle and fill the states up to the Fermi energy; those that conduct move at the Fermi velocity, about $1.6 \times 10^6$ m/s in copper.

**Plasma frequency.** The frequency $\sqrt{ne^2/\varepsilon_0 m}$ below which a metal reflects electromagnetic waves; for copper it falls in the ultraviolet.

**Skin depth.** The thickness within which an alternating current is concentrated at the surface of a conductor, $\sqrt{2/\mu_0\sigma\omega}$; about 9 mm in copper at 50 Hz.

## To check the entries {#verifica}

::: esercizio Current and power [base]
A 120 W heater is fed at 24 V. What current does it draw, and what resistance does it have?
>>> soluzione
$I = 120/24 = 5$ A; $R = 24/5 = 4.8$ Ω.
:::

::: esercizio The time constant [base]
What time constant does a circuit with a 0.30 H coil and a 60 Ω resistance have?
>>> soluzione
$\tau = L/R = 0.30/60 = 5.0$ ms.
:::
