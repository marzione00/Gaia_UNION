---
id: m10
titolo: The scanner of the tunnels
sottotitolo: Instrument described in the Sepa mine, where a laser scanner measures the tunnels dug in the permafrost by counting the time its pulses take to go and come back, to understand how a laser produces its light by stimulated emission and population inversion, why the beam is so narrow and monochromatic and why the instrument works at a wavelength that the eye does not see
tipo: strumento
livello: applica
minuti: 35
luogo: sito:miniera
concetti: atomic spectra and energy levels; energy and momentum of the photon; bands in solids and quantum technologies
fonti: Book of the galaxy, chapter “Photons and quantised energy”, paragraphs “Three dimensions, angular momentum and atoms” and “Molecules, solids, technologies and the classical limit”
c-kt: 8.617e-5*T
c-ex: 1.17/(8.617e-5*T)
---
## The scanner {#scanner}

The Sepa mine extracts water ice and salts from the frozen subsoil a few kilometres from {{colonia}}. Its tunnels are slowly deformed, because the permafrost flows under its own weight like a glacier, and every month Hye-jin Yoon’s team measures them with a laser scanner. The instrument is a cylinder mounted on a tripod: a rotating head throws pulses of infrared light in all directions, hundreds of thousands a second, and for each one measures the distance of the wall that reflected it. In a few minutes it produces a cloud of millions of points that reproduces the tunnel with a precision of a few millimetres. By comparing the clouds of different months, Hye-jin sees how much the roof has sunk and where the walls are closing in.

## The time of flight {#volo}

For each pulse the scanner measures the time $\Delta t$ between the departure and the return of the reflected light. The light covers the distance twice, and so

$$d = \frac{c\,\Delta t}{2}.$$

A wall 15 metres away sends the pulse back after a hundred nanoseconds. An error of one nanosecond in the time corresponds to fifteen centimetres in the distance, and to get down to a millimetre the instrument has to measure intervals of a few picoseconds. It succeeds by analysing the shape of the returning pulse and averaging over many pulses or, in other models, by comparing the phase of a modulated beam with that of the returning beam.

## Three ways of interacting with light {#interazioni}

An atom with two energy levels, separated by $\Delta E$, can interact with light in three ways. In absorption a photon of energy $\Delta E$ takes the atom from the low level to the high one. In spontaneous emission the excited atom comes back down on its own, after a random time, and emits a photon in any direction. In stimulated emission, predicted by Einstein in 1917, a photon of energy $\Delta E$ passing near the excited atom induces it to come down and to emit a second photon identical to the first, with the same frequency, the same direction and the same phase.

Stimulated emission is the heart of the laser, whose name is an acronym for light amplification by stimulated emission of radiation: one photon produces two, two produce four, and the light grows like an avalanche while keeping a single frequency and a single direction.

## Population inversion {#inversione}

The avalanche starts only if the atoms in the high level are more numerous than those in the low level, because otherwise photons are absorbed more often than they stimulate emissions. At thermal equilibrium the opposite happens. The ratio between the populations of the two levels is given by the Boltzmann factor,

$$\frac{N_2}{N_1} = e^{-\Delta E/kT}.$$

At the mean temperature of the planet $kT$ is about {{kt|4}} eV. For the 1.17 eV transition of neodymium lasers the exponent is about {{ex|0}}, and the ratio is of the order of $10^{-26}$: in practice no atom is in the high level. To obtain more atoms up than down, the situation called population inversion, energy has to be pumped into the material from outside, with lamps, with other lasers or with an electric current.

## The four levels {#livelli}

With only two levels inversion is impossible: the pumping light, when the populations become equal, is emitted by stimulation as much as it is absorbed. Lasers use materials with more levels. In the neodymium-doped garnet crystal, much used in measuring instruments, the pumping light at about 808 nanometres takes the ions to a high level, from which they come down rapidly, without emitting light, to an intermediate level that lives for a long time. The laser transition leads from this level to a fourth level, just above the ground state, which empties at once. The arrival level is therefore almost always empty, and a small population in the intermediate level is enough to have inversion. The photon emitted has a wavelength of 1064 nanometres, in the infrared.

The mine’s scanner uses instead a laser diode, a junction of semiconductors in which the current brings electrons into the conduction band and holes into the valence band of the same thin region: inversion is achieved between two bands instead of between two atomic levels.

## The cavity {#cavita}

The amplifying material stands between two mirrors, one of which lets out a small fraction of the light. The photons travelling along the axis bounce back and forth, pass through the material many times and are amplified at each passage; those that leave in other directions go out through the sides and are lost. Like organ pipes, the cavity permits only the waves that fit in it with a whole number of half-wavelengths, and this narrows the range of frequencies emitted even further.

## The properties of the beam {#fascio}

The result is a beam of almost monochromatic light, with its waves in phase over long distances, and almost parallel. Its angular spread is limited by diffraction to about $\lambda/D$, where $D$ is the diameter of the outlet: a beam of 1.5 micrometres leaving a lens of two centimetres widens by about 75 microradians, that is by less than a centimetre every hundred metres. This is why a laser of a few milliwatts concentrates on one point of the wall more light than a much more powerful lamp would bring there.

## The miners’ eyes {#occhi}

The Sepa scanner works at about 1550 nanometres, and the choice concerns safety. Visible light and the near infrared pass through the eye and are focused on the retina, where a laser beam concentrated in a minute point can burn the cells. At 1550 nanometres the water of the cornea and of the lens absorbs the radiation before it reaches the retina, and the safety limits allow much higher powers. The miners can work around the scanner while it is on without special glasses, provided that nobody looks at the rotating head through binoculars.

## Summary {#riassunto}

A laser scanner measures the distance of a wall from the time its pulses take to go and come back, $d = c\Delta t/2$, and to get down to a millimetre it has to measure times of a few picoseconds. The laser produces light by stimulated emission, in which a photon induces an excited atom to emit a second, identical one. The avalanche requires a population inversion, impossible at thermal equilibrium, which is obtained by pumping energy into materials with four levels or into the junctions of laser diodes. The cavity between two mirrors selects direction and frequency. The beam is almost monochromatic, coherent and barely divergent. At 1550 nanometres the light is absorbed before the retina, and the instrument is safe for the eyes.

## Check questions {#controllo}

::: esercizio The long tunnel [base]
After how long does the pulse reflected from the end of a tunnel 600 m long come back?
>>> soluzione
$\Delta t = 2d/c = 1200/(3 \times 10^{8}) = 4\ \mu$s.
:::

::: esercizio The neodymium photon [base]
Check that a photon of 1064 nm has an energy of about 1.17 eV.
>>> soluzione
$E = 1240/1064 \approx 1.17$ eV.
:::

::: esercizio The millimetre [medio]
What time resolution is needed to distinguish two distances that differ by one millimetre?
>>> soluzione
$\Delta t = 2\,\Delta d/c = 2 \times 10^{-3}/(3 \times 10^{8}) \approx 6.7$ ps.
:::

::: esercizio The spot on the wall [medio]
How wide, at 80 m, is the spot of a beam that starts 2 cm wide and diverges by 75 microradians?
>>> soluzione
The widening is $80 \times 75 \times 10^{-6} = 6$ mm, and the spot is about 2.6 cm wide.
:::

::: esercizio The laser at room temperature [avanzato]
Calculate the ratio $N_2/N_1$ for the 1.17 eV transition at 300 K, and explain why even an extremely hot furnace would not give an inversion.
>>> soluzione
$kT = 0.0259$ eV, the exponent is about 45 and the ratio about $10^{-20}$. The Boltzmann factor stays less than one at any temperature, so at equilibrium the high level is always less populated than the low one.
:::
