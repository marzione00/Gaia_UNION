---
id: m04
titolo: The water in the long pipe
sottotitolo: Analogy told under the Tongi arch, during a stop of the rover, with the water flowing in a long pipe and a mass hanging from a spring, to understand why a coil opposes changes in the current as heavy water opposes changes in the flow, why a circuit with a coil and a capacitor oscillates and at which points the comparison stops working
tipo: analogia
livello: base
minuti: 25
luogo: raro:arco
concetti: inductance and RL circuits; LC oscillations; energy of the magnetic field; Lenz's law
fonti: Book of the galaxy, chapter “Induction, oscillating circuits and radio”, paragraphs “Inductance and RL circuits”, “The energy of the magnetic field” and “LC oscillations”
---
The Tongi arch is a bridge of dark rock, carved by some ancient erosion that the airless planet no longer knows, on the plain south of {{colonia}}. Duccio Vannini and Matilde Rovelli stop the rover there to check a cable of the observatory. While they wait for the rover’s computer to finish a link, Matilde asks Duccio to explain a point that remained obscure after the lesson, namely why the current in a coil cannot change all at once, and why, if it is interrupted abruptly, a spark jumps out.

## The water that will not stop {#acqua}

Duccio invites her to think of the colony’s water system, which carries water from the tanks to the greenhouses through a pipe almost a kilometre long. When a valve opens, the water reaches its final speed gradually, because the whole column of water, thousands of kilograms, has to be accelerated, and the flow grows a little at a time. When the valve closes suddenly, the moving water needs time to stop, and its momentum pushes against the valve and produces a pressure peak, the water hammer, which makes the pipe shake with a sharp noise. This is why the colony’s valves close slowly.

The coil behaves like that column of water. When the current changes, the magnetic flux of the coil changes, and Faraday’s law makes an electromotive force $-L\,dI/dt$ appear in the coil itself, opposing the variation. The quantity $L$, the **inductance**, plays the part of the mass of the water: the larger it is, the more the current resists changes. When a circuit with a coil is closed, the current grows gradually; when it is opened suddenly, the variation $dI/dt$ becomes enormous, and the self-induced electromotive force can exceed thousands of volts, enough to make a spark jump between the contacts of the switch. It is the water hammer of the current.

## The time to get going {#tempo}

Matilde asks how long the current takes to reach its final value. In the pipe, Duccio answers, it depends on the mass of the water and on the friction of the walls: heavy water and a wide, smooth pipe require more time. In a circuit with a resistance $R$ and an inductance $L$ the current rises towards its final value with a time constant $L/R$: after a time $L/R$ it has reached 63 per cent of the final value, after five times as long almost all of it. A one-henry coil with ten ohms of resistance has a time constant of a tenth of a second. The smaller the resistance, the longer the current takes to arrive, like the water in a smooth pipe, which goes on accelerating for a long time before friction balances it.

## The energy in the current {#energia}

Moving water carries a kinetic energy, $\tfrac12mv^2$, which is exactly what is unloaded on the valve in the water hammer. A coil carrying a current also stores an energy, $\tfrac12LI^2$, with the inductance in place of the mass and the current in place of the speed. Matilde asks where that energy is. In the pipe it is in the moving water; in the coil, Duccio explains, it is in the magnetic field that the current produces, with a density $B^2/(2\mu_0)$ for every cubic metre. When the current is interrupted that energy has to go somewhere, and the spark is the quickest way.

## The spring and the mass {#molla}

Duccio adds a second piece to the analogy. Imagine the pipe closed at the end by an elastic membrane. The water pushed against the membrane stretches it, slows down, stops, and then the membrane pushes it back: the water swings to and fro, exchanging kinetic energy with elastic energy. It is the same motion as that of a mass hanging from a spring. The **capacitor** plays the part of the membrane: the current charges it, and the accumulated charge pushes the current the opposite way. A circuit with a coil and a capacitor oscillates with the frequency $1/(2\pi\sqrt{LC})$, as the mass on the spring oscillates with $1/(2\pi\sqrt{m/k})$: the inductance corresponds to the mass, the inverse of the capacitance to the stiffness of the spring. A larger coil slows the oscillation down, like a heavier mass; a larger capacitor slows it down too, like a softer spring.

## Damping {#attrito}

Matilde asks what corresponds, in the circuit, to the friction that sooner or later stops the water swinging against the membrane. Duccio points to the resistance of the wires: at every oscillation part of the energy turns into heat, like the water rubbing against the walls of the pipe, and the oscillation dies away in a certain number of cycles. A smooth, wide pipe lets the water swing for a long time; a circuit with little resistance oscillates for a long time, and is said to have a high quality factor. In the pipe, Duccio adds, one can also push the water at the right rhythm, with a pump that pulses at the natural frequency: small, well-timed pushes produce large oscillations, as in the resonance of a circuit.

## Where the water goes wrong {#limite}

While the rover finishes its link, Duccio lists the limits of the analogy. Water is a substance that really moves from one point of the pipe to another; in a wire the electrons move extremely slowly, at fractions of a millimetre per second, and the energy travels in the fields around the wire, at the speed of light. The inertia of the water is in the water itself; that of the current is in the magnetic field, which extends outside the coil and can induce currents in another coil nearby, something a water pipe never does to the pipe beside it. Finally, the water hammer travels along the pipe at the speed of sound in water, a little over one kilometre per second, while a circuit of the colony behaves as a single whole as long as its dimensions stay small compared with the wavelength of its oscillations. The comparison helps to understand why the current in a coil changes calmly and why a circuit with a capacitor oscillates; for the numbers and for coupled coils one needs the laws of induction.

## What remains {#bilancio}

A coil opposes changes in the current as a heavy column of water opposes changes in the flow: the self-induced electromotive force $-L\,dI/dt$ plays the part of inertia, and an abrupt interruption produces an overvoltage, like the water hammer. In an RL circuit the current changes with time constant $L/R$, and the energy $\tfrac12LI^2$ is stored in the magnetic field. With a capacitor, which acts as an elastic membrane, the circuit oscillates with frequency $1/(2\pi\sqrt{LC})$, like a mass on a spring. The comparison goes wrong on the nature of what moves, on the location of the energy and on the coupling between neighbouring coils.

## Check questions {#controllo}

::: esercizio The time constant [base]
A coil of 0.50 H has a resistance of 25 Ω. What is the time constant? After how long does the current reach about 99 per cent of its final value?
>>> soluzione
$\tau = L/R = 0.50/25 = 0.020$ s. After about five time constants, $0.10$ s, the current is at 99 per cent.
:::

::: esercizio The energy of the coil [medio]
How much energy does the coil of the previous exercise store with a current of 2.0 A? At what speed would one kilogram of water have to move to have the same kinetic energy?
>>> soluzione
$U = \tfrac12LI^2 = 0.5\times0.50\times4.0 = 1.0$ J. With $\tfrac12mv^2 = 1.0$ J and $m = 1$ kg one has $v = \sqrt{2} \approx 1.4$ m/s.
:::

::: esercizio The overvoltage [avanzato]
The current of 2.0 A in the 0.50 H coil is interrupted in 10 µs. What average electromotive force appears? Why do circuits with coils have a diode in parallel?
>>> soluzione
$|\mathcal E| = L\,\Delta I/\Delta t = 0.50\times2.0/10^{-5} = 1.0\times10^{5}$ V. The diode offers the current a path along which it can go on flowing and die away calmly, and the overvoltage stays at a few volts.
:::
