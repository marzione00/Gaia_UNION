---
id: m08
titolo: The dead wreck
sottotitolo: Error discussed inside the wreck of a cargo lander, where the settlers recover spare parts, on the widespread idea that a disconnected device is harmless, on the charge that a capacitor keeps for days, on the energy it can release and on the safe way of discharging it
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: energy of the capacitor; capacity; potential and potential difference; dielectrics and dielectric constant
fonti: Book of the galaxy, chapter “Electric potential and energy”, paragraphs “Potential, conductors, capacitance and dielectrics” and “Energy stored in a capacitor”
c-ty: 100000*1000e-6
---
## The Loten lander {#lander}

The Loten wreck is a cargo lander that came down badly, many years ago, on a slope of gravel south of the plateau. The hull is tilted and the hold open, but the on-board electronics are largely intact, and the settlers of {{colonia}} visit it now and then to recover cables, motors and power converters. This time Elisa Lombardi goes with Rodrigo Albornoz, who has to dismantle the power supply of a winch.

The battery of the lander, reconnected the day before to test the winch, has been disconnected again, and the switchboard is dead. Elisa reaches for the terminals of a large grey cylinder inside the power supply, and Rodrigo stops her. The cylinder is a capacitor of one thousand microfarads, and its label says 900 volts.

## The error {#errore}

The idea that a device disconnected from its source of energy is harmless is understandable. With no battery and no mains, no current arrives from outside, and the voltage should disappear with the switch. For resistors and for wires this is so. For capacitors it is false.

A charged capacitor, once disconnected, keeps the charges separated on its plates, because nothing brings them back together: the insulator between the plates prevents the passage of current. The charge stays, and with it the voltage $V = Q/C$ and the energy $\frac12CV^2$. The capacitor is discharged only through the small leakage currents of the insulator or through an external circuit.

## How long the charge lasts {#durata}

The leakage currents of a good capacitor are minute. An insulator with a resistance of one billion ohms between the plates of a capacitor of one hundred microfarads discharges it with a characteristic time $\tau = RC = 10^9 \cdot 10^{-4}$ s $= 10^5$ s, more than a day; after a time $\tau$ the voltage has dropped to about a third, after five times $\tau$ to less than one per cent. Better capacitors can hold their charge for weeks.

This is why well-designed power supplies have a bleed resistor connected in parallel with the capacitor, which empties it after switching off. With a hundred thousand ohms across a thousand microfarads the characteristic time is {{ty|0}} seconds: starting from 800 volts, after a minute and a half the voltage is still above three hundred volts, after eight minutes it is below ten. And a bleed resistor can fail, above all in a wreck left for years in damp heat or, as here, at over eighty degrees.

## How much energy {#energia}

The capacitor of the winch, if it were still charged to 800 volts, would contain

$$U = \tfrac12 CV^2 = \tfrac12 \cdot 10^{-3} \cdot 800^2\ \text{J} = 320\ \text{J},$$

more than the energy of a typical defibrillator discharge. Released through a hand and an arm, along a path that may cross the chest, it is dangerous. Released through a screwdriver that touches both terminals, it produces a flash, a bang and a drop of molten metal: the resistance of the screwdriver is very small, and the discharge current reaches thousands of amperes.

The voltage alone counts too. Above a few tens of volts the current through the skin becomes enough to disturb the muscles and the heart, and international standards regard as low risk only direct voltages up to 120 volts and alternating ones up to 50.

## The right way {#procedura}

Rodrigo shows Elisa the procedure. First he measures the voltage across the capacitor with a voltmeter suited to those voltages, keeping his hands on the insulated probes. The voltmeter reads 312 volts: a day after it was switched off, the capacitor still holds about fifty joules. Then he connects to the terminals a discharge rod, an insulating stick carrying a resistor of a few thousand ohms in series with a cable: the resistor limits the current and turns the energy into heat in ten seconds or so, without violent sparks. Finally he measures again, finds zero, and leaves the terminals connected to each other with a wire for the whole time of the work.

## The voltage that comes back {#ritorno}

That wire left as a short circuit has a precise reason. In many capacitors, above all large high-voltage ones, part of the polarisation of the dielectric relaxes slowly: when the capacitor is discharged quickly, the molecules of the insulator stay oriented for a while, and as they fall back into disorder they make part of the voltage reappear on the plates. The phenomenon is called dielectric absorption, and because of it high-voltage capacitors are stored with their terminals connected. A capacitor that has been discharged once can come back to bite.

## A second misunderstanding {#secondo}

Elisa, thinking it over, realises that she has a vague idea of what the capacitor contains. It is often said that a capacitor stores charge, but its net charge is zero: one plate carries $+Q$, the other $-Q$. What the capacitor stores is the separation of the charges, and with it the energy of the field between the plates. When it is connected to a circuit, the charge $Q$ passes from one plate to the other through the circuit, and the energy of the field becomes work.

## The camera flash {#flash}

Rodrigo tells her that on Earth the most common case of a shock from a capacitor involves an object that looks harmless: the flash of a camera. To produce a very intense burst of light in a thousandth of a second, the flash charges a capacitor to about three hundred volts with a small battery, through a circuit that raises the voltage, and then discharges it into a tube of gas. A capacitor of 330 microfarads charged to 300 volts contains about 15 joules, enough for a violent shock and for burns on the fingers. Anyone who takes an old camera apart out of curiosity, convinced that a battery of one and a half volts can do no harm, finds on the circuit a voltage two hundred times as large, kept by the capacitor even after the battery has been removed. The lesson is the same as that of the wreck: to know the risk of a circuit we must look at the capacitors as well as the source.

::: esercizio The flash [base]
What charge does the 330 µF capacitor of the flash carry at 300 V?
>>> soluzione
$Q = CV = 330 \times 10^{-6} \cdot 300 \approx 0.10$ C.
:::

## Summary {#riassunto}

A disconnected device can be dangerous if it contains capacitors: a charged capacitor keeps its charge, voltage and energy until a circuit or the losses of the insulator discharge it, and the losses may take days. Before working on a circuit with capacitors one must measure the voltage, discharge them through a resistor and leave them short-circuited, because dielectric absorption can make part of the voltage reappear. A charged capacitor has zero net charge and stores energy in the field between its plates.

## Check questions {#controllo}

::: esercizio The energy left over [base]
How much energy does the 1000 µF capacitor found at 312 V contain?
>>> soluzione
$U = \frac12 \cdot 10^{-3} \cdot 312^2 \approx 49$ J.
:::

::: esercizio The bleed resistor [medio]
With what resistance in parallel does a capacitor of 470 µF discharge with a characteristic time of 20 s?
>>> soluzione
$R = \tau/C = 20/(470 \times 10^{-6}) \approx 43$ kΩ.
:::

::: esercizio The net charge [base]
A capacitor of 10 µF is charged to 100 V. What charge does each plate carry, and what net charge does the capacitor carry?
>>> soluzione
Each plate carries 1 mC, one positive and one negative; the net charge is zero.
:::
