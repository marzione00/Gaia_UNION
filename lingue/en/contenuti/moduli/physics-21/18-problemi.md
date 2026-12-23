---
id: m18
titolo: Electrostatics problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the electrons of a balloon to the divergence of a field, by way of the force between two little balls, the field of two charges, the dipole, the flux through a cube, the charged sphere and wire, the hollow conductor, the charge of the ground and the charged droplet near a leaf
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: electric charge and its conservation; quantisation of charge; Coulomb's law; superposition principle; electric field; electric dipole; flux of the electric field; Gauss's law; field of symmetric distributions; conductors in equilibrium and shielding; divergence and curl
fonti: Book of the galaxy, chapter “Charges and the electric field”, paragraph “Exercises”; original problems written for this planet
c-p5: 8.99e9*3e-9*3e-9/0.04^2*1e5
c-p6: 2e-9/(4*pi*8.854e-12*0.15^2)
c-p12: 8.854e-12*150*4*pi*(R*1000)^2/1e5
c-p14: 1.602e-19*1.6e6*1e13
---
## The data {#dati}

The problems use $k = 8.99 \times 10^9$ N·m²/C², $\varepsilon_0 = 8.854 \times 10^{-12}$ C²/(N·m²) and $e = 1.602 \times 10^{-19}$ C. The planet has a radius of {{R|0}} km, a gravity of {{g|2}} m/s² and air that breaks down at around 1.6 MV/m.

## How to check a result {#verifica}

A few quick checks prevent the most frequent mistakes. Units: nanocoulombs and microcoulombs must be converted into coulombs, centimetres into metres, before using $k$. Vectors: the field of several charges is added up as vectors, and two equal fields with opposite senses cancel. Symmetry: Gauss’s law gives the field in one line only when symmetry guarantees that its magnitude is constant on the chosen surface.

## Basic level {#base}

::: esercizio The electrons of the balloon [base]
A balloon has a charge of $-8$ nC. How many more electrons than protons does it have?
>>> soluzione
$N = 8 \times 10^{-9}/1.602 \times 10^{-19} \approx 5.0 \times 10^{10}$.
:::

::: esercizio Conservation [base]
Three equal metal spheres have charges $+9$, $-3$ and $0$ nC. They all touch together and are separated. What charge does each have?
>>> soluzione
The total charge, $+6$ nC, is shared in equal parts: $+2$ nC each.
:::

::: esercizio The force at half the distance [base]
Two charges attract each other with 0.5 N. With what force do they attract each other if the distance is halved?
>>> soluzione
The force grows fourfold: 2 N.
:::

::: esercizio Field and force [base]
At a point the field is 2000 N/C towards the north. What force acts on an electron?
>>> soluzione
$F = eE = 1.602 \times 10^{-19} \times 2000 \approx 3.2 \times 10^{-16}$ N, towards the south.
:::

::: esercizio The two little balls [base]
Two little balls with charges of 3 nC each are 4 cm apart. With what force do they repel each other?
>>> soluzione
$F = kq^2/r^2 \approx {{p5|1}} \times 10^{-5}$ N.
:::

## Intermediate level {#medio}

::: esercizio The field of the small sphere [medio]
A small sphere with a charge of 2 nC is at the centre of a room. What is the field 15 cm from it?
>>> soluzione
$E = q/(4\pi\varepsilon_0 r^2) \approx {{p6|0}}$ N/C.
:::

::: esercizio Two charges on a line [medio]
A charge of $+4$ nC is at the origin and one of $+1$ nC is 30 cm away, on the same straight line. At which point between the two is the field zero?
>>> soluzione
The two fields cancel where $4/x^2 = 1/(0.3 - x)^2$, that is $2(0.3 - x) = x$: $x = 0.2$ m, 20 cm from the larger charge.
:::

::: esercizio The flux of the cube [medio]
A charge of 5 nC is at the centre of a cube with a side of 10 cm. What is the flux through one face?
>>> soluzione
The total flux is $q/\varepsilon_0 \approx 565$ V·m, and by symmetry each face receives a sixth of it: about 94 V·m.
:::

::: esercizio The charged wire [medio]
A very long wire carries 2 µC per metre. What is the field at 40 cm?
>>> soluzione
$E = \lambda/(2\pi\varepsilon_0 r) = 2 \times 10^{-6}/(2\pi \times 8.854 \times 10^{-12} \times 0.4) \approx 9.0 \times 10^4$ V/m.
:::

::: esercizio The hollow sphere [medio]
A hollow conducting sphere, 10 cm in radius, carries 4 nC. What is the field 5 cm from the centre, and at 20 cm?
>>> soluzione
At 5 cm, inside the cavity, it is zero. At 20 cm it is $kq/r^2 = 8.99 \times 10^9 \times 4 \times 10^{-9}/0.04 \approx 900$ N/C.
:::

## Advanced level {#avanzato}

::: esercizio The dipole of water [avanzato]
A water molecule, with a dipole moment of $6.2 \times 10^{-30}$ C·m, is in a uniform field of $10^6$ V/m. What is the greatest torque that the field exerts on it?
>>> soluzione
$M = pE = 6.2 \times 10^{-30} \times 10^6 = 6.2 \times 10^{-24}$ N·m, when the dipole is perpendicular to the field.
:::

::: esercizio The charge of the planet [avanzato]
If the field of clear air at the ground averages 150 V/m over the whole planet, what charge does the ground carry?
>>> soluzione
$Q = \varepsilon_0 E \cdot 4\pi R^2 \approx {{p12|1}} \times 10^5$ C, negative.
:::

::: esercizio The divergence [avanzato]
In a region the field is $\vec{E} = (b\,x,\ b\,y,\ b\,z)$, with $b = 100$ V/m². What is the charge density there?
>>> soluzione
$\nabla\cdot\vec{E} = 3b = 300$ V/m², and $\rho = \varepsilon_0 \times 300 \approx 2.7 \times 10^{-9}$ C/m³.
:::

::: esercizio The electron in air that breaks down [avanzato]
What force acts on an electron in a field of 1.6 MV/m, the breakdown field of the planet’s air? Compare it with its weight.
>>> soluzione
$F = eE \approx {{p14|1}} \times 10^{-13}$ N. The weight, $m_e g \approx 9 \times 10^{-30}$ N, is smaller by a factor of more than $10^{16}$.
:::

::: esercizio The two plates [avanzato]
Two large parallel plates carry charge densities of $+3$ and $-3$ nC/m². What is the field between the plates and outside them?
>>> soluzione
Each plate produces $\sigma/(2\varepsilon_0)$; between the plates the fields add up, $\sigma/\varepsilon_0 \approx 339$ V/m, and outside they cancel.
:::
