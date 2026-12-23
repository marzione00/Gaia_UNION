---
id: m17
titolo: The words of orbits
sottotitolo: Twenty-seven terms of orbital mechanics, from orbital velocity to critical inclination, each with its meaning in these modules and with the misunderstanding into which people fall most often
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: orbit as a continuous fall; circular orbital velocity; orbital period; Kepler's laws; Kepler's third law; energy of a circular orbit; bond energy; escape velocity; elliptic, parabolic and hyperbolic orbits; effective potential; low orbits; synchronous orbit; Hohmann transfer; orbital rendezvous; perturbations and the three-body problem; Lagrange points
fonti: Book of the galaxy, chapter “Circular orbits”, from the paragraph “An orbit is a continuous fall” to the paragraph “Perturbations, three bodies and Lagrange points”, and glossary
c-vo: sqrt(g*R*1000)/1000
c-ve: sqrt(2*g*R*1000)/1000
c-vs: sqrt(g*(R*1000)^2/(g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3))/1000
c-rs: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
---
## How the entries are ordered {#ordine}

The entries follow the course of this planet’s modules: the orbit as a fall, Kepler’s laws, the energy and the shape of orbits, then the orbits that the colony really uses, the manoeuvres to change them and the perturbations that deform them. Each entry gives the meaning of the term as it is used here; when there is a recurring misunderstanding, a second sentence points it out. Sigrid Holm collected them for the new technicians of the control tower, who learn them before touching a control.

## The fall {#caduta}

**Orbit.** The path of a body that moves under the attraction of another without touching it. A satellite in orbit falls continually towards the planet, and its sideways velocity always carries it beyond the horizon. *Common misunderstanding:* thinking that in orbit there is no gravity; at the height of the orbital station it is still almost as much as at the ground.

**Weightlessness.** The condition of a body in free fall, which falls together with everything around it and therefore does not press on any support. The astronauts of the orbital station float because the station falls with them.

**Circular orbital velocity.** The velocity $v = \sqrt{GM/r}$ needed to follow a circular orbit of radius $r$. Skimming the surface of the planet it would be about {{vo|2}} km/s. It decreases with distance from the planet.

**Orbital period.** The time that a satellite takes to complete a full turn. For a circular orbit it is $T = 2\pi\sqrt{r^3/GM}$ and grows with the radius.

## Kepler {#keplero}

**Kepler’s first law.** The orbits of bound bodies are ellipses, with the central body at one of the two foci. The circle is a particular ellipse, with the two foci coinciding.

**Kepler’s second law.** The segment that joins the central body to the satellite sweeps out equal areas in equal times. It expresses the conservation of angular momentum: the satellite is faster at the pericentre and slower at the apocentre.

**Kepler’s third law.** The square of the period is proportional to the cube of the semi-major axis, with a constant that depends only on the mass of the central body: $T^2 = 4\pi^2 a^3/GM$. *Common misunderstanding:* believing that a heavier satellite, at the same distance, goes round faster; the mass of the satellite cancels.

**Semi-major axis.** Half of the longest axis of an ellipse, equal to the mean of the minimum distance and the maximum distance from the focus. It fixes the period and the energy of the orbit.

**Pericentre and apocentre.** The point of the orbit closest to the central body and the farthest one. For an orbit around the Sun they are called perihelion and aphelion, around the Earth perigee and apogee.

**Eccentricity.** The number that measures how elongated an ellipse is: zero for a circle, close to one for a very narrow ellipse, equal to one for a parabola, greater than one for a hyperbola.

## Energy {#energia}

**Energy of a circular orbit.** The sum of the kinetic energy and of the gravitational potential energy of a satellite, $E = -GMm/(2r)$. It is negative, as for all bound orbits, and equal to the opposite of the kinetic energy. *Common misunderstanding:* concluding that a lower, faster satellite has more energy; it has less, because its potential energy is more negative.

**Binding energy.** The energy that has to be supplied to a satellite to free it from the planet, equal to the opposite of its total energy.

**Escape velocity.** The minimum velocity with which a body, launched from a point, moves away from the planet for ever without further pushes: $v_f = \sqrt{2GM/r}$, equal to $\sqrt 2$ times the circular orbital velocity at the same point. From the surface of the planet it is about {{ve|1}} km/s, and the direction of the launch makes no difference, provided the trajectory avoids the ground.

**Effective potential.** The sum of the gravitational potential energy and of a centrifugal term, which depends on the angular momentum. Its graph, for a fixed energy, shows between what distances a body can move, and therefore whether the orbit is bound or open.

**Conics.** The curves obtained by cutting a cone with a plane: circle, ellipse, parabola and hyperbola. They are the only trajectories possible for a body attracted by a force inversely proportional to the square of the distance. Energy decides which: negative for ellipses, zero for the parabola, positive for hyperbolas.

## The orbits of the colony {#colonia}

**Low orbit.** An orbit at a height of a few hundred kilometres, with a period of about an hour and a half. It offers strong signals and detailed photographs, but each satellite stays in view for a few minutes. On an airless planet, debris in low orbit stays there for centuries.

**Synchronous orbit.** The circular orbit whose period is equal to the period of rotation of the planet; for the colony’s planet it has a radius of about {{rs|0}} km. If it is equatorial and travelled in the direction of the rotation, the satellite stays still in the sky, and the orbit is called stationary. *Common misunderstanding:* thinking that a synchronous satellite is at rest in space; it moves at about {{vs|1}} km/s, and stays above the same point because the planet rotates with the same period.

**Highly elliptical orbit.** An orbit with a low pericentre and a high apocentre, on which a satellite spends almost all its period far from the planet and above one same region. It serves the polar regions, which synchronous satellites see skimming the horizon.

**Inclination.** The angle between the plane of the orbit and the plane of the planet’s equator. A polar orbit has an inclination of 90 degrees.

## The manoeuvres {#manovre}

**Hohmann transfer.** The passage between two coplanar circular orbits with two firings, one at the pericentre and one at the apocentre of an ellipse tangent to both. It is the most economical transfer in terms of propellant between orbits whose radii are not too different.

**Orbital rendezvous.** The manoeuvre with which two vehicles are brought to the same point with the same velocity. *Common misunderstanding:* accelerating towards the target ahead; the firing raises the orbit, lengthens the period and makes the vehicle fall behind. To reach whoever is ahead, it brakes, descending to a lower, faster orbit.

**Delta-v.** The sum of the variations in velocity that a mission requires, independent of the mass of the vehicle. It is the currency of space navigation, because it fixes the quantity of propellant through the rocket equation.

## The perturbations {#perturbazioni}

**Perturbation.** Any force added to the attraction of a perfectly spherical planet: the flattening of the planet, the moons, the star, the pressure of light. It slowly deforms a Keplerian orbit.

**Three-body problem.** The motion of three bodies that attract one another. It has no general solution in closed form, and some of its trajectories are chaotic: a small error in the initial conditions grows until it changes the result completely.

**Lagrange points.** The five positions in which a small body stays still with respect to two large bodies going round each other. Three are unstable; two, at the vertices of equilateral triangles, are stable if the ratio between the masses exceeds about twenty-five.

**Hill sphere.** The region around a planet in which its attraction prevails, for a satellite, over that of the star. Stable orbits lie within about half of its radius.

**Critical inclination.** The inclination, about 63.4 degrees, at which the flattening of the planet leaves the ellipse at rest in its plane, so that the apocentre stays at the same latitude.

## To check the entries {#verifica}

::: esercizio Three words for one orbit [base]
A satellite has a negative total energy, a pericentre at a height of 300 km and an apocentre at 3000 km. What type of conic does it follow, and what quantity of the orbit fixes its period?
>>> soluzione
An ellipse, because the negative energy indicates a bound orbit and the two different distances rule out the circle. The period is fixed by the semi-major axis, the mean of the two distances from the centre of the planet.
:::

::: esercizio Escape and orbit [base]
Why is the escape velocity from a point always greater than the circular orbital velocity at the same point, and by how much?
>>> soluzione
Because a satellite in circular orbit is bound, with negative total energy, while to escape a total energy of at least zero is needed. The ratio between the two velocities is $\sqrt 2$, about 1.41.
:::
