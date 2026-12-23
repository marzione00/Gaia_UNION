---
id: m08
titolo: The magnet that gave no free energy
sottotitolo: Error discussed beside the wreck of Rase, where a technician proposes winding coils around the large permanent magnet of a fallen ship to draw energy from it without consuming anything, to understand why a constant field, however strong, leaves the coil without current, where the energy of a generator really comes from and which other mistaken ideas about induction are hidden in the same proposal
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: Faraday's law; Lenz's law; inductance and RL circuits; resonance and quality factor
fonti: Book of the galaxy, chapter “Induction, oscillating circuits and radio”, paragraphs “Faraday’s law and Lenz’s law”, “Inductance and RL circuits”, “Damping and resonance” and “Common mistakes”
---
## The magnet in the hold {#stiva}

The wreck of Rase is a cargo ship that crashed on the plain many years before the settlers arrived, broken into two sections. In the hold of the rear section there is an object that has always intrigued the colony: a large permanent magnet, a block of metal alloy one metre wide, part of an old ore separator, with a field of almost one tesla between its two faces. Oriana Pellegatta, a maintenance technician of {{colonia}}, has written a proposal to the council: wind large copper coils around the magnet and connect them to the colony’s batteries, to have free energy from a field that never runs out. Duccio Vannini, called in to give an opinion, goes to the wreck with Oriana and with Matilde Rovelli.

## The error {#errore}

In the proposal Oriana writes that “such a strong magnetic field, through a coil of thousands of turns, produces a high and continuous voltage”. She adds that, if the induced current were too low, one could “bring the circuit to resonance, so as to multiply the energy collected”. Finally she writes that the coil will have to be connected to the batteries “through a capacitor, because a coil blocks direct current”. Duccio appreciates the curiosity behind the proposal, and points out three errors to Oriana, one per sentence.

## Why a still field falls short {#fermo}

Faraday’s law ties the electromotive force to the variation of the magnetic flux, $\mathcal E = -N\,d\Phi_B/dt$. A coil at rest around a magnet at rest sees a large, constant flux, and its derivative is zero: the electromotive force is zero, with a thousand turns or with a million. Matilde checks at once: she winds about ten turns of wire around one corner of the magnet and connects them to a sensitive voltmeter. The instrument reads zero. When Matilde slips the turns off suddenly, the needle jumps for an instant and goes back to zero. The magnet of the wreck, Duccio concludes, is a store of field and of no available energy; to induce a current one has to change the flux, and to change it something has to move.

## Who pays for the energy {#paga}

Oriana objects that in that case one need only rotate the coils in front of the magnet, as in an alternator. Duccio agrees that a current is obtained that way, and asks her who will rotate the coils. By Lenz’s law the induced current opposes the variation that produces it: the coils carrying a current are braked by the field of the magnet, and to keep them turning one needs an engine that pushes against that brake. The electrical energy collected comes entirely from the work of the engine, minus the losses. The magnet acts as a go-between, and at the end of the day it is exactly as it was in the morning. A power station works in just this way: the magnets of the alternators are never used up, and the energy comes from the steam, the water or the wind that turns the turbines.

## The resonance that multiplies nothing {#risonanza}

The second sentence confuses resonance with a source of energy. In a resonant circuit, driven at its natural frequency, the reactances of the coil and the capacitor cancel out, and the current becomes large because the impedance is reduced to the resistance alone. The energy, however, always comes from the source that drives the circuit, and the resistance dissipates it. Resonance makes it possible to draw efficiently the energy offered by a source at a certain frequency, as a radio does with the signal from the aerial; it cannot get out more than the source offers. Without an electromotive force to drive it, a resonant circuit oscillates only if somebody has charged it, and its oscillations die away.

## The coil and direct current {#continua}

The third sentence turns the behaviour of a coil upside down. An inductor opposes variations of the current, and a constant current passes through it. With direct current, in the steady state, the self-induced electromotive force $-L\,dI/dt$ is zero, and an ideal coil behaves like a wire, with only the resistance of the copper. With alternating current its opposition, the reactance $\omega L$, grows with the frequency. It is the capacitor that blocks direct current in the steady state. Matilde shows Oriana one of the colony’s power supplies: after the rectifier, a large coil in series lets the direct current through and holds back the remaining oscillations, and a capacitor to earth absorbs whatever the coil has let slip.

## The corrected proposal {#corretta}

Oriana thanks them and rewrites the proposal. The magnet of the wreck is precious, but for another reason: with a field of almost one tesla over a metre, it is perfect for the school’s physics laboratory, where one can measure forces on currents, Hall effects and currents induced in moving metals. Duccio suggests adding a sentence on energy: if the colony wants a standby generator, it needs a source that does work, such as a turbine or an engine, and the magnet of the wreck can become the rotor of a small teaching alternator, turned by hand.

## Summary {#riassunto}

A constant magnetic field, however strong, leaves the electromotive force in a coil at rest equal to zero, because Faraday’s law depends on the variation of the flux. By moving the coils one obtains a current, but by Lenz’s law the field brakes them, and the electrical energy comes from the work of whoever moves them. Resonance increases the current because it reduces the impedance to the resistance, and the energy always comes from the source. An inductor opposes variations of the current: with direct current, in the steady state, it behaves like a wire, while it is the capacitor that blocks direct current.

## Check questions {#controllo}

::: esercizio The voltmeter at zero [base]
A coil of 1000 turns surrounds one face of the magnet, with a constant flux of 0.50 Wb per turn. What is the electromotive force? And if the flux drops to zero in 0.25 s?
>>> soluzione
With a constant flux the electromotive force is zero. If the flux drops to zero in 0.25 s, the average value is $1000\times0.50/0.25 = 2000$ V, for a quarter of a second.
:::

::: esercizio Lenz’s brake [medio]
A small alternator sends 20 W to a lamp. Neglecting losses, what power must be supplied by whoever turns the crank? If they turn it at 2.0 revolutions per second, what torque must they apply?
>>> soluzione
At least 20 W. With $\omega = 2\pi\times2.0 \approx 12.6$ rad/s, the torque is $P/\omega \approx 1.6$ N·m.
:::

::: esercizio The coil with direct current [avanzato]
A coil of 0.20 H with a resistance of 4.0 Ω is connected to 12 V of direct voltage. What current flows in the steady state? What impedance does the same coil have at 50 Hz?
>>> soluzione
In the steady state $I = 12/4.0 = 3.0$ A. At 50 Hz the reactance is $2\pi\times50\times0.20 \approx 63$ Ω, and the impedance $\sqrt{4^2 + 63^2} \approx 63$ Ω.
:::
