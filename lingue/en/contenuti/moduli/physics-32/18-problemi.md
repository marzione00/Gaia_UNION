---
id: m18
titolo: Moving-charge problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the force on an oblique electron to the altitude of the radio emission above the auroral oval, by way of the selector, the period, the Hall voltage, the magnetopause, the proton’s helix, the isotopes of water, the small cyclotron, the cut-off at the base, the current of the lagoon, the distant mirror, the drift in the channel, the squashed magnetopause and the proton as large as the planet
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: Lorentz force; velocity selector; Hall effect; cyclotron frequency; Larmor radius; helical motion; magnetic rigidity; mass spectrometers; circular accelerators; stellar wind and magnetosphere; magnetic mirrors and radiation belts; auroras and cosmic rays
fonti: Book of the galaxy, chapter “Charged particles in magnetic fields”, paragraph “Exercises”; original problems written for this planet
c-m5: (2*(2.6e-5)^2/(4*pi*1e-7*2e-8))^(1/6)
c-m5k: m5*R/1000
c-rcb: 2.6e-5*R*1000*3e8/4/1e9*cos(48*pi/180)^4
c-q14: (52/10.72)^(1/3)
c-q14k: (q14-1)*R
c-r15: 3e8*2.6e-5*R*1000/1e9
c-r15q: r15/4
---
## The data {#dati}

The problems use the elementary charge $e = 1.602\times10^{-19}$ C, the mass of the electron $m_e = 9.109\times10^{-31}$ kg, the mass of the proton $m_p = 1.673\times10^{-27}$ kg, the atomic mass unit $1$ u $= 1.661\times10^{-27}$ kg, the speed of light $c = 3.00\times10^{8}$ m/s and the permeability of free space $\mu_0 = 4\pi\times10^{-7}$ T·m/A; the rest energies of the proton and of the helium nucleus are 0.938 GeV and 3.727 GeV. On {{pianeta}} the radius is {{R|0}} km. The magnetic field is about 26 µT on the surface at the magnetic equator and about 42 µT at the base, at 48° of magnetic latitude, with an inclination of 66° to the horizontal; for the planet’s dipole $2B_0^2/\mu_0 \approx 1.08\times10^{-3}$ Pa. The wind of the star usually blows at 420 km/s, with 35 protons per cm³ and a field of 28 nT.

## How to check a result {#verifica}

With moving charges the first check concerns the energy: a magnetic field alone does not change the magnitude of the velocity, and a result in which a particle leaves a field faster or slower than it entered it signals an error, unless an electric field is present as well. The second check concerns scales. An electron of a few thousand electronvolts in a field of a few milliteslas travels round circles of centimetres; a proton of the wind in some tens of nanoteslas, circles of hundreds of kilometres; a cosmic ray of a few gigavolts in the field of a planet, circles of hundreds or thousands of kilometres. The third check concerns the velocity: if the result exceeds a tenth of the speed of light, it is worth repeating the calculation with the relativistic momentum, and if it exceeds the speed of light, the non-relativistic calculation is certainly wrong. The last concerns signs: when the sign of the charge changes the direction of rotation is reversed, while radius and period stay the same.

## Basic level {#base}

::: esercizio The force on the oblique electron [base]
An electron moves at $5.0\times10^{6}$ m/s at an angle of 60° to the field of 42 µT. What is the magnetic force?
>>> soluzione
$F = evB\sin60° = 1.602\times10^{-19}\times5.0\times10^{6}\times4.2\times10^{-5}\times0.866 \approx 2.9\times10^{-17}$ N.
:::

::: esercizio The laboratory selector [base]
In the selector of the chemistry laboratory the electric field is $1.5\times10^{4}$ V/m and the magnetic field 5.0 mT. What velocity do the ions that cross it in a straight line have?
>>> soluzione
$v = E/B = 1.5\times10^{4}/5.0\times10^{-3} = 3.0\times10^{6}$ m/s, the same for every ion.
:::

::: esercizio The period in half a millitesla [base]
How long does one turn of an electron last in a field of 0.50 mT? Does it change if the electron goes faster?
>>> soluzione
$T = 2\pi m_e/(eB) = 2\pi/(1.759\times10^{11}\times5.0\times10^{-4}) \approx 7.1\times10^{-8}$ s. As long as the velocity is small compared with that of light, the period stays the same.
:::

::: esercizio The silicon probe [base]
A silicon probe with $2.0\times10^{21}$ carriers per m³, 20 µm thick, carries 2.0 mA in a field of 0.20 T. What Hall voltage does it show?
>>> soluzione
$V_H = IB/(nqt) = 2.0\times10^{-3}\times0.20/(2.0\times10^{21}\times1.602\times10^{-19}\times2.0\times10^{-5}) \approx 6.2\times10^{-2}$ V, about 62 mV.
:::

::: esercizio The magnetopause at twenty nanopascals [base]
Where is the planet’s magnetopause when the pressure of the wind is 20 nPa?
>>> soluzione
$r/R_p = (1.08\times10^{-3}/2.0\times10^{-8})^{1/6} \approx 6.1$, that is about {{m5k|0}} thousand kilometres from the centre.
:::

## Intermediate level {#medio}

::: esercizio The helix of the slow proton [medio]
A proton at $2.0\times10^{5}$ m/s moves with a pitch angle of 60° in the field of the wind, 28 nT. Calculate the radius, the period and the pitch of the helix.
>>> soluzione
$\omega = (e/m_p)B = 9.58\times10^{7}\times2.8\times10^{-8} \approx 2.68$ rad/s. The radius is $v\sin60°/\omega \approx 1.73\times10^{5}/2.68 \approx 65$ km, the period $2\pi/\omega \approx 2.3$ s, the pitch $v\cos60°\,T \approx 1.0\times10^{5}\times2.34 \approx 230$ km.
:::

::: esercizio The isotopes of water [medio]
H₂O⁺ ions with oxygen-16, of mass 18 u, and with oxygen-18, of mass 20 u, are accelerated by 2000 V and curved by 0.30 T. Calculate the radii and the distance between the points of arrival after half a turn.
>>> soluzione
$r_{18} = \sqrt{2\times18\times1.661\times10^{-27}\times2000/1.602\times10^{-19}}/0.30 \approx 9.11$ cm, and $r_{20} = r_{18}\sqrt{20/18} \approx 9.60$ cm. After half a turn the points are $2(r_{20} - r_{18}) \approx 9.8$ mm apart.
:::

::: esercizio The small cyclotron [medio]
A teaching cyclotron has a magnet of 0.30 m radius with a field of 1.2 T. What frequency is needed for protons, and what maximum energy do they reach?
>>> soluzione
$f = eB/(2\pi m_p) \approx 18.3$ MHz. $K = (eBR)^2/(2m_p) = (1.602\times10^{-19}\times1.2\times0.30)^2/(2\times1.673\times10^{-27}) \approx 9.9\times10^{-13}$ J, about 6.2 MeV.
:::

::: esercizio The cut-off at the base [medio]
At the latitude of the base the vertical cut-off rigidity is about {{rcb|2}} GV. What smallest kinetic energy does a proton need to arrive vertically? And a helium nucleus, with charge $2e$?
>>> soluzione
For the proton $pc \approx 2.22$ GeV, total energy $\sqrt{2.22^2 + 0.938^2} \approx 2.41$ GeV, kinetic energy about 1.47 GeV. For the helium nucleus $pc = 2\times2.22 = 4.44$ GeV, total energy $\sqrt{4.44^2 + 3.727^2} \approx 5.80$ GeV, kinetic energy about 2.07 GeV, that is about 0.52 GeV for each of the four nucleons.
:::

::: esercizio The current of the lagoon [medio]
The channel that connects the lagoon to the sea is 400 m wide, and salt water flows in it at 0.50 m/s. The vertical component of the planet’s field is about 38 µT. What voltage is measured between two electrodes on the two banks?
>>> soluzione
It is a natural flow meter: $V = BvD = 3.8\times10^{-5}\times0.50\times400 \approx 7.6\times10^{-3}$ V, about 7.6 mV.
:::

## Advanced level {#avanzato}

::: esercizio The distant mirror [avanzato]
A particle crosses the magnetic equator at five planetary radii with a pitch angle of 20°. Along the dipole line the field is $(B_0/L^3)\sqrt{1 + 3\sin^2\lambda}/\cos^6\lambda$, with $L = 5$. Find by trial the latitude at which it is reflected.
>>> soluzione
At the equator the field is $B_0/125$, and the reflection takes place where the field is $1/\sin^2 20° \approx 8.55$ times greater. We need $\sqrt{1 + 3\sin^2\lambda}/\cos^6\lambda \approx 8.55$: at 40° the ratio is about 7.4, at 42° about 9.1, and the reflection takes place at about 41.4° of latitude.
:::

::: esercizio The drift in the thruster’s channel [avanzato]
In the channel of a thruster the electric field is $2.0\times10^{4}$ V/m and the magnetic field 20 mT. An electron and a xenon ion, of mass 131 u and charge $e$, start at rest. Calculate for both the greatest distance from the starting point in the direction of the electric field, $2mE/(qB^2)$, and compare it with the width of the channel, a couple of centimetres.
>>> soluzione
For the electron $2\times9.109\times10^{-31}\times2.0\times10^{4}/(1.602\times10^{-19}\times4.0\times10^{-4}) \approx 5.7\times10^{-4}$ m, about half a millimetre: it stays trapped. For the ion, with mass $2.18\times10^{-25}$ kg, about 136 m: the ion crosses the channel almost without turning and comes out accelerated by the electric field.
:::

::: esercizio The squashed magnetopause [avanzato]
What pressure of the wind would bring the magnetopause to four planetary radii? With 100 protons per cm³, at what velocity would the wind have to blow?
>>> soluzione
$P = 1.08\times10^{-3}/4^6 \approx 2.6\times10^{-7}$ Pa, about 260 nPa. The velocity is $\sqrt{P/(nm_p)} = \sqrt{2.6\times10^{-7}/(10^{8}\times1.673\times10^{-27})} \approx 1.25\times10^{6}$ m/s, about 1250 km/s.
:::

::: esercizio The emission above the oval [avanzato]
The satellite receives a radio emission at 300 kHz, produced by electrons at their cyclotron frequency above the magnetic pole, where the field is $52\ \mu\text{T}\times(R_p/r)^3$. What is the field where the emission arises, and at what altitude?
>>> soluzione
$B = 2\pi f m_e/e = 2\pi\times3.0\times10^{5}/1.759\times10^{11} \approx 10.7$ µT. From $(R_p/r)^3 = 10.7/52$ we have $r/R_p \approx 1.69$, and the altitude is about {{q14k|0}} km above the surface.
:::

::: esercizio The proton as large as the planet [avanzato]
What rigidity must a proton have for its Larmor radius, in the equatorial field of 26 µT, to be equal to the radius of the planet? Compare the result with the cut-off rigidity at the equator.
>>> soluzione
$R = cBr = 3.00\times10^{8}\times2.6\times10^{-5}\times R_p$, about {{r15|1}} GV. The cut-off rigidity at the equator, $cB_0R_p/4$, is exactly a quarter of it, about {{r15q|1}} GV: to reach the ground at the equator a Larmor radius equal to a quarter of the radius of the planet is enough, because the distant field lines are weaker and the trajectory bends less.
:::
