---
id: m14
titolo: The border of rays
sottotitolo: Limits of the model, discussed in the dark tunnel of an abandoned mine by the light of a laser pointer and a head torch, on ray optics, which stops being valid when apertures become small, on the resolution limit of every instrument, on the colours of thin films, on the magnetism that classical physics cannot explain and on light that arrives in packets
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: interference and diffraction; reflection, refraction and Fermat's principle; electromagnetic waves; magnetic materials and magnetisation; Maxwell's equations
fonti: Book of the galaxy, chapter “Electromagnetic induction”, paragraphs “Geometrical optics: phase, eikonal and Fermat’s principle” and “Physical optics: interference, coherence and diffraction”, with the section “Resolution: why magnification does not create detail”
---
## The tunnel {#galleria}

The Tento mine was closed when the vein of copper ran out, and its main tunnel, dug through the rock, is now a dark, damp passage where water drips from the ceiling. Sindre Aune goes there with Tommaso Rizzi to recover old floodlight lenses, and takes advantage of the darkness to show him where ray optics, which governs the lens of the lighthouse, reaches its border.

## When apertures become small {#diffrazione}

Sindre points a green laser at a slit that he has made by bringing two razor blades together. As long as the slit is a few millimetres wide, on the wall at the far end there appears a sharp patch, as wide as the slit: the light goes in a straight line, as ray optics requires. When the slit is narrowed to a few tenths of a millimetre, the patch widens instead of shrinking, and at its sides there appear weaker patches separated by dark zones. This is diffraction.

Ray optics is the limit of waves when the wavelength is much smaller than every size involved. A wave that passes through an aperture of width $a$ spreads by an angle of the order of $\lambda/a$, and the first minimum of intensity appears where $a\sin\theta = \lambda$. With a slit of 0.1 mm and green light of 532 nm the spreading is about 5 milliradians: on a wall ten metres away the central patch is ten centimetres wide, much more than the slit. Fermat’s principle, which selects a single path, is an approximation that works when the neighbouring paths interfere constructively over a narrow zone; with small apertures that zone widens, and the light goes where the rays would not take it.

## The limit of every instrument {#risoluzione}

The same diffraction sets the finest detail that an optical instrument can distinguish. A circular objective of diameter $D$ turns every luminous point into a small patch, and two neighbouring points merge when their patches overlap. Rayleigh’s criterion puts the limit at the angular separation

$$\theta_R \approx 1.22\,\frac{\lambda}{D}.$$

For the human eye, with a pupil of three millimetres and light of 550 nm, $\theta_R$ is about $2.2 \times 10^{-4}$ rad, a little less than one minute of arc: at one kilometre, two lamps less than about twenty centimetres apart look like one. Magnifying the image is useless, because it magnifies the diffraction patches too: the only way of seeing more detail is to use a larger objective or a shorter wavelength. This is the reason why telescopes have mirrors of metres, and the most powerful microscopes use electrons instead of light.

## The colours of films {#pellicole}

In a puddle on the floor of the tunnel floats a patch of oil left by the old machinery, and in the light of the head torch it takes on bands of green, violet and yellow. Ray optics, which follows one ray reflected from the surface of the oil and one from the surface of the water beneath it, has nothing to say about those colours; to explain them waves are needed: the two reflections cover paths that differ by twice the thickness of the film, and if that difference is a whole number of wavelengths, allowing for the phase jumps at the reflections, the waves reinforce each other; if it is a half-integer number, they cancel. Each colour has its own wavelength, and each thickness reinforces different colours: the patch of oil is a map of its own thicknesses, measured in fractions of a micrometre. The same interference colours soap bubbles and the wings of some insects, and the anti-reflection coatings of the lighthouse lenses use films a quarter of a wavelength thick to cancel the reflection.

## When waves stop adding up {#nonlineare}

Sindre’s green laser hides another frontier. Inside the pointer there works a laser that emits infrared light at 1064 nanometres, and a crystal that turns it into green light at 532 nanometres, with twice the frequency. In an ordinary material the polarisation of the electrons is proportional to the field of the wave, and two waves pass through the material adding up without disturbing each other: it is the superposition principle on which interference and diffraction rest. With the extremely strong fields of a focused laser, in certain crystals the polarisation also contains terms proportional to the square of the field, which oscillate at twice the frequency and produce light of a new colour. Linear optics, that of lenses and gratings, is the weak-field limit; beyond it, light interacts with itself through matter.

::: esercizio Doubling [base]
What wavelength is obtained by doubling the frequency of a laser at 1550 nm?
>>> soluzione
The wavelength halves: 775 nm, in the deep red.
:::

## The magnetism that classical physics does not explain {#magnetismo}

Sindre picks up from the ground an old magnet from a motor. The whole theory of the path explains the field of a magnet with microscopic currents inside the atoms, and ferromagnets with the alignment of those currents. And yet classical physics, on its own, has no answer to two questions: why atoms have a magnetic moment, and why they line up. A theorem proved by Niels Bohr in 1911 and by Hendrika van Leeuwen in 1919 even shows that in a classical system of charges in thermal equilibrium the mean magnetisation is always zero. The magnetism of materials is a quantum effect: it arises from the spin of the electrons, an intrinsic magnetic moment that corresponds to no classical rotation, and from the exchange interaction, which lines up neighbouring spins in iron and can be explained only with the exclusion principle.

## When the theory is too perfect {#einstein}

Maxwell’s equations have a property that the physicists of the nineteenth century found irreconcilable with Newton’s mechanics: they predict for light a fixed speed $c$, without saying relative to what. Albert Einstein opened his article on relativity of 1905 with just such an example of induction: a magnet and a conductor in relative motion produce the same current, whether it is the magnet that moves or the conductor, and yet the theory of the time described the two cases in different ways. Special relativity showed that Maxwell’s equations were right, and that it was mechanics that had to change.

## Light in packets {#fotoni}

The last border concerns light itself. Sindre switches off the head torch and leaves on only a very sensitive detector, which when the light is extremely weak records separate clicks, one at a time. At very low intensities light arrives in packets of energy, photons, each with an energy proportional to the frequency. Maxwell’s wave describes light perfectly when the photons are very many; when they are few, the description has to become quantum. The next planet of the path, devoted to [photons](unit:physics-25), begins from here.

## Summary {#riassunto}

Ray optics is the limit of waves for wavelengths much smaller than the apertures; with small apertures diffraction widens beams by an angle of the order of $\lambda/a$. Diffraction sets the resolution limit of every instrument, $1.22\lambda/D$, which magnification does not overcome. The colours of thin films require the interference of waves. The magnetism of materials is a quantum effect, due to spin and to the exchange interaction; classical physics predicts zero magnetisation at equilibrium. Maxwell’s equations stay valid in relativity, which modifies mechanics; at extremely low intensities light reveals its packet nature.

## Check questions {#controllo}

::: esercizio The slit [base]
Light of 650 nm passes through a slit 0.20 mm wide. At what angle does the first minimum appear?
>>> soluzione
$\sin\theta = \lambda/a = 650 \times 10^{-9}/2.0 \times 10^{-4} = 3.25 \times 10^{-3}$, that is about 3.3 milliradians.
:::

::: esercizio The telescope [medio]
What is the smallest angular separation that a telescope 20 cm in diameter distinguishes at 550 nm, and to what distance between two lighthouses, 10 km away, does it correspond?
>>> soluzione
$\theta_R = 1.22 \cdot 550 \times 10^{-9}/0.20 \approx 3.4 \times 10^{-6}$ rad; at 10 km this corresponds to about 3.4 cm.
:::

::: esercizio The anti-reflection film [medio]
How thick must an anti-reflection layer of index 1.38 be to cancel the reflection of light of 550 nm?
>>> soluzione
A quarter of the wavelength in the layer: $550/(4 \cdot 1.38) \approx 100$ nm.
:::
