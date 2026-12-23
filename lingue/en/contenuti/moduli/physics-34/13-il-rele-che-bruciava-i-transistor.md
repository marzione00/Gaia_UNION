---
id: m13
titolo: The relay that burned transistors
sottotitolo: Case in the greenhouses of Cava, where the new board that controls the solenoid valves of the irrigation loses a transistor every few weeks, always on the same valve, to understand how the coil of a solenoid valve reacts when its current is interrupted, how much energy it gives back in that instant and why a diode costing a few cents solves the problem while slowing the valve down a little
tipo: caso
livello: applica
minuti: 35
luogo: sito:serre
concetti: inductance and RL circuits; energy of the magnetic field; Lenz's law; Faraday's law
fonti: Book of the galaxy, chapter “Induction, oscillating circuits and radio”, paragraphs “Inductance and RL circuits”, “The energy of the magnetic field” and “Common mistakes”
---
## The valves that stop {#valvole}

The greenhouses of Cava are a row of lighted tunnels dug under the plain, beside {{colonia}}, where vegetables grow in tanks of nutrient solution. The water reaches the tanks through solenoid valves: a coil of copper wire, wound around an iron plunger, which when it carries a current attracts the plunger and opens the passage. Two months earlier Lorenza Zanotti, who looks after the greenhouse systems, replaced the old control board with a new, more compact one, which opens and closes the valves with transistors in place of mechanical relays. Since then, every few weeks, a transistor on the board fails, almost always the one that controls the large valve of the main tank, and the tank is left without water until someone notices. Lorenza calls Duccio Vannini, who arrives with Matilde Rovelli and an oscilloscope.

## The clues {#indizi}

Duccio gathers the clues. The failed transistors are almost always those of the large valves, which have coils with many turns and a thick iron core. On the old board every coil had, soldered across its ends, a small black component with a white stripe; on the new board that component is missing. The transistor chosen for the new board can stand at most 60 volts between its terminals. The large valve opens and closes dozens of times a day.

## The measurement {#misura}

Duccio connects the oscilloscope across the transistor of the large valve and has the valve open and close. When the transistor turns on, the voltage across it drops almost to zero and the current in the coil rises calmly, over a few tens of milliseconds, to 0.30 amperes. When the transistor turns off, a peak appears on the screen: the voltage across the transistor shoots past 60 volts and stays there for a few milliseconds, with the transistor letting current through even though it is off. Matilde recognises the phenomenon she has studied: the coil opposes the interruption of the current.

## The cause {#causa}

The coil of the valve has an inductance of about 0.8 henries and a resistance of 80 ohms, fed at 24 volts. When the transistor turns off, the current has to drop to zero, and the coil reacts with an electromotive force $-L\,dI/dt$ that tends to keep it going. If the current of 0.30 amperes had to die in one microsecond, the voltage would be

$$L\frac{\Delta I}{\Delta t} = 0.8\times\frac{0.30}{10^{-6}}\ \text{V} \approx 2.4\times10^{5}\ \text{V}.$$

No circuit gets that far: the voltage rises until something gives way and lets the current through. On the new board it is the transistor that gives way: beyond 60 volts it enters a forced conduction, called avalanche, and absorbs the energy of the coil. That energy is

$$U = \tfrac12LI^2 = 0.5\times0.8\times0.30^2\ \text{J} \approx 0.036\ \text{J},$$

unloaded in a few milliseconds into a fragment of silicon the size of a grain of sand. A transistor survives a few discharges of this kind, but each time it heats up and degrades; after thousands of closures it breaks. The small valves, with fewer turns and less energy, let theirs live longer.

## The missing component {#diodo}

The small black component on the old board was a diode, connected across the coil so as to block the current while the coil is being fed. When the transistor turns off, the electromotive force of the coil reverses the voltage across it, the diode starts to conduct, and the current finds a path to go on circulating: from the coil to the diode and back to the coil. The voltage across the transistor stays slightly above the 24 volts of the supply, and the current dies away with the time constant of the coil, $L/R = 0.8/80$, that is 10 milliseconds. The energy of the coil is dissipated in the resistance of its own wire, in the form of a little heat. Matilde remarks that the diode, by Lenz’s law, gives the current time to die away by itself, instead of forcing it to stop suddenly.

## The price of the diode {#prezzo}

Lorenza asks why the designer of the new board removed the diode. Duccio suggests a reason: with the diode the current dies away over a few tens of milliseconds, and the valve closes with a slight delay, because the plunger stays attracted until the current has dropped enough. For an irrigation valve, a delay of a few hundredths of a second makes no difference at all. If a faster closure were needed, Duccio adds, one could put in series with the diode a component that lets the voltage rise to a chosen threshold, for example 30 volts above the supply, 54 volts in all across the transistor, under its limit of 60: the current would die away faster, because the voltage that brakes it is higher, and the transistor would stay safe.

## Why the old boards held out {#vecchie}

Lorenza asks how the mechanical relays of the old board managed to hold out, since they controlled the same coils. Duccio explains that between the contacts of a relay too, when they open, the overvoltage of the coil makes a small spark jump, which wears the metal away a little at every opening. The contacts of a relay, however, are thick pieces of metal, which can stand millions of sparks before wearing out; a transistor has no such reserve. The diode on the old board mainly protected the contact, and the new board, which needed it even more, had lost it.

## The confirmation and the remedy {#rimedio}

Duccio solders a diode across the coil of the large valve and repeats the measurement. The peak on the screen has gone: the voltage across the transistor rises to 25 volts and then gently returns to 24, while the current in the coil falls as an exponential with a time of about 10 milliseconds. Lorenza has a diode fitted on all the valves of the greenhouses and asks the designer to correct the layout of the board. Six months later, no other transistor has failed.

## Summary {#riassunto}

A coil carrying a current stores the energy $\tfrac12LI^2$ and opposes variations of the current with the electromotive force $-L\,dI/dt$. If a transistor interrupts the current suddenly, the voltage rises until something gives way, and the energy of the coil is discharged into the transistor, degrading it at every closure. A diode across the coil offers the current a path along which to die away with the time constant $L/R$, limiting the voltage to a little more than that of the supply. The price is a small delay in the closing of the valve, which a higher voltage threshold can reduce.

## Check questions {#controllo}

::: esercizio The energy of the small valve [base]
A small valve has a coil of 0.20 H carrying 0.15 A. How much energy does it store, compared with the large valve?
>>> soluzione
$U = 0.5\times0.20\times0.15^2 \approx 2.3\times10^{-3}$ J, about sixteen times less than the 0.036 J of the large valve.
:::

::: esercizio Switching off with the diode [medio]
With the diode, the current of 0.30 A in the coil of 0.8 H and 80 Ω falls with the time constant $L/R$. After how long does it drop to 0.03 A?
>>> soluzione
$\tau = 0.8/80 = 0.010$ s; the current drops to a tenth after $\tau\ln10 \approx 0.023$ s.
:::

::: esercizio The 30 V threshold [avanzato]
If the current dies away against a constant voltage of 30 V above that of the supply, that is with $L\,dI/dt \approx -30$ V neglecting the resistance, how long does it take to reach zero starting from 0.30 A? Compare with the plain diode.
>>> soluzione
$\Delta t = L\,\Delta I/V = 0.8\times0.30/30 = 8.0\times10^{-3}$ s, about 8 ms, against some twenty milliseconds with the diode alone.
:::
