---
id: m17
titolo: The words of oscillations and levels
sottotitolo: A reasoned glossary of the terms met in the modules of the planet, from the harmonic approximation to the relative phase of two states, with the meaning of each term, an example taken from the places visited and the incorrect use to avoid
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: harmonic approximation of a minimum; harmonic oscillator and energy; damping and free response; forced oscillations and resonance; RLC circuit and energy balance; impedance and phasors; peak width and quality factor; normal modes of coupled oscillators; generalised problem and mass matrix; reduced mass and isotope effect; counting vibrational modes; symmetric and antisymmetric stretching; infrared activity and derivative of the dipole; symmetry of vibrational modes; standing waves and boundary conditions; particle in a box and energy levels; probability density and Born's rule; superposition of states and time phase
fonti: Matematica di base, course book, advanced topic P12 “Oscillazioni, molecole e quantizzazione”, paragraphs from “Dal potenziale alla legge di richiamo” to “La fase temporale e l’interferenza fra stati”
---
In the central hall of the colony {{colonia}} one wall is reserved for the work of the school. For this planet Rosolino Landolfi has hung there a glossary, written with the help of Clementina Bertolini and revised by Filiberto Ferrigno, Giacinta Pittaluga and Nazario Crisafulli, each for the terms of their own trade. Every entry first gives the meaning, then an example drawn from the places visited, finally the wrong use that the entry helps to avoid.

## How the entries are ordered {#ordine}

The thirty entries form five groups of six. The first concerns a single oscillator, free or braked; the second periodic forces and circuits; the third systems with many coordinates. The fourth gathers the terms of molecular vibrations, the fifth those of standing waves and quantum mechanics. Within each group the order follows the one in which the terms appear in the modules.

## One oscillator {#oscillatore}

**Harmonic approximation.** The replacement of the potential energy, near a minimum with a positive second derivative, by the parabola $\tfrac12kx^2$ that has the same curvature. For the leaf platforms of the harbour it is exact as long as the hull has vertical sides. It holds for small displacements: applying it to a pendulum that swings by ninety degrees gets the period wrong by almost a fifth.

**Natural angular frequency.** The quantity $\omega_0=\sqrt{k/m}$, measured in radians per second, that fixes the rhythm of an oscillator without friction. For a floating platform it is $\sqrt{g/d}$, with $d$ the depth of immersion. It has to be kept distinct from the frequency, which is $\omega_0/(2\pi)$ and is measured in hertz.

**Harmonic oscillator.** A system described by $m\ddot x+kx=0$, with sinusoidal solutions of arbitrary amplitude and phase and fixed angular frequency. The model describes the rocking of the platforms and, with another reading of the quantities, the charge in the lighthouse circuit. The period depends on the amplitude only when the model ceases to hold.

**Energy of the oscillator.** The sum $\tfrac12m\dot x^2+\tfrac12kx^2$ of the kinetic part and the potential part, constant without friction and equal to $\tfrac12kX^2$. A platform pushed down by five centimetres accumulates about 53 joules. It is wrong to think that the kinetic part is largest at the extremes, where the velocity vanishes.

**Damping.** The loss of energy of an oscillator, modelled with a force $-b\dot x$, which produces an envelope $e^{-\gamma t}$ with $\gamma=b/(2m)$ and three regimes, underdamped, critical and overdamped. The platforms of the harbour lose half their amplitude at every cycle. A dry or quadratic friction follows different laws and has to be recognised from the data.

**Logarithmic decrement.** The logarithm of the ratio between two consecutive maxima of a free oscillation, $\delta=\gamma T_d$. For the mast of the Isse station it is about 0.0755 and gives a quality factor close to 42. It is obtained better from the line of the logarithms of many maxima than from two points alone.

## Periodic forces and circuits {#forzate}

**Forced response.** The part of the motion that remains when the free response has died away, with the angular frequency of the force and an amplitude and a phase that depend on how far this is from the natural angular frequency. The pump of the Rica mine vibrated with the frequency of the motor. It has to be separated from the free response, which belongs to the system.

**Resonance.** The maximum of the response to a periodic force as its angular frequency varies. For the velocity it falls at $\omega_0$, for the displacement at $\sqrt{\omega_0^2-2\gamma^2}$, and it may be missing if the friction is strong. An oscillation that feeds itself, like the flutter of the Tacoma Narrows bridge, is a different phenomenon.

**RLC circuit.** A resistor, an inductor and a capacitor in series, with the charge obeying $L\ddot q+R\dot q+q/C=V(t)$. The transmitter of the Riis lighthouse resonated at 251.6 kilohertz. The analogy with mechanics exchanges mass and inductance, friction and resistance, stiffness and the inverse of the capacitance.

**Phasor.** The constant complex number that represents a sinusoidal quantity, with modulus equal to the amplitude and argument equal to the phase. In phasors a derivative becomes a multiplication by $i\omega$. The physical quantity is the real part of the phasor multiplied by $e^{i\omega t}$, and the phasor by itself is not a function of time.

**Impedance.** The ratio between the phasors of voltage and current, $Z=R+i(\omega L-1/(\omega C))$. For the lighthouse circuit its modulus falls to a minimum of 25 ohms at resonance and rises to 152 ohms at 240 kilohertz. The imaginary part, the reactance, changes sign as resonance is crossed.

**Quality factor.** The ratio between the natural angular frequency and the width of the half-power peak, equal to $2\pi$ times the energy stored divided by the energy dissipated in one cycle. It is about 63 for the lighthouse and tens of thousands for the quartz of the Duora observatory. Numerator and denominator have to be expressed in the same unit.

## Many coordinates {#molte}

**Normal mode.** A collective motion in which all the coordinates oscillate with the same angular frequency and fixed ratios between the amplitudes. In the trolleys with the springs of the Sene wreck the two modes are the in-phase motion and the opposite-phase one. Any other motion is a combination of modes, and usually is not a mode.

**Beats.** The slow modulation that appears when two oscillations of close angular frequencies are superposed, with an envelope that depends on their difference. In the laboratory the energy passed from one trolley to the other in about 2.2 seconds. During the beats the energy of each mode stays constant.

**Mass matrix.** The symmetric, positive definite matrix $M$ that writes the kinetic energy as $\tfrac12\dot x^TM\dot x$. For Cartesian coordinates it is diagonal, with the masses on the diagonal. Ignoring it and treating the problem as if all the masses were equal produces wrong frequencies and modes.

**Generalised eigenvalue problem.** The equation $Kv=\omega^2Mv$ that gives the angular frequencies and shapes of the modes of a system with stiffness matrix $K$. With the trolleys of masses 0.5 and 1.0 kilograms it supplies angular frequencies of 4.81 and 7.20 radians per second. It is brought back to an ordinary problem with the matrix $M^{-1/2}KM^{-1/2}$.

**Orthogonality with respect to the masses.** The property $v_i^TMv_j=0$ of modes with different angular frequencies. In the chain oxygen, carbon, oxygen the antisymmetric stretch is orthogonal to the translation in this sense and in no other. It is the product to use to break a motion down into its modes.

**Tuned mass damper.** A small mass with a spring tuned to the frequency of a force, which oscillates in opposition and cancels its effect on the structure. One of twenty kilograms was hung under the frame of the pump. It divides the original frequency into two close modes, and works badly if the force changes frequency.

## Molecules {#molecole}

**Reduced mass.** The quantity $\mu=m_1m_2/(m_1+m_2)$ that governs the vibration of two bound masses, smaller than both and close to the lighter one. For the bond between oxygen and hydrogen it is about 0.95 atomic units. It has to be used in place of the total mass, which describes the translation.

**Isotope effect.** The shift of a vibrational frequency when a nucleus is replaced by one of its isotopes, with the bond constant unchanged, according to the factor $\sqrt{\mu/\mu'}$. With deuterium the stretch of water falls by a factor of about 1.37. With an isotope of the heavy atom the shift is small.

**Counting the modes.** The rule that assigns $3N-6$ vibrational modes to a molecule of $N$ nuclei, $3N-5$ if it is linear. Water has three, carbon dioxide four. The number of bands observed may be smaller, because some modes are degenerate and others inactive.

**Symmetric and antisymmetric stretches.** The two modes of a linear molecule with three nuclei along the axis: in the first the central nucleus stays still, in the second it moves in the opposite direction to the two outer ones. For carbon dioxide they fall at 1388 and 2349 waves per centimetre. A model with a single spring constant predicts their order and gets the ratio wrong.

**Infrared activity.** The possibility that a mode absorbs infrared light to first order, which requires a derivative of the dipole different from zero with respect to the coordinate of the mode. The bands at 667 and 2349 waves per centimetre recorded at the Vapa station belong to active modes. The permanent dipole of the molecule is a wrong criterion.

**Symmetry species.** The label that describes how the coordinate of a mode is transformed under the symmetry operations of the molecule, with characters $+1$ or $-1$. The modes of water are written $2A_1+B_1$. A fundamental is infrared active if its species coincides with that of a component of the dipole.

## Waves and levels {#livelli}

**Standing wave.** A shape that oscillates in time without travelling, the sum of two waves that travel in opposite directions. The water of the Fenda pools rises at one edge while it falls at the other with a period of about five seconds. The frequencies allowed depend on the conditions at the edges.

**Boundary condition.** The constraint imposed on the solution at the ends of a region, like zero displacement at the nails of a string or zero velocity at the walls of a pool. It selects the shapes and the frequencies of the modes. Changing it, by opening an edge, changes the spectrum.

**Particle in a box.** The quantum model of a particle confined between infinitely high walls, with levels $E_n=n^2\pi^2\hbar^2/(2mL^2)$ and sinusoidal wave functions. For an electron in one nanometre the first level is about 0.38 electronvolts. The infinite walls are an idealisation, and real wells have few levels.

**Born’s rule.** The postulate by which the squared modulus of the normalised wave function is the probability density of the position. In the ground state of the box the particle is found more often in the centre. The density does not describe a trajectory, and the wave function by itself is not a probability.

**Superposition.** A linear combination of states, which is itself a possible state. With two levels of the box superposed with equal weights, an energy measurement gives each value with probability one half. It has to be kept distinct from a mixture, which has the same energy probabilities and a position density that does not move.

**Relative phase.** The difference between the phases of two superposed states, which grows in time with the angular frequency $(E_2-E_1)/\hbar$. It makes the probability density oscillate from one side of the box to the other. A phase common to the whole state leaves every measurement result unchanged.

## To check the entries {#verifica}

::: esercizio Linking terms and examples [base]
Match each term with its example: logarithmic decrement, isotope effect, tuned mass damper, boundary condition. Examples: the band of heavy water towards 2700 waves per centimetre; the zero velocity at the walls of a pool; the mast of the Isse station; the mass hung under the frame of the pump.
>>> soluzione
Logarithmic decrement and mast; isotope effect and heavy water; damper and mass under the frame; boundary condition and walls of the pool.
:::

::: esercizio A sentence to be put right [base]
Correct the sentence: “carbon dioxide has four modes, and since it does not have a permanent dipole none of them absorbs in the infrared”.
>>> soluzione
The count is right, the criterion wrong. The modes that make the dipole vary absorb: the antisymmetric stretch and the two bends. The symmetric stretch is inactive.
:::
