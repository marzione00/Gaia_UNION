---
id: m17
titolo: The words of the electric field
sottotitolo: Thirty terms of electrostatics, from the elementary charge to the curl, each with the meaning it has in these modules and, where it helps, with the misunderstanding people fall into most often between an electroscope and a field mill
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: electric charge and its conservation; quantisation of charge; conductors and insulators; charging by rubbing and by induction; Coulomb's law; superposition principle; electric field; field lines; electric dipole; flux of the electric field; Gauss's law; field of symmetric distributions; conductors in equilibrium and shielding; partial derivatives and gradient; divergence and curl; line integrals and integral theorems
fonti: Book of the galaxy, chapter “Charges and the electric field”, from the paragraph “From forces to the field: why a local theory is needed” to the paragraph “Line integrals, fluxes and integral theorems”, and glossary
---
## How the entries are ordered {#ordine}

The entries follow the path of the planet’s modules: charges and materials, force and field, Gauss’s law and conductors, and finally the mathematical tools. Akosua Boateng has collected them for the electricians of {{colonia}}, who must be able to tell a charge from a field before climbing a pylon.

## Charges {#cariche}

**Electric charge.** The property of particles responsible for electric forces, positive or negative; it is measured in coulombs.

**Elementary charge.** The charge of the proton, equal and opposite to that of the electron, $e = 1.602 \times 10^{-19}$ C. Every free charge observed is a whole multiple of it.

**Conservation of charge.** In every process the total charge of an isolated system stays the same. *Common misunderstanding:* thinking that rubbing creates charge; it separates it, by moving electrons from one body to another.

**Conductor.** A material in which some charges, usually electrons, move freely: metals, salt water, the human body.

**Insulator.** A material in which charges stay bound to the atoms: glass, plastic, resin, dry wood, air.

**Earthing.** The connection of a conductor to the ground, which acts as an enormous reservoir of charges and allows a body to discharge.

**Charging by friction.** The transfer of electrons between two different materials that rub against each other.

**Triboelectric series.** The list of materials arranged by their tendency to become positively or negatively charged when rubbed.

**Induction.** The separation of the charges of a conductor caused by a charged body nearby, without contact.

**Polarisation.** The deformation of the molecules of an insulator in a field, with negative and positive charges displaced in opposite directions. It explains why neutral bodies are attracted by charged ones.

## Force and field {#campo}

**Coulomb’s law.** The force between two point charges is proportional to the product of the charges and to the inverse of the square of the distance, $F = k|q_1q_2|/r^2$.

**Permittivity of free space.** The constant $\varepsilon_0 \approx 8.854 \times 10^{-12}$ C²/(N·m²), linked to $k$ by $k = 1/(4\pi\varepsilon_0)$.

**Relative permittivity.** The factor $\varepsilon_r$ by which an insulator reduces the force between charges immersed in it: about 80 for water.

**Superposition principle.** The field of several charges is the vector sum of the fields of each.

**Electric field.** The force per unit charge on a test charge, $\vec{E} = \vec{F}/q$, in N/C or V/m. *Common misunderstanding:* believing that the field depends on the test charge; it depends only on the sources.

**Field line.** A curve tangent to the field at every point, which starts from positive charges and ends on negative ones. *Common misunderstanding:* taking it for the path of a charge.

**Electric dipole.** A pair of equal and opposite charges close together, described by the moment $p = qd$; its distant field falls with the cube of the distance.

**Dielectric strength.** The greatest field that an insulator withstands before breaking down and conducting: about 3 MV/m for the air of Earth.

## Gauss and conductors {#gauss}

**Flux.** The product of the area of a surface and the component of the field perpendicular to it, added up over the whole surface.

**Gauss’s law.** The flux of the field through a closed surface is equal to the enclosed charge divided by $\varepsilon_0$.

**Solid angle.** The area cut by a cone on a sphere centred on its vertex, divided by the square of the radius; the whole of space is $4\pi$ steradians.

**Charge density.** The charge per unit volume, $\rho$, surface area, $\sigma$, or length, $\lambda$.

**Conductor in equilibrium.** A conductor in which the charges are at rest: the field in the material is zero, the charge lies on the surface and the external field is perpendicular to it, of magnitude $\sigma/\varepsilon_0$.

**Faraday cage.** A conducting enclosure that shields its interior from external electric fields. *Common misunderstanding:* thinking that it also shields from charges placed inside; those produce a field in the cavity.

**Effect of points.** The crowding of charge on the most curved parts of a conductor, where the field becomes stronger and can ionise the air.

## The mathematical tools {#matematica}

**Partial derivative.** The derivative of a function of several variables with respect to only one of them, keeping the others fixed.

**Gradient.** The vector of the partial derivatives of a function; it points in the direction in which the function grows fastest.

**Divergence.** The quantity $\nabla\cdot\vec{E}$, the sum of the partial derivatives of the components; it measures how much a field springs from a point. For the electric field it is $\rho/\varepsilon_0$.

**Curl.** The vector $\nabla\times\vec{E}$ that measures how much a field turns around a point; for the electrostatic field it is zero.

**Integral theorems.** The divergence theorem links the flux through a closed surface to the integral of the divergence over the volume; Stokes’s theorem links the line integral along a closed path to the flux of the curl.

## To check the entries {#verifica}

::: esercizio Field or force [base]
A test charge of 2 nC feels a force of 6 µN. If it is replaced with a charge of 4 nC at the same point, how do the force and the field change?
>>> soluzione
The field stays $6 \times 10^{-6}/2 \times 10^{-9} = 3000$ N/C; the force doubles, to 12 µN.
:::

::: esercizio The cage and the charge [base]
A Faraday cage protects from external fields. What happens, inside the cage, if a charge is hung in it?
>>> soluzione
In the cavity there is the field of the charge, and on the inner wall of the cage an opposite charge is induced, which closes the field lines.
:::
