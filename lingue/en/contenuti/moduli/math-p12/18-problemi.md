---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from the three angular frequencies of a damped oscillator to the superposition of two levels in a box, by way of a tuned circuit, an isotope, the counting of the modes, the modes of two masses, a triatomic chain and a dipole function
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: harmonic oscillator and energy; damping and free response; forced oscillations and resonance; RLC circuit and energy balance; peak width and quality factor; normal modes of coupled oscillators; generalised problem and mass matrix; reduced mass and isotope effect; counting vibrational modes; symmetric and antisymmetric stretching; infrared activity and derivative of the dipole; symmetry of vibrational modes; particle in a box and energy levels; probability density and Born's rule; superposition of states and time phase
fonti: Matematica di base, course book, advanced topic P12 “Oscillazioni, molecole e quantizzazione”, problems from AV-P12.01 to AV-P12.09, taken up again with new data; original problems written for this planet
---
## The data {#dati}

Some problems take up situations of the colony {{colonia}} and of the nearby places: a tuned circuit like that of the lighthouse, the trolleys of the laboratory, the molecules of the air and of the hot spring. The others are abstract. When they are needed, use these constants: $h\approx4.136\cdot10^{-15}$ electronvolt seconds, $hc\approx1240$ electronvolt nanometres, $k_BT/(hc)\approx0.695$ waves per centimetre for every kelvin. The atomic masses are in atomic units: hydrogen 1.008, deuterium 2.014, chlorine 34.969. The first level of an electron in a box one nanometre long is 0.376 electronvolts.

## How to check a result {#verifica}

Every angular frequency should be compared with the others of the same system: the damped free one and that of the maximum of the displacement are smaller than the natural one, and the order never changes. A quality factor is checked in two independent ways, from the width of the peak and from the ratio between the quantities of the circuit. A normal mode is checked by substituting the vector in the equation of motion and an orthogonality by calculating the weighted product. For a probability density it is worth checking that the integral over the whole box is one and that the result respects the symmetries of the problem.

The problems of the first group ask for a single step, often a formula to be used with the right units. Those of the second combine two ideas, like a resonance and an energy balance. Those of the third ask you to reason about the structure of a model, about symmetry or about interpretation. Clementina Bertolini suggests noting beside every result the check used.

## Basic level {#base}

::: esercizio Three angular frequencies [base]
For $m=2$ kilograms, $k=72$ newtons per metre and $b=6$ kilograms per second, work out the natural angular frequency, the damped free one and that of the maximum of the forced displacement. By how much is the envelope reduced in 2 seconds?
>>> soluzione
$\omega_0=6$ and $\gamma=1.5$ per second; $\omega_d=\sqrt{33.75}\approx5.81$; $\Omega_r=\sqrt{31.5}\approx5.61$, which exists because $b^2=36<2mk=288$. The envelope is reduced by the factor $e^{-3}\approx0.050$.
:::

::: esercizio A slow circuit [base]
A series circuit has $L=0.25$ henries, $C=10$ microfarads and $R=50$ ohms. Find the natural frequency, the quality factor and the width of the peak in hertz.
>>> soluzione
$\omega_0=1/\sqrt{2.5\cdot10^{-6}}\approx632$ radians per second, $f_0\approx101$ hertz. $Q=\sqrt{0.25/10^{-5}}/50\approx3.2$. Width $R/L=200$ radians per second, about 32 hertz; check: $632/200\approx3.2$.
:::

::: esercizio Chlorine and deuterium [base]
Hydrogen chloride with chlorine-35 vibrates at about 2886 waves per centimetre. Estimate the wavenumber of deuterium chloride.
>>> soluzione
The reduced masses are about 0.980 and 1.904 units; the factor is $\sqrt{0.980/1.904}\approx0.717$, and the wavenumber predicted about 2070.
:::

::: esercizio Three molecules [base]
Count the vibrational modes of acetylene, linear with four nuclei, of nitrous oxide, linear with three nuclei, and of sulphur dioxide, bent with three nuclei.
>>> soluzione
Acetylene $3\cdot4-5=7$, nitrous oxide $3\cdot3-5=4$, sulphur dioxide $3\cdot3-6=3$.
:::

::: esercizio A narrower box [base]
An electron is in an ideal box 0.50 nanometres long. Find the first two levels and the wavelength of the photon that corresponds to the jump between them.
>>> soluzione
When $L$ is halved the energy quadruples: $E_1\approx1.50$ and $E_2\approx6.02$ electronvolts. The jump is about 4.51 electronvolts and $\lambda\approx1240/4.51\approx275$ nanometres, in the ultraviolet.
:::

## Intermediate level {#medio}

::: esercizio Charge and current [medio]
For the circuit of the problem “A slow circuit”, find the angular frequency of the free oscillations and that of the maximum of the amplitude of the forced charge, and compare them with the resonance of the current.
>>> soluzione
$\gamma=R/(2L)=100$ per second and $\omega_0^2=4\cdot10^5$. So $\omega_d=\sqrt{3.9\cdot10^5}\approx624.5$ and $\Omega_q=\sqrt{3.8\cdot10^5}\approx616.4$, while the current has its maximum at 632.5. With a low quality factor the three angular frequencies separate by a few per cent.
:::

::: esercizio Power at resonance [medio]
A series circuit with $R=15$ ohms is supplied at resonance by a peak voltage of 3 volts. Work out the peak current, the effective one, the mean power and the peak current at the half-power points.
>>> soluzione
$I_0=0.20$ amperes, $I_\text{eff}=I_0/\sqrt2\approx0.141$ amperes, power $RI_\text{eff}^2=0.30$ watts. At half power $I_0^2$ is halved, and the peak current is about 0.141 amperes: the same number as the effective current at the maximum, for a different quantity.
:::

::: esercizio Two starting displacements [medio]
Two equal masses are joined to each other and to the walls by three equal springs of constant $k$. Compare the motions and the energies that follow from the initial displacements $(a;\,a)$ and $(2a;\,0)$, with zero velocities.
>>> soluzione
$(a;\,a)$ excites only the in-phase mode, with angular frequency $\sqrt{k/m}$, and energy $ka^2$ because the central spring stays at rest. $(2a;\,0)$ is the sum of $(a;\,a)$ and $(a;\,-a)$: it contains both modes, with energies $ka^2$ and $3ka^2$, and the total $4ka^2$ coincides with the direct calculation of the three springs.
:::

::: esercizio The bend at two temperatures [medio]
The bend of carbon dioxide is at 667 waves per centimetre and is doubly degenerate. Estimate the relative fraction of molecules with a bend excited at 21 degrees and at the equilibrium temperature of the planet without the greenhouse effect, about $-29$ degrees.
>>> soluzione
At 294 kelvin $k_BT/(hc)\approx204$, and $2e^{-667/204}\approx0.077$. At 244 kelvin it is about 170, and $2e^{-3.93}\approx0.039$: the fraction is roughly halved.
:::

::: esercizio Ten oscillations [medio]
In a free oscillation the amplitude falls from 20.0 to 12.0 millimetres in ten periods. Find the logarithmic decrement, the damping ratio and the quality factor.
>>> soluzione
$\delta=\ln(20/12)/10\approx0.0511$, $\zeta\approx\delta/(2\pi)\approx0.0081$, $Q\approx1/(2\zeta)\approx62$.
:::

## Advanced level {#avanzato}

::: esercizio A chain with a heavy centre [avanzato]
In the chain of masses $m$, $M$, $m$ with two equal springs set $M=3m$. Work out the angular frequencies of the two stretches and check the weighted orthogonality of the vectors $(1;\,0;\,-1)$ and $(1;\,-2/3;\,1)$ with each other and with the translation.
>>> soluzione
$\omega_s=\sqrt{k/m}$ and $\omega_a=\sqrt{(k/m)(1+2/3)}\approx1.29\sqrt{k/m}$. The weighted products are $m-m=0$, $m+3m\cdot(-2/3)+m=0$ and $m+0-m=0$.
:::

::: esercizio A dipole function [avanzato]
A model with a centre of symmetry has a mode $Q_s$ that keeps the inversion and a mode $Q_a$ that breaks it, and the dipole along the axis is $\mu_d=\beta Q_a+\eta Q_sQ_a+\kappa Q_a^3$ with $\beta\neq0$. Which fundamentals are active to first order at equilibrium? Why do no terms with $Q_s$ alone appear, and what role does the mixed term have?
>>> soluzione
At equilibrium $\partial\mu_d/\partial Q_a=\beta\neq0$ and $\partial\mu_d/\partial Q_s=\eta Q_a=0$: only the antisymmetric mode is active. The dipole changes sign under inversion, like $Q_a$, while every function of $Q_s$ alone stays unchanged, so it cannot contribute. The mixed term allows weak combination bands in which the two modes are excited together.
:::

::: esercizio A third of the box [avanzato]
For the state with quantum number $n$ of the box, work out the probability of finding the particle in $[0,L/3]$. Evaluate the result for $n=1$ and $n=3$ and comment on it.
>>> soluzione
$P_n=\int_0^{L/3}\tfrac2L\sin^2(n\pi x/L)\,dx=\tfrac13-\tfrac{\sin(2n\pi/3)}{2n\pi}$. For $n=1$ about 0.196, less than a third because the density is concentrated in the centre; for $n=3$ exactly a third, because the interval contains one whole antinode of the three.
:::

::: esercizio Doubling the confinement [avanzato]
Compare the eigenstates with the same index $n$ of two ideal boxes of lengths $L$ and $L/2$: how do the energy, the maximum amplitude of the normalised function and the maximum density change? Explain why the comparison does not describe a process in time.
>>> soluzione
The energy is multiplied by 4, the maximum amplitude goes from $\sqrt{2/L}$ to $\sqrt{4/L}$, that is by $\sqrt2$, the maximum density doubles. The comparison concerns two different systems; to describe what happens if the walls move a dynamical model that the problem does not specify would be needed.
:::

::: esercizio Two levels that interfere [avanzato]
An electron in a box one nanometre long is in the superposition with equal weights of the first two levels. Find the period with which the density oscillates and, knowing that the mean position is $\tfrac L2-\tfrac{16L}{9\pi^2}\cos\frac{(E_2-E_1)t}\hbar$, its extreme values. What probabilities do the two energies have at every instant?
>>> soluzione
$E_2-E_1=3E_1\approx1.13$ electronvolts and the period is $h/(E_2-E_1)\approx3.7$ femtoseconds. The mean position oscillates between about $0.320L$ and $0.680L$. The probabilities of the energies remain one half each at every instant, because the phase factors have modulus one.
:::
