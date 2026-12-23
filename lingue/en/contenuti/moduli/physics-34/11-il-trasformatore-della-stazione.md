---
id: m11
titolo: The transformer of the station
sottotitolo: A dialogue in the Dune station, while an engineer replaces the transformer that brings the colony’s current to the instruments, between him and a student who discover together why two coils wound on the same iron ring change the voltage with no moving parts, why doing so takes alternating current and why long lines work at high voltages
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:stazione
concetti: mutual inductance and transformers; alternating current and impedance; Faraday's law; energy of the magnetic field
fonti: Book of the galaxy, chapter “Induction, oscillating circuits and radio”, paragraphs “The energy of the magnetic field” and “Alternating current and power”; the dialogue is invented
---
## The scene {#scena}

The Dune station watches the space around the planet from a ridge twelve kilometres from {{colonia}}, with aerials, magnetometers and a particle detector. Its current comes from the colony along a buried cable, at 3000 volts, and a transformer in an underground cabinet brings it to the 230 volts of the instruments. The transformer failed during the latest meteor shower, when a small impact damaged the cabinet. Duccio Vannini has come to replace it, and Matilde Rovelli helps him unload the new one from the rover, a ring of thin iron sheets with two copper windings, as heavy as a person.

## The dialogue {#dialogo}

**Matilde.** Is that all? Two coils and an iron ring, with nothing that moves?

**Duccio.** That’s all. The coil on the colony’s side has many turns, the one on the instruments’ side few. The alternating current in the first produces in the iron a field that reverses a hundred times a second. The iron guides almost all the lines of that field through the second coil.

**Matilde.** And a changing flux induces a voltage. Faraday’s law.

**Duccio.** Exactly. Every turn, of both coils, is crossed by the same flux, which changes in the same way, and so the same voltage is induced in every turn. The voltages of the two coils are in the ratio of the numbers of turns.

**Matilde.** So, if the first has 3000 volts and the second has to have 230, the ratio of the turns is about thirteen.

**Duccio.** About thirteen. This one has 1300 turns on one side and 100 on the other.

**Matilde.** And the current? If the voltage drops thirteen times, where has the energy gone?

**Duccio.** Nowhere. In a good transformer almost all the power that goes in comes out, and power is voltage times current. If the voltage drops thirteen times, the current grows thirteen times. The instruments of the station use about twenty kilowatts: at 230 volts that is almost ninety amperes, at 3000 volts less than seven.

**Matilde.** Then why not send the 230 volts straight down the cable?

**Duccio.** Because of the losses. The cable is twelve kilometres long, and its copper, there and back, has a resistance of about two ohms. The power lost in the cable is $RI^2$. With seven amperes it is about a hundred watts. With ninety amperes it would be about fifteen thousand watts, about three quarters of all the power we want to send.

**Matilde.** The square of the current. Divide the current by thirteen and you divide the losses by almost a hundred and seventy.

**Duccio.** That is why the great power lines on Earth work at hundreds of thousands of volts. And that is why the grid runs on alternating current: a transformer works only if the flux changes.

**Matilde.** With direct current the flux in the iron would stay still, and nothing would be induced in the second coil.

**Duccio.** Just so. At the end of the nineteenth century this is what decided the so-called war of the currents: with alternating current and transformers one could build long lines at high voltage and lower the voltage near the houses. Today electronics can transform direct current as well, with circuits that chop it thousands of times a second, and some very long lines, undersea ones included, work with direct current. But inside those circuits, once again, there is a transformer working with a changing flux.

**Matilde.** And why is the iron made in thin slices, instead of in one piece?

**Duccio.** Good question. Iron conducts. The changing flux induces currents inside the iron itself too, which circle around the field lines and heat it to no purpose. When the core is cut into thin sheets, insulated from one another, those currents find narrow, resistive paths, and are greatly reduced.

**Matilde.** And the closed ring?

**Duccio.** It is there to guide the field. Without iron, most of the lines produced by the first coil would close up in the air without crossing the second. Iron, with its great permeability, offers them an easy road. In a transformer like this one more than ninety-nine per cent of the flux passes through both coils.

**Matilde.** On the box of the instruments there is a number too, zero point nine. What is it?

**Duccio.** The power factor. The motors of the pumps and fans have coils, and their current is a little out of phase with the voltage. Part of the current goes back and forth, charging and discharging the magnetic field of the coils at every cycle, without using energy. The useful power is voltage times current times the cosine of the phase shift, and with zero point nine the cable carries about ten per cent more current than would be needed.

**Matilde.** And that extra current heats the cable all the same.

**Duccio.** Just so. That is why there are some capacitors in the cabinet as well: their current is out of phase the other way, and makes up for that of the coils.

**Matilde.** So the transformer broke because of the impact, and wear had little to do with it.

**Duccio.** A fragment pierced the cabinet and cut the insulation of a winding: two turns touched, the current in that little closed ring rose enormously and the heat burned the rest. A well-made transformer, under shelter, lasts for decades.

**Matilde.** Shall we put the new one deeper?

**Duccio.** A metre further down, under the regolith. Micrometeorites stop in the first few centimetres. And now keep it straight, down we go.

## What remains {#bilancio}

A transformer is formed by two coils wound on the same iron core, which guides almost all the flux through both. An alternating current in the first produces a changing flux, and by Faraday’s law every turn of the two coils has the same induced voltage: the voltages are in the ratio of the numbers of turns. Since power is almost entirely conserved, the currents are in the inverse ratio. The losses in the lines are $RI^2$, and carrying the same power at a higher voltage and a lower current reduces them by the square of the ratio. With direct current the flux stays constant and the transformer does not work; the core is made of insulated sheets to reduce eddy currents.

## Check questions {#controllo}

::: esercizio The ratio of the turns [base]
A transformer has 1300 turns on the primary and 100 on the secondary. With 3000 V on the primary, what voltage does it give on the secondary?
>>> soluzione
$V_2 = 3000\times100/1300 \approx 231$ V.
:::

::: esercizio The currents [medio]
If the secondary feeds a load of 20 kW, what effective currents flow in the two windings, neglecting losses?
>>> soluzione
In the secondary $20{,}000/231 \approx 87$ A, in the primary $20{,}000/3000 \approx 6.7$ A, thirteen times less.
:::

::: esercizio The losses in the line [avanzato]
The 2.0 Ω cable carries 20 kW. Work out the power lost at 3000 V and at 230 V. What fraction of the power is lost in the two cases?
>>> soluzione
At 3000 V, $I \approx 6.7$ A and $P = 2.0\times6.7^2 \approx 89$ W, 0.4 per cent. At 230 V, $I \approx 87$ A and $P = 2.0\times87^2 \approx 15$ kW, about three quarters of the power: the low-voltage line would be unusable.
:::
