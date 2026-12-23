---
id: m04
titolo: The charge-to-mass ratio in the vacuum of {{pianeta}}
sottotitolo: A measurement of the e/m ratio of the electron with an electron gun and two coils, in the open, without a glass tube
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: discovery of the electron; protons, neutrons and electrons; mass spectrometry; ions
fonti: J. J. Thomson, Cathode rays, Philosophical Magazine 44 (1897) 293-316; E. Tiesinga et al., CODATA recommended values of the fundamental physical constants 2018, Reviews of Modern Physics 93 (2021) 025010; D. Halliday, R. Resnick, J. Walker, Fundamentals of Physics, 12th edition, Wiley, 2021, chapter on the magnetic field; Book of the galaxy, chapter “Atoms, isotopes and average mass”, paragraph “The electron”
c-v: 150
c-k: (4/5)^(3/2)*4*pi*1e-7*130/0.15
c-b1: k*1.0
c-b2: k*1.5
c-b3: k*2.0
c-q1: 2*v/(b1^2*0.054^2)/1e11
c-q2: 2*v/(b2^2*0.035^2)/1e11
c-q3: 2*v/(b3^2*0.027^2)/1e11
c-b1m: b1*1000
c-b2m: b2*1000
c-b3m: b3*1000
c-qm: (q1+q2+q3)/3
c-dev: (qm/1.75882-1)*100
c-vel: sqrt(2*v*1.75882e11)/1e6
c-mi: 1.75882e11*9.109e-31/1.6726e-27
---
## A laboratory without walls {#idea}

On Earth, to make a beam of electrons travel for a few centimetres, one has to shut it in a glass tube from which almost all the air has been removed: the molecules of the air would stop the electrons after a fraction of a millimetre. On {{pianeta}} the vacuum is already there. Outside the dome, in the yard of the outpost, the pressure is so low that an electron travels kilometres without meeting a molecule. Lucía Ferraro, who knows particle detectors well, proposes to the students of {{colonia}} that they exploit this advantage to repeat one of the measurements that founded the physics of the atom: that of the ratio between the charge and the mass of the electron, which Joseph John Thomson published in 1897.

The apparatus is mounted on a tripod, in the shade of a panel that shelters it from the direct light of the star. It comprises an electron gun, that is a heated filament that emits electrons and a pierced anode that accelerates them with a voltage $V$; two coaxial circular coils, called Helmholtz coils, which produce an almost uniform magnetic field in the central area; and a series of thin rods coated with fluorescent material, arranged at known distances from the gun, which light up at the point where the beam strikes them.

## The theory of the measurement {#teoria}

An electron accelerated by the voltage $V$ gains a kinetic energy $eV$:

$$\tfrac{1}{2}m v^2 = eV .$$

In the magnetic field $B$, perpendicular to the velocity, the electron is subject to the Lorentz force $evB$, always perpendicular to the velocity, which constrains it to a circle of radius $r$. The magnetic force supplies the centripetal force:

$$evB = \frac{m v^2}{r} \quad\Rightarrow\quad v = \frac{e}{m}\, B r .$$

Substituting this velocity in the energy equation and eliminating $v$ one obtains

$$\frac{e}{m} = \frac{2V}{B^2 r^2} .$$

The measurement therefore requires three quantities: the accelerating voltage, the magnetic field and the radius of the trajectory. Neither the charge nor the mass is measured separately; what is measured is their ratio. It is the same situation as in the laboratory’s mass spectrometer, where the radius of an ion’s trajectory depends on the ratio between its mass and its charge.

The field at the centre of two Helmholtz coils of radius $R$, each with $n$ turns carrying the current $I$, is

$$B = \left(\frac{4}{5}\right)^{3/2} \frac{\mu_0\, n\, I}{R} .$$

With coils 15 centimetres in radius and 130 turns, the field is about {{k|7}} teslas for every ampere of current.

## How the radius is measured {#raggio}

The beam is invisible: in the vacuum the electrons strike no molecules that could emit light along the path, as happens in the low-pressure gas tubes of laboratories on Earth. This is why the radius is measured from the point of arrival. The fluorescent rods are planted in a row along a straight line that passes through the mouth of the gun and is perpendicular to the initial direction of the beam. The trajectory is a circle tangent to the initial direction at the mouth of the gun, so its centre lies on that line, and the beam crosses it again at the opposite end of the diameter. The rod that lights up is therefore at a distance from the gun equal to twice the radius.

Before recording the measurements, the students check that the beam leaves perpendicular to the row of rods, by turning the gun until, with no current in the coils, the beam goes straight on without striking any of them. Then they increase the current in steps and note, for each value, the rod that is lit and the neighbouring one lit more faintly, to estimate the uncertainty. The rods are one millimetre apart, and the position of the beam is estimated to within about two millimetres on the diameter, that is about one millimetre on the radius.

## The measurements {#misure}

With a voltage of {{v|0}} volts, the students set the current in the coils to three values and picked out, for each, the rod lit by the beam, obtaining the radius of the trajectory with an uncertainty of about one millimetre.

| Current (A) | Field (mT) | Radius (cm) | e/m (10¹¹ C/kg) |
|---:|---:|---:|---:|
| 1.0 | {{b1m|3}} | 5.4 | {{q1|3}} |
| 1.5 | {{b2m|3}} | 3.5 | {{q2|3}} |
| 2.0 | {{b3m|3}} | 2.7 | {{q3|3}} |

In the calculation the fields must be converted into teslas and the radii into metres. The average of the three values is {{qm|3}} times $10^{11}$ coulombs per kilogram. The value recommended today is $1.75882\cdot10^{11}$: the average differs from it by about {{dev|1}}%.

## The analysis of the errors {#errori}

The three results differ from one another by a few per cent, and it is worth asking whether the scatter is explained by the uncertainty on the radius. The radius appears squared in the formula, so a relative error of one millimetre in 2.7 centimetres, about 3.7%, becomes an error of about 7.4% on the ratio. The scatter observed is compatible with this estimate. The point with the smallest radius is the least precise; the one with the largest radius, the most reliable.

There are also systematic errors to consider. The first is the planet’s magnetic field, which adds to that of the coils: Lucía measured it with a magnetometer, found a value of a few microteslas and oriented the coils so that the planet’s field was parallel to the beam, where it does not deflect it. The second is the voltage: the electrons leave the filament with a small thermal energy, and the effective energy is slightly greater than $eV$. The third is the wind of the star, a flow of charged particles that could disturb the beam: this is why the apparatus works in the shade and at night, when the panel and the planet itself screen it.

## What the result says {#significato}

With a velocity of about {{vel|2}} million metres per second, the electrons of the measurement travel at about one fortieth of the speed of light, and the classical mechanics used in the formula is an excellent approximation. The result says something surprising when it is compared with the charge-to-mass ratio of a hydrogen ion, obtained from electrolysis: the ratio of the electron is about 1836 times greater. If the two particles have the same charge in absolute value, the electron must have a mass about 1836 times smaller.

This is the conclusion that Thomson reached. The particles of cathode rays, whatever the gas in the tube or the metal of the cathode, had the same charge-to-mass ratio, much greater than that of any known ion. Thomson deduced from this that they were constituents common to all matter, much lighter than the lightest atom. The measurement of the charge of the electron, made by Robert Millikan with oil droplets in the following years, then made it possible to derive its mass.

## Check questions {#controllo}

::: esercizio Doubling the voltage [medio]
If the accelerating voltage goes from 150 to 300 volts, for the same magnetic field, how does the radius of the trajectory change?
>>> soluzione
From the formula $r = \sqrt{2V/(e/m)}/B$ the radius grows as the square root of the voltage: it becomes $\sqrt 2 \approx 1.41$ times larger. What doubles is the kinetic energy.
:::

::: esercizio A proton in the same field [avanzato]
Would a proton accelerated by the same voltage and immersed in the same field travel along a larger or a smaller trajectory than the electron’s? By how much?
>>> soluzione
For the same charge and voltage, the radius grows as the square root of the mass: the proton has a mass about 1836 times greater, so the radius is about $\sqrt{1836} \approx 43$ times that of the electron, over two metres in the weakest field of the table.
:::
