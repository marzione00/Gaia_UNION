---
id: m18
titolo: Current and field problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the cable of the greenhouses to the satellite that oscillates about the field, by way of the centre of a coil, the test solenoid, the parallel bars, the moment of a coil, the coaxial cable, the toroid of the sensor, the two wires, the inclined lava, the field in orbit, the loop seen from close up, the current of the core, the magnetopause in a storm and the small planet
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: Biot-Savart law; field of a wire and of a loop; forces between currents; Ampère's law; solenoids and toroids; magnetic moment and torque; dipole field; magnetic orientation of satellites; field of the planet and secular variation; reversals and palaeomagnetism; planetary dynamo; fields and magnetospheres of planets
fonti: Book of the galaxy, chapter “Currents, dipoles and planetary dynamos”, paragraph “Exercises”; original problems written for this planet
c-b10: 68*(R/(R+1000))^3
c-mu12: 3.4e-5*(R*1000)^3/1e-7/1e22
c-i12: mu12*1e22/(pi*(3.3e6)^2)/1e9
c-m13: (2*(3.4e-5)^2/(4*pi*1e-7*3e8*1.673e-27*(7e5)^2))^(1/6)
---
## The data {#dati}

The problems use the permeability of free space $\mu_0 = 4\pi\times10^{-7}$ T·m/A, for which $\mu_0/(2\pi) = 2\times10^{-7}$ T·m/A, the mass of the proton $m_p = 1.673\times10^{-27}$ kg and the number of seconds in a year, $3.16\times10^{7}$. The planet has a radius of {{R|0}} km. The magnetic field is that of a dipole with about 34 µT on the surface at the magnetic equator and 68 µT at the poles; at the village, at 40° of magnetic latitude, it is about 51 µT, with a horizontal component of 26 µT and an inclination of 59°. The core has a radius of about 3300 km. The wind of the star usually carries 100 protons per cm³ at 400 km/s, and for the planet’s dipole $2B_0^2/\mu_0 \approx 1.84\times10^{-3}$ Pa.

## How to check a result {#verifica}

The first check concerns the behaviour with distance: the field of a wire must fall as $1/r$, that of two conductors with opposite currents as $1/r^2$, that of a dipole as $1/r^3$, and inside a solenoid it must not depend on the position. If the result does not change in the expected way when the distance doubles, the formula used is wrong. The second check concerns directions: the right hand must give the same direction of the field as the vector product, and two currents in the same direction must attract. The third concerns orders of magnitude: a household current of a few amperes produces at a few centimetres fields of tens of microteslas, similar to that of a planet; a laboratory solenoid reaches milliteslas; fields of tens of teslas require superconducting or pulsed magnets, and a result of that kind for an ordinary coil signals an error in the units.

## Basic level {#base}

::: esercizio The cable of the greenhouses [base]
A conductor carries 120 A. What field does it produce at 15 cm? How does it compare with the horizontal component of the planet’s field?
>>> soluzione
$B = 2\times10^{-7}\times120/0.15 = 1.6\times10^{-4}$ T, that is 160 µT, about six times the 26 µT of the planet’s horizontal component.
:::

::: esercizio The centre of the coil [base]
A flat coil of 50 turns, with a radius of 10 cm, carries 2.0 A. What field does it produce at its centre?
>>> soluzione
$B = N\mu_0 I/(2R) = 50\times4\pi\times10^{-7}\times2.0/0.20 \approx 6.3\times10^{-4}$ T.
:::

::: esercizio The test solenoid [base]
A solenoid has 800 turns per metre and carries 1.5 A. What field is there inside it, far from the ends?
>>> soluzione
$B = \mu_0 nI = 4\pi\times10^{-7}\times800\times1.5 \approx 1.5\times10^{-3}$ T.
:::

::: esercizio The bars with the same direction [base]
Two bars 2.0 m long, 8.0 cm apart, each carry 600 A in the same direction. What force do they exert on each other, and in which direction?
>>> soluzione
$F = 2\times10^{-7}\times600^2\times2.0/0.080 = 1.8$ N, attractive because the currents have the same direction.
:::

::: esercizio The moment of the coil [base]
A square coil 20 cm on a side, with 100 turns and 0.30 A, has its moment perpendicular to the horizontal component of the field, 26 µT. Calculate the magnetic moment and the torque.
>>> soluzione
$\mu = NIA = 100\times0.30\times0.040 = 1.2$ A·m², and $\tau = \mu B = 1.2\times2.6\times10^{-5} \approx 3.1\times10^{-5}$ N·m.
:::

## Intermediate level {#medio}

::: esercizio The coaxial cable [medio]
A coaxial cable has a central conductor of 2.0 mm radius, which carries 10 A spread uniformly, and an outer tube, from 6.0 to 7.0 mm, which brings back the same current. What is the field at 1.0 mm, at 4.0 mm and at 10 mm from the axis?
>>> soluzione
At 1.0 mm, inside the conductor, $B = 2\times10^{-7}\times10\times0.0010/(0.0020)^2 = 5.0\times10^{-4}$ T. At 4.0 mm, between the conductors, $2\times10^{-7}\times10/0.0040 = 5.0\times10^{-4}$ T. At 10 mm the enclosed current is zero, and so is the field.
:::

::: esercizio The toroid of the sensor [medio]
A toroid of 500 turns, with inner radius 2.0 cm and outer radius 3.0 cm, carries 0.20 A. Between what values does the field inside it vary?
>>> soluzione
$B = \mu_0 NI/(2\pi r) = 2\times10^{-7}\times500\times0.20/r$: $1.0\times10^{-3}$ T a 2.0 cm and $6.7\times10^{-4}$ T a 3.0 cm.
:::

::: esercizio Halfway between the two wires [medio]
Two parallel wires are 20 cm apart and carry 50 A each. What field is there halfway between them if the currents are opposite, and what if they have the same direction?
>>> soluzione
With opposite currents the two fields have the same direction: $2\times2\times10^{-7}\times50/0.10 = 2.0\times10^{-4}$ T. With currents in the same direction the fields cancel out, and the field is zero.
:::

::: esercizio The inclined lava [medio]
A lava flow of the planet keeps a magnetisation inclined at 40° to the horizontal. At what magnetic latitude was it when it cooled, if the field was a dipole field?
>>> soluzione
From $\tan I = 2\tan\lambda$ we have $\tan\lambda = \tan40°/2 \approx 0.42$, that is $\lambda \approx 23°$.
:::

::: esercizio The field in orbit [medio]
What field does a satellite measure that passes at an altitude of 1000 km above the planet’s magnetic pole?
>>> soluzione
On the axis the field is $68\ \mu\text{T}\times[R_p/(R_p + 1000\ \text{km})]^3$, about {{b10|1}} µT.
:::

## Advanced level {#avanzato}

::: esercizio The loop seen from close up [avanzato]
Compare the field on the axis of a loop at a distance from the centre equal to two radii with that predicted by the dipole approximation. By how much is the approximation wrong?
>>> soluzione
The exact field is $\mu_0 IR^2/[2(5R^2)^{3/2}] = (\mu_0 I/2R)\times5^{-3/2} \approx 0.089\,\mu_0 I/(2R)$; the dipole gives $\mu_0 IR^2/(2\times8R^3) = 0.125\,\mu_0 I/(2R)$. The approximation overestimates the field by about 40 per cent.
:::

::: esercizio The current of the core [avanzato]
From the equatorial field of 34 µT derive the dipole moment of the planet, $\mu = 4\pi B_0R_p^3/\mu_0$, and the current that a loop as large as the core would have to carry to produce it.
>>> soluzione
The moment is about {{mu12|2}} × 10²² A·m². A loop of 3300 km radius has an area of $\pi\times(3.3\times10^{6})^2 \approx 3.4\times10^{13}$ m², and the current is about {{i12|1}} × 10⁹ A.
:::

::: esercizio The magnetopause in a storm [avanzato]
During a storm the wind of the star arrives with 300 protons per cm³ at 700 km/s. Where does the magnetopause move to?
>>> soluzione
The dynamic pressure is $3\times10^{8}\times1.673\times10^{-27}\times(7\times10^{5})^2 \approx 2.5\times10^{-7}$ Pa, and the magnetopause lies at $(1.84\times10^{-3}/2.5\times10^{-7})^{1/6}$, about {{m13|1}} planetary radii.
:::

::: esercizio The small planet [avanzato]
A small planet has an iron core of 1000 km radius, with conductivity $10^{6}$ S/m. In how much time would its field die out without a dynamo? Compare it with that of {{pianeta}}.
>>> soluzione
$\tau = \mu_0\sigma L^2/\pi^2 = 4\pi\times10^{-7}\times10^{6}\times10^{12}/\pi^2 \approx 1.27\times10^{11}$ s, about 4000 years. The time goes as the square of the radius: with a core 3.3 times larger, on {{pianeta}} it is about eleven times longer, about 44,000 years.
:::

::: esercizio The oscillating satellite [avanzato]
A satellite with a permanent magnet of moment 1.0 A·m² and moment of inertia 0.020 kg·m² oscillates about the direction of the field, 27 µT. For small angles the restoring torque is $\mu B\theta$. What period does the oscillation have?
>>> soluzione
It is a torsion pendulum with constant $\mu B$: $T = 2\pi\sqrt{I/(\mu B)} = 2\pi\sqrt{0.020/2.7\times10^{-5}} \approx 2\pi\times27.2 \approx 170$ s.
:::
