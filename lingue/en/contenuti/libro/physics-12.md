---
unit: physics-12
titolo: Gravitation
sottotitolo: From the universal law to field and potential
volume: Physics volume
fonte: Dispensa di fisica, sections 4.1-4.5, 4.11, 4.13 and materials from section 4.14
origine: dispensa
---
## Before you start {#apertura}

A probe moves away from a central mass and records an ever weaker gravitational field. The decrease follows the ratio between the distances: when the distance from the centre doubles, the field falls to a quarter. To predict it we need only the product of the gravitational constant and the mass of the source.

The chapter retraces the road from the ancient sky to universal gravitation, then treats Newton’s law, the gravitational field, mass and weight, spherical bodies, gravitational potential and energy, tides and the Roche limit, and finally the limits of Newtonian theory with the contribution of general relativity. [Orbits](unit:physics-13) are the subject of the next chapter.

## From the ancient sky to universal gravitation {#s-4-1}

The sky offers motions that are regular but not immediately simple. The Sun and the stars seem to rotate every day around the Earth; the planets slowly change position with respect to the stars and, over certain intervals, seem to reverse the sense of their motion. For centuries the main problem was to build a geometric description able to predict these positions.

::: storia From geometric models to the Copernican system
In Greek astronomy celestial motions were reconstructed by means of combinations of circles. In the system set out by Claudius Ptolemy in the *Almagest*, composed in the second century, deferents, epicycles and eccentrics organised the observations quantitatively and made it possible to predict planetary positions. The model lacked neither mathematics nor predictive power; what was missing was a dynamics common to terrestrial and celestial phenomena  [1](#fonti).

In 1543 Nicolaus Copernicus placed the Earth among the planets and attributed rotation and revolution to it. Retrograde motion thus became a perspective effect of the relative motion between the Earth and the other planets. Copernicus nevertheless kept the ideal of uniform circular motions and a geometric construction that was still complex. The novelty concerned the order of the system; the physical law of the orbits was still to come  [2, 3](#fonti).
:::

::: storia From Tycho’s precision to Kepler’s laws
Before the astronomical use of the telescope, Tycho Brahe obtained planetary observations of exceptional precision. The data on Mars were decisive for Johannes Kepler: a small but systematic deviation from the circular models was treated as a clue that the geometry of the orbit had to be modified, rather than as simple noise  [4, 5](#fonti).

Kepler adopted an ellipse for Mars and formulated the first two laws in the *Astronomia nova* of 1609; the relation between the period and the size of the orbit appeared in the *Harmonices mundi* of 1619. The three laws described the motion with great precision, but did not yet identify the interaction responsible for it  [5, 6](#fonti).
:::

::: storia Galileo, Newton and the unification of heaven and Earth
In the *Sidereus Nuncius* of 1610 Galileo published observations of the relief of the Moon and of the satellites of Jupiter. In the same year he observed the complete sequence of the phases of Venus, incompatible with the Ptolemaic arrangement of the planets but still compatible with Tycho’s geo-heliocentric system. In parallel, the study of falling bodies and of inertial motion provided conceptual tools for describing motion without assuming a continuous push  [7, 8, 9](#fonti).

In the *Principia* of 1687 Newton showed that an attractive force inversely proportional to the square of the distance explains Kepler’s laws. The Moon became a body in continuous fall: it accelerates towards the Earth, but its tangential velocity prevents it from reaching the surface. The fall of heavy bodies and orbital motion thus entered the same dynamical framework  [10, 11](#fonti).
:::

::: nota Models, evidence and scientific change
The passage from Ptolemy to Newton was no straight march from error to truth. Each model answered specific questions, incorporated earlier observations and techniques and left problems open. The transformation came from the interaction between precision of the data, instruments, geometric choices and new ideas about motion, rather than from a single decisive observation.
:::

## The law of universal gravitation {#s-4-2}

Two point masses $m_1$ and $m_2$, separated by a distance $r$, attract each other with equal and opposite forces of magnitude

::: legge Law of universal gravitation
$$F=G\frac{m_1m_2}{r^2},
\qquad
G=(6.67430\pm0.00015)\times10^{-11}\,\mathrm{N\,m^2/kg^2}.$$
:::

If $\vect r_1$ and $\vect r_2$ are the positions of the masses and

$$\vect r_{12}=\vect r_2-\vect r_1,
\qquad r=|\vect r_{12}|,$$

the force exerted by $m_1$ on $m_2$ is

$$\vect F_{1\to2}=-G\frac{m_1m_2}{r^3}\vect r_{12}.$$

The minus sign indicates that the force is directed towards $m_1$. The force on $m_1$ is $\vect F_{2\to1}=-\vect F_{1\to2}$. The value of $G$ is not defined exactly: it is an experimental result and, among the fundamental constants, it is known with relatively modest precision. The uncertainty given in the formula is the standard uncertainty recommended by CODATA  [12](#fonti).

::: nota Why $r^3$ appears in the vector form
The vector $\vect r_{12}$ has magnitude $r$. Multiplying it by $1/r^3$ produces a vector of magnitude $1/r^2$. The same relation can be written with the radial unit vector $\vers r_{12}$:

$$\vect F_{1\to2}=-G\frac{m_1m_2}{r^2}\vers r_{12}.$$
:::

::: errore The distance is between the centres of mass
For spherical bodies with a symmetrical mass distribution, and for points outside the body, the force is the same as if all the mass were concentrated at the centre. The distance $r$ must therefore be measured between the centres, and not between the surfaces. For irregular or very close bodies this simplification may be inadequate.
:::

::: esempio Attraction between two people
Two people of mass $m_1=70\un{kg}$ and $m_2=60\un{kg}$ have their centres of mass $r=1.0\un{m}$ apart. The magnitude of their mutual gravitational force is

$$F=G\frac{m_1m_2}{r^2}
=(6.67430\times10^{-11})\frac{(70)(60)}{1.0^2}
\approx2.8\times10^{-7}\un{N}.$$

The force is real but much smaller than contact forces and than the effects of the environment. On the macroscopic scale positive and negative charges tend to compensate each other. Gravitational mass, instead, has only one sign and shows no comparable ordinary screening. Gravitation can thus dominate in very massive astronomical systems, despite the weakness of the interaction between ordinary objects.
:::

### Superposition {#sovrapposizione}

If several masses act on a test mass $m$, the total force is the vector sum:

$$\vect F_{\mathrm{tot}}=\sum_i \vect F_i.$$

Superposition makes it possible to calculate the field of extended distributions by dividing the mass into small elements. In continuous form,

$$\vect F(\vect r)=-Gm\int \frac{\vect r-\vect r'}{|\vect r-\vect r'|^3}\,\dd m(\vect r').$$

The integral expresses the general principle. In elementary calculations we mainly use symmetries and results already derived for spheres and shells.

::: storia Cavendish and the “density of the Earth”
In 1798 Henry Cavendish built, starting from an apparatus conceived by John Michell, a torsion balance able to measure the weak attraction between laboratory masses. His stated aim was to determine the mean density of the Earth. In modern language the experiment allows $G$ to be derived by combining the measurement of the force with known masses and distances. It is therefore correct to connect it with the measurement of $G$, although historically Cavendish did not present his work as a measurement of the universal constant in the modern sense  [13, 14](#fonti).
:::

## Gravitational field, mass and weight {#s-4-3}

The gravitational field generated by a mass $M$ is defined as force per unit test mass:

::: legge Field of a point mass
$$\vect g(\vect r)=\frac{\vect F}{m}=-G\frac{M}{r^2}\vers r.$$
:::

The unit $\mathrm{N/kg}$ is equivalent to $\mathrm{m/s^2}$. The field gives the acceleration of a test mass in ideal free fall, provided that its presence does not significantly modify the source.

The gravitational weight of a body is

$$\vect P=m\vect g.$$

Mass measures inertia in the Newtonian model; weight depends on the local field. A person keeps the same mass on the Earth and on the Moon, but has different weights.

::: nota Inertial mass and gravitational mass
Inertial mass measures the response of a body to a force; gravitational mass determines the strength of the gravitational interaction. Experiments show with very high precision that their ratio is universal. With a consistent choice of units, the two masses are therefore identified. When other forces are negligible, all bodies have the same acceleration of fall. In Newtonian theory this equivalence is an experimental fact; in general relativity it becomes part of the principle of equivalence.
:::

::: quotidiano Why a scale does not measure the force of gravity directly
A bathroom scale measures the normal force exerted on the body; it gives no direct reading of the gravitational field. In an accelerating lift the reading changes, while the local gravity changes very little. In ideal free fall the reading tends to zero: the person has not lost mass and gravity has not disappeared; what is missing is the supporting force.
:::

## Spherical bodies and gravity near the surface {#s-4-4}

For a spherically symmetrical distribution, the external field is equal to that of a point mass placed at the centre:

$$g(r)=G\frac{M}{r^2},\qquad r\ge R.$$

This result, often called the shell theorem, allows planets and stars to be treated as point masses when the external field is studied and irregularities and rotation are neglected.

On the surface of a spherical body,

::: legge Surface gravity
$$g_0=G\frac{M}{R^2}.$$
:::

At height $h$ above the surface,

$$g(h)=G\frac{M}{(R+h)^2}
=g_0\left(\frac{R}{R+h}\right)^2.$$

The approximation $g\approx g_0$ is good only when $h\ll R$.

::: esempio How much does $g$ decrease at $400\un{km}$?
With $R_T\approx6371\un{km}$ and $h=400\un{km}$,

$$\frac{g(h)}{g_0}=\left(\frac{6371}{6371+400}\right)^2\approx0.885.$$

The gravitational acceleration is still about 88.5% of its value on the ground. Astronauts in orbit are not without gravity: they are in continuous free fall together with the space station.
:::

Inside a thin, uniform spherical shell the net gravitational field is zero. Inside a uniform sphere of density $\rho$, the mass that contributes to the field at a distance $r$ from the centre is the mass enclosed within radius $r$:

$$M(r)=\frac43\pi r^3\rho,$$

therefore

$$g(r)=\frac{GM(r)}{r^2}=\frac43\pi G\rho\,r.$$

The field grows linearly from the centre to the surface in the uniform-density model. The real Earth does not have a uniform density, so the real profile is different.

::: approfondimento The shell theorem without advanced formalism
The internal cancellation can be grasped by drawing, from an interior point, a very narrow double cone that intercepts two small opposite portions of the shell. For a portion at distance $s$, seen under the solid angle $\dd\Omega$, we have $\dd A=s^2\dd\Omega/\cos\alpha$, where $\alpha$ is the angle between the axis of the cone and the normal to the shell. The geometry of the sphere assigns the same value of $\cos\alpha$ to the two opposite intersections of the same straight line. As a consequence $\dd A/s^2=\dd\Omega/\cos\alpha$ is equal on the two sides: the two small masses produce forces of equal magnitude and opposite sense, which cancel. This is only a geometric outline; a complete proof requires integration over the whole shell.
:::

## Gravitational potential and energy {#s-4-5}

For a point mass $M$, choosing the potential to be zero at infinite distance,

::: legge Gravitational potential
$$\phi(r)=-\frac{GM}{r}.$$
:::

The potential is energy per unit mass and is measured in $\mathrm{J/kg}$. The potential energy of a mass $m$ is

::: legge Gravitational potential energy
$$U(r)=m\phi(r)=-\frac{GMm}{r}.$$
:::

The negative sign depends on the choice $U(\infty)=0$: at every finite distance the gravitational potential energy is negative. Whether a trajectory is bound does not depend on the sign of $U$ alone, but on the total mechanical energy $E=K+U$. To take the masses slowly from a finite distance to infinity, positive work must be supplied.

The work done by gravity in the displacement from $r_i$ to $r_f$ is

$$W_g=-\Delta U
=GMm\left(\frac{1}{r_f}-\frac{1}{r_i}\right).$$

Near the surface, for changes in height $h$ small compared with $R$, we recover the formula $\Delta U\approx mgh$. Indeed,

$$\Delta U=GMm\left(\frac1R-\frac{1}{R+h}\right)
\approx GMm\frac{h}{R^2}=mgh.$$

::: errore $mgh$ does not hold at every height
The relation $\Delta U=mgh$ assumes an almost uniform field. For satellites, planets and escape velocities we must use $U=-GMm/r$. Extending $mgh$ to infinity would produce an infinite energy, in conflict with the inverse-square law.
:::

::: storia Potential and the mathematics of fields
In the eighteenth and nineteenth centuries gravitation became a laboratory for potential theory. Lagrange, Laplace, Poisson and Gauss transformed problems about forces at a distance into problems about scalar functions and continuous distributions. Only the elementary results are used here; the general formalism requires tools of vector calculus and mathematical physics  [15, 16](#fonti).
:::

## Tides, gravitational gradients and Roche limit {#s-4-11}

Tides depend on how the gravitational field varies between different points of the system: the value of the force at a single point is not enough. The centre of the Earth and the oceans receive slightly different accelerations from the Moon. For a size $L$ small compared with the distance $r$, the radial difference is of the order of

::: legge Estimate of the tidal acceleration
$$\Delta g\approx\frac{2GM}{r^3}L.$$
:::

The dependence $1/r^3$ shows that tidal effects decrease more rapidly than the field $1/r^2$.

The Sun exerts on the Earth a gravitational force greater than that of the Moon. The tidal component of the Moon is stronger, however, because it scales as $M/r^3$ and the Moon is much closer. When Sun, Earth and Moon are almost aligned, the contributions tend to reinforce each other; when the directions are roughly perpendicular, they partly compensate. Coasts, depths, resonances and the rotation of the Earth then determine the actual response of the oceans.

::: quotidiano Tides are not two rigid mountains of water
The diagram with two opposite bulges is a representation of the tidal field, and no snapshot of the oceans would look like it. In real basins tidal waves propagate, interfere and are strongly modified by geography. Local times must be predicted with models and observational data.
:::

The Roche limit estimates the distance within which tidal forces can exceed the self-gravity of a satellite held together mainly by its own gravity. The value depends on the structure, density and rigidity of the satellite. It is not a universal and instantaneous frontier: cohesive bodies can survive further in than an ideal fluid body.

## The limits of Newtonian gravitation {#s-4-13}

### Principle of equivalence: local gravity and acceleration {#principio-di-equivalenza-gravita-locale-e-accelerazione}

The experimental equality between inertial mass and gravitational mass suggests a deeper fact: in a sufficiently small region, a laboratory in free fall locally eliminates the effects of a uniform gravitational field. Conversely, a laboratory accelerated in space can locally reproduce many effects attributed to gravity. This equivalence is local: it does not eliminate the gradients of the field, which show themselves as tidal effects and allow a real gravitational field to be distinguished from a uniform acceleration over sufficiently extended regions.

![](fig/physics-12-01.svg "322x157")

The equivalence is *local*. In an extended cabin, two objects in free fall may approach each other because the lines of fall converge towards the centre of the Earth; these tidal effects cannot be eliminated over the whole region with a single change of reference frame. It is precisely the gradients of the field that signal the curvature of spacetime.

::: errore A person in orbit is not outside the gravitational field
The apparent weightlessness in an orbiting vehicle comes from the fact that vehicle and occupants fall together. The gravitational field remains intense; what vanishes locally is the supporting force read by a scale.
:::

A historically important anomaly concerned the precession of the perihelion of Mercury. After subtracting the precession of the terrestrial reference system and the Newtonian contributions due mainly to the perturbations of the other planets, a residue of about $43”$ per century remained that Newtonian theory did not reproduce. In 1915 Einstein showed that general relativity provides the missing term. General relativity describes gravity as the dynamical geometry of spacetime, in place of an instantaneous Newtonian force.

::: storia From the hypothetical planet Vulcan to relativity
After the success of Neptune, Le Verrier studied the anomaly of Mercury and conjectured that it might depend on unobserved matter or on an inner planet, often called Vulcan. The searches produced no convincing confirmation. The relativistic explanation showed that a disagreement may call for a modification of the theory instead of a new object. The comparison between Neptune and Mercury is therefore valuable for teaching: similar anomalies can have conceptually different causes  [17, 18](#fonti).
:::

### Curvature, light and the Schwarzschild radius {#curvatura-luce-e-raggio-di-schwarzschild}

In general relativity matter and energy modify the geometry of spacetime, and free bodies and light rays follow the trajectories allowed by that geometry. One observable consequence is **gravitational lensing**: light coming from a distant source can be deflected by an intervening mass and produce multiple images, arcs or rings. Saying that “gravity pulls the photon like a Newtonian ball” is not a complete explanation; the relativistic deflection depends on the geometry of spacetime.

For a spherical, non-rotating, uncharged mass, the external Schwarzschild solution introduces the scale

::: legge Schwarzschild radius
$$r_s=\frac{2GM}{c^2}.$$
:::

For the Sun $r_s\approx2.95\un{km}$, much smaller than its real radius; for the Earth $r_s\approx8.9\un{mm}$. These numbers do not claim that the two bodies are black holes: they show how much they would have to be compressed, in the ideal model, for their radius to coincide with this scale.

::: errore The Schwarzschild radius is more than a Newtonian escape velocity
Formally setting $v_{\mathrm{escape}}=c$ in the Newtonian formula gives the same numerical value, but an event horizon is a relativistic concept. It is not a material surface and cannot be described correctly with particles launched in an absolute space and an absolute time.
:::

General relativity is necessary for intense fields, black holes, gravitational waves and cosmology; it also comes into the time corrections of global navigation systems. A relativistic derivation goes beyond the tools of this chapter. The comparison serves to delimit the domain of validity of the Newtonian model.

::: sintesi Newton and Einstein: what changes
Newtonian theory treats gravity as an instantaneous force in an absolute space and an absolute time. General relativity describes it through the dynamical geometry of spacetime. In the limit of weak fields and small velocities, the relativistic predictions must reduce to the Newtonian ones to an excellent approximation.
:::

::: nota A good theory can be limited without being useless
Saying that Newton’s theory is approximate does not mean that it is false in every application. A physical theory is also assessed through its own domain of validity. For ordinary satellites and planets, Newtonian gravitation is often the first quantitative model and remains indispensable.
:::

## Case studies and experimental activities {#casi}

### Case study: Why density counts as much as mass {#caso-di-studio-perche-la-densita-conta-quanto-la-massa}

The surface gravity of a sphere of mean density $\rho$ is

$$g=\frac{GM}{R^2}
=\frac{G(4\pi R^3\rho/3)}{R^2}
=\frac43\pi G\rho R.$$

For the same density, a larger body has a greater surface gravity; for the same mass, the more compact body prevails instead. Mass, radius and density must therefore be considered together when comparing rocky planets, gas giants and small bodies.

### Experimental activity: Measuring $g$ with a pendulum {#attivita-sperimentale-misurare-g-con-un-pendolo}

**Aim.**  to estimate the acceleration of gravity from the dependence of the period on the length,

$$T\approx2\pi\sqrt{\frac{\ell}{g}},$$

valid for small oscillations.

**Materials or data.**  light string, small compact mass, stable support, tape measure and stopwatch or video.

**Procedure.**

1. Measure the length from the point of suspension to the centre of the mass.
2. Start oscillations of small amplitude without giving any push.
3. Time at least twenty periods and repeat the measurement.
4. Carry out the test for several lengths and plot $T^2$ as a function of $\ell$.
5. Derive $g$ from the slope, equal to $4\pi^2/g$ in the ideal model.

**Check and discussion.**  assess the spread of the times, the uncertainty in the length and the effect of the amplitude. Timing many periods reduces the relative weight of the reaction time, but does not eliminate systematic errors.

**Safety.**  secure the support well, use a light mass and keep the area of oscillation clear.

## Glossary {#glossario}

- **Gravitational field**: Gravitational force per unit test mass; in the Newtonian model it coincides with the acceleration of ideal free fall.
- **Gravitational constant**: Universal constant $G$ that determines the strength of the Newtonian gravitational interaction.
- **Gravitational potential**: Gravitational potential energy per unit mass; for a point mass, with zero at infinity, $\phi=-GM/r$.

## Exercises {#esercizi}

The exercises follow those of the course book. Every solution is hidden until you open it: first try to set up the problem on your own.

### History of astronomy and empirical laws {#storia-dell-astronomia-e-leggi-empiriche}

::: esercizio Putting a scientific revolution in order [avanzato]
Arrange in chronological order Ptolemy, Copernicus, Tycho Brahe, Kepler, Galileo and Newton. For each, state in one sentence the specific contribution to the understanding of celestial motion, and avoid describing history as a simple immediate replacement of a “wrong” model by a “right” one.

![](fig/physics-12-02.svg "395x66")
>>> soluzione
**Order.**  Ptolemy, Copernicus, Tycho Brahe, Kepler, Galileo, Newton.

**Contributions.**  Ptolemy organised the geocentric sky quantitatively with deferents and epicycles. Copernicus placed the Earth among the planets and interpreted retrograde motion as an effect of relative motion. Tycho produced very precise observations. Kepler derived elliptical orbits and three empirical laws. Galileo provided telescopic observations incompatible with a simple geocentric cosmology and developed the physics of motion. Newton connected Kepler’s laws to a universal dynamics.

**Interpretation.**  Each step preserved data, techniques or problems of the earlier models. The history was cumulative and full of conflict, and it took time.
:::

::: esercizio Retrograde motion as relative motion [avanzato]
The Earth travels round an inner orbit more rapidly than Mars. Explain why, during an orbital overtaking, Mars seems to move temporarily backwards against the background of the stars, while continuing to orbit in the same sense.

![](fig/physics-12-03.svg "307x213")
>>> soluzione
**Real motion.**  Earth and Mars both continue to orbit in the same sense around the Sun.

**Line of sight.**  During the overtaking the Earth–Mars direction rotates with respect to the distant stars in the sense opposite to the usual apparent motion of Mars.

**Conclusion.**  Retrograde motion is a perspective effect of the relative motion of the terrestrial observer. It does not require Mars actually to reverse its orbital velocity.
:::

::: esercizio When a small residue counts [avanzato]
A circular model predicts for Mars an angular position that differs systematically from the observations by about $8'$ of arc, while the observational uncertainty is about $2'$. Is it reasonable to ignore the difference as noise? Give a quantitative reason.

![](fig/physics-12-04.svg "334x99")
>>> soluzione
**Comparison.**  The residue is $8'/2'=4$ times the characteristic uncertainty.

**Regularity.**  If the difference appears repeatedly with the same trend, it is not well described as a random fluctuation.

**Conclusion.**  It is reasonable to check calibration and data, but not simply to ignore the residue. A systematic discrepancy larger than the uncertainty may indicate a limit of the model.
:::

::: esercizio Minimal geometry of an ellipse [avanzato]
An elliptical orbit has semi-major axis $a=2.0\un{au}$ and eccentricity $e=0.25$. Calculate the distance at perihelion and at aphelion.

![](fig/physics-12-05.svg "182x175")
>>> soluzione
**Perihelion.**

$$r_p=a(1-e)=2.0(1-0.25)=1.5\un{au}.$$

**Aphelion.**

$$r_a=a(1+e)=2.0(1+0.25)=2.5\un{au}.$$

**Check.**  The mean $(r_p+r_a)/2=2.0\un{au}$ coincides with $a$.
:::

::: esercizio Equal areas and different velocities [medio]
Two sectors of an elliptical orbit have the same area and are covered in the same interval. The first is near perihelion, the second near aphelion. Which arc is covered with the greater velocity? Explain without using advanced formulas.

![](fig/physics-12-06.svg "221x153")
>>> soluzione
**Second law.**  Equal areas are swept in equal times.

**Geometry.**  Near perihelion the radius vector is shorter. To produce the same area in the same time the planet must cover a longer arc.

**Conclusion.**  The velocity is greater at perihelion and smaller at aphelion.
:::

::: esercizio The satellites of Jupiter and the centre of the world [avanzato]
Explain why the observation of bodies orbiting Jupiter weakened the claim that every celestial body must orbit directly around the Earth. Did the observation, by itself, already prove that the Earth orbits the Sun?

![](fig/physics-12-07.svg "228x96")
>>> soluzione
**Direct consequence.**  There is at least one centre of celestial motion other than the Earth: the satellites orbit around Jupiter.

**Logical limit.**  This fact refutes the most rigid version of geocentrism, but does not by itself prove the motion of the Earth.

**Overall picture.**  The phases of Venus ruled out the Ptolemaic arrangement, but not Tycho’s geo-heliocentric system. The motion of the Earth was supported by the whole body of observations, by the greater coherence of the Copernican-Keplerian framework and, later, by Newtonian dynamics.
:::

::: esercizio Terrestrial fall and lunar orbit [medio]
Describe the physical idea that allows Newton to treat a falling stone and the Moon as cases of the same phenomenon, making clear why the Moon does not hit the Earth.

![](fig/physics-12-08.svg "168x199")
>>> soluzione
**Common cause.**  Both bodies accelerate towards the centre of the Earth because of gravity.

**Difference.**  An ordinary stone has insufficient tangential velocity and reaches the ground. The Moon has a large transverse velocity.

**Orbit.**  While it falls, the Moon advances sideways and the Earth’s surface curves away beneath the trajectory. It therefore keeps missing the Earth.
:::

::: esercizio Description and explanation [avanzato]
Classify the following statements as mainly descriptive or explanatory: (a) planets sweep equal areas in equal times; (b) a central force produces zero torque; (c) the period grows as $a^{3/2}$; (d) inverse-square gravitation implies Keplerian orbits. Discuss why an empirical law can be scientifically important even before a dynamical explanation.

![](fig/physics-12-09.svg "374x43")
>>> soluzione
**Classification.**  (a) and (c) are descriptive laws of motion. (b) is a general dynamical step. (d) connects the force model to the observed laws and is explanatory.

**Value of empirical laws.**  A quantitative regularity allows predictions, comparisons and constraints on theories even when the cause is not yet known.

**Conclusion.**  Description and explanation are not opposites: a good explanation must reproduce the regularities described.
:::

### Force, superposition and field {#forza-sovrapposizione-e-campo}

::: esercizio Gravitational force between two laboratory masses [avanzato]
Two spheres of mass $m_1=5.0\un{kg}$ and $m_2=8.0\un{kg}$ have their centres $r=0.20\un{m}$ apart. Calculate their mutual gravitational force and compare it with the weight of the $5.0\un{kg}$ sphere.

![](fig/physics-12-10.svg "209x91")
>>> soluzione
**Force.**

$$F=G\frac{m_1m_2}{r^2}=6.67430\times10^{-11}\frac{(5.0)(8.0)}{0.20^2}
=6.67\times10^{-8}\un{N}.$$

**Weight.**  $P=m_1g\approx(5.0)(9.81)=49.1\un{N}$.

**Comparison.**

$$\frac{F}{P}\approx1.36\times10^{-9}.$$

The gravitational force between ordinary objects is extremely small compared with their weight on the Earth.
:::

::: esercizio Verifying the inverse-square law [base]
A test mass is subject to a force $F_0$ at distance $r_0$. What force is it subject to at $2r_0$, $3r_0$ and $r_0/2$?

![](fig/physics-12-11.svg "241x68")
>>> soluzione
**Setting up.**
Since $F\propto1/r^2$,

$$F(2r_0)=\frac{F_0}{4},\qquad
F(3r_0)=\frac{F_0}{9},\qquad
F(r_0/2)=4F_0.$$

Halving the distance quadruples the force; doubling would be the wrong guess.
:::

::: esercizio Earth–Moon force [base]
Use $M_T=5.972\times10^{24}\un{kg}$, $M_L=7.35\times10^{22}\un{kg}$ and $r=3.844\times10^{8}\un{m}$ to calculate the magnitude of the gravitational force between Earth and Moon.

![](fig/physics-12-12.svg "252x93")
>>> soluzione
**Setting up.**

$$F=G\frac{M_TM_L}{r^2}
=6.67430\times10^{-11}\frac{(5.972\times10^{24})(7.35\times10^{22})}{(3.844\times10^8)^2}
\approx1.98\times10^{20}\un{N}.$$

The Earth exerts on the Moon a force of the same magnitude and of opposite sense to the one exerted by the Moon on the Earth.
:::

::: esercizio Vector force in the plane [avanzato]
A mass $M=4.0\times10^{12}\un{kg}$ is at the origin. A mass $m=1000\un{kg}$ is at the point $(3.0\un{km},4.0\un{km})$. Calculate the force vector on $m$.

![](fig/physics-12-13.svg "243x209")
>>> soluzione
**Distance and unit vector.**  $r=5.0\un{km}=5000\un{m}$ and the unit vector from the source to the mass is $(3/5,4/5)$.

**Magnitude.**

$$F=G\frac{Mm}{r^2}=6.67430\times10^{-11}\frac{(4.0\times10^{12})(1000)}{(5000)^2}
=1.07\times10^{-2}\un{N}.$$

**Components.**  The force points towards the origin:

$$\vect F=-F\left(\frac35\vers i+\frac45\vers j\right)
\approx(-6.41\times10^{-3}\vers i-8.54\times10^{-3}\vers j)\,\mathrm{N}.$$
:::

::: esercizio Equilibrium point between two masses [medio]
Two masses $M_1=4M$ and $M_2=M$ are at rest at a distance $d$. Determine, along the segment that joins them, the point at which the total gravitational field is zero.

![](fig/physics-12-14.svg "240x103")
>>> soluzione
**Setting up.**
At the interior point the fields are opposite. Letting $x$ be the distance from $4M$,

$$G\frac{4M}{x^2}=G\frac{M}{(d-x)^2}.$$

Taking positive roots,

$$\frac{2}{x}=\frac{1}{d-x}\quad\Rightarrow\quad2(d-x)=x.$$

Hence

$$x=\frac{2d}{3},\qquad d-x=\frac d3.$$

The point is closer to the smaller mass.
:::

::: esercizio Three masses at the vertices of an equilateral triangle [medio]
Three equal masses $M$ occupy the vertices of an equilateral triangle of side $a$. Calculate the magnitude of the resultant force on one of the masses.

![](fig/physics-12-15.svg "183x161")
>>> soluzione
**Setting up.**
Each of the other masses exerts a force of magnitude

$$F_0=G\frac{M^2}{a^2}.$$

The angle between the two forces is $60^\circ$. The resultant along the bisector is

$$F_R=2F_0\cos30^\circ=\sqrt3\,F_0
=\sqrt3\,G\frac{M^2}{a^2}.$$

It is directed towards the centre of the triangle.
:::

::: esercizio Weight on the Moon [base]
A person of mass $72\un{kg}$ is on the Moon, where $g_L=1.62\un{m/s^2}$. Calculate mass and weight. Compare the weight with that on the Earth.

![](fig/physics-12-16.svg "136x113")
>>> soluzione
**Setting up.**
The mass stays $72\un{kg}$. The weight on the Moon is

$$P_L=mg_L=(72)(1.62)=117\un{N}.$$

On the Earth,

$$P_T=(72)(9.81)=706\un{N}.$$

The ratio is $P_L/P_T\approx0.165$: the weight on the Moon is about one sixth of that on the Earth.
:::

::: esercizio Scale in a lift and gravitational field [avanzato]
A person of mass $65\un{kg}$ is on a scale in a lift that accelerates upwards at $a=1.5\un{m/s^2}$. Calculate the gravitational weight and the reading of the scale. Explain which of the two quantities changes during the acceleration.

![](fig/physics-12-17.svg "108x141")
>>> soluzione
**Gravitational weight.**

$$P=mg=(65)(9.81)=638\un{N}.$$

**Second law.**  Taking upwards as positive:

$$N-mg=ma\quad\Rightarrow\quad N=m(g+a).$$

$$N=65(9.81+1.5)=735\un{N}.$$

**Interpretation.**  The field and the gravitational weight change negligibly; what changes is the normal force measured by the scale.
:::

### Spherical bodies, gravity and potential {#corpi-sferici-gravita-e-potenziale}

::: esercizio Surface gravity of a planet [base]
A spherical planet has mass $M=8.0\times10^{23}\un{kg}$ and radius $R=3.0\times10^{6}\un{m}$. Calculate the acceleration of gravity at the surface.

![](fig/physics-12-18.svg "134x131")
>>> soluzione
**Setting up.**

$$g=G\frac{M}{R^2}=6.67430\times10^{-11}\frac{8.0\times10^{23}}{(3.0\times10^6)^2}
\approx5.93\un{m/s^2}.$$

The value is about 60% of that on the Earth.
:::

::: esercizio Variation of $g$ with height [base]
Assume $R_T=6371\un{km}$. What fraction of $g_0$ is $g$ at height $h=R_T$ above the surface?

![](fig/physics-12-19.svg "222x219")
>>> soluzione
**Setting up.**
The distance from the centre is $R+h=2R$. Therefore

$$\frac{g(h)}{g_0}=\left(\frac{R}{R+h}\right)^2=\left(\frac12\right)^2=\frac14.$$

At a height equal to the Earth’s radius, $g$ is 25% of the surface value.
:::

::: esercizio Mass obtained from radius and gravity [base]
A spherical body has radius $R=1.74\times10^{6}\un{m}$ and surface gravity $g=1.62\un{m/s^2}$. Estimate its mass.

![](fig/physics-12-20.svg "136x136")
>>> soluzione
**Setting up.**
From $g=GM/R^2$,

$$M=\frac{gR^2}{G}
=\frac{(1.62)(1.74\times10^6)^2}{6.67430\times10^{-11}}
\approx7.35\times10^{22}\un{kg}.$$

The result is compatible with the mass of the Moon.
:::

::: esercizio Field inside a uniform sphere [base]
In a uniform sphere the field grows linearly with the distance from the centre. If at the surface it is $g_0$, what is it at $r=R/3$ and in which direction?

![](fig/physics-12-21.svg "155x155")
>>> soluzione
**Setting up.**
For uniform density,

$$g(r)=g_0\frac{r}{R}.$$

A $r=R/3$,

$$g=\frac{g_0}{3}.$$

The field is directed towards the centre. At the exact centre the field is zero by symmetry.
:::

::: esercizio A mass at the centre of a shell [base]
A small mass is at the centre of a uniform spherical shell. What is the resultant gravitational force exerted by the shell? What changes if the mass is moved slightly but stays inside the ideal shell?

![](fig/physics-12-22.svg "161x161")
>>> soluzione
**Setting up.**
The shell theorem states that the field is zero at every point inside a thin, uniform spherical shell. Hence

$$\vect F=m\vect g=\vect0$$

both at the centre and after a small displacement, provided that the mass remains in the cavity and the shell stays ideal and spherically uniform.
:::

::: esercizio Difference in gravitational potential [medio]
Calculate the potential difference per unit mass between the Earth’s surface and a height $h=1000\un{km}$. Use $GM_T=3.986\times10^{14}\un{m^3/s^2}$ and $R_T=6.371\times10^{6}\un{m}$.

![](fig/physics-12-23.svg "169x166")
>>> soluzione
**Setting up.**

$$\Delta\phi=GM_T\left(\frac1{R_T}-\frac1{R_T+h}\right).$$

With $R_T+h=7.371\times10^{6}\un{m}$,

$$\Delta\phi\approx3.986\times10^{14}
\left(\frac1{6.371\times10^6}-\frac1{7.371\times10^6}\right)
\approx8.48\times10^{6}\un{J/kg}.$$

The potential increases, becoming less negative.
:::

::: esercizio Comparison between $mgh$ and the exact formula [avanzato]
A mass of $1000\un{kg}$ is taken from the Earth’s surface to height $100\un{km}$. Compare the approximation $m g_0 h$ with the exact change $GMm(1/R-1/(R+h))$, using the same spherical model in both: $R=6.371\times10^{6}\un{m}$, $GM=3.986\times10^{14}\un{m^3/s^2}$ and $g_0=GM/R^2$.

![](fig/physics-12-24.svg "133x83")
>>> soluzione
**Uniform field consistent with the model.**

$$g_0=\frac{GM}{R^2}\approx9.820\un{m/s^2},
\qquad
\Delta U_{mgh}=m g_0 h\approx9.82\times10^{8}\un{J}.$$

**Exact formula.**

$$\Delta U=GMm\left(\frac1R-\frac1{R+h}\right)
\approx9.668\times10^{8}\un{J}.$$

**Deviation.**  The approximation exceeds the exact value by about $1.52\times10^7$ J, equal to about 1.57% of the exact value. Here the deviation measures only the effect of the decrease in the field with height, because $g_0$, $GM$ and $R$ are internally consistent.
:::

::: esercizio Work of gravity in an orbital descent [medio]
A satellite of mass $500\un{kg}$ moves from $r_i=8.0\times10^{6}\un{m}$ to $r_f=7.0\times10^{6}\un{m}$ around the Earth. Calculate the work of gravity using $GM_T=3.986\times10^{14}\un{m^3/s^2}$.

![](fig/physics-12-25.svg "207x204")
>>> soluzione
**Setting up.**

$$W_g=GMm\left(\frac1{r_f}-\frac1{r_i}\right).$$

$$W_g=(3.986\times10^{14})(500)
\left(\frac1{7.0\times10^6}-\frac1{8.0\times10^6}\right)
\approx3.56\times10^{9}\un{J}.$$

The work is positive because the final height is smaller. Since gravity is conservative, the result depends only on the initial and final radii, whatever the shape of the path.
:::

### Tides, gradients and extended systems {#maree-gradienti-e-sistemi-estesi}

::: esercizio Period of a navigation satellite [medio]
A satellite travels round a circular Earth orbit of radius $r=2.66\times10^{7}\un{m}$. Calculate the period and convert it into hours. Use $GM_T=3.986\times10^{14}\un{m^3/s^2}$.

![](fig/physics-12-26.svg "181x205")
>>> soluzione
**Setting up.**

$$T=2\pi\sqrt{\frac{r^3}{GM_T}}
=2\pi\sqrt{\frac{(2.66\times10^7)^3}{3.986\times10^{14}}}
\approx4.32\times10^{4}\un{s}.$$

$$T\approx\frac{4.32\times10^4}{3600}=12.0\un{h}.$$

A period of about twelve hours is typical of many navigation orbits.
:::

::: esercizio Polar orbit and coverage of the Earth [base]
Explain why a satellite in polar orbit can observe almost the whole surface of the Earth over time, while a single equatorial orbit always passes over a limited band.

![](fig/physics-12-27.svg "220x174")
>>> soluzione
**Setting up.**
The plane of a polar orbit crosses regions close to the poles. While the satellite repeats its passes, the Earth rotates beneath the orbital plane and brings different longitudes under the satellite’s track. An equatorial orbit instead stays close to the equator and does not pass directly over the high latitudes. The real coverage depends on height, inclination, period and field of view of the instrument.
:::

::: esercizio Conditions for being geostationary [base]
Three satellites have a period equal to the sidereal day: A is in a prograde circular equatorial orbit; B is in a circular orbit inclined at $30^\circ$; C is in an elliptical equatorial orbit. Which one appears stationary in the sky to an ideal observer on the Earth?

![](fig/physics-12-28.svg "204x168")
>>> soluzione
**Setting up.**
Only A is geostationary. The correct period is necessary but not sufficient. The orbit must be circular, equatorial and travelled in the same sense as the Earth’s rotation. B describes a periodic track in the shape of an analemma, with a north-south oscillation and an east-west component; C changes velocity and distance and oscillates mainly in longitude. Neither of the two stays still.
:::

::: esercizio Atmospheric drag and orbital decay [medio]
A satellite in low orbit slowly loses energy through atmospheric drag. Explain why its average height decreases and why, once it has moved to a lower, almost circular orbit, its orbital velocity can be greater.

![](fig/physics-12-29.svg "190x196")
>>> soluzione
**Setting up.**
The drag does negative work, making the orbital energy more negative. Since for a circular orbit $E=-GMm/(2r)$, a more negative energy corresponds to a smaller radius. In a new, lower circular orbit,

$$v_c=\sqrt{GM/r}$$

is greater. During the transient the drag reduces the velocity locally, but the fall towards lower heights converts potential energy into kinetic energy. There is no contradiction in the process.
:::

::: esercizio Tidal acceleration due to the Moon [medio]
Estimate the difference in lunar acceleration between the centre and the near side of the Earth using

$$\Delta g\approx\frac{2GM_LR_T}{r^3},$$

with $M_L=7.35\times10^{22}\un{kg}$, $R_T=6.371\times10^{6}\un{m}$ and $r=3.844\times10^{8}\un{m}$.

![](fig/physics-12-30.svg "233x122")
>>> soluzione
**Setting up.**

$$\Delta g\approx\frac{2(6.67430\times10^{-11})(7.35\times10^{22})(6.371\times10^6)}{(3.844\times10^8)^3}.$$

$$\Delta g\approx1.10\times10^{-6}\un{m/s^2}.$$

It is about $10^{-7}$ times $g$. The observable effect comes from the spatial variation of the field, which continuously forces the oceans and the solid part of the Earth; the real amplitude also depends on geometry, rotation, friction and resonances of the basins, and the great mass of the water does not explain it by itself.
:::

::: esercizio Lunar and solar tides [medio]
The ratio between the tidal intensities of two bodies is approximately $(M_1/r_1^3)/(M_2/r_2^3)$. Use $M_S/M_L\approx2.71\times10^7$ and $r_S/r_L\approx389$ to estimate the ratio solar tide/lunar tide.

![](fig/physics-12-31.svg "246x74")
>>> soluzione
**Setting up.**

$$\frac{\text{solar tide}}{\text{lunar tide}}
=\frac{M_S/M_L}{(r_S/r_L)^3}
=\frac{2.71\times10^7}{389^3}.$$

Since $389^3\approx5.89\times10^7$,

$$\frac{\text{solar}}{\text{lunar}}\approx0.46.$$

The solar tide is about 46% of the lunar one: the Sun is much more massive but far more distant.
:::

::: esercizio Density and Roche limit [base]
Two ideal fluid satellites, A and B, orbit the same planet. B has a mean density four times that of A. Knowing that the Roche limit scales approximately as $r_R\propto\rho_s^{-1/3}$, find $r_{R,B}/r_{R,A}$.

![](fig/physics-12-32.svg "210x199")
>>> soluzione
**Setting up.**

$$\frac{r_{R,B}}{r_{R,A}}=
\left(\frac{\rho_B}{\rho_A}\right)^{-1/3}
=4^{-1/3}\approx0.630.$$

The denser satellite can come closer before the tides exceed its self-gravity in the fluid model. Rigidity and cohesion can modify the real limit.
:::

::: esercizio Apparent weight in an orbital station [base]
A station orbits at a height where $g=8.7\un{m/s^2}$. An astronaut of mass $80\un{kg}$ floats without touching the walls. Calculate the gravitational force and the ideal reading of a scale fixed to the station.

![](fig/physics-12-33.svg "214x102")
>>> soluzione
**Setting up.**
The gravitational force is

$$F_g=mg=(80)(8.7)=696\un{N}.$$

The astronaut and the station, however, have almost the same acceleration. No normal force is needed to support the astronaut, so an ideal uncompressed scale would read about zero. The gravitational weight is not zero; it is the apparent weight that is almost zero.
:::

### Perturbations and limits of the Newtonian model {#perturbazioni-e-limiti-del-modello-newtoniano}

::: esercizio Neptune or Mercury: two different anomalies [avanzato]
Why was it reasonable to look for a perturbing planet to explain the anomalies of Uranus, while the same strategy did not solve the problem of Mercury’s perihelion? Give an answer that distinguishes data, model and hypotheses.

![](fig/physics-12-34.svg "271x130")
>>> soluzione
**Uranus.**  The differences were compatible with the Newtonian effect of an external mass not yet observed. The calculation produced a position in the sky that could be checked, and Neptune was found close to the prediction.

**Mercury.**  Matter and inner planets were looked for, but no body emerged that could explain the residue consistently.

**Lesson.**  An anomaly does not by itself determine its cause. It may indicate incomplete data, an unobserved body or a limit of the theory. Quantitative predictions and independent checks are needed.
:::

::: esercizio Interpreting the Lagrange points [base]
In the Sun–Earth system, explain qualitatively why a vehicle near $L_1$ can keep a position approximately aligned between Sun and Earth, although it is closer to the Sun and therefore on an orbit that, in isolation, would have a shorter period.

![](fig/physics-12-35.svg "295x77")
>>> soluzione
**Setting up.**
A body at the distance of $L_1$ from the Sun, if it were subject to solar gravity alone, would receive an acceleration towards the Sun too large for it to rotate with the same angular velocity as the Earth. The Earth’s attraction, directed outwards along the Sun–Earth line, reduces the net gravitational acceleration towards the Sun to the centripetal value needed for synchronous rotation. In the frame that rotates with the Earth a relative equilibrium can therefore exist. The point is unstable and missions operate in its vicinity with periodic corrections.
:::

::: esercizio Precession: recognising what changes [base]
In a model of pure apsidal precession, an almost elliptical orbit has a perihelion that rotates slowly after each revolution. Which quantities remain approximately periodic and which geometric element changes? Why is it not correct to say simply that “the orbit is no longer elliptical”?

![](fig/physics-12-36.svg "206x147")
>>> soluzione
**Setting up.**
Over each revolution the trajectory can be very well approximated by an ellipse with almost constant size and eccentricity. What changes slowly is the orientation of the line of apsides, that is, the perihelion–aphelion direction. Over time the complete orbit does not close on a single fixed ellipse, but the instantaneous elliptical approximation remains useful.
:::

::: esercizio Measuring $g$ with a pendulum [medio]
A pendulum of length $\ell=0.80\un{m}$ makes 20 complete oscillations in $35.9\un{s}$. Estimate $g$ and discuss two sources of systematic error.

![](fig/physics-12-37.svg "101x96")
>>> soluzione
**Setting up.**
The period is

$$T=\frac{35.9}{20}=1.795\un{s}.$$

From $T=2\pi\sqrt{\ell/g}$,

$$g=\frac{4\pi^2\ell}{T^2}
=\frac{4\pi^2(0.80)}{1.795^2}
\approx9.80\un{m/s^2}.$$

Systematic sources: measuring $\ell$ to the edge instead of the centre of mass; using amplitudes that are too large; friction at the pivot or air resistance. Counting many periods reduces the relative error due to the reaction time, but does not correct these systematic errors.
:::

::: esercizio Time step in an orbital simulation [base]
Two simulations of the same orbit use steps $\Delta t_1=10\un{s}$ and $\Delta t_2=100\un{s}$. The second shows a much larger energy drift. Explain why reducing the step can improve the result and why it does not guarantee, by itself, perfect conservation.

![](fig/physics-12-38.svg "195x197")
>>> soluzione
**Setting up.**
With a smaller step the acceleration is updated more often and the local approximation of the trajectory is better. The error, however, also depends on the numerical scheme: some methods systematically accumulate energy error even with moderate steps. Reducing $\Delta t$ must be accompanied by a convergence test and, for long simulations, by the choice of integrators suited to orbital dynamics.
:::

::: esercizio Checking the third law with data [medio]
Three moons of the same planet have $(a,T)$ proportional to $(1,1)$, $(2,2.84)$ and $(3,5.20)$ in arbitrary units. Calculate $T^2/a^3$ for each and assess the compatibility with the third law.

![](fig/physics-12-39.svg "283x278")
>>> soluzione
**Setting up.**
For the first moon,

$$\frac{T^2}{a^3}=1.$$

For the second,

$$\frac{2.84^2}{2^3}=\frac{8.0656}{8}=1.008.$$

For the third,

$$\frac{5.20^2}{3^3}=\frac{27.04}{27}=1.0015.$$

The three values differ by less than 1% and are compatible with a common constant, taking rounding into account.
:::

::: esercizio Fly-by of an asteroid: putting the model together [base]
An asteroid approaches a planet with positive orbital energy relative to the planet. Without collision and neglecting the atmosphere and other bodies, describe the shape of the trajectory, the sign of the energy on leaving and how the direction of the velocity changes.

![](fig/physics-12-40.svg "305x181")
>>> soluzione
**Setting up.**
With positive energy the ideal relative trajectory is a hyperbola. Gravity accelerates the asteroid during the approach and slows it down during the departure; at equal distances, the magnitude of the velocity is the same on the way in and on the way out by conservation of energy. The energy remains positive and the body is not captured. The direction of the velocity, however, is deflected towards the planet, producing a scattering angle.
:::

### Summary problems: gravitation {#problemi-di-sintesi-gravitazione}

::: esercizio Gravitational acceleration of the Earth [medio]
Using $M_T=5.972\times10^{24}\,\mathrm{kg}$ and $R_T=6.371\times10^6\,\mathrm{m}$, calculate $g$ at the surface.
>>> soluzione
**Field.**  $g=GM_T/R_T^2=9.82\un{m/s^2}$.
:::

::: esercizio Gravity in low orbit [avanzato]
Calculate the gravitational acceleration at a height of $400\un{km}$ above the Earth.
>>> soluzione
**Distance from the centre.**  $r=R_T+h$.

**Field.**  $g(r)=GM_T/r^2=8.69\un{m/s^2}$, still about $88.5\%$ of the surface value. Weightlessness in orbit is due to free fall; gravity is far from zero.
:::

::: esercizio Field inside a uniform Earth [avanzato]
Assuming a uniform density for the Earth, what would $g$ be at half the Earth’s radius in relation to the surface value?
>>> soluzione
**Enclosed mass.**  $M(r)=M_T(r/R_T)^3$.

**Field.**  $g(r)=GM(r)/r^2=g_s(r/R_T)$. At $r=R_T/2$, $g=g_s/2$. The result changes for the real Earth, whose density is not uniform.
:::

::: esercizio Gravitational potential at the surface [medio]
Calculate the Earth’s gravitational potential at the surface, taking zero at infinity.
>>> soluzione
**Definition.**

$$\Phi(R_T)=-\frac{GM_T}{R_T}=-6.26\times10^{7}\un{J/kg}.$$

The value is the potential energy per unit mass.
:::

::: esercizio Lunar tidal gradient [avanzato]
Estimate the difference in lunar acceleration between two points separated radially by $2\un{m}$ at the mean Earth–Moon distance $r=3.844\times10^8\,\mathrm{m}$.
>>> soluzione
**Linearisation.**  $|dg/dr|=2GM/r^3$.

$$\Delta g\simeq\frac{2GM_L}{r^3}L=3.45\times10^{-13}\un{m/s^2}.$$

The tiny value shows why tidal effects require large extents or sensitive measurements.
:::

::: esercizio Roche limit for a fluid satellite [medio]
Estimate the Roche limit of a fluid satellite with density $1000\un{kg/m^3}$ around the Earth, using $d\simeq2.44R_T(\rho_T/\rho_s)^{1/3}$ and $\rho_T=5515\,\mathrm{kg/m^3}$.
>>> soluzione
**Substitution.**

$$d=2.75\times10^{7}\un{m}=2.75\times10^{4}\un{km}$$

from the centre of the Earth. The formula depends on the structure and internal strength of the satellite.
:::

::: esercizio Schwarzschild radius of the Sun [medio]
Calculate the Schwarzschild radius of the Sun with $M_S=1.989\times10^{30}\,\mathrm{kg}$.
>>> soluzione
**Formula.**

$$r_s=\frac{2GM_S}{c^2}=2954\un{m}=2.95\un{km}.$$

The real Sun has a much larger radius and is not a black hole.
:::

::: esercizio Deflection of light at the solar limb [avanzato]
In the weak-field limit of general relativity, the deflection of a ray grazing the Sun is $\alpha=4GM/(c^2b)$. Calculate it for $b=R_S=6.957\times10^8\,\mathrm{m}$.
>>> soluzione
**Angle.**

$$\alpha=8.49\times10^{-6}\un{rad}.$$

**Arcseconds.**  Multiplying by $206265$, $\alpha=1.75”$.
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course book, the *Dispensa di fisica* (sections 4.1-4.5, 4.11, 4.13 and materials from sections 4.14), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. G. J. Toomer, *Ptolemy’s Almagest*, Duckworth, London, 1984.
2. N. Copernicus, *De revolutionibus orbium coelestium*, Nuremberg, 1543; English translation by E. Rosen, Johns Hopkins University Press, Baltimore, 1992.
3. T. S. Kuhn, *The Copernican Revolution: Planetary Astronomy in the Development of Western Thought*, Harvard University Press, Cambridge (MA), 1957.
4. J. L. E. Dreyer, *Tycho Brahe: A Picture of Scientific Life and Work in the Sixteenth Century*, Adam and Charles Black, Edinburgh, 1890.
5. J. Kepler, *Astronomia nova*, Prague, 1609; English translation by W. H. Donahue, Cambridge University Press, Cambridge, 1992.
6. J. Kepler, *Harmonices mundi*, Linz, 1619; English translation by E. J. Aiton, A. M. Duncan and J. V. Field, American Philosophical Society, Philadelphia, 1997.
7. G. Galilei, *Sidereus Nuncius*, Venice, 1610; English translation and introduction by A. Van Helden, University of Chicago Press, Chicago, 1989.
8. Museo Galileo, *Le fasi di Venere*, digital scientific catalogue, [https://catalogue.museogalileo.it/indepth/PhasesVenus.html](https://catalogue.museogalileo.it/indepth/PhasesVenus.html) (accessed 15 July 2026).
9. G. Galilei, *Discorsi e dimostrazioni matematiche intorno a due nuove scienze*, Elsevier, Leiden, 1638; English translation by S. Drake, *Two New Sciences*, University of Wisconsin Press, Madison, 1974.
10. I. Newton, *The Principia: Mathematical Principles of Natural Philosophy*, new translation by I. B. Cohen and A. Whitman, University of California Press, Berkeley, 1999; original Latin edition, London, 1687.
11. R. S. Westfall, *Never at Rest: A Biography of Isaac Newton*, Cambridge University Press, Cambridge, 1980.
12. P. J. Mohr, D. B. Newell, B. N. Taylor and E. Tiesinga, “CODATA recommended values of the fundamental physical constants: 2022”, *Journal of Physical and Chemical Reference Data*, vol. 54, 033105, 2025, doi: 10.1063/5.0279860; values available from NIST, [https://physics.nist.gov/constants/](https://physics.nist.gov/constants/) (accessed 15 July 2026).
13. H. Cavendish, “Experiments to Determine the Density of the Earth”, *Philosophical Transactions of the Royal Society of London*, vol. 88, 1798, pp. 469–526.
14. C. V. Boys, “On the Newtonian Constant of Gravitation”, *Philosophical Transactions of the Royal Society A*, vol. 186, 1895, pp. 1–72.
15. P.-S. Laplace, *Traité de mécanique céleste*, 5 vols., Paris, 1799–1825.
16. C. F. Gauss, *Allgemeine Lehrsätze in Beziehung auf die im verkehrten Verhältnisse des Quadrats der Entfernung wirkenden Anziehungs- und Abstossungs-Kräfte*, Leipzig, 1840.
17. U. Le Verrier, “Théorie du mouvement de Mercure”, *Annales de l’Observatoire impérial de Paris*, vol. 5, 1859, pp. 1–196.
18. A. Einstein, “Erklärung der Perihelbewegung des Merkur aus der allgemeinen Relativitätstheorie”, *Sitzungsberichte der Königlich Preussischen Akademie der Wissenschaften*, 1915, pp. 831–839.
