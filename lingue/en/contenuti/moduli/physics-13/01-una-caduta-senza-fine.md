---
id: m01
titolo: A fall without end
sottotitolo: The cannon imagined by Newton, which on a planet without air becomes almost a possible experiment, the velocity and the period of circular orbits, the reason why the mass of the satellite does not count and the reason why the orbital station falls without ever reaching the ground
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: orbit as a continuous fall; circular orbital velocity; orbital period; low orbits; synchronous orbit
fonti: Book of the galaxy, chapter “Circular orbits”, paragraph “An orbit is a continuous fall”; I. Newton, A Treatise of the System of the World (London, 1728), on the projectile launched from a mountain; H. D. Curtis, Orbital Mechanics for Engineering Students (Butterworth-Heinemann, 2014), chapter 2
c-gm: g*(R*1000)^2/1e14
c-vr: sqrt(g*R*1000)
c-cd: g/2
c-vh1: sqrt(g*(R*1000)^2/((R+100)*1000))
c-th1: 2*pi*sqrt(((R+100)*1000)^3/(g*(R*1000)^2))/60
c-vh2: sqrt(g*(R*1000)^2/((R+1000)*1000))
c-th2: 2*pi*sqrt(((R+1000)*1000)^3/(g*(R*1000)^2))/60
c-vh3: sqrt(g*(R*1000)^2/((R+10000)*1000))
c-th3: 2*pi*sqrt(((R+10000)*1000)^3/(g*(R*1000)^2))/3600
c-rs: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000
c-hs: (g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)/1000-R
c-vs: sqrt(g*(R*1000)^2/((g*(R*1000)^2*(dayH*3600/(2*pi))^2)^(1/3)))
c-tr: 2*pi*sqrt(R*1000/g)/60
---
## The cannon on the ridge {#cannone}

From the viewing dome of {{colonia}} a chain of mountains can be seen cutting across the horizon, black against a black sky. Above the peaks Dmitri Volkov watches a bright dot go by, the orbital station, which crosses the sky in a few minutes and disappears. Sigrid Holm, flight controller of the base, sits down beside him and tells him of an experiment imagined by Isaac Newton and described in a work of his published after his death, the Treatise of the System of the World. Put a cannon on the top of an extremely high mountain and fire a projectile horizontally. The projectile falls to the ground at some distance. With more powder it falls farther away; with still more, so far away that the curvature of the planet begins to count, and the ground drops away beneath it while it falls. At a certain velocity the ground drops exactly as much as the projectile falls: the projectile goes round the planet and comes back to the cannon.

On Earth the experiment is impossible, because the air would stop the projectile in a few seconds. On the colony’s planet, which has no atmosphere, it is only very difficult: a powerful enough cannon and a mountain high enough to clear the peaks that the projectile would meet along the way would do.

## Falling as much as the ground drops {#curvatura}

Sigrid has Dmitri do a calculation. In one second, starting with zero vertical velocity, a body falls by $\tfrac12 g t^2$, about {{cd|2}} m under the planet’s gravity. In the same second, a projectile launched horizontally at velocity $v$ covers $v$ metres. On a planet of radius $R$, after a horizontal stretch $s$ that is small compared with the radius, the ground has dropped with respect to the horizontal by about $s^2/(2R)$. For the projectile to stay always at the same height, the fall must equal the drop of the ground:

$$ \tfrac12 g t^2 = \frac{(v t)^2}{2R} \quad\Longrightarrow\quad v = \sqrt{g R} . $$

For the planet the velocity is about {{vr|0}} m/s, almost eight kilometres per second. In one second the projectile covers almost eight kilometres, and over those eight kilometres the ground drops by just under five metres, as much as the projectile falls. The projectile falls continually, and continually misses the ground.

## The velocity of a circular orbit {#velocita}

The reasoning holds at any distance from the centre, with the field that decreases on the way up. For a satellite of mass $m$ on a circular orbit of radius $r$, the attraction of the planet supplies the centripetal force needed for circular motion:

$$ \frac{G M m}{r^2} = m\, \frac{v^2}{r} \quad\Longrightarrow\quad v = \sqrt{\frac{G M}{r}} . $$

The mass of the satellite cancels: a stone, an orbital station and a ship, at the same distance from the centre, go round at the same velocity. It is once again the equality of inertial and gravitational mass. For the planet, $GM$ is about {{gm|2}} × 10¹⁴ m³/s², almost the same value as for the Earth.

## Too slow, too fast {#velocita-diverse}

Dmitri asks what happens if Newton’s cannon fires with a velocity different from the right one. On the glass of the dome Sigrid draws the trajectories. If the projectile leaves horizontally but a little slower than the circular velocity, it falls more than the ground drops: its trajectory is a stretch of ellipse that descends towards the planet, and with no mountains in between it would bring it back to the starting point after reaching, on the opposite side of the planet, the minimum distance from the centre. If it is too slow, the ellipse meets the surface and the projectile crashes. If it leaves a little faster than the circular velocity, it moves away from the ground: it describes a larger ellipse, with the point closest to the planet at the launch point and the farthest on the opposite side. If the velocity is increased further, the ellipse grows longer and longer, until, at the escape velocity, $\sqrt2$ times the circular one, the orbit opens and the projectile does not come back. The circle, Sigrid observes, is only the particular case of an ellipse, and the following modules study the others.

## The period {#periodo}

The time of one turn is the circumference divided by the velocity:

$$ T = \frac{2\pi r}{v} = 2\pi \sqrt{\frac{r^3}{G M}} . $$

The higher the orbit, the slower the satellite and the longer the path: the period grows rapidly with the radius. For an orbit skimming the surface, an ideal case on a planet without air and without mountains, the period is about {{tr|0}} minutes. With Sigrid, Dmitri fills in a table:

| height | orbital velocity | period |
|---|---:|---:|
| 100 km | {{vh1|0}} m/s | {{th1|0}} min |
| 1000 km | {{vh2|0}} m/s | {{th2|0}} min |
| 10,000 km | {{vh3|0}} m/s | {{th3|1}} h |

The base’s orbital station goes round at a height of 100 km, just above the highest mountains, and completes a turn in a little less than an hour and a half.

## The orbit that follows the day {#sincrona}

There is a distance at which the period of the orbit is equal to the length of the planet’s day, {{dayH|1}} hours. A satellite going round up there above the equator, in the same direction as the rotation, always stays above the same point of the surface: it is a synchronous orbit, the equivalent of the Earth’s geostationary orbit. From the formula of the period we obtain a radius of about {{rs|0}} km, that is a height of about {{hs|0}} km, and a velocity of about {{vs|0}} m/s. The base has placed there a satellite for communications with the other hemisphere: from the base it appears still in the sky, and the aerial that points at it never has to move.

## The moons that fall {#lune}

The planet’s two moons are, like the satellites, bodies in continuous fall. At the eclipse observatory Adaeze Okafor follows their motions every night, and Dmitri asks her why the nearer moon crosses the sky faster. Adaeze shows him that the answer is in the formula of the period: the inner moon, closer to the planet, moves faster and covers a shorter orbit, and completes the turn in less time. The ratio between the periods of the two moons and the ratio between their orbital radii respect the same relation that holds for the station and for the synchronous satellite, the period proportional to the radius raised to three halves. Newton applied exactly this comparison to the moons of Jupiter, discovered by Galileo, and found that they obeyed the same law as the planets around the Sun: another proof that gravitation is the same everywhere.

## What can be seen from the base {#vista}

Dmitri also notes down what he sees. The orbital station, a hundred kilometres up, appears on the western horizon, crosses the sky in a few minutes and disappears in the east, because it goes round in the same direction as the rotation of the planet but much faster. Without air, the sky stays black even by day, and the station, lit by the star, can be seen at any hour provided it is not in the shadow of the planet. The synchronous satellite, instead, stays motionless while the constellations slide behind it, like a star that has stopped moving.

## Why the station does not fall down {#cade}

Dmitri asks why, if the station falls continually, the astronauts on board float. Sigrid answers with the same idea: the station and everything that it contains fall together, with the same acceleration, and no object presses on anything. At a height of 100 km the field of the planet is still about 97 per cent of that at the ground. The astronauts are in free fall, in a field that is almost whole: their weightlessness is the proof that gravity is there and that it acts in the same way on everyone.

## The advantage of the vacuum {#vuoto}

On Earth the lowest orbits are limited by the atmosphere: below two hundred kilometres the residual air slows satellites down in a few weeks or a few days, and the International Space Station itself, at about 400 km, has to restart its engines periodically so as not to lose height. On the airless planet a satellite can stay in orbit at a hundred kilometres, or even less, for extremely long times, disturbed only by the irregularities of the planet’s field and by the attraction of the two moons. The colony exploits this possibility with very low satellites, which photograph the surface with a detail impossible from greater heights. The limit, here, is set by the mountains. An ideal skimming orbit would pass a few metres above the ground, but the highest peaks of the planet exceed ten kilometres, and a satellite flying below them would sooner or later meet them along the way. For safety, Sigrid never goes below thirty kilometres. On the Earth’s Moon, which is also airless, probes have flown a few kilometres from the surface, but the irregularities of its gravitational field, due to dense masses hidden beneath the lunar seas, made some of them fall: even in a vacuum, a very low orbit has to be watched.

## What to take with you {#portare}

An orbit is a continuous fall: the satellite falls towards the planet, but its sideways velocity makes it miss the ground. The velocity of a circular orbit of radius $r$ is $\sqrt{GM/r}$ and does not depend on the mass of the satellite; the period is $2\pi\sqrt{r^3/GM}$ and grows with the radius. At the distance where the period is equal to the planet’s day, the synchronous orbit keeps a satellite still above a point of the equator. The paragraph of the book [“An orbit is a continuous fall”](unit:physics-13#s-4-6) works through the example of a low Earth orbit.

## Check questions {#controllo}

::: esercizio The Earth’s skimming velocity [base]
What is the velocity of an orbit skimming the surface of the Earth, with $g = 9.81$ m/s² and $R = 6371$ km?
>>> soluzione
$v = \sqrt{gR} = \sqrt{9.81 \times 6.371 \times 10^6} \approx 7.9$ km/s.
:::

::: esercizio The quadruple radius [base]
If the radius of a circular orbit becomes four times as great, how do the velocity and the period change?
>>> soluzione
The velocity is halved, because it is proportional to $1/\sqrt r$; the period grows eight times, because it is proportional to $r^{3/2}$.
:::

::: esercizio The heavy satellite [medio]
A satellite of 10 tonnes and one of 10 kilograms are on the same circular orbit. Which of the two goes faster? Why?
>>> soluzione
They go at the same velocity: the attraction is proportional to the mass of the satellite, and so is the force needed for circular motion. The mass cancels.
:::
