---
id: m03
titolo: The energy of orbits
sottotitolo: How much energy a satellite possesses, why to climb to a higher orbit it has to be given energy and is found to be slower, how energy decides whether an orbit is closed or open and what the effective potential shows, studied at the outpost from which the capsules of ore depart
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: energy of a circular orbit; bond energy; escape velocity; elliptic, parabolic and hyperbolic orbits; effective potential; circular orbital velocity; low orbits
fonti: Book of the galaxy, chapter “Circular orbits”, paragraphs “Energy of orbits and escape velocity” and “Effective potential and classification of orbits”; H. D. Curtis, Orbital Mechanics for Engineering Students (Butterworth-Heinemann, 2014), chapters 2 and 3; G. K. O’Neill, “The colonization of space”, Physics Today 27 (1974), 32
c-vc: sqrt(g*(R*1000)^2/((R+100)*1000))
c-ec: g*(R*1000)^2/(2*(R+100)*1000)/1e6
c-ve: sqrt(2*g*R*1000)/1000
c-ef: g*R*1000/1e6
c-dl: (g*(R*1000)^2/(2*(R+100)*1000)-g*(R*1000)^2/(2*(R+200)*1000))/1e6
c-v2: sqrt(g*(R*1000)^2/((R+200)*1000))
c-vh: sqrt(2*g*R*1000+3000^2)/1000
c-gm: g*(R*1000)^2/1e14
c-vv: sqrt(g*(R*1000)^2*(2/7e6-1/1e7))
---
## The capsules of the outpost {#avamposto}

The outpost to the east of {{colonia}} is a titanium mine, and the ore that it extracts has to reach the orbital station, where it is worked to build the parts of ships. On the airless planet, instead of rockets, the outpost uses an electromagnetic launcher: a rail several kilometres long, laid on a plain, which accelerates capsules of ore up to orbital velocity, like the launchers proposed in the 1970s for the Moon by Gerard O’Neill. Sigrid Holm takes Dmitri Volkov to see a launch, and during the wait she asks him a question: does the capsule, once in orbit, possess energy? And how much?

## The energy of a circular orbit {#circolare}

A satellite of mass $m$ on a circular orbit of radius $r$ has a kinetic energy and a potential energy. With the circular velocity, $v^2 = GM/r$, the kinetic energy is

$$ K = \tfrac12 m v^2 = \frac{G M m}{2 r} , $$

and the potential energy, with the zero at infinity, is $U = -GMm/r$. The total mechanical energy is their sum:

$$ E = K + U = -\frac{G M m}{2 r} . $$

The total energy is negative, equal to half the potential energy and to the opposite of the kinetic energy. The negative sign says that the satellite is bound to the planet: to take it to infinity it has to be supplied with an energy at least equal to $|E|$, the binding energy. For a capsule of one tonne on an orbit at a height of 100 km, going round at about {{vc|0}} m/s, the binding energy is about {{ec|1}} million joules per kilogram, and for the whole capsule a thousand times as much, about {{ec|0}} billion joules.

## Higher and slower {#paradosso}

Dmitri observes that, to take the capsule from a height of 100 km to one of 200, it has to be given energy, because the total energy, $-GMm/(2r)$, grows, becoming less negative, when $r$ grows: for each kilogram about {{dl|2}} million joules are needed. And yet, at 200 km, the capsule goes round more slowly, at about {{v2|0}} m/s. Where does the supplied energy go? Sigrid shows him the calculations. On the way up, the potential energy grows by twice as much as the kinetic energy falls: the capsule loses velocity, but gains more potential energy than it loses in kinetic energy, and the balance is positive.

The paradox has a reverse side, which on Earth is observed every day. A satellite in a low orbit, slowed by the residual air, loses energy; but in losing energy it descends to lower orbits, where it goes faster. The friction of the air, which ought to slow it down, makes it accelerate: its kinetic energy grows, while its potential energy falls by twice as much. On the airless planet the phenomenon is not seen, and the capsules stay on their orbits.

## The energy bill {#conto}

Dmitri turns the energy into a bill. To take a tonne of ore from the ground to a circular orbit at 100 km, in the ideal case what is needed is its orbital kinetic energy plus the difference in potential energy between the ground and that height: about 32 billion joules, a little less than nine megawatt-hours. The electromagnetic launcher, with the losses of its magnets, consumes perhaps twice as much, and the solar panels of the outpost recharge it in a few days of sunlight. On Earth the same tonne would require a similar energy, because the field and the radius are almost the same, but a rocket would be needed, because no projectile would survive crossing the atmosphere at eight kilometres per second, and the rocket would also have to lift its own propellant. On the airless planet, Sigrid concludes, the energy of the orbit can be bought with electricity, and this is why the outpost was set up here.

## Leaving the planet {#fuga}

If the total energy of a body is zero, the body can reach infinity with zero velocity. From the surface, this requires a velocity of $\sqrt{2GM/R}$, the escape velocity, about {{ve|2}} km/s for the planet, $\sqrt2$ times the velocity of a skimming orbit. For each kilogram the energy needed is about {{ef|1}} million joules. From a circular orbit, escape requires raising the velocity to $\sqrt2$ times the circular value, with an increase of about 41 per cent.

## Energy decides the shape {#forma}

Newton proved that a body attracted by a force inversely proportional to the square of the distance always follows a conic section: an ellipse, of which the circle is a particular case, a parabola or a hyperbola. The shape depends on the total energy. With negative energy the orbit is an ellipse, closed, and the body stays bound. With zero energy it is a parabola, the boundary between closed and open orbits. With positive energy it is a hyperbola: the body passes near the planet only once and moves away, reaching infinity with some velocity left over. A probe that far from the planet has to keep a velocity of 3 km/s, for example, leaves the surface at about {{vh|1}} km/s, just four tenths more than the escape velocity.

For an ellipse of semi-major axis $a$, the energy is $E = -GMm/(2a)$, the same formula as for the circle with the semi-major axis in place of the radius. From this follows a relation between the velocity and the distance at every point of the orbit, which mission designers call the vis-viva equation:

$$ v^2 = G M \left( \frac{2}{r} - \frac{1}{a} \right) . $$

Once the distance from the centre and the semi-major axis are known, the velocity is known, without any need to calculate the whole trajectory.

## The effective potential {#efficace}

Sigrid shows Dmitri one last tool, the most elegant. For a body moving around the planet, the angular momentum $L$ is conserved. The kinetic energy can then be separated into a radial part, due to the motion towards or away from the planet, and a part due to the rotation around the planet, which is $L^2/(2mr^2)$ and depends only on the distance. Adding this part to the potential energy we obtain an effective potential,

$$ U_\text{eff}(r) = -\frac{G M m}{r} + \frac{L^2}{2 m r^2} , $$

which describes the radial motion like that of a ball on a curve. The first term attracts towards the centre; the second, which grows rapidly at small distances, repels: it is the angular momentum barrier. The curve has a minimum. A body with an energy exactly equal to the minimum stays at the distance of the minimum: it is the circular orbit. A body with a slightly greater energy oscillates between two distances, the pericentre and the apocentre: it is the elliptical orbit. A body with positive energy arrives from far away, bounces off the barrier and returns to infinity: it is the hyperbola. In the drawing Dmitri recognises all the orbits seen so far, in a single graph.

![The radial turning points are the intersections between the total energy and the effective potential.](../../libro/fig/physics-13-02.svg "355x366")

## Orbits that close {#chiuse}

Dmitri notices one last thing in the graph of the effective potential: a body that oscillates between pericentre and apocentre could, in principle, come back to the pericentre at a different point of the sky, and the orbit, instead of an ellipse, would be a rosette that never closes. Sigrid explains to him that Newton’s force of gravity rules this out: the time of a radial oscillation is exactly equal to the time of one turn, and the orbit closes on itself. It is a rare property. In 1873 the French mathematician Joseph Bertrand proved that, among all the central forces that depend on a power of the distance, only two produce bound orbits that are always closed: the one inversely proportional to the square of the distance and the one proportional to the distance, like a spring. The small rosettes that are really observed, like that of the orbit of Mercury, are the sign of something added to Newton’s law.

## The launch {#lancio}

The capsule sets off. The rail accelerates it in a little more than one second, with an acceleration that no human being could bear, up to a little more than the circular velocity at ground level, and the capsule climbs along an ellipse whose apocentre is at the height of the station. Up there a small rocket on board gives it another push, just enough to make the orbit circular: without that push, the capsule would come back to graze the ground on the next turn. In the log Sigrid notes the energy supplied: almost all of it by the rail, powered by the solar panels of the outpost, and only a small part by the rocket.

## What to take with you {#portare}

A satellite on a circular orbit has a negative total energy, $-GMm/(2r)$, equal to the opposite of its kinetic energy. To climb to a higher orbit it has to be given energy, and the satellite comes out of it slower. The total energy decides the shape of the orbit: ellipse if negative, parabola if zero, hyperbola if positive. The effective potential sums up the radial motion in a curve with a minimum, which corresponds to the circular orbit. The paragraphs of the book [“Energy of orbits and escape velocity”](unit:physics-13#s-4-8) and [“Effective potential and classification of orbits”](unit:physics-13#s-4-9) contain the proofs.

## Check questions {#controllo}

::: esercizio The ratio between the energies [base]
For a satellite on a circular orbit, what is the ratio between the kinetic energy and the potential energy?
>>> soluzione
$K/U = -1/2$: the kinetic energy is half, with the opposite sign, of the potential energy.
:::

::: esercizio The velocity at the pericentre [medio]
A satellite on an ellipse with a semi-major axis of 10,000 km passes the pericentre at 7000 km from the centre of the planet. With the vis-viva equation, what is its velocity at the pericentre?
>>> soluzione
$v^2 = GM(2/r - 1/a)$, with $GM$ about {{gm|2}} × 10¹⁴ m³/s²: $v$ about {{vv|0}} m/s.
:::

::: esercizio The energy to climb [medio]
Why does taking a satellite from a low circular orbit to a higher one require energy, even though on the higher orbit the satellite goes more slowly?
>>> soluzione
Because the potential energy grows more than the kinetic energy falls: the total energy, $-GMm/(2r)$, becomes less negative as $r$ grows.
:::
