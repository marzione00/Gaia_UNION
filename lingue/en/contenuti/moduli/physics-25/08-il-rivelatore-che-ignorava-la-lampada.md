---
id: m08
titolo: The detector that ignored the lamp
sottotitolo: Error discussed in the Elmar wreck, in front of the flame detector of its engine compartment, on the idea that a more intense light should tear more energetic electrons from a metal, on the extremely powerful red lamp that the detector ignores and the small ultraviolet lamp that sets it off, on the energy that according to classical physics should build up with time and on the delay that nobody has ever measured
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: photoelectric effect; energy and momentum of the photon; black-body radiation and Planck's hypothesis
fonti: Book of the galaxy, chapter “Photons and quantised energy”, paragraph “The crisis of classical physics and the birth of quanta”, section “Photoelectric effect: the discrete energy of radiation”
---
## The engine compartment {#vano}

The Elmar wreck is an old cargo vehicle that the settlers of {{colonia}} are taking apart piece by piece to recover spares from it. In the engine compartment there is still the flame detector, a small tube of special glass with a metal cathode and an anode inside, connected to a circuit that sets off the alarm when a current passes through the tube. Hye-jin Yoon wants to know whether it still works, and Ottavia Carrara suggests testing it with the most powerful work lamp in the wreck, a red floodlight of a hundred watts. They point it at the tube from a few centimetres away. The detector stays silent.

Hye-jin then takes from the toolbox a small ultraviolet lamp for checking seals, of a few watts, and switches it on a metre away. The alarm goes off at once.

## The error {#errore}

Ottavia thought that a more intense light would bring more energy to each electron of the cathode, and that sooner or later some electron would therefore be torn away. It is the reasoning of classical physics, in which light is a wave and the intensity measures the amplitude of the electric field that shakes the electrons: a stronger field shakes them more. The experiment in the wreck proves it wrong in two ways: the very intense red floodlight extracts no electrons, while the weak ultraviolet lamp extracts some at once.

## The explanation {#spiegazione}

In 1905 Einstein proposed that light transfers its energy in packets, photons, each with energy $h\nu$, and that each electron of the metal absorbs only one photon at a time. To leave the metal, the electron has to spend a minimum energy, the work function $\phi$, and the energy left to it becomes kinetic energy:

$$K_{\max} = h\nu - \phi.$$

The cathode of the detector has a work function of about 4.5 electronvolts. A red photon of 650 nanometres carries only $1240/650 \approx 1.9$ eV, too little: no electron comes out, however many red photons arrive. An ultraviolet photon of 254 nanometres carries about 4.9 eV, more than the work function, and the electron comes out with a maximum kinetic energy of about 0.4 eV. The intensity of the light decides how many photons arrive every second, and so how many electrons come out; the frequency decides the energy of each photon, and so whether an electron can come out and with what energy.

## A second misunderstanding {#secondo}

Ottavia objects that perhaps the red floodlight, left on for longer, would have extracted some electrons in the end, because the energy would have had time to build up. This too is classical reasoning, and the sums show where it leads. With a weak light, which brings a hundredth of a watt per square metre, a single atom of the cathode, which occupies a surface of about $10^{-19}$ square metres, would receive $10^{-21}$ watts; to accumulate 4.5 eV, that is $7.2 \times 10^{-19}$ joules, it would need about 720 seconds, a dozen minutes. Measurements show instead that, above the threshold, electrons come out within a few billionths of a second even with extremely weak light: the first photon to arrive can extract an electron at once. Below the threshold, no wait makes electrons come out.

## The exception of lasers {#laser}

Hye-jin points out that the rule of one photon per electron has an exception. With the most intense pulsed lasers, the photons are so closely packed that an electron can absorb two or more almost at the same instant and add up their energies. This multi-photon absorption requires intensities billions of times greater than those of a work floodlight, and it is a phenomenon very different from the slow build-up that Ottavia imagined, because the photons have to be absorbed together, within an extremely short time.

## The curve of the tube {#curva}

To convince Ottavia, Hye-jin connects the tube to an adjustable power supply and measures the current as she changes the voltage of the anode, with the ultraviolet lamp on. With the anode positive the current rises and then levels off: all the extracted electrons are collected, and the saturation current measures how many come out every second. When the anode is made negative the current falls, because the slower electrons are repelled, and it vanishes at about $-0.4$ V, when even the fastest turn back.

Hye-jin repeats the measurement moving the lamp away until its intensity on the tube is halved. The saturation current halves, while the point at which the current vanishes stays exactly the same. Then she replaces the filter of the lamp with one that lets through a line of shorter wavelength, and the vanishing point moves towards more negative voltages. The resulting graph, with curves of different heights that vanish at the same point for the same colour, is the signature of the photoelectric effect: the height depends on the intensity, the stopping point on the frequency.

## Why the detector had been disconnected {#scollegato}

In the logbook of the wreck Hye-jin finds a note: the detector had been disconnected shortly after landing because it gave false alarms in the hours of light. Now the reason is clear. On Earth detectors of this type are blind to the light of the Sun, because the ozone of the upper atmosphere absorbs almost all the most energetic ultraviolet, and the only photons able to activate them come from flames. On {{pianeta}} the carbon dioxide air has no ozone and lets part of the star’s ultraviolet reach the ground, and daylight is enough to set off the detector.

## Summary {#riassunto}

In the photoelectric effect each electron absorbs one photon, and can leave the metal only if the energy of the photon exceeds the work function; the maximum kinetic energy is $h\nu - \phi$. The intensity of the light decides the number of electrons extracted, the frequency decides whether they come out and with what energy. This is why a red floodlight of a hundred watts leaves silent a detector that a small ultraviolet lamp sets off at once. The electrons come out with no measurable delay, against the classical prediction of a slow build-up. The absorption of several photons together requires the intensities of pulsed lasers. A flame detector designed for Earth gives false alarms on a planet without ozone.

## Check questions {#controllo}

::: esercizio The threshold of the cathode [base]
What is the longest wavelength that can extract electrons from a cathode with a work function of 4.5 eV?
>>> soluzione
$\lambda_{\max} = 1240/4.5 \approx 276$ nm, in the ultraviolet.
:::

::: esercizio Twice the intensity [base]
If the intensity of the ultraviolet lamp is doubled, what changes in the current of the detector and in the maximum energy of the electrons?
>>> soluzione
The current doubles, because twice as many photons arrive; the maximum energy stays 0.4 eV, because each photon has the same energy.
:::

::: esercizio The speed of the electrons [medio]
With what maximum speed do the electrons extracted by light at 254 nm come out?
>>> soluzione
$K = 0.4$ eV $= 6.4 \times 10^{-20}$ J, and $v = \sqrt{2K/m} = \sqrt{2 \times 6.4 \times 10^{-20}/9.11 \times 10^{-31}} \approx 3.7 \times 10^{5}$ m/s.
:::

::: esercizio The stopping voltage [medio]
What negative voltage applied to the anode would stop even the fastest electrons?
>>> soluzione
We need $eV_a = K_{\max}$, so $V_a \approx 0.4$ V: the value of the stopping voltage in volts coincides with the maximum kinetic energy in electronvolts.
:::
