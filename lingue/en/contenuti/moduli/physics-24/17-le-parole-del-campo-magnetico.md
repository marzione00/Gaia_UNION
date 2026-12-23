---
id: m17
titolo: The words of the magnetic field
sottotitolo: Thirty terms of magnetism, induction and light, from the magnetic field to polarisation, each with the meaning it has in these modules and, where it helps, with the misunderstanding people fall into most often between a turbine on the river and the lens of a lighthouse
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: magnetic field and Lorentz force; motion of charges in a magnetic field; magnetic forces on currents; sources of the field and Ampère's law; magnetic materials and magnetisation; magnetic flux and Faraday's law; Lenz's law and eddy currents; self-inductance and transformers; generators and alternating current; displacement current; Maxwell's equations; electromagnetic waves; energy and Poynting vector; reflection, refraction and Fermat's principle; interference and diffraction; polarisation
fonti: Book of the galaxy, chapter “Electromagnetic induction”, from the paragraph “Magnetism, the Lorentz force and the sources of the field” to the paragraph “Physical optics: interference, coherence and diffraction”, annotated formulary and glossary
---
## How the entries are ordered {#ordine}

The entries follow the path of the planet’s modules: the magnetic field and its sources, induction, Maxwell’s equations and waves, light. Thandiwe Mokoena has collected them for the new technicians of the power station of {{colonia}}, who must be able to tell a flux from a field before touching a transformer.

## The magnetic field {#campo}

**Magnetic field.** The vector field $\vec B$ produced by currents and magnets, which acts on charges in motion; its lines always close on themselves.

**Tesla.** The unit of the magnetic field. The field of the planet is tens of microtesla, that of a neodymium magnet a few tenths of a tesla.

**Lorentz force.** The force $q(\vec E + \vec v \times \vec B)$ that the fields exert on a charge. *Common misunderstanding:* thinking that the magnetic part can speed up a charge; being perpendicular to the velocity, it changes only its direction and does no work.

**Magnetic field lines.** The curves tangent to the field at every point, which leave the north pole of a magnet and enter the south pole; the absence of isolated poles means that they are always closed.

**Ampère’s law.** The relation between the circulation of the magnetic field along a closed path and the current that passes through it, $\oint\vec B \cdot \mathrm{d}\vec l = \mu_0 I$ in a steady state.

**Permeability of free space.** The constant $\mu_0 \approx 4\pi \times 10^{-7}$ T·m/A that sets the strength of the field produced by a current.

**Solenoid.** A long, regular coil, inside which the field is almost uniform and equal to $\mu_0nI$, with $n$ turns per metre; outside, the field is weak.

**Ferromagnetism.** The property of iron, nickel and cobalt of becoming strongly magnetised, because the magnetic moments of their atoms line up in domains.

**Magnetisation.** The magnetic moment per unit volume of a material, which adds its field to that of the external currents.

## Induction {#induzione}

**Magnetic flux.** The product of the field and the area crossed, $BA\cos\theta$ for a flat surface; it measures how many field lines pass through the surface.

**Weber.** The unit of magnetic flux, one tesla times one square metre. A change of one weber per second induces one volt in a loop.

**Faraday’s law.** The electromotive force induced in a circuit is the opposite of the rate of change of the flux linkage, $\mathcal{E} = -\mathrm{d}\Phi/\mathrm{d}t$.

**Lenz’s law.** The induced current circulates so as to oppose the change of flux that produces it. *Common misunderstanding:* saying that it opposes the flux; if the flux falls, the induced current sustains it.

**Motional electromotive force.** The electromotive force $BLv$ that appears in a conductor moving in a magnetic field, due to the Lorentz force on its charges.

**Eddy currents.** The currents induced inside a block of metal by a varying field; they heat the cores of transformers and brake the discs of electromagnetic brakes.

**Inductance.** The ratio $L$ between the flux linkage of a coil and the current that produces it; it measures the opposition of the coil to changes in its current.

**Transformer.** Two coils on the same iron core, in which an alternating voltage applied to one induces another in the ratio of the numbers of turns. *Common misunderstanding:* expecting it to work with direct current; without a change of flux, the secondary stays silent.

**Root mean square value.** For a sinusoidal alternating voltage, the amplitude divided by $\sqrt2$: the direct voltage that would dissipate the same average power in a resistor.

## Maxwell and waves {#maxwell}

**Displacement current.** The term $\varepsilon_0\,\mathrm{d}\Phi_E/\mathrm{d}t$ that Maxwell added to Ampère’s law: a varying electric field produces a magnetic field.

**Maxwell’s equations.** The four laws, those of Gauss for the two fields, of Faraday and of Ampère and Maxwell, which with the Lorentz force describe the whole of classical electromagnetism.

**Electromagnetic wave.** An oscillation of the electric and magnetic fields, perpendicular to each other and to the direction of propagation, which in a vacuum travels at the speed $c = 1/\sqrt{\mu_0\varepsilon_0}$.

**Electromagnetic spectrum.** The set of electromagnetic waves arranged by frequency: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays.

**Poynting vector.** The vector $\vec E \times \vec B/\mu_0$, which gives the flow of energy of an electromagnetic field per unit area and time.

**Radiation pressure.** The push that a wave exerts on the surface that absorbs it, equal to the intensity divided by $c$; twice that if the surface reflects it.

## Light {#luce}

**Refractive index.** The ratio between the speed of light in a vacuum and that in a medium; about 1.33 for water, 1.5 for glass.

**Snell’s law.** The law of refraction, $n_1\sin\theta_1 = n_2\sin\theta_2$.

**Fermat’s principle.** Between two points light follows the path of stationary time; from it come the laws of reflection and refraction.

**Total reflection.** The complete reflection of light passing towards a medium of lower index at an angle greater than the critical angle, $\arcsin(n_2/n_1)$.

**Diffraction.** The spreading of a wave that passes through an aperture or goes round an obstacle of a size comparable to the wavelength; in a grating it produces preferred directions given by $d\sin\theta = m\lambda$.

**Polarisation.** The direction in which the electric field of a wave oscillates. Light reflected from water is horizontally polarised, completely so at Brewster’s angle.

## To check the entries {#verifica}

::: esercizio The flux that falls [base]
In a loop the flux falls from 0.040 Wb to zero in 0.020 s. What average electromotive force is induced?
>>> soluzione
$\mathcal{E} = 0.040/0.020 = 2.0$ V.
:::

::: esercizio The root mean square value [base]
An alternating voltage has an amplitude of 325 V. What is its root mean square value?
>>> soluzione
$325/\sqrt2 \approx 230$ V.
:::
