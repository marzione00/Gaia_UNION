---
id: m01
titolo: The gun of the welder
sottotitolo: Field chapter in the hull workshop, where an electron-beam welder joins the plates of the housing blocks, on the work the field does on a charge, on the conservative force and potential energy, on potential and potential difference, on the potential of a point charge and on the electronvolt
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: work of the field and conservative force; electric potential energy; potential and potential difference; potential of point charges; electronvolt
fonti: Book of the galaxy, chapter “Electric potential and energy”, paragraphs “Work of the field and potential energy” and “The electronvolt”
c-mg: g
c-el: 9.109e-31*g/1.602e-19*1e11
---
## The hull workshop {#officina}

Every housing block of {{colonia}} is a steel hull that must withstand, day and night, a pressure difference of ten bar between the air of the planet and the breathable air inside. The plates of a hull are several centimetres thick, and the welds are their weak point. This is why the colony’s workshop owns an electron-beam welder: a vacuum chamber as long as a rover, in which a beam of electrons melts the metal along the joint with a precision of fractions of a millimetre.

Elisa Lombardi, the first time she enters the workshop, stops in front of the panel of the machine. A yellow notice warns: accelerating voltage 60 kV. Nkechi Eze, the engineer of the energy that feeds the welder, explains to her that this number says how much energy each electron receives on its journey from the cathode to the piece to be welded. To understand it we have to start from the work that an electric field does on a charge.

## The work of the field {#lavoro}

In the gun of the welder a hot filament, the cathode, releases electrons, and an electrode with a hole in it, the anode, draws them towards itself. Between the two there is a strong electric field, which to a first approximation can be regarded as uniform. On a charge $q$ the field exerts the force $\vec F = q\vec E$; if the charge moves a distance $d$ in the direction of the force, the field does the work

$$W = qEd.$$

The situation closely recalls the fall of a body. On the planet a stone of one kilogram falling from a height of one metre receives from gravity a work of {{mg|1}} joules, equal to its weight times the height. A uniform electric field does with charges what the gravitational field does with masses: it pushes them in a fixed direction, with a force that depends on the charge as weight depends on mass.

In the gun the weight of the electrons counts for very little. To hold an electron suspended against the gravity of the planet a field of about {{el|1}} × 10⁻¹¹ volts per metre would be enough, while the field of the gun is millions of volts per metre: the electric force exceeds the weight by about sixteen orders of magnitude.

## A conservative force {#conservativa}

The work of the weight has a remarkable property: it depends only on the heights of departure and arrival, whatever the road followed. A stone that comes down from a ledge along a winding path receives the same work as a stone that falls vertically from the same height. Along a closed path, which returns to its starting point, the total work is zero.

The electrostatic force enjoys the same property. For a point charge it can be checked directly: the field is radial, and only displacements along the radius produce work, while those along a circle produce none. Any path can be broken down into small radial pieces and small circular pieces, and the sum of the radial pieces depends only on the initial distance and on the final one. By superposition the result holds for any distribution of charges at rest. A force with this property is called conservative.

With every conservative force we can associate a potential energy. The change in potential energy is defined as the opposite of the work of the force:

$$\Delta U = -W.$$

When the field does positive work, the potential energy decreases, and if no other forces act on the charge the energy lost becomes kinetic energy. The electron flying from the cathode to the anode comes down a kind of electric slope and speeds up, like the stone rolling along the path.

## From energy to potential {#potenziale}

The potential energy of a charge in a field is proportional to the charge itself: a charge twice as large, at the same point, has twice the energy. It is therefore convenient to divide by the charge and define a quantity that depends only on the field and on the point, the [electric potential](unit:physics-22#g-lavoro):

$$V = \frac{U}{q}, \qquad \Delta V = V_B - V_A = \frac{\Delta U}{q}.$$

Potential is measured in volts: one volt is one joule per coulomb. Between two points at different potentials there is a potential difference, also called voltage, and this is the quantity written on the panel of the welder. In a uniform field, moving a distance $d$ along the field lines, the potential decreases by

$$\Delta V = -Ed.$$

It follows that the electric field can be measured in volts per metre, a unit equivalent to the newton per coulomb used so far. A field of a million volts per metre makes the potential fall by one volt for every micrometre travelled along the field lines.

The field always points towards lower potentials. A positive charge left free therefore moves towards lower potentials, losing potential energy; a negative charge, like the electron, moves towards higher potentials, and it too loses potential energy, because for it $U = qV$ with $q$ negative. This is why, in the gun, the anode that attracts the electrons is at a potential sixty thousand volts higher than the cathode.

## How fast an electron runs {#elettrone}

An electron that leaves the cathode almost at rest and crosses a potential difference of 60 kV receives from the field a work

$$W = e\,\Delta V = 1.602 \times 10^{-19}\ \text{C} \cdot 6.0 \times 10^{4}\ \text{V} \approx 9.6 \times 10^{-15}\ \text{J}.$$

If all this energy becomes kinetic energy, classical mechanics gives the speed

$$v = \sqrt{\frac{2e\,\Delta V}{m_e}} \approx 1.45 \times 10^{8}\ \text{m/s},$$

almost half the speed of light. At such speeds the classical formula begins to go wrong, and relativity gives a slightly smaller value, about $1.34 \times 10^8$ m/s. For the example in the book, an electron accelerated by one kilovolt, the correction is negligible.

## A new unit of energy {#ev}

Joules are awkward for measuring the energy of a single electron. In atomic physics a more suitable unit is used, the [electronvolt](unit:physics-22#g-elettronvolt): the energy that an elementary charge acquires in crossing a potential difference of one volt,

$$1\ \text{eV} = 1.602{,}176{,}634 \times 10^{-19}\ \text{J}.$$

The value is exact, because since 2019 the elementary charge has been fixed by definition. With this unit the sum for the gun becomes immediate: every electron arrives on the piece with 60 keV, sixty thousand electronvolts. A chemical bond is worth a few electronvolts, a photon of visible light between about 1.7 and 3.3. The electrons that produce the auroras of the planet, raining into the upper atmosphere along the lines of the magnetic field, have energies of a few thousand electronvolts, that is a few keV.

## The potential of a point charge {#puntiforme}

The field of the gun is almost uniform, but around an isolated charge the field decreases with the square of the distance. Adding up the work along the radius we find that a point charge $Q$ creates around itself the potential

$$V(r) = k\,\frac{Q}{r},$$

with the zero value fixed at infinite distance. The potential falls as $1/r$, more slowly than the field. Two charges $q_1$ and $q_2$ at a distance $r$ have the potential energy

$$U = k\,\frac{q_1 q_2}{r},$$

positive if the charges have the same sign and repel each other, negative if they attract each other. A negative energy means that to separate the charges to infinite distance work must be supplied from outside.

Nkechi shows Elisa the high-voltage terminal of a test bench, a sphere of polished steel ten centimetres in radius. Brought to 60 kV, the sphere carries a charge $Q = Vr/k \approx 0.67$ µC, and at its surface the field is $V/r = 6 \times 10^5$ V/m. On Earth a field of that order would already be a fifth of the value that makes sparks jump in air; in the dense air of the planet, as we shall see, the margin is much wider.

## The zero is a choice {#riferimento}

Voltage measurements always concern potential differences. The value of the potential at a single point depends on where we choose the zero, as the height of a mountain depends on the level from which it is measured. For an isolated charge it is convenient to put the zero at infinity; in circuits and installations we choose instead the ground, the earth, to which the metal casings of machines are connected. The hull of every block of {{colonia}} is connected to the basalt of the plateau by copper conductors, and all the voltages of the city are measured relative to that reference.

## The beam on the plate {#lamiera}

In the welder the beam carries a current of about 50 milliamperes. Every second $0.050/1.602 \times 10^{-19} \approx 3 \times 10^{17}$ electrons arrive on the plate, each with 60 keV, for a power of $60{,}000\ \text{V} \cdot 0.050\ \text{A} = 3$ kW concentrated in a spot a few tenths of a millimetre across. The steel melts and the beam digs a thin channel of liquid metal that closes again behind it.

Electrons that brake sharply in the metal also emit X-rays, and this is why the chamber of the welder has thick walls and lead-glass windows. The energy of the X-ray photons produced reaches up to that of the electrons, 60 keV: a link between potential and [photons](unit:physics-25) that will come back at the end of the path on electromagnetism.

## Summary {#riassunto}

The electric field does work on charges that move; the work of the electrostatic force depends only on the ends of the path, and the force is conservative. Electric potential energy changes by the opposite of that work. Potential is potential energy per unit charge and is measured in volts; in a uniform field it falls by $Ed$ along the field lines. A charge that crosses a potential difference $\Delta V$ receives an energy $q\,\Delta V$, which for an elementary charge is conveniently expressed in electronvolts. A point charge creates a potential $kQ/r$, and two charges have potential energy $kq_1q_2/r$. The zero of potential is a choice: only differences count.

## Check questions {#controllo}

::: esercizio The voltage of an accelerator [base]
A proton starts from rest and crosses a potential difference of 2.0 kV. What kinetic energy does it acquire, in electronvolts and in joules?
>>> soluzione
$K = e\,\Delta V = 2.0$ keV $= 2.0 \times 10^3 \cdot 1.602 \times 10^{-19}$ J $\approx 3.2 \times 10^{-16}$ J.
:::

::: esercizio The field between two electrodes [base]
Between two flat electrodes 4.0 cm apart there is a voltage of 60 kV. What is the field, assumed uniform?
>>> soluzione
$E = \Delta V/d = 6.0 \times 10^4/0.040 = 1.5 \times 10^6$ V/m.
:::

::: esercizio The sign of the energy [medio]
An electron moves from a point at 100 V to a point at 300 V. Does its potential energy increase or decrease, and by how much?
>>> soluzione
$\Delta U = q\,\Delta V = (-e)(+200\ \text{V}) = -200$ eV: it decreases by 200 eV, which become kinetic energy if no other forces act.
:::

::: esercizio The potential at half the distance [medio]
At 30 cm from a point charge the potential is 600 V. What is it at 15 cm? And how does the field change?
>>> soluzione
The potential falls as $1/r$: at half the distance it doubles, 1200 V. The field falls as $1/r^2$: at half the distance it becomes four times as strong.
:::
