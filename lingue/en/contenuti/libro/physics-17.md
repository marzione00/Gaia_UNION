---
unit: physics-17
titolo: Waves and superposition
sottotitolo: Mechanical waves, sound and spectrum
volume: Physics volume
fonte: Dispensa di fisica, sections 0.33, 0.37, 5.9-5.12 and materials from sections 0.22, 5.14, 5.15
origine: dispensa
---
## Before you start {#apertura}

A disturbance travels along a taut guide. The profile seems to move from one end to the other, while every stretch of the guide oscillates about its own rest position. The wave carries energy and information, and the material stays near its place along the whole path.

The chapter deals with mechanical waves, propagation and energy transport, superposition, reflection and standing waves, sound with its speed, intensity, resonance and Doppler effect, spectra, dispersion and impedance. The final mathematical sections present partial differential equations and Fourier analysis with sampling. The chapter assumes [harmonic oscillations](unit:physics-16).

## Mechanical waves: propagation and energy transport {#s-5-9}

A wave disturbance carries energy and information without moving the matter of the medium in bulk. In a string, every element oscillates mostly transversely while the shape of the wave moves along the string; in sound, the particles of the medium oscillate mostly along the direction of propagation. The speed of the wave must be kept distinct from the instantaneous velocity of the particles of the medium.

A shape that propagates towards $+x$ without deforming can be written

$$y(x,t)=f(x-vt),$$

while $f(x+vt)$ propagates towards $-x$. For a sinusoidal wave,

::: legge Travelling harmonic wave
$$y(x,t)=A\cos(kx-\omega t+\varphi),$$

$$k=\frac{2\pi}{\lambda},
\qquad
\omega=2\pi f,
\qquad
v=\frac{\omega}{k}=\lambda f.$$
:::

### Wave equation and speed on a string {#equazione-delle-onde-e-velocita-su-una-corda}

For small slopes, a uniform string of linear density $\mu$ under tension $\mathcal T$ satisfies

::: legge One-dimensional wave equation
$$\frac{\partial^2 y}{\partial t^2}=v^2\frac{\partial^2y}{\partial x^2},
\qquad
v=\sqrt{\frac{\mathcal T}{\mu}}.$$
:::

The speed depends on the properties of the medium and on the tension, and is independent of the amplitude as long as linearity and small deformations hold. Increasing the tension makes propagation faster; increasing the mass per unit of length slows it down.

A sinusoidal wave on a string carries kinetic and elastic energy. The average power is

::: legge Average power carried by a string
$$\overline P=\frac12\mu v\omega^2A^2.$$
:::

The quadratic dependence on amplitude and frequency explains why small changes in the oscillation can change the energy flux a lot.

::: esempio Fundamental frequency of a string
A string $L=0.650\un{m}$ long has linear density $\mu=5.00\times10^{-3}\un{kg/m}$ and is stretched with $\mathcal T=120\un{N}$. The speed of the waves is

$$v=\sqrt{\frac{120}{5.00\times10^{-3}}}=155\un{m/s}.$$

With fixed ends, the fundamental has $\lambda_1=2L$ and

$$f_1=\frac{v}{2L}=\frac{154.9}{1.30}=119\un{Hz}.$$

The frequency would change as $\sqrt{\mathcal T}$, more slowly than in direct proportion to the tension.
:::

::: errore The wave advances, the medium in general does not
In a harmonic wave on a string, a material point oscillates about its equilibrium position and can have a transverse velocity very different from $v$. The speed $v=\lambda f$ describes the propagation of the phase or of the shape in the non-dispersive model.
:::

## Superposition, reflection and standing waves {#s-5-10}

In a linear medium, if $y_1$ and $y_2$ are solutions, $y_1+y_2$ is one too. Coherent waves can strengthen or cancel each other locally; interference redistributes the energy in space, and the total energy is unchanged. The relative phase decides the result.

Two equal sinusoidal waves that travel in opposite directions produce

::: legge Standing wave
$$y(x,t)=2A\sin(kx)\cos(\omega t).$$
:::

The nodes, where the amplitude is always zero, are separated by $\lambda/2$; the antinodes lie halfway between consecutive nodes. There is no net average transport of energy along an ideal standing wave, because the fluxes of the two opposite waves balance.

For a string of length $L$ fixed at both ends, the boundary conditions require

::: legge Normal modes of a fixed string
$$\lambda_n=\frac{2L}{n},
\qquad
f_n=\frac{nv}{2L},
\qquad n=1,2,3,\ldots$$
:::

The fundamental is $n=1$; the following values are harmonics. A driving force close to a natural frequency can feed that mode effectively, while the real amplitude is limited by dissipation and nonlinearity.

::: sintesi Reflection and boundary conditions
A fixed end imposes zero displacement and produces a node. An ideal free end imposes zero transverse force and produces a displacement antinode. The phase of the reflection depends on the type of constraint: before stating it, identify the boundary condition.
:::

## Sound: speed, intensity, resonance and Doppler {#s-5-11}

Ordinary sound in a fluid is a longitudinal mechanical wave of compressions and rarefactions. For small disturbances in a medium with bulk modulus $B$ and density $\rho$,

::: legge Speed of sound
$$v=\sqrt{\frac{B}{\rho}}.$$
:::

In an ideal gas the local transformation is approximately adiabatic, so $B=\gamma p$ and $v=\sqrt{\gamma p/\rho}=\sqrt{\gamma RT/M}$. The speed depends on the medium and on the temperature; in a non-dispersive medium it is the same at every frequency.

The intensity is the average power that crosses the unit of area,

$$I=\frac{P}{A}.$$

For a plane sinusoidal sound wave, calling $s_m$ the displacement amplitude of the particles of the medium and $\Delta p_m$ the pressure amplitude,

::: legge Intensity of a harmonic sound wave
$$I=\frac12\rho v\omega^2s_m^2
  =\frac{(\Delta p_m)^2}{2\rho v}.$$
:::

These relations hold in the linear regime and for plane travelling waves; close to a source or in a reverberant field the local relation between pressure, velocity of the particles and energy flux can be more complex.

For an isotropic point source of power $P_s$, without absorption or reflections,

$$I(r)=\frac{P_s}{4\pi r^2}.$$

The logarithmic scale of sound levels is

::: legge Sound level
$$\beta=(10\,\mathrm{dB})\log_{10}\!\left(\frac{I}{I_0}\right),
\qquad
I_0=1.0\times10^{-12}\un{W/m^2}.$$
:::

An increase of $10\un{dB}$ corresponds to an intensity ten times as large; doubling the intensity increases the level by about $3\un{dB}$. Levels in decibels do not add up as linear intensities do.

::: esempio Level at a distance from an ideal source
A source emits $P_s=2.0\un{mW}$ isotropically. At $r=5.0\un{m}$,

$$I=\frac{2.0\times10^{-3}}{4\pi(5.0)^2}=6.37\times10^{-6}\un{W/m^2},$$

$$\beta=10\log_{10}\!\left(\frac{6.37\times10^{-6}}{10^{-12}}\right)=68.0\un{dB}.$$

Walls, directionality, atmospheric absorption and background noise can make the real measurement very different.
:::

### Air columns and harmonics {#colonne-d-aria-e-armoniche}

In a pipe the air vibrates like a string, with standing waves of pressure. At an open end the pressure stays equal to the external one and there is a displacement antinode; at a closed end the air cannot move and there is a displacement node. The wavelengths allowed are those that respect these conditions.

A pipe open at both ends contains half a wavelength, one wavelength, three half wavelengths and so on; a pipe closed at one end contains a quarter of a wavelength, three quarters, five quarters. With $c$ the speed of sound and $L$ the length of the pipe,

::: legge Harmonics of a pipe
$$\text{open: } f_n=\frac{nc}{2L},\quad n=1,2,3,\dots
\qquad
\text{closed at one end: } f_n=\frac{nc}{4L},\quad n=1,3,5,\dots$$
:::

The closed pipe has only the odd harmonics, and its fundamental is an octave below that of an open pipe of equal length. For this reason a clarinet, which behaves like a closed pipe, plays lower than a flute of the same length. In air at 20 °C the speed of sound is about $343\un{m/s}$.

### Doppler effect in the medium {#effetto-doppler-nel-mezzo}

For a source and a detector that move, with respect to the medium, along the line joining them,

::: legge Classical Doppler effect for sound
$$f'=f\frac{v\pm v_D}{v\mp v_S}.$$
:::

The signs are chosen so that approach increases $f'$ and recession decreases it. The velocities $v_D$ and $v_S$ are both measured with respect to the medium. This classical formula differs from the relativistic one for light.

::: errore Emitted frequency, frequency in the medium and detected frequency
A moving source changes the distance between the wavefronts in the medium; a moving detector meets the fronts at a different rate. The two effects enter different parts of the formula. Using only the relative source-detector velocity can give a wrong result when the medium defines a physical frame, as for sound in air with wind.
:::

## Real waves: spectrum, dispersion and impedance {#s-5-12}

An infinite sinusoid is an elementary model. A localised pulse or a complex sound requires a superposition of wavenumbers:

$$y(x,t)=\int A(k)e^{i[kx-\omega(k)t]}\,\dd k.$$

Spatial localisation and spectral width are linked: a narrow packet requires many $k$ components. If $\omega$ is proportional to $k$, all the components travel at the same speed and the shape is preserved; if the relation is nonlinear, the packet deforms.

::: approfondimento Proof: group velocity of a narrow packet
**Assumptions.** The spectrum is concentrated around $k_0$ and $\omega(k)$ is regular.

**Steps.** Expanding the dispersion to first order,

$$\omega(k)\simeq\omega_0+(k-k_0)\left.\frac{\dd\omega}{\dd k}\right|_{k_0}.$$

The fast phase travels with $v_\phi=\omega_0/k_0$, while the envelope depends on

$$x-\left.\frac{\dd\omega}{\dd k}\right|_{k_0}t.$$

Therefore

$$v_g=\left.\frac{\dd\omega}{\dd k}\right|_{k_0}.$$

**Physical meaning.** The phase velocity describes the motion of the crests; the group velocity describes the motion of the envelope in a weakly dispersive medium.

**Limits of validity.** For wide spectra, strong absorption or anomalous dispersion, identifying $v_g$ with the velocity at which information is carried requires caution.
:::

![Schematic packet: envelope and crests can advance at different speeds.](fig/physics-17-01.svg "357x181")

### Shock waves and the Mach number {#onde-d-urto-e-numero-di-mach}

If a source exceeds the speed of sound, the fronts emitted at successive instants accumulate on a cone. Geometry gives

$$\sin\theta=\frac{c}{v}=\frac1M.$$

The Mach cone describes the orientation of the front; the thickness and the dissipation of the shock require compressible fluid dynamics.

![Section of the Mach cone for $M=2.5$. Every front has radius $c\Delta t$ and its centre at a distance $v\Delta t$ from the present source: the lines are tangent to all the fronts, with $\sin\theta=c/v$.](fig/physics-17-02.svg "618x239")

## Partial differential equations and boundary conditions {#s-0-33}

::: nota For those who go on to university
This section uses tools of university courses, such as partial derivatives, operators and integrals over lines and surfaces. The course of the unit and its tests do without them: the section can be read later on, or skipped.
:::

When a quantity depends on both position and time, its evolution is often described by a partial differential equation. The **Laplacian** of a scalar field is

$$\nabla^2u=
\frac{\partial^2u}{\partial x^2}+
\frac{\partial^2u}{\partial y^2}+
\frac{\partial^2u}{\partial z^2}.$$

It compares the local value with the surrounding values and measures an overall spatial curvature.

Three fundamental equations show different roles of the same operator:

$$\frac{\partial u}{\partial t}=D\nabla^2u
\qquad\text{(diffusion)},$$

$$\frac{\partial^2u}{\partial t^2}=c^2\nabla^2u
\qquad\text{(wave)},$$

$$i\hbar\frac{\partial\psi}{\partial t}
=-\frac{\hbar^2}{2m}\nabla^2\psi+V(\vect r,t)\psi
\qquad\text{(Schrödinger, non-relativistic particle)}.$$

In diffusion irregularities are smoothed out; in the wave equation a disturbance propagates; in the Schrödinger equation a complex amplitude evolves and the Laplacian appears in the kinetic energy term. The form shown holds for a single spinless particle in a scalar potential; electromagnetic fields, spin or many-particle systems require a richer Hamiltonian. The three equations differ in time order, in the meaning of the variables and in the conditions required, so one cannot stand in for another.

A solution is determined by the equation together with the initial conditions and the boundary conditions. A fixed string imposes $u(0,t)=u(L,t)=0$; an insulating wall imposes zero normal heat flux; a bound wave function must be normalisable and satisfy the conditions of the potential. In discrete form, the second spatial derivative in one dimension can be estimated with

$$\frac{\partial^2u}{\partial x^2}(x_i,t)
\simeq
\frac{u_{i+1}(t)-2u_i(t)+u_{i-1}(t)}{(\Delta x)^2}.$$

The relation links the continuous equation to the simulation on a grid.

::: approfondimento Waves and tools of modern physics
Complex numbers and Fourier transforms describe amplitude, phase and spectrum; matrices and eigenvalues describe transformations and normal modes; probability organises measurements, fluctuations and quantum results.
:::

## Waves, frequencies, Fourier analysis and sampling {#s-0-37}

::: storia The heat problem and the decomposition into harmonics
Fourier developed trigonometric series while studying the conduction of heat. The idea of representing complicated profiles as sums of sines and cosines raised objections, partly because the modern concept of function and the conditions for convergence were not yet fully established. The later work of Dirichlet, Riemann and others made the mathematical conditions more precise. The same strategy is today the basis of the analysis of sounds, images, electrical signals and wave states: we pass from time or space to the frequencies that make up the signal.  [1, 2](#fonti)
:::

A sinusoidal function

$$y(t)=A\cos(\omega t+\phi)$$

is characterised by amplitude $A$, angular frequency $\omega$, phase $\phi$, period $T=2\pi/\omega$ and frequency $f=1/T=\omega/(2\pi)$. A translation in time changes the phase; a change in amplitude leaves the period unchanged.

Fourier analysis represents, under appropriate assumptions, a periodic signal as a sum of sines and cosines at frequencies that are multiples of the fundamental. For non-periodic signals a continuous spectrum is introduced. The same language recurs in mechanical vibrations, sound, optics, circuits, spectroscopy and quantum mechanics.

The sum of two neighbouring oscillations,

$$\cos\omega_1t+\cos\omega_2t
=2\cos\left(\frac{\omega_1-\omega_2}{2}t\right)
\cos\left(\frac{\omega_1+\omega_2}{2}t\right),$$

produces beats: a fast oscillation modulated by a slow envelope.

A digital signal is sampled at intervals $\Delta t$, with sampling frequency $f_s=1/\Delta t$. To reconstruct a sinusoid without ambiguity, in ideal conditions, $f_s>2f_{max}$ is necessary. If the sampling is too slow, different frequencies produce the same samples: this is the phenomenon of aliasing.

## Summary and self-check {#sintesi}

::: metodo How to analyse a real oscillator
1. Identify the equilibrium configuration and choose the coordinate measured with respect to it.
2. Establish whether the restoring force is linear over the range of motion considered and estimate the natural angular frequency.
3. Clarify the physical input: applied force, displacement of the base, impulse or initial condition.
4. Assess the dissipation by observing the decay, the width of the resonance or the phase lag, without automatically assuming viscous friction.
5. Separate transient and steady state and specify which quantity is maximised when speaking of resonance.
6. Check the amplitude, saturation, end stops and the presence of other modes; if these effects are relevant, abandon the linear model with one degree of freedom.
7. Compare the result with orders of magnitude, experimental data and the stated conditions of validity.
:::

::: sintesi Self-check
1. Which property distinguishes simple harmonic motion from motion that is only periodic?
2. Why is the natural angular frequency of an ideal mass-spring system independent of the amplitude?
3. In a vertical spring, what changes and what stays the same compared with the horizontal case?
4. Where are kinetic energy and potential energy greatest during a cycle?
5. Why does the elementary formula of the pendulum require small angles in radians?
6. What is the physical difference between critical damping and underdamping?
7. What determines the steady-state amplitude of a driven oscillator?
8. Why does a real resonance not produce an infinite amplitude?
9. How are beats and normal modes recognised?
10. What is the difference between the speed of propagation of the wave and the velocity of the particles of the medium?
11. On which properties does the speed of a wave on a string depend?
12. Why does a fixed string allow only discrete frequencies?
13. How are an intensity ratio and a difference of level in decibels converted into each other?
14. Why must the velocities in the acoustic Doppler effect be referred to the medium?
15. In what sense is the harmonic model universal and still approximate?
:::

::: sintesi Conceptual summary
Simple harmonic motion arises from a linear restoring force about a stable equilibrium. In the mass-spring system Newton’s second law leads to $\omega_0=\sqrt{k/m}$; the energy balance describes the periodic exchange between kinetic and potential energy, while the phase portrait also keeps the information about the direction of motion. The pendulum and the torsional oscillator become harmonic only after a linearisation.

Damping and driving introduce dissipation, transients, phase and different notions of resonance. Beats and normal modes show how superposition organises coupled systems. In the continuous limit, the same structure leads to travelling waves, energy transport, interference and standing modes; sound adds intensity, resonances in air columns and the Doppler effect with respect to the medium.

The formulas hold within precise assumptions on linearity, amplitude, parameters, boundary conditions and type of excitation, and each must be used with those in mind.
:::

::: approfondimento From oscillators to waves and to the thermodynamics of solids
In a solid the atoms are coupled by their interactions, and their collective motion is organised into normal modes. The energy stored in these modes contributes to the heat capacity; their propagation takes part in energy transport, and the anharmonicity of the bonds is essential for understanding thermal expansion. The [chapter “Heat and heat capacity”](unit:physics-19) takes up these results again to link the harmonic model to the macroscopic properties of solids, clarifying also why the classical description fails at low temperatures.
:::

::: sintesi Short test: oscillations and waves
1. An ideal harmonic oscillator passes through its equilibrium position. At that instant is the velocity zero, the acceleration, or both?
2. For a mass-spring system, how does the period change if only the mass becomes four times as large? And if only the spring constant becomes four times as large?
3. An ideal oscillator of amplitude $A$ is at $x=A/2$. What fraction of the mechanical energy is elastic potential energy and what fraction kinetic?
4. Two sounds have frequencies $440\un{Hz}$ and $442\un{Hz}$. Calculate the beat frequency and the time between two consecutive maxima of the envelope observed.
:::

::: approfondimento Essential answers: oscillations
1. The acceleration is zero; the magnitude of the velocity is at its maximum and non-zero if $A>0$. Go back to *Harmonic motion* and the relation $a=-\omega_0^2x$.
2. From $T=2\pi\sqrt{m/k}$: the period doubles in the first case and is halved in the second. Go back to *Mass-spring oscillator*.
3. $U/E=x^2/A^2=1/4$; $K/E=3/4$. Go back to the treatment of the energy of the harmonic oscillator.
4. $f_b=|442-440|=2\un{Hz}$ and $T_b=1/f_b=0.50\un{s}$. Go back to *Superposition, beats and coupled oscillators*.
:::

## Glossary {#glossario}

- **Boundary condition**: Constraint imposed on the values of a field or of its derivatives on the edge of the region studied.
- **Laplacian**: Operator $\nabla^2$ that adds up the second spatial derivatives and measures the overall local curvature of a scalar field.
- **Interference**: Coherent superposition of fields with an intensity that depends on the phase difference.
- **Group velocity**: Derivative $\dd\omega/\dd k$ that describes how the envelope of a packet narrow in frequency advances.

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Partial differential equations and boundary conditions {#equazioni-alle-derivate-parziali-e-condizioni-al-contorno}

::: esercizio Normal modes of a fixed string [avanzato]
A string $L=0.80\un{m}$ long, fixed at both ends, transmits waves with speed $c=160\un{m/s}$. The allowed modes have the form

$$u_n(x,t)=A_n\sin\left(\frac{n\pi x}{L}\right)\cos(\omega_nt+\phi_n),
\qquad n=1,2,3,\ldots$$

Find the wavelength and the frequency of the first three modes. Explain why an arbitrary wavelength does not satisfy the constraints at the ends.

![](fig/physics-17-03.svg "349x158")
>>> soluzione
**Geometrical condition.**  The ends must be nodes. The length $L$ must therefore hold a whole number of half wavelengths:

$$L=n\frac{\lambda_n}{2}.$$

**Wavelengths.**

$$\lambda_n=\frac{2L}{n}.$$

Therefore

$$\lambda_1=1.60\un{m},\qquad
\lambda_2=0.80\un{m},\qquad
\lambda_3=0.533\un{m}.$$

**Frequencies.**  Since $f_n=c/\lambda_n$,

$$f_n=\frac{nc}{2L}.$$

We obtain

$$f_1=100\un{Hz},\qquad
f_2=200\un{Hz},\qquad
f_3=300\un{Hz}.$$

**Interpretation.**  An arbitrary wavelength would leave one end or both with a non-zero displacement. The boundary conditions therefore select a discrete spectrum of frequencies: the same idea returns in the electromagnetic modes of a cavity and in quantum bound states.
:::

### Waves, frequencies, Fourier analysis and sampling {#onde-frequenze-analisi-di-fourier-e-campionamento}

::: esercizio Beats between two neighbouring frequencies [avanzato]
Two tuning forks produce frequencies $f_1=440\,\mathrm{Hz}$ and $f_2=444\,\mathrm{Hz}$. Find the frequency of the fast oscillation and the beat frequency. How many complete beat periods pass in $5\,\mathrm{s}$?

![](fig/physics-17-04.svg "297x136")
>>> soluzione
**Fast frequency.**  The central frequency is

$$f_c=\frac{f_1+f_2}{2}=442\un{Hz}.$$

**Beat frequency.**  The frequency with which the intensity envelope is repeated is

$$f_b=|f_2-f_1|=4\un{Hz}.$$

**Beat periods in five seconds.**

$$N=f_b\Delta t=4\cdot5=20.$$

In five seconds twenty complete periods of the envelope therefore pass. The ear perceives a tone close to $442\,\mathrm{Hz}$ whose intensity grows and decreases with frequency $4\,\mathrm{Hz}$. Counting the single maxima in a closed interval would also require specifying the initial phase and the convention on the end points.
:::

::: esercizio Sampling and aliasing [avanzato]
A sensor samples at $f_s=100\,\mathrm{Hz}$. Establish whether sinusoids of $30\,\mathrm{Hz}$, $45\,\mathrm{Hz}$ and $70\,\mathrm{Hz}$ can be reconstructed without aliasing in the ideal case. Find the apparent frequency of the $70\,\mathrm{Hz}$ signal.

![](fig/physics-17-05.svg "387x135")
>>> soluzione
**Nyquist frequency.**

$$f_N=\frac{f_s}{2}=50\un{Hz}.$$

**Signals below Nyquist.**  The frequencies $30\,\mathrm{Hz}$ and $45\,\mathrm{Hz}$ are lower than $50\,\mathrm{Hz}$ and can be reconstructed in the ideal case.

**Signal at $70\,\mathrm{Hz}$.**  It is above Nyquist and produces aliasing. The apparent frequency in the band $[0,f_s/2]$ is

$$f_{alias}=|f-f_s|=|70-100|=30\un{Hz}.$$

**Interpretation.**  The samples of a sinusoid at $70\,\mathrm{Hz}$ coincide with those of a sinusoid at $30\,\mathrm{Hz}$ with a suitable phase. An anti-aliasing filter must attenuate the frequencies above Nyquist before sampling.
:::

### Summary problems: mathematical tools and vectors {#problemi-di-sintesi-strumenti-matematici-e-vettori}

::: esercizio Frequency, period and wavelength [medio]
A tone has frequency $440\un{Hz}$ and propagates in air at $343\un{m/s}$. Calculate the period and the wavelength.
>>> soluzione
**Period.**  $T=1/f=0.00227\un{s}$.

**Wavelength.**  $\lambda=v/f=0.780\un{m}$.
:::

### Summary problems: oscillations, waves and sound {#problemi-di-sintesi-oscillazioni-onde-e-suono}

::: esercizio Speed on a taut string [base]
A string has tension $120\un{N}$ and linear density $0.015\un{kg/m}$. Calculate the speed of the waves.
>>> soluzione
**Relation.**

$$v=\sqrt{T/\mu}=89.4\un{m/s}.$$
:::

::: esercizio Average power of a wave on a string [base]
A string with $\mu=0.01\un{kg/m}$ carries a sinusoidal wave of amplitude $0.004\un{m}$, frequency $60\un{Hz}$ and speed $80\un{m/s}$. Calculate the average power.
>>> soluzione
**Formula.**

$$\overline P=\frac12\mu\omega^2A^2v=0.910\un{W}.$$
:::

::: esercizio Third harmonic of a string [medio]
A string $1.2\un{m}$ long is fixed at its ends and the waves travel at $90\un{m/s}$. Calculate the frequency and wavelength of the third harmonic.
>>> soluzione
**Condition.**  $\lambda_n=2L/n=0.800\un{m}$.

**Frequency.**  $f_n=nv/(2L)=112\un{Hz}$.
:::

::: esercizio Pipe closed at one end [medio]
A pipe $0.75\un{m}$ long is closed at one end. Calculate the fundamental and the next harmonic, with $c=343\un{m/s}$ and neglecting end corrections.
>>> soluzione
**Odd series.**  $f_1=c/(4L)=114\un{Hz}$.

**Next.**  Only odd multiples are allowed: $f_3=3f_1=343\un{Hz}$.
:::

::: esercizio Sound level [base]
Calculate the sound level of an intensity $I=10^{-6}\un{W/m^2}$ with respect to $I_0=10^{-12}\,\mathrm{W/m^2}$.
>>> soluzione
**Definition.**  $\beta=10\log_{10}(I/I_0)=60.0\un{dB}$.
:::

::: esercizio Spherical decrease of intensity [base]
A point source produces intensity $2\un{W/m^2}$ at $3\un{m}$. What is the intensity at $12\un{m}$, without absorption?
>>> soluzione
**Conservation of power.**  $I\propto1/r^2$.

$$I_2=I_1(r_1/r_2)^2=0.125\un{W/m^2}.$$
:::

::: esercizio Approaching siren [base]
A sound source of frequency $600\un{Hz}$ approaches an observer at rest at $25\un{m/s}$. With $c=343\un{m/s}$, calculate the frequency observed.
>>> soluzione
**Moving source.**

$$f'=f\frac{c}{c-v_s}=647\un{Hz}.$$
:::

::: esercizio Mach cone [medio]
An aircraft travels at $510\un{m/s}$ in air where sound travels at $340\un{m/s}$. Calculate the Mach number and the half-angle of the cone.
>>> soluzione
**Mach.**  $M=v/c=1.50$.

**Geometry.**  $\sin\theta=1/M$, so $\theta=41.8^\circ$.
:::

::: esercizio Quadratic dispersion: phase and group [avanzato]
In a dispersive medium $\omega=\alpha k^2$ holds with $\alpha=0.4\un{m^2/s}$. For $k_0=5\un{m^{-1}}$ calculate the phase and group velocities.
>>> soluzione
**Phase.**  $v_\phi=\omega/k=\alpha k_0=2.00\un{m/s}$.

**Group.**  $v_g=d\omega/dk=2\alpha k_0=4.00\un{m/s}$.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (sections 0.33, 0.37, 5.9-5.12 and materials from sections 0.22, 5.14, 5.15), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. J. Fourier, *Théorie analytique de la chaleur*, Firmin Didot, Paris, 1822.
2. V. J. Katz, *A History of Mathematics: An Introduction*, 3rd edition, Addison-Wesley, Boston, 2009.
