---
unit: physics-13
titolo: Circular orbits
sottotitolo: Orbits, Kepler’s laws, energy and missions
volume: Physics volume
fonte: Dispensa di fisica, sections 4.6-4.10, 4.12 and materials from sections 2.22, 3.10, 4.14, 4.15, 4.16
origine: dispensa
---
## Before you start {#apertura}

The probe must stay on a circular orbit around an ideal source. To every radius there corresponds a single speed compatible with the centripetal acceleration supplied by gravity, and the mass of the probe cancels out in the calculation: whoever plans the manoeuvre chooses the radius and obtains the speed from it.

The chapter presents the orbit as a continuous fall, Kepler’s three laws, the energy of orbits and escape velocity, the effective potential and the classification of orbits, satellites and space missions, perturbations and Lagrange points. The final sections collect case studies, activities with public data and the list of formulas of gravitation. The chapter uses the [law of gravitation](unit:physics-12) and the [energy balance](unit:physics-08).

## An orbit is a continuous fall {#s-4-6}

Consider a satellite of mass $m$ on a circular orbit of radius $r$ around a body of mass $M$, with $M\gg m$. The gravitational force supplies the centripetal force:

$$G\frac{Mm}{r^2}=m\frac{v^2}{r}.$$

The mass of the satellite cancels out:

::: legge Speed of a circular orbit
$$v_c=\sqrt{\frac{GM}{r}}.$$
:::

The period is

::: legge Period of a circular orbit
$$T=\frac{2\pi r}{v_c}
=2\pi\sqrt{\frac{r^3}{GM}}.$$
:::

As the orbital radius increases, the circular speed decreases and the period increases. A satellite farther away travels along a longer circumference and moves more slowly.

::: esempio Ideal low Earth orbit
For $r=R_T+h\approx6.771\times10^{6}\un{m}$ and $GM_T\approx3.986\times10^{14}\un{m^3/s^2}$,

$$v_c=\sqrt{\frac{3.986\times10^{14}}{6.771\times10^6}}
\approx7.67\un{km/s}.$$

The period is

$$T=2\pi\sqrt{\frac{(6.771\times10^6)^3}{3.986\times10^{14}}}
\approx5.55\times10^{3}\un{s}\approx92.5\un{min}.$$

The calculation neglects the atmosphere, the flattening and the non-spherical harmonics of the Earth’s field, as well as the perturbations of the Moon and the Sun.
:::

::: storia “Newton’s cannon”
In a famous conceptual construction Newton imagined a projectile fired horizontally from the top of a very high mountain. At increasing speed the projectile falls farther and farther away; at a suitable speed the Earth’s surface curves away as quickly as the projectile falls. The orbit is therefore a fall that never reaches the ground. The image is no practical method of launch, and it clarifies the unity between ballistic trajectory and orbital motion  [1](#fonti).
:::

::: quotidiano Microgravity
In an orbiting vehicle astronauts and objects undergo almost the same gravitational acceleration. Since there is no surface that supports them, their apparent weight is very small. The term *microgravity* is a reminder that there remain residual accelerations due to gravitational gradients, rotations, vibrations and atmospheric drag.
:::

## Kepler’s three laws {#s-4-7}

### First law: elliptical orbits {#prima-legge-orbite-ellittiche}

A planet travels along an ellipse with the Sun at one of the foci. An ellipse is characterised by its semi-major axis $a$ and by its eccentricity $e$, with $0\le e<1$ for a bound elliptical orbit. The distances at perihelion and at aphelion are

$$r_p=a(1-e),
\qquad
r_a=a(1+e).$$

For $e=0$ the ellipse becomes a circle.

![](fig/physics-13-01.svg "394x197")

### Second law: equal areas in equal times {#seconda-legge-aree-uguali-in-tempi-uguali}

The segment that joins the Sun to the planet sweeps out equal areas in equal intervals of time. Close to perihelion the segment is short, and to sweep out the same area the planet must run faster; close to aphelion the segment is long and the planet slows down. The Earth, for example, moves at about 30.3 km/s at the beginning of January and at about 29.3 km/s at the beginning of July.

The law is a consequence of the conservation of angular momentum: the force of gravity is directed towards the Sun and has no torque with respect to the Sun. At perihelion and at aphelion the velocity is perpendicular to the radius, so

$$r_p\,v_p=r_a\,v_a.$$

An orbit with eccentricity $e$ therefore has $v_p/v_a=r_a/r_p=(1+e)/(1-e)$.

### Third law: period and semi-major axis {#terza-legge-periodo-e-semiasse-maggiore}

For bodies that orbit the same dominant mass $M$,

::: legge Kepler’s third law in Newtonian form
$$T^2=\frac{4\pi^2}{GM}a^3.$$
:::

For two comparable masses, $M$ must be replaced with $M+m$:

$$T^2=\frac{4\pi^2}{G(M+m)}a^3,$$

where $a$ is the semi-major axis of the relative separation between the two bodies. Both orbit their common centre of mass.

::: errore The Sun does not occupy the centre of the ellipse
The Sun is at a focus, away from the geometrical centre. Moreover, in the real problem, both Sun and planet orbit the centre of mass. The approximation of a Sun at rest is excellent for planets of much smaller mass, though it is not exact.
:::

## Energy of orbits and escape velocity {#s-4-8}

The mechanical energy of a mass $m$ in the field of $M$ is

$$E=\frac12mv^2-\frac{GMm}{r}.$$

The sign of the energy allows a first classification:

- $E<0$: bound motion; if the angular momentum is not zero, the trajectory is an ellipse, with the circle as a special case;
- $E=0$: motion at the limit of escape; with non-zero angular momentum, the trajectory is parabolic;
- $E>0$: unbound motion; with non-zero angular momentum, the trajectory is hyperbolic.

Purely radial motions, with zero angular momentum, are degenerate cases and do not have the shape of the non-degenerate conics just listed.

For a circular orbit, using $v_c^2=GM/r$,

$$K=\frac{GMm}{2r},
\qquad
U=-\frac{GMm}{r},
\qquad
E=-\frac{GMm}{2r}.$$

The total orbital mechanical energy is negative and equal to half the potential energy.

The formulas that follow assume at first a dominant mass $M$ treated as fixed and a much smaller orbiting mass $m$. In the general two-body problem the vis-viva equation uses the parameter $G(M+m)$ and the relative velocity; the total orbital energy stays $-GMm/(2a)$, with $a$ the semi-major axis of the relative separation.

For an elliptical orbit of semi-major axis $a$,

::: legge Energy of an elliptical orbit
$$E=-\frac{GMm}{2a}.$$
:::

Combining this relation with the energy at a point we obtain the vis-viva equation:

::: legge Vis-viva equation
$$v^2=GM\left(\frac{2}{r}-\frac{1}{a}\right).$$
:::

It allows the speed to be calculated at any distance $r$ along a Keplerian orbit.

The minimum initial speed that makes it possible to reach infinite distance with zero final speed is

::: legge Escape velocity
$$v_{\mathrm{esc}}=\sqrt{\frac{2GM}{R}}=\sqrt{2}\,v_c(R).$$
:::

The formula does not mean that a rocket must reach that speed instantaneously at the ground. A powered vehicle goes on receiving energy during its climb and must face atmospheric drag and gravity losses.

::: esempio Energy to take a satellite to a higher orbit
For a mass $m$ on a circular orbit, the energy is $E=-GMm/(2r)$. Going from $r_1$ to $r_2>r_1$,

$$\Delta E=\frac{GMm}{2}\left(\frac1{r_1}-\frac1{r_2}\right)>0.$$

Energy must be supplied, even though the final speed of the higher circular orbit is lower. The apparent paradox is resolved by observing that the potential energy increases more than the kinetic energy decreases.
:::

::: storia Halley and the prediction of a comet
In 1705 Edmond Halley compared the orbits of the comets observed in 1531, 1607 and 1682 and proposed that they were passages of the same body, perturbed mostly by Jupiter and Saturn. He predicted a return around 1758; the comet was observed again and took his name. It was a spectacular demonstration of the predictive power of Newtonian gravitation, and the prediction also required the perturbations of the planets to be considered  [2, 3](#fonti).
:::

## Effective potential and classification of orbits {#s-4-9}

In a central field the angular momentum $L$ is conserved and the motion stays in a plane. Separating the radial motion from the angular one, the energy can be written as

$$E=\frac12m\dot r^2+U_{\mathrm{eff}}(r),
\qquad
U_{\mathrm{eff}}(r)=-\frac{GMm}{r}+\frac{L^2}{2mr^2}.$$

The second term introduces no new interaction: it represents in the radial problem the kinetic cost associated with angular momentum.

::: approfondimento Proof: condition for a circular orbit
**Assumptions.** Newtonian field of a central mass $M$, orbiting mass $m$ and constant angular momentum $L$.

**Steps.** A circular orbit corresponds to an extremum of the effective potential:

$$\frac{\dd U_{\mathrm{eff}}}{\dd r}=\frac{GMm}{r^2}-\frac{L^2}{mr^3}=0.$$

From which

$$L^2=GMm^2r.$$

Since $L=mvr$, it follows that $v^2=GM/r$.

**Physical meaning.** The usual formula for the orbital speed is the condition of radial equilibrium in the effective potential. The minimum is stable in the Newtonian problem.

**Limits of validity.** The treatment neglects perturbations, a non-spherical distribution of the mass, drag and relativistic corrections.
:::

![The radial turning points are the intersections between the total energy and the effective potential.](fig/physics-13-02.svg "355x366")

## Artificial satellites and space missions {#s-4-10}

An artificial satellite is a body placed on an orbital trajectory by a launcher. The choice of the orbit depends on the mission.

- Low Earth orbits have periods of the order of an hour and a half and are used for observation, research and human flights.
- Polar orbits cross regions close to the poles and make it possible to observe progressively a large part of the Earth’s surface.
- A geosynchronous orbit has a period equal to the Earth’s sidereal day. If it is circular, equatorial and travelled in the same direction as the Earth’s rotation, it is geostationary and the satellite looks still with respect to the ground.
- Highly eccentric orbits can offer long apparent dwell times above certain regions.

The geostationary radius is obtained by setting $T$ equal to the sidereal day:

$$r_{\mathrm{geo}}=\left(\frac{GMT^2}{4\pi^2}\right)^{1/3}.$$

The altitude is $h=r_{\mathrm{geo}}-R_T$.

::: esempio Geostationary altitude
With $T=86164\un{s}$ and $GM_T=3.986\times10^{14}\un{m^3/s^2}$,

$$r_{\mathrm{geo}}\approx4.2164\times10^{7}\un{m}.$$

For an altitude above the equator the Earth’s equatorial radius $R_{\mathrm{eq}}\approx6378.1\un{km}$ is subtracted, in place of the mean radius:

$$h\approx3.5786\times10^{7}\un{m}\approx35786\un{km}.$$

In the ideal model the orbit must be circular, equatorial and prograde to be geostationary; in practice station-keeping manoeuvres are needed  [4](#fonti).
:::

### Changing orbit {#cambiare-orbita}

A tangential impulse changes energy and angular momentum. If it is applied at a point where the radial velocity is zero, that is, at an apsis, an impulse in the direction of motion keeps that point as an apsis and raises the opposite apsis; a retrograde impulse lowers it. At a general point the new orbit need not have an apsis at the point of the impulse. To pass between two coplanar circular orbits a transfer ellipse tangent to both can be used, called a Hohmann transfer. The exact calculation of the impulses uses the vis-viva equation; here what matters most is the physical principle: engines change the velocity at chosen points, and in this way they transform the whole trajectory, without “pushing upwards” for the whole mission.

::: errore A push forwards can lead to a lower final orbital speed
Starting from a circular orbit, a prograde tangential impulse small enough not to produce escape places the satellite on an elliptical orbit whose perigee coincides with the point of the manoeuvre. During the climb the speed decreases while the potential energy increases. After a second impulse that circularises the orbit at apogee, the final speed is lower than that of the first circular orbit, and the total mechanical energy is greater.
:::

::: storia From the theory of orbits to the space age
Newtonian mechanics was applied for centuries to planets, comets and double stars before artificial satellites existed. The launch of Sputnik 1 in 1957 turned the artificial orbit into an operational technology. Since then orbital mechanics has become essential for telecommunications, meteorology, navigation, Earth observation and planetary science. Real missions require more complete models than those of the two-body problem: the non-spherical shape of the Earth, the atmosphere, radiation pressure and the perturbations of Sun and Moon  [5, 6, 7](#fonti).
:::

## Perturbations, three bodies and Lagrange points {#s-4-12}

The ideal two-body problem admits exact conic orbits. In a real system other bodies, the non-spherical shape of the sources and non-gravitational forces act too. If these contributions are small, the Keplerian orbit remains the first approximation and its parameters vary slowly. In this way perturbations become measurable signals: they can test the model, reveal unobserved masses or point to neglected effects.

::: storia Neptune: a discovery guided by perturbations
In the nineteenth century the observed orbit of Uranus showed differences from the predictions based on the known planets. John Couch Adams and Urbain Le Verrier independently calculated the possible position of a perturbing planet. In 1846 Johann Gottfried Galle and Heinrich d’Arrest observed Neptune close to the position predicted by Le Verrier. The episode is no proof that every anomaly implies a new planet: it was a success obtained because the model, the data and the quantitative prediction were sufficiently precise  [8, 9](#fonti).
:::

In the circular restricted three-body problem we consider two large masses on a circular orbit and a third mass so small that it does not influence them. In a frame that rotates with the two masses there are five positions of relative equilibrium, called Lagrange points. The collinear points $L_1$, $L_2$ and $L_3$ are unstable. The triangular points $L_4$ and $L_5$ are linearly stable only if the mass parameter $\mu=m_2/(m_1+m_2)$ is smaller than about $0.0385$; the condition is amply satisfied, for example, in the Sun-Earth and Sun-Jupiter systems  [10](#fonti).

::: approfondimento Why a vehicle does not stay exactly still at a Lagrange point
Missions associated with the collinear points, such as $L_1$ and $L_2$, often travel along halo or Lissajous orbits around the region of equilibrium, instead of staying at the mathematical point. The collinear points are unstable and the real system is perturbed, so periodic station-keeping manoeuvres are needed. $L_4$ and $L_5$ have different properties when the stability condition is satisfied. The equilibrium must be interpreted in the rotating frame and depends on gravity and orbital motion together  [11, 12](#fonti).
:::

## Case studies and experimental activities {#casi}

### Case study: finding the mass of a planet from a satellite {#caso-di-studio-determinare-la-massa-di-un-pianeta-da-un-sate}

If a satellite travels along an almost circular orbit of radius $r$ and period $T$, the third law gives

$$M\approx\frac{4\pi^2r^3}{GT^2}.$$

The mass of the planet is inferred from the dynamical response of a body that moves in its field, with no balance involved. If the mass of the satellite is not negligible, $M+m$ is what is determined.

### Experimental activity: reconstructing an orbit from public data {#attivita-sperimentale-ricostruire-un-orbita-da-dati-pubblici}

**Aim.**  to check Kepler’s third law for satellites of the same central body and to estimate the gravitational parameter $GM$.

**Materials or data.**  a table of periods and semi-major axes taken from a stated source, a calculator or a spreadsheet.

**Procedure.**

1. Select natural satellites of the same planet and record $T$ and $a$ in consistent units.
2. Calculate $T^2$ and $a^3$ with a number of figures suited to the initial data.
3. Plot $T^2$ as a function of $a^3$ and fit a straight line passing, within the uncertainty, through the origin.
4. Obtain $GM=4\pi^2/(\text{slope})$.

**Check and discussion.**  state source, units and significant figures; do not confuse semi-major axis, instantaneous distance and altitude above the surface. Examine the deviations from the line before attributing them to a limit of the theory.

### Experimental activity: elementary numerical simulation of an orbit {#attivita-sperimentale-simulazione-numerica-elementare-di-un-}

**Aim.**  to integrate an orbit numerically and to distinguish the physical evolution from the error introduced by the algorithm.

**Materials or data.**  a spreadsheet or a short program, a value of $GM$ and stated initial conditions.

**Numerical model.**  with step $\Delta t$, the symplectic Euler scheme updates

$$\vect a_k=-\frac{GM}{|\vect r_k|^3}\vect r_k,
\qquad
\vect v_{k+1}=\vect v_k+\vect a_k\Delta t,
\qquad
\vect r_{k+1}=\vect r_k+\vect v_{k+1}\Delta t.$$

**Procedure.**

1. Choose the initial position and velocity, checking their units and orders of magnitude.
2. Calculate one orbital period or more with an initial time step.
3. Plot the trajectory and the specific mechanical energy at every step.
4. Repeat with $\Delta t$ halved and compare orbit, period and energy error.

**Check and discussion.**  the scheme does not conserve energy exactly; for regular problems and suitable steps the error often stays limited and oscillating, whereas steps that are too large, close encounters and singularities can produce instability. A numerically altered trajectory must not be automatically interpreted as a new physical effect.

## Summary and self-check {#sintesi}

::: sintesi Self-check
1. Why does an astronaut in orbit have almost zero apparent weight in spite of being in an intense gravitational field?
2. What is the difference between gravitational field, potential and potential energy?
3. Why is a planet faster at perihelion?
4. Why is a satellite on a higher circular orbit slower and yet has greater orbital mechanical energy?
5. Which conditions make a satellite geostationary?
6. Why do tides depend on the gradient of the field, as well as on its value?
7. In what sense do the discovery of Neptune and the anomaly of Mercury suggest two different scientific reactions to a disagreement between theory and observation?
:::

::: sintesi Conceptual summary
Newtonian gravitation unifies fall and orbit by means of a central inverse-square force. The field describes the action per unit of mass, the potential organises the energy balance, angular momentum explains the law of areas and energy distinguishes bound orbits from escape trajectories. Kepler’s laws emerge as a geometrical description of gravitational motion. Satellites, tides and perturbations show the power and the limits of the two-body model. The historical discussion highlights that observations, instruments, mathematics and theoretical interpretations developed together.
:::

::: approfondimento Small oscillations in gravitational systems
Almost circular orbits and librational motions provide examples of small oscillations about stable configurations. Tides and orbital resonances also show how different degrees of freedom can be coupled.
:::

::: sintesi Short test: field and orbits
Adopt the Newtonian model of a spherical source and neglect perturbations and drag.

1. At the surface of a planet of radius $R$ the field has magnitude $g_0$. What is it at altitude $h=R$? Distinguish altitude and distance from the centre.
2. The radius of a circular orbit becomes four times as large. How do the orbital speed and the period around the same central mass change?
3. A satellite on a circular orbit has kinetic energy $K$. What are the gravitational potential energy and the total mechanical energy, setting $U=0$ at infinity?
4. A system is much smaller than its distance from the source. For the same source and size of the system, how do the gravitational field and the radial tidal effect change when the distance doubles?
:::

::: approfondimento Essential answers: gravitation
1. The distance is $r=R+h=2R$, so $g=g_0/4$. Go back to *Spherical bodies and gravity close to the surface*.
2. $v\propto r^{-1/2}$: the speed is halved. $T\propto r^{3/2}$: the period becomes eight times as long. Go back to *An orbit is a continuous fall*.
3. $U=-2K$ and $E=K+U=-K$. The negative sign indicates a bound state. Go back to *Energy of orbits and escape velocity*.
4. The field becomes $1/4$; the tidal effect, in the limit of small size compared with the distance, becomes $1/8$. Go back to *Tides, gravitational gradients and the Roche limit*.
:::

## Annotated list of formulas {#formulario}

The relations collected here hold in the Newtonian model and, unless otherwise indicated, in the limit in which a dominant mass can be treated as a central source. Before using them, distinguish orbital radius, altitude above the surface, semi-major axis and instantaneous distance.

::: legge Essential relations
$$F=G\frac{m_1m_2}{r^2},
\qquad
\vect g=-G\frac{M}{r^2}\vers r,
\qquad
U=-\frac{GMm}{r},$$

$$v_c=\sqrt{\frac{GM}{r}},
\qquad
T=2\pi\sqrt{\frac{r^3}{GM}},
\qquad
v_{\mathrm{esc}}=\sqrt{\frac{2GM}{R}},$$

$$T^2=\frac{4\pi^2}{GM}a^3,
\qquad
E=-\frac{GMm}{2a},
\qquad
v^2=GM\left(\frac2r-\frac1a\right).$$
:::

## Glossary {#glossario}

- **Barycentre**: Centre of mass orbited by two gravitationally bound bodies.
- **Eccentricity**: Dimensionless parameter that describes how much a conic orbit departs from a circle; for an ellipse $0\le e<1$.
- **Angular momentum**: Rotational quantity defined, for a particle, by $\vect r\times\vect p$ with respect to a specified pole.
- **Orbit**: Trajectory of a body subject mostly to a gravitational interaction; it can be bound or unbound.
- **Lagrange point**: Position of relative equilibrium in the restricted three-body problem, described in a frame that rotates with the two main masses.
- **Orbital radius**: Instantaneous distance between the orbiting body and the centre of the central body; on an elliptical orbit it varies with time.
- **Semi-major axis**: Half of the major axis of an ellipse; in Keplerian orbits it determines the period and the orbital mechanical energy.
- **Orbital**: One-electron wave function or an approximation of it; it differs from a classical trajectory.

## Exercises {#esercizi}

The exercises follow those of the course notes. Every solution is hidden until you open it: first try to set up the problem on your own.

### Circular orbits, Kepler’s laws and energy {#orbite-circolari-leggi-di-keplero-ed-energia}

::: esercizio Speed of a satellite in low orbit [base]
Calculate the circular speed at an altitude $h=300\un{km}$ above the Earth. Use $R_T=6371\un{km}$ and $GM_T=3.986\times10^{14}\un{m^3/s^2}$.

![](fig/physics-13-03.svg "157x166")
>>> soluzione
**Setting up.**
The orbital radius is

$$r=R_T+h=(6371+300)\,\mathrm{km}=6.671\times10^{6}\un{m}.$$

$$v_c=\sqrt{\frac{GM_T}{r}}
=\sqrt{\frac{3.986\times10^{14}}{6.671\times10^6}}
\approx7.73\un{km/s}.$$
:::

::: esercizio Period from the orbital speed [base]
For the satellite of the previous exercise calculate the period using $T=2\pi r/v$ and convert it to minutes.

![](fig/physics-13-04.svg "155x177")
>>> soluzione
**Setting up.**
With $r=6.671\times10^{6}\un{m}$ and $v=7.73\times10^{3}\un{m/s}$,

$$T=\frac{2\pi r}{v}
\approx\frac{2\pi(6.671\times10^6)}{7.73\times10^3}
\approx5.42\times10^{3}\un{s}.$$

$$T\approx\frac{5420}{60}=90.3\un{min}.$$
:::

::: esercizio Radius of a geostationary orbit [base]
Set $T=86164\un{s}$ and calculate the geostationary radius with $GM_T=3.986\times10^{14}\un{m^3/s^2}$. Then find the altitude above the equator using $R_{\mathrm{eq}}=6378.1\un{km}$.

![](fig/physics-13-05.svg "211x204")
>>> soluzione
**Setting up.**

$$r=\left(\frac{GMT^2}{4\pi^2}\right)^{1/3}
\approx\left(\frac{(3.986\times10^{14})(86164)^2}{4\pi^2}\right)^{1/3}
\approx4.216\times10^{7}\un{m}.$$

The altitude is

$$h=r-R_{\mathrm{eq}}\approx4.2164\times10^7-6.3781\times10^6
\approx3.5786\times10^{7}\un{m}=35786\un{km}.$$
:::

::: esercizio Period of a planet from the third law [base]
A planet orbits the Sun with a semi-major axis $a=4$ times the Earth’s. Express its period in terrestrial years, neglecting the mass of the planet.

![](fig/physics-13-06.svg "201x191")
>>> soluzione
**Setting up.**
For bodies around the same Sun,

$$\left(\frac{T}{T_T}\right)^2=\left(\frac{a}{a_T}\right)^3=4^3=64.$$

Hence

$$\frac{T}{T_T}=8.$$

The period is $8\un{years}$ (terrestrial years).
:::

::: esercizio Mass of a planet from a moon [medio]
A moon travels along an almost circular orbit of radius $r=2.0\times10^{8}\un{m}$ in $T=4.0\times10^{5}\un{s}$. Neglecting the mass of the moon, estimate the mass of the planet.

![](fig/physics-13-07.svg "173x195")
>>> soluzione
**Setting up.**
From the third law,

$$M=\frac{4\pi^2r^3}{GT^2}.$$

$$M=\frac{4\pi^2(2.0\times10^8)^3}{(6.67430\times10^{-11})(4.0\times10^5)^2}
\approx2.96\times10^{25}\un{kg}.$$

The relation also holds for an elliptical orbit if $r$ is replaced by the semi-major axis $a$. The uncertainty therefore depends mostly on how well the value supplied represents $a$ and on the precision of $a$ and $T$.
:::

::: esercizio Perihelion, aphelion and eccentricity [base]
An asteroid has perihelion distance $r_p=1.2\un{au}$ and aphelion distance $r_a=4.8\un{au}$. Calculate the semi-major axis and the eccentricity.

![](fig/physics-13-08.svg "164x131")
>>> soluzione
**Setting up.**

$$a=\frac{r_p+r_a}{2}=\frac{1.2+4.8}{2}=3.0\un{au}.$$

Since $r_a-r_p=2ae$,

$$e=\frac{r_a-r_p}{r_a+r_p}
=\frac{4.8-1.2}{4.8+1.2}=0.60.$$
:::

::: esercizio Ratio between the speeds at perihelion and at aphelion [base]
For an elliptical orbit with $r_p=2.0\times10^{10}\un{m}$ and $r_a=5.0\times10^{10}\un{m}$, use the conservation of angular momentum to find $v_p/v_a$.

![](fig/physics-13-09.svg "187x146")
>>> soluzione
**Setting up.**
At perihelion and at aphelion the velocity is perpendicular to the radius. The conservation of $L=mrv$ gives

$$mr_pv_p=mr_av_a.$$

Hence

$$\frac{v_p}{v_a}=\frac{r_a}{r_p}=\frac{5.0}{2.0}=2.5.$$

The body is two and a half times as fast at perihelion.
:::

::: esercizio Binary system and barycentre [medio]
Two stars of masses $M_1=2M_2$ travel along circular orbits around the barycentre and have a constant separation $a=3.0\times10^{11}\un{m}$. Find the distances $r_1$ and $r_2$ from the barycentre and write the period as a function of $M_2$.

![](fig/physics-13-10.svg "220x95")
>>> soluzione
**Setting up.**
The barycentre satisfies $M_1r_1=M_2r_2$ and $r_1+r_2=a$. With $M_1=2M_2$,

$$2r_1=r_2,\qquad3r_1=a.$$

Hence

$$r_1=\frac a3=1.0\times10^{11}\un{m},\qquad
r_2=\frac{2a}{3}=2.0\times10^{11}\un{m}.$$

The general third law gives

$$T=2\pi\sqrt{\frac{a^3}{G(M_1+M_2)}}
=2\pi\sqrt{\frac{a^3}{3GM_2}}.$$
:::

### Escape, satellites and orbital transfers {#fuga-satelliti-e-trasferimenti-orbitali}

::: esercizio Escape velocity from the Earth [base]
Use $GM_T=3.986\times10^{14}\un{m^3/s^2}$ and $R_T=6.371\times10^{6}\un{m}$ to calculate the ideal escape velocity from the Earth’s surface.

![](fig/physics-13-11.svg "116x214")
>>> soluzione
**Setting up.**

$$v_{esc}=\sqrt{\frac{2GM_T}{R_T}}
=\sqrt{\frac{2(3.986\times10^{14})}{6.371\times10^6}}
\approx1.119\times10^{4}\un{m/s}.$$

So $v_{esc}\approx11.2\un{km/s}$. The value neglects the atmosphere and the Earth’s rotation.
:::

::: esercizio Calculating the escape velocity from the Moon [base]
Calculate the escape velocity from the Moon using $M_L=7.35\times10^{22}\un{kg}$ and $R_L=1.74\times10^{6}\un{m}$.

![](fig/physics-13-12.svg "191x151")
>>> soluzione
**Setting up.**

$$v_{esc,L}=\sqrt{\frac{2GM_L}{R_L}}
=\sqrt{\frac{2(6.67430\times10^{-11})(7.35\times10^{22})}{1.74\times10^6}}
\approx2.37\un{km/s}.$$

It is much lower than the Earth’s because of the smaller mass and the different compactness of the Moon.
:::

::: esercizio Total energy of a circular orbit [medio]
A satellite of mass $1200\un{kg}$ travels along a circular Earth orbit of radius $r=7.0\times10^{6}\un{m}$. Calculate the kinetic, potential and total energy. Use $GM_T=3.986\times10^{14}\un{m^3/s^2}$.

![](fig/physics-13-13.svg "187x177")
>>> soluzione
**Setting up.**
For a circular orbit,

$$K=\frac{GMm}{2r},\quad U=-\frac{GMm}{r},\quad E=-\frac{GMm}{2r}.$$

$$K=\frac{(3.986\times10^{14})(1200)}{2(7.0\times10^6)}\approx3.42\times10^{10}\un{J},$$

$$U\approx-6.83\times10^{10}\un{J},\qquad E\approx-3.42\times10^{10}\un{J}.$$

We check that $U=-2K$ and $E=-K$.
:::

::: esercizio Energy to raise a circular orbit [base]
A satellite of mass $500\un{kg}$ passes ideally from a circular orbit of radius $r_1=7.0\times10^{6}\un{m}$ to one of radius $r_2=1.4\times10^{7}\un{m}$. Calculate the increase in mechanical energy.

![](fig/physics-13-14.svg "208x196")
>>> soluzione
**Setting up.**

$$\Delta E=E_2-E_1=\frac{GMm}{2}\left(\frac1{r_1}-\frac1{r_2}\right).$$

$$\Delta E=\frac{(3.986\times10^{14})(500)}{2}
\left(\frac1{7.0\times10^6}-\frac1{1.4\times10^7}\right)
\approx7.12\times10^{9}\un{J}.$$

The energy increases even though the final circular speed is lower.
:::

::: esercizio Speed at perigee with the vis-viva equation [medio]
An Earth satellite has semi-major axis $a=1.0\times10^{7}\un{m}$ and perigee $r_p=7.0\times10^{6}\un{m}$. Calculate the speed at perigee.

![](fig/physics-13-15.svg "166x146")
>>> soluzione
**Setting up.**

$$v_p=\sqrt{GM_T\left(\frac2{r_p}-\frac1a\right)}.$$

$$v_p=\sqrt{3.986\times10^{14}
\left(\frac2{7.0\times10^6}-\frac1{1.0\times10^7}\right)}
\approx8.60\un{km/s}.$$

The speed exceeds the circular one at the same radius because the orbit goes on to greater distances.
:::

::: esercizio Classifying a trajectory from its energy [base]
A probe of mass $m$ is at a distance $r$ from a planet and has tangential velocity $v=1.2\sqrt{GM/r}$. Find the sign of the energy and classify the ideal trajectory.

![](fig/physics-13-16.svg "207x185")
>>> soluzione
**Setting up.**

$$E=\frac12m(1.2^2GM/r)-\frac{GMm}{r}
=\left(0.72-1\right)\frac{GMm}{r}
=-0.28\frac{GMm}{r}<0.$$

The energy is negative: the trajectory is bound and elliptical. The speed exceeds the circular one and stays below the escape velocity $\sqrt2v_c\approx1.414v_c$.
:::

::: esercizio Speed at infinity after escape [medio]
A probe leaves the surface of a body with speed $v_0=1.10v_{esc}$. Neglecting the atmosphere and later propulsion, find the residual speed $v_\infty$ as a function of $v_{esc}$.

![](fig/physics-13-17.svg "99x215")
>>> soluzione
**Setting up.**
Conserving the energy per unit of mass,

$$\frac12v_0^2-\frac{GM}{R}=\frac12v_\infty^2.$$

Since $v_{esc}^2=2GM/R$,

$$v_\infty^2=v_0^2-v_{esc}^2=(1.10^2-1)v_{esc}^2=0.21v_{esc}^2.$$

$$v_\infty=\sqrt{0.21}\,v_{esc}\approx0.458v_{esc}.$$

A small initial excess over escape produces a markedly smaller residual speed.
:::

::: esercizio First impulse of a Hohmann transfer [medio]
A probe passes from a circular orbit of radius $r_1$ to a higher one of radius $r_2=2r_1$. Calculate the ratio between the speed just after the first impulse and the initial circular speed.

![](fig/physics-13-18.svg "155x155")
>>> soluzione
**Setting up.**
The transfer ellipse has

$$a_t=\frac{r_1+r_2}{2}=\frac32r_1.$$

At perigee, the vis-viva equation gives

$$v_t^2=GM\left(\frac2{r_1}-\frac1{(3/2)r_1}\right)
=\frac{GM}{r_1}\left(2-\frac23\right)
=\frac43\frac{GM}{r_1}.$$

Since $v_{c1}=\sqrt{GM/r_1}$,

$$\frac{v_t}{v_{c1}}=\sqrt{\frac43}\approx1.155.$$

The first impulse increases the speed by about 15.5%.
:::

### Cross-topic and modelling problems {#problemi-trasversali-e-di-modellizzazione}

::: esercizio Low orbit and apparent weightlessness [avanzato]
Take the Earth’s radius as $R=6.37\times10^{6}\un{m}$ and $g_0=9.81\un{m/s^2}$ at the ground. For a satellite at altitude $h=4.00\times10^{5}\un{m}$, calculate the gravitational acceleration

$$g'=g_0\left(\frac{R}{R+h}\right)^2$$

and the speed of a circular orbit $v=\sqrt{g'(R+h)}$. Explain why astronauts appear weightless although they are subject to gravity.

![Gravity is still there in orbit: it continually accelerates the satellite towards the centre and curves its trajectory.](fig/physics-13-19.svg "339x203")
>>> soluzione
**Distance from the centre.**

$$r=R+h=6.37\times10^6+0.40\times10^6
=6.77\times10^{6}\un{m}.$$

**Gravity in orbit.**

$$g'=9.81\left(\frac{6.37}{6.77}\right)^2
=8.69\un{m/s^2}.$$

Gravity is still about $89\%$ of that at the ground.

**Orbital speed.**

$$v=\sqrt{8.69\cdot6.77\times10^6}
=7.67\times10^{3}\un{m/s}.$$

**Interpretation.**  Satellite and astronauts accelerate together towards the Earth. What is missing is a supporting force like the normal force of the floor, while gravity is present. The whole system is in continuous free fall while the tangential velocity makes the trajectory curve around the planet.
:::

### Summary problems: work and energy {#problemi-di-sintesi-lavoro-ed-energia}

::: esercizio Escape from the Moon from astronomical data [avanzato]
Using $M_L=7.35\times10^{22}\,\mathrm{kg}$ and $R_L=1.737\times10^6\,\mathrm{m}$, calculate the escape velocity from the Moon’s surface.
>>> soluzione
**Energy balance.**  Setting the final energy to zero at infinity,

$$\frac12mv_e^2-\frac{GM_Lm}{R_L}=0.$$

**Result.**  $v_e=\sqrt{2GM_L/R_L}=2377\un{m/s}$.
:::

::: esercizio Total energy of a satellite [medio]
A satellite of $500\un{kg}$ is on a circular orbit at radius $r=6771000.0\un{m}$ from the centre of the Earth. Calculate the total mechanical energy using $M_T=5.972\times10^{24}\,\mathrm{kg}$.
>>> soluzione
**Circular orbit.**

$$E=-\frac{GM_Tm}{2r}=-1.47\times10^{10}\un{J}.$$

The negative sign indicates a bound state.
:::

### Summary problems: gravitation {#problemi-di-sintesi-gravitazione}

::: esercizio Speed on a circular orbit [avanzato]
Calculate the speed of a satellite on a circular orbit at an altitude of $500\un{km}$.
>>> soluzione
**Centripetal force and gravity.**  $v=\sqrt{GM_T/r}$ with $r=R_T+h$.

**Result.**  $v=7616\un{m/s}=7.62\un{km/s}$.
:::

::: esercizio Period of the same low orbit [medio]
For the satellite at an altitude of $500\un{km}$ in the previous problem, calculate the orbital period.
>>> soluzione
**Third law.**  $T=2\pi\sqrt{r^3/(GM_T)}=5668\un{s}=94.5\un{min}$.
:::

::: esercizio Escape velocity from the Earth’s surface [medio]
Calculate the escape velocity from the Earth’s surface in the model without atmosphere and rotation.
>>> soluzione
**Zero energy at infinity.**  $v_e=\sqrt{2GM_T/R_T}=1.12\times10^{4}\un{m/s}=11.2\un{km/s}$.
:::

::: esercizio Speeds at perigee and apogee [avanzato]
An Earth satellite has perigee $r_p=7.0\times10^6\,\mathrm{m}$ and apogee $r_a=1.5\times10^7\,\mathrm{m}$. Calculate the speeds at the two extremes.
>>> soluzione
**Semi-major axis.**  $a=(r_p+r_a)/2=1.10\times10^7\,\mathrm{m}$.

**Vis-viva.**  $v=\sqrt{GM_T(2/r-1/a)}$.

$$v_p=8812\un{m/s},\qquad v_a=4112\un{m/s}.$$

The speed is greater at perigee.
:::

::: esercizio Radius of the geostationary orbit [avanzato]
Using the sidereal day $T=86164\un{s}$, calculate the radius and the altitude of the geostationary orbit.
>>> soluzione
**Third law.**

$$r=\left(\frac{GM_TT^2}{4\pi^2}\right)^{1/3}=4.22\times10^{7}\un{m}.$$

**Altitude.**  $h=r-R_T=3.58\times10^{4}\un{km}$.
:::

::: esercizio Hohmann transfer [avanzato]
Calculate the two ideal impulses for a Hohmann transfer between circular Earth orbits of radii $7.0\times10^6$ and $1.4\times10^7\,\mathrm{m}$.
>>> soluzione
**Impulse at perigee.**  $\Delta v_1=1167\un{m/s}$.

**Circularisation.**  $\Delta v_2=979\un{m/s}$.

**Total.**  $\Delta v=2146\un{m/s}$. The formulas derive from the vis-viva equation on the transfer ellipse.
:::

::: esercizio Mass of a binary system [avanzato]
Two stars orbit with period $10\un{d}$ and relative semi-major axis $a=2.0\times10^{10}\un{m}$. Estimate the total mass.
>>> soluzione
**Generalised Kepler’s law.**

$$M_1+M_2=\frac{4\pi^2a^3}{GT^2}=6.34\times10^{30}\un{kg}.$$

In solar masses ($M_\odot=1.989\times10^{30}\,\mathrm{kg}$) it is $3.19\,M_\odot$.
:::

::: esercizio Angular velocity of the Earth’s orbit [avanzato]
Calculate the Earth’s orbital angular velocity, approximating the Sun as a central mass, with $M_S=1.989\times10^{30}\,\mathrm{kg}$ and $r=1.496\times10^{11}\,\mathrm{m}$.
>>> soluzione
**Circular motion.**  $\omega=\sqrt{GM_S/r^3}=1.99\times10^{-7}\un{rad/s}$.

**Period.**  $T=2\pi/\omega=365\un{d}$, close to one year.
:::

::: esercizio Minimum of the effective potential [avanzato]
A satellite of mass $1000\un{kg}$ has angular momentum $L=7.5\times10^{13}\,\mathrm{kg\,m^2/s}$ around the Earth. Calculate the radius of the circular orbit associated with the minimum of $U_{eff}$.
>>> soluzione
**Condition for the minimum.**  $dU_{eff}/dr=GMm/r^2-L^2/(mr^3)=0$.

**Radius.**

$$r_c=\frac{L^2}{GMm^2}=1.41\times10^{7}\un{m}.$$
:::

## Sources {#fonti}

The text, the formulas, the diagrams and the exercises of this chapter come from the course notes, the *Dispensa di fisica* (sections 4.6-4.10, 4.12 and materials from sections 2.22, 3.10, 4.14, 4.15, 4.16), which can be read in Italian in the reader of the galaxy. For reading on the site the layout, the colours of the figures, the numbering and the position of some boxes and exercises have changed; the opening section is written for the planet of this unit.

Works cited in the text:

1. I. Newton, *A Treatise of the System of the World*, London, 1728; originally composed as a popular version of Book III of the *Principia*.
2. E. Halley, “Astronomiae cometicae synopsis”, *Philosophical Transactions of the Royal Society*, vol. 24, 1705, pp. 1882–1899.
3. A.-C. Clairaut, *Théorie du mouvement des comètes*, Paris, 1760; treatise and calculations on the return of the comet in 1759.
4. NASA Earthdata, *Orbits*, [https://www.earthdata.nasa.gov/learn/earth-observation-data-basics/orbits](https://www.earthdata.nasa.gov/learn/earth-observation-data-basics/orbits) (accessed 15 July 2026).
5. A. A. Siddiqi, *Challenge to Apollo: The Soviet Union and the Space Race, 1945–1974*, NASA SP-2000-4408, NASA History Division, Washington, 2000.
6. NASA Science, *Orbits and Kepler’s Laws*, [https://science.nasa.gov/solar-system/orbits-and-keplers-laws/](https://science.nasa.gov/solar-system/orbits-and-keplers-laws/) (accessed 15 July 2026).
7. European Space Agency, *Types of orbits*, [https://www.esa.int/Enabling_Support/Space_Transportation/Types_of_orbits](https://www.esa.int/Enabling_Support/Space_Transportation/Types_of_orbits) (accessed 15 July 2026).
8. M. Grosser, *The Discovery of Neptune*, Harvard University Press, Cambridge (MA), 1962.
9. U. Le Verrier, “Recherches sur les mouvements de la planète Herschel dite Uranus”, *Comptes rendus hebdomadaires des séances de l'Académie des sciences*, vol. 22–23, 1846.
10. C. D. Murray and S. F. Dermott, *Solar System Dynamics*, Cambridge University Press, Cambridge, 1999.
11. European Space Agency, *What are Lagrange points?*, [https://www.esa.int/Enabling_Support/Operations/What_are_Lagrange_points](https://www.esa.int/Enabling_Support/Operations/What_are_Lagrange_points) (accessed 15 July 2026).
12. European Space Agency, *L2, the second Lagrangian Point*, [https://www.esa.int/Science_Exploration/Space_Science/L2_the_second_Lagrangian_Point](https://www.esa.int/Science_Exploration/Space_Science/L2_the_second_Lagrangian_Point) (accessed 15 July 2026).
