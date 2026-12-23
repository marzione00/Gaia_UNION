---
id: m14
titolo: Where orbits stop
sottotitolo: Limits discussed in the abandoned tunnels of Camar, in front of a plumb line swinging in the main shaft, on the point at which the idea of a trajectory stops making sense, on the quantum harmonic oscillator with its equally spaced levels and its zero-point energy, on the flaws of Bohr’s model and on the decoherence that makes large objects classical
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:miniera-abbandonata
concetti: uncertainty principle; quantum harmonic oscillator; Bohr model; wave function and probability; Schrödinger equation and stationary states
fonti: Book of the galaxy, chapter “Photons and quantised energy”, paragraphs “Confinement and the harmonic oscillator”, with the sections “Quantum harmonic oscillator” and “Correspondence with classical motion”, and “Molecules, solids, technologies and the classical limit”, with the sections “Decoherence and classical appearance” and “Classical limit and Ehrenfest’s theorem”
c-pb: 100*2*exp(-0.0827/(8.617e-5*T))
---
## The plumb line {#filo}

The Camar mine was closed when {{colonia}} opened tunnels that were nearer and richer. In the main shaft there still hangs the surveyors’ plumb line, a steel weight of one kilogram on a cable one metre long, which the air currents of the shaft make swing slowly. Mireille Fontaine and Ottavia Carrara have gone down to recover a seismometer. Ottavia watches the weight and asks whether its motion too, strictly speaking, is quantised like that of an electron. Mireille answers yes, and that this very weight shows why quantum physics stays invisible in everyday life.

## When a trajectory makes sense {#traiettoria}

The uncertainty principle states that position and momentum cannot at the same time have values defined with arbitrary precision:

$$\Delta x\,\Delta p \ge \frac{\hbar}{2}.$$

For the weight in the shaft, a position known to the micrometre leaves an uncertainty in the velocity of about $5 \times 10^{-29}$ metres per second, entirely negligible: the weight has a trajectory. For an electron in the hydrogen atom, a position known to a tenth of a nanometre, the size of the atom, leaves an uncertainty in the velocity of about $6 \times 10^{5}$ metres per second, comparable to the velocity that Bohr’s model assigns to the electron. A circular orbit with a definite radius and velocity is therefore a picture without physical content: the electron is described by a wave function that gives only the probability of finding it at each point.

The general criterion compares the de Broglie wavelength with the size of the system. If it is much smaller, as for the weight, classical motion works; if it is comparable, as for the electron in the atom, quantum mechanics is needed.

## The pendulum and the molecule {#oscillatore}

The swinging weight is a harmonic oscillator, and quantum mechanics says that an oscillator of frequency $\nu$ can have only the energies

$$E_n = \left(n + \tfrac{1}{2}\right)h\nu, \qquad n = 0, 1, 2, \dots$$

The levels are equally spaced, separated by $h\nu$. For the one-metre pendulum, with a period of about two seconds on the planet, $h\nu$ is about $3 \times 10^{-34}$ joules. An oscillation with an amplitude of one centimetre has an energy of about half a millijoule, and corresponds to a quantum number $n$ of the order of $10^{30}$. No instrument could notice a jump of one quantum.

The vibrations of molecules are the opposite case. The carbon dioxide molecule of the planet’s air can bend like a flexible rod, with a frequency of about $2 \times 10^{13}$ hertz, and its quantum of vibration is about 0.083 electronvolts. The typical thermal energy, $kT$, at the mean temperature of the planet is about 0.019 electronvolts, a quarter as much. By the Boltzmann factor only about {{pb|1}} molecules in a hundred are in the first excited state of this vibration, and almost all the others are in the ground state. Quantisation decides the behaviour of the gas: it explains why the specific heat of carbon dioxide grows with temperature, as the vibrations are gradually activated, and why the molecule absorbs infrared radiation at around fifteen micrometres, whose photon has just the energy of the quantum of vibration.

## The zero-point energy {#puntozero}

The ground state of the oscillator has energy $\tfrac{1}{2}h\nu$, different from zero. A classical pendulum can stay still at its lowest point, while a quantum oscillator always keeps a residual motion, because a position exactly at the centre with a velocity exactly zero would violate the uncertainty principle. This zero-point energy has measurable consequences. Helium, at ordinary pressure, stays liquid down to absolute zero: the zero-point motion of its light atoms, bound by extremely weak forces, is large enough to prevent a crystal from forming, and to solidify it a pressure of about twenty-five atmospheres is needed.

## The flaws of Bohr’s model {#bohr}

Bohr’s model gives the exact energies of hydrogen, but it fails as soon as we go further. For helium, with two electrons, it gives wrong energies, and every attempt to correct it has failed. It assigns to the ground state an angular momentum $\hbar$, while measurements and full quantum mechanics give zero. It ignores spin, and so the fine structure of the lines and their behaviour in magnetic fields. It says nothing about the intensities of the lines and the lifetimes of the excited states. Schrödinger’s equation solves all these problems by replacing orbits with stationary wave functions, the orbitals, clouds of probability with shapes that depend on the quantum numbers.

## Decoherence {#decoerenza}

Ottavia asks why the weight in the shaft is never found in a superposition of two distant positions, like an electron passing through two slits. Mireille answers with decoherence. The weight is hit all the time by the molecules of the air: even at the planet’s low pressure, every square centimetre of its surface receives about $3 \times 10^{22}$ of them per second, and each collision records in the environment some information about the position of the weight. A superposition of two distinct positions loses in an extremely short time its ability to interfere, and from that moment the weight behaves like a classical object that is in one place only. For an electron isolated in a vacuum, by contrast, the interactions with the environment are so rare that its waves interfere for long times.

Decoherence explains why large objects look classical, but it leaves open a question that physicists still discuss: why, among the possibilities that remain, a measurement records only one.

## Ehrenfest’s theorem {#ehrenfest}

There is, finally, a mathematical bridge between the two kinds of physics. The mean values of the position and momentum of a wave packet follow Newton’s laws, on condition that the packet is narrow compared with the distance over which the force changes. For the weight in the shaft the condition is satisfied with an enormous margin, and its classical trajectory is the motion of the centre of an extremely narrow wave packet.

## Summary {#riassunto}

The uncertainty principle makes the uncertainties negligible for large objects and decisive for the electrons in atoms, where the orbit loses its meaning. The quantum harmonic oscillator has equally spaced levels $(n + \tfrac12)h\nu$ and a zero-point energy that keeps helium liquid at absolute zero. For a pendulum the quantum number is enormous and quantisation is invisible; for the bending vibration of carbon dioxide the quantum exceeds $kT$ and almost all the molecules of the planet are in the ground state. Bohr’s model fails with more electrons, with spin and with the angular momentum of the ground state. Decoherence due to collisions with the environment wipes out the superpositions of large objects, and Ehrenfest’s theorem links mean values to Newton’s laws.

## Check questions {#controllo}

::: esercizio The uncertain velocity [base]
Calculate the minimum uncertainty in the velocity of an electron whose position is known to within 0.1 nm.
>>> soluzione
$\Delta v = \hbar/(2m\Delta x) = 1.055 \times 10^{-34}/(2 \times 9.11 \times 10^{-31} \times 10^{-10}) \approx 5.8 \times 10^{5}$ m/s.
:::

::: esercizio The levels of the oscillator [base]
What is the energy difference between the third and the fourth level of a harmonic oscillator with a quantum of 0.083 eV?
>>> soluzione
The levels are equally spaced, so the difference is again 0.083 eV.
:::

::: esercizio The photon of the molecule [medio]
Check that a photon of 15 µm has the energy of the quantum of vibration of carbon dioxide.
>>> soluzione
$E = 1240/15{,}000 \approx 0.083$ eV.
:::

::: esercizio The quantum number of the pendulum [medio]
A weight of 1 kg swings with an amplitude of 1 cm and a period of 2 s. Estimate its energy and its quantum number.
>>> soluzione
$\omega = \pi$ rad/s, $E = \tfrac12 m\omega^2 A^2 = \tfrac12 \times 1 \times 9.87 \times 10^{-4} \approx 4.9 \times 10^{-4}$ J, that is about half a millijoule. With $h\nu = 6.63 \times 10^{-34} \times 0.5 \approx 3.3 \times 10^{-34}$ J, $n \approx 1.5 \times 10^{30}$.
:::

::: esercizio The molecule at room temperature [avanzato]
Repeat the estimate of the population of the first excited state of the bending vibration at 300 K, bearing in mind that this state is double.
>>> soluzione
$kT = 0.0259$ eV and $2e^{-0.083/0.0259} = 2e^{-3.2} \approx 0.08$: about eight molecules in a hundred, three times as many as at the temperature of the planet.
:::
