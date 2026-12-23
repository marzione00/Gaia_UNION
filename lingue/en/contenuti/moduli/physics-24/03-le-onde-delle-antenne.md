---
id: m03
titolo: The waves of the antennas
sottotitolo: Field chapter at the weather station on the coastline, from which an aerial sends its data to the colony every ten minutes, on the displacement current that Maxwell added to Ampère’s law, on the four equations of the field, on the electromagnetic waves that follow from them, on the energy they carry and on their polarisation
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:stazione
concetti: displacement current; Maxwell's equations; electromagnetic waves; energy and Poynting vector; polarisation; sources of the field and Ampère's law
fonti: Book of the galaxy, chapter “Electromagnetic induction”, paragraphs “Induction and Maxwell’s equations” and “Electromagnetic waves, energy and momentum”
---
## The aerial on the cliff {#antenna}

The Tensol weather station stands on a cliff north of the harbour, exposed to the winds that bring the storms in from the sea. Every ten minutes its transmitter sends the colony the pressure, the temperature and the wind speed with a power of five watts, through an aerial made of two metal rods aligned vertically, one metre long in all. Thandiwe Mokoena takes Tommaso Rizzi there to replace a connector corroded by the salt, and he asks her how a signal can travel ten kilometres through the air without wires. The answer, she tells him, was found by James Clerk Maxwell, when he realised that Ampère’s law, in the form he knew, was incomplete.

## The problem of the capacitor {#problema}

Ampère’s law says that the circulation of the magnetic field along a closed path is proportional to the current that passes through any surface resting on that path. Think of a capacitor that is charging. A circular path around the wire that brings current to the plate can be the edge of two different surfaces: a flat disc, crossed by the wire and therefore by the current $I$, or a bag-shaped surface that passes between the plates without touching the wire, where no charge crosses the empty space. For the first surface Ampère’s law gives $\mu_0 I$, for the second zero. The same path cannot have two circulations.

## The displacement current {#spostamento}

Maxwell noticed that between the plates, while the capacitor is charging, the electric field changes. By Gauss’s law the flux of the electric field through the bag-shaped surface is $Q/\varepsilon_0$, and its derivative with respect to time is $I/\varepsilon_0$. If to the current of the charges we add the term

$$I_s = \varepsilon_0\,\frac{\mathrm{d}\Phi_E}{\mathrm{d}t},$$

called the displacement current, the two surfaces give the same result: through the disc passes the current of the wire, through the bag an equal displacement current. The correct law, that of Ampère and Maxwell, is

$$\oint \vec B \cdot \mathrm{d}\vec l = \mu_0 I + \mu_0\varepsilon_0\,\frac{\mathrm{d}\Phi_E}{\mathrm{d}t}.$$

The correction is also what is needed to respect the conservation of charge: without it, in local form, Ampère’s law would require the charge never to change at any point. The physical meaning is profound. As a changing magnetic field produces an electric field, according to Faraday, so a changing electric field produces a magnetic field, even where there are no charges in motion.

## The four equations {#maxwell}

With this addition, in 1865, Maxwell brought together all the laws of electricity and magnetism in four equations, which are written here in integral form and in words.

Gauss’s law for the electric field: the flux of $\vec E$ through a closed surface is the enclosed charge divided by $\varepsilon_0$. Charges are the sources and sinks of the electric field.

Gauss’s law for the magnetic field: the flux of $\vec B$ through a closed surface is zero. The lines of the magnetic field always close on themselves.

Faraday’s law: the circulation of $\vec E$ along a closed path is the opposite of the rate of change of the magnetic flux linked with it.

The Ampère–Maxwell law: the circulation of $\vec B$ is $\mu_0$ times the current enclosed, plus $\mu_0\varepsilon_0$ times the rate of change of the electric flux.

Together with the Lorentz force, which says how fields act on charges, [Maxwell’s equations](unit:physics-24#s-7-6) contain the whole of classical electromagnetism, from the compass to the transformer.

## Waves {#onde}

The laws of Faraday and of Ampère and Maxwell feed each other. A changing electric field produces a changing magnetic field, which in turn produces a changing electric field, and the disturbance propagates through empty space as a wave. Combining the equations we obtain a wave equation, and the speed of the wave turns out to be

$$c = \frac{1}{\sqrt{\mu_0\varepsilon_0}} \approx 3.00 \times 10^8\ \text{m/s}.$$

Maxwell calculated that number with the electrical and magnetic measurements of his time and found that it coincided with the speed of light measured in the laboratory. He concluded that light is an electromagnetic wave. Twenty years later, between 1886 and 1888, Heinrich Hertz produced and detected electromagnetic waves with sparks between two metal spheres, and measured their wavelength: Tommaso’s radio waves are their descendants.

In a plane wave in a vacuum the electric field and the magnetic field are perpendicular to each other and to the direction of propagation: the wave is transverse. Their magnitudes are in the ratio $E = cB$, and they oscillate in phase. Wavelength and frequency are linked by $\lambda f = c$. The aerial of the station transmits at 150 MHz, with a wavelength of two metres, and its two rods, half a wavelength long in all, are what is called a half-wave dipole. Visible light has wavelengths between about 380 and 750 nanometres, X-rays less than a nanometre: they are all waves of the same type, distinguished by their frequency.

## How an aerial radiates {#irraggiamento}

Waves are born from accelerated charges. In the aerial of the station the transmitter pushes the electrons back and forth along the rods a hundred and fifty million times a second, and every electron that oscillates emits waves. A charge at rest has an electric field that stays attached to it; a charge moving at constant velocity drags its field along with it; a charge that accelerates instead leaves behind it a disturbance that breaks away and travels on its own at the speed of light.

An oscillating dipole does not radiate equally in all directions. Along its axis the emission is zero, because from there the charges are seen to move only back and forth along the line of sight; perpendicular to the axis it is greatest. The vertical aerial of the station therefore radiates above all towards the horizon, where the colony is, and almost nothing upwards. The power radiated by a dipole small compared with the wavelength also grows with the fourth power of the frequency: if the frequency doubles, for the same amplitude of oscillation, sixteen times as much is radiated. The same fact, applied to the electrons of the molecules of the air oscillating under the light of the star, explains why the sky scatters blue light much more than red.

::: esercizio The blue sky [medio]
By how much is the scattering of violet light at 400 nm more intense than that of red light at 700 nm, if it grows with the fourth power of the frequency?
>>> soluzione
The ratio of the frequencies is $700/400 = 1.75$, and $1.75^4 \approx 9.4$: violet light is scattered about nine times as much.
:::

## The energy of the wave {#poynting}

An electromagnetic wave carries energy. At every point of space the energy density is the sum of the electric and the magnetic ones,

$$u = \frac12\varepsilon_0E^2 + \frac{B^2}{2\mu_0},$$

and in the wave the two parts are equal. The energy flows in the direction of propagation, and the flow of energy per unit area is given by the Poynting vector

$$\vec S = \frac{1}{\mu_0}\,\vec E \times \vec B,$$

perpendicular to both fields. Averaged over time, the intensity of a wave with electric field amplitude $E_0$ is $I = \frac12 c\varepsilon_0E_0^2$.

If the transmitter of the station radiated its five watts equally in all directions, at ten kilometres the energy would be spread over a sphere of area $4\pi r^2$, and the intensity would be about $4 \times 10^{-9}$ W/m². The corresponding electric field has an amplitude of less than two millivolts per metre, and the magnetic field a few thousandths of a billionth of a tesla: minute values, which a good receiver detects without difficulty. A wave also carries momentum, and a wave that is absorbed exerts a pressure equal to its intensity divided by $c$.

## Polarisation {#polarizzazione}

The electric field of the wave emitted by a dipole oscillates in the plane that contains the aerial: the vertical aerial of the station emits waves with a vertical electric field. The wave is linearly polarised, and the direction of the electric field is its polarisation. The receiving aerial of the colony, to pick up the signal at its best, must be vertical too: if it were horizontal, the electric field of the wave would not push the electrons along its rods, and the signal would collapse. The light of lamps and of the star is instead made of waves emitted by billions of independent atoms, with random polarisations: it is unpolarised light, which can however become polarised when it is reflected from a surface or scattered in the air, as the gulf will show.

## The waves of {{colonia}} {#colonia}

The branching aerials of the colony, grown like trees on the hills around the harbour, are the point of arrival of all these laws. They receive the data from the weather stations, the messages of the boats at sea and the signals of the shuttles in orbit, each on its own frequency, and the resonant circuits of the receivers pick the right one out of all the waves that pass through them at the same instant. The longest waves, of hundreds of metres, bend around the hills and follow the curve of the planet; those of a few metres, like the waves of the Tensol station, travel almost in a straight line, and this is why the aerials stand on high ground. The shortest waves, of centimetres, carry much more data, but the rain of the storms absorbs part of them: on stormy nights the links with the shuttles become slower.

## Summary {#riassunto}

To make Ampère’s law consistent with the conservation of charge, Maxwell added to it the displacement current, $\varepsilon_0\,\mathrm{d}\Phi_E/\mathrm{d}t$: a varying electric field produces a magnetic field. Maxwell’s four equations, with the Lorentz force, describe the whole of classical electromagnetism. The laws of Faraday and of Ampère and Maxwell together predict transverse electromagnetic waves that travel in a vacuum at the speed $1/\sqrt{\mu_0\varepsilon_0}$, the speed of light, with $E = cB$. The waves carry energy, with the flow given by the Poynting vector, and momentum. The direction of the electric field defines the polarisation of the wave.

## Check questions {#controllo}

::: esercizio The wavelength [base]
What wavelength does a 98 MHz radio wave have, and how long should a half-wave dipole be to receive it?
>>> soluzione
$\lambda = 3.0 \times 10^8/9.8 \times 10^7 \approx 3.1$ m; the dipole should be about 1.5 m long.
:::

::: esercizio The magnetic field of the wave [base]
In a wave the electric field has an amplitude of 30 V/m. What is the amplitude of the magnetic field?
>>> soluzione
$B = E/c = 30/3.0 \times 10^8 = 1.0 \times 10^{-7}$ T.
:::

::: esercizio The displacement current [medio]
A capacitor is charged by a constant current of 2.0 mA. What is the displacement current between the plates?
>>> soluzione
It too is 2.0 mA: the electric flux between the plates grows as $Q/\varepsilon_0$, and $\varepsilon_0\,\mathrm{d}\Phi_E/\mathrm{d}t = \mathrm{d}Q/\mathrm{d}t = I$.
:::

::: esercizio Intensity and field [avanzato]
What electric field amplitude does a wave with an intensity of 1.0 W/m² have?
>>> soluzione
$E_0 = \sqrt{2I/c\varepsilon_0} = \sqrt{2/(3.0 \times 10^8 \cdot 8.85 \times 10^{-12})} \approx 27$ V/m.
:::
