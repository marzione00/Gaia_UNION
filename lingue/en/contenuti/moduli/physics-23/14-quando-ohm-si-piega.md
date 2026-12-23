---
id: m14
titolo: When Ohm bends
sottotitolo: Limits of the model, discussed in the abandoned mine in front of an old control panel full of sensors and electronic boards, on materials that conduct better when hot, on superconductors that stop opposing the current, on wires thinner than the path of the electrons, on contacts one atom wide and on circuits too long to be treated as circuits
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: Ohm's law and resistance; Drude model; Sommerfeld's Fermi gas; resistivity and its dependence on temperature; plasma frequency and skin depth; RLC circuit, impedance and resonance
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraphs “Current and the local conservation of charge” and “Electromagnetic response of solids: Drude and Sommerfeld”, with the note on the limits of the lumped circuit and the section on the limits of quasi-free models
---
## The panel in the mine {#quadro}

The Oraver mine was closed when the village’s regolith plant began to produce metals more cheaply. In its main tunnel the control panel of the fans remains, a cabinet full of electronic boards, temperature sensors and relays. Ignacio Valdivia goes there with Pietro Sartori to recover what they can, and shows him components that have a difficult relationship with Ohm’s law. The law, he reminds him, is a relation between current and field valid for certain materials in certain conditions, and the Drude model that explains it has precise borders.

## Materials that conduct better when hot {#termistori}

Among the sensors of the panel there are small black discs, thermistors. Their resistance falls, instead of growing, when the temperature rises, and far more markedly than that of a metal grows: a thermistor can halve its resistance for a rise of about twenty degrees. They are made of semiconductors, materials in which the free electrons at room temperature are very few, and heat frees more of them.

The models of Drude and Sommerfeld treat the electrons as a free gas and cannot explain why some materials conduct and others do not. The explanation requires the energy bands of quantum mechanics: in a crystal the electrons can have only certain energies, and a material conducts if the last occupied band is only partly filled. In an insulator the last band is full, and a forbidden energy gap separates it from the next; in a semiconductor the gap is small enough to be crossed by some of the electrons thanks to thermal agitation. The same theory explains why some metals, such as zinc and beryllium, behave in the Hall effect as if the current were carried by positive charges: a behaviour that a gas of free electrons could not have.

## The resistance that disappears {#superconduttori}

In 1911 Heike Kamerlingh Onnes, in Leiden, cooled mercury with liquid helium and saw its resistance drop abruptly to zero below 4.2 kelvin. A current started in a superconducting ring goes on circulating for years without any generator. Drude’s model predicts that the resistivity falls with falling temperature to a minimum value, set by collisions with impurities, which would remain even at absolute zero; a sudden collapse to zero is entirely foreign to it. Superconductivity is a collective phenomenon, in which the electrons pair up through the vibrations of the lattice and move all together in one quantum state, and it was explained only in 1957 by John Bardeen, Leon Cooper and Robert Schrieffer.

Not even the coldest nights of the planet come close to those temperatures. The superconducting materials discovered in the 1980s work above the 77 kelvin of liquid nitrogen, but they remain very far from the two hundred and more kelvin of the plateau.

## Wires thinner than the path of the electrons {#nanofili}

Ignacio points to a computing board. Inside its integrated circuits the copper tracks that connect the transistors are a few tens of nanometres wide, comparable to the mean free path of electrons in copper, about forty nanometres. When the wire is that thin the electrons strike its walls more often than the ions, and the resistivity grows compared with the value for bulk copper. The formula $R = \rho L/A$ still holds, but with a $\rho$ that depends on the size of the wire.

In the same tracks the current density reaches enormous values, and the flow of electrons ends up pushing the atoms of the metal, which migrate slowly along the track. In years of operation voids and pile-ups form that can break a connection. The phenomenon, electromigration, is one of the limits to the lifetime of integrated circuits, and it is the faster the hotter the track.

## One atom at a time {#quanto}

If the wire shrinks further, to a contact one single atom wide, the electrons pass through it without collisions, and the resistance stops depending on the length and on the resistivity. Measurements on contacts of this kind show a conductance, the inverse of resistance, that takes values that are multiples of a fixed quantity,

$$G_0 = \frac{2e^2}{h} \approx 7.75 \times 10^{-5}\ \text{S},$$

corresponding to a resistance of about 12.9 kΩ for each conduction channel. In this regime, called ballistic, the resistance comes from the junction between the minute contact and the larger conductors on either side of it, and Ohm’s law in its local form ceases to have any meaning.

## Circuits that are too long {#concentrato}

The last limit concerns the very way in which a circuit is described. Kirchhoff’s laws treat voltage and current as quantities that have the same value along a wire and change at the same instant everywhere. This is the lumped-element approximation, valid when the size of the circuit is much smaller than the wavelength of the signals. At 50 Hz the wavelength is six thousand kilometres, and every installation of the colony is small. At 120 MHz, the frequency of communications with the shuttles, the wavelength is two and a half metres, and an aerial cable of a few metres contains several whole waves.

In that situation the current at one point of the cable is different from that at a nearby point, the wave travels along the cable and can be reflected at the ends like a wave on a string, and the voltage between the conductors depends on position. The cable has to be treated as a transmission line, with a capacitance and an inductance distributed along its whole length, and in the end with Maxwell’s equations. The lumped RLC circuit, with its three components, is a useful description only as long as the components are small compared with the wave.

## Summary {#riassunto}

Ohm’s law and the Drude model have precise borders. Semiconductors conduct better when hot, and the difference between conductors, insulators and semiconductors requires energy bands, which also explain the anomalous sign of the Hall effect in some metals. Below a critical temperature some materials become superconductors, with zero resistance, a collective quantum phenomenon. In wires thinner than the free path the resistivity grows, strong currents make atoms migrate, and in atomic contacts the conductance comes in multiples of $2e^2/h$. When the circuit is as long as the wavelength of the signals, the lumped-element description has to be replaced by that of transmission lines.

## Check questions {#controllo}

::: esercizio The wavelength [base]
What is the wavelength of a 1 GHz signal, and can a 20 cm board be treated as a lumped circuit?
>>> soluzione
$\lambda = 3 \times 10^8/10^9 = 0.30$ m; the board is comparable to the wavelength, and the lumped approximation is not enough.
:::

::: esercizio Three channels [medio]
An atomic contact has three conduction channels open. What is its resistance?
>>> soluzione
The conductance is $3G_0 \approx 2.3 \times 10^{-4}$ S, and the resistance about $12.9/3 \approx 4.3$ kΩ.
:::

::: esercizio The thermistor [medio]
A thermistor is 10 kΩ at 25 °C and 5.0 kΩ at 45 °C; what is a copper wire of 10 Ω at 25 °C at 45 °C? What distinguishes the two behaviours?
>>> soluzione
The copper is $10(1 + 0.0039 \cdot 20) \approx 10.8$ Ω: it grows by less than ten per cent. The thermistor halves: in semiconductors heat frees new charge carriers, in metals their number stays fixed and heat only increases the collisions.
:::
