---
id: m14
titolo: Where fringes stop
sottotitolo: Limits discussed in the abandoned tunnels of the Marsol mine, where the first settlers tried an interferometer a hundred metres long to measure the deformations of the rock, to understand when fringes disappear, what noise remains even in a perfect interferometer, why a single fringe does not say how long a distance is and what changes when one works in a vacuum
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: coherence; superposition and phase; Michelson interferometer; length measurements with light; gravitational waves
fonti: Book of the galaxy, chapter “Interference and interferometers”, paragraphs “Phase, path and coherence”, “The Michelson interferometer” and “Gravitational waves: LIGO and Virgo”
c-nph: 1*1.064e-6/(6.626e-34*3e8)*1e-3/1e15
c-dphi: 1/sqrt(nph*1e15)*1e9
c-dx: 1/sqrt(nph*1e15)*1.064e-6/(4*pi)*1e15
---
## The Marsol tunnels {#gallerie}

The Marsol mine was closed when the seam ran out, and its deep tunnels, dug in compact rock, are the quietest place around {{colonia}}. The first settlers installed there an interferometer with an arm of a hundred metres, to measure the deformations of the rock produced by the tides of the star and of the moon. The instrument worked, but its logs are also a catalogue of the ways in which an interferometer stops working. This module goes through them, because the limits of fringes explain a great deal about the choices made in larger instruments.

## The first limit: coherence {#coerenza}

Fringes are seen only if the two waves that overlap have a stable phase relation, and this happens if the path difference is smaller than the coherence length of the source. A source that emits a range of wavelengths $\Delta\lambda$ around $\lambda$ has a coherence length of the order of

$$\ell_c \approx \frac{\lambda^2}{\Delta\lambda}.$$

For white light, with $\lambda \approx 550$ nm and $\Delta\lambda \approx 300$ nm, the coherence length is about one micrometre, and the coloured fringes appear only around zero path difference. A red light-emitting diode, with a band of about twenty nanometres, reaches about twenty micrometres. An ordinary helium-neon laser reaches some tens of centimetres, and a laser stabilised on a single frequency tens or hundreds of kilometres. The first settlers of Marsol were using a laser of the former type: with one arm of a hundred metres and the other of a few centimetres, the fringes disappeared, and they had to make the two arms almost equal.

Coherence also has a spatial side. An extended source, such as a wide lamp or a star seen from close up, sends out light from different points, and each point produces shifted fringes: if the source is too wide, the fringes cancel. It is the same limit that stellar interferometers turn into a measurement of the diameter of stars.

The limit of coherence sometimes becomes a tool. Precisely because white light gives fringes only within a micrometre of zero path difference, it is used to find that point accurately: the mirrors are moved slowly until the few coloured fringes appear, and the central fringe, the only one without colours, marks the equal paths. This is how stellar interferometers look for the fringes of the star, and how white-light profilometers measure the shape of a surface to the nanometre, looking point by point for the position in which the fringes are sharpest. The same principle guides optical coherence tomography, with which doctors observe the layers of the retina: a beam of broadband light receives echoes from the various depths of the tissue, and each echo interferes with the reference beam only if the two paths coincide to within the coherence length.

## The second limit: polarisation {#polarizzazione}

Two beams with perpendicular polarisations add up without giving fringes, because their fields oscillate in different directions and the sum of the intensities is uniform. This was found by Fresnel and Arago at the beginning of the nineteenth century, and was one of the proofs that light is a transverse wave. In a real interferometer mirrors and splitters change the polarisation of the beams a little, and the contrast of the fringes is reduced: this is why precision instruments use polarised lasers and components chosen so as not to alter it.

## The third limit: a fringe has no number {#ambiguita}

An interferometer measures the phase only to within a whole turn. Two positions of the mirror that differ by half a wavelength give the same signal, and a single fringe says by how much the distance exceeds a multiple of half a wavelength, without saying which multiple. To follow a changing distance one has to count the fringes without losing any, as the log of the first expedition teaches with its impact. To measure an absolute distance two neighbouring wavelengths are used, $\lambda_1$ and $\lambda_2$, which together behave like a much longer wave, of length

$$\Lambda = \frac{\lambda_1\lambda_2}{|\lambda_1-\lambda_2|},$$

and make it possible to establish the right multiple.

## The fourth limit: the noise of light {#rumore}

Even in a perfect interferometer, with motionless mirrors and perfectly coherent light, the measured phase fluctuates. Light reaches the detector in photons, and their number in an interval of time varies: if on average $N$ of them arrive, the fluctuation is about $\sqrt N$, and the phase is measured with an uncertainty of the order of $1/\sqrt N$ radians. It is shot noise, or photon counting noise.

With one watt of infrared light at 1064 nanometres about {{nph|1}} million billion photons arrive every millisecond, and in a millisecond the phase is measured with an uncertainty of about {{dphi|0}} billionths of a radian. The corresponding displacement of the mirror is about {{dx|1}} femtometres, some two thirds of the diameter of a proton. To do better the power has to be increased, and gravitational wave detectors keep hundreds of kilowatts circulating in their arms; or else something has to be done about the fluctuations of light themselves, and since 2019 the LIGO and Virgo detectors have been injecting into the interferometer “squeezed” light, prepared so as to reduce the fluctuations of the phase.

## The fifth limit: everything moves {#movimento}

Mirrors are made of atoms in thermal agitation, and their surfaces tremble by minute amounts: in the large detectors the thermal noise of the mirror coatings is one of the main limits at intermediate frequencies. The ground vibrates continually, and at frequencies below about ten hertz seismic noise drowns the signal despite the suspensions. In the Marsol tunnels the loudest noise came from meteorite impacts and from the explosions of the nearby mine, and the logs show long unusable hours.

## The advantage of the vacuum {#vuoto}

On Earth light travels in air, whose refractive index is about 1.00027 and changes with temperature and pressure: one degree of temperature changes the optical length by about one part per million, and a variation of about four hectopascals does the same. To measure a metre to the micrometre in the open air, temperature and pressure have to be known all along the path. This is why the large interferometers on Earth keep their beams in vacuum tubes. On {{pianeta}} the vacuum is free, and light travels everywhere with an index exactly equal to one. There remains, however, the thermal expansion of the instruments, which between night and day is enormous: the problem moves from the air to the metal.

## Summary {#riassunto}

Fringes exist only within the coherence length, about $\lambda^2/\Delta\lambda$, and only if the source is small enough and the beams have compatible polarisations. An interferometer measures the phase only to within a turn, and for absolute distances two wavelengths are needed. The counting of photons imposes a phase uncertainty of about $1/\sqrt N$: with one watt and one millisecond, about a femtometre. The thermal motion of the mirrors and the vibrations of the ground add further noise. In the vacuum of the planet the index of air disappears from the sums, and the expansion of the instruments remains.

## Check questions {#controllo}

::: esercizio The coherence of the diode [base]
What is the coherence length of a green light-emitting diode, with $\lambda = 530$ nm and $\Delta\lambda = 30$ nm?
>>> soluzione
$\ell_c \approx 530^2/30 \approx 9400$ nm, about 9 micrometres.
:::

::: esercizio The synthetic wave [medio]
What synthetic wavelength do two lasers at 1064.0 nm and at 1065.0 nm give?
>>> soluzione
$\Lambda = 1064 \times 1065/1.0 \approx 1.13 \times 10^{6}$ nm, about 1.13 mm.
:::

::: esercizio A hundred times as much light [avanzato]
By how much is the uncertainty in the displacement of the mirror reduced if the power goes from 1 W to 100 W, for the same measuring time? What other remedy gives the same gain without increasing the power?
>>> soluzione
The uncertainty goes as $1/\sqrt N$, so a hundred times as many photons reduce it by a factor of ten. The same gain is obtained by measuring for a hundred times as long, if the signal changes slowly enough, or by reducing the fluctuations of the light with squeezed light.
:::
