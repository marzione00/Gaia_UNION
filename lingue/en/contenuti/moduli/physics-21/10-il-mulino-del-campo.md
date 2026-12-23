---
id: m10
titolo: The field mill
sottotitolo: Instrument studied on the remains of a crashed probe, from Abraham Bennet’s gold-leaf electroscope to the rotating sensors that measure the electric field of the air, on the principle of induction that makes them work, on the minute current they produce and on the sensor that the European lander Schiaparelli was meant to use on Mars
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: charging by rubbing and by induction; conductors in equilibrium and shielding; electric field; Gauss's law
fonti: Book of the galaxy, chapter “Charges and the electric field”, paragraphs “Electric charge, force and field” and “Experimental activity: qualitative mapping of an electric field”; A. Bennet, “A description of a new electrometer”, Philosophical Transactions of the Royal Society 77 (1787)
c-qi: 8.854e-12*120*0.01*1e12
c-ip: 8.854e-12*120*0.01*2*pi*50*1e9
---
## The Tova probe {#sonda}

The Bolis Tova came down on the planet many years before the colony, to study the atmosphere and the soil near the fjord. Its parachute opened well, but a gust of wind pushed it against a rock wall, and the probe went silent after a few days. Its weather arm is still standing, and at the top it carries a small box with a segmented lid, similar to the sensor at the weather station. Dariusz Wrona takes Nicola Barbieri there because it is the best way to see how that instrument is made: by taking apart a broken one.

Before opening the box, though, Dariusz takes out of his backpack a much older instrument, which Nicola has built with a glass jar and a little tinfoil.

## The electroscope {#elettroscopio}

In 1787 the English clergyman Abraham Bennet described a very simple instrument for detecting charges: a metal rod that enters a glass vessel through an insulating stopper, with a knob at the top and two extremely thin gold leaves hanging at the bottom. If the knob is touched with a charged body, the charge spreads over the rod and the leaves, which, being charged with the same sign, repel each other and open into a V. The greater the charge, the wider the leaves open.

The electroscope also detects charges that do not touch it. When a negatively charged body is brought near the knob, the free electrons of the rod are pushed towards the leaves, which become negatively charged and open; the knob is left positive. When the body is taken away, the charges return to their places and the leaves close again. This is induction, and it makes it possible to know that a body is charged without discharging it.

With the electroscope we can also find the sign of a charge. If the leaves are already open with a known negative charge, a negative body brought near the knob opens them further, a positive one makes them close. Nicola’s electroscope, with its leaves of tinfoil, works in the same way, though with less sensitivity.

## From the electroscope to the electrometer {#elettrometro}

An electroscope says whether there is a charge and what sign it has; an electrometer measures it. During the nineteenth century the instruments became more and more precise: the leaves were replaced by needles suspended from torsion fibres, then by systems in which the electric force was balanced and measured. Today electrometers are electronic circuits able to measure charges of a few electrons, because a modern amplifier can detect currents of billionths of billionths of an ampere.

## The field mill {#mulino}

Dariusz opens the box of the probe. Under the segmented lid, which is connected to earth and turned by a small motor, there are two fixed metal plates, insulated, shaped like sectors of a circle and connected to an amplifier. The instrument is called a field mill.

The principle is induction. A plate exposed to the electric field of the air behaves like the surface of a conductor: on it there gathers, by induction, a charge $Q = \varepsilon_0 E A$, where $A$ is its area. When a segment of the rotating lid passes over the plate, it shields it from the field, and the induced charge returns to earth through the amplifier. When the segment moves on, the plate is exposed again and the charge flows back. The turning lid converts a constant field into an alternating current, proportional to the field.

With a field of 120 V/m and a plate ten centimetres on a side, that is one hundredth of a square metre, the induced charge is about {{qi|1}} picocoulombs. If the lid covers and uncovers it fifty times a second, the current has an amplitude of a few nanoamperes, about {{ip|1}} nA: small, but very easy to measure with a modern amplifier. The direction of the current, relative to the position of the lid, also tells us the sign of the field.

## Why turn {#perche}

Nicola asks why a fixed plate connected to an electrometer would not be enough. Dariusz answers that a fixed plate would measure the induced charge only once, when it is exposed; after that, with the unavoidable small losses of charge to the air and along the supports, the reading would drift slowly. The rotating lid renews the measurement fifty times a second, and the amplifier looks only at the alternating part of the current, ignoring slow drifts. It is a trick used in many instruments: converting a constant quantity into one that oscillates, in order to measure it better.

There is also a problem of shielding. The mill measures the field at the point where it stands, and the arm of the probe, the probe itself and the ground nearby modify the field around them: they concentrate it at points and weaken it near flat surfaces. This is why field mills must be calibrated on site, by comparing them with a known field, and mounted in places far from edges.

## A sensor on Mars {#marte}

In 2016 the European lander Schiaparelli, of the ExoMars mission, carried among its instruments a small electric field sensor, designed to measure for the first time the fields of the Martian atmosphere during dust storms, when colliding grains become charged like a rubbed belt. On 19 October 2016, during the descent, an error in the navigation software caused the parachute to be released too early, and the lander crashed into the ground. The electric fields of Mars remain largely unmeasured.

## Summary {#riassunto}

Bennet’s gold-leaf electroscope, of 1787, detects charges through the repulsion of two leaves charged with the same sign, and it also works by induction, without contact; it makes it possible to find the sign of a charge by comparing it with a known one. Electrometers, from torsion needles to modern circuits, measure charge. The field mill measures the electric field of the air with plates that, exposed and shielded in turn by a rotating lid, receive by induction a charge $\varepsilon_0 E A$ and produce an alternating current proportional to the field. The instrument must be calibrated on site, because nearby structures modify the field. A similar sensor flew on the Schiaparelli lander, which crashed on Mars in 2016.

## Check questions {#controllo}

::: esercizio The leaves that close [base]
The leaves of an electroscope are open with a positive charge. When a rod is brought near, the leaves close a little. What sign does the rod have?
>>> soluzione
Negative: the rod pushes electrons from the knob towards the leaves, which lose part of their net positive charge and move closer together.
:::

::: esercizio The larger plate [medio]
If the area of the mill’s plate doubles, how does the current produced change, for the same field and the same speed of rotation?
>>> soluzione
It doubles, because the induced charge is proportional to the area.
:::

::: esercizio The field that changes sign [medio]
During a storm the electric field of the air reverses. How does the field mill notice?
>>> soluzione
The charge induced on the plate changes sign, and the alternating current shifts by half a period relative to the position of the lid: the amplifier compares the phase of the current with the rotation and obtains the sign of the field.
:::
