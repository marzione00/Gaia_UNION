---
id: m17
titolo: The words of potential
sottotitolo: Thirty terms of electric potential and energy, from the conservative force to the displacement field, each with the meaning it has in these modules and, where it helps, with the misunderstanding people fall into most often between a capacitor bank and a lightning rod
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: work of the field and conservative force; electric potential energy; potential and potential difference; potential of point charges; equipotential surfaces; field as the gradient of the potential; electronvolt; conductors in equilibrium and the power of points; capacity; parallel-plate capacitor; capacitors in series and in parallel; energy of the capacitor; energy density of the electric field; dielectrics and dielectric constant; polarisation and displacement field; dielectric strength and discharge in gases
fonti: Book of the galaxy, chapter “Electric potential and energy”, from the paragraph “Potential, conductors, capacitance and dielectrics” to the paragraph “Energy stored in a capacitor”, and glossary
---
## How the entries are ordered {#ordine}

The entries follow the path of the planet’s modules: work and potential, equipotential surfaces and the gradient, conductors and discharges, capacitors, dielectrics. Nkechi Eze has collected them for the technicians who work on the installations of {{colonia}}, where confusing a voltage with an energy can cost dear.

## Work and potential {#potenziale}

**Conservative force.** A force whose work between two points depends only on the ends of the path; along a closed path its work is zero. The electrostatic force and weight are conservative.

**Electric potential energy.** The energy a charge has because of its position in a field; it changes by the opposite of the work done by the field. For two point charges it is $kq_1q_2/r$.

**Electric potential.** Potential energy per unit charge, $V = U/q$, a quantity that depends only on the point and on the charges that produce the field. For a point charge it is $kQ/r$.

**Potential difference.** The difference between the potentials of two points, also called voltage; multiplied by a charge it gives the energy that the charge exchanges with the field in passing from one point to the other. *Common misunderstanding:* believing that a high voltage is dangerous in itself; the harm also depends on the charge and the energy available.

**Volt.** The unit of potential and voltage: one joule per coulomb.

**Electronvolt.** The energy that an elementary charge acquires in crossing a potential difference of one volt, $1.602 \times 10^{-19}$ J. *Common misunderstanding:* taking it for a unit of voltage; it measures an energy.

**Reference of the potential.** The point to which zero potential is assigned, usually infinity for isolated charges and the ground for installations. Only differences count.

## Surfaces and gradient {#superfici}

**Equipotential surface.** The set of points at the same potential. The field is perpendicular to it at every point, and moving a charge along it requires zero work.

**Gradient.** The vector that shows the direction in which a quantity grows fastest, with a magnitude equal to the rate of growth. The electric field is the gradient of the potential with its sign changed, $\vec E = -\nabla V$.

**Poisson’s equation.** The relation $\nabla^2V = -\rho/\varepsilon_0$ between the potential and the charge density, a consequence of Gauss’s law.

**Laplace’s equation.** Poisson’s equation in regions without charges, $\nabla^2V = 0$. It forbids the potential to have maxima and minima in empty space.

## Conductors and discharges {#scariche}

**Conductor in equilibrium.** A conductor whose free charges are at rest: the field inside is zero, the whole conductor is at the same potential and the net charge lies on the surface.

**Power of points.** The concentration of the field and of the charge density where the surface of a conductor is most curved. *Common misunderstanding:* thinking that the points of a lightning rod discharge the clouds; they offer the lightning a preferred path to earth.

**Corona effect.** The ionisation of the air near a point or a thin wire, where the field exceeds the dielectric strength of the gas; it produces a violet glow and a slow loss of charge.

**Dielectric strength.** The greatest field that an insulator withstands before it is punctured; about 3 MV/m for the air of Earth, about seven times as much in the air of the planet.

**Paschen’s law.** The rule by which, in a uniform field, the discharge voltage of a gas depends on the product of its density and the distance between the electrodes. At very high pressures the dielectric strength grows less than expected.

**Step voltage.** The potential difference between the two feet of a person near the point where a current enters the ground.

**Earthing.** The connection of a metal part to the ground, which keeps it at the potential of the reference and offers fault currents a safe path.

## Capacitors {#condensatori}

**Capacitance.** The ratio between the charge of a conductor, or of one plate of a capacitor, and its potential, $C = Q/V$.

**Farad.** The unit of capacitance, one coulomb per volt; an enormous unit, and common capacitances are measured in microfarads and nanofarads.

**Capacitor.** A pair of conductors, the plates, separated by an insulator. *Common misunderstanding:* saying that it stores charge; its net charge is zero, and what it stores is energy.

**Parallel-plate capacitor.** Two parallel plates of area $A$ at a distance $d$, with capacitance $\varepsilon_r\varepsilon_0A/d$ if the fringe fields are negligible.

**Connection in series.** Capacitors connected one after the other: they carry the same charge, the voltages add up, and the inverses of the capacitances add up.

**Connection in parallel.** Capacitors with the corresponding plates joined: they have the same voltage, and the capacitances add up.

**Energy of the capacitor.** The work needed to charge it, $\frac12CV^2$; the factor of one half comes from the voltage growing during charging.

**Energy density of the field.** The energy per unit volume associated with an electric field, $\frac12\varepsilon_0E^2$ in a vacuum.

## Dielectrics {#dielettrici}

**Dielectric.** An insulator placed in an electric field, considered for the way in which it is polarised.

**Relative permittivity.** The factor $\varepsilon_r$ by which a dielectric multiplies the capacitance of a capacitor compared with a vacuum; about 1 for air, between 2 and 4 for plastics, about 80 for water at room temperature. *Common misunderstanding:* regarding it as an absolute constant; it depends on the temperature, on the frequency of the field and, in some materials, on the field itself.

**Polarisation.** The electric dipole moment per unit volume of a dielectric, produced by the deformation or the orientation of its molecules.

**Displacement field.** The field $\vec D = \varepsilon_0\vec E + \vec P$, whose flux through a closed surface depends only on the free charges enclosed.

## To check the entries {#verifica}

::: esercizio Voltage and energy [base]
An electron and a helium nucleus, with charge $+2e$, cross the same potential difference of 500 V. What energy does each acquire, in electronvolts?
>>> soluzione
The electron 500 eV, the helium nucleus 1000 eV: the energy is the product of the charge and the voltage.
:::

::: esercizio Series and parallel [base]
Two capacitors of 4 µF: what is the equivalent capacitance in series and in parallel?
>>> soluzione
In series 2 µF, in parallel 8 µF.
:::
