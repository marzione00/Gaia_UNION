---
id: m09
titolo: The spring of the molecule
sottotitolo: From the Morse function to the force constant of the bond, from the vibration frequency to the zero-point energy, and on to the effect of isotopes on bond energies and on the speed of reactions
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: sito:abbandonato
concetti: Morse function and molecular vibration; dissociation energy and zero-point energy; potential energy curve and bond length; orders of magnitude
fonti: P. M. Morse, Diatomic molecules according to the wave mechanics. II. Vibrational levels, Physical Review 34 (1929) 57-64; K. P. Huber, G. Herzberg, Molecular Spectra and Molecular Structure IV: Constants of Diatomic Molecules, Van Nostrand Reinhold, 1979, entries H₂, HD and D₂; P. W. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 7 and 11; Book of the galaxy, chapter “Covalent bonding and bond energy”, box “The Morse function”
---
## What we want to prove {#obiettivo}

In an abandoned shed of the first mining plant of {{colonia}}, which the school uses as a classroom for lessons in the field, Bernardo Riva hangs two wooden balls on a spring and sets them oscillating. Then he writes the aims of the lesson on the blackboard. To show that near the bottom of the energy well a bond behaves like a spring, and to obtain its force constant from the Morse function. To calculate the vibration frequency of the hydrogen molecule and its zero-point energy. To explain why molecules with heavier isotopes have bonds slightly harder to break and react more slowly.

## The well near the bottom {#fondo}

The Morse function describes the energy of a diatomic molecule against the distance between the nuclei:

$$V(r) = D_e\left[1 - e^{-a(r - r_e)}\right]^2 - D_e.$$

Near the minimum, when $x = r - r_e$ is small, the exponential can be approximated by $e^{-ax} \simeq 1 - ax$, and the square bracket becomes $ax$. The energy becomes

$$V(r) \simeq -D_e + D_e a^2 x^2 = -D_e + \tfrac12 k x^2,\qquad k = 2D_e a^2.$$

It is the energy of a spring of constant $k$. For hydrogen, with $D_e = 4.748$ electronvolts, that is, $7.607\cdot10^{-19}$ joules, and $a = 1.944\cdot10^{10}$ per metre, one obtains $k \simeq 575$ newtons per metre. A laboratory spring of this stiffness would stretch by one centimetre under a weight of almost six newtons.

## The vibration frequency {#frequenza}

In the motion of vibration the two nuclei oscillate with respect to each other, and the mass that counts is the reduced mass $m_r = m_1 m_2/(m_1 + m_2)$, which for two identical atoms is half the mass of one. For hydrogen it is about $8.37\cdot10^{-28}$ kilograms. The angular frequency of the vibration is

$$\omega = \sqrt{\frac{k}{m_r}} \simeq 8.29\cdot10^{14}\un{rad/s},$$

which corresponds to a wavenumber $\omega/(2\pi c)$ of about 4400 per centimetre, in the infrared. Spectroscopists, analysing the vibration lines of the molecule, obtain precisely this value for the harmonic frequency of hydrogen: the calculation from the Morse function reproduces the measurement.

## The zero-point energy {#punto-zero}

According to quantum mechanics a harmonic oscillator has energy levels $(v + \tfrac12)\hbar\omega$, with $v = 0, 1, 2, \dots$, and the lowest level, the one occupied at absolute zero, has energy $\tfrac12\hbar\omega$. For the hydrogen molecule it is about $4.37\cdot10^{-20}$ joules, that is, about 26.3 kilojoules per mole. This is why the measured dissociation energy, $D_0 = 432$ kilojoules per mole, is smaller than the depth of the well, $D_e = 458$: the molecule always starts from one step above the bottom. The measured difference, 26.0 kilojoules per mole, almost coincides with the calculation; the small deviation comes from the real shape of the well, which widens on the way up more than a parabola does.

## Isotopes {#isotopi}

The energy curve depends on the electrons and on the charges of the nuclei, and so it is the same for the molecules $\mathrm{H_2}$, $\mathrm{HD}$ and $\mathrm{D_2}$, where D stands for deuterium, the isotope of hydrogen with a neutron in its nucleus. The reduced mass, however, changes: for $\mathrm{D_2}$ it is double, and the angular frequency is reduced by a factor of $\sqrt2$. The zero-point energy falls to about 18.6 kilojoules per mole, and the dissociation energy rises to $458 - 18.6 \simeq 439$ kilojoules per mole, the measured value. For $\mathrm{HD}$, with an intermediate reduced mass, the zero-point energy is about 22.8 and the dissociation energy about 435. The same bond, with heavier nuclei, is slightly harder to break.

## Isotopes and the speed of reactions {#velocita}

The effect has consequences for the speed of reactions. A bond between carbon and hydrogen vibrates at about 3000 per centimetre; the same bond with deuterium, with a larger reduced mass, at about 2200. The difference between their zero-point energies is about 4.8 kilojoules per mole. If in a reaction the slowest step consists in breaking that bond, the molecule with deuterium has to climb a barrier higher by that amount, because it starts from a lower step. At room temperature the corresponding Boltzmann factor, $e^{4800/(8.314 \times 298)}$, is about 7: the reaction with deuterium is about seven times slower. Chemists use this isotope effect to find out which bond is broken in the decisive step of a reaction mechanism.

## How many molecules vibrate {#popolazione}

The first excited level of the vibration of hydrogen is about 4160 per centimetre above the lowest one, that is, about 50 kilojoules per mole. The fraction of molecules that occupy it is given by the Boltzmann factor, $e^{-\Delta E/RT}$. At the temperature of the domes of {{colonia}}, some twenty degrees, it is about $10^{-9}$; on the regolith outside, at two hundred kelvins, about $10^{-13}$. Practically all the hydrogen molecules are in the zero-point level, and their vibration does not contribute to the heat the gas absorbs when it warms up. For molecules with weaker bonds and heavier atoms the situation changes: chlorine, with a vibration at about 560 per centimetre, has at room temperature about six per cent of its molecules in the first excited level. The vibrations of weak, heavy bonds switch on at low temperatures; those of bonds with hydrogen stay off up to many hundreds of degrees.

## What it leaves out {#fuori}

The proof approximates the well by a parabola, and so it holds only for vibrations of small amplitude. Going up towards the higher levels the real well widens, the levels get closer and in the end the molecule breaks: the hydrogen molecule has fifteen bound vibrational levels in all, while an ideal spring would have infinitely many. Moreover, the Morse function is itself a model, which reproduces the well accurately near the bottom and less so at great distances. Modern calculations obtain the energy curve of hydrogen directly from the Schrödinger equation, in agreement with the spectra to many figures.

## Questions {#esercizi}

::: esercizio Deuterium [medio]
Verify that the angular frequency of vibration of $\mathrm{D_2}$ is about $5.86\cdot10^{14}$ radians per second and calculate the corresponding wavenumber.
>>> soluzione
$\omega_D = \omega_H/\sqrt2 \approx 8.29\cdot10^{14}/1.414 \approx 5.86\cdot10^{14}$; the wavenumber is about $4400/1.414 \approx 3110$ per centimetre.
:::

::: esercizio The constant of hydrogen chloride [avanzato]
Hydrogen chloride has $D_e \simeq 4.62$ electronvolts and $a \simeq 1.87\cdot10^{10}$ per metre. Calculate the force constant with the formula of the proof and compare it with the harmonic value obtained from the spectrum, about 516 newtons per metre.
>>> soluzione
$k = 2 \times 4.62 \times 1.602\cdot10^{-19} \times (1.87\cdot10^{10})^2 \approx 518$ newtons per metre, in excellent agreement with the spectroscopic value.
:::
