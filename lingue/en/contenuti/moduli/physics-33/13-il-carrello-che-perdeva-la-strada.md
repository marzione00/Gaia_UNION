---
id: m13
titolo: The trolley that kept losing its way
sottotitolo: Case in the greenhouses of Solis, where an automatic trolley that finds its bearings with an electronic compass goes the wrong way in a single corridor and only in the night hours, to understand how a direct-current line laid under the floor can deceive a magnetometer, why the outgoing and return conductors have to be kept close together and how the law of the wire makes it possible to find the culprit with a tape measure and a calculator
tipo: caso
livello: applica
minuti: 35
luogo: sito:serre
concetti: field of a wire and of a loop; Biot-Savart law; forces between currents
fonti: Book of the galaxy, chapter “Currents, dipoles and planetary dynamos”, paragraphs “Currents that generate fields: the Biot-Savart law” and “Forces between currents”
---
## The trolley against the pots {#vasi}

The Solis greenhouses are a row of pressurised sheds connected to {{colonia}} by a gallery, where pulses and cereals grow under lamps that come on in the planet’s long nights. An automatic trolley travels along the corridors between the benches, brings water and collects the ripe trays. It finds its bearings with an electronic compass, a three-axis magnetometer that measures the direction of the planet’s field, and by counting the turns of its wheels. For a week Ilda Ferrarini, who runs the greenhouses, has been finding the trolley in the morning stopped against the pots of corridor seven, with its memory full of error messages. In the other corridors the trolley works. Ilda calls Rosalba Fumagalli, who brings Edoardo Caprioli with her.

## The clues {#indizi}

Rosalba asks three things: how long it has been happening, at what time, and what has changed in corridor seven. Ilda answers that it happens only at night, when the lamps are on, and only over a stretch of some ten metres; by day the trolley crosses the same stretch without problems. The week before, she adds, the technicians replaced the lamps of the shed with a more powerful model, supplied with direct current by a new line. Edoardo connects the two facts at once: at night the line carries current, by day it does not. Rosalba asks him to prove it with numbers.

## The line under the floor {#linea}

The plant drawings show that the new line carries 250 amperes and runs under the floor of corridor seven, in two separate ducts: the outgoing conductor on the right of the corridor, the return conductor under the bench beside it, a metre and a half away. The trolley’s magnetometer is 30 centimetres above the floor. When the trolley passes over the outgoing conductor, the field produced by the conductor at the position of the magnetometer is

$$B = \frac{\mu_0 I}{2\pi r} = \frac{4\pi\times10^{-7}\times250}{2\pi\times0.30}\ \text{T} \approx 1.7\times10^{-4}\ \text{T},$$

about 170 microteslas. The return conductor, more than a metre and a half away, adds a field of about 33 microteslas, almost vertical, which changes the horizontal component little. The horizontal component of the planet’s field, the one that a compass uses to find north, is about 26 microteslas in the greenhouses. The field of the line is six times more intense: the trolley measures the sum, and believes that north is somewhere else.

## The confirmation {#conferma}

Edoardo wants an experimental proof. With the magnetometer of a telephone he measures the field 30 centimetres above the floor along a line across the corridor, first with the lamps off and then on. With the lamps off the field is that of the planet at every point. With the lamps on, above the right-hand duct the horizontal component perpendicular to the corridor grows by about 160 microteslas, while the vertical component changes sign from one side of the duct to the other, as predicted for a wire. Above the return duct a smaller peak appears, in the opposite direction. The shape of the curve is that of the field of two wires with opposite currents, and its size agrees with the calculation. Ilda observes that the trolley, when it turned at night on that stretch, always headed for the pots on the same side.

## Why the conductors go close together {#vicini}

Rosalba explains the mistake in the laying. In a circuit the outgoing current and the return current are equal and opposite. If the two conductors run close together, at a distance $d$ small compared with the distance $r$ at which one measures, their fields almost cancel out and the field that remains is about

$$B \approx \frac{\mu_0 I d}{2\pi r^2}.$$

With the two conductors side by side in a single cable, 2 centimetres apart, at 30 centimetres the field would go down to about 11 microteslas, still too much for a precise compass; with the cable laid a metre deep, to about one microtesla, equal to an error of direction of a couple of degrees, which the trolley corrects with its wheels. A cable with the two conductors twisted together does even better, because the fields of successive stretches compensate one another and the residual field falls much faster with distance.

## Forces, another reason {#forze}

Edoardo asks whether it would not be better, then, to keep the conductors far from the trolley, in another corridor. Rosalba answers that the conductors of the same line are kept close together for another reason too. Two conductors with opposite currents repel with a force per metre $\mu_0 I^2/(2\pi d)$. With 250 amperes and 2 centimetres the force is about 0.6 newtons per metre, which a cable bears without problems; in the case of a short circuit, with a current a hundred times greater, it becomes ten thousand times greater, and the cable has to be fixed firmly. Keeping the conductors close also reduces the inductance of the line, that is its tendency to oppose changes in current, a subject to be studied with induction.

## The remedies {#rimedi}

The council of the greenhouses chooses two measures. The first is to lay the line again: its two conductors will be replaced by a two-core cable with twisted conductors, laid in a single duct at the centre of the corridor, 60 centimetres deep. The second, until the work is done, is an update of the trolley’s program: over the ten-metre stretch the trolley will ignore the compass and guide itself by counting the turns of its wheels and by the marks painted on the floor. Ilda asks for the same rule to be applied to all the new lines of the greenhouses, and Rosalba writes it into the plant regulations: outgoing and return always together.

## Summary {#riassunto}

A conductor carrying 250 amperes produces at 30 centimetres a field of about 170 microteslas, much more intense than the horizontal component of the planet’s field, and deceives a magnetometer used as a compass. The field of two conductors with opposite currents, close to each other, falls as $\mu_0 Id/(2\pi r^2)$ and is greatly reduced; when they are twisted together it is reduced further. The case is solved with the clues, the error only at night and over a single stretch, with the calculation of the field of a wire and with a measurement along the corridor that shows the predicted shape. The conductors of a line have to be laid together also to limit the forces between the currents and the inductance.

## Check questions {#controllo}

::: esercizio The field above the duct [base]
What field does a conductor with 250 A produce at a distance of 50 cm?
>>> soluzione
$B = 2\times10^{-7}\times250/0.50 = 1.0\times10^{-4}$ T, that is 100 µT.
:::

::: esercizio The error of the compass [medio]
Above the two-core cable laid 1.0 m deep, with 250 A and conductors 2.0 cm apart, the field is about 1 µT, perpendicular to the horizontal component of the planet’s field, 26 µT. By how many degrees is the compass wrong?
>>> soluzione
$B \approx 2\times10^{-7}\times250\times0.020/1.0^2 = 1.0\times10^{-6}$ T, and the error is $\arctan(1.0/26) \approx 2.2°$.
:::

::: esercizio The force in the short circuit [avanzato]
With the conductors 2.0 cm apart, what force per metre do they exert on each other with 250 A and with a short-circuit current of 25 kA?
>>> soluzione
With 250 A: $2\times10^{-7}\times250^2/0.020 \approx 0.63$ N/m. With 25 kA the force grows by a factor of $100^2$, to about 6300 N/m, and the fixings of the cable have to withstand it.
:::
