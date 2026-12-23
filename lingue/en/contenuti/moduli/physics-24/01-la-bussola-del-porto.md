---
id: m01
titolo: The compass of the harbour
sottotitolo: Field chapter on the quay and in the central hall, where a boat’s compass goes wild near the power cable of the cranes, on the magnetic field and the Lorentz force, on the motion of charges spiralling along the lines of the field, on the forces the field exerts on currents, on the currents that produce the field and on the materials that become magnetised
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: magnetic field and Lorentz force; motion of charges in a magnetic field; magnetic forces on currents; sources of the field and Ampère's law; magnetic materials and magnetisation
fonti: Book of the galaxy, chapter “Electromagnetic induction”, paragraph “Magnetism, the Lorentz force and the sources of the field”
---
## The compass that is wrong {#bussola}

On the quay of {{colonia}} the fishermen’s boats are moored beside the cranes that unload the baskets of seaweed grown in the gulf. Tommaso Rizzi has borrowed a boat’s compass for a trip along the coast, and while he waits for the boat he rests it on a bollard. The needle points north; but when Tommaso moves it a few steps, close to the thick cable that carries current to the cranes, the needle turns by almost ninety degrees. Thandiwe Mokoena, the engineer of the power station on the river, laughs: the compass works perfectly well, she explains to him, and it is measuring two magnetic fields together, that of the planet and that of the current in the cable.

## The magnetic field {#campo}

A magnetic needle is a small magnet, and it lines up along the lines of a field that exists in the space around magnets and currents: the magnetic field $\vec B$. The lines of the field leave the north pole of a magnet and enter the south pole, and unlike those of the electric field they always close on themselves. A magnet cut in half gives two magnets, each with its own north and its own south: isolated magnetic poles have never been found in nature. In mathematical form, the flux of the magnetic field through any closed surface is zero.

The planet, like Earth, behaves like a great magnet, produced by the currents of its core of molten iron. At the latitude of the colony the weather station measures a field of about 40 microtesla, tilted downwards by some sixty degrees from the horizon: the compass feels its horizontal component.

## The Lorentz force {#lorentz}

The magnetic field acts on charges in motion. A charge $q$ with velocity $\vec v$, in an electric field $\vec E$ and a magnetic field $\vec B$, feels the Lorentz force

$$\vec F = q\,(\vec E + \vec v \times \vec B).$$

The magnetic part, $q\,\vec v \times \vec B$, has two singular properties. It is zero for a charge at rest, or moving parallel to the field, and it is greatest when the velocity is perpendicular to the field, with magnitude $qvB$. And it is always perpendicular to the velocity, so it deflects the charge without ever speeding it up or slowing it down: the magnetic force does no work.

The unit of the magnetic field is the tesla: a charge of one coulomb moving at one metre per second perpendicular to a field of one tesla feels a force of one newton. The tesla is a strong field: the magnets of magnetic resonance machines reach a few tesla, the field of the planet is tens of millionths of a tesla.

## The spirals of the auroras {#spirali}

A charge that enters a uniform field with a velocity $v$ perpendicular to it travels round a circle, because the magnetic force acts as the centripetal force: $qvB = mv^2/r$, that is

$$r = \frac{mv}{qB}.$$

If the velocity also has a component along the field, the charge advances along the lines while it turns around them, and the path is a helix. This is what happens to the charged particles of the stellar wind that arrive near the planet: the magnetic field captures them and guides them along its lines towards the polar regions, where they come down into the atmosphere and make it glow. An electron of one kiloelectronvolt, which moves at about $1.9 \times 10^7$ m/s, in a field of 40 µT turns on a circle of less than three metres in radius; a proton of the stellar wind at 400 km/s, on one of about a hundred metres.

## The force on currents {#fili}

A wire carrying a current is full of charges in motion, and the magnetic field acts on each of them. Adding up the forces we find that a straight stretch of wire of length $L$, carrying the current $I$ in a field $\vec B$, feels the force

$$\vec F = I\,\vec L \times \vec B,$$

of magnitude $ILB$ when wire and field are perpendicular. In the field of the planet one metre of cable with 100 amperes feels only four millinewtons, but inside an electric motor, where the magnets produce one tesla, the same current produces a hundred newtons for every metre of wire. A loop carrying a current in a magnetic field feels a torque that tends to orient it, like a magnetic needle: this is the principle of electric motors and of moving-coil instruments.

## Currents produce the field {#sorgenti}

In 1820 Hans Christian Ørsted saw a magnetic needle deflected near a wire carrying a current, and showed that electricity and magnetism are linked. A straight current produces around itself a field whose lines are circles centred on the wire, with a direction given by the right-hand rule: with the thumb along the current, the curled fingers show the direction of the field. At a distance $r$ from a long wire the field is

$$B = \frac{\mu_0 I}{2\pi r}, \qquad \mu_0 = 4\pi \times 10^{-7}\ \text{T·m/A}.$$

A cable with 10 amperes, at five centimetres, produces 40 µT, as much as the field of the planet: Tommaso’s compass, close to the cable of the cranes, which carries many more, was bound to go wild. This is why boats’ compasses are mounted far from cables and motors, and power cables are made with the two conductors side by side, so that the fields of the outgoing and return currents almost cancel.

## Two wires that attract each other {#paralleli}

If a wire carrying a current produces a magnetic field, and a magnetic field acts on a wire carrying a current, two neighbouring wires must exert forces on each other. The first wire, with the current $I_1$, produces at the distance $d$ the field $\mu_0 I_1/2\pi d$; the second, with the current $I_2$, feels from it for every metre of length the force

$$\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}.$$

The right-hand rule shows that two currents in the same direction attract each other and two currents in opposite directions repel each other, the opposite of what happens between charges of the same sign. Two conductors side by side one centimetre apart, with a hundred amperes each, attract each other with a force of 0.2 newtons per metre. In the large switchboards of the power station, during a short circuit, the currents can reach tens of thousands of amperes, and the copper bars would bend if they were not fixed with sturdy insulating supports.

For many decades this force served to define the ampere: the current that, flowing in two parallel wires one metre apart, produces between them a force of $2 \times 10^{-7}$ newtons per metre. Since 2019 the ampere has been defined by fixing the value of the elementary charge, and the constant $\mu_0$ has become a measured quantity, equal to the historical value to within one part in a billion.

::: esercizio The bars of the switchboard [medio]
Two parallel bars 5.0 cm apart each carry 20,000 A in opposite directions during a short circuit. What force per metre do they exert on each other, and which way?
>>> soluzione
$F/L = 2 \times 10^{-7} \cdot (2 \times 10^4)^2/0.050 = 1600$ N/m, repulsive because the currents have opposite directions.
:::

## Ampère’s law {#ampere}

André-Marie Ampère found the general rule. Along any closed path, the sum of the products of the field and the stretches of the path, the circulation of $\vec B$, is proportional to the current that passes through the path:

$$\oint \vec B \cdot \mathrm{d}\vec l = \mu_0 I.$$

For a straight wire, choosing as our path a circle around the wire, the law gives at once $B \cdot 2\pi r = \mu_0 I$, that is the earlier formula. For a long solenoid, a coil with $n$ turns per metre, it gives a uniform internal field $B = \mu_0 nI$: with a thousand turns per metre and two amperes, about 2.5 millitesla, sixty times the field of the planet.

## Magnetic materials {#materiali}

When the solenoid is filled with an iron core the field grows hundreds or thousands of times. The atoms of iron are small magnets, because of the motion and above all of the spin of their electrons, and in microscopic regions, the domains, they are already aligned with each other. The field of the solenoid makes the domains oriented like itself grow at the expense of the others, and the material acquires a magnetisation, a magnetic moment per unit volume, which adds its field to that of the current. Iron, nickel and cobalt are ferromagnetic; almost all other materials respond to the field extremely weakly, strengthening it slightly, the paramagnetic ones, or weakening it slightly, the diamagnetic ones. Heated beyond about 770 degrees, iron loses its magnetic order, because thermal agitation destroys the alignment of the domains.

## The planet’s shield {#scudo}

The magnetic field of the planet also acts as a shield. The star emits all the time a wind of protons and electrons that travels at hundreds of kilometres per second, and the charged particles that approach the planet are deflected by the Lorentz force along the lines of its field. Most of the wind flows around the planet without touching its atmosphere; only in the polar regions, where the lines of the field come down towards the ground, can the particles penetrate, and there they light the auroras. A planet without a magnetic field is left exposed to the wind of its star, which over billions of years can tear away part of its atmosphere. The dense air of {{pianeta}} owes something to Tommaso’s compass too.

::: esercizio The proton of the wind [base]
On what radius does a proton at 400 km/s turn in a field of 40 µT?
>>> soluzione
$r = mv/eB = 1.67 \times 10^{-27} \cdot 4 \times 10^5/(1.602 \times 10^{-19} \cdot 4 \times 10^{-5}) \approx 104$ m.
:::

## Summary {#riassunto}

The magnetic field acts on charges in motion with the force $q\vec v \times \vec B$, perpendicular to the velocity, which does no work; in the Lorentz force it is added to the electric force. Charges in a uniform field travel round circles of radius $mv/qB$, or helices, like the particles that produce the auroras. A wire carrying a current feels the force $I\vec L \times \vec B$. Currents produce magnetic fields, and Ampère’s law links the circulation of the field to the current enclosed: a wire produces $\mu_0 I/2\pi r$, a solenoid $\mu_0 nI$. Ferromagnetic materials multiply the field because their magnetic domains line up.

## Check questions {#controllo}

::: esercizio The force on the cable [base]
A cable 2.0 m long carries 50 A perpendicular to a field of 0.20 T. What is the force?
>>> soluzione
$F = ILB = 50 \cdot 2.0 \cdot 0.20 = 20$ N.
:::

::: esercizio The field of the wire [base]
What field does a wire with 20 A produce 10 cm away?
>>> soluzione
$B = \mu_0 I/2\pi r = 2 \times 10^{-7} \cdot 20/0.10 = 4.0 \times 10^{-5}$ T, that is 40 µT.
:::

::: esercizio The radius of the proton [medio]
What radius has the circle of a proton at $1.0 \times 10^6$ m/s in a field of 0.10 T?
>>> soluzione
$r = mv/qB = 1.67 \times 10^{-27} \cdot 10^6/(1.602 \times 10^{-19} \cdot 0.10) \approx 0.10$ m.
:::

::: esercizio The work of the magnetic force [medio]
Why does an electron turning in a uniform magnetic field keep the same kinetic energy?
>>> soluzione
The magnetic force is always perpendicular to the velocity, so its work is zero: the direction of motion changes, and the magnitude of the velocity stays constant.
:::
