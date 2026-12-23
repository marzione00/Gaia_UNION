---
id: m07
titolo: The energy lies in the field
sottotitolo: Proof, in the shade of the Sanor rock chimneys, that the work of the field of a point charge depends only on the end points, that the field is the gradient of the potential, that the potential obeys the equations of Poisson and Laplace and that the energy of a charged sphere is all found in the field surrounding it
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:camini
concetti: work of the field and conservative force; potential of point charges; field as the gradient of the potential; energy of the capacitor; energy density of the electric field; equipotential surfaces
fonti: Book of the galaxy, chapter “Electric potential and energy”, paragraphs “Potential, conductors, capacitance and dielectrics”, “From the potential to the field” and “Energy stored in a capacitor”
---
## Beneath the chimneys {#camini}

The Sanor chimneys are columns of tuff as tall as houses, each capped by a boulder of harder basalt that has protected it from erosion. In the shade of one of them Nkechi Eze and Elisa Lombardi are waiting for the rover to finish cooling its batteries. Elisa has taken many formulas on trust: the potential $kQ/r$, the field as a gradient, the energy density $\frac12\varepsilon_0E^2$. Nkechi suggests proving them one after the other, starting from a single law, Coulomb’s.

## Work depends on the end points {#lavoro}

A charge $Q$ stands still at the origin, and a test charge $q$ moves from point A to point B along any path. The force is

$$\vec F = \frac{kqQ}{r^2}\,\hat r,$$

and the elementary work along a small displacement $\mathrm{d}\vec l$ is $\vec F \cdot \mathrm{d}\vec l$. Since the force is radial, only the radial component of the displacement counts: $\hat r \cdot \mathrm{d}\vec l = \mathrm{d}r$, the change in the distance from the origin. Therefore

$$W_{A \to B} = \int_A^B \frac{kqQ}{r^2}\,\mathrm{d}r = kqQ\left(\frac{1}{r_A} - \frac{1}{r_B}\right).$$

The result depends only on the distances $r_A$ and $r_B$, and the path has disappeared from the sum. Along a closed path $r_B = r_A$ and the work is zero.

A field produced by many charges at rest is the sum of the fields of the single charges, and the total work is the sum of the works; each work depends only on the end points, and so does their sum. The property holds for any static distribution. In local form it is written $\nabla \times \vec E = \vec 0$: the electrostatic field is irrotational.

## The potential of a charge {#potenziale}

Potential energy is defined up to a constant by $\Delta U = -W$. Setting $U = 0$ when the test charge is infinitely far away, that is $r_B \to \infty$ in the previous result, the potential energy at a distance $r$ is

$$U(r) = \frac{kqQ}{r}, \qquad V(r) = \frac{U}{q} = \frac{kQ}{r}.$$

For a set of point charges the potential is the sum of the potentials of the single charges, a sum of numbers without direction, simpler than the sum of vectors that the field requires.

The energy of a system of charges is obtained by bringing them one at a time from infinity. The first arrives free; the second requires the work $kq_1q_2/r_{12}$; the third must overcome the potential of the first two. In all

$$U = \sum_{i<j} \frac{k\,q_i q_j}{r_{ij}},$$

a sum extended to all the pairs, each counted once.

## The field as a gradient {#gradiente}

If the potential changes by $\mathrm{d}V$ for a displacement $\mathrm{d}\vec l$, the field has done on a unit charge the work $\vec E \cdot \mathrm{d}\vec l = -\mathrm{d}V$. On the other hand, for a function of three variables, $\mathrm{d}V = \nabla V \cdot \mathrm{d}\vec l$. The two expressions hold for every displacement, and therefore

$$\vec E = -\nabla V.$$

The check for the point charge is a good exercise in derivatives. With $r = \sqrt{x^2+y^2+z^2}$ we have $\partial r/\partial x = x/r$, and

$$-\frac{\partial}{\partial x}\left(\frac{kQ}{r}\right) = \frac{kQ}{r^2}\,\frac{x}{r},$$

with similar expressions for $y$ and $z$. The vector obtained has magnitude $kQ/r^2$ and radial direction: it is Coulomb’s field. A displacement along an equipotential surface has $\mathrm{d}V = 0$, so $\vec E \cdot \mathrm{d}\vec l = 0$: the field is perpendicular to the surface, as anticipated.

## The equations of Poisson and Laplace {#poisson}

Gauss’s law in local form links the divergence of the field to the charge density, $\nabla \cdot \vec E = \rho/\varepsilon_0$. Substituting $\vec E = -\nabla V$:

$$\nabla^2 V = \frac{\partial^2 V}{\partial x^2} + \frac{\partial^2 V}{\partial y^2} + \frac{\partial^2 V}{\partial z^2} = -\frac{\rho}{\varepsilon_0}.$$

This is Poisson’s equation. Where there are no charges it becomes Laplace’s equation, $\nabla^2 V = 0$, which has a remarkable consequence. The functions that satisfy it have at every point a value equal to the mean of the values over any small sphere centred on that point. A maximum or minimum point would have a value greater, or smaller, than all its neighbours, and this contradicts the property of the mean: in a region empty of charges the potential has maxima and minima only on the boundary. It follows that a charge cannot stay in stable equilibrium under the action of electrostatic forces alone, because that would need a minimum of its potential energy at a point of empty space. This is Earnshaw’s theorem, proved in 1842.

## The energy of a charged sphere {#sfera}

It remains to show that the energy of a charged system really can be attributed to the field. For the parallel-plate capacitor the result $u = \frac12\varepsilon_0E^2$ was immediate; it is worth checking it on a different case, a conducting sphere of radius $R$ with charge $Q$.

From the side of the charges, the energy is that of a capacitor with capacitance $C = R/k = 4\pi\varepsilon_0R$:

$$U = \frac{Q^2}{2C} = \frac{Q^2}{8\pi\varepsilon_0 R}.$$

From the side of the field, outside the sphere the field is $E = Q/(4\pi\varepsilon_0 r^2)$, while inside it is zero. A spherical shell of radius $r$ and thickness $\mathrm{d}r$ has volume $4\pi r^2\,\mathrm{d}r$ and contains the energy

$$\mathrm{d}U = \frac12\varepsilon_0\left(\frac{Q}{4\pi\varepsilon_0 r^2}\right)^2 4\pi r^2\,\mathrm{d}r = \frac{Q^2}{8\pi\varepsilon_0}\,\frac{\mathrm{d}r}{r^2}.$$

Adding up the shells from $R$ to infinity:

$$U = \frac{Q^2}{8\pi\varepsilon_0}\int_R^\infty \frac{\mathrm{d}r}{r^2} = \frac{Q^2}{8\pi\varepsilon_0 R}.$$

The two calculations give the same result. The energy of the spherical capacitor is distributed in the space around the sphere, with half of it enclosed between $R$ and $2R$.

## The coaxial cable {#coassiale}

The same method, from the field to the potential and from the potential to the capacitance, works for a coaxial cable: a wire of radius $a$ at the centre of a conducting sheath of radius $b$, separated by an insulator. With a charge $\lambda$ per unit length on the wire, Gauss’s law applied to a cylinder of radius $r$ gives the field between the two conductors,

$$E(r) = \frac{\lambda}{2\pi\varepsilon_r\varepsilon_0 r}.$$

The potential difference is obtained by integrating the field from $a$ to $b$:

$$V = \int_a^b \frac{\lambda}{2\pi\varepsilon_r\varepsilon_0 r}\,\mathrm{d}r = \frac{\lambda}{2\pi\varepsilon_r\varepsilon_0}\ln\frac{b}{a},$$

and the capacitance per unit length is the ratio between charge and voltage:

$$\frac{C}{L} = \frac{2\pi\varepsilon_r\varepsilon_0}{\ln(b/a)}.$$

With a polyethylene insulator, $\varepsilon_r \approx 2.3$, and a ratio of 3.5 between the radii, the result is about a hundred picofarads per metre, the value printed on the reels of the colony’s aerial cables. The capacitance depends on the ratio of the radii through a logarithm: to halve it that ratio must be squared.

::: esercizio The thicker cable [medio]
What is the capacitance per metre of a coaxial cable with the same insulator and a ratio of 12 between the radii?
>>> soluzione
$\ln 12 \approx 2.48$, about twice $\ln 3.5 \approx 1.25$: the capacitance goes down to about 51 pF/m.
:::

## An instructive divergence {#divergenza}

The result contains a warning. If the radius of the sphere tends to zero, the energy grows without limit: a truly point-like charge would have infinite energy in its own field. For the electron, which as far as we know is a point, the problem stays open in classical physics and is settled only in deeper theories. Setting the rest energy $m_ec^2$ equal to the expression $ke^2/R$, which up to a numerical factor is the electrostatic energy just computed, we obtain the so-called classical electron radius, about $2.8 \times 10^{-15}$ m, the scale below which classical electrostatics loses its meaning.

## Summary {#riassunto}

From Coulomb’s law it follows that the work on a test charge depends only on the initial and final distances, and by superposition this holds for every static distribution. The potential of a point charge is $kQ/r$, and the energy of a system of charges is the sum over all the pairs. The field is the gradient of the potential with its sign changed, perpendicular to the equipotential surfaces. Gauss’s law leads to Poisson’s equation and, where there are no charges, to Laplace’s, which forbids maxima and minima of the potential in empty space. The energy of a charged sphere coincides with the integral of the density $\frac12\varepsilon_0E^2$ over the external field.

## Check questions {#controllo}

::: esercizio Three charges in a triangle [medio]
Three charges of $+1$ µC are at the vertices of an equilateral triangle with sides of 10 cm. How much work was needed to bring them there from infinity?
>>> soluzione
Three pairs, each with $kq^2/r = 8.99 \times 10^9 \cdot 10^{-12}/0.10 \approx 0.090$ J: in all about 0.27 J.
:::

::: esercizio The potential along an axis [medio]
The potential in a region is $V(x) = 200 - 50x^2$ volts, with $x$ in metres. What is the field at $x = 2$ m?
>>> soluzione
$E_x = -\mathrm{d}V/\mathrm{d}x = 100x$ V/m, that is 200 V/m in the positive direction of the axis.
:::

::: esercizio Half the energy [avanzato]
Prove that half the energy of the field of a charged sphere of radius $R$ lies between $R$ and $2R$.
>>> soluzione
The integral of $\mathrm{d}r/r^2$ from $R$ to $2R$ is $1/R - 1/(2R) = 1/(2R)$, half the integral from $R$ to infinity, which is $1/R$.
:::
