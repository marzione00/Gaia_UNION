---
id: m08
titolo: The current that opposes
sottotitolo: Error discussed inside the wreck of a cargo aircraft, beside the electromagnet of its hook, on the mistaken reading of Lenz’s law by which the induced current would oppose the magnetic flux, on the aluminium ring that jumps at switch-on and is attracted at switch-off, and on the idea that a strong field is enough to induce a current
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: Lenz's law and eddy currents; magnetic flux and Faraday's law; self-inductance and transformers; magnetic forces on currents
fonti: Book of the galaxy, chapter “Electromagnetic induction”, paragraph “Induction and Maxwell’s equations”
---
## The hook of the wreck {#gancio}

The Toten wreck is a cargo aircraft that came down years ago in the marshes north of the colony, during a storm. Its hold is empty, but beneath the fuselage there still hangs the electromagnetic hook with which it lifted containers: a large iron core wrapped in thousands of turns. Thandiwe Mokoena has connected it to a portable battery to check whether the coil is still sound, and Tommaso Rizzi, who has recently studied Lenz’s law, takes the opportunity for a test. He slips an aluminium ring over the core and predicts what will happen: when the current passes in the coil, he says, the field in the core creates a flux through the ring, and the current induced in the ring opposes that flux, so the ring is repelled as long as the current stays on.

## The experiment {#esperimento}

Thandiwe closes the switch. The ring jumps up a few centimetres and falls back onto the core, where it lies still, while the current goes on flowing in the coil. Then Thandiwe opens the switch, and for an instant the ring is pulled downwards, against the coil. Tommaso’s prediction was only half right: the ring is repelled at switch-on, then falls back, and at switch-off it is actually attracted.

## The error {#errore}

Lenz’s law concerns the change of the flux: the induced current opposes the way in which the flux changes, whatever its value. The difference from Tommaso’s reading lies entirely here, and it decides how the ring behaves.

At switch-on the current in the coil grows in a few milliseconds from zero to its final value, and with it grows the flux through the ring. The current induced in the ring produces a field opposite to that of the coil, to counter the growth: the ring becomes a magnet with its pole facing the like pole of the core, and is repelled. This is the jump.

When the current of the coil has reached its constant value, the flux through the ring stops changing. There is no longer a change to counter, the induced electromotive force is zero, and the current in the ring dies away in a few milliseconds because of its resistance. Without current the ring escapes all magnetic force, and falls back. A constant flux, however large, leaves the ring inert.

At switch-off the flux falls rapidly. This time the current induced in the ring circulates in the direction that sustains the flux, producing a field in the same direction as that of the coil that is fading: the ring and the core now have opposite poles facing each other, and the ring is attracted. Here too the induced current opposes the change, by sustaining the flux that is falling.

## A second misunderstanding {#secondo}

The experiment also corrects another idea that Tommaso had in mind: that a strong magnetic field is enough to produce a current in a nearby conductor. The hook, when switched on, produces in the core a field of over one tesla, tens of thousands of times the field of the planet, and the ring resting on it stays inert. Faraday’s law links the electromotive force to the rate of change of the flux, and a coil carrying a direct current induces nothing in a stationary circuit near it. To induce a current the flux has to change: because the current changes, because the circuit moves, because the field shifts.

## A ring with a cut {#taglio}

To complete the test Thandiwe gives Tommaso a second ring, identical to the first but cut at one point by a thin slit. At switch-on this ring stays still. The electromotive force is induced along the cut ring all the same; the cut only prevents the current from circulating, and without current in the ring the magnetic force is zero. Finally Tommaso cools the first ring in the icy water of a nearby stream and repeats the switch-on: the cold ring, with a smaller resistance, carries a larger current and jumps higher.

## The motor that resists {#motore}

Before they leave the wreck, Thandiwe shows Tommaso one last consequence of Lenz’s law, in the small motor of the winch. When the motor turns, its coils rotate in the field of the magnets, and in them an electromotive force is induced, as in a generator. By Lenz’s law that electromotive force opposes the current that turns the motor, and it is called back electromotive force. At start-up the motor is at rest, the back electromotive force is zero, and the current is limited only by the small resistance of the windings: for an instant it is very large. As the motor speeds up, the back electromotive force grows and the current falls. A motor stalled by an excessive load has no back electromotive force and draws the start-up current all the time, until it burns out its windings. This is why the motors of the cranes of {{colonia}} have protections that disconnect them if they stay at rest while live.

::: esercizio Starting the motor [medio]
A 48 V motor has windings of 0.40 Ω. What current does it draw at start-up, and what current when running, when the back electromotive force is 46 V?
>>> soluzione
At start-up $48/0.40 = 120$ A; when running $(48 - 46)/0.40 = 5.0$ A.
:::

## Summary {#riassunto}

Lenz’s law says that the induced current opposes the change of the flux, whatever the value of the flux itself. An aluminium ring slipped over the core of an electromagnet is repelled while the flux grows, at switch-on, stays inert when the flux is constant and is attracted while the flux falls, at switch-off. A constant magnetic field, however strong, leaves a stationary circuit without current. A cut ring does not jump, because the current cannot circulate; a cooled ring jumps higher, because its resistance is smaller.

## Check questions {#controllo}

::: esercizio The magnet that moves away [base]
A magnet is moved away from a loop with its north pole facing it. Does the loop attract it or repel it?
>>> soluzione
It attracts it: the flux through the loop falls, and the induced current creates a south pole facing the north of the magnet, to sustain the flux.
:::

::: esercizio Direct current [base]
A transformer has its primary connected to a battery. What voltage is measured on the secondary while the current in the primary is constant?
>>> soluzione
None: the flux in the core is constant, and no electromotive force is induced in the secondary. Only brief pulses are observed when the circuit is closed or opened.
:::

::: esercizio Alternating current [medio]
If the coil of the hook were fed with alternating current, what would the ring do?
>>> soluzione
The flux would change all the time and the ring would always carry an induced current. On average repulsion prevails, and the ring would stay suspended above the core, heating up by the Joule effect: it is Elihu Thomson’s jumping ring.
:::
