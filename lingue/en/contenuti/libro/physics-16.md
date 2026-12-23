---
unit: physics-16
titolo: Harmonic oscillations
sottotitolo: Harmonic oscillator, damping and resonance
volume: Physics volume
fonte: Dispensa di fisica, sections 0.29-0.30, 0.34, 5.1-5.8, 5.13 and materials from sections 0.22, 5.14, 5.16
origine: dispensa
---
## Before you start {#apertura}

A sensor mounted on a spring oscillates about its equilibrium position. The motion repeats regularly, and the amplitude of the oscillations and their rapidity are two independent properties: the first depends on how the motion was started, the second on the mass and on the stiffness of the spring.

The chapter builds the model of the oscillator: periodic motion, frequency and phase, mass-spring system, energy and phase portrait, pendulum and torsional oscillator, damping, forced oscillations and resonance, beats and coupled oscillators, limits of the harmonic approximation. The mathematical part of the course book contributes Taylor series, differential equations and complex numbers. [Waves](unit:physics-17) are the next step.

## From clocks to the universal model of the oscillator {#s-5-1}

The regular repetition of a motion was studied long before the equation of the harmonic oscillator existed. The oscillations of hanging bodies and the vibrations of strings offered tools for measuring time, comparing frequencies and asking what makes a motion almost isochronous. The history of the model therefore proceeds together with the history of instruments: pendulums, springs, tuning forks and resonators transformed an observable phenomenon into a measurable quantity.

::: storia Galileo, Huygens and the measurement of time
Galileo discussed the properties of the pendulum and its possible use in the measurement of time, but isochronism is only approximate for small oscillations. In 1656 Christiaan Huygens built an effective pendulum clock and in the *Horologium Oscillatorium* of 1673 he studied the problem with greater precision, also showing the role of the cycloid in making the period independent of the amplitude in the ideal model  [1, 2](#fonti).
:::

::: storia Hooke, elasticity and linearisation
In 1678 Robert Hooke published the relation between deformation and elastic force expressed by the Latin formula *ut tensio, sic vis*: within the elastic limit, the extension is proportional to the applied force. In modern notation this proportionality leads to $F=-kx$. The law does not describe every possible deformation; it is a local model that becomes accurate when the material remains in its own linear elastic regime  [3](#fonti).
:::

::: storia From sound vibrations to modern physics
In the nineteenth century the study of strings, membranes, resonators and musical instruments made the analysis of vibrations central. Helmholtz connected resonance with the perception of sounds, while Rayleigh gave a systematic order to the physical theory of sound and of the modes of vibration  [4, 5](#fonti). In the twentieth century the harmonic oscillator became a model that cuts across fields: it appears in molecular vibrations, in circuits, in fields and in quantum mechanics. Its universality comes from the local form of the forces near a stable equilibrium, and it does not mean that every real system is exactly harmonic.
:::

::: nota Why the harmonic model keeps reappearing
Let $x_0$ be a non-degenerate stable equilibrium, that is

$$U'(x_0)=0,
\qquad
U”(x_0)=k>0.$$

For small displacements, the local expansion of the potential energy is

$$U(x)=U(x_0)+\frac12k(x-x_0)^2+\mathcal O\!\left((x-x_0)^3\right).$$

It follows that

$$F(x)=-\frac{\dd U}{\dd x}\approx-k(x-x_0).$$

The harmonic oscillator is therefore the first local model of a non-degenerate stable equilibrium. If $U”(x_0)=0$, or if the displacements make the higher-order terms important, the harmonic term may not dominate and the period may depend on the amplitude.
:::

## Periodic motion, frequency and phase {#s-5-2}

A motion is **periodic** if there is an interval $T>0$ such that

$$x(t+T)=x(t)$$

for every instant in the domain considered. The smallest positive value that satisfies the relation is the **period**. The frequency is

$$f=\frac1T,$$

measured in hertz, while the angular frequency is

$$\omega=2\pi f=\frac{2\pi}{T}.$$

Period and frequency describe the repetition in time; the amplitude measures the maximum distance from equilibrium; the phase specifies the state of the oscillation within a cycle.

::: errore Periodic does not necessarily mean harmonic
A square wave, the motion of a planet on an ellipse and a strongly non-linear vibration can be periodic without having a sinusoidal form. Simple harmonic motion is a particular kind of periodic motion, characterised by an acceleration proportional and opposite to the displacement.
:::

### The harmonic equation of motion {#la-legge-oraria-armonica}

The most common form is

::: legge Simple harmonic motion
$$x(t)=A\cos(\omega t+\varphi),$$

$$v(t)=-A\omega\sin(\omega t+\varphi),
\qquad
a(t)=-A\omega^2\cos(\omega t+\varphi)=-\omega^2x(t).$$
:::

The amplitude $A$ is non-negative. The initial phase $\varphi$ depends on the origin of time and on the initial conditions. Forms with sine and cosine are equivalent: only the chosen phase changes.

::: approfondimento Calculus: Differentiating to obtain velocity and acceleration
Differentiating $x(t)=A\cos(\omega t+\varphi)$ twice we obtain

$$\dot x=-A\omega\sin(\omega t+\varphi),
\qquad
\ddot x=-A\omega^2\cos(\omega t+\varphi).$$

The second derivative is opposite to the displacement and grows in magnitude with $\omega^2$. The relation $\ddot x=-\omega^2x$ is not a generic property of periodic motions: it identifies simple harmonic motion.
:::

::: approfondimento Recognising an oscillation in the data
With sampled data the period is estimated from the time between successive maxima or between equilibrium crossings in the same sense. Before deriving amplitude and phase we must subtract any mean value and check the drift of the sensor. If the sampling frequency is too low, rapid oscillations may appear slower: this is the phenomenon of aliasing. Noise, saturation and movement of the support can also produce apparent maxima that do not belong to the motion being studied.
:::

### Projection of uniform circular motion {#proiezione-del-moto-circolare-uniforme}

A point travelling round a circle of radius $A$ with constant angular velocity $\omega$ has horizontal coordinate

$$x=A\cos(\omega t+\varphi).$$

Harmonic motion can therefore be visualised as the projection of a uniform circular motion onto a diameter. The analogy clarifies phase and angular frequency, but it does not imply that every real oscillator materially hides a circular motion.

![](fig/physics-16-01.svg "275x166")

## Mass–spring oscillator {#s-5-3}

Consider a mass $m$ connected to an ideal spring of spring constant $k$ on a frictionless horizontal plane. Measuring $x$ from the equilibrium position, Hooke’s law gives

$$F_x=-kx.$$

Newton’s second law becomes

::: legge Equation of the harmonic oscillator
$$m\ddot x=-kx,
\qquad
\ddot x+\omega_0^2x=0,
\qquad
\omega_0=\sqrt{\frac{k}{m}}.$$

$$T=2\pi\sqrt{\frac{m}{k}},
\qquad
f=\frac{1}{2\pi}\sqrt{\frac{k}{m}}.$$
:::

The natural angular frequency $\omega_0$ depends on the properties of the system and is independent of the amplitude, as long as the spring stays linear and friction is negligible. A larger mass increases the period; a stiffer spring reduces it.

::: esempio From the initial conditions to the equation of motion
A mass oscillates with $\omega_0=5.0\un{rad/s}$, initial position $x_0=3.0\un{cm}$ and initial velocity $v_0=-0.20\un{m/s}$. Writing

$$x(t)=C\cos\omega_0t+D\sin\omega_0t,$$

we have $C=x_0$ and $D=v_0/\omega_0$. Therefore

$$x(t)=0.030\cos(5t)-0.040\sin(5t)\quad\text{m}.$$

The amplitude is

$$A=\sqrt{C^2+D^2}=5.0\un{cm}.$$

The phase can be obtained by comparing $C=A\cos\varphi$ and $D=-A\sin\varphi$.
:::

### Vertical springs and equilibrium position {#molle-verticali-e-posizione-di-equilibrio}

For a vertical spring gravity shifts the equilibrium. If $y$ is the extension from the natural length,

$$m\ddot y=mg-ky.$$

The equilibrium is $y_0=mg/k$. Introducing $x=y-y_0$ we obtain once again

$$m\ddot x=-kx.$$

Gravity modifies the equilibrium position but not the period in the ideal linear model.

::: errore The amplitude must be measured from equilibrium
In a vertical spring the total extension from the natural length does not coincide with the amplitude. The amplitude is the maximum distance from the equilibrium position, already shifted by the weight.
:::

### Equivalent springs {#molle-equivalenti}

For ideal springs in parallel the forces add up:

$$k_{\mathrm{eq}}=k_1+k_2+\cdots.$$

For two springs in series, subject to the same force,

$$\frac1{k_{\mathrm{eq}}}=\frac1{k_1}+\frac1{k_2}.$$

These relations hold in the linear regime and with ideal connections.

::: approfondimento Case study: The proof mass of a MEMS accelerometer
In many accelerometers a small mass is suspended by means of micrometre-sized elastic elements. If the casing accelerates, the mass tends by inertia to preserve its own state of motion and a relative displacement appears, often measured through a change in electrical capacitance. In the model with one degree of freedom, with $y(t)$ the motion of the casing and $z=x-y$ the relative displacement,

$$m\ddot z+b\dot z+kz=-m\ddot y.$$

At frequencies much lower than the natural one, $z\approx-\ddot y/\omega_0^2$: the displacement is proportional to the acceleration to be measured. Near resonance the response grows and the phase changes; impacts at the end stops, readout electronics and additional elastic modes limit the ideal model.
:::

## Energy and phase portrait {#s-5-4}

For the ideal mass–spring oscillator,

$$U(x)=\frac12kx^2,
\qquad
K=\frac12mv^2.$$

Mechanical energy is conserved:

::: legge Energy balance of the ideal oscillator
$$E=\frac12mv^2+\frac12kx^2=\frac12kA^2=\frac12m\omega_0^2A^2.$$

$$v(x)=\pm\omega_0\sqrt{A^2-x^2}.$$
:::

At the turning points $x=\pm A$ the velocity is zero and the energy is entirely potential. At equilibrium $x=0$ the magnitude of the velocity is at its maximum and the energy is entirely kinetic. The sign of $v$ is not determined by the position alone: it distinguishes the two directions of travel. In the $(x,v)$ plane the trajectory is an ellipse; since $\dot x=v$, in the upper half the point moves towards increasing values of $x$ and the ellipse is travelled clockwise.

![](fig/physics-16-02.svg "268x201")

::: approfondimento Calculus: Force as the slope of the potential energy
The conservative force is $F=-\dd U/\dd x$. For $U=\tfrac12kx^2$ it follows that $F=-kx$. A minimum of the potential energy corresponds to a stable equilibrium; the curvature $U”(x_0)$ determines the effective constant $k$ of the harmonic approximation.
:::

## Simple pendulum and torsional oscillator {#s-5-5}

An ideal simple pendulum consists of a point mass hanging from an inextensible, massless string of length $\ell$. The tangential component of the weight gives

$$\ddot\theta+\frac{g}{\ell}\sin\theta=0.$$

The equation is non-linear. For small angles expressed in radians, $\sin\theta\approx\theta$, and we obtain

::: legge Simple pendulum for small oscillations
$$\ddot\theta+\frac{g}{\ell}\theta=0,
\qquad
\omega_0=\sqrt{\frac{g}{\ell}},
\qquad
T\approx2\pi\sqrt{\frac{\ell}{g}}.$$
:::

The period does not depend on the mass. It depends weakly on the amplitude when the angle is not small; the elementary formula then underestimates the real period.

::: errore The approximation uses radians
The substitution $\sin\theta\approx\theta$ is correct only if $\theta$ is expressed in radians. At $10^\circ$ the relative deviation between $\theta$ and $\sin\theta$ is about $0.51\%$: this value concerns the restoring term, and the period is affected less directly. The first correction to the period is smaller, about $\theta_0^2/16$, and is approximately $0.19\%$ at $10^\circ$.
:::

### Physical pendulum {#pendolo-fisico}

A rigid body that oscillates about a horizontal axis is a physical pendulum. If $I$ is the moment of inertia about the axis and $d$ the distance of the centre of mass from the axis,

::: legge Physical pendulum, small oscillations
$$I\ddot\theta+mgd\,\theta=0,
\qquad
T=2\pi\sqrt{\frac{I}{mgd}}.$$
:::

### Torsional oscillator {#oscillatore-torsionale}

If a wire exerts a restoring torque $\tau=-\kappa\theta$, then

$$I\ddot\theta+\kappa\theta=0,
\qquad
T=2\pi\sqrt{\frac{I}{\kappa}}.$$

The torsional oscillator underlies sensitive instruments, including torsion balances and some inertial sensors.

## Damping {#s-5-6}

In a real system the amplitude often tends to decrease because mechanical energy is transferred to the surroundings or converted into internal energy. A common linear model uses a viscous force $F_d=-bv$:

::: legge Linear damped oscillator
$$m\ddot x+b\dot x+kx=0.$$

Setting

$$\omega_0=\sqrt{\frac{k}{m}},
\qquad
\gamma=\frac{b}{2m},$$

three regimes are distinguished.
:::

- **Underdamped**, $\gamma<\omega_0$: the system oscillates with decreasing amplitude and angular frequency $\omega_d=\sqrt{\omega_0^2-\gamma^2}$.
- **Critically damped**, $\gamma=\omega_0$: this is the boundary between oscillating and non-oscillating response. Equilibrium is reached only asymptotically; for the usual initial conditions and settling criteria, this regime generally offers the fastest return within a tolerance band without persistent oscillations.
- **Overdamped**, $\gamma>\omega_0$: the response does not oscillate and is dominated by two exponential decays; settling is normally slower than in the critical case of the same model.

In the underdamped case,

$$x(t)=A_0e^{-\gamma t}\cos(\omega_dt+\varphi).$$

The envelope of the amplitude decays as $e^{-\gamma t}$; the average energy decays approximately as $e^{-2\gamma t}$.

::: nota The viscous model is an approximation
A force proportional to velocity describes some regimes of fluids and dampers well. Sliding friction, turbulence, hysteresis of the materials and impacts require different models. An exponential curve observed experimentally is a clue to linear viscous damping, and does not prove it automatically.
:::

::: legge Quality factor in the weakly damped regime
$$Q\approx\frac{\omega_0}{2\gamma}=\frac{m\omega_0}{b}.$$

A high value of $Q$ indicates that energy is dissipated slowly and that the frequency response is narrow. The relation written here is a weak-damping approximation: outside that regime, definitions of $Q$ based on energy, decay and bandwidth no longer coincide with the same accuracy.
:::

::: approfondimento Case study: Shock absorber and suspension of a vehicle
In the simplest model of a suspension, the body of the car is a mass connected to the wheel by means of a spring and a damper. Damping that is too small leaves the vehicle oscillating after a bump; excessive damping can instead transmit large forces and worsen the isolation at some frequencies. The road mainly imposes a motion at the base, so the formula for an external harmonic force cannot simply be applied unchanged. Tyre, unsprung mass, geometry and non-linear behaviour of the shock absorbers require at least a model with several degrees of freedom for a design prediction.
:::

## Forced oscillator and resonance {#s-5-7}

A periodic external force can maintain the oscillation against dissipation:

::: legge Forced harmonic oscillator
$$m\ddot x+b\dot x+kx=F_0\cos\omega t.$$

In the steady state the response has the same angular frequency as the force:

$$x(t)=A(\omega)\cos(\omega t-\delta),$$

$$A(\omega)=\frac{F_0}{\sqrt{(k-m\omega^2)^2+(b\omega)^2}},
\qquad
\delta=\operatorname{atan2}(b\omega,k-m\omega^2),
\qquad 0\leq\delta\leq\pi.$$
:::

The complete motion contains a transient, determined by the initial conditions, and a steady response at the angular frequency of the force. In the presence of damping the transient dies out. Resonance does not mean infinite amplitude in real systems: dissipation, non-linearity, available travel and strength of the components limit the response. Moreover, the curve depends on how the system is excited: an applied force and a motion imposed on the base do not, in general, produce the same response function.

::: esempio Amplitude near resonance
For $m=1.0\un{kg}$, $k=100\un{N/m}$, $b=4.0\un{N\,s/m}$, $F_0=10\un{N}$ and $\omega=8.0\un{rad/s}$,

$$A=\frac{10}{\sqrt{(100-64)^2+(32)^2}}
\approx0.208\un{m}.$$

The undamped natural angular frequency is $\omega_0=10\un{rad/s}$; the driving angular frequency is close to it but does not coincide with it.
:::

::: storia What must be specified when we speak of resonance
Resonance was studied in acoustics, musical instruments, machines and structures. Attributing every large vibration to the mere coincidence of frequencies is insufficient, however: the form of the driving force, damping, coupling, non-linearity and aeroelastic instabilities can be decisive. A physical explanation must specify which energy enters the system and by what mechanism.
:::

### Power absorbed {#potenza-assorbita}

In the steady state the average power transferred by the external force and dissipated by the damper is

$$\langle P\rangle=\frac12b\omega^2A^2.$$

For a harmonic force applied directly, the maximum of the displacement amplitude is at

$$\omega_A=\sqrt{\omega_0^2-2\gamma^2}$$

only if $\gamma<\omega_0/\sqrt2$; otherwise no peak appears at a positive angular frequency. In the same model the maximum of the average power absorbed falls instead at $\omega=\omega_0$. Speaking generically of “resonance frequency” without specifying the quantity observed can therefore be ambiguous.

::: approfondimento Case study: Spin cycle of a washing machine
A load that is not evenly distributed produces during the rotation a periodic force whose amplitude grows, in the elementary model, as $m_e r\,\omega^2$. While it speeds up, the machine may cross a region close to a natural frequency of the tub–suspension assembly. Real control systems try to redistribute the load, to limit the acceleration or to cross the critical zone rapidly. The situation is not described by a force of constant amplitude: the driving force depends on the velocity, and contacts, play and non-linearities may come in.
:::

## Superposition, beats and coupled oscillators {#s-5-8}

Linearity allows solutions to be added. Two oscillations of nearby frequencies produce beats:

$$\cos\omega_1t+\cos\omega_2t
=2\cos\left(\frac{\omega_1-\omega_2}{2}t\right)
\cos\left(\frac{\omega_1+\omega_2}{2}t\right).$$

The rapid oscillation has the mean frequency. The slow signed factor, $\cos[(\omega_1-\omega_2)t/2]$, changes sign every half modulation; the amplitude that is physically observed is its absolute value. This is why the maxima of the envelope repeat with frequency

$$f_b=|f_1-f_2|.$$

When two oscillators interact, energy can pass from one to the other. **Normal modes** are collective motions in which all the parts oscillate with the same frequency and with constant amplitude ratios.

::: nota Two equal masses connected by springs
For two equal masses $m$, each connected to a wall by a spring $k$ and to each other by a coupling spring $k_c$, symmetry suggests two modes without using matrices:

- in-phase mode, $x_1=x_2$: the central spring is not deformed and $\omega_1=\sqrt{k/m}$;
- antiphase mode, $x_1=-x_2$: the central spring is deformed and $\omega_2=\sqrt{(k+2k_c)/m}$.

A generic motion is a superposition of the two modes. This description introduces the physical idea without developing the general theory of the eigenvalues of mechanical systems.
:::

::: approfondimento Case study: Tuned mass damper
A secondary mass connected to a structure by means of a spring and a damper can be tuned close to a dominant structural mode. The coupling splits the response into two modes and allows the secondary mass to absorb temporarily part of the energy, which is then dissipated. The device does not “cancel” every vibration: it is effective in a limited band and must be designed by considering several modes, variations of the parameters and limits of travel.
:::

::: approfondimento From oscillations to waves
A chain of many coupled oscillators allows a disturbance to propagate. In the continuous limit waves on strings, sound in fluids and vibrations in solids emerge. The following sections develop this passage by introducing wavelength, propagation velocity, energy transport and boundary conditions.
:::

## Limits of the harmonic approximation {#s-5-13}

The harmonic model describes the local behaviour around a non-degenerate stable equilibrium. A real spring can stiffen or soften with deformation; the pendulum keeps the term $\sin\theta$; impacts, mechanical play and contacts introduce discontinuities. A simple, more general potential is

$$U(x)=\frac12kx^2+\alpha x^3+\beta x^4+\cdots.$$

The non-quadratic terms can make the period depend on the amplitude, generate harmonics and modify the response at resonance.

::: errore Linearising does not mean ignoring the physics
Linearisation is a controlled choice: an equilibrium is identified, the range of displacements is specified and the predictions are compared with data or error estimates. Using the harmonic model without stating these conditions turns a useful approximation into an unjustified claim.
:::

::: approfondimento Case study: Suspensions and measuring instruments
A suspension must support the load, maintain contact with the ground and limit the accelerations transmitted. An accelerometer, instead, uses the relative motion of a proof mass to reconstruct the acceleration of the casing. In both cases mass, stiffness and damping appear, but the physical input is often the motion of the base, and no force is applied directly to the mass. The same differential equation can therefore have different response functions and design criteria.
:::

::: approfondimento Case study: Microscopic vibrations
Near a stable configuration, small variations of the atomic distances can be described to a first approximation as coupled oscillations. In solids this idea leads to the vibration modes of the lattice; in molecules, to characteristic frequencies that can be observed by spectroscopy. In quantum mechanics the harmonic oscillator has discrete energy levels. The connection shows the reach of the model, but the classical mechanics developed here exhausts neither real bonds nor quantisation.
:::

## Approximations, Taylor series and linearisation {#s-0-29}

A useful model need not always be exact: it must have a controlled error in the region of interest. If a function has enough derivatives near $a$, the **Taylor polynomial** of order $n$ gives

$$f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x-a)^k+R_n(x),$$

where the remainder $R_n(x)$ quantifies the error. Under suitable assumptions of regularity, the Lagrange remainder has the form

$$R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1},$$

with $\xi$ between $a$ and $x$. Only for analytic functions, and only within the radius of convergence, does the infinite series of Taylor polynomials coincide with the function. The existence of derivatives of every order, by itself, is not enough.

The first order,

$$f(x)\simeq f(a)+f'(a)(x-a),$$

is the linearisation by means of the tangent.

For $|x|\ll1$,

$$e^x\simeq1+x+\frac{x^2}{2},
\qquad
\ln(1+x)\simeq x-\frac{x^2}{2},$$

$$(1+x)^\alpha\simeq1+\alpha x,
\qquad
\frac1{1-x}\simeq1+x+x^2.$$

The symbol $\ll$ indicates that the parameter is small compared with one, but the precision required must be stated. A term that is negligible in a qualitative calculation can be important in a precision measurement.

The hyperbolic functions,

$$\sinh x=\frac{e^x-e^{-x}}2,
\qquad
\cosh x=\frac{e^x+e^{-x}}2,$$

satisfy $\cosh^2x-\sinh^2x=1$. They appear in the solutions of some differential equations, in the shape of a hanging chain and in the Lorentz transformations written by means of the rapidity. For $|x|\ll1$, $\sinh x\simeq x$ and $\cosh x\simeq1+x^2/2$.

Approximations also show how a more general theory contains a limiting theory. The relativistic factor

$$\gamma=\frac1{\sqrt{1-v^2/c^2}}$$

for $v\ll c$ becomes

$$\gamma\simeq1+\frac12\frac{v^2}{c^2}.$$

This expansion shows one of the ways in which relativistic expressions reduce to the corresponding classical approximations when $v/c\ll1$. Deriving the whole of Newtonian mechanics as a limit of relativity also requires a comparison between momentum, energy and laws of motion.

::: approfondimento Differential equations and fields
Many physical laws specify a rate of change or a second derivative instead of the quantity sought. The initial conditions select a solution, while gradient, divergence and curl describe local properties of fields.
:::

## Differential equations and initial conditions {#s-0-30}

A physical law often expresses a relation between a quantity and its derivatives. An equation of this kind is a **differential equation**. Newton’s second law,

$$m\frac{\dd^2x}{\dd t^2}=F(x,\dot x,t),$$

does not directly give $x(t)$: it establishes how the velocity changes and, in one-dimensional motion, how the concavity of the position-time graph evolves. The second derivative is the acceleration; it must not be confused with the geometric curvature of a trajectory in space.

The equation

$$\frac{\dd y}{\dd t}=ky$$

states that the rate of change is proportional to the quantity present. Separating the variables,

$$\frac{\dd y}{y}=k\dd t,$$

and integrating,

$$\ln|y|=kt+C,
\qquad
y(t)=Ae^{kt}.$$

The initial condition $y(0)=y_0$ determines $A=y_0$. Without initial conditions, the differential equation describes a family of possible evolutions.

The ideal harmonic oscillator satisfies

$$\frac{\dd^2x}{\dd t^2}+\omega^2x=0.$$

The general solution is

$$x(t)=A\cos\omega t+B\sin\omega t
=C\cos(\omega t+\phi).$$

Amplitude and phase depend on the initial conditions. This equation appears in springs, pendulums for small angles, LC circuits, molecular vibrations and waves.

Not all differential equations have an elementary solution. In that case numerical methods are used. Euler’s method translates

$$\frac{\dd y}{\dd t}=f(t,y)$$

into the discrete step

$$y_{n+1}=y_n+f(t_n,y_n)\Delta t.$$

The method is intuitive but can accumulate error and become unstable; more advanced methods, such as Runge–Kutta, improve the accuracy.

## Complex numbers: amplitude and phase in a single object {#s-0-34}

::: storia From quantities thought impossible to a physical tool
Roots of negative numbers appeared in the Renaissance procedures for cubic equations before it was clear how to interpret them. Cardano met them in his calculations and Bombelli organised their algebraic rules. Between the eighteenth and nineteenth centuries, the geometric representation in the plane and Euler’s formula showed that complex numbers unify rotations, oscillations and exponential functions. Their entry into physics was far more than a formal ornament: they make it possible to hold amplitude and phase together.  [6, 7](#fonti)
:::

A complex number has the form

$$z=a+ib,
\qquad i^2=-1.$$

The real part is $a$, the imaginary part is $b$. In the complex plane, $z$ is represented by the point $(a,b)$. The modulus and the argument are

$$|z|=\sqrt{a^2+b^2},
\qquad
\phi=\operatorname{atan2}(b,a).$$

The conjugate is $z^*=a-ib$ and satisfies

$$zz^*=|z|^2.$$

Euler’s formula

$$e^{i\phi}=\cos\phi+i\sin\phi$$

allows us to write

$$z=|z|e^{i\phi}.$$

The Cartesian form is convenient for sums and differences; the polar form is convenient for products, ratios and powers:

$$(r_1e^{i\phi_1})(r_2e^{i\phi_2})=r_1r_2e^{i(\phi_1+\phi_2)}.$$

In electrical engineering complex numbers represent sinusoidal oscillations with amplitude and phase. In quantum mechanics the wave function is in general complex. In the position representation, $|\psi(x,t)|^2$ is a probability density: the probability of finding the particle in an interval is obtained by integrating it over the interval. A common global phase does not modify the probabilities, while the relative phases between components determine interference phenomena.

## Case studies and experimental activities {#casi}

### Experimental activity: Period of a mass connected to a spring {#attivita-sperimentale-periodo-di-una-massa-collegata-a-una-m}

**Aim.**  to verify the dependence $T^2=4\pi^2m/k$ and to estimate the spring constant dynamically.

**Materials or data.**  spring within its elastic limit, known masses, stable support, ruler and stopwatch or video.

**Procedure.**

1. Measure the static extension to check that the response is approximately linear.
2. Apply several masses without exceeding the safe load of the spring.
3. For each mass time at least ten oscillations of small amplitude.
4. Plot $T^2$ as a function of $m$ and derive $k$ from the slope $4\pi^2/k$.

**Check and discussion.**  compare the dynamic constant with the static one; discuss the mass of the spring, friction, amplitude and time uncertainty.

**Safety.**  secure the support, do not bring your face beneath the masses, use a lower stop and do not exceed the elastic limit.

### Experimental activity: Validity of the pendulum approximation {#attivita-sperimentale-validita-dell-approssimazione-del-pend}

**Aim.**  to measure how the period changes with the initial amplitude.

**Materials or data.**  pendulum, protractor, tape measure, stopwatch or video.

**Procedure.**

1. Keep the length fixed and measure the period for initial amplitudes of about $5^\circ$, $10^\circ$, $20^\circ$ and $30^\circ$.
2. Time several periods and repeat each measurement.
3. Normalise the periods with respect to the value obtained at the smallest amplitude.
4. Compare the data with the idea that $T\approx2\pi\sqrt{\ell/g}$ is a small-amplitude approximation.

**Check and discussion.**  separate the systematic variation with amplitude from the spread of the measurements; verify that the point of suspension stays fixed.

**Safety.**  use a light mass and keep the area of oscillation clear.

### Experimental activity: Resonance curve of a forced oscillator {#attivita-sperimentale-curva-di-risonanza-di-un-oscillatore-f}

**Aim.**  to measure amplitude and phase as the frequency of a periodic driving force varies.

**Materials or data.**  low-energy oscillator, adjustable exciter or simulation, position sensor or video.

**Procedure.**

1. First estimate the natural frequency with free oscillations of small amplitude.
2. Apply a weak driving force and wait for the transient to die out at each frequency.
3. Measure amplitude and phase delay at points below, near and above resonance.
4. Repeat with two levels of damping and compare the height and width of the curve.

**Check and discussion.**  keep the amplitude of the force constant, and do not rely on the nominal setting of the exciter alone; distinguish the steady response from the transient.

**Safety.**  limit amplitude and acceleration, stop the test if impacts, loosening or permanent deformations appear.

## Annotated list of formulas {#formulario}

The following relations use displacements measured from equilibrium. The pendulum formulas require small angles in radians; those for damping and forcing assume constant coefficients, a linear dissipative force and, for the steady response given, a harmonic force applied directly. The wave formulas require linear media and the stated boundary conditions.

::: legge Kinematic description
$$x=A\cos(\omega t+\varphi),
\quad
v=-A\omega\sin(\omega t+\varphi),
\quad
a=-\omega^2x,$$

$$T=\frac{2\pi}{\omega},
\qquad
f=\frac1T.$$
:::

::: legge Ideal oscillators
$$\omega_0=\sqrt{\frac{k}{m}},
\qquad
T_{\mathrm{spring}}=2\pi\sqrt{\frac{m}{k}},$$

$$T_{\mathrm{pendulum}}\approx2\pi\sqrt{\frac{\ell}{g}},
\qquad
T_{\mathrm{physical}}=2\pi\sqrt{\frac{I}{mgd}},
\qquad
T_{\mathrm{torsion}}=2\pi\sqrt{\frac{I}{\kappa}}.$$
:::

::: legge Energy
$$E=\frac12mv^2+\frac12kx^2=\frac12kA^2,
\qquad
v=\pm\omega_0\sqrt{A^2-x^2}.$$
:::

::: legge Damping and forcing
$$m\ddot x+b\dot x+kx=0,
\qquad
\gamma=\frac{b}{2m},
\qquad
\omega_d=\sqrt{\omega_0^2-\gamma^2},$$

$$A(\omega)=\frac{F_0}{\sqrt{(k-m\omega^2)^2+(b\omega)^2}},
\qquad
\delta=\operatorname{atan2}(b\omega,k-m\omega^2),
\qquad 0\leq\delta\leq\pi.$$

For the maximum of the displacement amplitude,

$$\omega_A=\sqrt{\omega_0^2-2\gamma^2},
\qquad \gamma<\frac{\omega_0}{\sqrt2}.$$
:::

::: legge Travelling waves and stretched string
$$y=A\cos(kx-\omega t+\varphi),
\qquad
k=\frac{2\pi}{\lambda},
\qquad
v=\frac{\omega}{k}=\lambda f.$$

$$\frac{\partial^2y}{\partial t^2}=v^2\frac{\partial^2y}{\partial x^2},
\qquad
v_{\mathrm{string}}=\sqrt{\frac{\mathcal T}{\mu}},
\qquad
\overline P=\frac12\mu v\omega^2A^2.$$
:::

::: legge Standing waves and resonances
$$y=2A\sin(kx)\cos(\omega t).$$

String fixed at both ends or pipe open at both ends:

$$f_n=\frac{nv}{2L},
\qquad n=1,2,3,\ldots$$

Pipe closed at one end:

$$f_n=\frac{nv}{4L},
\qquad n=1,3,5,\ldots$$
:::

::: legge Sound
$$v=\sqrt{\frac{B}{\rho}},
\qquad
I=\frac{P}{A},
\qquad
I_{\mathrm{isotropic}}=\frac{P_s}{4\pi r^2},$$

$$\beta=(10\,\mathrm{dB})\log_{10}\!\left(\frac{I}{I_0}\right),
\qquad I_0=10^{-12}\un{W/m^2},$$

$$f'=f\frac{v\pm v_D}{v\mp v_S}.$$

In the acoustic Doppler effect velocities are measured with respect to the medium; choose the signs so that an approach increases the detected frequency.
:::

## Glossary {#glossario}

- **Amplitude**: Maximum absolute value of the displacement from the equilibrium position in an oscillatory motion.
- **Beat**: Periodic variation of the amplitude resulting from the superposition of oscillations with nearby frequencies; the beat frequency is the absolute value of their difference.
- **Phase**: Dimensionless quantity that identifies the state of an oscillation within the cycle; it depends on the choice of the origin of time.
- **Frequency**: Number of complete cycles per unit time; it is measured in hertz and is the inverse of the period.
- **Simple harmonic motion**: Oscillatory motion described by a sinusoid and characterised by the relation $a=-\omega^2x$.
- **Complex number**: Number of the form $a+ib$, with $i^2=-1$, which can be represented by means of modulus and phase.
- **Oscillator**: System able to evolve repeatedly around an equilibrium configuration. An oscillator is not necessarily harmonic.
- **Period**: Smallest positive interval after which a periodic motion repeats in the same state.
- **Angular frequency**: Quantity $\omega=2\pi f$, measured in radians per second.
- **Resonance**: Enhanced response of a forced system when the driving frequency falls near a characteristic frequency; amplitude and width depend on the damping and on the type of response observed.
- **Damping**: Reduction of the amplitude due to dissipation or transfer of energy; the linear viscous model uses a force proportional and opposite to the velocity.
- **Taylor series**: Local expansion of a function in powers of the distance from a point, built with its derivatives.

## Exercises {#esercizi}

The exercises follow those of the course book. Every solution is hidden until you open it: first try to set up the problem on your own.

### Periodicity, phase and harmonic motion {#periodicita-fase-e-moto-armonico}

::: esercizio Period from a sequence of oscillations [base]
A system makes 12 complete oscillations in $9.6\un{s}$. Determine period, frequency and angular frequency.

![](fig/physics-16-03.svg "306x93")
>>> soluzione
**Period.**  $T=9.6/12=0.80\un{s}$.

**Frequency.**  $f=1/T=1.25\un{Hz}$.

**Angular frequency.**  $\omega=2\pi f\approx7.85\un{rad/s}$.
:::

::: esercizio Reading amplitude and initial phase [avanzato]
For $x(t)=0.060\cos(4.0t+\pi/3)$, with $x$ in metres and $t$ in seconds, find the amplitude, the period, the frequency and the initial position and velocity.

![](fig/physics-16-04.svg "275x132")
>>> soluzione
**Parameters.**  $A=0.060\un{m}$ and $\omega=4.0\un{rad/s}$.

**Characteristic time.**  $T=2\pi/4=1.57\un{s}$ and $f=\omega/(2\pi)\approx0.637\un{Hz}$.

**Initial conditions.**  $x_0=A\cos(\pi/3)=0.030\un{m}$ and $v_0=-A\omega\sin(\pi/3)\approx-0.208\un{m/s}$.
:::

::: esercizio Phase advance [base]
An oscillator has frequency $2.0\un{Hz}$. By how much does the phase advance in $0.35\un{s}$? Express the result in radians and degrees.

![](fig/physics-16-05.svg "167x114")
>>> soluzione
**Angular frequency.**  $\omega=2\pi f=4\pi\,\mathrm{rad/s}$.

**Phase.**  $\Delta\varphi=\omega\Delta t=4\pi(0.35)=1.4\pi\,\mathrm{rad}$.

**Conversion.**  $1.4\pi\,\mathrm{rad}=252^\circ$.
:::

::: esercizio Initial conditions at equilibrium [medio]
A point particle passes through equilibrium at the instant $t=0$ with positive velocity $0.24\un{m/s}$. The angular frequency is $6.0\un{rad/s}$. Write an equation of motion and determine the amplitude.

![](fig/physics-16-06.svg "253x60")
>>> soluzione
**Choice of the phase.**  An immediate form is $x(t)=A\sin(\omega t)$, because $x(0)=0$ and $v(0)=A\omega>0$.

**Amplitude.**  $A=v_0/\omega=0.24/6=0.040\un{m}$.

**Equation of motion.**  $x(t)=0.040\sin(6t)\,\mathrm{m}$.
:::

::: esercizio Equilibrium crossings [medio]
For $x(t)=A\cos(\pi t)$ determine the first four non-negative instants at which the body crosses equilibrium and indicate the sense of the motion.

![](fig/physics-16-07.svg "281x116")
>>> soluzione
**Zeros.**  $\cos(\pi t)=0$ when $\pi t=\pi/2+n\pi$, so $t=0.5+n$.

**First instants.**  $0.5\un{s}$, $1.5\un{s}$, $2.5\un{s}$ and $3.5\un{s}$.

**Sense.**  From $v=-A\pi\sin(\pi t)$: the sense is negative at $0.5$ and $2.5$ s, positive at $1.5$ and $3.5$ s.
:::

::: esercizio Maximum velocity and acceleration [medio]
An oscillator has amplitude $8.0\un{cm}$ and angular frequency $5.0\un{rad/s}$. Calculate the maximum velocity and acceleration.

![](fig/physics-16-08.svg "233x71")
>>> soluzione
**Speed.**  $v_{\max}=A\omega=(0.080)(5.0)=0.40\un{m/s}$.

**Acceleration.**  $a_{\max}=A\omega^2=(0.080)(25)=2.0\un{m/s^2}$.

**Positions.**  $v_{\max}$ occurs at equilibrium; $a_{\max}$, in magnitude, at the turning points.
:::

::: esercizio Projection of a circular motion [medio]
A point travels round a circle of radius $0.12\un{m}$ with period $1.5\un{s}$. Determine the angular frequency and the maximum velocity of its projection onto a diameter.

![](fig/physics-16-09.svg "247x121")
>>> soluzione
**Angular frequency.**  $\omega=2\pi/T=2\pi/1.5\approx4.19\un{rad/s}$.

**Amplitude.**  The projection has an amplitude equal to the radius: $A=0.12\un{m}$.

**Maximum velocity.**  $v_{\max}=A\omega\approx(0.12)(4.19)=0.503\un{m/s}$.
:::

::: esercizio Average speed over a period [medio]
A harmonic oscillator has amplitude $5.0\un{cm}$ and period $2.0\un{s}$. Calculate the average velocity and the average speed over a complete period.

![](fig/physics-16-10.svg "233x83")
>>> soluzione
**Average velocity.**  After one period the displacement is zero, so $\bar v=0$.

**Distance.**  In one cycle the point covers $4A=0.20\un{m}$.

**Average speed.**  $\bar s/T=0.20/2.0=0.10\un{m/s}$.
:::

### Mass–spring oscillator {#oscillatore-massa-molla}

::: esercizio Spring constant from a static test [base]
A force of $4.0\un{N}$ stretches a spring by $2.0\un{cm}$. Determine the spring constant in the linear regime.

![](fig/physics-16-11.svg "75x159")
>>> soluzione
**Model.**  In the linear regime $F=k\Delta\ell$.

**Conversion.**  $\Delta\ell=0.020\un{m}$.

**Result.**  $k=4.0/0.020=200\un{N/m}$.
:::

::: esercizio Period of a mass on a spring [medio]
A mass of $0.50\un{kg}$ is connected to a spring of constant $200\un{N/m}$. Calculate the angular frequency and the period.

![](fig/physics-16-12.svg "234x73")
>>> soluzione
**Angular frequency.**  $\omega_0=\sqrt{k/m}=\sqrt{200/0.50}=20\un{rad/s}$.

**Period.**  $T=2\pi/\omega_0=2\pi/20\approx0.314\un{s}$.

**Check.**  A stiff spring and a moderate mass produce a period of less than one second.
:::

::: esercizio Unknown mass from the period [medio]
A spring with $k=50\un{N/m}$ oscillates with period $0.80\un{s}$. Neglecting the mass of the spring, determine the mass connected to it.

![](fig/physics-16-13.svg "156x86")
>>> soluzione
**Relation.**  $T=2\pi\sqrt{m/k}$ implies $m=k(T/2\pi)^2$.

**Calculation.**  $m=50(0.80/2\pi)^2\approx0.811\un{kg}$.

**Figures.**  The result should be expressed with two or three significant figures, consistently with the data.
:::

::: esercizio Vertical spring: equilibrium and period [medio]
A mass of $0.30\un{kg}$ hangs from a spring with $k=120\un{N/m}$. Calculate the static extension and the period of the small oscillations.

![](fig/physics-16-14.svg "100x146")
>>> soluzione
**Equilibrium.**  $ky_0=mg$, so $y_0=mg/k=(0.30)(9.81)/120\approx0.0245\un{m}$.

**Angular frequency.**  $\omega_0=\sqrt{k/m}=\sqrt{120/0.30}=20\un{rad/s}$.

**Period.**  $T=2\pi/20\approx0.314\un{s}$. Gravity shifts the equilibrium but does not change the ideal period.
:::

::: esercizio Two springs in parallel [base]
A mass of $0.50\un{kg}$ is connected to two parallel springs with $k_1=80\un{N/m}$ and $k_2=120\un{N/m}$. Determine the period.

![](fig/physics-16-15.svg "135x77")
>>> soluzione
**Equivalent.**  In parallel $k_{eq}=k_1+k_2=200\un{N/m}$.

**Period.**  $T=2\pi\sqrt{m/k_{eq}}=2\pi\sqrt{0.50/200}$.

**Result.**  $T\approx0.314\un{s}$.
:::

::: esercizio Two springs in series [base]
A mass of $0.60\un{kg}$ is connected to two springs in series with $k_1=100\un{N/m}$ and $k_2=300\un{N/m}$. Calculate the equivalent constant and the period.

![](fig/physics-16-16.svg "166x47")
>>> soluzione
**Equivalent.**  $k_{eq}=k_1k_2/(k_1+k_2)=100\cdot300/400=75\un{N/m}$.

**Period.**  $T=2\pi\sqrt{0.60/75}$.

**Result.**  $T\approx0.562\un{s}$.
:::

::: esercizio Cutting a uniform spring [medio]
A uniform spring is cut into two equal halves. Explain how the spring constant of each half changes, and the period of the same mass connected to one half.

![](fig/physics-16-17.svg "173x98")
>>> soluzione
**Stiffness.**  For a uniform spring $k$ is inversely proportional to the length. Halving the length gives $k'=2k$.

**Period.**  $T'=2\pi\sqrt{m/(2k)}=T/\sqrt2$.

**Interpretation.**  A shorter portion deforms less under the same force and is therefore stiffer.
:::

::: esercizio Release from an assigned deformation [medio]
A mass of $0.20\un{kg}$ connected to a spring with $k=80\un{N/m}$ is moved $5.0\un{cm}$ from equilibrium and released from rest. Determine the amplitude, the energy and the maximum velocity.

![](fig/physics-16-18.svg "154x122")
>>> soluzione
**Amplitude.**  Release from rest takes place at a turning point, so $A=0.050\un{m}$.

**Energy.**  $E=\tfrac12kA^2=\tfrac12(80)(0.050)^2=0.100\un{J}$.

**Maximum velocity.**  $v_{max}=A\sqrt{k/m}=0.050\sqrt{80/0.20}=1.00\un{m/s}$.
:::

### Energy and phase space {#energia-e-spazio-delle-fasi}

::: esercizio Energy from the amplitude [base]
A mass oscillates on a spring with $k=150\un{N/m}$ and amplitude $4.0\un{cm}$. Calculate the mechanical energy.

![](fig/physics-16-19.svg "233x78")
>>> soluzione
**Relation.**  At the turning points $E=\tfrac12kA^2$.

**Calculation.**  $E=\tfrac12(150)(0.040)^2$.

**Result.**  $E=0.120\un{J}$.
:::

::: esercizio Where kinetic and potential energy are equal [base]
In a harmonic oscillator of amplitude $A$, determine the positions at which $K=U$.

![](fig/physics-16-20.svg "233x76")
>>> soluzione
**Energies.**  $U=\tfrac12kx^2$ and $E=\tfrac12kA^2$, so $K=E-U$.

**Equality.**  $U=K=E/2$ implies $\tfrac12kx^2=\tfrac14kA^2$.

**Positions.**  $|x|=A/\sqrt2$, so $x=\pm A/\sqrt2$.
:::

::: esercizio Velocity at an assigned position [medio]
A mass of $0.25\un{kg}$ oscillates with $k=100\un{N/m}$ and amplitude $5.0\un{cm}$. Calculate the magnitude of the velocity when $|x|=3.0\un{cm}$.

![](fig/physics-16-21.svg "233x68")
>>> soluzione
**Angular frequency.**  $\omega_0=\sqrt{k/m}=\sqrt{100/0.25}=20\un{rad/s}$.

**Energy.**  $v=\omega_0\sqrt{A^2-x^2}$.

**Result.**  $v=20\sqrt{0.050^2-0.030^2}=0.80\un{m/s}$.
:::

::: esercizio Reading a phase portrait [medio]
An orbit in the $(x,v)$ space crosses the position axis at $\pm6.0\un{cm}$ and the velocity axis at $\pm0.30\un{m/s}$. Determine the amplitude and the angular frequency.

![](fig/physics-16-22.svg "233x165")
>>> soluzione
**Amplitude.**  The horizontal intercept is $A=0.060\un{m}$.

**Maximum velocity.**  The vertical intercept is $v_{max}=0.30\un{m/s}$.

**Angular frequency.**  $\omega_0=v_{max}/A=0.30/0.060=5.0\un{rad/s}$.
:::

::: esercizio Amplitude from the maximum kinetic energy [medio]
A mass of $0.40\un{kg}$ reaches a maximum velocity of $0.50\un{m/s}$ on a spring with $k=40\un{N/m}$. Find the energy and the amplitude.

![](fig/physics-16-23.svg "233x69")
>>> soluzione
**Energy.**  At equilibrium $E=K_{max}=\tfrac12mv_{max}^2=\tfrac12(0.40)(0.50)^2=0.050\un{J}$.

**Amplitude.**  $E=\tfrac12kA^2$, so $A=\sqrt{2E/k}$.

**Result.**  $A=\sqrt{0.10/40}=0.050\un{m}$.
:::

::: esercizio Time from the maximum to half amplitude [medio]
An oscillator starts from $x=A$ with zero velocity and has period $1.20\un{s}$. How long does it take to reach $x=A/2$ for the first time?

![](fig/physics-16-24.svg "267x123")
>>> soluzione
**Equation of motion.**  With the maximum at $t=0$, $x=A\cos\omega t$.

**Phase.**  $x=A/2$ implies $\cos\omega t=1/2$, so $\omega t=\pi/3$ at the first passage.

**Time.**  Since $\omega=2\pi/T$, $t=T/6=0.200\un{s}$.
:::

::: esercizio From potential energy to force [medio]
The potential energy of a system is $U(x)=\tfrac12kx^2$. Derive the force and discuss the stability of the equilibrium $x=0$.

![](fig/physics-16-25.svg "233x133")
>>> soluzione
**Derivative.**  $F=-\dd U/\dd x=-kx$.

**Sense.**  For $x>0$ the force is negative; for $x<0$ it is positive. In both cases it points towards the origin.

**Stability.**  $U$ has a minimum at $x=0$, so the equilibrium is stable in the model.
:::

::: esercizio A weakly anharmonic potential [avanzato]
A system has $U(x)=\tfrac12kx^2+\beta x^4$ with $\beta>0$. Explain how the force changes and why the period may depend on the amplitude.

![](fig/physics-16-26.svg "233x91")
>>> soluzione
**Force.**  $F=-\dd U/\dd x=-kx-4\beta x^3$.

**Interpretation.**  The cubic term in the force grows more rapidly than the linear term and makes the restoring force stronger at large amplitudes.

**Period.**  The equation no longer has the form $\ddot x+\omega_0^2x=0$ with constant angular frequency; the period may therefore depend on the amplitude.
:::

### Pendulums and angular oscillations {#pendoli-e-oscillazioni-angolari}

::: esercizio Period of a one-metre pendulum [base]
Calculate the period of a simple pendulum of length $1.00\un{m}$ for small oscillations, using $g=9.81\un{m/s^2}$.

![](fig/physics-16-27.svg "55x96")
>>> soluzione
**Formula.**  $T=2\pi\sqrt{\ell/g}$.

**Calculation.**  $T=2\pi\sqrt{1.00/9.81}\approx2.006\un{s}$.

**Validity.**  The result holds for sufficiently small angular amplitudes and negligible friction.
:::

::: esercizio Length of a one-second pendulum [base]
What length must a simple pendulum have for the full period to be $1.00\un{s}$?

![](fig/physics-16-28.svg "135x78")
>>> soluzione
**Reversal.**  $\ell=g(T/2\pi)^2$.

**Calculation.**  $\ell=9.81(1.00/2\pi)^2\approx0.248\un{m}$.

**Note.**  The so-called seconds pendulum has instead a half-period of one second and a period of two seconds.
:::

::: esercizio Measuring $g$ with the pendulum [medio]
A pendulum $0.80\un{m}$ long has a measured period of $1.80\un{s}$. Estimate $g$.

![](fig/physics-16-29.svg "180x83")
>>> soluzione
**Relation.**  $g=4\pi^2\ell/T^2$.

**Calculation.**  $g=4\pi^2(0.80)/(1.80)^2\approx9.75\un{m/s^2}$.

**Assessment.**  The deviation from $9.81\un{m/s^2}$ is compatible with an ordinary classroom measurement.
:::

::: esercizio Error in the restoring term at ten degrees [avanzato]
Assess the relative error made by replacing $\sin\theta$ with $\theta$ for $\theta=10^\circ$.

![](fig/physics-16-30.svg "161x125")
>>> soluzione
**Radians.**  $10^\circ=0.17453\,\mathrm{rad}$ and $\sin10^\circ=0.17365$.

**Relative error.**  $(\theta-\sin\theta)/\theta\approx0.00507$.

**Percentage.**  The deviation in replacing $\sin\theta$ with $\theta$ is about $0.51\%$. It is not the error in the period: the first relative correction to the period is about $\theta_0^2/16\approx0.19\%$.
:::

::: esercizio Maximum velocity from an angular amplitude [medio]
A pendulum of length $0.75\un{m}$ is released from rest at $8.0^\circ$. Neglecting friction, calculate the velocity at the lowest point using the exact energy balance.

![](fig/physics-16-31.svg "107x102")
>>> soluzione
**Height difference.**  $h=\ell(1-\cos\theta_0)$.

**Energy.**  $\tfrac12mv^2=mg\ell(1-\cos\theta_0)$, so $v=\sqrt{2g\ell(1-\cos\theta_0)}$.

**Result.**  With $\theta_0=8.0^\circ$, $v\approx0.378\un{m/s}$.
:::

::: esercizio Physical pendulum made of a rod [medio]
A uniform rod of length $1.00\un{m}$ oscillates about a horizontal axis passing through one end. Calculate the period for small oscillations.

![](fig/physics-16-32.svg "65x101")
>>> soluzione
**Rotational data.**  For a rod about its end, $I=\tfrac13mL^2$ and $d=L/2$.

**Period.**  $T=2\pi\sqrt{I/(mgd)}=2\pi\sqrt{2L/(3g)}$.

**Result.**  For $L=1.00\un{m}$, $T\approx1.64\un{s}$.
:::

::: esercizio Torsional oscillator [base]
A disc with moment of inertia $0.025\un{kg\,m^2}$ hangs from a wire with torsion constant $0.20\un{N\,m/rad}$. Calculate the period.

![](fig/physics-16-33.svg "130x93")
>>> soluzione
**Formula.**  $T=2\pi\sqrt{I/\kappa}$.

**Calculation.**  $T=2\pi\sqrt{0.025/0.20}=2\pi\sqrt{0.125}$.

**Result.**  $T\approx2.22\un{s}$.
:::

::: esercizio Pendulum on the Moon [base]
Calculate the period of a simple pendulum $1.00\un{m}$ long on the Moon, where $g=1.62\un{m/s^2}$.

![](fig/physics-16-34.svg "119x138")
>>> soluzione
**Formula.**  $T=2\pi\sqrt{\ell/g_L}$.

**Calculation.**  $T=2\pi\sqrt{1.00/1.62}$.

**Result.**  $T\approx4.94\un{s}$, longer than on the Earth because gravity is weaker.
:::

### Damping and decay {#smorzamento-e-decadimento}

::: esercizio Decay of the amplitude [base]
The envelope of an underdamped oscillator is $A(t)=A_0e^{-\gamma t}$ with $\gamma=0.25\un{s^{-1}}$. What fraction of the initial amplitude remains after $4.0\un{s}$?

![](fig/physics-16-35.svg "274x123")
>>> soluzione
**Ratio.**  $A/A_0=e^{-\gamma t}=e^{-(0.25)(4.0)}=e^{-1}$.

**Value.**  $e^{-1}\approx0.368$.

**Interpretation.**  About $36.8\%$ of the initial amplitude remains.
:::

::: esercizio Halving time of the amplitude [base]
For an oscillator with $\gamma=0.18\un{s^{-1}}$ determine the time in which the amplitude halves.

![](fig/physics-16-36.svg "273x116")
>>> soluzione
**Equation.**  $e^{-\gamma t_{1/2}}=1/2$.

**Solution.**  $t_{1/2}=\ln2/\gamma$.

**Result.**  $t_{1/2}=0.693/0.18\approx3.85\un{s}$.
:::

::: esercizio Decay of the energy [base]
In the weakly damped regime the average energy decays as $E(t)=E_0e^{-2\gamma t}$. With $\gamma=0.20\un{s^{-1}}$, what fraction remains after $3.0\un{s}$?

![](fig/physics-16-37.svg "271x116")
>>> soluzione
**Ratio.**  $E/E_0=e^{-2\gamma t}=e^{-2(0.20)(3.0)}=e^{-1.2}$.

**Value.**  $e^{-1.2}\approx0.301$.

**Interpretation.**  About $30\%$ of the initial mechanical energy remains.
:::

::: esercizio Classifying three damping regimes [base]
For $\omega_0=5.0\un{rad/s}$ classify the cases $\gamma=2.0\un{s^{-1}}$, $\gamma=5.0\un{s^{-1}}$ and $\gamma=7.0\un{s^{-1}}$.

![](fig/physics-16-38.svg "318x78")
>>> soluzione
**Comparison.**  We compare $\gamma$ with $\omega_0$.

**Classification.**  $2<5$: underdamped; $5=5$: critical; $7>5$: overdamped.

**Motion.**  Only the first case keeps oscillations about equilibrium.
:::

::: esercizio Damped frequency [base]
An oscillator has $\omega_0=10\un{rad/s}$ and $\gamma=2.0\un{s^{-1}}$. Calculate the damped angular frequency and period.

![](fig/physics-16-39.svg "266x104")
>>> soluzione
**Angular frequency.**  $\omega_d=\sqrt{\omega_0^2-\gamma^2}=\sqrt{100-4}=9.80\un{rad/s}$.

**Period.**  $T_d=2\pi/\omega_d$.

**Result.**  $T_d\approx0.641\un{s}$.
:::

::: esercizio Quality factor [medio]
A weakly damped oscillator has $\omega_0=20\un{rad/s}$ and $\gamma=0.40\un{s^{-1}}$. Estimate $Q$.

![](fig/physics-16-40.svg "283x116")
>>> soluzione
**Formula.**  For weak damping $Q\approx\omega_0/(2\gamma)$.

**Calculation.**  $Q=20/(0.80)=25$.

**Interpretation.**  The high value indicates weak dissipation and a relatively narrow resonant response.
:::

::: esercizio Critical damping of a suspension [base]
A mass of $0.50\un{kg}$ is connected to a spring with $k=200\un{N/m}$. Determine the critical viscous coefficient $b_c$.

![](fig/physics-16-41.svg "141x78")
>>> soluzione
**Condition.**  Critical damping requires $b_c=2\sqrt{km}$.

**Calculation.**  $b_c=2\sqrt{(200)(0.50)}=2\sqrt{100}$.

**Result.**  $b_c=20\un{N\,s/m}$.
:::

::: esercizio Logarithmic decrement [base]
Two successive maxima of an underdamped oscillation are $10.0\un{cm}$ and $7.4\un{cm}$. The damped period is $0.80\un{s}$. Estimate the logarithmic decrement and $\gamma$.

![](fig/physics-16-42.svg "267x99")
>>> soluzione
**Decrement.**  $\delta=\ln(A_n/A_{n+1})=\ln(10.0/7.4)\approx0.301$.

**Relation.**  For successive maxima $\delta=\gamma T_d$.

**Result.**  $\gamma=0.301/0.80\approx0.376\un{s^{-1}}$.
:::

### Forcing and resonance {#forzamento-e-risonanza}

::: esercizio Identifying the parameters of a forced oscillator [avanzato]
For the equation $2\ddot x+6\dot x+50x=8\cos(4t)$ in SI units, identify $m$, $b$, $k$, $F_0$, $\omega$ and the undamped natural angular frequency.

![](fig/physics-16-43.svg "260x77")
>>> soluzione
**Comparison.**  With $m\ddot x+b\dot x+kx=F_0\cos\omega t$ we read $m=2\un{kg}$, $b=6\un{N\,s/m}$, $k=50\un{N/m}$, $F_0=8\un{N}$ and $\omega=4\un{rad/s}$.

**Natural.**  $\omega_0=\sqrt{k/m}=\sqrt{25}=5\un{rad/s}$.

**Note.**  The angular frequency of the steady response is that of the force, $\omega$, and differs from the natural angular frequency $\omega_0$; the ordinary frequency is $f=\omega/(2\pi)$.
:::

::: esercizio Amplitude of the steady response [base]
For $m=1.0\un{kg}$, $k=100\un{N/m}$, $b=4.0\un{N\,s/m}$, $F_0=10\un{N}$ and $\omega=8.0\un{rad/s}$ calculate the steady amplitude.

![](fig/physics-16-44.svg "283x116")
>>> soluzione
**Denominator.**  $\sqrt{(k-m\omega^2)^2+(b\omega)^2}=\sqrt{36^2+32^2}\approx48.17$.

**Amplitude.**  $A=F_0/48.17$.

**Result.**  $A\approx0.208\un{m}$.
:::

::: esercizio Low-frequency limit [base]
A slowly varying force of amplitude $5.0\un{N}$ acts on a spring with $k=100\un{N/m}$. Estimate the amplitude in the limit $\omega\to0$.

![](fig/physics-16-45.svg "283x110")
>>> soluzione
**Quasi-static.**  For $\omega\to0$, inertia and damping become negligible in the steady response.

**Amplitude.**  $A\approx F_0/k=5.0/100$.

**Result.**  $A\approx0.050\un{m}$.
:::

::: esercizio High-frequency limit [base]
For $m=2.0\un{kg}$, $F_0=10\un{N}$ and $\omega=20\un{rad/s}$ estimate the amplitude in the limit in which inertia dominates.

![](fig/physics-16-46.svg "283x110")
>>> soluzione
**Inertial domain.**  For a very high frequency, $|k-m\omega^2|\approx m\omega^2$.

**Estimate.**  $A\approx F_0/(m\omega^2)$.

**Result.**  $A\approx10/[2(20)^2]=0.0125\un{m}$.
:::

::: esercizio Phase at the natural angular frequency [medio]
Show that, for $b>0$, at the angular frequency $\omega=\omega_0=\sqrt{k/m}$ the steady response lags the force by $\pi/2$.

![](fig/physics-16-47.svg "266x110")
>>> soluzione
**Phase.**  $\tan\delta=b\omega/(k-m\omega^2)$.

**At the natural frequency.**  For $\omega^2=k/m$ the denominator vanishes while the numerator stays positive.

**Conclusion.**  The phase tends to $\delta=\pi/2$: the displacement lags by a quarter of a period.
:::

::: esercizio Angular frequency of the maximum amplitude [avanzato]
For $m=1.0\un{kg}$, $b=2.0\un{N\,s/m}$ and $k=100\un{N/m}$ calculate the angular frequency at which the amplitude is at its maximum in the linear model.

![](fig/physics-16-48.svg "283x116")
>>> soluzione
**Parameters.**  $\omega_0=\sqrt{k/m}=10\un{rad/s}$ and $\gamma=b/(2m)=1.0\un{s^{-1}}$.

**Condition.**  The maximum of the amplitude at a positive angular frequency exists only if $\gamma<\omega_0/\sqrt2$, a condition satisfied here.

**Displacement resonance.**  $\omega_A=\sqrt{\omega_0^2-2\gamma^2}$.

**Result.**  $\omega_A=\sqrt{100-2}\approx9.90\un{rad/s}$. The maximum of the average power, for the same excitation by a force, falls instead at $\omega_0$.
:::

::: esercizio Average power dissipated [medio]
A steady oscillator has $b=3.0\un{N\,s/m}$, $\omega=6.0\un{rad/s}$ and amplitude $4.0\un{cm}$. Calculate the average power dissipated.

![](fig/physics-16-49.svg "270x72")
>>> soluzione
**Formula.**  Since $P_{\mathrm{diss}}(t)=bv^2(t)\geq0$ and $\langle v^2\rangle=\tfrac12\omega^2A^2$, we have $\langle P\rangle=\tfrac12b\omega^2A^2$.

**Calculation.**  $\langle P\rangle=\tfrac12(3.0)(6.0)^2(0.040)^2$.

**Result.**  $\langle P\rangle=0.0864\un{W}$.
:::

::: esercizio Resonance and structural safety [avanzato]
A machine applies a periodic force to an elastic support. Indicate three physically distinct measures for reducing a resonant response and explain the principle of each.

![](fig/physics-16-50.svg "188x86")
>>> soluzione
**Detuning.**  Modifying mass or stiffness moves the natural frequency away from the driving frequency.

**Dissipation.**  Increasing the damping lowers and widens the amplitude peak.

**Driving force or isolation.**  Reduce the periodic force at the source or insert an isolation that limits the transfer. The choice depends on the operating frequencies and on the static constraints.
:::

### Beats, coupling and applications {#battimenti-accoppiamento-e-applicazioni}

::: esercizio Beat frequency [medio]
Two sources produce frequencies $5.0\un{Hz}$ and $5.4\un{Hz}$. Determine the beat frequency and the mean frequency of the rapid oscillation.

![](fig/physics-16-51.svg "299x70")
>>> soluzione
**Beat.**  $f_b=|f_2-f_1|=|5.4-5.0|=0.40\un{Hz}$.

**Carrier.**  $f_m=(f_1+f_2)/2=5.20\un{Hz}$.

**Interpretation.**  The amplitude rises and falls $0.40$ times per second while the rapid oscillation takes place at around $5.20$ Hz.
:::

::: esercizio Period of the beats [base]
For the frequencies of the previous problem determine the interval between two successive maxima of the envelope.

![](fig/physics-16-52.svg "299x106")
>>> soluzione
**Relation.**  $T_b=1/f_b$.

**Calculation.**  $T_b=1/0.40$.

**Result.**  $T_b=2.5\un{s}$.
:::

::: esercizio Two masses: in-phase and antiphase modes [medio]
Two equal masses $m=1.0\un{kg}$ are connected to the walls by springs $k=100\un{N/m}$ and to each other by a spring $k_c=20\un{N/m}$. Calculate the angular frequencies of the two normal modes.

![](fig/physics-16-53.svg "235x64")
>>> soluzione
**In phase.**  The central spring is not deformed: $\omega_1=\sqrt{k/m}=\sqrt{100}=10.0\un{rad/s}$.

**Antiphase.**  The effective stiffness is $k+2k_c=140\,\mathrm{N/m}$.

**Result.**  $\omega_2=\sqrt{140/1.0}\approx11.8\un{rad/s}$.
:::

::: esercizio Energy transfer between two pendulums [avanzato]
Two almost identical pendulums are weakly coupled. Initially only the first is oscillating. Describe qualitatively how the amplitudes evolve.

![](fig/physics-16-54.svg "205x90")
>>> soluzione
**Decomposition.**  The initial state is a combination of the in-phase and antiphase modes.

**Evolution.**  Since the two modes have slightly different frequencies, their relative phase changes slowly.

**Remark.**  The amplitude of the first decreases while that of the second grows; then the transfer is reversed. With dissipation, the total energy falls over time.
:::

::: esercizio Recurrence from two modes [base]
A linear system has two modes of frequency $2.0\un{Hz}$ and $3.0\un{Hz}$. What is the shortest interval after which their relative phases become equal again?

![](fig/physics-16-55.svg "266x115")
>>> soluzione
**Relative phase.**  The frequency difference is $\Delta f=1.0\un{Hz}$.

**Recurrence.**  The relative phase accumulates one cycle in $1/\Delta f$.

**Result.**  The shortest interval is $1.0\un{s}$.
:::

::: esercizio Bandwidth and quality factor [base]
A resonator has central frequency $10.0\un{Hz}$ and quality factor $Q=20$. Estimate the half-power bandwidth in the weakly damped regime.

![](fig/physics-16-56.svg "275x118")
>>> soluzione
**Relation.**  For a weakly damped resonator $Q\approx f_0/\Delta f$.

**Calculation.**  $\Delta f=f_0/Q=10.0/20$.

**Result.**  $\Delta f\approx0.50\un{Hz}$.
:::

::: esercizio Designing a simplified suspension [avanzato]
A suspension must bring a mass back to equilibrium rapidly without prolonged oscillations. Which damping regime is a good starting point and which real compromises must be considered?

![](fig/physics-16-57.svg "141x93")
>>> soluzione
**Model.**  Critical damping is a good starting point because, for the usual initial conditions and settling criteria, it leads rapidly within a tolerance band without an oscillating response. Equilibrium is in any case reached asymptotically.

**Compromises.**  High damping can transmit forces and worsen the isolation at high frequencies; low damping increases oscillations and settling times.

**Reality.**  Available travel, variable load, non-linearity, temperature and road frequencies require tests and more complete models.
:::

### Approximations, Taylor series and linearisation {#approssimazioni-serie-di-taylor-e-linearizzazione}

::: esercizio Low-velocity relativistic approximation [avanzato]
Compare the exact value of $\gamma$ with the approximation $1+\tfrac12\beta^2$, where $\beta=v/c$, for $\beta=0.10$ and $\beta=0.50$. Calculate the relative error.

![](fig/physics-16-58.svg "272x277")
>>> soluzione
**Case $\beta=0.10$.**

$$\gamma_{es}=\frac1{\sqrt{0.99}}=1.00504,
\qquad
\gamma_{app}=1+\frac12(0.10)^2=1.00500.$$

The relative error is about

$$\frac{|1.00500-1.00504|}{1.00504}=4.0\times10^{-5}=0.004\%.$$

**Case $\beta=0.50$.**

$$\gamma_{es}=\frac1{\sqrt{0.75}}=1.15470,
\qquad
\gamma_{app}=1.12500.$$

The relative error is about $2.57\%$.

**Interpretation.**  The quadratic approximation is excellent at $0.1c$, but at $0.5c$ the higher terms are no longer negligible.
:::

::: esercizio Linearising an indirect measurement [avanzato]
The frequency of an oscillator is $f(L)=\dfrac{1}{2\pi}\sqrt{g/L}$. Around $L_0=1.00\un{m}$, estimate the relative variation of $f$ produced by an increase $\Delta L=0.020\un{m}$ using linearisation. Compare it with the exact ratio.

![](fig/physics-16-59.svg "157x255")
>>> soluzione
**Power dependence.**  Since $f\propto L^{-1/2}$, for small variations

$$\frac{\Delta f}{f}\simeq-\frac12\frac{\Delta L}{L_0}.$$

**Linear estimate.**

$$\frac{\Delta f}{f}\simeq-\frac12\frac{0.020}{1.00}=-0.010.$$

The frequency decreases by about $1.0\%$.

**Exact ratio.**

$$\frac{f(L_0+\Delta L)}{f(L_0)}
=\sqrt{\frac{L_0}{L_0+\Delta L}}
=\frac1{\sqrt{1.02}}=0.99015.$$

The exact variation is $-0.985\%$, very close to the linear estimate.
:::

### Differential equations and initial conditions {#equazioni-differenziali-e-condizioni-iniziali}

::: esercizio Newton’s law of cooling [avanzato]
A body at $90\,{}^\circ\mathrm{C}$ is placed in a room at $20\,{}^\circ\mathrm{C}$. The model is

$$\frac{\dd T}{\dd t}=-k(T-20),$$

with $k=0.080\,\mathrm{min^{-1}}$. Determine $T(t)$ and the time needed to reach $40\,{}^\circ\mathrm{C}$.

![](fig/physics-16-60.svg "470x273")
>>> soluzione
**Difference variable.**  We set $\theta=T-20$. Then

$$\frac{\dd\theta}{\dd t}=-k\theta.$$

**Exponential solution.**

$$\theta(t)=\theta_0e^{-kt}.$$

Since $\theta_0=90-20=70\,\mathrm{°C}$,

$$T(t)=20+70e^{-0.080t}.$$

**Time for $40^\circ\mathrm C$.**

$$40=20+70e^{-0.080t}
\quad\Rightarrow\quad
\frac{20}{70}=e^{-0.080t}.$$

$$t=-\frac1{0.080}\ln\frac{2}{7}
=15.7\un{min}.$$

The temperature approaches that of the surroundings asymptotically and does not cross it in the ideal model.
:::

::: esercizio Harmonic oscillator and numerical step [avanzato]
An oscillator satisfies $x”+\omega^2x=0$, with $\omega=2\un{rad/s}$, $x(0)=1\un{m}$ and $v(0)=0$. Since the radian is dimensionless, $\omega^2$ has dimension $\mathrm{s^{-2}}$. Write the exact solution. Then carry out two steps of the Euler-Cromer method with $\Delta t=0.10\un{s}$:

$$v_{n+1}=v_n-\omega^2x_n\Delta t,
\qquad
x_{n+1}=x_n+v_{n+1}\Delta t.$$

![](fig/physics-16-61.svg "332x169")
>>> soluzione
**Exact solution.**  The equation is already in the form $x”+\omega^2x=0$, with $\omega=2\un{rad/s}$. The initial conditions give

$$x(t)=\cos(2t)\,\mathrm{m},
\qquad
v(t)=-2\sin(2t)\,\mathrm{m/s}.$$

**First step.**

$$v_1=0-\omega^2(1)(0.10)=-0.40\,\mathrm{m/s},$$

$$x_1=1+(-0.40)(0.10)=0.960\,\mathrm{m}.$$

**Second step.**

$$v_2=-0.40-\omega^2(0.960)(0.10)=-0.784\,\mathrm{m/s},$$

$$x_2=0.960+(-0.784)(0.10)=0.8816\,\mathrm{m}.$$

**Comparison.**  The exact solution at $t=0.20\,\mathrm{s}$ is $\cos0.4=0.9211\,\mathrm{m}$. The numerical step produces a visible error; reducing $\Delta t$ improves the estimate.
:::

### Complex numbers: amplitude and phase in a single object {#numeri-complessi-ampiezza-e-fase-in-un-solo-oggetto}

::: esercizio Sum of two oscillations with different phases [avanzato]
Two oscillations of the same frequency are represented by the phasors

$$z_1=3e^{i0},
\qquad
z_2=4e^{i\pi/2}.$$

Calculate the resultant phasor, its modulus and its phase.

![](fig/physics-16-62.svg "263x258")
>>> soluzione
**Cartesian form.**

$$z_1=3,
\qquad
z_2=4i.$$

**Sum.**

$$z=z_1+z_2=3+4i.$$

**Magnitude.**

$$|z|=\sqrt{3^2+4^2}=5.$$

**Phase.**

$$\phi=\arctan\frac43=53.1^\circ=0.927\,\mathrm{rad}.$$

The resultant can be written $z=5e^{i0.927}$.
:::

::: esercizio Quantum amplitude and probability [avanzato]
A two-component state is described by

$$\psi=\begin{pmatrix}1/\sqrt3\\ i\sqrt{2/3}\end{pmatrix}.$$

Verify the normalisation and calculate the probabilities associated with the two components. Also determine the inner product with

$$\phi=\begin{pmatrix}1/\sqrt2\\1/\sqrt2\end{pmatrix}.$$

![](fig/physics-16-63.svg "433x177")
>>> soluzione
**Normalisation.**  The total squared modulus is

$$\left|\frac1{\sqrt3}\right|^2+
\left|i\sqrt{\frac23}\right|^2
=\frac13+\frac23=1.$$

The state is normalised.

**Probability.**

$$P_1=\frac13,
\qquad
P_2=\frac23.$$

The phase $i$ does not change the modulus of the second component.

**Inner product.**  For complex vectors the first factor is conjugated:

$$\langle\phi|\psi\rangle
=\frac1{\sqrt2}\frac1{\sqrt3}
+\frac1{\sqrt2}i\sqrt{\frac23}
=\frac1{\sqrt6}+\frac{i}{\sqrt3}.$$

Its squared modulus is

$$|\langle\phi|\psi\rangle|^2
=\frac16+\frac13=\frac12.$$

If $|\phi\rangle$ represents one of the possible results of a projective measurement, this squared modulus is the probability of obtaining that result. The relative phase, invisible in the probabilities of the two original components, therefore enters the probabilities calculated in a different basis.
:::

### Summary problems: mathematical tools and vectors {#problemi-di-sintesi-strumenti-matematici-e-vettori}

::: esercizio Sum of two phasors [avanzato]
Two oscillations of the same frequency have phasors $3$ and $4e^{i60^\circ}$. Determine the amplitude and phase of the resultant phasor.
>>> soluzione
**Complex components.**  $Z=3+4(\cos60^\circ+i\sin60^\circ)=5+i3.46$.

**Polar form.**

$$|Z|=6.08,\qquad \phi=\arctan\frac{3.46}5=34.7^\circ.$$
:::

### Summary problems: oscillations, waves and sound {#problemi-di-sintesi-oscillazioni-onde-e-suono}

::: esercizio Mass–spring period [avanzato]
A mass of $0.6\un{kg}$ is connected to a spring of constant $150\un{N/m}$. Calculate the period and the frequency.
>>> soluzione
**Angular frequency.**  $\omega_0=\sqrt{k/m}=15.8\un{rad/s}$.

**Period and frequency.**  $T=2\pi/\omega_0=0.397\un{s}$, $f=1/T=2.52\un{Hz}$.
:::

::: esercizio Static extension and vertical period [avanzato]
A mass of $0.35\un{kg}$ hangs from a spring of constant $70\un{N/m}$. Calculate the equilibrium extension and the period of the small oscillations.
>>> soluzione
**Equilibrium.**  $x_e=mg/k=0.0491\un{m}$.

**Period.**  Gravity shifts the equilibrium but does not change the curvature: $T=2\pi\sqrt{m/k}=0.444\un{s}$.
:::

::: esercizio Amplitude from the total energy [avanzato]
An oscillator with $m=0.50\un{kg}$ and $k=200\un{N/m}$ has total energy $0.9\un{J}$. Calculate the amplitude and the maximum velocity.
>>> soluzione
**Turning points.**  $E=\tfrac12kA^2$, so $A=0.0949\un{m}$.

**Equilibrium.**  $E=\tfrac12mv_{max}^2$, so $v_{max}=1.90\un{m/s}$.
:::

::: esercizio Simple pendulum [avanzato]
Calculate the period of a simple pendulum $0.85\un{m}$ long for small oscillations.
>>> soluzione
**Formula.**  $T=2\pi\sqrt{L/g}=1.85\un{s}$.

**Domain.**  The result is independent of the mass and is approximate for small angles.
:::

::: esercizio Halving of the amplitude [avanzato]
The amplitude of a damped oscillator follows $A(t)=A_0e^{-\beta t}$ with $\beta=0.18\un{s^{-1}}$. Calculate the halving time of the amplitude and of the energy.
>>> soluzione
**Amplitude.**  $t_{1/2,A}=\ln2/\beta=3.85\un{s}$.

**Energy.**  Since $E\propto A^2$, $E=E_0e^{-2\beta t}$ and $t_{1/2,E}=\ln2/(2\beta)=1.93\un{s}$.
:::

::: esercizio Quality factor from a resonance curve [avanzato]
A resonance is centred at $500\un{Hz}$ and has a half-power width of $5\un{Hz}$. Calculate $Q$ and estimate the fraction of energy lost per cycle as $2\pi/Q$.
>>> soluzione
**Quality.**  $Q=f_0/\Delta f=100$.

**Loss per cycle.**  For weak damping $\Delta E/E\simeq2\pi/Q=0.0628$, about $6.28\%$.
:::

::: esercizio Beats between two tuning forks [avanzato]
Two tones have frequencies $440\un{Hz}$ and $444\un{Hz}$. Calculate the beat frequency and the mean carrier frequency.
>>> soluzione
**Beats.**  $f_b=|f_2-f_1|=4\un{Hz}$.

**Carrier.**  $f_m=(f_1+f_2)/2=442.0\un{Hz}$.
:::

::: esercizio Two coupled oscillators [avanzato]
Two identical masses $m=0.5\un{kg}$ are each connected to a wall by a spring $k=40\un{N/m}$ and to each other by a spring $k_c=10\un{N/m}$. Calculate the angular frequencies of the in-phase and antiphase modes.
>>> soluzione
**In-phase mode.**  The coupling spring is not deformed: $\omega_1=\sqrt{k/m}=8.94\un{rad/s}$.

**Antiphase mode.**  The effective stiffness is $k+2k_c$: $\omega_2=11.0\un{rad/s}$.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course book, the *Dispensa di fisica* (sections 0.29-0.30, 0.34, 5.1-5.8, 5.13 and materials from sections 0.22, 5.14, 5.16), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. G. Galilei, *Discorsi e dimostrazioni matematiche intorno a due nuove scienze*, Elsevier, Leiden, 1638; English translation by S. Drake, *Two New Sciences*, University of Wisconsin Press, Madison, 1974.
2. C. Huygens, *Horologium Oscillatorium sive de motu pendulorum*, Paris, 1673; English translation and commentary by R. J. Blackwell, *Christiaan Huygens’ The Pendulum Clock*, Iowa State University Press, Ames, 1986.
3. R. Hooke, *Lectures de Potentia Restitutiva, or of Spring Explaining the Power of Springing Bodies*, John Martyn, London, 1678.
4. H. von Helmholtz, *Die Lehre von den Tonempfindungen als physiologische Grundlage fuer die Theorie der Musik*, Vieweg, Braunschweig, 1863; English translation by A. J. Ellis, *On the Sensations of Tone*, Dover Publications, New York, 1954.
5. J. W. Strutt, Baron Rayleigh, *The Theory of Sound*, 2 vols., Macmillan, London, 1877–1878; 2nd edition, 1894–1896; Dover Publications reprint, New York, 1945.
6. G. Cardano, *Ars Magna*, Nuremberg, 1545; English translation by T. R. Witmer, Dover Publications, New York, 1993.
7. P. J. Nahin, *An Imaginary Tale: The Story of $\sqrt{-1}$*, Princeton University Press, Princeton, 1998.
