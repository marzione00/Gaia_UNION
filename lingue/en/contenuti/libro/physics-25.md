---
unit: physics-25
titolo: Photons and quantised energy
sottotitolo: Quanta, matter waves and wave mechanics
volume: Physics volume
fonte: Dispensa di fisica, sections 0.35, 8.1-8.10 and materials of sections 8.11, 8.12, 8.13
origine: dispensa
---
## Before you start {#apertura}

Two sources emit light of different colours. For the same number of photons the total energies differ, because each photon carries an energy proportional to the frequency. To compare the sources we must distinguish the energy of the single photon from the overall intensity of the beam.

The chapter goes over the crisis of classical physics and the birth of quanta, Bohr’s atom and matter waves, the wave function and the Schrödinger equation, free particles, steps and barriers, confinement and the harmonic oscillator, angular momentum and atoms, molecules and solids, and finally special relativity and nuclear physics. It is the longest chapter of the volume and is best read in stages. The chapter assumes [electromagnetic waves](unit:physics-24).

## The crisis of classical physics and the birth of quanta {#s-8-1}

![](fig/physics-25-01.svg "238x156")

At the end of the nineteenth century Newtonian mechanics, thermodynamics and Maxwell’s electromagnetism formed a theoretical construction of extraordinary effectiveness. The theory was still unfinished, however. Some problems were far more than experimental details: they called into question the classical way of describing energy, radiation and matter.

Among the main signals were the spectrum of thermal radiation, the dependence of the photoelectric effect on frequency, the line spectra of atoms, the stability of atoms and, shortly afterwards, the Compton scattering of X-rays. The answer came as a transformation lasting decades, in which classical concepts were first corrected, then reorganised into a new mathematical structure.

::: storia From 1900 to 1927: an essential chronology
In 1900 Planck introduced discrete elements of energy to reproduce the black-body spectrum  [1](#fonti). In 1905 Einstein interpreted radiation as composed, in certain processes, of quanta of energy $h\nu$ and explained the photoelectric effect  [2](#fonti). Rutherford brought to light the atomic nucleus; in 1913 Bohr proposed quantised stationary orbits for hydrogen  [3](#fonti). In 1923 Compton observed a change of wavelength that could be interpreted as a collision between photon and electron  [4](#fonti). De Broglie extended the duality to matter, associating $\lambda=h/p$ with particles  [5](#fonti). In 1925 Heisenberg built matrix mechanics and Pauli formulated the exclusion principle. In 1926 Schrödinger formulated wave mechanics  [6](#fonti) and Born proposed the probabilistic interpretation  [7](#fonti). In 1927 Davisson and Germer observed electron diffraction  [8](#fonti), while Heisenberg formulated the uncertainty relations  [9](#fonti).
:::

::: nota Revolution does not mean erasure
Quantum mechanics does not make classical mechanics false within its domain. For actions much larger than $\hbar$, localised packets and interactions with many degrees of freedom, quantum predictions tend to the classical ones. A new theory must reproduce the reliable results of the previous one in the appropriate limits: this requirement is the correspondence principle.
:::

### Thermal radiation and the black body {#radiazione-termica-e-corpo-nero}

An ideal **black body** absorbs all incident radiation and, in thermal equilibrium, emits a spectrum that depends only on the temperature. A cavity with a small hole is a good approximation: the radiation that enters undergoes many reflections and has a low probability of leaving without being absorbed.

The classical theory of the electromagnetic modes of the cavity, combined with equipartition, leads to the Rayleigh–Jeans law

$$u_\nu^{\mathrm{RJ}}(T)=\frac{8\pi\nu^2}{c^3}k_{\mathrm B}T,$$

which grows without limit at high frequencies. The integral over all frequencies diverges: this is the so-called *ultraviolet catastrophe*. The root of the problem is the use of classical equipartition for every mode of the field.

Planck obtained the correct spectrum by assuming that the energy exchanges of the material oscillators took place in multiples of $h\nu$. The spectral energy density per unit frequency is

::: legge Planck’s law
$$u_\nu(T)=\frac{8\pi h\nu^3}{c^3}\frac{1}{e^{h\nu/(k_{\mathrm B}T)}-1}.$$

The corresponding spectral radiance per unit wavelength is

$$B_\lambda(T)=\frac{2hc^2}{\lambda^5}\frac{1}{e^{hc/(\lambda k_{\mathrm B}T)}-1}.$$
:::

Energy density and radiance are linked, for isotropic radiation in equilibrium, by $u_\nu=4\pi B_\nu/c$ and $u_\lambda=4\pi B_\lambda/c$. The passage between descriptions per unit frequency and per unit wavelength also requires the Jacobian:

$$u_\nu\,|\dd\nu|=u_\lambda\,|\dd\lambda|,
\qquad
B_\nu\,|\dd\nu|=B_\lambda\,|\dd\lambda|.$$

It is therefore not enough to substitute $\nu=c/\lambda$ formally into the formula.

Two macroscopic results follow from Planck’s law:

::: legge Wien’s and Stefan–Boltzmann laws
$$\lambda_{\max}T=b,\qquad b\simeq2.898\times10^{-3}\un{m\,K},$$

$$j^\star=\sigma T^4,
\qquad \sigma\simeq5.670374419\times10^{-8}\un{W/(m^2\,K^4)}.$$
:::

The first locates the maximum of $B_\lambda$; the second gives the power emitted per unit area by a black surface.

::: errore Maximum in frequency and maximum in wavelength
The maximum of $B_\nu$ and that of $B_\lambda$ do not represent the same set of photons expressed with two different labels. The densities refer to different intervals; therefore $\lambda_{\max}$ is not equal to $c/\nu_{\max}$.
:::

### Photoelectric effect: the discrete energy of radiation {#effetto-fotoelettrico-energia-discreta-della-radiazione}

When a surface is illuminated, it can emit electrons. The decisive aspects are three: there is a threshold frequency; the maximum kinetic energy grows with frequency; increasing the intensity, at a fixed frequency above threshold, raises mainly the number of electrons emitted and leaves their maximum energy unchanged.

Einstein interpreted the interaction as the absorption of a quantum of energy $E_\gamma=h\nu$. Part of the energy is used to overcome the work function $\Phi$; the rest becomes kinetic energy:

::: legge Einstein’s photoelectric equation
$$K_{\max}=h\nu-\Phi=eV_s,
\qquad \nu_0=\frac{\Phi}{h}.$$
:::

### Compton effect: the momentum of the photon {#effetto-compton-quantita-di-moto-del-fotone}

In the scattering of X-rays by almost free electrons, the scattered radiation has a greater wavelength than the incident one. Treating the event as a relativistic collision between a photon with

$$E_\gamma=h\nu=\frac{hc}{\lambda},\qquad p_\gamma=\frac{E_\gamma}{c}=\frac{h}{\lambda}$$

and an electron initially at rest, the conservation of energy and momentum leads to

::: legge Compton shift
$$\Delta\lambda=\lambda'-\lambda=\frac{h}{m_ec}(1-\cos\theta)
=\lambda_C(1-\cos\theta),$$

$$\lambda_C=\frac{h}{m_ec}\simeq2.426\un{pm}.$$
:::

The effect shows that the photon carries momentum. The complete treatment is relativistic; the formula cannot be derived from Newtonian mechanics alone.

## From Bohr’s atom to matter waves {#s-8-2}

![](fig/physics-25-02.svg "229x119")

### Atomic spectra and empirical quantisation {#spettri-atomici-e-quantizzazione-empirica}

Isolated atoms emit and absorb discrete frequencies. For real hydrogen, the observed lines can be organised by the Rydberg formula

$$\frac{1}{\lambda}=R_H\left(\frac{1}{n_1^2}-\frac{1}{n_2^2}\right),
\qquad n_2>n_1,$$

where $R_H=R_\infty\mu/m_e$ includes the correction due to the finite mass of the proton; $R_\infty$ is the value in the limit of an infinitely heavy nucleus.
The classical planetary model is unstable: an accelerated charge radiates, loses energy and should plunge towards the nucleus. Bohr imposed stationary orbits with angular momentum $L=n\hbar$ and radiative transitions between discrete energies. For hydrogen he obtained

$$E_n=-\frac{13.6\ \mathrm{eV}}{n^2},$$

thus explaining the Rydberg formula. The model was historically decisive but differs from the modern theory: it does not correctly describe general atoms, line intensities or the three-dimensional nature of the states.

::: storia A transitional model
Bohr’s model mixed classical dynamics with added quantum rules. Its effectiveness for hydrogen indicated that quantisation was real, and also that a more general principle was needed from which the discrete energies would emerge without imposing privileged orbits.
:::

### De Broglie relations {#relazioni-di-de-broglie}

De Broglie proposed associating with a particle of momentum $p$ a wavelength

::: legge Wave-particle relations
$$\lambda=\frac{h}{p},\qquad k=\frac{p}{\hbar},\qquad \omega=\frac{E}{\hbar}.$$
:::

### Uncertainty as a property of transforms {#indeterminazione-come-proprieta-delle-trasformate}

A highly localised function requires many Fourier components. Since $p=\hbar k$, the width in space and the width in momentum satisfy

::: legge Position–momentum uncertainty relation
$$\Delta x\,\Delta p_x\geq\frac{\hbar}{2}.$$
:::

Beyond any instrumental disturbance, this is a property of quantum states. A Gaussian state can reach equality. Analogous relations hold for pairs of incompatible observables.

::: approfondimento Calculation: The Gaussian case, worked out
For a packet $\psi(x)\propto e^{-x^2/(4\sigma^2)}$, the density $|\psi|^2\propto e^{-x^2/(2\sigma^2)}$ has root-mean-square deviation $\Delta x=\sigma$. The Fourier transform of a Gaussian is a Gaussian,

$$\widetilde\psi(k)\propto\int e^{-x^2/(4\sigma^2)}\,e^{-ikx}\,\dd x\propto e^{-\sigma^2k^2},$$

so $|\widetilde\psi|^2\propto e^{-2\sigma^2k^2}$ has deviation $\Delta k=1/(2\sigma)$. The product is

$$\Delta x\,\Delta k=\frac12
\quad\Longrightarrow\quad
\Delta x\,\Delta p=\frac{\hbar}{2}.$$

Squeezing the Gaussian in space widens it in exactly inverse proportion in its components: the two widths are the same information seen from two bases, and are therefore not independent. Every other waveform does worse than the Gaussian, and the general inequality follows from the properties of transforms.
:::

The energy–time relation requires more caution, because in ordinary quantum mechanics time is a parameter, whereas position is an operator. Formulas of the type $\Delta E\,\Delta t\gtrsim\hbar/2$ depend on the operational meaning assigned to $\Delta t$, for example the duration of a process or the time of appreciable evolution.

## The wave function and the Schrödinger equation {#s-8-3}

::: nota For those who go on to university
Some parts of this section use tools of university courses, such as partial derivatives and differential operators. For secondary school the laws, the examples and their meanings are enough; derivations with these tools can be skipped.
:::

![](fig/physics-25-03.svg "242x145")

### One and two slits: from light waves to probability amplitudes {#una-e-due-fenditure-dalle-onde-luminose-alle-ampiezze-di-pro}

In the [chapter “Electromagnetic induction”](unit:physics-24), in the section devoted to interference, coherence and diffraction, light passing through a single slit of width $a$ produces the diffraction pattern $I(\theta)=I(0)(\sin\beta/\beta)^2$, while two slits a distance $d$ apart produce fringes with maxima at $d\sin\theta=m\lambda$, modulated by the envelope of the single slit. Those results were obtained by adding the *amplitudes* of the field with their phases and then calculating the intensity as the squared modulus of the sum.

The same experiment can be performed with electrons, sent even one at a time. Each electron produces a single localised dot on the screen: no fraction of an electron is ever detected. By accumulating many dots, however, the statistical distribution reproduces the same fringe pattern as in optics, with the de Broglie wavelength $\lambda=h/p$ in place of that of light. The pattern does not arise from an interaction between different electrons: it emerges even when at most one particle at a time is present in the apparatus.

![](fig/physics-25-04.svg "281x181")

The orders of magnitude explain why the experiment came so late. For electrons accelerated by $600\un{V}$ the de Broglie wavelength is about $50\un{pm}$; with slits one micrometre apart and a screen one metre away, the fringe spacing $\lambda D/d$ is about $50\un{\mu m}$: fringes invisible to the naked eye, obtained with slits a fraction of a micrometre wide and observed with electronic magnification. In the scalar model of interference the mathematical structure is the same as that discussed in the [chapter “Electromagnetic induction”](unit:physics-24), while the scale fixed by $\lambda=h/p$ changes; the physical meaning of the quantum amplitude, however, remains different from that of the electromagnetic field.

::: storia The “most beautiful” experiment in physics
Electron diffraction by crystals had been known since 1927, but the true double slit with electrons was achieved by Claus Jönsson in 1961 using slits cut in a metal film  [10](#fonti). In 1976 Merli, Missiroli and Pozzi, with an electron biprism, recorded the formation of the pattern dot by dot with single electrons  [11](#fonti); an analogous experiment was published by Tonomura and co-workers in 1989  [12](#fonti). In a 2002 survey among the readers of *Physics World*, single-electron interference was voted the most beautiful experiment in physics. Feynman made it the starting point of his own exposition of quantum mechanics, observing that it contains “the only mystery” of the theory  [13](#fonti).
:::

The quantitative reading uses the language of the chapter. With each path to the point $x$ of the screen is associated a complex amplitude, $\psi_1(x)$ and $\psi_2(x)$. When the apparatus does not distinguish which slit the electron went through, the amplitudes are added before calculating the probability:

::: legge Rule of amplitudes at the double slit
$$P(x)\propto|\psi_1(x)+\psi_2(x)|^2
=|\psi_1|^2+|\psi_2|^2+2\operatorname{Re}\!\left[\psi_1^*\psi_2\right].$$
:::

The cross term, controlled by the phase difference between the two amplitudes, produces the fringes. A statistics of classical particles would give only $|\psi_1|^2+|\psi_2|^2$: two patches without oscillations. For the single slit the logic is identical: the total amplitude is the integral of the contributions of the points of the aperture, the same Huygens–Fresnel mathematics as in the [chapter “Electromagnetic induction”](unit:physics-24) with the probability amplitude in place of the electric field.

If instead an apparatus determines the slit crossed, the two outcomes become distinguishable alternatives: the *probabilities* are added instead of the amplitudes, and the interference term disappears. No conscious observer is needed: it is sufficient that the information on the path remains recorded in any degree of freedom. This behaviour will be taken up again further on when we speak of decoherence.

::: errore The electron does not pass “half here and half there”
The sum concerns the amplitudes and leaves the particle whole. Every detection is entire and localised; the interference pattern is a statistical property of the set of detections. Asking “which slit did it really go through” presupposes a definite trajectory that the formalism does not assign: if the experiment makes the question answerable, the fringes vanish.
:::

### State, amplitude and probability {#stato-ampiezza-e-probabilita}

In the wave formulation, the pure state of a non-relativistic particle without spin is represented by a complex function $\psi(\vect r,t)$. The Born rule associates a probability density with the squared modulus:

::: legge Born’s interpretation and normalisation
$$\rho(\vect r,t)=|\psi(\vect r,t)|^2,
\qquad
\int_{\mathbb R^3}|\psi|^2\,\dd^3r=1.$$

The probability of finding the particle in $V$ is

$$P(V,t)=\int_V|\psi(\vect r,t)|^2\,\dd^3r.$$
:::

### Time evolution {#evoluzione-temporale}

For a particle of mass $m$ in a real potential $V(\vect r,t)$, the time-dependent Schrödinger equation is

::: legge Time-dependent Schrödinger equation
$$i\hbar\frac{\partial\psi}{\partial t}
=\widehat H\psi,
\qquad
\widehat H=-\frac{\hbar^2}{2m}\nabla^2+V(\vect r,t).$$
:::

It is linear and first order in time: once $\psi$ is given at one instant, the evolution is determined. The probabilistic character concerns the outcomes of measurements; the equation of evolution of an isolated system contains no randomness.

::: nota Range of validity
The Schrödinger equation is non-relativistic and conserves the number of particles. It is suitable when the velocities are much smaller than $c$ and no creation or annihilation takes place. Spin, relativity and photons require extensions: the Pauli and Dirac equations or, in general, quantum field theory. In elementary processes photons are treated as quanta of the radiation, without assigning them a scalar Schrödinger wave function.
:::

### Stationary states {#stati-stazionari}

If $V$ does not depend on time, we look for separable solutions

$$\psi(\vect r,t)=\phi(\vect r)e^{-iEt/\hbar}.$$

The spatial part satisfies

::: legge Time-independent Schrödinger equation
$$\widehat H\phi=E\phi,
\qquad
-\frac{\hbar^2}{2m}\nabla^2\phi+V\phi=E\phi.$$
:::

### Conservation of probability {#conservazione-della-probabilita}

From the Schrödinger equation and its complex conjugate we derive

::: legge Quantum continuity equation
$$\frac{\partial\rho}{\partial t}+\nabla\cdot\vect j=0,
\qquad
\vect j=\frac{\hbar}{m}\operatorname{Im}(\psi^*\nabla\psi).$$
:::

The structure is analogous to the continuity of mass or charge: probability does not disappear, it flows through surfaces.

::: approfondimento Calculation: The derivation in three lines
With $\rho=\psi^*\psi$ and the equation $i\hbar\,\partial_t\psi=-\tfrac{\hbar^2}{2m}\partial_x^2\psi+V\psi$ in one dimension, with $V$ real,

$$\partial_t\rho=\psi^*\partial_t\psi+\psi\,\partial_t\psi^*
=\frac{i\hbar}{2m}\left(\psi^*\partial_x^2\psi-\psi\,\partial_x^2\psi^*\right),$$

because the terms with $V$ cancel out exactly. The bracket is a total derivative,

$$\psi^*\partial_x^2\psi-\psi\,\partial_x^2\psi^*
=\partial_x\!\left(\psi^*\partial_x\psi-\psi\,\partial_x\psi^*\right),$$

and collecting terms we obtain $\partial_t\rho+\partial_x j=0$ with $j=(\hbar/m)\operatorname{Im}(\psi^*\partial_x\psi)$. The cancellation of the potential terms is the point of the proof: probability is conserved because $V$ is real, that is, because the Hamiltonian is self-adjoint.
:::

### Dirac notation {#la-notazione-di-dirac}

The rules we have just seen do not depend on the choice of describing the state with a function of position. Dirac introduced a notation that makes this independence explicit  [14](#fonti). A state is a vector $\ket\psi$, called a **ket**, in a complex vector space endowed with a scalar product, the Hilbert space of the system. To every ket there corresponds a **bra** $\bra\phi$; the coupled notation

$$\braket{\phi}{\psi}$$

is the scalar product, linear in its second argument, with $\braket{\phi}{\psi}=\braket{\psi}{\phi}^*$. The normalisation is written $\braket{\psi}{\psi}=1$.

The wave function is the representation of the state in the position basis:

$$\psi(x)=\braket{x}{\psi}.$$

Similarly, the coefficients of the expansion in an orthonormal basis $\{\phi_n\}$ are $c_n=\braket{\phi_n}{\psi}$ and the mean value of an observable is written

$$\langle A\rangle=\bra\psi\widehat A\ket\psi,$$

which in the position representation reproduces the integral $\int\psi^*\widehat A\psi\,\dd x$ already used. The advantage goes beyond typography: the same relation holds in any basis, of position, momentum or energy, and also for internal degrees of freedom, such as spin, which require wave functions with several components and are not described by a scalar function of position alone.

::: approfondimento Calculation: The mean value follows from the Born rule
Expanding $\ket\psi=\sum_n c_n\ket{\phi_n}$ in the basis of the eigenstates of $\widehat A$, with $\widehat A\ket{\phi_n}=a_n\ket{\phi_n}$ and $\braket{\phi_m}{\phi_n}=\delta_{mn}$,

$$\bra\psi\widehat A\ket\psi
=\sum_{m,n}c_m^*c_n\,a_n\braket{\phi_m}{\phi_n}
=\sum_n a_n\,|c_n|^2.$$

Once the Born rule is assumed, the mean value is the average of the eigenvalues weighted with $P(a_n)=|c_n|^2$, and the operator formula follows at once. The two formulations are consistent, although this calculation does not by itself constitute an inverse derivation of the Born rule, which requires further hypotheses on the structure of the probabilities. The same expansion with $\widehat A=\mathbb1$ gives $\sum_n|c_n|^2=1$: the normalisation of the state is the certainty of obtaining some outcome.
:::

### The postulates of quantum mechanics {#i-postulati-della-meccanica-quantistica}

The ingredients met so far can be organised into an explicit list of postulates. This is the minimal axiomatic structure of the theory, consolidated between Dirac’s book and von Neumann’s mathematical systematisation  [14, 15](#fonti).

::: legge The postulates of quantum mechanics
1. **State.** With every system is associated a Hilbert space $\mathcal H$. A pure state is represented by a normalised vector $\ket\psi\in\mathcal H$, defined up to a global phase.
2. **Observables.** Every measurable quantity is represented by a self-adjoint operator $\widehat A$ on $\mathcal H$. The possible outcomes of a measurement are the eigenvalues of $\widehat A$.
3. **Probability (Born rule).** If $\widehat A\ket{\phi_n}=a_n\ket{\phi_n}$ with a discrete non-degenerate spectrum, the probability of obtaining $a_n$ in the state $\ket\psi$ is $\displaystyle P(a_n)=\left|\braket{\phi_n}{\psi}\right|^2.$
4. **State after the measurement.** In an ideal selective measurement with outcome $a_n$, the state immediately afterwards is the normalised projection of $\ket\psi$ onto the eigenspace of $a_n$.
5. **Time evolution.** Between measurements, the state evolves deterministically and linearly according to the Schrödinger equation $\displaystyle i\hbar\frac{\dd}{\dd t}\ket{\psi(t)}=\widehat H\ket{\psi(t)}.$
6. **Composite systems.** The state space of two subsystems is the tensor product $\mathcal H_A\otimes\mathcal H_B$. For identical particles the physical states are symmetric under exchange (bosons) or antisymmetric (fermions).
:::

For degenerate eigenvalues the Born rule adds the contributions of an orthonormal basis of the eigenspace; for continuous spectra, such as position, it gives probability densities, and this is the reading already given of $|\psi(x)|^2$. The sixth postulate leads to the Pauli principle and to entanglement in composite systems.

The postulates also make precise the rule used for the double slit: as long as the alternatives are indistinguishable they belong to the same state vector and their amplitudes are added (postulate 1 and linearity of the evolution); when an apparatus distinguishes them, the composition with the apparatus (postulate 6) and the Born rule transfer the sum to the probabilities.

::: nota What the postulates say and what they do not say
The list is an operational core: given a prepared state, it prescribes the distributions of the outcomes of any measurement. It does not explain by itself why a single measurement has a definite outcome or where the apparatus ends and the system begins: the fourth postulate describes an idealised update, whose relation with unitary evolution and with decoherence is discussed in the section devoted to open systems. The wave mechanics used in these pages is the position representation of the postulates, and belongs to the same theory.
:::

## Free particles, steps and barriers {#s-8-4}

![](fig/physics-25-05.svg "239x165")

### The optical-mechanical analogy: a structural parallel with optics {#l-analogia-ottico-meccanica-un-parallelo-strutturale-con-l-o}

The one-dimensional models of this section and the next form a connected whole: in the scalar, stationary and linear regime they admit a precise parallel with optical phenomena of the [chapter “Electromagnetic induction”](unit:physics-24). The reason is structural. The time-independent Schrödinger equation can be rewritten as

::: legge The time-independent Schrödinger equation as a Helmholtz equation
$$\nabla^2\phi+k^2(\vect r)\,\phi=0,
\qquad
k(\vect r)=\frac{p(\vect r)}{\hbar}=\frac{\sqrt{2m\left[E-V(\vect r)\right]}}{\hbar},$$

the same form as the Helmholtz equation $\nabla^2\psi+k_0^2n^2(\vect r)\psi=0$ of optics, with the correspondence $k_0n(\vect r)\leftrightarrow p(\vect r)/\hbar$.
:::

In the mathematical dictionary just introduced, the quantity $\sqrt{E-V}$ plays a role analogous to that of the refractive index: a region of lower potential corresponds to a “denser medium”, where the de Broglie wavelength becomes shorter. Where $E<V$, $k$ becomes imaginary and the amplitude is evanescent, like light beyond a surface in total reflection. The analogy does not, however, identify the electromagnetic field with the wave function, and does not automatically transfer polarisation, spin, the Born rule or general time dynamics.

The [chapter “Electromagnetic induction”](unit:physics-24) followed a precise scale: from Maxwell’s equations to the Helmholtz equation for monochromatic waves, from this to the eikonal when the index varies slowly, and from the eikonal to rays with Fermat’s principle. Wave mechanics presents a parallel sequence: from the Schrödinger equation to the time-independent one, from this to Hamilton–Jacobi in the WKB regime, when the local wavelength varies slowly and the characteristic action is large with respect to $\hbar$, and finally to trajectories with Maupertuis’s principle. The two constructions therefore share a mathematical structure within definite hypotheses; the following table sets their elements side by side.

The analogy is quantitative. An electron of energy $E=10\un{eV}$ that enters a region where the potential drops by $5\un{eV}$ sees its wave number grow by the factor $\sqrt{15/10}\simeq1.22$: for its wave that region is a glass of index $1.22$, and the wavelength is shortened there by the same factor. This is what happens to electrons entering a crystal: the mean inner potential, of the order of ten electronvolts, refracts the diffracted beams, an effect already present in the analysis of Davisson and Germer.

::: nota Optical-mechanical dictionary
| Optics (Ch. 7) | Mechanics |
|–|–|
| index $n(\vect r)$ | $\sqrt{2m(E-V)}$, up to constants |
| phase $k_0\mathcal S$ (eikonal) | reduced action $W/\hbar$ |
| Fermat: $\delta\!\int n\,\dd s=0$ | Maupertuis: $\delta\!\int p\,\dd s=0$ |
| rays (geometrical optics) | trajectories (classical mechanics) |
| physical optics | wave mechanics |
| eikonal limit: $\lambda\ll L_n$ | WKB limit: $/k'/\ll k^2$ |

Within the semiclassical conditions indicated, classical mechanics is to wave mechanics as geometrical optics is to physical optics: the phase varies rapidly with respect to the macroscopic scales, while the amplitude and the local wave number change slowly, and the contributions are concentrated around the classical trajectories.
:::

::: storia From Hamilton to Schrödinger
In the 1830s Hamilton showed that geometrical optics and point mechanics admit strictly parallel variational formulations: Fermat’s principle and Maupertuis’s have corresponding mathematical structures  [16](#fonti). For almost a century the analogy remained a formal curiosity, because one term was missing: which wave theory could have classical mechanics as its limit.

Schrödinger took this parallel seriously in 1926: he looked for a wave theory whose semiclassical limit reproduced Hamilton–Jacobi and obtained, for non-relativistic stationary states, an equation similar in form to Helmholtz’s with $\sqrt{2m(E-V)}$ in the role of the local wave number  [6](#fonti). The problems that follow show the correspondence at work case by case, within the stated hypotheses.
:::

### Potential step {#gradino-di-potenziale}

Consider

$$V(x)=\begin{cases}0,&x<0,\\ V_0,&x\geq0.\end{cases}$$

For $E>V_0$ there are propagating waves in both regions, but part of the wave is reflected even though classically the particle would always get past the step. For equal masses and a real potential,

$$R=\left|\frac{k_1-k_2}{k_1+k_2}\right|^2,
\qquad
T=\frac{k_2}{k_1}\left|\frac{2k_1}{k_1+k_2}\right|^2,
\qquad R+T=1.$$

The coefficients are defined through the ratio between currents, since the moduli of the amplitudes alone are not enough.

::: approfondimento Calculation: Where $R$ and $T$ come from: matching the solutions
**Solutions in the two regions.**  On the left the incident wave and the reflected wave coexist; on the right there is only the transmitted wave, because no source sends anything back from $x=+\infty$:

$$\phi(x)=e^{ik_1x}+r\,e^{-ik_1x}\quad(x<0),
\qquad
\phi(x)=t\,e^{ik_2x}\quad(x>0).$$

**Matching conditions.**  For a finite potential $\phi”$ remains finite, so $\phi$ and $\phi'$ are continuous at $x=0$:

$$1+r=t,\qquad ik_1(1-r)=ik_2\,t.$$

**Solution of the system.**  From the second, $1-r=(k_2/k_1)\,t$; adding it to the first eliminates $r$ and then gives

$$t=\frac{2k_1}{k_1+k_2},
\qquad
r=t-1=\frac{k_1-k_2}{k_1+k_2}.$$

**From coefficients to probabilities.**  For a plane wave the current is density times velocity, $j=(\hbar k/m)|A|^2$: dividing the currents by the incident one,

$$R=|r|^2,
\qquad
T=\frac{k_2}{k_1}\,|t|^2=\frac{4k_1k_2}{(k_1+k_2)^2}.$$

The factor $k_2/k_1$ appears because the transmitted wave travels at a different speed. The identity $(k_1-k_2)^2+4k_1k_2=(k_1+k_2)^2$ guarantees $R+T=1$: no probability is lost in the matching.
:::

The numbers make the effect concrete. For an electron with $E=10\un{eV}$ at a step $V_0=6\un{eV}$ we have $k_2/k_1=\sqrt{4/10}\simeq0.63$ and therefore $R\simeq5\,\%$: one electron in twenty turns back despite having enough energy to pass. It is the same scale as light on ordinary glass, which at normal incidence reflects $4\,\%$ of it: two phenomena that common sense keeps separate and that, in the one-dimensional scalar model considered, are described by analogous mathematical structures.

::: approfondimento The step is an interface between two media
With the dictionary $n\leftrightarrow k$, the formula just derived coincides, in the scalar model at normal incidence, with the Fresnel coefficient of the [chapter “Electromagnetic induction”](unit:physics-24), $R=[(n_1-n_2)/(n_1+n_2)]^2$: the partial reflection above the step is the analogue of light that is partly reflected by a glass even though it can enter it. The geometrical law of rays alone does not determine the reflected and transmitted amplitudes; in ray-based optical models such effects can be included through the Fresnel coefficients, which derive from the electromagnetic wave theory.

The classical analogue exists and it is refraction. For a particle that crosses the step obliquely, the tangential component of the momentum is conserved:

$$p_1\sin\theta_1=p_2\sin\theta_2,$$

formally Snell’s law with $p$ in place of $n$. It is the corpuscular derivation of refraction given by Newton, which predicted that light would be faster in the denser medium  [17](#fonti); Foucault’s measurement of 1850 showed the opposite and decided in favour of waves  [18](#fonti). In wave mechanics the two nineteenth-century rivals become the two limits of a single theory.
:::

### Finite barrier and tunnelling {#barriera-finita-e-tunneling}

For a barrier of height $V_0$ and width $a$, an evanescent component crosses the forbidden region and generates a current beyond the barrier. For $E<V_0$, the exact coefficient is

$$T=\left[1+\frac{V_0^2\sinh^2(\kappa a)}{4E(V_0-E)}\right]^{-1}.$$

In the limit of a thick barrier, $\kappa a\gg1$,

::: legge Exponential estimate of tunnelling
$$T\propto e^{-2\kappa a},
\qquad
\kappa=\frac{\sqrt{2m(V_0-E)}}{\hbar}.$$
:::

The exponential dependence makes the phenomenon extremely sensitive to mass, width and energy difference.

::: approfondimento Calculation: Where the exponential comes from
**Structure of the solution.**  In the three regions the solution is: incident plus reflected wave on the left; evanescent combination $Ae^{-\kappa x}+Be^{\kappa x}$ inside the barrier; transmitted wave on the right. The matching of $\phi$ and $\phi'$ at the two walls gives four linear equations, from which the exact coefficient with $\sinh^2(\kappa a)$ follows.

**Limit of a thick barrier.**  For $\kappa a\gg1$ the growing exponential of the hyperbolic sine dominates,

$$\sinh(\kappa a)=\tfrac12\left(e^{\kappa a}-e^{-\kappa a}\right)\simeq\tfrac12\,e^{\kappa a},$$

and substituting into the exact coefficient, where the $1$ is now negligible,

$$T\simeq\frac{16\,E\,(V_0-E)}{V_0^2}\;e^{-2\kappa a}.$$

**Reading.**  The prefactor is at most $4$, reached for $E=V_0/2$, but tends to zero when $E$ approaches $0$ or $V_0$; far from these extremes it is often of order unity. In the regime $\kappa a\gg1$ the dominant dependence on the thickness is in any case exponential: the amplitude is reduced as $e^{-\kappa a}$ in the crossing and the probability, which is the squared modulus, as $e^{-2\kappa a}$. This is why $e^{-2\kappa a}$ appears in the box.
:::

A numerical case shows by how much. For an electron with $V_0-E=4\un{eV}$ the decay constant is $\kappa\simeq1.0\times10^{10}\un{m^{-1}}$: a factor of $e$ in attenuation for every tenth of a nanometre. Across a barrier $0.5\un{nm}$ wide the transmission is $T\sim e^{-10}\approx4\times10^{-5}$; widening it by a single tenth of a nanometre reduces it by almost an order of magnitude. This extreme sensitivity, ruinous for a poorly controlled device, is the resource that allows the scanning tunnelling microscope to distinguish single atoms on the surface.

::: approfondimento Tunnelling is the frustrated total reflection of matter waves
Optics offers a direct analogue, in the scalar model. In total reflection an evanescent field survives beyond the surface; if a second prism is brought to within a fraction of a wavelength, part of the light crosses the air gap and reappears in the second medium, with an intensity that decays exponentially with the thickness of the gas: this is frustrated total reflection, already observed by Newton by pressing a lens against a prism  [17](#fonti) and easily demonstrated with microwaves.

The potential barrier is the gap: a region of imaginary “index” between two propagating media, with the same law $e^{-2\kappa a}$. The mathematics was already known to optics; the quantum novelty is that the law applies to objects that, when detected, appear as whole particles.
:::

::: quotidiano Where tunnelling appears
Tunnelling plays a part in alpha decay, in stellar fusion, in tunnel diodes, in Josephson junctions, in scanning tunnelling microscopy and in many chemical processes. It does not mean that the particle “borrows energy”: the energy of the stationary state remains definite; what changes is the spatial form of the amplitude.
:::

### Boundary conditions and general method {#condizioni-al-contorno-e-metodo-generale}

For piecewise finite potentials, $\psi$ and $\partial_x\psi$ are continuous. If the potential contains ideal singularities, such as a Dirac delta, the derivative can have a jump determined by integrating the equation across the singularity. The operating method is:

1. write the general solution in each region;
2. eliminate the terms that diverge or are incompatible with the physical conditions;
3. impose continuity and jump conditions;
4. derive amplitudes, eigenvalues or current coefficients;
5. check normalisation, dimensions and limits.

## Confinement and the harmonic oscillator {#s-8-5}

::: nota For those who go on to university
Some parts of this section use tools of university courses, such as partial derivatives and differential operators. For secondary school the laws, the examples and their meanings are enough; derivations with these tools can be skipped.
:::

![](fig/physics-25-06.svg "320x222")

### Infinite one-dimensional well {#buca-infinita-unidimensionale}

For a particle confined between $x=0$ and $x=L$ with impenetrable walls,

$$V(x)=0\quad(0<x<L),\qquad V=+\infty\quad\text{elsewhere},$$

the wave function must vanish at the walls. The normalised solutions are

::: legge Spectrum of the infinite well
$$\phi_n(x)=\sqrt{\frac{2}{L}}\sin\frac{n\pi x}{L},
\qquad
E_n=\frac{n^2\pi^2\hbar^2}{2mL^2},
\qquad n=1,2,3,\ldots$$
:::

There is no state with $n=0$: it would be identically zero. The ground-state energy is positive, consistently with the impossibility of having at the same time a confined position and an exactly zero momentum.

::: approfondimento Calculation: Why exactly these levels
**Equation in the well.**  Where $V=0$ the time-independent equation becomes $\phi”=-k^2\phi$ with $k=\sqrt{2mE}/\hbar$: the general solution is $\phi(x)=A\sin kx+B\cos kx$.

**First wall.**  Outside the well $\phi\equiv0$; continuity at $x=0$ requires $\phi(0)=0$, that is, $B=0$.

**Second wall.**  $\phi(L)=A\sin kL=0$ with $A\neq0$ requires $kL=n\pi$, $n=1,2,\ldots$: quantisation is purely a matter of boundary conditions, and needs no additional postulate. From $E=\hbar^2k^2/(2m)$ the spectrum in the box follows.

**Normalisation.**  The mean value of $\sin^2$ over a whole number of half-periods is $1/2$, therefore

$$\int_0^L A^2\sin^2\!\frac{n\pi x}{L}\,\dd x=A^2\,\frac{L}{2}=1
\ \Longrightarrow\
A=\sqrt{\frac{2}{L}}.$$
:::

The eigenfunctions have $n-1$ internal nodes. The states form a basis: an initial packet in the well can be expanded as $\psi(x,0)=\sum_n c_n\phi_n(x)$ and each component evolves with phase $e^{-iE_nt/\hbar}$.

::: nota The spectrum as a standing-wave condition
The $\phi_n$ are the same profiles $\sin(n\pi x/L)$ as the modes of a string fixed at its ends ([chapter “Harmonic oscillations”](unit:physics-16)) and the modes of a cavity ([chapter “Electromagnetic induction”](unit:physics-24)). The spectrum follows in fact from the standing-wave condition: the permitted wavelengths are $\lambda_n=2L/n$, therefore

$$k_n=\frac{2\pi}{\lambda_n}=\frac{n\pi}{L},
\qquad
E_n=\frac{\hbar^2k_n^2}{2m}=\frac{n^2h^2}{8mL^2}=\frac{n^2\pi^2\hbar^2}{2mL^2}.$$

The state $\sin(k_nx)$, however, is not an eigenstate of $\widehat p$: it is a superposition of two plane-wave components with opposite momenta $+\hbar k_n$ and $-\hbar k_n$. The value $\hbar k_n=nh/(2L)$ is therefore the modulus associated with each component, and the stationary state has no definite momentum. Quantisation arises from the selection of the modes compatible with the confinement; what changes with respect to the string and the cavity is the meaning of the amplitude.
:::

### Finite well {#buca-finita}

A well of finite depth has a finite number of bound states. The functions oscillate in the permitted region and decay exponentially outside. The energy and the functions are obtained from transcendental equations; only certain energies are allowed. The confinement is less rigid than in the infinite well and the amplitude “leaks” out of the walls.

The [chapter “Electromagnetic induction”](unit:physics-24) showed that light can remain trapped in a slab or in a glass fibre by total internal reflection: this is the principle of the optical fibre. The ray description, however, does not say which configurations of the field are compatible with the confinement; the answer comes from the wave theory, which selects a discrete set of guided modes. In the stationary scalar model, the finite well poses an analogous mathematical problem for matter waves, though with a physical meaning and boundary conditions of its own.

::: approfondimento The finite well is a waveguide
In the optical dictionary, the well is the core of a dielectric guide: a region of higher index, where $E-V$ is greater, surrounded by a cladding of lower index. The guided modes of an optical fibre are discrete, oscillate in the core and have evanescent tails in the cladding: in the scalar model they satisfy transcendental equations analogous to those of the bound states of the well. In real electromagnetic guides polarisation and vector boundary conditions also come in. The finite number of guided modes too has an analogue in the finite number of bound states.

The evanescent tails are far from being a defect of the model: they are the mechanism of the coupling between two guides side by side, the optical analogue of tunnelling between two neighbouring wells, used in integrated beam splitters.
:::

### Quantum harmonic oscillator {#oscillatore-armonico-quantistico}

For

$$V(x)=\frac12m\omega^2x^2,$$

the spectrum is

::: legge Levels of the harmonic oscillator
$$E_n=\hbar\omega\left(n+\frac12\right),
\qquad n=0,1,2,\ldots$$
:::

There is no state of the oscillator with position and momentum simultaneously definite and zero: with respect to the classical minimum of the potential, the ground state has energy $\hbar\omega/2$. The ground state is Gaussian,

$$\phi_0(x)=\left(\frac{m\omega}{\pi\hbar}\right)^{1/4}
e^{-m\omega x^2/(2\hbar)}.$$

The natural length scale is $x_0=\sqrt{\hbar/(m\omega)}$.

The formalism of creation and annihilation operators,

$$\widehat a=\sqrt{\frac{m\omega}{2\hbar}}\left(\widehat x+\frac{i}{m\omega}\widehat p\right),
\qquad
\widehat a^\dagger=\sqrt{\frac{m\omega}{2\hbar}}\left(\widehat x-\frac{i}{m\omega}\widehat p\right),$$

makes it possible to construct the states without solving a differential equation each time. The model describes small oscillations of molecules, lattice vibrations, field modes and local approximations around potential minima.

::: approfondimento Calculation: Why $E_0=\hbar\omega/2$ and why $\phi_0$ is Gaussian
**The Hamiltonian factorises.**  From $[\widehat x,\widehat p]=i\hbar$ follows $[\widehat a,\widehat a^\dagger]=1$ and, expanding the product $\widehat a^\dagger\widehat a$,

$$\widehat H=\hbar\omega\left(\widehat a^\dagger\widehat a+\tfrac12\right).$$

**An exact lower bound.**  For any normalised state,

$$\bra\psi\,\widehat a^\dagger\widehat a\,\ket\psi=\big\|\widehat a\ket\psi\big\|^2\geq0,$$

hence, for the Hamiltonian with its zero fixed at the minimum of the potential, $E\geq\hbar\omega/2$, with equality only for the state annihilated by $\widehat a$. The lower bound follows from the positivity of $\widehat a^\dagger\widehat a$; subtracting a constant from the Hamiltonian would shift all the energies without changing the non-gravitational dynamics of the isolated oscillator.

**The ground state in two lines.**  The condition $\widehat a\,\phi_0=0$ is a *first*-order equation,

$$\left(m\omega x+\hbar\frac{\dd}{\dd x}\right)\phi_0=0
\ \Longrightarrow\
\frac{\phi_0'}{\phi_0}=-\frac{m\omega x}{\hbar}
\ \Longrightarrow\
\phi_0\propto e^{-m\omega x^2/(2\hbar)}.$$

The Gaussian in the text is no guess: it is the only solution. Applying $\widehat a^\dagger$ we then climb one step at a time, $E_{n+1}=E_n+\hbar\omega$, and the ladder spectrum is built without ever solving a second-order equation.
:::

### Correspondence with classical motion {#corrispondenza-con-il-moto-classico}

For large quantum numbers, the density shows rapid oscillations; averaged over finite experimental scales, it tends to be concentrated where the classical particle spends more time. In the coherent states of the oscillator, the mean values of position and momentum follow the classical equations exactly, while the distribution keeps a minimum width.

::: approfondimento The optical oscillator: graded-index fibres and laser modes
In the optical dictionary, the parabolic potential corresponds to a medium whose index decreases quadratically with distance from the axis. In a graded-index fibre with this profile, paraxial rays oscillate sinusoidally around the axis: this is the geometrical limit, that is, the classical harmonic motion of the [chapter “Harmonic oscillations”](unit:physics-16), drawn by light.

The wave level exists too: the transverse modes of such a fibre, like the Hermite–Gauss modes of a laser resonator, obey the same equation as the $\phi_n$ of the oscillator. The fundamental Gaussian mode of a laser beam is the optical portrait of the state $\phi_0$, and the higher orders reproduce the nodes and symmetries of the excited states. The quantum oscillator therefore has clear parallels: its mathematics is visible in every optics laboratory.
:::

## Three dimensions, angular momentum and atoms {#s-8-6}

### Separation in spherical coordinates {#separazione-in-coordinate-sferiche}

For a central potential $V(r)$, the Schrödinger equation separates into a radial and an angular part. The eigenstates of orbital angular momentum are spherical harmonics $Y_\ell^m(\theta,\varphi)$, with

::: legge Quantisation of orbital angular momentum
$$\widehat L^2Y_\ell^m=\hbar^2\ell(\ell+1)Y_\ell^m,
\qquad
\widehat L_zY_\ell^m=\hbar mY_\ell^m,$$

$$\ell=0,1,2,\ldots,
\qquad m=-\ell,-\ell+1,\ldots,\ell.$$
:::

### Hydrogen atom {#atomo-di-idrogeno}

In the limit of an infinitely heavy nucleus,

$$V(r)=-\frac{e^2}{4\pi\varepsilon_0r}.$$

Using more accurately the reduced mass $\mu=m_em_p/(m_e+m_p)$, the states are identified by the quantum numbers $n,\ell,m$. The non-relativistic energies depend only on $n$:

::: legge Levels of hydrogen
$$E_n=-\frac{\mu e^4}{2(4\pi\varepsilon_0)^2\hbar^2}\frac{1}{n^2}
\simeq-\frac{13.6\ \mathrm{eV}}{n^2}.$$
:::

### Spin and the exclusion principle {#spin-e-principio-di-esclusione}

Spin is an intrinsic angular momentum, distinct from the classical rotation of a charged sphere. For the electron $s=1/2$ and, once a quantisation direction has been chosen, the component $S_z$ can take the values $m_s\hbar$, with $m_s=\pm1/2$. The Stern–Gerlach experiment makes the quantisation of the components of the magnetic moment visible.

Electrons are fermions and the total state of identical particles must be antisymmetric under exchange. The Pauli principle follows: two electrons in an atom cannot share all their quantum numbers. The periodic structure of the elements arises from the combination of the Coulomb potential, interactions between electrons, spin and the exclusion principle.

::: errore Orbit and orbital
An orbit is a classical trajectory $\vect r(t)$. An orbital is a one-electron wave function or an approximation to it. Drawing a surface of constant probability does not mean reconstructing the path of the electron.
:::

## Molecules, solids, technologies and the classical limit {#s-8-7}

::: nota For those who go on to university
Some parts of this section use tools of university courses, such as partial derivatives and differential operators. For secondary school the laws, the examples and their meanings are enough; derivations with these tools can be skipped.
:::

![](fig/physics-25-07.svg "310x177")

### Decoherence and classical appearance {#decoerenza-e-apparenza-classica}

The double slit has already shown the mechanism in miniature: when an apparatus becomes correlated with distinguishable path alternatives, the fringes fade or disappear. Decoherence applies the same mechanism to open systems through the unitary evolution of the composite state. No macroscopic system is perfectly isolated: air molecules, thermal photons and vibrations of the support interact with it continuously. They produce decoherence with respect to a given superposition only to the extent that the final environmental states preserve distinguishable information about the alternatives considered; different collisions therefore have different effects.

Dirac notation makes it possible to write the mechanism in one line. If the system is in the superposition $\psi_1+\psi_2$ and the interaction correlates the environment, initially in $\ket{E_0}$, with the two alternatives,

$$(\psi_1+\psi_2)\,\ket{E_0}\;\longrightarrow\;\psi_1\ket{E_1}+\psi_2\ket{E_2},$$

the probabilities measurable on the system alone become

::: legge Suppression of interference
$$P(x)=|\psi_1|^2+|\psi_2|^2
+2\operatorname{Re}\!\left[\psi_1^*(x)\,\psi_2(x)\,\braket{E_1}{E_2}\right].$$
:::

For normalised environmental states, $|\braket{E_1}{E_2}|=1$ means that the two states differ at most by a phase: the environment does not distinguish the paths. The contrast of the fringes remains that of the coherent system, but the phase of the inner product can shift them. If the environmental states are orthogonal, $\braket{E_1}{E_2}=0$ and the cross term vanishes. For intermediate values, the modulus of the inner product attenuates the interference; with two contributions of equal intensity it coincides with the visibility of the fringes.

::: approfondimento Calculation: The computation in one line
The probability of finding the particle at $x$, whatever the environment does, is the squared norm of the total ket evaluated at $x$:

$$P(x)=\big\|\psi_1(x)\ket{E_1}+\psi_2(x)\ket{E_2}\big\|^2,$$

with $\braket{E_1}{E_1}=\braket{E_2}{E_2}=1$. The cross terms are

$$\psi_1^*\psi_2\braket{E_1}{E_2}
+\psi_2^*\psi_1\braket{E_2}{E_1}.$$

The second is the complex conjugate of the first: their sum is therefore $2\operatorname{Re}[\psi_1^*\psi_2\braket{E_1}{E_2}]$. The order of the states in the inner product must be consistent with that of the conjugated amplitudes. The formula follows from the Born rule applied to the composite state.
:::

For macroscopic objects and ordinary spatial separations, models of scattering by photons or molecules often predict an extremely rapid collapse of the modulus $|\braket{E_1}{E_2}|$; the precise time depends, however, on mass, size, distance between the alternatives and environmental conditions  [19, 20](#fonti). The phases survive, dispersed over an enormous number of degrees of freedom, and recovering them would require controlling all of these simultaneously. It is the same practical irreversibility as in the [chapter “Thermodynamics and efficiency”](unit:physics-20): like unmixing ink from water, possible in principle, denied in practice.

The environment suppresses superpositions selectively: it suppresses those between states that it distinguishes. The robust basis, called the basis of pointer states, depends on the form of the system–environment interaction. Since many ordinary environmental interactions monitor mainly position, in these cases the robust states are approximately localised packets. In other models the pointer basis can be different. A chair is never observed in a macroscopic spatial superposition because, under ordinary conditions, the environment makes the interference inaccessible long before an instrument can detect it.

::: storia From Schrödinger’s cat to fullerenes
In 1935 Schrödinger imagined a cat linked to a radioactive decay to show that linearity, taken literally, extends superposition to the macroscopic world  [21](#fonti). For decades the boundary between quantum and classical remained a question of principle.

Today it is an experimental parameter. In 1999 the interference of $\mathrm{C_{60}}$ fullerenes, molecules of sixty atoms, was observed  [22](#fonti); in the same apparatuses decoherence switches on gradually as the pressure of the residual gas or the internal temperature of the molecules is increased, and the fringes fade as the modulus $|\braket{E_1}{E_2}|$ decreases.
:::

### Classical limit and Ehrenfest’s theorem {#limite-classico-e-principio-di-ehrenfest}

The approximate recovery of classical behaviour combines different conditions. In the semiclassical regime, when the local wave number varies slowly and the packet remains sufficiently concentrated, its centre can approximately follow a classical trajectory. Decoherence, when the system–environment interaction distinguishes relevant alternatives, practically suppresses the interference terms in the robust basis determined by the interaction, which is often, though not always, close to localised packets. Neither of the two mechanisms, taken in isolation, guarantees in general the whole of classical phenomenology or selects a single outcome.

The first leg is made precise by Ehrenfest’s theorem. For a sufficiently regular potential,

$$\frac{\dd\langle x\rangle}{\dd t}=\frac{\langle p\rangle}{m},
\qquad
\frac{\dd\langle p\rangle}{\dd t}=-\left\langle\frac{\partial V}{\partial x}\right\rangle.$$

If the packet is narrow on a scale on which the potential varies slowly,

$$\left\langle\frac{\partial V}{\partial x}\right\rangle
\simeq \frac{\partial V}{\partial x}(\langle x\rangle),$$

and the centre of the packet approximately follows Newton. The classical limit therefore requires large masses together with appropriate states and environments.

::: approfondimento Calculation: Where Ehrenfest’s theorem comes from
**A general formula.**  For an observable $\widehat A$ with no explicit time dependence, differentiating $\langle A\rangle=\bra\psi\widehat A\ket\psi$ and using $i\hbar\,\dd\ket\psi/\dd t=\widehat H\ket\psi$ together with its conjugate,

$$\frac{\dd\langle A\rangle}{\dd t}
=\frac{i}{\hbar}\,\bra\psi\,[\widehat H,\widehat A]\,\ket\psi.$$

The evolution of every mean value is governed by the commutator with the Hamiltonian.

**The two commutators.**  With $\widehat H=\widehat p^{\,2}/(2m)+V(\widehat x)$ and $[\widehat p,\widehat x]=-i\hbar$,

$$[\widehat H,\widehat x]=\frac{1}{2m}\,[\widehat p^{\,2},\widehat x]=-\frac{i\hbar}{m}\,\widehat p,
\qquad
[\widehat H,\widehat p]=[V(\widehat x),\widehat p]=i\hbar\,\frac{\partial V}{\partial x}.$$

**The Ehrenfest equations.**  Substituting into the general formula we obtain exactly the two equations of the text. The mean values obey relations of Newtonian form, with the *mean* force $-\langle\partial V/\partial x\rangle$ in place of the force evaluated at the mean point. The two approximately coincide when the packet remains sufficiently narrow and the potential varies slowly over its extension; dispersion, interference, correlations and higher moments can instead make the difference important.
:::

The two legs meet here, within precise conditions. The Ehrenfest equations provide a local and temporary condition for an approximately Newtonian motion; decoherence explains why, for many ordinary interactions, certain superpositions between localised packets become unobservable. The projectile of the [chapter “Trajectories and projectiles”](unit:physics-05) is therefore well described classically when its packet remains narrow, the potential is regular over its extension and the environment rapidly suppresses the relevant interferences. Together with coarse graining, these mechanisms explain an important part of the classical limit, though they do not constitute a general theorem that eliminates every difference between quantum and classical dynamics, nor do they solve by themselves the problem of the single outcome.

::: nota A hierarchy of theories
Non-relativistic wave mechanics is one part of quantum physics. For relativistic electrons the Dirac equation is needed; for fields and processes with a variable number of particles quantum field theory is needed; for nuclei and strongly correlated matter specific models and methods are required. The value of the formalism introduced here lies in providing the basic language: states, amplitudes, operators, superposition and boundary conditions.
:::

## Scales and parameters that choose the model {#s-8-8}

A formula becomes reliable only after the physical regime has been identified. Dimensionless parameters compare different scales and help to choose the model before starting the calculations.

::: legge Four regime checks
$$\beta=\frac{v}{c},
\qquad
\frac{\lambda_{\mathrm{dB}}}{L}=\frac{h}{pL},
\qquad
n\lambda_{\mathrm{th}}^3,
\qquad
2\kappa a=\frac{2a\sqrt{2m(V_0-E)}}{\hbar}.$$
:::

- If $\beta\ll1$, non-relativistic kinematics is generally adequate; when $\beta$ is not small, energy and momentum must be treated relativistically.
- If $\lambda_{\mathrm{dB}}/L\ll1$, the quantum variations take place on scales much smaller than the apparatus and a semiclassical approximation can be effective. If the ratio is of order unity, diffraction and confinement cannot be neglected.
- The parameter $n\lambda_{\mathrm{th}}^3$, with $n=N/V$ and $\lambda_{\mathrm{th}}=h/\sqrt{2\pi mk_{\mathrm B}T}$, measures the overlap of matter waves in a gas. Values much smaller than one indicate the dilute classical regime; values that are not small require quantum statistics.
- For a rectangular barrier with $E<V_0$, the product $2\kappa a$ controls the attenuation. If it is large, the transmission is exponentially small; otherwise the exponential alone is not enough and the complete formula is needed.

::: esempio When does an electron require a relativistic correction?
An electron with kinetic energy $K=100\un{keV}$ does not satisfy $K=mv^2/2$ well, because $K/(m_ec^2)\approx100/511\approx0.196$. From the relativistic relation

$$\gamma=1+\frac{K}{m_ec^2},
\qquad
\beta=\sqrt{1-\frac{1}{\gamma^2}},$$

we obtain $\beta\approx0.55$. A velocity equal to about 55% of $c$ does not belong to the regime $v\ll c$: the wavelength must be calculated with the relativistic momentum.
:::

::: errore A single number does not decide everything
The checks above are indicators and leave room for judgement. The precision required, the form of the potential, coherence, interactions and the duration of the experiment can make corrections relevant even when a ratio appears moderately small.
:::

## Special relativity: events, interval and energy {#s-8-9}

Non-relativistic mechanics is an approximation valid when velocities are small with respect to $c$. In two inertial frames in relative motion along $x$,

$$x'=\gamma(x-vt),\qquad
t'=\gamma\left(t-\frac{vx}{c^2}\right),
\qquad
\gamma=\frac1{\sqrt{1-v^2/c^2}}.$$

Space and time are not separately invariant. What is invariant is the interval

$$\Delta s^2=c^2\Delta t^2-\Delta x^2-\Delta y^2-\Delta z^2.$$

::: approfondimento Proof: Time dilation from a proper clock
**Assumptions.** Two events take place at the same point of the frame attached to the clock, so $\Delta x'=0$.

**Steps.** From the invariance of the interval,

$$c^2\Delta\tau^2=c^2\Delta t^2-\Delta x^2.$$

In the frame in which the clock moves, $\Delta x=v\Delta t$; hence

$$\Delta\tau^2=\Delta t^2\left(1-\frac{v^2}{c^2}\right),
\qquad
\Delta t=\gamma\Delta\tau.$$

**Physical meaning.** The proper time $\Delta\tau$ is measured by a single clock present at both events. Every inertial observer obtains the same spacetime interval.

**Limits of validity.** The relation $\Delta t=\gamma\Delta\tau$ with a single $\gamma$ assumes a constant magnitude of the velocity. Special relativity also describes accelerated clocks: in an inertial frame of flat spacetime we integrate

$$\Delta\tau=\int_{t_i}^{t_f}\sqrt{1-\frac{v^2(t)}{c^2}}\,\dd t.$$

The presence of gravitational curvature instead requires general relativity.
:::

![Schematic spacetime diagram: the axes of the moving frame are tilted, while the directions of light remain the bisectors.](fig/physics-25-08.svg "268x274")

## Nuclei, radioactivity and binding energy {#s-8-10}

The mass of a bound nucleus is smaller than the sum of the masses of the separate protons and neutrons. The mass defect corresponds to the binding energy

$$B=\Delta m\,c^2.$$

The binding energy per nucleon grows rapidly for light nuclei, reaches a maximum in the region of iron and decreases slowly for very heavy nuclei. This shape makes possible both the fusion of light nuclei and the fission of heavy nuclei.

![Qualitative trend of the binding energy per nucleon; the vertical scale is not numerical.](fig/physics-25-09.svg "334x348")

For a population of unstable nuclei,

$$\frac{\dd N}{\dd t}=-\lambda N,
\qquad
N(t)=N_0e^{-\lambda t},
\qquad
T_{1/2}=\frac{\ln2}{\lambda}.$$

The activity is $A(t)=\lambda N(t)$. The law is statistical: it does not assign a predictable instant of decay to the single nucleus.

::: approfondimento Proof: Exponential law of decay
**Assumptions.** Each nucleus has a decay probability per unit time that is constant and independent of the age of the sample.

**Steps.** In an interval $\dd t$ the mean number of decays is $\lambda N\dd t$, hence $\dd N=-\lambda N\dd t$. Separating the variables and integrating,

$$\int_{N_0}^{N(t)}\frac{\dd N}{N}=-\lambda\int_0^t\dd t,$$

we obtain $N(t)=N_0e^{-\lambda t}$.

**Physical meaning.** The constancy of the probability per unit time produces a distribution without memory. The mean lifetime is $\tau=1/\lambda$.

**Limits of validity.** The law assumes independent nuclei and a constant rate. Decay chains and simultaneous production require systems of coupled equations.
:::

## Matrices, transformations and eigenvalues {#s-0-35}

::: storia From tables of coefficients to transformations
Systems of equations and determinants long precede the abstract concept of a matrix. In the nineteenth century Sylvester introduced the term “matrix” and Cayley treated matrices as algebraic objects able to represent and compose linear transformations. Eigenvalues and eigendirections also emerged from the study of quadratic forms, of stability and of vibrations. In physics this history explains why a matrix is far more than a table: it is a rule that transforms vectors and can reveal privileged directions or modes.  [23, 24](#fonti)
:::

A matrix organises numbers in rows and columns. It can represent a system of equations, a geometrical transformation, a set of data or a physical operator. For a matrix $2\times2$,

$$A=\begin{pmatrix}a&b\\c&d\end{pmatrix},
\qquad
\vect x=\begin{pmatrix}x\\y\end{pmatrix},$$

the product

$$A\vect x=
\begin{pmatrix}ax+by\\cx+dy\end{pmatrix}$$

produces a new vector.

The identity matrix leaves every vector unchanged. The rotation matrix in the plane is

$$R(\theta)=
\begin{pmatrix}
\cos\theta&-\sin\theta\\
\sin\theta&\cos\theta
\end{pmatrix}.$$

The determinant of $A$,

$$\det A=ad-bc,$$

measures the oriented factor by which the transformation changes areas. If $\det A=0$, the transformation flattens the plane onto a line or a point and the matrix is not invertible.

An eigenvector $\vect v\ne0$ satisfies

$$A\vect v=\lambda\vect v.$$

If $\lambda>0$, the transformation preserves the orientation of the line generated by $\vect v$; if $\lambda<0$, it reverses it; if $\lambda=0$, it sends the eigenvector to the zero vector, which has no direction. In all cases the eigenline remains invariant as a subspace. For real non-symmetric matrices complex eigenvalues and eigenvectors can also appear, so the real or complex context must be stated. Eigenvalues and eigenvectors describe principal axes, normal modes of vibration and the stability of dynamical systems. In the finite-dimensional quantum formulation, an observable is represented by a Hermitian matrix and its eigenvalues are the possible discrete outcomes of the measurement. More generally self-adjoint operators are used: the outcomes belong to their spectrum, which may also include a continuous part.

To find the eigenvalues we solve

$$\det(A-\lambda I)=0.$$

For real symmetric matrices and for complex Hermitian matrices, the eigenvalues are real and the eigenvectors associated with distinct eigenvalues can be chosen orthogonal. In infinite-dimensional spaces the correct analogue requires self-adjoint operators and attention to the domain of the operator. This structure is central in quantum mechanics and in the analysis of normal modes.

## Case studies and experimental activities {#casi}

### Experimental activity: Estimating Planck’s constant with LEDs {#attivita-sperimentale-stima-della-costante-di-planck-con-led}

**Aim.**  to estimate the order of magnitude of $h$ by comparing the turn-on voltage and the emission frequency of different LEDs.

**Materials or data.**  LEDs of different colours, low-voltage teaching power supply, limiting resistors, multimeter and the spectrum or nominal wavelength of the LEDs.

**Procedure.**

1. measure a turn-on voltage with a stated criterion that is the same for all the LEDs;
2. associate a central frequency $\nu=c/\lambda$ with each LED;
3. plot $eV$ against $\nu$ and estimate the slope with a linear fit;
4. compare the slope with Planck’s constant and discuss the intercept.

**Check and discussion.**  threshold voltage, gap, series resistance, temperature and spectral width make $eV=h\nu$ an approximate model; report uncertainties and the sensitivity to the turn-on criterion.

**Safety.**  use only low voltages, limiting resistors and correct polarities; do not look at very intense LEDs at close range.

### Experimental activity: Line spectra with a grating {#attivita-sperimentale-spettri-a-righe-con-un-reticolo}

**Aim.**  to measure the wavelengths of atomic lines and distinguish a discrete spectrum from an almost continuous one.

**Materials or data.**  spectroscope or grating of known pitch, teaching discharge lamp, shielded thermal source and angular scale.

**Procedure.**

1. align source, slit and grating;
2. measure the angles of the lines in symmetrical orders;
3. use $d\sin\theta=m\lambda$ and estimate the uncertainty;
4. compare the lines of the discharge lamp with the spectrum of the thermal source.

**Check and discussion.**  verify the symmetry of the orders, distinguish instrumental resolution from the physical width of the lines, and avoid attributing every maximum to a new transition.

**Safety.**  do not look directly at intense or ultraviolet sources; use only certified, shielded teaching lamps and power supplies.

### Experimental activity: Diffraction as an analogy for matter waves {#attivita-sperimentale-diffrazione-come-analogia-per-le-onde-}

**Aim.**  to recognise the mathematical structure shared by optical and electron diffraction without confusing the two physical systems.

**Materials or data.**  low-power teaching laser, slit or grating, screen and published data from an electron diffraction experiment.

**Procedure.**

1. measure the optical diffraction profile and derive a wavelength or a pitch;
2. rewrite the condition for the maxima in terms of phase and path difference;
3. compare the same relation with electron diffraction data and $\lambda=h/p$;
4. list the analogous quantities and the physically different ones.

**Check and discussion.**  the analogy concerns the sum of amplitudes and the phase conditions; a classical electromagnetic field and an electron are different entities.

**Safety.**  do not direct the laser towards eyes or reflecting surfaces and do not attempt experiments with electron beams or high voltages outside certified apparatus.

### Case study: Electron microscopy and resolution {#caso-di-studio-microscopia-elettronica-e-risoluzione}

Calculate the relativistic wavelength of accelerated electrons and compare it with atomic dimensions. Explain why the real resolution is much worse than the wavelength alone: electromagnetic lenses, aberrations, stability, dose, preparation and scattering in the sample are part of the measuring system.

### Case study: Tunnelling and alpha decay {#caso-di-studio-tunneling-e-decadimento-alfa}

The nucleus confines an alpha particle by means of a Coulomb barrier. The escape probability depends exponentially on the integral of $\kappa(r)$ in the forbidden region. Small variations in the energy produce large variations in the mean lifetime, which explains the Geiger–Nuttall law qualitatively.

## Summary and self-check {#sintesi}

::: metodo How to tackle a wave mechanics problem
1. Identify the system, the coordinates, the potential and the non-relativistic regime.
2. Decide whether the problem concerns time evolution, eigenstates or scattering.
3. Write the equation and the admissible solutions in each region.
4. Impose normalisation, continuity, symmetries and boundary conditions.
5. Calculate probabilities, currents or mean values, without interpreting $\psi$ directly as a material density.
6. Check dimensions, conservation of probability and classical limits.
:::

::: sintesi How the concepts are related
The quantisation of radiation solves the black body, the photoelectric effect and the Compton effect. Matter waves extend the phase structure to massive particles. The Schrödinger equation evolves complex amplitudes; the squared modulus gives probabilities; the postulates organise states, observables, measurement and evolution in a single picture. Quantisation and tunnelling emerge from the boundary conditions. In three dimensions angular momentum, orbitals and spin appear; in composite systems Pauli and entanglement emerge. Molecules and solids are applications of the same superposition principle in more complex potentials. Classical behaviour is recovered only in appropriate regimes: semiclassical dynamics of sufficiently localised packets and practical suppression of interference, in a stable basis, due to environmental decoherence.
:::

::: sintesi End-of-chapter self-check
1. Why does the Rayleigh–Jeans law fail at high frequencies?
2. Which experimental difference separates intensity from frequency in the photoelectric effect?
3. Why does a plane wave not describe a localised particle?
4. What do $|\psi|^2$ and the current $\vect j$ represent?
5. Why do the fringes disappear in the double slit with electrons if an apparatus determines the path?
6. What are the postulates of quantum mechanics and what role does the Born rule play in them?
7. Why are the energies of the infinite well discrete?
8. In what sense does tunnelling conserve energy?
9. What role does $\sqrt{E-V}$ play in the analogy between wave mechanics and optics?
10. Of which optical phenomenon is tunnelling the direct analogue?
11. What is the difference between an orbital and an orbit?
12. Why is the Pauli principle essential for the periodic table?
13. How do energy bands arise in a crystal?
14. Which hypotheses allow the approximate recovery of classical dynamics?
15. Through which factor does decoherence suppress the interference term and which states does it select?
16. What are the two components of the classical limit and why is neither enough by itself?
:::

::: sintesi Short test: quantum energy and probability
1. In the one-photon photoelectric model, the frequency of the light is below the threshold of the metal. Does increasing its intensity allow emission? Distinguish the energy of the photon from the number of incident photons.
2. A normalised wave function has constant density $|\psi(x)|^2=1/L$ in the interval $0<x<L$ and zero outside. Calculate the probability of finding the particle between $L/4$ and $3L/4$.
3. For a particle in the infinite one-dimensional well, how does the ground-state energy change if the width doubles, for the same mass?
4. A particle tunnels through a static barrier with $E<V_0$. Is the energy of the transmitted particle greater than $E$? Explain what changes in the region of the barrier.
:::

::: approfondimento Essential answers: modern physics
1. No, within the one-photon model: the energy $h\nu$ remains below the work function. The flux of photons increases. Go back to *Photoelectric effect*.
2. The probability is the area under the density: $(L/2)/L=1/2$. Go back to *State, amplitude and probability*.
3. From $E_1\propto L^{-2}$ follows $E'_1=E_1/4$. Go back to *Infinite one-dimensional well*.
4. The energy remains $E$, because the potential is independent of time. Inside the barrier the solution is evanescent; no temporary increase in energy is needed. Go back to *Finite barrier and tunnelling*.
:::

## Annotated list of formulas {#formulario}

::: nota For those who go on to university
This section uses tools of university courses, such as partial derivatives, operators and integrals over lines and surfaces. The course of the unit and its tests do without them: the section can be read later on, or skipped.
:::

::: legge Thermal radiation
$$u_\nu=\frac{8\pi h\nu^3}{c^3}\frac{1}{e^{h\nu/(k_BT)}-1},
\qquad
\lambda_{\max}T=b,
\qquad
j^\star=\sigma T^4.$$

Use the spectral form consistent with the variable and with the integration interval.
:::

::: legge Photons and collisions
$$E_\gamma=h\nu=\frac{hc}{\lambda},
\qquad p_\gamma=\frac{h}{\lambda},
\qquad K_{\max}=h\nu-\Phi,$$

$$\Delta\lambda=\frac{h}{m_ec}(1-\cos\theta).$$

The Compton effect requires relativistic conservation of energy and momentum.
:::

::: legge Matter waves and packets
$$\lambda=\frac{h}{p},
\qquad k=\frac{p}{\hbar},
\qquad \omega=\frac{E}{\hbar},
\qquad v_g=\frac{\dd\omega}{\dd k},
\qquad \Delta x\Delta p\geq\frac{\hbar}{2}.$$
:::

::: legge Schrödinger equation
$$i\hbar\partial_t\psi=\left[-\frac{\hbar^2}{2m}\nabla^2+V\right]\psi,
\qquad
\widehat H\phi=E\phi.$$

$$\rho=|\psi|^2,
\qquad
\vect j=\frac{\hbar}{m}\operatorname{Im}(\psi^*\nabla\psi),
\qquad
\partial_t\rho+\nabla\cdot\vect j=0.$$
:::

::: legge Operators and mean values
$$\widehat p_x=-i\hbar\partial_x,
\qquad
\langle A\rangle=\int\psi^*\widehat A\psi\,\dd x,
\qquad
(\Delta A)^2=\langle A^2\rangle-\langle A\rangle^2.$$
:::

::: legge Dirac notation and postulates
$$\psi(x)=\braket{x}{\psi},
\qquad
c_n=\braket{\phi_n}{\psi},
\qquad
\langle A\rangle=\bra\psi\widehat A\ket\psi,$$

$$P(a_n)=\left|\braket{\phi_n}{\psi}\right|^2,
\qquad
i\hbar\frac{\dd}{\dd t}\ket{\psi(t)}=\widehat H\ket{\psi(t)}.$$

States: vectors normalised up to a global phase; observables: self-adjoint operators; composite systems: tensor product, with symmetrisation for identical particles.
:::

::: legge Well and oscillator
$$E_n^{\mathrm{well}}=\frac{n^2\pi^2\hbar^2}{2mL^2},
\qquad
\phi_n=\sqrt{\frac2L}\sin\frac{n\pi x}{L},$$

$$E_n^{\mathrm{osc}}=\hbar\omega\left(n+\frac12\right),
\qquad
x_0=\sqrt{\frac{\hbar}{m\omega}}.$$
:::

::: legge Barriers and tunnelling
$$\kappa=\frac{\sqrt{2m(V_0-E)}}{\hbar},
\qquad
T\sim e^{-2\kappa a}\quad(\kappa a\gg1).$$

Use the current ratios to define reflection and transmission.
:::

::: legge Optical-mechanical analogy
$$\nabla^2\phi+k^2(\vect r)\phi=0,
\qquad
k(\vect r)=\frac{\sqrt{2m(E-V)}}{\hbar}
\;\leftrightarrow\;
k_0\,n(\vect r),$$

$$\delta\!\int p\,\dd s=0
\;\leftrightarrow\;
\delta\!\int n\,\dd s=0.$$

Step $\leftrightarrow$ interface (Fresnel); barrier $\leftrightarrow$ frustrated total reflection; well $\leftrightarrow$ waveguide; parabolic potential $\leftrightarrow$ graded-index medium.
:::

::: legge Angular momentum and hydrogen
$$L^2=\hbar^2\ell(\ell+1),
\qquad L_z=\hbar m,
\qquad
E_n=-\frac{13.6\ \mathrm{eV}}{n^2},$$

$$\ell=0,\ldots,n-1,
\qquad m=-\ell,\ldots,\ell,
\qquad m_s=\pm\frac12.$$
:::

## Glossary {#glossario}

- **Eigenvalue**: Factor $\lambda$ for which a linear transformation satisfies $A\vect v=\lambda\vect v$ along a non-zero eigendirection.
- **Matrix**: Rectangular table of numbers that can represent systems of equations, data or linear transformations.
- **Self-adjoint operator**: Operator that coincides with its own adjoint on the appropriate domain. In quantum mechanics it represents an observable; the possible outcomes belong to its spectrum. In finite dimension it is represented by a Hermitian matrix, with real eigenvalues.
- **Refractive index**: Ratio $n=c/v_\phi$ in a transparent medium; in general it depends on the frequency and is linked to the electromagnetic response of the material.
- **Geometrical optics**: Small-wavelength limit in which propagation is described by wavefronts and rays.
- **Physical optics**: Wave description of light needed to treat phase, coherence, interference, diffraction and polarisation.
- **Black body**: Ideal system that absorbs all incident radiation and, in equilibrium, emits a spectrum determined only by the temperature.
- **Decoherence**: Observable loss of the relative phases of a subsystem due to entanglement with uncontrolled environmental degrees of freedom.
- **Compton effect**: Inelastic scattering of radiation by charged particles, with a wavelength shift that can be interpreted through the energy and momentum of the photon.
- **Photoelectric effect**: Emission of electrons by an illuminated material; in the elementary regime it satisfies $K_{\max}=h\nu-\Phi$.
- **Entanglement**: Property of a composite state that cannot be factorised into separate states of the subsystems, associated with quantum correlations.
- **Schrödinger equation**: Linear equation of evolution of the non-relativistic wave function, $i\hbar\partial_t\psi=\widehat H\psi$.
- **Photon**: Quantum of the electromagnetic field with energy $h\nu$ and momentum $h/\lambda$; in general it is not described by a scalar Schrödinger wave function.
- **Wave function**: Complex amplitude that represents a quantum state; its squared modulus gives a probability density in the position representation.
- **Uncertainty**: Intrinsic limit to the dispersions of incompatible observables; for position and momentum $\Delta x\Delta p\geq\hbar/2$ holds.
- **Wave mechanics**: Formulation of quantum mechanics based on wave functions, superposition and differential eigenvalue equations.
- **Pauli principle**: Rule by which the total state of identical fermions is antisymmetric and two atomic electrons cannot share all their quantum numbers.
- **Quantisation**: Appearance of discrete values of an observable, often produced by boundary conditions and by the normalisability of the eigenstates.
- **Spin**: Intrinsic quantum angular momentum, which cannot be interpreted as a classical rigid rotation of the particle.
- **Tunnelling**: Non-zero transmission through a classically forbidden barrier due to the penetration of the wave function.

## Exercises {#esercizi}

The exercises follow those of the course book. Every solution is hidden until you open it: first try to set up the problem on your own.

### Black body, photons and Compton collisions {#corpo-nero-fotoni-e-urti-compton}

::: esercizio Emission maximum of the Sun [base]
Approximate the solar photosphere as a black body at $T=5778\un{K}$. Calculate the wavelength of the maximum of $B_\lambda$ and indicate the spectral region.

![](fig/physics-25-10.svg "238x156")
>>> soluzione
**Wien’s law.**  $\lambda_{\max}=b/T$.

**Calculation.**  $\lambda_{\max}=2.898\times10^{-3}/5778\simeq5.02\times10^{-7}\un{m}=502\un{nm}$, in the green-cyan part of the visible. The apparent colour of the Sun differs from the spectral maximum alone, because the whole spectrum and the response of the eye count.
:::

::: esercizio Power emitted by a black surface [medio]
A black surface of area $A=1.0\times10^{-2}\un{m^2}$ is at $T=1000\un{K}$. Calculate the total power emitted, neglecting the radiation absorbed from the surroundings.

![](fig/physics-25-11.svg "238x156")
>>> soluzione
**Stefan–Boltzmann.**  $P=A\sigma T^4$.

**Calculation.**  $P=(10^{-2})(5.6704\times10^{-8})(1000)^4\simeq567\un{W}$.

**Model.**  In surroundings at temperature $T_a$ the net power would be $A\sigma(T^4-T_a^4)$ for a black surface.
:::

::: esercizio Energy and momentum of a green photon [base]
Calculate the energy in joules and in electronvolts and the momentum of a photon with $\lambda=500\un{nm}$.

![](fig/physics-25-12.svg "204x139")
>>> soluzione
**Energy.**  $E=hc/\lambda\simeq3.97\times10^{-19}\un{J}\simeq2.48\un{eV}$.

**Momentum.**  $p=h/\lambda\simeq1.33\times10^{-27}\un{kg\,m/s}$.
:::

::: esercizio Photoelectric threshold and stopping potential [medio]
A metal has a work function $\Phi=2.20\un{eV}$. Determine the threshold wavelength and the stopping potential when it is illuminated with light at $\lambda=400\un{nm}$.

![](fig/physics-25-13.svg "204x139")
>>> soluzione
**Threshold.**  $\lambda_0=hc/\Phi\simeq564\un{nm}$.

**Energy available.**  $K_{\max}=hc/\lambda-\Phi\simeq(3.10-2.20)\,\mathrm{eV}=0.900\un{eV}$.

**Stopping potential.**  Since $eV_s=K_{\max}$, $V_s\simeq0.900\un{V}$.
:::

::: esercizio Estimating $h$ from a photoelectric straight line [medio]
For the same cathode we measure $V_s=0.50\un{V}$ at $\nu=6.0\times10^{14}\un{Hz}$ and $V_s=1.33\un{V}$ at $\nu=8.0\times10^{14}\un{Hz}$. Estimate $h$ and the work function.

![](fig/physics-25-14.svg "243x150")
>>> soluzione
**Slope.**  From the relation $V_s=(h/e)\nu-\Phi/e$,

$$h=e\frac{\Delta V_s}{\Delta\nu}
=(1.602\times10^{-19})\frac{0.83}{2.0\times10^{14}}
\simeq6.65\times10^{-34}\un{J\,s}.$$

**Intercept.**  $\Phi/e=(h/e)\nu-V_s$. Using the first point we obtain $\Phi\simeq1.99\un{eV}$.
:::

::: esercizio What changes when the intensity is doubled? [avanzato]
Monochromatic light above threshold illuminates a cathode. The intensity is doubled without changing the frequency. State what ideally happens to the saturation current, the maximum kinetic energy and the stopping potential.

![](fig/physics-25-15.svg "204x139")
>>> soluzione
**Number of events.**  At a fixed frequency, the flux of photons doubles; in the linear regime the saturation current approximately doubles.

**Energy.**  $K_{\max}=h\nu-\Phi$ does not change, so $V_s$ does not change either.

**Limits.**  The result assumes the absence of saturation, heating or multiphoton processes.
:::

::: esercizio Compton shift at $90^\circ$ [base]
Calculate the wavelength shift for a photon scattered by a free electron at $\theta=90^\circ$.

![](fig/physics-25-16.svg "214x118")
>>> soluzione
**Formula.**  $\Delta\lambda=\lambda_C(1-\cos90^\circ)=\lambda_C$.

**Result.**  $\Delta\lambda\simeq2.426\un{pm}$.
:::

::: esercizio Energy transferred in the Compton collision [avanzato]
An X-ray photon with $\lambda=0.0710\un{nm}$ is scattered at $90^\circ$. Calculate the new wavelength and the kinetic energy acquired by the electron, neglecting the binding energy.

![](fig/physics-25-17.svg "214x118")
>>> soluzione
**Wavelength.**  $\lambda'=\lambda+\lambda_C=0.07343\un{nm}$.

**Photon energies.**  $E_\gamma=hc/\lambda\simeq17.46\un{keV}$ and $E_\gamma'\simeq16.89\un{keV}$.

**Balance.**  $K_e=E_\gamma-E_\gamma'\simeq0.577\un{keV}$.
:::

### Matter waves and packets {#onde-di-materia-e-pacchetti}

::: esercizio Wavelength of an accelerated electron [base]
An electron starts almost from rest and crosses $V=150\un{V}$. Calculate the de Broglie wavelength in the non-relativistic limit.

![](fig/physics-25-18.svg "229x119")
>>> soluzione
**Energy.**  $eV=p^2/(2m_e)$.

**De Broglie.**  $\lambda=h/\sqrt{2m_eeV}\simeq1.00\times10^{-10}\un{m}=100\un{pm}$.
:::

::: esercizio Thermal neutron [base]
Estimate the wavelength of a neutron with kinetic energy $K=0.025\un{eV}$. Compare it with interatomic distances of the order of $0.2\un{nm}$.

![](fig/physics-25-19.svg "244x165")
>>> soluzione
**Calculation.**  $\lambda=h/\sqrt{2m_nK}\simeq1.81\times10^{-10}\un{m}=0.181\un{nm}$.

**Interpretation.**  The scale is comparable with crystal lattice spacings; for this reason thermal neutrons are useful in the diffraction of condensed matter.
:::

::: esercizio Davisson–Germer diffraction [base]
A first-order maximum is observed for $\theta=50^\circ$ on planes with spacing $d=0.091\un{nm}$. Using $2d\sin\theta=\lambda$, find $\lambda$ and the non-relativistic kinetic energy of the electron.

![](fig/physics-25-20.svg "244x165")
>>> soluzione
**Bragg.**  $\lambda=2d\sin\theta\simeq0.139\un{nm}$.

**Energy.**  $K=h^2/(2m_e\lambda^2)\simeq77.4\un{eV}$.
:::

::: esercizio Localisation and energy scale [avanzato]
An electron is prepared with $\Delta x=0.10\un{nm}$. Calculate the minimum $\Delta p_x$, the corresponding $\Delta v_x$ and the scale $\Delta p_x^2/(2m_e)$.

![](fig/physics-25-21.svg "229x119")
>>> soluzione
**Uncertainty.**  $\Delta p_x\geq\hbar/(2\Delta x)\simeq5.27\times10^{-25}\un{kg\,m/s}$.

**Speed.**  $\Delta v_x\geq\Delta p_x/m_e\simeq5.79\times10^{5}\un{m/s}$.

**Energy.**  $\Delta p_x^2/(2m_e)\simeq0.952\un{eV}$. It is an estimate of scale, which may differ from the mean value of the energy.
:::

::: esercizio Packet velocity and phase velocity [avanzato]
For a free non-relativistic electron with $\lambda=0.200\un{nm}$, calculate $v_g$ and $v_\phi$.

![](fig/physics-25-22.svg "229x119")
>>> soluzione
**Wave number.**  $k=2\pi/\lambda$ and $p=\hbar k$.

**Group.**  $v_g=p/m_e\simeq3.64\times10^{6}\un{m/s}$.

**Phase.**  With the choice of the zero of energy implicit in $E=p^2/(2m_e)$, $v_\phi=\omega/k=E/p=v_g/2\simeq1.82\times10^{6}\un{m/s}$. This phase velocity does not describe the transport of a particle or of information and depends on the convention chosen for the zero of energy.
:::

::: esercizio Electron diffraction angle [base]
Electrons accelerated by $150\un{V}$ strike a one-dimensional grating of pitch $d=0.200\un{nm}$. Estimate the first-order angle with $d\sin\theta=\lambda$.

![](fig/physics-25-23.svg "244x165")
>>> soluzione
**Wavelength.**  From the first exercise $\lambda\simeq0.100\un{nm}$.

**Angle.**  $\sin\theta=\lambda/d\simeq0.500$, so $\theta\simeq30.0^\circ$.
:::

::: esercizio Lyman-$\alpha$ line [base]
Using $E_n=-13.6\,\mathrm{eV}/n^2$, calculate the energy and wavelength of the photon emitted in the transition $n=2\to n=1$ of hydrogen.

![](fig/physics-25-24.svg "258x182")
>>> soluzione
**Energy difference.**  $\Delta E=13.6(1-1/4)=10.2\un{eV}$.

**Wavelength.**  $\lambda=hc/\Delta E\simeq121.6\un{nm}$, in the ultraviolet.
:::

::: esercizio Relativistic correction at $100\un{kV}$ [medio]
Calculate the wavelength of an electron accelerated by $100\un{kV}$ first with the non-relativistic formula and then with

$$pc=\sqrt{K^2+2Km_ec^2},\qquad K=eV.$$

![](fig/physics-25-25.svg "229x119")
>>> soluzione
**Non-relativistic.**  $\lambda_{\mathrm{nr}}\simeq3.88\un{pm}$.

**Relativistic.**  $\lambda=h/p\simeq3.70\un{pm}$.

**Comparison.**  The difference is about $4.6\%$: at $100\un{kV}$ the correction is no longer negligible.
:::

### Wave function, operators and probability {#funzione-d-onda-operatori-e-probabilita}

::: esercizio Normalising a symmetric exponential [base]
In one dimension $\psi(x)=A e^{-a|x|}$, with $a=2.0\un{nm^{-1}}$. Determine $A$, real and positive, and the probability of finding the particle in $|x|<0.50\un{nm}$.

![](fig/physics-25-26.svg "242x145")
>>> soluzione
**Normalisation.**  $1=2A^2\int_0^\infty e^{-2ax}\dd x=A^2/a$, hence $A=\sqrt a$.

**Probability.**  $P=1-e^{-2ab}=1-e^{-2}\simeq0.865$.
:::

::: esercizio Gaussian and standard deviation [avanzato]
Let

$$\psi(x)=\frac{1}{(2\pi\sigma^2)^{1/4}}e^{-x^2/(4\sigma^2)}.$$

Show that it is normalised and that $\langle x\rangle=0$, $\Delta x=\sigma$.

![](fig/physics-25-27.svg "242x145")
>>> soluzione
**Density.**  $|\psi|^2=(\sqrt{2\pi}\sigma)^{-1}e^{-x^2/(2\sigma^2)}$, that is, a normalised Gaussian.

**Symmetry.**  The integrand of $\langle x\rangle$ is odd, so the mean value is zero.

**Variance.**  The standard Gaussian integral gives $\langle x^2\rangle=\sigma^2$, hence $\Delta x=\sigma$.
:::

::: esercizio Probability in the central third of a well [base]
A particle in the well $0<x<L$ is in the ground state $\phi_1=\sqrt{2/L}\sin(\pi x/L)$. Calculate $P(L/3<x<2L/3)$.

![](fig/physics-25-28.svg "296x153")
>>> soluzione
**Integral.**  $P=\int_{L/3}^{2L/3}(2/L)\sin^2(\pi x/L)\dd x$.

**Result.**  $P=\frac13+\frac{\sqrt3}{2\pi}\simeq0.609$.
:::

::: esercizio Mean values for a real even state [base]
A normalised wave function $\psi(x)$ is real, even and tends to zero at infinity. Determine $\langle x\rangle$ and $\langle p_x\rangle$.

![](fig/physics-25-29.svg "242x145")
>>> soluzione
**Position.**  $x|\psi|^2$ is odd, so $\langle x\rangle=0$.

**Momentum.**  $\langle p_x\rangle=-i\hbar\int\psi\psi'\dd x=-i\hbar[\psi^2/2]_{-\infty}^{\infty}=0$.
:::

::: esercizio Probability current of a plane wave [base]
For an electron in one dimension, $\psi=Ae^{ikx}$ with $\lambda=0.500\un{nm}$ and $|A|^2=2.0\times10^{6}\un{m^{-1}}$. Calculate the probability current.

![](fig/physics-25-30.svg "229x119")
>>> soluzione
**Formula.**  $j=(\hbar k/m_e)|A|^2$.

**Calculation.**  With $k=2\pi/\lambda$, $j\simeq2.91\times10^{12}\un{s^{-1}}$. In a one-dimensional description $j$ is a probability per unit time passing through a point.
:::

::: esercizio Superposition of two energy eigenstates [medio]
In a well $1.0\un{nm}$ wide,

$$\psi=\frac35\phi_1+\frac45\phi_2.$$

Find the probabilities of the two energy outcomes and the mean energy.

![](fig/physics-25-31.svg "258x182")
>>> soluzione
**Probability.**  $P_1=9/25=0.36$ and $P_2=16/25=0.64$.

**Levels.**  $E_1\simeq0.376\un{eV}$, $E_2=4E_1\simeq1.504\un{eV}$.

**Mean.**  $\langle E\rangle=P_1E_1+P_2E_2\simeq1.10\un{eV}$.
:::

::: esercizio Relative phase and beating [avanzato]
For the superposition of the previous exercise, determine the period with which the relative phase between $\phi_1$ and $\phi_2$ returns to its initial value. Explain what remains constant.

![](fig/physics-25-32.svg "258x182")
>>> soluzione
**Phase.**  The difference evolves as $e^{-i(E_2-E_1)t/\hbar}$.

**Period.**  $T=2\pi\hbar/(E_2-E_1)=h/(E_2-E_1)\simeq3.67\un{fs}$.

**Observables.**  The density can oscillate through interference; the probabilities $|c_1|^2$, $|c_2|^2$ and the distribution of the energy remain constant.
:::

::: esercizio Fundamental commutator [medio]
Apply $[\widehat x,\widehat p_x]$ to a regular function $f(x)$ and show that the result is $i\hbar f(x)$.

![](fig/physics-25-33.svg "170x116")
>>> soluzione
**First order.**  $\widehat x\widehat p f=-i\hbar x f'$.

**Reverse order.**  $\widehat p\widehat x f=-i\hbar(xf)'=-i\hbar(f+xf')$.

**Difference.**  $[\widehat x,\widehat p]f=i\hbar f$, so $[\widehat x,\widehat p]=i\hbar$.
:::

### Scattering and tunnelling {#scattering-e-tunneling}

::: esercizio Reflection at a step above threshold [medio]
An electron with $E=5.0\un{eV}$ meets a step $V_0=2.0\un{eV}$. Calculate $R$ and $T$.

![](fig/physics-25-34.svg "233x148")
>>> soluzione
**Wave numbers.**  The common factors cancel out: $k_1\propto\sqrt5$, $k_2\propto\sqrt3$.

**Coefficients.**  $R=[(k_1-k_2)/(k_1+k_2)]^2\simeq0.0161$ and $T=4k_1k_2/(k_1+k_2)^2\simeq0.9839$.

**Check.**  $R+T=1$.
:::

::: esercizio Penetration depth in a step [base]
An electron with $E=1.0\un{eV}$ meets a step of height $V_0=2.0\un{eV}$. Calculate the length $1/\kappa$.

![](fig/physics-25-35.svg "233x148")
>>> soluzione
**Decay constant.**  $\kappa=\sqrt{2m_e(V_0-E)}/\hbar$.

**Result.**  $1/\kappa\simeq0.195\un{nm}$. The density $|\psi|^2$ decays on a scale $1/(2\kappa)$ in the exponent.
:::

::: esercizio Exact transmission through a barrier [medio]
For an electron with $E=1.0\un{eV}$, barrier $V_0=3.0\un{eV}$ and width $a=0.400\un{nm}$, calculate $T$ with the exact formula given in the text.

![](fig/physics-25-36.svg "239x165")
>>> soluzione
**Parameter.**  $\kappa a\simeq2.90$.

**Transmission.**

$$T=\left[1+\frac{V_0^2\sinh^2(\kappa a)}{4E(V_0-E)}\right]^{-1}\simeq1.08\times10^{-2}.$$

The purely exponential approximation gives the order of magnitude without the prefactor.
:::

::: esercizio Thick-barrier estimate [medio]
An electron has an energy $2.0\un{eV}$ below the barrier and must cross $a=0.500\un{nm}$. Estimate the factor $e^{-2\kappa a}$.

![](fig/physics-25-37.svg "239x165")
>>> soluzione
**Constant.**  $\kappa\simeq7.25\times10^{9}\un{m^{-1}}$.

**Exponent.**  $2\kappa a\simeq7.25$.

**Estimate.**  $e^{-2\kappa a}\simeq7.14\times10^{-4}$.
:::

::: esercizio Sensitivity of a scanning tunnelling microscope [medio]
Assume an effective barrier of $4.0\un{eV}$ and $I\propto e^{-2\kappa a}$. By what factor does the current change if the distance increases by $0.100\un{nm}$?

![](fig/physics-25-38.svg "239x165")
>>> soluzione
**Decay.**  $\kappa=\sqrt{2m_e\Phi}/\hbar\simeq1.02\times10^{10}\un{m^{-1}}$.

**Ratio.**  $I(a+\Delta a)/I(a)=e^{-2\kappa\Delta a}\simeq0.129$.

**Interpretation.**  An increase of a single ångström reduces the current by a factor of about $7.8$.
:::

::: esercizio Effect of mass on tunnelling [avanzato]
Compare the exponential factor of exercise 4 for an electron and for a proton, for the same $V_0-E$ and $a$.

![](fig/physics-25-39.svg "239x165")
>>> soluzione
**Scaling.**  The exponent is proportional to $\sqrt m$.

**Electron.**  $T_e$ has the exponential factor $\simeq7.14\times10^{-4}$.

**Proton.**  The exponent becomes $7.25\sqrt{m_p/m_e}\simeq310$, so $e^{-310}\simeq1.5\times10^{-135}$.

**Conclusion.**  The tunnelling of heavy particles is much more strongly suppressed, except for much narrower or lower barriers.
:::

::: esercizio Bound state of an attractive delta [base]
For $V(x)=-g\delta(x)$, with $g>0$, the bound state has

$$E=-\frac{mg^2}{2\hbar^2},\qquad \kappa=\frac{mg}{\hbar^2}.$$

Calculate $|E|$ and $1/\kappa$ for an electron and $g=0.20\un{eV\,nm}$.

![](fig/physics-25-40.svg "229x113")
>>> soluzione
**Energy.**  $|E|=m_eg^2/(2\hbar^2)\simeq0.262\un{eV}$.

**Extension.**  $1/\kappa=\hbar^2/(m_eg)\simeq0.381\un{nm}$.
:::

::: esercizio Why are currents used? [medio]
An incident wave has amplitude $A$, the transmitted one amplitude $C$, but the wave numbers are $k_1\neq k_2$. Show that in general $T$ differs from $|C/A|^2$.

![](fig/physics-25-41.svg "233x148")
>>> soluzione
**Currents.**  For a plane wave $j=(\hbar k/m)|A|^2$.

**Ratio.**  $T=j_t/j_i=(k_2/k_1)|C/A|^2$ for the same mass.

**Meaning.**  The amplitude alone does not measure the flux: a component with a different velocity crosses the surface at a different rate.
:::

### Confinement and oscillator {#confinamento-e-oscillatore}

::: esercizio Levels of an electron in a nanometric well [base]
Calculate $E_1$, $E_2$ and $E_3$ for an electron in an infinite well of width $L=1.00\un{nm}$.

![](fig/physics-25-42.svg "296x153")
>>> soluzione
**Ground state.**  $E_1=\pi^2\hbar^2/(2m_eL^2)\simeq0.376\un{eV}$.

**Scaling.**  $E_n=n^2E_1$, so $E_2\simeq1.50\un{eV}$ and $E_3\simeq3.38\un{eV}$.
:::

::: esercizio Photon emitted in the transition $2\to1$ [base]
For the well of the previous exercise, calculate the wavelength of the photon associated with $E_2-E_1$.

![](fig/physics-25-43.svg "258x182")
>>> soluzione
**Difference.**  $\Delta E=3E_1\simeq1.128\un{eV}$.

**Wavelength.**  $\lambda=hc/\Delta E\simeq1.10\un{\mu m}$, in the near infrared.
:::

::: esercizio Same well, heavier particle [medio]
Replace the electron with a proton in the same $1.00\un{nm}$ well. Calculate $E_1$ and compare.

![](fig/physics-25-44.svg "296x153")
>>> soluzione
**Scaling with mass.**  $E_1\propto1/m$.

**Proton.**  $E_{1,p}=E_{1,e}(m_e/m_p)\simeq2.05\times10^{-4}\un{eV}$.

**Comparison.**  The energy levels are about $1836$ times more closely spaced.
:::

::: esercizio Probability and nodes in the ground state [base]
Calculate the probability of finding the particle in the central third of the well in the state $n=1$ and give the number of internal nodes.

![](fig/physics-25-45.svg "296x153")
>>> soluzione
**Probability.**  $P=1/3+\sqrt3/(2\pi)\simeq0.609$.

**Nodes.**  The state $n=1$ has no internal nodes; the zeros at the walls are boundary conditions.
:::

::: esercizio Energy of a superposition [medio]
In the $1.00\un{nm}$ well, the state is $(\phi_1+\phi_3)/\sqrt2$. Find the energy probabilities, $\langle E\rangle$ and $\Delta E$.

![](fig/physics-25-46.svg "258x182")
>>> soluzione
**Outcomes.**  $P_1=P_3=1/2$.

**Mean.**  $\langle E\rangle=(E_1+E_3)/2=5E_1\simeq1.88\un{eV}$.

**Dispersion.**  For two equally probable values, $\Delta E=(E_3-E_1)/2=4E_1\simeq1.50\un{eV}$.
:::

::: esercizio Reconstruction time of a superposition [medio]
For $(\phi_1+\phi_2)/\sqrt2$ in the $1.00\un{nm}$ well, calculate the period of the relative phase.

![](fig/physics-25-47.svg "258x182")
>>> soluzione
**Formula.**  $T=h/(E_2-E_1)$.

**Result.**  $T\simeq3.67\un{fs}$.

**Note.**  The return of the density may have symmetries with shorter periods, but the complete relative phase returns after $T$.
:::

::: esercizio Zero-point energy of a vibrational mode [base]
A harmonic mode has frequency $f=1.00\times10^{13}\un{Hz}$. Calculate the distance between levels and the ground-state energy.

![](fig/physics-25-48.svg "320x222")
>>> soluzione
**Spacing.**  $\Delta E=\hbar\omega=hf\simeq0.04136\un{eV}$.

**Zero point.**  $E_0=hf/2\simeq0.02068\un{eV}$.
:::

::: esercizio Uncertainties in the ground state [avanzato]
For an electron in an oscillator with $f=1.00\times10^{13}\un{Hz}$, calculate $\Delta x$ and $\Delta p$ in the ground state.

![](fig/physics-25-49.svg "320x222")
>>> soluzione
**Formulas.**  $\Delta x=\sqrt{\hbar/(2m_e\omega)}$ and $\Delta p=\sqrt{m_e\hbar\omega/2}$.

**Values.**  $\Delta x\simeq0.960\un{nm}$ and $\Delta p\simeq5.49\times10^{-26}\un{kg\,m/s}$.

**Product.**  $\Delta x\Delta p=\hbar/2$: the ground state has minimum uncertainty.
:::

### Atoms, angular momentum and spin {#atomi-momento-angolare-e-spin}

::: esercizio Balmer $H\alpha$ line [base]
Calculate the energy and wavelength of the photon emitted in the transition $n=3\to n=2$ of hydrogen.

![](fig/physics-25-50.svg "311x228")
>>> soluzione
**Energy.**  $\Delta E=13.6(1/2^2-1/3^2)\simeq1.889\un{eV}$.

**Wavelength.**  $\lambda=hc/\Delta E\simeq656.4\un{nm}$, in the red.
:::

::: esercizio Ionisation threshold of hydrogen [base]
What is the longest wavelength able to ionise a hydrogen atom in its ground state?

![](fig/physics-25-51.svg "409x111")
>>> soluzione
**Minimum energy.**  $E_\gamma=13.6\un{eV}$.

**Threshold.**  $\lambda_{\max}=hc/E_\gamma\simeq91.2\un{nm}$.
:::

::: esercizio How many states in the shell $n=3$? [medio]
List the permitted values of $\ell$ for $n=3$, count the spatial orbitals and then the one-electron states including spin.

![](fig/physics-25-52.svg "425x76")
>>> soluzione
**Orbitals.**  $\ell=0,1,2$ and for each $\ell$ there are $2\ell+1$ values of $m$.

**Count.**  $1+3+5=9$ spatial orbitals.

**Spin.**  Each orbital admits two spin projections: $18$ one-electron states.

![](fig/physics-25-53.svg "302x149")
:::

::: esercizio Magnitude and projection of angular momentum [medio]
For a state with $\ell=2$ and $m=-1$, calculate $|\vect L|$ and $L_z$.

![The scale shows the permitted outcomes of the component $L_z$. The point below zero identifies the given state, without assigning values to $L_x$ and $L_y$ at the same time.](fig/physics-25-54.svg "279x206")
>>> soluzione
**Magnitude.**  $|\vect L|=\hbar\sqrt{\ell(\ell+1)}=\sqrt6\,\hbar$.

**Projection.**  $L_z=m\hbar=-\hbar$.

**Interpretation.**  The magnitude is greater than the absolute value of every permitted projection.
:::

::: esercizio Radial probability in the $1s$ state [medio]
For hydrogen $P(r<a_0)=\int_0^{a_0}4r^2a_0^{-3}e^{-2r/a_0}\dd r$. Calculate the value and distinguish volume density from radial probability.

![](fig/physics-25-55.svg "464x202")
>>> soluzione
**Integral.**  Setting $u=r/a_0$, $P=\int_0^1 4u^2e^{-2u}\dd u=1-5e^{-2}$.

**Result.**  $P\simeq0.323$.

**Distinction.**  $|\psi|^2$ is greatest at $r=0$, while $4\pi r^2|\psi|^2$ is greatest at $r=a_0$.
:::

::: esercizio Orbital Zeeman splitting [medio]
In the normal Zeeman model, levels adjacent in $m$ differ by $\Delta E=\mu_BB$. Calculate the separation in eV and the frequency for $B=2.0\un{T}$.

![](fig/physics-25-56.svg "360x123")
>>> soluzione
**Energy.**  $\Delta E=\mu_BB\simeq1.16\times10^{-4}\un{eV}$.

**Frequency.**  $\nu=\Delta E/h\simeq28.0\un{GHz}$.

**Limit.**  The real structure includes spin, spin–orbit coupling and Landé factors.
:::

::: esercizio Force in Stern–Gerlach [medio]
A magnetic moment of magnitude $\mu_B$ crosses a gradient $\partial B/\partial z=10\un{T/m}$. Estimate the force and the acceleration for a silver atom of mass $108\,u$.

![](fig/physics-25-57.svg "237x111")
>>> soluzione
**Force.**  $F_z\simeq\mu_B\,\partial_zB\simeq9.27\times10^{-23}\un{N}$.

**Mass.**  $m\simeq108(1.6605\times10^{-27})\simeq1.79\times10^{-25}\un{kg}$.

**Acceleration.**  $a\simeq5.17\times10^{2}\un{m/s^2}$. The observed deflection also depends on the time of flight.
:::

::: esercizio Pauli and the nodes of a $3p$ orbital [base]
How many electrons can occupy a single $3p$ orbital? How many radial and angular nodes does an orbital with $n=3$, $\ell=1$ have?

![](fig/physics-25-58.svg "169x111")
>>> soluzione
**Pauli.**  A single spatial orbital can contain at most two electrons with opposite spins.

**Nodes.**  The radial nodes are $n-\ell-1=1$; the angular ones are $\ell=1$. The total is $n-1=2$.
:::

### Molecules, solids and composite systems {#molecole-solidi-e-sistemi-composti}

::: esercizio Bonding and antibonding combinations [avanzato]
In an orthonormal basis $\{\phi_A,\phi_B\}$, $H_{AA}=H_{BB}=-10.0\un{eV}$ and $H_{AB}=H_{BA}=-1.50\un{eV}$. Find the energies and the normalised eigenstates.

![](fig/physics-25-59.svg "208x94")
>>> soluzione
**Eigenstates.**  $\psi_+=(\phi_A+\phi_B)/\sqrt2$ and $\psi_-=(\phi_A-\phi_B)/\sqrt2$.

**Energies.**  $E_+=H_{AA}+H_{AB}=-11.5\un{eV}$ and $E_-=H_{AA}-H_{AB}=-8.50\un{eV}$.

**Splitting.**  The separation is $3.00\un{eV}$; the symmetric state is bonding in this model.
:::

::: esercizio First rotational line [base]
A linear molecule has moment of inertia $I=1.46\times10^{-46}\un{kg\,m^2}$. Calculate the energy and frequency of the transition $J=0\to1$ of the rigid rotor.

![](fig/physics-25-60.svg "258x182")
>>> soluzione
**Levels.**  $E_J=\hbar^2J(J+1)/(2I)$, so $\Delta E=\hbar^2/I$.

**Results.**  $\Delta E\simeq0.475\un{meV}$ and $\nu=\Delta E/h\simeq115\un{GHz}$.
:::

::: esercizio Optical threshold of a semiconductor [base]
A semiconductor has a direct gap $E_g=1.10\un{eV}$. Calculate the longest wavelength able to promote an electron across the gap, neglecting phonons and excitons.

![](fig/physics-25-61.svg "310x177")
>>> soluzione
**Threshold.**  $\lambda_g=hc/E_g\simeq1.13\un{\mu m}$.

**Interpretation.**  Photons with a longer wavelength have insufficient energy in the ideal model.
:::

::: esercizio Transition in a quantum well [base]
Two subbands of a quantum well are separated by $\Delta E=0.200\un{eV}$. Calculate the frequency and wavelength of the resonant radiation.

![](fig/physics-25-62.svg "258x182")
>>> soluzione
**Frequency.**  $\nu=\Delta E/h\simeq4.84\times10^{13}\un{Hz}$.

**Wavelength.**  $\lambda=c/\nu=hc/\Delta E\simeq6.20\un{\mu m}$, in the mid-infrared.
:::

::: esercizio Edge of the first Brillouin zone [medio]
For a chain of spacing $a=0.500\un{nm}$, calculate $k_B=\pi/a$ and the wavelength $2\pi/k_B$.

![](fig/physics-25-63.svg "310x177")
>>> soluzione
**Wave vector.**  $k_B=\pi/a\simeq6.28\times10^{9}\un{m^{-1}}$.

**Wavelength.**  $\lambda_B=2\pi/k_B=2a=1.00\un{nm}$.

**Meaning.**  At the zone edge the wave satisfies a Bragg condition and the coupling with the lattice can open a gap.
:::

::: esercizio Probabilities in a Bell state [medio]
Two qubits are in the state $|\Phi^+\rangle=(|00\rangle+|11\rangle)/\sqrt2$. Find the probabilities of the results in the basis $\{|0\rangle,|1\rangle\}$ and the marginal probabilities of the first qubit.

![](fig/physics-25-64.svg "196x104")
>>> soluzione
**Joint.**  $P(00)=P(11)=1/2$ and $P(01)=P(10)=0$.

**Marginal.**  $P_A(0)=P_A(1)=1/2$.

**Interpretation.**  Each local result is random, but the two results are perfectly correlated in the chosen basis.
:::

::: esercizio Decay of coherence [base]
In a phenomenological model, an off-diagonal element of the density matrix decays as $\rho_{01}(t)=\rho_{01}(0)e^{-t/\tau}$ with $\tau=1.0\un{\mu s}$. What fraction remains after $3.0\un{\mu s}$? What does this calculation, by itself, leave undecided?

![](fig/physics-25-65.svg "247x147")
>>> soluzione
**Fraction.**  $e^{-3}\simeq0.0498$: about $5.0\%$ of the initial coherence remains.

**Caution.**  Decoherence suppresses interference locally, but does not automatically select a single outcome in every interpretation of measurement.
:::

### Matrices, transformations and eigenvalues {#matrici-trasformazioni-e-autovalori}

::: esercizio Rotating a vector with a matrix [avanzato]
Apply the matrix $R(60^\circ)$ to the vector $\vect v=(2,0)$. Verify that the magnitude remains unchanged and that the determinant of the matrix is one.

![](fig/physics-25-66.svg "185x173")
>>> soluzione
**Matrix.**

$$R(60^\circ)=
\begin{pmatrix}
1/2&-\sqrt3/2\\
\sqrt3/2&1/2
\end{pmatrix}.$$

**Product.**

$$R\vect v=
\begin{pmatrix}
1/2&-\sqrt3/2\\
\sqrt3/2&1/2
\end{pmatrix}
\begin{pmatrix}2\\0\end{pmatrix}
=
\begin{pmatrix}1\\[2pt]\sqrt{3}\end{pmatrix}.$$

**Magnitude.**

$$|R\vect v|=\sqrt{1^2+(\sqrt3)^2}=2=|\vect v|.$$

**Determinant.**

$$\det R=\frac14-\left(-\frac34\right)=1.$$

The rotation preserves lengths, angles and oriented areas.
:::

::: esercizio Normal modes of two coupled oscillators [avanzato]
Two equal masses $m$ are connected by three equal springs of constant $k$. The small oscillations can be written as

$$\ddot{\vect x}+\frac{k}{m}A\vect x=0,
\qquad
A=\begin{pmatrix}2&-1\\-1&2\end{pmatrix}.$$

The matrix $A$ is therefore a normalised dimensionless dynamical matrix; its eigenvalues $\lambda$ determine $\omega^2=(k/m)\lambda$. Calculate the eigenvalues and eigenvectors and interpret the eigendirections as in-phase and out-of-phase movements of the two masses.

![](fig/physics-25-67.svg "272x110")
>>> soluzione
**Characteristic equation.**

$$\det(A-\lambda I)=
\begin{vmatrix}2-\lambda&-1\\-1&2-\lambda\end{vmatrix}
=(2-\lambda)^2-1=0.$$

**Eigenvalues.**

$$2-\lambda=\pm1
\quad\Rightarrow\quad
\lambda_1=1,\qquad\lambda_2=3.$$

**Eigenvector for $\lambda_1=1$.**

$$(A-I)\vect v=0
\quad\Rightarrow\quad x-y=0.$$

We can choose $\vect v_1=(1,1)$: the coordinates move in the same direction.

**Eigenvector for $\lambda_2=3$.**

$$(A-3I)\vect v=0
\quad\Rightarrow\quad x+y=0.$$

We can choose $\vect v_2=(1,-1)$: the coordinates move in opposite directions. The eigenvectors are orthogonal. Since $\omega^2=(k/m)\lambda$, the angular frequencies are $\omega_1=\sqrt{k/m}$ and $\omega_2=\sqrt{3k/m}$: the eigenvalues are proportional to the squares of the frequencies.
:::

### Summary problems: modern physics {#problemi-di-sintesi-fisica-moderna}

::: esercizio Wien maximum of a star [medio]
Approximate a star as a black body at $4500\un{K}$. Calculate the wavelength of the maximum of $B_\lambda$.
>>> soluzione
**Wien.**  $\lambda_{max}=b/T=6.44\times10^{-7}\un{m}=644\un{nm}$.
:::

::: esercizio Photoelectrons from ultraviolet light [avanzato]
A metal has a work function $2.4\un{eV}$ and is illuminated with $350\un{nm}$. Calculate the maximum kinetic energy and the stopping potential.
>>> soluzione
**Photon.**  $E_\gamma=hc/\lambda=3.54\un{eV}$.

**Einstein.**  $K_{max}=E_\gamma-\Phi=1.14\un{eV}$.

**Stopping potential.**  $V_s=K_{max}/e=1.14\,\mathrm{V}$ when $K$ is expressed in eV.
:::

::: esercizio Maximum Compton shift [avanzato]
Calculate the maximum Compton wavelength shift for scattering by a free electron.
>>> soluzione
**Angle.**  $\Delta\lambda=\lambda_C(1-\cos\theta)$ is greatest at $\theta=180^\circ$.

**Result.**  $\Delta\lambda_{max}=2\lambda_C=4.85\times10^{-12}\un{m}=4.85\un{pm}$.
:::

::: esercizio Wavelength of an electron [avanzato]
Calculate the de Broglie wavelength of an electron with kinetic energy $150\un{eV}$, using the non-relativistic limit.
>>> soluzione
**Momentum.**  $p=\sqrt{2mK}$.

**De Broglie.**  $\lambda=h/p=1.00\times10^{-10}\un{m}=100\un{pm}$.
:::

::: esercizio Uncertainty when confining an electron [avanzato]
An electron is localised with $\Delta x=0.10\un{nm}$. Estimate the minimum limit on $\Delta p$ and the corresponding non-relativistic $\Delta v$.
>>> soluzione
**Heisenberg.**  $\Delta p\geq\hbar/(2\Delta x)=5.27\times10^{-25}\un{kg\,m/s}$.

**Speed.**  $\Delta v\gtrsim\Delta p/m_e=5.79\times10^{5}\un{m/s}$.
:::

::: esercizio Second level in an infinite well [medio]
An electron is confined in an infinite well $1.0\un{nm}$ wide. Calculate the energy of the level $n=2$.
>>> soluzione
**Spectrum.**

$$E_n=\frac{n^2h^2}{8mL^2}=1.50\un{eV}.$$
:::

::: esercizio Exponential estimate of tunnelling [avanzato]
An electron of energy $2\un{eV}$ meets a $5\un{eV}$ barrier $0.5\un{nm}$ wide. Estimate $T\sim e^{-2\kappa a}$.
>>> soluzione
**Evanescent constant.**  $\kappa=\sqrt{2m(V_0-E)}/\hbar=8.87\times10^{9}\un{m^{-1}}$.

**Transmission.**  $T\sim e^{-2\kappa a}=1.40\times10^{-4}$. The prefactor can change the value, but the exponential dominates for a thick barrier.
:::

::: esercizio Zero-point energy of an oscillator [avanzato]
A quantum oscillator has frequency $5.0\times10^{13}\un{Hz}$. Calculate the zero-point energy and the separation between levels.
>>> soluzione
**Levels.**  $E_n=(n+\tfrac12)h f$.

**Zero point.**  $E_0=\tfrac12hf=0.103\un{eV}$.

**Spacing.**  $\Delta E=hf=0.207\un{eV}$.
:::

::: esercizio Balmer transition $3\to2$ [avanzato]
Calculate the energy and wavelength of the photon emitted in the transition of hydrogen $n=3\to n=2$, using $E_n=-13.6\,\mathrm{eV}/n^2$.
>>> soluzione
**Difference.**  $E_\gamma=13.6(1/2^2-1/3^2)=1.89\un{eV}$.

**Wavelength.**  $\lambda=hc/E_\gamma=6.56\times10^{-7}\un{m}=656\un{nm}$.
:::

::: esercizio Spin measurement along an inclined axis [avanzato]
A spin $1/2$ is prepared “up” along $z$. A measurement is made along an axis $\vect n$ inclined at $60^\circ$ to $z$. Calculate the probabilities of the two results by applying the Born rule. The decomposition of the initial state in the measurement basis is given, for a consistent choice of the phases:

$$\ket{+z}=\cos\frac{\theta}{2}\,\ket{+n}-\sin\frac{\theta}{2}\,\ket{-n}.$$

Here $\theta=60^\circ$; the states $\ket{+n}$ and $\ket{-n}$ are orthonormal and correspond to the outcomes $+\hbar/2$ and $-\hbar/2$.
>>> soluzione
**Amplitudes.**  $P_+=\cos^2(\theta/2)=0.750$ and $P_-=\sin^2(\theta/2)=0.250$.

**Check.**  The probabilities add up to 1.
:::

::: esercizio Time dilation at $0.8c$ [avanzato]
A process lasts $5.0\un{\mu s}$ in its own frame. How long does it last in a laboratory in which the system moves at $0.80c$?
>>> soluzione
**Factor.**  $\gamma=1/\sqrt{1-0.80^2}=1.67$.

**Laboratory time.**  $\Delta t=\gamma\Delta\tau=8.33\un{\mu s}$.
:::

::: esercizio Contraction of a relativistic ship [medio]
A ship has proper length $120\un{m}$ and travels at $0.60c$. What length does the laboratory measure?
>>> soluzione
**Contraction.**  $L=L_0/\gamma=L_0\sqrt{1-v^2/c^2}=96.0\un{m}$. The measurement requires simultaneous positions in the laboratory.
:::

::: esercizio Relativistic kinetic energy of an electron [avanzato]
Calculate the kinetic energy of an electron at $0.90c$ in $\mathrm{MeV}$.
>>> soluzione
**Relativistic.**  $K=(\gamma-1)m_ec^2$ with $\gamma=2.29$.

**Result.**  $K=0.661\un{MeV}$. The classical value would be inadequate at this velocity.
:::

::: esercizio Activity after several half-lives [avanzato]
A radionuclide has a half-life of $8\un{d}$. What fraction of the nuclei and of the activity remains after $30\un{d}$?
>>> soluzione
**Decay.**  $N/N_0=2^{-t/T_{1/2}}=2^{-30/8}=0.0743$.

**Activity.**  Since $A=\lambda N$, the same fraction of the initial activity remains.
:::

::: esercizio Binding energy of the alpha particle [avanzato]
Using nuclear masses in atomic units $m_p=1.0072765\,u$, $m_n=1.0086649\,u$, $m_\alpha=4.0015062\,u$, calculate the total binding energy with $1u c^2=931.494\,\mathrm{MeV}$.
>>> soluzione
**Mass defect.**  $\Delta m=2m_p+2m_n-m_\alpha=0.030377\,u$.

**Energy.**  $B=\Delta m c^2=28.3\un{MeV}$, about $7.07\un{MeV}$ per nucleon.
:::

::: esercizio Wavelength of an LED [medio]
A semiconductor emits photons approximately equal to the gap $E_g=1.9\un{eV}$. Estimate the wavelength.
>>> soluzione
**Photon.**  $\lambda=hc/E_g=6.53\times10^{-7}\un{m}=653\un{nm}$, in the red region of the visible spectrum.
:::

::: esercizio When the wavelength is negligible [avanzato]
Calculate the de Broglie wavelength of a baseball of $0.145\un{kg}$ at $40\un{m/s}$ and compare it with a millimetre scale.
>>> soluzione
**De Broglie.**  $\lambda=h/(mv)=1.14\times10^{-34}\un{m}$.

**Comparison.**  $\lambda/(1\,\mathrm{mm})=1.14\times10^{-31}$: diffraction effects are completely irrelevant on ordinary scales, although the quantum relation remains formally valid.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course book, the *Dispensa di fisica* (sections 0.35, 8.1-8.10 and materials from sections 8.11, 8.12, 8.13), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. M. Planck, “Ueber das Gesetz der Energieverteilung im Normalspectrum”, *Annalen der Physik*, vol. 309, no. 3, 1901, pp. 553–563; original communication of 1900.
2. A. Einstein, “Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt”, *Annalen der Physik*, vol. 322, no. 6, 1905, pp. 132–148.
3. N. Bohr, “On the Constitution of Atoms and Molecules”, *Philosophical Magazine*, 6th series, vol. 26, 1913, pp. 1–25, 476–502, 857–875.
4. A. H. Compton, “A Quantum Theory of the Scattering of X-rays by Light Elements”, *Physical Review*, vol. 21, 1923, pp. 483–502.
5. L. de Broglie, *Recherches sur la théorie des quanta*, doctoral thesis, Université de Paris, 1924.
6. E. Schrödinger, “Quantisierung als Eigenwertproblem”, parts I–IV, *Annalen der Physik*, vol. 384–385, 1926.
7. M. Born, “Zur Quantenmechanik der Stoßvorgänge”, *Zeitschrift für Physik*, vol. 37, 1926, pp. 863–867.
8. C. Davisson and L. H. Germer, “Diffraction of Electrons by a Crystal of Nickel”, *Physical Review*, vol. 30, 1927, pp. 705–740.
9. W. Heisenberg, “Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik”, *Zeitschrift für Physik*, vol. 43, 1927, pp. 172–198.
10. C. Jönsson, “Elektroneninterferenzen an mehreren künstlich hergestellten Feinspalten”, *Zeitschrift für Physik*, vol. 161, 1961, pp. 454–474.
11. P. G. Merli, G. F. Missiroli and G. Pozzi, “On the statistical aspect of electron interference phenomena”, *American Journal of Physics*, vol. 44, 1976, pp. 306–307.
12. A. Tonomura, J. Endo, T. Matsuda, T. Kawasaki and H. Ezawa, “Demonstration of single-electron buildup of an interference pattern”, *American Journal of Physics*, vol. 57, 1989, pp. 117–120.
13. R. P. Feynman, R. B. Leighton and M. Sands, *The Feynman Lectures on Physics*, vol. III, New Millennium Edition, Basic Books, New York, 2011, ISBN 978-0-465-02501-5.
14. P. A. M. Dirac, *The Principles of Quantum Mechanics*, Clarendon Press, Oxford, 1930.
15. J. von Neumann, *Mathematische Grundlagen der Quantenmechanik*, Springer, Berlin, 1932.
16. W. R. Hamilton, “On a General Method in Dynamics”, *Philosophical Transactions of the Royal Society*, vol. 124, 1834, pp. 247–308.
17. I. Newton, *Opticks: or, A Treatise of the Reflexions, Refractions, Inflexions and Colours of Light*, Smith and Walford, London, 1704.
18. L. Foucault, “Méthode générale pour mesurer la vitesse de la lumière dans l’air et les milieux transparents”, *Comptes Rendus de l’Académie des Sciences*, vol. 30, 1850, pp. 551–560.
19. E. Joos and H. D. Zeh, “The emergence of classical properties through interaction with the environment”, *Zeitschrift für Physik B*, vol. 59, 1985, pp. 223–243.
20. W. H. Zurek, “Decoherence and the transition from quantum to classical”, *Physics Today*, vol. 44, no. 10, 1991, pp. 36–44.
21. E. Schrödinger, “Die gegenwärtige Situation in der Quantenmechanik”, *Die Naturwissenschaften*, vol. 23, 1935, pp. 807–812, 823–828, 844–849.
22. M. Arndt, O. Nairz, J. Vos-Andreae, C. Keller, G. van der Zouw and A. Zeilinger, “Wave–particle duality of C$_{60}$ molecules”, *Nature*, vol. 401, 1999, pp. 680–682.
23. A. Cayley, “A Memoir on the Theory of Matrices”, *Philosophical Transactions of the Royal Society of London*, vol. 148, 1858, pp. 17–37.
24. T. Hawkins, “Cauchy and the spectral theory of matrices”, *Historia Mathematica*, vol. 2, no. 1, 1975, pp. 1–29.
