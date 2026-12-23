---
id: m03
titolo: The cage of the outpost
sottotitolo: Field chapter at the outpost at the head of the fjord, where the most delicate instruments live inside a cage of metal mesh, on the flux of the electric field, on Gauss’s law, on the fields of a charged sphere, wire and plane, on conductors in equilibrium and on shielding, and on the local form of the laws of the field written with the divergence and the curl
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: flux of the electric field; Gauss's law; field of symmetric distributions; conductors in equilibrium and shielding; divergence and curl; line integrals and integral theorems
fonti: Book of the galaxy, chapter “Charges and the electric field”, paragraphs “Electric charge, force and field”, “Several variables: partial derivatives, gradient, divergence and curl” and “Line integrals, fluxes and integral theorems”
c-es: 8.99e9*1e-6/0.1^2
c-el: 1e-6/(2*pi*8.854e-12*0.5)
c-ep: 1e-6/(2*8.854e-12)
c-ec: 1e-6/8.854e-12
---
## The cage {#gabbia}

The Excubitorium Pamo stands at the head of the fjord, half a day by boat from {{colonia}}, where the colony studies the sea currents and the auroras. Its most delicate instruments, the detectors and the recorders, are kept inside a kind of cupboard made of fine metal mesh, connected to earth with a copper cable. Akosua Boateng takes Nicola Barbieri there for an inspection, and explains to him that the mesh is a Faraday cage: inside it, the electric fields from outside do not arrive.

Nicola finds it incredible: a mesh full of holes that stops the field? To understand it we have to introduce flux, and the law that, more than any other, describes the geometry of the electric field.

## Flux {#flusso}

Let us imagine a small flat surface of area $A$ in a uniform field $\vec{E}$. The [flux](unit:physics-21#s-7-2) of the field through the surface is the product of the area and the component of the field perpendicular to it:

$$\Phi = E\,A\cos\theta,$$

where $\theta$ is the angle between the field and the perpendicular to the surface. The flux counts, in a certain sense, how many field lines pass through the surface: it is greatest when the field crosses it head on, zero when the field runs parallel to it. For a curved surface, or a non-uniform field, we divide the surface into small pieces and add up the fluxes, that is we compute a surface integral.

For a closed surface, which encloses a volume, the outgoing flux is counted as positive and the incoming flux as negative. The net flux through a closed surface measures how many lines begin, or end, inside it.

## Gauss’s law {#gauss}

In 1835 the mathematician Carl Friedrich Gauss wrote a law that links the flux through a closed surface to the charge it contains. The flux of the electric field through any closed surface is equal to the total charge enclosed, divided by $\varepsilon_0$:

$$\oint \vec{E}\cdot d\vec{A} = \frac{Q_\text{int}}{\varepsilon_0}.$$

Charges outside the surface give zero net flux: their lines enter on one side and leave on the other. The law does not depend on the shape of the surface, and the proof module derives it from Coulomb’s law. It contains the same physics, but expresses it in a form that makes it easy to compute the field when there is a symmetry.

## Three symmetrical fields {#simmetrie}

For a sphere with a charge $Q$ distributed uniformly, over the surface or through the whole volume, symmetry says that the field outside is radial and has the same magnitude at all points at the same distance from the centre. Choosing as our surface a sphere of radius $r$, Gauss’s law gives $E \cdot 4\pi r^2 = Q/\varepsilon_0$, that is

$$E = \frac{Q}{4\pi\varepsilon_0 r^2}:$$

outside the sphere the field is the same as that of a point charge at the centre. On the surface of a sphere ten centimetres in radius with one microcoulomb, the field is about {{es|0}} V/m.

For a very long wire with a charge $\lambda$ per metre, the suitable surface is a coaxial cylinder, and the field turns out to be $E = \lambda/(2\pi\varepsilon_0 r)$: it falls as the inverse of the distance. Half a metre from a wire with one microcoulomb per metre, it is about {{el|0}} V/m.

For an infinite plane with a charge $\sigma$ per square metre, the suitable surface is a small box that crosses it, and the field turns out to be $E = \sigma/(2\varepsilon_0)$ on both sides, independent of the distance. With one microcoulomb per square metre it is about {{ep|0}} V/m. Two parallel planes with opposite charges produce between them a field twice as large, $\sigma/\varepsilon_0$, and almost none outside.

## Conductors in equilibrium {#conduttori}

In a conductor the free electrons move under the action of any field. If there were a field inside the conductor, the electrons would shift, and the conductor would not be in equilibrium. In equilibrium, then, the field inside the material of a conductor is zero.

Three consequences follow from Gauss’s law. A closed surface drawn inside the material has zero flux and encloses zero charge: the net charge of a conductor lies entirely on its surface. The field just outside the surface is perpendicular to it, otherwise its parallel component would move the charges on the surface. And its magnitude is $\sigma/\varepsilon_0$, where $\sigma$ is the local charge density: a conductor with a charge of one microcoulomb per square metre has a field of about {{ec|0}} V/m just outside it.

## Shielding {#schermatura}

Now the cage can be explained. If a hollow conductor is immersed in an external field, its charges rearrange themselves on the outer surface so as to cancel the field inside the material. If there are no charges in the cavity, Gauss’s law and the absence of field in the metal imply that the field is zero in the cavity too. Instruments inside a metal enclosure are protected from external electric fields.

A mesh works almost as well as a sheet, provided the openings are small compared with the distances involved: the charges rearrange themselves on the wires, and the field that leaks through the holes dies out within a distance comparable to the size of the openings. The cage at the outpost has openings of a few millimetres, and it protects the instruments from the fields of the auroras and from the static discharges of the settlers. The principle is the same by which a car or an aeroplane protects the people inside from lightning, as another module shows.

## Points {#punte}

Akosua shows Nicola a detail of the aerial on the roof of the outpost: a thin metal rod ending in a sharp point, connected to earth. On a conductor in equilibrium the charge is distributed unevenly, and it crowds together where the surface is most curved, on points and edges. A thin point concentrates the charge in a minute space. There the charge density is higher, and with it the field just outside the surface, which is $\sigma/\varepsilon_0$.

The reason can be understood with two conducting spheres of different radii, connected by a thin wire. The two spheres must be in the same electrical state, and the calculation, which the module on potential will carry out in full, shows that their charges are proportional to their radii. The charge density, that is the charge divided by the surface area, is then inversely proportional to the radius: the small sphere has a stronger field.

Near a point the field can become so strong that it tears electrons from the molecules of the air and makes it a conductor: the point loses charge slowly, with a faint glow and a slight crackling. It is the sailors’ St Elmo’s fire, and it is the principle of Franklin’s lightning rod: a point connected to earth concentrates the field around itself and, if the lightning does come, offers it a safe road to the ground.

## The law in local form {#locale}

Gauss’s law concerns finite surfaces and volumes. To write it point by point, the book of the galaxy introduces a mathematical operator, the divergence, which measures how much a field “comes out” of a point. In Cartesian coordinates it is the sum of three partial derivatives:

$$\nabla\cdot\vec{E} = \frac{\partial E_x}{\partial x} + \frac{\partial E_y}{\partial y} + \frac{\partial E_z}{\partial z}.$$

The divergence theorem says that the integral of the divergence over a volume is equal to the flux leaving its surface. Applying it to Gauss’s law for a very small volume gives its local form:

$$\nabla\cdot\vec{E} = \frac{\rho}{\varepsilon_0},$$

where $\rho$ is the charge density: field lines begin only where there is charge. A second operator, the curl, measures how much a field “turns” around a point; for the electrostatic field it is zero everywhere, and this means that the line integral of the field along a closed path is zero. It is the property that allows us to define the electric potential, the subject of later modules.

## Summary {#riassunto}

The flux of the electric field through a surface measures how many lines cross it; for a closed surface, Gauss’s law sets it equal to the enclosed charge divided by $\varepsilon_0$. With symmetry, the law gives at once the fields of a charged sphere, equal outside to that of a point charge, of a wire, which falls as $1/r$, and of a plane, which is uniform. In a conductor in equilibrium the internal field is zero, the charge lies on the surface and the external field is perpendicular, of magnitude $\sigma/\varepsilon_0$; an empty cavity in a conductor is shielded from external fields, and a fine mesh does the same. In local form Gauss’s law is written with the divergence, $\nabla\cdot\vec{E} = \rho/\varepsilon_0$, and the electrostatic field has zero curl.

## Check questions {#controllo}

::: esercizio The flux of the charge [base]
A closed surface encloses a charge of 2 nC. What is the flux of the field through it? Does it change if the surface gets larger?
>>> soluzione
$\Phi = Q/\varepsilon_0 = 2 \times 10^{-9}/8.854 \times 10^{-12} \approx 226$ V·m. It stays the same for any surface that encloses the same charge.
:::

::: esercizio The hollow sphere [medio]
A hollow metal sphere, 20 cm in radius, carries a charge of 5 nC. What is the field at its centre? And 40 cm from the centre?
>>> soluzione
At the centre, inside the empty cavity, the field is zero. At 40 cm it is $kQ/r^2 = 8.99 \times 10^9 \times 5 \times 10^{-9}/0.16 \approx 281$ V/m.
:::

::: esercizio The wire and the distance [medio]
At 10 cm from a very long charged wire the field is 3000 V/m. What is it at 30 cm?
>>> soluzione
The field of a wire falls as $1/r$: $3000/3 = 1000$ V/m.
:::

::: esercizio Zero divergence [avanzato]
In an empty region the electric field is $\vec{E} = (a\,x,\ -a\,y,\ 0)$, with $a$ constant. Is there any charge in that region?
>>> soluzione
$\nabla\cdot\vec{E} = a - a + 0 = 0$: the charge density is zero, and the field is compatible with an empty region.
:::
