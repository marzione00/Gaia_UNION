---
id: m18
titolo: Gauss’s law problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the flux through a square to the echo under the ice, by way of the charge in the box, the charged wire, the parallel-plate capacitor, the energy of a capacitor, gravity at half the radius, the density of the planet, the charge of the ground, the capacitor of the planet, the conducting sphere, the pressure at the centre, the tunnel, the two connected spheres and the buried deposit
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: flux of a field; Gauss's law; conductors and Faraday cage; power of points; field of a wire, a plane and a sphere; Gauss's law for gravity; gravity inside planets; mass and structure of planets; capacitance and capacitors; energy in the electric field; dielectrics; global electric circuit
fonti: Book of the galaxy, chapter “Gauss’s law: shells, planets and capacitors”, paragraph “Exercises”; original problems written for this planet
c-g2: g/2
c-rho: g/(4/3*pi*6.674e-11*R*1000)
c-qt: 8.854e-12*120*4*pi*(R*1000)^2/1e5
c-cp: 4*pi*8.854e-12*(R*1000)^2/6e4
c-up: 0.5*4*pi*8.854e-12*(R*1000)^2/6e4*(3e5)^2/1e9
c-pc: g/(4/3*pi*6.674e-11*R*1000)*g*R*1000/2/1e9
c-tt: 2*pi*sqrt(R*1000/g)/60
---
## The data {#dati}

The problems use the permittivity of free space $\varepsilon_0 = 8.854 \times 10^{-12}$ C²/(N·m²), the Coulomb constant $1/(4\pi\varepsilon_0) = 8.99 \times 10^{9}$ N·m²/C² and the gravitational constant $G = 6.674 \times 10^{-11}$ N·m²/kg². On {{pianeta}} the gravity at the surface is {{g|2}} m/s² and the radius {{R|0}} km; the fair-weather electric field at the ground is about 120 V/m and the ionosphere is at an altitude of about 60 km, at about 300 kV from the ground.

## How to check a result {#verifica}

In these problems the most useful check is symmetry. Before writing Gauss’s law it is worth asking in which direction the field points and what it can depend on: if the surface chosen does not have a constant or zero field on its parts, the flux does not reduce to a product and the problem has to be set up differently. A second check concerns the dependences: the field of a point must fall as $1/r^2$, that of a wire as $1/r$, that of a plane must stay constant, and gravity inside a uniform planet must grow linearly from the centre. The third check concerns orders of magnitude: capacitors in common use have capacitances from picofarads to millifarads, and a result of thousands of farads for two plates of one square metre signals an error in the units.

## Basic level {#base}

::: esercizio The flux through a square [base]
A square of 0.50 m² is in a uniform field of 200 V/m, with its perpendicular tilted by 30° from the field. What is the flux?
>>> soluzione
$\Phi = 200 \times 0.50 \times \cos 30° \approx 87$ V·m.
:::

::: esercizio The charge in the box [base]
The flux of the electric field through a closed box is 5650 V·m. How much charge does it enclose?
>>> soluzione
$q = \varepsilon_0\Phi = 8.854 \times 10^{-12} \times 5650 \approx 5.0 \times 10^{-8}$ C, that is 50 nC.
:::

::: esercizio The charged wire [base]
A long wire carries 2.0 nC per metre. What is the field 5.0 cm from the wire?
>>> soluzione
$E = \lambda/(2\pi\varepsilon_0 r) = 2.0 \times 10^{-9}/(2\pi \times 8.854 \times 10^{-12} \times 0.050) \approx 720$ V/m.
:::

::: esercizio The parallel-plate capacitor [base]
What capacitance do two plates of 0.020 m² have, 0.10 mm apart, with air between them?
>>> soluzione
$C = \varepsilon_0A/d = 8.854 \times 10^{-12} \times 0.020/1.0 \times 10^{-4} \approx 1.8$ nF.
:::

::: esercizio The energy of a capacitor [base]
A 220 µF capacitor of the rover is charged to 80 V. How much energy does it contain?
>>> soluzione
$U = \tfrac12CV^2 = 0.5 \times 2.2 \times 10^{-4} \times 6400 \approx 0.70$ J.
:::

## Intermediate level {#medio}

::: esercizio Gravity at half the radius [medio]
If the planet were uniform, what would gravity be halfway between the surface and the centre?
>>> soluzione
In a uniform planet $g(r) = g_s\,r/R$, so at half the radius about {{g2|1}} m/s².
:::

::: esercizio The density of the planet [medio]
With the gravity and the radius of the planet, what mean density is obtained from $g = \tfrac43\pi G\rho R$?
>>> soluzione
$\rho = 3g/(4\pi GR) \approx$ {{rho|0}} kg/m³.
:::

::: esercizio The charge of the ground [medio]
With the fair-weather field of 120 V/m, what charge density does the ground carry, and what total charge the planet?
>>> soluzione
$\sigma = \varepsilon_0E \approx 1.06 \times 10^{-9}$ C/m², and multiplying by $4\pi R^2$ about {{qt|1}} × 10⁵ C, negative.
:::

::: esercizio The capacitor of the planet [medio]
Treating the ground and the ionosphere as a spherical capacitor with plates 60 km apart, what capacitance does it have and how much energy does it store at 300 kV?
>>> soluzione
$C \approx 4\pi\varepsilon_0R^2/h \approx$ {{cp|3}} F, and $U = \tfrac12CV^2 \approx$ {{up|1}} × 10⁹ J.
:::

::: esercizio The conducting sphere [medio]
The sphere of an electrostatic machine, of 20 cm radius, is at 50 kV. What charge does it carry, and what is the field on its surface?
>>> soluzione
$q = 4\pi\varepsilon_0RV = 1.113 \times 10^{-10} \times 0.20 \times 5.0 \times 10^{4} \approx 1.1 \times 10^{-6}$ C, and $E = V/R = 2.5 \times 10^{5}$ V/m.
:::

## Advanced level {#avanzato}

::: esercizio The pressure at the centre [avanzato]
With the uniform-planet model, $P_c = \rho g_sR/2$, what pressure is there at the centre of the planet?
>>> soluzione
With the density and the gravity of the planet, $P_c \approx$ {{pc|0}} × 10⁹ Pa, more than a million atmospheres.
:::

::: esercizio The tunnel [avanzato]
How long would the journey take from one side of the planet to the other in a tunnel through the centre, if the planet were uniform?
>>> soluzione
The motion is harmonic with period $2\pi\sqrt{R/g_s} \approx$ {{tt|0}} minutes, and the journey takes half a period.
:::

::: esercizio The two connected spheres [avanzato]
Two conducting spheres of radius 10 cm and 2.0 cm, far from each other, are connected by a thin wire and together carry 12 nC. How is the charge divided, and what is the ratio of the fields on their surfaces?
>>> soluzione
At the same potential the charges are proportional to the radii: 10 nC on the large sphere and 2 nC on the small one. The fields, proportional to $q/r^2$, are in the inverse ratio of the radii: on the small sphere the field is five times more intense.
:::

::: esercizio The buried deposit [avanzato]
A layer of ore 300 m thick, 1500 kg/m³ denser than the rock around it, extends beneath a plain. What gravity anomaly does it produce, in milligals?
>>> soluzione
$\Delta g = 2\pi G\Delta\rho h = 2\pi \times 6.674 \times 10^{-11} \times 1500 \times 300 \approx 1.9 \times 10^{-4}$ m/s², about 19 milligals.
:::

::: esercizio The echo under the ice [avanzato]
A radar probes a glacier, with $\kappa = 3.2$, above a lake of water, with $\kappa = 80$. What fraction of the power does the bottom reflect, and at what depth is it if the echo arrives 12 µs after that of the surface?
>>> soluzione
$R = [(\sqrt{3.2} - \sqrt{80})/(\sqrt{3.2} + \sqrt{80})]^2 \approx 0.44$. In ice the wave travels at about $1.68 \times 10^{8}$ m/s, and in 12 µs it covers about 2.0 km there and back: the lake is at about 1.0 km.
:::
