---
unit: physics-24
titolo: Electromagnetic induction
sottotitolo: Magnetism, induction, Maxwell’s equations and optics
volume: Physics volume
fonte: Dispensa di fisica, sections 7.5-7.9 and materials from sections 7.11, 7.12, 7.13
origine: dispensa
---
## Before you start {#apertura}

The magnetic flux through a loop changes periodically, and the voltmeter connected to the loop reads its maximum when the flux passes through zero. The induced electromotive force depends on how quickly the flux varies, and its sign follows Lenz’s law.

The chapter starts from magnetism and the Lorentz force, arrives at induction and Maxwell’s equations, then deals with electromagnetic waves with their energy and momentum, geometrical optics with Fermat’s principle and physical optics with interference, coherence and diffraction. The final sections collect the experimental activities, the summary and the list of formulas. The chapter assumes [circuits](unit:physics-23).

## Magnetism, the Lorentz force and the sources of the field {#s-7-5}

Experience shows that a moving charge undergoes, besides the electric force, a force that depends on its velocity. The complete phenomenological law is

::: legge Lorentz force
$$\vect F=q(\vect E+\vect v\times\vect B).$$
:::

### From Ampère’s law to the local form {#dalla-legge-di-ampere-alla-forma-locale}

In magnetostatics,

::: legge Ampère’s circuital law
$$\oint_C\vect B\cdot\dd\vect l=\mu_0I_{\mathrm{through}}.$$
:::

With Stokes’ theorem,

$$\oint_C\vect B\cdot\dd\vect l
=\int_S(\nabla\times\vect B)\cdot\dd\vect A,
\qquad
I=\int_S\vect J\cdot\dd\vect A.$$

For arbitrary surfaces,

$$\nabla\times\vect B=\mu_0\vect J$$

but only in the steady regime. Indeed, taking the divergence,

$$0=\nabla\cdot(\nabla\times\vect B)=\mu_0\nabla\cdot\vect J,$$

which requires $\nabla\cdot\vect J=0$. For varying currents this condition contradicts continuity if $\partial_t\rho\neq0$. This very incompatibility will call for Maxwell’s correction.

The absence of classical magnetic monopoles is expressed by

::: legge Gauss’s law for magnetism
$$\oiint_{\partial V}\vect B\cdot\dd\vect A=0,
\qquad
\nabla\cdot\vect B=0.$$
:::

### Magnetisation and auxiliary magnetic field {#magnetizzazione-e-campo-magnetico-ausiliario}

The magnetisation $\vect M$ is the magnetic dipole moment per unit of volume. It generates equivalent bound currents

$$\vect J_b=\nabla\times\vect M,
\qquad
\vect K_b=\vect M\times\vers n.$$

Defining

$$\vect H=\frac{\vect B}{\mu_0}-\vect M,$$

Ampère’s law in materials can be expressed in terms of the free currents alone. In linear isotropic media $\vect M=\chi_m\vect H$ and $\vect B=\mu\vect H$; in ferromagnets the response is nonlinear, depends on history and shows hysteresis.

## Induction and Maxwell’s equations {#s-7-6}

::: nota For those who go on to university
Some parts of this section use tools of university courses, such as partial derivatives and differential operators. For secondary school the laws, the examples and their meanings are enough; derivations with these tools can be skipped.
:::

::: storia From Ørsted to Maxwell: a decisive half-century
In April 1820 Ørsted showed that a current deflects a magnetic needle: electricity and magnetism turned out to be connected phenomena. On 29 August 1831 Faraday observed that a varying current in one winding induces a current in a second winding on the same iron ring, and in the following weeks he obtained currents by moving a magnet: electromagnetic induction was born. In 1865 Maxwell reorganised these results into a system of field equations and deduced from it electromagnetic waves with the speed of light, identifying light itself as an electromagnetic phenomenon.
:::

### Faraday: a non-conservative electric field {#faraday-un-campo-elettrico-non-conservativo}

For a closed circuit $C$ fixed in the frame chosen, the change of the magnetic flux through a fixed surface $S$ with boundary $C$ produces an electromotive force. The direction in which $C$ is travelled and the normal to $S$ are linked by the right-hand rule.

::: legge Faraday-Neumann-Lenz law: fixed circuit
$$\mathcal E=\oint_C\vect E\cdot\dd\vect l
=-\frac{\dd}{\dd t}\int_S\vect B\cdot\dd\vect A.$$
:::

The minus sign is Lenz’s law: the induced current opposes the change of the flux, whatever the flux itself. For a fixed circuit, bringing the derivative under the integral and applying Stokes,

$$\int_S(\nabla\times\vect E)\cdot\dd\vect A
=-\int_S\frac{\partial\vect B}{\partial t}\cdot\dd\vect A.$$

For every surface,

::: legge Faraday: local form
$$\nabla\times\vect E=-\frac{\partial\vect B}{\partial t}.$$
:::

The induced electric field is not in general the gradient of a global scalar potential: its lines can be closed.

::: nota Moving circuit and motional electromotive force
For a closed material circuit that moves without changing its connections, the force per unit of charge also includes the magnetic contribution. In the non-relativistic regime,

$$\mathcal E=\oint_{C(t)}(\vect E+\vect u\times\vect B)\cdot\dd\vect l
=-\frac{\dd}{\dd t}\int_{S(t)}\vect B\cdot\dd\vect A,$$

where $\vect u$ is the local velocity of the stretch of circuit. The flux can vary even in a stationary magnetic field, because the area or the orientation of the circuit changes. The circulation of $\vect E$ alone does not include this motional contribution; a loop that rotates in a uniform field is an example of this.
:::

### The displacement current is no arbitrary addition {#la-corrente-di-spostamento-non-e-un-aggiunta-arbitraria}

Consider a capacitor being charged. A closed circuit that surrounds the wire can be the boundary of a surface that cuts the wire, crossed by the current $I$, or of a surface that passes between the plates, where no free charges flow. Ampère’s magnetostatic law would give two different results for the same circuit: it is incomplete.

Gauss’s law gives, between the plates,

$$\Phi_E=\frac{Q}{\varepsilon_0}.$$

Differentiating,

$$\varepsilon_0\frac{\dd\Phi_E}{\dd t}=\frac{\dd Q}{\dd t}=I.$$

Maxwell therefore introduced the term

$$I_d=\varepsilon_0\frac{\dd\Phi_E}{\dd t},$$

which makes the circulation independent of the surface chosen:

::: legge Ampère-Maxwell law
$$\oint_C\vect B\cdot\dd\vect l
=\mu_0I+\mu_0\varepsilon_0\frac{\dd}{\dd t}
\int_S\vect E\cdot\dd\vect A.$$
:::

### The four equations: global and local forms {#le-quattro-equazioni-forme-globale-e-locale}

In a vacuum, with explicit free charges and currents and with surfaces and contours fixed in the frame chosen,

::: legge Maxwell’s equations in integral form
$$\oiint_{\partial V}\vect E\cdot\dd\vect A=\frac{Q_{\mathrm{int}}}{\varepsilon_0},
\qquad
\oiint_{\partial V}\vect B\cdot\dd\vect A=0,$$

$$\oint_{\partial S}\vect E\cdot\dd\vect l
=-\frac{\dd}{\dd t}\int_S\vect B\cdot\dd\vect A,$$

$$\oint_{\partial S}\vect B\cdot\dd\vect l
=\mu_0I_{\mathrm{int}}+
\mu_0\varepsilon_0\frac{\dd}{\dd t}\int_S\vect E\cdot\dd\vect A.$$
:::

The corresponding local forms are

::: legge Maxwell’s equations in differential form
$$\nabla\cdot\vect E=\frac{\rho}{\varepsilon_0},
\qquad
\nabla\cdot\vect B=0,$$

$$\nabla\times\vect E=-\frac{\partial\vect B}{\partial t},
\qquad
\nabla\times\vect B=\mu_0\vect J+
\mu_0\varepsilon_0\frac{\partial\vect E}{\partial t}.$$
:::

### Potentials, gauge and causality {#potenziali-gauge-e-causalita}

Since $\nabla\cdot\vect B=0$, locally there exists a vector potential $\vect A$ such that

$$\vect B=\nabla\times\vect A.$$

Substituting into Faraday’s law,

$$\nabla\times\left(\vect E+\frac{\partial\vect A}{\partial t}\right)=0,$$

so

$$\vect E=-\nabla\phi-\frac{\partial\vect A}{\partial t}.$$

The potentials are not unique. The transformation

$$\vect A' =\vect A+\nabla\chi,
\qquad
\phi'=\phi-\frac{\partial\chi}{\partial t}$$

leaves $\vect E$ and $\vect B$ unchanged. This freedom is called gauge freedom.

Imposing the Lorenz gauge,

$$\nabla\cdot\vect A+\frac{1}{c^2}\frac{\partial\phi}{\partial t}=0,$$

the equations for the potentials become

$$\nabla^2\phi-\frac{1}{c^2}\partial_t^2\phi=-\frac{\rho}{\varepsilon_0},
\qquad
\nabla^2\vect A-\frac{1}{c^2}\partial_t^2\vect A=-\mu_0\vect J.$$

The causal solutions depend on the sources at the retarded time $t_r=t-R/c$:

$$\phi(\vect r,t)=\frac{1}{4\pi\varepsilon_0}
\int\frac{\rho(\vect r',t-R/c)}{R}\dd^3r',$$

$$\vect A(\vect r,t)=\frac{\mu_0}{4\pi}
\int\frac{\vect J(\vect r',t-R/c)}{R}\dd^3r'.$$

Retarded propagation replaces the idea of an instantaneous action at a distance.

## Electromagnetic waves, energy and momentum {#s-7-7}

::: nota For those who go on to university
Some parts of this section use tools of university courses, such as partial derivatives and differential operators. For secondary school the laws, the examples and their meanings are enough; derivations with these tools can be skipped.
:::

### Derivation of the wave equation {#derivazione-dell-equazione-delle-onde}

In a region without charges and currents,

$$\nabla\cdot\vect E=0,
\qquad
\nabla\cdot\vect B=0,
\qquad
\nabla\times\vect E=-\partial_t\vect B,
\qquad
\nabla\times\vect B=\mu_0\varepsilon_0\partial_t\vect E.$$

We take the curl of Faraday’s law:

$$\nabla\times(\nabla\times\vect E)
=-\frac{\partial}{\partial t}(\nabla\times\vect B)
=-\mu_0\varepsilon_0\partial_t^2\vect E.$$

We use the vector identity

$$\nabla\times(\nabla\times\vect E)
=\nabla(\nabla\cdot\vect E)-\nabla^2\vect E.$$

Since $\nabla\cdot\vect E=0$,

$$\nabla^2\vect E-\mu_0\varepsilon_0\partial_t^2\vect E=0.$$

In the same way,

$$\nabla^2\vect B-\mu_0\varepsilon_0\partial_t^2\vect B=0.$$

Comparing with the general equation $\nabla^2\psi-v^{-2}\partial_t^2\psi=0$,

::: legge Speed of the waves in a vacuum
$$c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}.$$
:::

### Poynting’s theorem: derivation {#teorema-di-poynting-derivazione}

We start from the Ampère-Maxwell law and take the dot product with $\vect E$:

$$\vect E\cdot(\nabla\times\vect B)
=\mu_0\vect J\cdot\vect E+
\mu_0\varepsilon_0\vect E\cdot\partial_t\vect E.$$

We take the dot product of Faraday’s law with $\vect B$:

$$\vect B\cdot(\nabla\times\vect E)
=-\vect B\cdot\partial_t\vect B.$$

Using the identity

$$\nabla\cdot(\vect E\times\vect B)
=\vect B\cdot(\nabla\times\vect E)
-\vect E\cdot(\nabla\times\vect B),$$

we obtain

$$\nabla\cdot\left(\frac{1}{\mu_0}\vect E\times\vect B\right)
+\frac{\partial}{\partial t}
\left(\frac12\varepsilon_0E^2+\frac{B^2}{2\mu_0}\right)
=-\vect J\cdot\vect E.$$

We define

::: legge Energy density and Poynting vector
$$u=\frac12\varepsilon_0E^2+\frac{B^2}{2\mu_0},
\qquad
\vect S=\frac{1}{\mu_0}\vect E\times\vect B.$$

$$\frac{\partial u}{\partial t}+\nabla\cdot\vect S=-\vect J\cdot\vect E.$$
:::

### Dipole radiation {#radiazione-di-dipolo}

A charge with constant velocity does not radiate in a vacuum; an accelerated charge produces radiation fields that fall off as $1/r$. For a harmonic dipole $\vect p(t)=p_0\cos\omega t\,\vers z$, in the far field

$$E_\theta\propto\frac{\omega^2p_0}{4\pi\varepsilon_0c^2r}
\sin\theta\cos(kr-\omega t),
\qquad
B_\phi=\frac{E_\theta}{c}.$$

The power radiated per solid angle is proportional to $\sin^2\theta$: it is zero along the axis of the dipole and greatest in the equatorial plane. A small linear antenna is an approximate realisation of this system.

## Geometrical optics: phase, eikonal and Fermat’s principle {#s-7-8}

::: nota For those who go on to university
Some parts of this section use tools of university courses, such as partial derivatives and differential operators. For secondary school the laws, the examples and their meanings are enough; derivations with these tools can be skipped.
:::

Geometrical optics is the high-frequency limit of the wave equation, and so belongs to the same theory. Consider, for simplicity, a monochromatic scalar field $\psi$ in a non-absorbing isotropic medium:

$$\nabla^2\psi+k_0^2n^2(\vect r)\psi=0,
\qquad k_0=\frac{\omega}{c}.$$

We set

$$\psi(\vect r)=A(\vect r)e^{ik_0\mathcal S(\vect r)}.$$

Calculating the Laplacian,

$$\nabla^2\psi=e^{ik_0\mathcal S}
\left[\nabla^2A+2ik_0\nabla A\cdot\nabla\mathcal S
+ik_0A\nabla^2\mathcal S-k_0^2A|\nabla\mathcal S|^2\right].$$

Substituting into the Helmholtz equation and ordering by powers of $k_0$, the dominant term $k_0^2$ gives

::: legge Eikonal equation
$$|\nabla\mathcal S|^2=n^2(\vect r).$$
:::

### Stationary principle and Snell’s law {#principio-stazionario-e-legge-di-snell}

The optical path of a curve $\Gamma$ is

$$\mathcal L[\Gamma]=\int_\Gamma n(\vect r)\dd s.$$

Physical trajectories make this functional stationary, though not necessarily a minimum:

::: legge Fermat’s principle
$$\delta\int_A^Bn\,\dd s=0.$$
:::

For a plane interface between indices $n_1$ and $n_2$, we choose the crossing point $x$ as the variable. The optical path is

$$\mathcal L(x)=n_1\sqrt{h_1^2+(x-x_A)^2}
+n_2\sqrt{h_2^2+(x_B-x)^2}.$$

Setting $\dd\mathcal L/\dd x=0$,

$$n_1\frac{x-x_A}{\sqrt{h_1^2+(x-x_A)^2}}
=n_2\frac{x_B-x}{\sqrt{h_2^2+(x_B-x)^2}},$$

that is,

::: legge Snell’s law
$$n_1\sin\theta_1=n_2\sin\theta_2.$$
:::

### Thin lenses {#lenti-sottili}

A converging thin lens brings the rays parallel to its axis to a point, the focus, at a distance $f$ from the lens; for a diverging lens the rays seem to come from a focus on the side of the source, and we set $f<0$. For an object at a distance $p$ from the lens, the image forms at a distance $q$ given by

::: legge Thin lens equation
$$\frac1p+\frac1q=\frac1f,
\qquad
G=-\frac qp.$$
:::

With $q>0$ the image is real, on the other side of the lens, and can be caught on a screen; with $q<0$ it is virtual. A negative magnification $G$ indicates an inverted image. For example, an object at $30\un{cm}$ from a lens with $f=10\un{cm}$ gives a real image at $q=15\un{cm}$, inverted and half as large. The relation holds for rays close to the axis and only slightly inclined, the paraxial approximation.

## Physical optics: interference, coherence and diffraction {#s-7-9}

### Interference derived from superposition {#interferenza-derivata-dalla-sovrapposizione}

Let

$$E_1=E_{01}\cos(\omega t+\phi_1),
\qquad
E_2=E_{02}\cos(\omega t+\phi_2).$$

The intensity is proportional to the time average of the square of the total field:

$$I\propto\langle(E_1+E_2)^2\rangle.$$

Since $\langle\cos^2\rangle=1/2$ and

$$\langle\cos(\omega t+\phi_1)\cos(\omega t+\phi_2)\rangle
=\frac12\cos(\phi_1-\phi_2),$$

we obtain

::: legge Interference of two coherent waves
$$I=I_1+I_2+2\sqrt{I_1I_2}\cos\Delta\phi.$$
:::

### Double slit {#doppia-fenditura}

In Young’s experiment the light of a coherent source passes through two narrow slits at a distance $d$. On a distant screen the two waves arrive with a path difference $d\sin\theta$: where it is a whole number of wavelengths they add up, where it is a half-integer number they cancel.

::: legge Interference fringes
$$d\sin\theta=m\lambda,\qquad m=0,\pm1,\pm2,\dots\quad\text{(bright fringes)}$$
:::

On a screen at a distance $L$, for small angles, the bright fringes are $\Delta y=\lambda L/d$ apart. With red light of $650\un{nm}$, slits $0.25\un{mm}$ apart and a screen at $2.0\un{m}$ the fringes are about $5.2\un{mm}$ apart. The experiment, of 1801, was one of the decisive proofs of the wave nature of light.

### Fraunhofer diffraction by a slit {#diffrazione-di-fraunhofer-da-una-fenditura}

According to Huygens-Fresnel, every point of the aperture contributes with a phase that depends on its position. For a uniform slit $-a/2<x<a/2$, the far amplitude is proportional to

$$\mathcal E(\theta)\propto
\int_{-a/2}^{a/2}e^{ikx\sin\theta}\dd x.$$

The integral is

$$\mathcal E(\theta)\propto
\frac{2\sin(ka\sin\theta/2)}{k\sin\theta}.$$

Defining

$$\beta=\frac{\pi a\sin\theta}{\lambda},$$

we obtain

::: legge Single slit
$$I(\theta)=I(0)\left(\frac{\sin\beta}{\beta}\right)^2.$$
:::

### Fourier optics {#ottica-di-fourier}

In the Fraunhofer regime, the amplitude in the angular plane is, apart from phase and scale factors, the Fourier transform of the aperture function. A thin lens carries out this transform in its back focal plane. This observation unifies diffraction, spatial filtering, image formation and the resolution limit: an optical system transmits only a finite range of spatial frequencies.

### Polarisation: from the trajectory of the field to the Stokes parameters {#polarizzazione-dalla-traiettoria-del-campo-ai-parametri-di-s}

Two orthogonal components of the electric field,

$$E_x=A_x\cos(\omega t-kz),\qquad
E_y=A_y\cos(\omega t-kz+\delta),$$

in general describe an ellipse in the transverse plane. Linear and circular polarisation are special cases. Amplitudes and relative phase fix the shape and orientation of the ellipse.

![The tip of $\vect E$ lies on the ellipse built from the two components. The curved arrow indicates the direction followed as time grows; the radial vector shows a single instant.](fig/physics-24-01.svg "618x221")

::: approfondimento Measuring polarisation with Stokes
The Stokes parameters also describe partially polarised light. Intensities are measured with ideal analysers, all with the same calibration: $I_x,I_y$ along the axes; $I_{45},I_{135}$ along directions inclined by $45^\circ$ and $135^\circ$; $I_+,I_-$ in the two orthogonal circular polarisations. The last ones require, for example, a quarter-wave plate followed by a polariser.

$$S_0=I_x+I_y,\qquad S_1=I_x-I_y,$$

$$S_2=I_{45}-I_{135},\qquad S_3=I_+-I_-.$$

The sign of $S_3$ depends on the circular convention. Here, writing the field as the real part of $\boldsymbol{\mathcal E}e^{i(\omega t-kz)}$, the analysers $+$ and $-$ select the bases $(\vers x+i\vers y)/\sqrt2$ and $(\vers x-i\vers y)/\sqrt2$ respectively. This definition avoids the ambiguity of the names “right” and “left”, which are tied to the direction of observation.

For $S_0>0$, the degree of polarisation is

$$P=\frac{\sqrt{S_1^2+S_2^2+S_3^2}}{S_0},\qquad 0\leq P\leq1.$$

$P=1$ describes completely polarised light; $P=0$ unpolarised light; intermediate values indicate partial polarisation. All the $S_i$ have units of intensity, while $P$ is dimensionless.
:::

### Resolution: why magnification does not create detail {#risoluzione-perche-l-ingrandimento-non-crea-dettaglio}

An ideal circular aperture produces an Airy diffraction pattern. For two incoherent point sources of equal intensity, the Rayleigh criterion sets the limiting separation where the central maximum of one coincides with the first minimum of the other:

$$\theta_{\mathrm R}\simeq1.22\frac{\lambda}{D}.$$

The formula holds for small angles and diffraction-limited observation. The threshold depends on noise, contrast, aberrations and detection method, so it is not universal. Increasing $D$ or decreasing $\lambda$ narrows the pattern; geometrical magnification alone does not recover the lost detail.

![Sections of the Airy profiles for two sources separated by $\theta_{\mathrm R}$. The maximum of each profile coincides with the first zero of the other. Since the sources are incoherent, the curve observed is the sum of the intensities; the central dip stays visible.](fig/physics-24-02.svg "618x241")

## Case studies and experimental activities {#casi}

### Experimental activity: induction in a coil {#attivita-sperimentale-induzione-in-una-bobina}

**Aim.**  to check qualitatively how the electromotive force depends on the rate of change of the flux.

**Materials or data.**  a coil, a permanent magnet, a voltage sensor or a teaching oscilloscope.

**Procedure.**

1. move the magnet at different speeds along the axis of the coil;
2. compare the sign and amplitude of the pulse on entering and on leaving;
3. repeat with a different number of turns or orientation;
4. integrate the voltage numerically over time and compare with the change of flux.

**Check and discussion.**  separate peak amplitude, duration and area of the pulse; discuss the resistance of the coil and the bandwidth of the sensor.

**Safety.**  avoid very powerful magnets close to medical devices, magnetic cards and loose ferromagnetic objects.

### Experimental activity: diffraction and measurement of the wavelength {#attivita-sperimentale-diffrazione-e-misura-della-lunghezza-d}

**Aim.**  to estimate the wavelength of a laser by means of a slit or a grating.

**Materials or data.**  a low-power teaching laser, a grating with known spacing or a slit, a screen, a tape measure.

**Procedure.**

1. align source, diffracting element and screen;
2. measure the distance $L$ and the position of the maxima or minima;
3. obtain the angle without automatically assuming $\sin\theta\simeq\tan\theta$;
4. estimate $\lambda$ and its uncertainty.

**Check and discussion.**  compare several orders and check the influence of the width of the beam and of the alignment.

**Safety.**  never point the beam towards eyes, mirrors, shiny surfaces or windows; use only teaching lasers that comply with local regulations.

## Summary and self-check {#sintesi}

::: metodo How to set up an electromagnetic problem
1. define sources, region of observation, geometry, symmetries and time regime;
2. choose between a description by means of force, field, potential, flux or circuit;
3. state whether the medium is a vacuum, linear, isotropic, dispersive, absorbing or conducting;
4. choose the integral form when symmetry controls fluxes and circulations, the local form when a point-by-point relation is needed;
5. check orientations, directions, signs and boundary conditions;
6. for waves, distinguish amplitude, phase, intensity, polarisation and spectrum;
7. for optics, compare the wavelength with the dimensions and with the variations of the index before using rays or diffraction;
8. in solids, make the model of the carriers explicit and do not confuse effective parameters with universal constants;
9. check dimensions, limits, conservation of energy and compatibility with Maxwell.
:::

::: sintesi Self-check
1. Why does Gauss’s law always hold and yet is not always useful for calculating $\vect E$?
2. What is the difference between electric potential and potential energy?
3. Why is the field zero inside a conductor in electrostatic equilibrium?
4. What distinguishes $\vect D$ from $\varepsilon_0\vect E$?
5. How does local continuity express the conservation of charge?
6. Why does the magnetic force on a particle do no work?
7. Which inconsistency is resolved by the displacement current?
8. How do we pass from the integral forms to the local forms of Maxwell’s equations?
9. Why is an electromagnetic wave in a vacuum transverse?
10. What does the Poynting vector measure?
11. In what sense is the optical path stationary?
12. What is the domain of validity of the eikonal equation?
13. What is the difference between interference and diffraction?
14. How is the resolving power linked to the size of the aperture?
15. Why can the Drude dielectric function have a negative real part?
16. What does Sommerfeld correct with respect to Drude?
:::

::: sintesi Conceptual summary
Charges are sources of the electric field, while currents and varying electric fields generate a magnetic field. Faraday and Ampère-Maxwell show that varying electric and magnetic fields sustain each other and propagate energy and momentum. The integral forms of Maxwell’s equations link fluxes and circulations to global sources; the local forms describe divergences and curls point by point.

Geometrical optics emerges when the phase varies rapidly compared with the amplitude: the eikonal determines the fronts, Fermat’s principle the rays. Physical optics keeps the phase and makes interference, diffraction, coherence and polarisation visible. In solids, the macroscopic response depends on the dynamics and statistics of the carriers: Drude describes relaxation and plasma frequency, Sommerfeld introduces the Fermi surface and corrects the thermal and electronic properties.
:::

::: sintesi Short test: fields and energy transfers
1. A uniform electric field points to the right. In which direction does the force on a negative charge act? In which direction does the potential decrease?
2. The total electric flux through a closed surface is zero. Can we conclude that the field is zero at every point of the surface? Give a counterexample.
3. An ideal capacitor of constant capacitance is brought from the potential difference $V$ to $2V$. How do the charge and the energy stored change?
4. A conducting bar $0.20\un{m}$ long moves at $3.0\un{m/s}$ in a uniform field of $0.50\un{T}$. Bar, velocity and field are mutually perpendicular. Calculate the magnitude of the motional electromotive force and state which term of the Lorentz force separates the charges.
:::

::: approfondimento Essential answers: electromagnetism
1. The force points to the left because $q<0$; the potential decreases towards the right because $\vect E=-\nabla V$. Go back to *Electric charge, force and field* and *Potential*.
2. No. A non-zero uniform field crosses a volume with incoming and outgoing fluxes that balance. Go back to Gauss’s law.
3. $Q=CV$ doubles, while $U=CV^2/2$ becomes four times as large. Go back to *Capacitance and energy*.
4. $|\mathcal E|=Blv=0.30\un{V}$. The separation is due to the term $q\vect v\times\vect B$. Go back to *Magnetism, the Lorentz force* and *Induction and Maxwell’s equations*.
:::

## Annotated list of formulas {#formulario}

::: nota For those who go on to university
This section uses tools of university courses, such as partial derivatives, operators and integrals over lines and surfaces. The course of the unit and its tests do without them: the section can be read later on, or skipped.
:::

::: legge Electrostatics
$$\vect F=\frac{1}{4\pi\varepsilon_0}\frac{q_1q_2}{r^2}\vers r,
\quad
\vect E=\frac{\vect F}{q},
\quad
\oiint\vect E\cdot\dd\vect A=\frac{Q_{\mathrm int}}{\varepsilon_0},
\quad
\vect E=-\nabla V.$$

Use Gauss for the calculation only when symmetry controls the field on the chosen surface.
:::

::: legge Conductors and dielectrics
$$C=\frac{Q}{\Delta V},
\quad
U=\frac12CV^2,
\quad
\vect D=\varepsilon_0\vect E+\vect P,
\quad
\nabla\cdot\vect D=\rho_f.$$

The relations $\vect D=\varepsilon\vect E$ and $\vect P=\varepsilon_0\chi_e\vect E$ require a linear isotropic medium.
:::

::: legge Currents and magnetism
$$I=\int\vect J\cdot\dd\vect A,
\quad
\partial_t\rho+\nabla\cdot\vect J=0,
\quad
\vect F=q(\vect E+\vect v\times\vect B),
\quad
\dd\vect B=\frac{\mu_0}{4\pi}\frac{I\dd\vect l\times\vers r}{r^2}.$$
:::

::: legge Maxwell’s equations in a vacuum
$$\nabla\cdot\vect E=\frac{\rho}{\varepsilon_0},
\quad
\nabla\cdot\vect B=0,
\quad
\nabla\times\vect E=-\partial_t\vect B,
\quad
\nabla\times\vect B=\mu_0\vect J+\mu_0\varepsilon_0\partial_t\vect E.$$

The corresponding integral forms are obtained by means of the theorems of Gauss and Stokes.
:::

::: legge Electromagnetic waves
$$\nabla^2\vect E-\frac1{c^2}\partial_t^2\vect E=0,
\quad
B_0=\frac{E_0}{c},
\quad
\vect S=\vect E\times\vect H,
\quad
I=\frac12c\varepsilon_0E_0^2.$$

In a non-dispersive medium $v=1/\sqrt{\mu\varepsilon}$; in real media use parameters that depend on the frequency.
:::

::: legge Geometrical optics
$$|\nabla\mathcal S|^2=n^2,
\quad
\delta\int n\dd s=0,
\quad
n_1\sin\theta_1=n_2\sin\theta_2,
\quad
\frac1f=\frac1p+\frac1q.$$

The geometrical limit requires $\lambda$ to be small compared with the scales of the system.
:::

::: legge Interference and diffraction
$$I=I_1+I_2+2\sqrt{I_1I_2}\cos\Delta\phi,
\quad
I_{\mathrm fend}=I_0\left(\frac{\sin\beta}{\beta}\right)^2,
\quad
\beta=\frac{\pi a\sin\theta}{\lambda},$$

$$d\sin\theta_m=m\lambda,
\qquad
\theta_{\mathrm Airy}\simeq1.22\frac{\lambda}{D}.$$
:::

::: legge Drude and Sommerfeld
$$\sigma_0=\frac{n_ee^2\tau}{m^*},
\quad
\sigma(\omega)=\frac{\sigma_0}{1-i\omega\tau},
\quad
\omega_p=\sqrt{\frac{n_ee^2}{\varepsilon_0m^*}},$$

$$E_F=\frac{\hbar^2}{2m^*}(3\pi^2n_e)^{2/3},
\quad
v_F=\sqrt{\frac{2E_F}{m^*}},
\quad
\ell\sim v_F\tau.$$

The quasi-free model does not automatically include bands, interband transitions or strong correlations.
:::

## Glossary {#glossario}

- **Field**: Scalar or vector quantity assigned to every point of a region of space and, possibly, of time.
- **Continuity**: Property of a function whose limit at a point coincides with the value of the function at the same point.
- **Magnetic field**: Vector field $\vect B$ that enters the Lorentz force and describes the magnetic action on moving charges, currents and dipoles.
- **Displacement current**: Term $\partial\vect D/\partial t$ introduced by Maxwell into Ampère’s law to make the magnetic field compatible with the conservation of charge.
- **Eikonal**: Spatial phase function $\mathcal S$ that in the geometrical limit satisfies $|\nabla\mathcal S|^2=n^2$; its level surfaces are wavefronts.
- **Maxwell’s equations**: Four equations that link sources, divergences and curls of the electric and magnetic fields. They can be written in integral or differential form.
- **Diffraction**: Redistribution of the field due to propagation through apertures or around obstacles of a size comparable with the wavelength.
- **Fermat’s principle**: Variational principle according to which the optical path of light is stationary with respect to admissible variations of the route.
- **Poynting vector**: Vector $\vect S=\vect E\times\vect H$ that describes the flux of electromagnetic energy.

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Currents, the Lorentz force and magnetostatics {#correnti-forza-di-lorentz-e-magnetostatica}

::: esercizio Resistance and power of a wire [medio]
A copper wire has resistivity $\varrho=1.68\times10^{-8}\un{\Omega\,m}$, length $20\un{m}$ and cross-section $1.5\un{mm^2}$. If a current of $8.0\un{A}$ flows through it, find the resistance and the Joule power.

![](fig/physics-24-03.svg "216x89")
>>> soluzione
**Resistance.**  $R=\varrho L/A=(1.68\times10^{-8})(20)/(1.5\times10^{-6})\simeq0.224\un{\Omega}$.

**Power.**  $P=I^2R=64(0.224)\simeq14.3\un{W}$.
:::

::: esercizio Drift velocity [base]
A wire of area $A=1.0\un{mm^2}$ carries a current $I=5.0\un{A}$. Assuming an electron density $n_e=8.5\times10^{28}\un{m^{-3}}$, estimate the magnitude of the drift velocity.

![](fig/physics-24-04.svg "214x94")
>>> soluzione
**Relation.**  $I=n_e e A v_d$.

**Calculation.**  $v_d=5/[8.5\times10^{28}(1.602\times10^{-19})(10^{-6})]\simeq3.67\times10^{-4}\un{m/s}$.
:::

::: esercizio Charging an RC circuit [base]
A capacitor $C=10\un{\mu F}$ is charged through $R=100\un{k\Omega}$ with a battery of $12\un{V}$. Find the time constant and the voltage after $2.0\un{s}$.

![](fig/physics-24-05.svg "249x138")
>>> soluzione
**Characteristic time.**  $\tau=RC=(10^5)(10^{-5})=1.0\un{s}$.

**Charge.**  $V_C(t)=V_0(1-e^{-t/\tau})=12(1-e^{-2})\simeq10.4\un{V}$.
:::

::: esercizio Circular motion in a magnetic field [medio]
A proton with velocity $2.0\times10^{6}\un{m/s}$ enters perpendicularly a field $B=0.50\un{T}$. Calculate the radius and the period of the non-relativistic orbit.

![](fig/physics-24-06.svg "195x134")
>>> soluzione
**Radius.**  $r=mv/(qB)=(1.673\times10^{-27})(2.0\times10^6)/[(1.602\times10^{-19})(0.50)]\simeq4.18\un{cm}$.

**Period.**  $T=2\pi m/(qB)\simeq1.31\times10^{-7}\un{s}$, independent of the magnitude of $v$ in the non-relativistic regime.
:::

::: esercizio Velocity selector [base]
Perpendicular uniform fields have magnitudes $E=3.0\times10^{4}\un{V/m}$ and $B=0.20\un{T}$. Which velocity crosses the region without deflection?

![](fig/physics-24-07.svg "235x97")
>>> soluzione
**Transverse balance.**  $qE=qvB$.

**Speed.**  $v=E/B=(3.0\times10^4)/0.20=1.5\times10^{5}\un{m/s}$.
:::

::: esercizio Field of a straight wire [base]
A very long wire carries a current $I=12\un{A}$. Find the field at a distance $r=4.0\un{cm}$.

![](fig/physics-24-08.svg "172x170")
>>> soluzione
**Ampère.**  $B(2\pi r)=\mu_0I$.

**Calculation.**  $B=\mu_0I/(2\pi r)=4\pi\times10^{-7}(12)/[2\pi(0.040)]=60\un{\mu T}$.
:::

::: esercizio Field of a solenoid [base]
A long solenoid has $n=1200\un{m^{-1}}$ turns per unit of length and carries $I=0.80\un{A}$. Estimate the internal field in a vacuum.

![](fig/physics-24-09.svg "212x99")
>>> soluzione
**Model.**  $B\simeq\mu_0nI$ far from the ends.

**Calculation.**  $B=(4\pi\times10^{-7})(1200)(0.80)\simeq1.21\un{mT}$.
:::

::: esercizio Force between parallel wires [avanzato]
Two parallel wires are $d=5.0\un{cm}$ apart and carry currents in the same direction $I_1=10\un{A}$, $I_2=6.0\un{A}$. Calculate the force per unit of length.

![](fig/physics-24-10.svg "205x210")
>>> soluzione
**Formula.**  $F/L=\mu_0I_1I_2/(2\pi d)$.

**Calculation.**  $(F/L)=4\pi\times10^{-7}(60)/[2\pi(0.050)]=2.4\times10^{-4}\un{N/m}$.

**Direction.**  Currents in the same direction attract each other.
:::

### Induction and Maxwell’s equations {#induzione-e-equazioni-di-maxwell}

::: esercizio Bar moving in a magnetic field [medio]
A conducting bar $L=0.40\un{m}$ long slides at $v=3.0\un{m/s}$ on rails in a uniform field $B=0.80\un{T}$ perpendicular to the plane. Calculate the induced emf.

![](fig/physics-24-11.svg "215x114")
>>> soluzione
**Motional emf.**  $\mathcal E=BLv$ when $\vect v$, the bar and $\vect B$ are mutually perpendicular.

**Calculation.**  $\mathcal E=(0.80)(0.40)(3.0)=0.96\un{V}$.
:::

::: esercizio Rotating-loop generator [medio]
A loop of area $A=0.020\un{m^2}$ rotates with $\omega=100\un{rad/s}$ in $B=0.50\un{T}$. For $N=200$ turns, find the amplitude of the emf.

![](fig/physics-24-12.svg "139x159")
>>> soluzione
**Flux.**  $\Phi=NBA\cos\omega t$.

**Emf.**  $\mathcal E=NBA\omega\sin\omega t$, so $\mathcal E_0=NBA\omega=200(0.50)(0.020)(100)=200\un{V}$.
:::

::: esercizio Energy in an inductor [base]
An ideal inductor of inductance $L=50\un{mH}$ carries $I=4.0\un{A}$. Calculate the magnetic energy.

![](fig/physics-24-13.svg "215x58")
>>> soluzione
**Energy.**  $U_B=\tfrac12LI^2$.

**Calculation.**  $U_B=0.5(0.050)(16)=0.40\un{J}$.
:::

::: esercizio RL transient [medio]
A series circuit has $R=20\un{\Omega}$, $L=0.40\un{H}$ and a battery $V=10\un{V}$. Calculate the time constant and the current $30\un{ms}$ after the switch is closed.

![](fig/physics-24-14.svg "215x107")
>>> soluzione
**Characteristic time.**  $\tau=L/R=0.40/20=20\un{ms}$.

**Current.**  $I(t)=(V/R)(1-e^{-t/\tau})=0.50(1-e^{-1.5})\simeq0.388\un{A}$.
:::

::: esercizio Ideal transformer [medio]
A transformer has $N_1=1200$ turns and $N_2=120$. If $V_1=230\un{V}$ and the secondary delivers $I_2=2.0\un{A}$, find $V_2$ and $I_1$ in the ideal model.

![](fig/physics-24-15.svg "148x135")
>>> soluzione
**Tensions.**  $V_2/V_1=N_2/N_1=0.10$, so $V_2=23\un{V}$.

**Ideal power.**  $V_1I_1=V_2I_2$, therefore $I_1=(23\cdot2.0)/230=0.20\un{A}$.
:::

::: esercizio Displacement current [medio]
A circular parallel-plate capacitor of radius $R=5.0\un{cm}$ has a uniform field that grows at $\dd E/\dd t=2.0\times10^{8}\un{V/(m\,s)}$. Calculate the displacement current between the plates.

![](fig/physics-24-16.svg "201x127")
>>> soluzione
**Definition.**  $I_d=\varepsilon_0\dd\Phi_E/\dd t=\varepsilon_0A\dd E/\dd t$.

**Calculation.**  $A=\pi(0.050)^2$, so $I_d=(8.854\times10^{-12})\pi(0.050)^2(2.0\times10^8)\simeq13.9\un{\mu A}$.
:::

::: esercizio Local discharge and continuity [medio]
In a small homogeneous region the charge density decays as $\rho(t)=\rho_0e^{-t/\tau}$. If there are no lateral fluxes, what divergence must $\vect J$ have?

![](fig/physics-24-17.svg "198x143")
>>> soluzione
**Continuity.**  $\partial_t\rho+\nabla\cdot\vect J=0$.

**Derivative.**  $\partial_t\rho=-\rho/\tau$, hence $\nabla\cdot\vect J=\rho/\tau>0$: the current has a net flux out of the region.
:::

::: esercizio Normal discontinuity of $\vect D$ [medio]
At the interface between two dielectrics the normal component is $D_{1n}=2.0\un{\mu C/m^2}$ and $D_{2n}=5.0\un{\mu C/m^2}$, with the normal from 1 towards 2. Find the free surface charge density.

![](fig/physics-24-18.svg "216x132")
>>> soluzione
**Boundary condition.**  $(\vect D_2-\vect D_1)\cdot\vers n=\sigma_f$.

**Calculation.**  $\sigma_f=D_{2n}-D_{1n}=3.0\un{\mu C/m^2}$.
:::

### Waves, energy and polarisation {#onde-energia-e-polarizzazione}

::: esercizio Radio wavelength [base]
A transmission has frequency $f=100\un{MHz}$. Calculate the wavelength in a vacuum.

![](fig/physics-24-19.svg "267x118")
>>> soluzione
**Relation.**  $\lambda=c/f$.

**Calculation.**  $\lambda=(2.998\times10^8)/(1.00\times10^8)\simeq3.00\un{m}$.
:::

::: esercizio Fields from a known intensity [medio]
A plane wave in a vacuum has average intensity $I=1.0\un{kW/m^2}$. Find the amplitudes $E_0$ and $B_0$.

![](fig/physics-24-20.svg "271x169")
>>> soluzione
**Electric field.**  $E_0=\sqrt{2I/(c\varepsilon_0)}\simeq\sqrt{2000/[2.998\times10^8(8.854\times10^{-12})]}\simeq868\un{V/m}$.

**Magnetic field.**  $B_0=E_0/c\simeq2.90\un{\mu T}$.
:::

::: esercizio Energy of a pulse [base]
A uniform beam has intensity $500\un{W/m^2}$, cross-section $1.0\times10^{-2}\un{m^2}$ and duration $2.0\un{ms}$. Calculate the energy carried.

![](fig/physics-24-21.svg "232x115")
>>> soluzione
**Power.**  $P=IA=(500)(0.010)=5.0\un{W}$.

**Energy.**  $U=P\Delta t=5.0(2.0\times10^{-3})=1.0\times10^{-2}\un{J}$.
:::

::: esercizio Pressure of sunlight [base]
A perfectly reflecting surface receives at normal incidence an intensity $I=1360\un{W/m^2}$. Estimate the radiation pressure.

![](fig/physics-24-22.svg "243x158")
>>> soluzione
**Ideal reflection.**  $p_{rad}=2I/c$.

**Calculation.**  $p=2720/(2.998\times10^8)\simeq9.07\un{\mu Pa}$.
:::

::: esercizio Malus’s law [base]
Linearly polarised light of intensity $I_0=80\un{W/m^2}$ crosses an analyser rotated by $30^\circ$ with respect to the polarisation. Find the intensity transmitted.

![](fig/physics-24-23.svg "200x206")
>>> soluzione
**Malus.**  $I=I_0\cos^2\theta$.

**Calculation.**  $I=80(\cos30^\circ)^2=80(0.75)=60\un{W/m^2}$.
:::

::: esercizio Circular polarisation [avanzato]
The components of a field are $E_x=E_c\cos\omega t$ and $E_y=E_c\sin\omega t$, with $E_c=100\un{V/m}$. Describe the polarisation and calculate the average intensity in a vacuum.

![](fig/physics-24-24.svg "196x193")
>>> soluzione
**State.**  The components have equal amplitude and a phase difference of $\pi/2$: the tip of $\vect E$ describes a circle.

**Intensity.**  Since $E^2=E_c^2$ is constant, $I=c\varepsilon_0E_c^2=(2.998\times10^8)(8.854\times10^{-12})(10^4)\simeq26.5\un{W/m^2}$.
:::

::: esercizio Phase and group velocity [medio]
A dispersion relation is $\omega=ak^2$ with $a=2.0\un{m^2/s}$. Calculate $v_\phi$ and $v_g$ for $k=4.0\un{m^{-1}}$.

![](fig/physics-24-25.svg "246x175")
>>> soluzione
**Phase.**  $v_\phi=\omega/k=ak=(2.0)(4.0)=8.0\un{m/s}$.

**Group.**  $v_g=\dd\omega/\dd k=2ak=16\un{m/s}$. The two velocities differ because the medium is dispersive.
:::

::: esercizio Wave in a dielectric [avanzato]
A non-magnetic medium has $\varepsilon_r=2.25$. For light with $\lambda_0=600\un{nm}$ in a vacuum, calculate the index, the speed and the wavelength in the medium, neglecting dispersion.

![](fig/physics-24-26.svg "232x169")
>>> soluzione
**Index.**  $n\simeq\sqrt{\varepsilon_r}=1.50$.

**Speed.**  $v=c/n\simeq2.00\times10^{8}\un{m/s}$.

**Wavelength.**  $\lambda=\lambda_0/n=400\un{nm}$; the frequency does not change at the interface.
:::

### Eikonal, rays and physical optics {#eiconale-raggi-e-ottica-fisica}

::: esercizio Refraction from air to glass [base]
A ray passes from air $(n_1=1.00)$ to glass $(n_2=1.50)$ at an angle of incidence $40^\circ$. Calculate the angle of refraction.

![](fig/physics-24-27.svg "216x181")
>>> soluzione
**Snell.**  $n_1\sin\theta_1=n_2\sin\theta_2$.

**Calculation.**  $\sin\theta_2=(1/1.5)\sin40^\circ=0.4285$, so $\theta_2\simeq25.4^\circ$.
:::

::: esercizio Critical angle for total reflection [medio]
Light in glass with $n_1=1.52$ meets air with $n_2=1.00$. Calculate the critical angle and establish what happens at an incidence of $50^\circ$.

![](fig/physics-24-28.svg "216x160")
>>> soluzione
**Critical angle.**  $\sin\theta_c=n_2/n_1=1/1.52$, hence $\theta_c\simeq41.1^\circ$.

**Comparison.**  Since $50^\circ>\theta_c$, there is total internal reflection; an evanescent field is left in the second medium.
:::

::: esercizio Stationary path on a mirror [medio]
In the $xy$ plane, a point $A=(-2,1)$ and a point $B=(3,2)$ are above the mirror $y=0$. Find the abscissa of the point of reflection using the method of images.

![](fig/physics-24-29.svg "249x191")
>>> soluzione
**Image.**  Reflecting $B$ into $B'=(3,-2)$ turns the broken path into a straight line.

**Intersection.**  The straight line from $A$ to $B'$ reaches $y=0$ at one third of the vertical path: $x=-2+(3-(-2))/3=-1/3$. The point is $(-0.333,0)$ and satisfies $\theta_i=\theta_r$.
:::

::: esercizio Converging thin lens [medio]
A converging lens has $f=20\un{cm}$. An object is placed at $p=60\un{cm}$. Find the position and magnification of the image.

![](fig/physics-24-30.svg "321x167")
>>> soluzione
**Equation.**  $1/q=1/f-1/p=1/20-1/60=1/30$, so $q=30\un{cm}$.

**Magnification.**  $m=-q/p=-0.50$: a real image, inverted and halved.
:::

::: esercizio Interference from a double slit [base]
Two slits are $d=0.50\un{mm}$ apart and are lit with $\lambda=600\un{nm}$. On a screen at $L=2.0\un{m}$, estimate the distance between neighbouring maxima.

![](fig/physics-24-31.svg "249x174")
>>> soluzione
**Small angles.**  $\Delta y=\lambda L/d$.

**Calculation.**  $\Delta y=(600\times10^{-9})(2.0)/(0.50\times10^{-3})=2.4\un{mm}$.
:::

::: esercizio Width of a slit [base]
The first diffraction minimum for light of $\lambda=500\un{nm}$ appears at $\theta=0.50^\circ$. Calculate the width of the slit.

![](fig/physics-24-32.svg "252x148")
>>> soluzione
**First minimum.**  $a\sin\theta=\lambda$.

**Calculation.**  $a=500\times10^{-9}/\sin0.50^\circ\simeq57.3\un{\mu m}$.
:::

::: esercizio Grating and order of diffraction [avanzato]
A grating has 600 lines per millimetre and is lit with $\lambda=500\un{nm}$. Calculate the angle of the first order and the highest possible order.

![](fig/physics-24-33.svg "269x178")
>>> soluzione
**Spacing.**  $d=1/(600\,\mathrm{mm^{-1}})=1.667\un{\mu m}$.

**First order.**  $\sin\theta_1=\lambda/d=0.300$, so $\theta_1\simeq17.5^\circ$.

**Highest order.**  $m\le d/\lambda=3.33$, hence $m_{max}=3$.
:::

::: esercizio Resolution limit of a telescope [base]
A telescope has aperture $D=0.20\un{m}$ and observes at $\lambda=550\un{nm}$. Estimate the Rayleigh angular separation.

![](fig/physics-24-34.svg "255x148")
>>> soluzione
**Rayleigh.**  $\theta_R=1.22\lambda/D$.

**Calculation.**  $\theta_R=1.22(550\times10^{-9})/0.20=3.36\times10^{-6}\un{rad}$, about $0.69$ arcseconds.
:::

### Summary problems: electromagnetism and optics {#problemi-di-sintesi-elettromagnetismo-e-ottica}

::: esercizio Magnetic force on a particle [avanzato]
A particle with elementary charge moves at $3.0\times10^{6}\un{m/s}$ in a field $0.2\un{T}$, forming $40^\circ$. Calculate the magnitude of the magnetic force.
>>> soluzione
**Lorentz.**

$$F=|q|vB\sin\theta=6.17\times10^{-14}\un{N}.$$

The force is perpendicular both to $\vect v$ and to $\vect B$ and does no work.
:::

::: esercizio Cyclotron frequency of the proton [avanzato]
Calculate the non-relativistic cyclotron frequency of a proton in a field $0.5\un{T}$.
>>> soluzione
**Angular frequency.**  $\omega_c=qB/m$.

**Frequency.**  $f_c=qB/(2\pi m)=7.62\times10^{6}\un{Hz}=7.62\un{MHz}$.
:::

::: esercizio Magnetic field around a cable [avanzato]
A long wire carries a current $15\un{A}$. Calculate the magnetic field at $0.08\un{m}$.
>>> soluzione
**Ampère.**

$$B=\frac{\mu_0I}{2\pi r}=3.75\times10^{-5}\un{T}=37.5\un{\mu T}.$$
:::

::: esercizio Emf induced in a coil [avanzato]
A coil of $N=200$ turns and area $0.01\un{m^2}$ is perpendicular to a field that changes by $0.3\un{T}$ in $0.05\un{s}$. Calculate the magnitude of the average emf.
>>> soluzione
**Faraday.**

$$|\mathcal E|=N\frac{A|\Delta B|}{\Delta t}=12.0\un{V}.$$

The direction is given by Lenz’s law.
:::

::: esercizio Growth of the current in an RL circuit [avanzato]
An RL circuit has $L=0.8\un{H}$ and $R=20\un{\Omega}$. Calculate the time constant and the time to reach 90% of the final current.
>>> soluzione
**Constant.**  $\tau=L/R=0.0400\un{s}$.

**90%.**  $1-e^{-t/\tau}=0.90$, so $t=-\tau\ln0.10=0.0921\un{s}$.
:::

::: esercizio RLC resonance [avanzato]
A series RLC circuit has $L=0.05\un{H}$ and $C=2\times10^{-6}\un{F}$. Calculate the ideal resonance frequency.
>>> soluzione
**Resonance.**

$$f_0=\frac1{2\pi\sqrt{LC}}=503\un{Hz}.$$
:::

::: esercizio Intensity of an electromagnetic wave [avanzato]
A plane wave in a vacuum has electric field amplitude $120\un{V/m}$. Calculate the maximum magnetic field and the average intensity.
>>> soluzione
**Fields.**  $B_0=E_0/c=4.00\times10^{-7}\un{T}$.

**Poynting.**  $\langle S\rangle=\tfrac12c\varepsilon_0E_0^2=19.1\un{W/m^2}$.
:::

::: esercizio Image with a converging lens [avanzato]
A converging thin lens has focal length $0.2\un{m}$. An object is placed at $0.6\un{m}$. Calculate the distance of the image and the magnification.
>>> soluzione
**Lens.**  $1/f=1/d_o+1/d_i$, so $d_i=0.300\un{m}$.

**Magnification.**  $m=-d_i/d_o=-0.500$: a real image, inverted and reduced.
:::

::: esercizio Interference and diffraction on a screen [avanzato]
Light of $600\un{nm}$ crosses two slits separated by $0.50\un{mm}$; the screen is at $2.0\un{m}$. Calculate the distance between fringes. If each slit is $0.10\un{mm}$ wide, calculate the position of the first minimum of the envelope.
>>> soluzione
**Fringes.**  $\Delta y=\lambda L/d=0.00240\un{m}=2.40\un{mm}$.

**Envelope.**  $y_1\simeq\lambda L/a=0.0120\un{m}=12.0\un{mm}$.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (sections 7.5-7.9 and materials from sections 7.11, 7.12, 7.13), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.
