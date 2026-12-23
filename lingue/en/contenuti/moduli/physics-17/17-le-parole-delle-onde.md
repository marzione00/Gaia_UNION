---
id: m17
titolo: The words of waves
sottotitolo: Thirty-two terms of waves and sound, from the mechanical wave to sampling, each with the meaning that it has in these modules and, where needed, with the misunderstanding that people fall into most often
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: mechanical wave; transverse and longitudinal waves; wavelength, frequency and speed; speed on a string; energy and power of a wave; superposition and interference; reflection; standing waves and normal modes; speed of sound; sound intensity and level; air columns and harmonics; Doppler effect; shock waves and Mach number; dispersion, phase and group velocity; impedance; Fourier analysis and sampling
fonti: Book of the galaxy, chapter “Waves and superposition”, from the paragraph “Mechanical waves: propagation and energy transport” to the paragraph “Waves, frequencies, Fourier analysis and sampling”, and glossary
c-cs: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
---
## How the entries are ordered {#ordine}

The entries follow the path of the planet’s modules: what a wave is, how it travels and what it carries, how waves add up, sound, and finally the properties of real waves and the tools for analysing them. Freya Halvorsen wrote them for the alarm technicians of {{colonia}}, and rereads them every time one of them confuses frequency with velocity.

## Waves {#onde}

**Mechanical wave.** A disturbance that propagates in a material medium, carrying energy and information without carrying the medium. *Common misunderstanding:* believing that the wave takes the medium along with it; every portion of the medium oscillates around its own position and returns to it.

**Transverse wave.** A wave in which the medium moves perpendicularly to the direction of propagation, as in a shaken string. It propagates in solids and along strings, never inside fluids.

**Longitudinal wave.** A wave in which the medium moves in the direction of propagation, like sound in air. It propagates in all media.

**Wavelength.** The distance between two successive crests of a periodic wave, $\lambda$.

**Frequency.** The number of oscillations per second of a point of the medium, in hertz. It is fixed by the source and stays the same when the wave passes from one medium to another.

**Period.** The time of one complete oscillation, the inverse of the frequency.

**Velocity of a wave.** The velocity with which the shape of the wave advances, $v = \lambda f$. It depends on the medium. *Common misunderstanding:* thinking that a higher frequency makes the wave run more quickly; the wavelength changes, and the velocity stays that of the medium.

**Harmonic wave.** A wave with a sinusoidal profile, $y = A\sin(kx - \omega t)$, with amplitude $A$, wavenumber $k = 2\pi/\lambda$ and angular frequency $\omega = 2\pi f$.

**Velocity on a string.** The velocity of waves on a stretched string, $\sqrt{T/\mu}$, which grows with the tension and decreases with the mass per unit length.

**Wave equation.** The equation $\partial^2 y/\partial t^2 = v^2\,\partial^2 y/\partial x^2$, derived from Newton’s second law for small deformations, whose solutions are shapes that travel without deforming.

**Power of a wave.** The energy that a wave carries in one second. For a harmonic wave it grows with the square of the amplitude and with the square of the frequency.

## Adding waves {#sommare}

**Principle of superposition.** For waves of small amplitude, the displacement produced by several waves is the sum of the displacements produced by each of them.

**Interference.** The strengthening or weakening of two waves of the same frequency that are superposed, according to whether they arrive in phase or in opposition.

**Reflection.** The return of a wave at a boundary. On a string with a fixed end the wave comes back upside down; in general the fraction reflected depends on the difference between the impedances of the two media.

**Standing wave.** The superposition of two equal waves travelling in opposite directions, with nodes at rest and antinodes of greatest amplitude.

**Normal modes.** The standing waves possible in a limited system, such as a string fixed at its ends, with frequencies $f_n = n v/(2L)$.

**Harmonics.** The frequencies that are whole multiples of the fundamental. Their proportions in the sound of an instrument determine its timbre.

**Beats.** The periodic oscillation of the amplitude of the sum of two waves of similar frequencies, with a frequency equal to their difference.

**Resonance.** The large-amplitude response of a system pushed with a frequency close to one of its natural frequencies. The quality factor measures how large and how narrow the response is.

## Sound {#suono}

**Speed of sound.** In an ideal gas, $\sqrt{\gamma RT/M}$: it grows with the temperature, decreases with the molar mass and is independent of the pressure. On the planet it is about {{cs|0}} m/s.

**Intensity.** The power of a wave per unit of area perpendicular to the propagation, in watts per square metre.

**Sound level.** The intensity expressed in decibels, $10\log_{10}(I/I_0)$ with $I_0 = 10^{-12}$ W/m². Ten decibels more indicate an intensity ten times greater.

**Column of air.** The air in a pipe, which has normal modes like a string: in a pipe open at both ends all the harmonics, in a pipe closed at one end only the odd ones.

**Doppler effect.** The variation of the perceived frequency when the source or the observer moves relative to the medium. *Common misunderstanding:* believing that the frequency grows while the source is approaching; it stays higher and almost constant during the approach, and falls when the source passes, the more abruptly the closer it passes.

**Shock wave.** The conical front produced by a source faster than the waves that it emits, or the steep front into which a wave of large amplitude is transformed.

**Mach number.** The ratio between the velocity of a body and that of sound in the medium in which it is moving.

## Real waves {#reali}

**Acoustic impedance.** The product of the density of the medium and the speed of sound, $Z = \rho c$. It decides how much energy a vibration passes to the medium and how much energy crosses a boundary between two media.

**Dispersion.** The dependence of the velocity of a wave on its wavelength or on its frequency.

**Group velocity.** The velocity with which a group of waves advances, and the energy with it. In a dispersive medium it differs from the velocity of the individual crests, the phase velocity.

**Absorption.** The transformation of the energy of a wave into heat along the way, which grows with the frequency and is very strong in the thin air of the planet.

**Fourier analysis.** The decomposition of a signal into a sum of sinusoids of different frequencies, its spectrum.

**Sampling.** The measurement of a signal at regular intervals. To represent a frequency it has to be sampled at least twice per cycle; otherwise false frequencies appear, which is aliasing.

## To check the entries {#verifica}

::: esercizio Frequency and wavelength [base]
A sound of 260 Hz travels in the planet’s air, at about {{cs|0}} m/s, and then enters a module, where sound travels at 343 m/s. What changes and what stays the same?
>>> soluzione
The frequency stays 260 Hz. The wavelength goes from about one metre to about 1.3 metres, because the velocity in the medium has changed.
:::

::: esercizio The Doppler that does not rise [base]
A rover approaches an observer at rest at constant velocity, sounding its buzzer. Does the observer hear a sound that becomes higher and higher?
>>> soluzione
No: the observer hears a sound higher than the one emitted but constant, as long as the rover is approaching, and a lower sound, constant as well, when the rover has gone past. Only the intensity grows, because the rover is closer.
:::
