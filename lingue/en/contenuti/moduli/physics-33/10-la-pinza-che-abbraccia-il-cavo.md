---
id: m10
titolo: The clamp that embraces the cable
sottotitolo: Instrument taken into the Arri mine, where a clamp meter closed around the cables of the conveyor belts measures the current without touching the copper, to understand how a ferrite ring and a Hall sensor apply Ampère’s law, why the position of the cable inside the clamp does not matter and how the same clamp, closed around both conductors, discovers a leak to earth
tipo: strumento
livello: applica
minuti: 35
luogo: sito:miniera
concetti: Ampère's law; solenoids and toroids; field of a wire and of a loop
fonti: Book of the galaxy, chapter “Currents, dipoles and planetary dynamos”, paragraphs “Currents that generate fields: the Biot-Savart law” and “Ampère’s law”; for the section on the Hall sensor, the chapter “Charged particles in magnetic fields”, paragraph “The Hall effect”
---
## The belt that slows down {#nastro}

The Arri mine extracts copper ore from a hill to the east of {{colonia}}, and a conveyor belt half a kilometre long carries the material from the tunnel to the crusher. For some days the belt has been slowing down in the hottest hours, and the motor has been overheating. Rosalba Fumagalli goes down into the tunnel with Edoardo Caprioli and a clamp meter: an instrument in the shape of pincers, with two jaws that open and close around a cable, and a display on the handle. Rosalba closes the clamp around one of the conductors that supply the motor, and the display shows 86 amperes. Without disconnecting a wire, without touching the copper.

## What is inside the jaws {#dentro}

Rosalba opens the clamp and shows Edoardo how it is made. The two jaws, when they close, form a ring of ferrite, a magnetic material that is easily magnetised and concentrates the field lines inside itself. At one point the ring is interrupted by a gap of two millimetres, and in the gap is a small Hall sensor, a thin plate of semiconductor that gives a voltage proportional to the magnetic field that crosses it. The current in the cable produces a field that turns around the cable; the ferrite gathers that field and channels it through the gap; the sensor measures it, and the electronics convert the field into current.

## Ampère’s law in the ferrite {#ampere}

Edoardo asks how the instrument manages to know the current from the field, if the field of a wire depends on the distance. Rosalba answers him with Ampère’s law. Along the ring, the circulation of the quantity that measures the magnetic drive, the field divided by the permeability of the material, is equal to the enclosed current. In the ferrite the material is so permeable that the drive needed to make the lines pass through it is almost zero, and almost all the circulation is concentrated in the gap, where there is air. If the gap has width $g$, the law gives

$$\frac{B_{\rm f}}{\mu_0}\,g \approx I, \qquad B_{\rm f} \approx \frac{\mu_0 I}{g}.$$

The field in the gap depends only on the enclosed current and on the width of the gap. With 86 amperes and two millimetres, Edoardo finds about 54 milliteslas. Without the ferrite, one centimetre from the cable, the field would be about 1.7 milliteslas: the ring multiplies it some thirty times, and makes it independent of how the cable lies inside the clamp.

## The position does not matter {#posizione}

Rosalba moves the clamp so that the cable rests against one jaw, then against the other, then at the centre. The reading stays at 86 amperes. It is the most useful property of Ampère’s law: the circulation along the ring depends only on the current that passes through it, whatever the point at which it passes. A cable closer to one part of the ring produces a more intense field there and a weaker one elsewhere, and the sum along the closed path stays the same. Edoardo also tries closing the clamp near another cable, leaving it outside the jaws: the reading stays almost at zero, because currents outside the ring give zero circulation.

## The clamp around the whole cable {#entrambi}

Edoardo, in a hurry, closes the clamp around the complete cable, with the outgoing and return conductors in the same sheath. The display shows 0.0. The two currents cross the ring in opposite directions, and the total enclosed current is zero. Rosalba explains to him that this mistake, common among those who use the clamp for the first time, becomes a precious method if it is made on purpose. If all the current that goes to the motor comes back through the return conductor, the clamp around both conductors reads zero. If part of the current leaks to earth, for example through the damp or damaged insulation of a winding, the clamp reads the difference. Rosalba repeats the measurement on the most sensitive scale: 0.34 amperes. A leak of a third of an ampere is too large for a healthy motor.

## The cause {#causa}

Rosalba has the belt stopped and opens the motor’s connection box. The insulation of one winding is blackened at one point: the heat of the hottest hours, added to that of the motor under strain, has degraded it, and the current seeps towards the casing, which is connected to earth. The leak explains the overheating and the slowing down. The residual-current devices in the houses of the village work on the same principle as the clamp closed around both conductors: a magnetic ring embraces the outgoing and return conductors, and if the difference exceeds a few hundredths of an ampere the device opens the circuit, before a leak through a person’s body becomes dangerous.

## The clamp sees the planet too {#pianeta}

As they climb back towards the exit, Edoardo does a sum on the sensitivity. In the gap the field grows by about 0.63 milliteslas for every ampere, and to read a tenth of an ampere the sensor has to distinguish 63 microteslas, a little more than the planet’s field. Rosalba confirms that the planet’s field enters the measurement: the ferrite ring gathers its lines too and concentrates them in the gap, to a different extent according to how the clamp is turned. This is why, in measurements of direct current, the clamp has to be zeroed with its jaws closed and without a cable, held in the same orientation as during the measurement. If it is turned after zeroing, the reading shifts by a few tenths of an ampere even without current. For the motor’s leak, a third of an ampere, Rosalba repeated the measurement three times, zeroing the clamp each time in the same position, and took the mean.

## The limits of the clamp {#limiti}

Rosalba lists the limits of the instrument. Ferrite saturates: above a few tenths of a tesla it stops becoming more magnetised, and with a gap of two millimetres the clamp measures correctly up to a few hundred amperes. The Hall sensor has a zero that shifts with temperature, and for direct currents the clamp has to be zeroed with its jaws closed and without a cable, before every measurement. The jaws have to close well: a second gap, even of a few tenths of a millimetre, reduces the field measured. For very large alternating currents flexible coils without iron are also used, wound in a toroid around the conductor, which exploit induction, a phenomenon to be studied later.

## Summary {#riassunto}

A clamp meter encloses the conductor in a ring of ferrite with a gap, where a Hall sensor measures the field. By Ampère’s law, with a very permeable material the circulation is concentrated in the gap and the field is about $\mu_0 I/g$: it depends only on the enclosed current and not on the position of the cable in the jaws. Currents outside the ring do not contribute. Closed around the two conductors of a circuit, the clamp reads the difference between outgoing and return, that is the current that leaks to earth, the same principle as residual-current devices.

## Check questions {#controllo}

::: esercizio The field in the gap [base]
What field is there in the 2.0 mm gap of a clamp closed around a conductor that carries 86 A?
>>> soluzione
$B \approx \mu_0 I/g = 4\pi\times10^{-7}\times86/0.0020 \approx 5.4\times10^{-2}$ T, about 54 mT.
:::

::: esercizio The greatest current [medio]
If the ferrite saturates at 0.35 T, what is the greatest current that the clamp can measure with the 2.0 mm gap?
>>> soluzione
$I_{\max} \approx B_{\rm sat}\,g/\mu_0 = 0.35\times0.0020/(4\pi\times10^{-7}) \approx 560$ A.
:::

::: esercizio The three-conductor cable [avanzato]
A cable contains three conductors: the first carries 40 A towards the motor, the second 25 A towards the motor and the third 64.7 A of return current. What does the clamp closed around the whole cable read, and what does it mean?
>>> soluzione
The enclosed current is $40 + 25 - 64.7 = 0.3$ A: the clamp reads 0.3 A, the current that does not come back through the cable and leaks to earth.
:::
