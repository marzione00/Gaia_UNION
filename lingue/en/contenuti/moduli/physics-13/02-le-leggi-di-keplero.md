---
id: m02
titolo: Kepler's laws
sottotitolo: The three laws that Kepler derived from Tycho’s observations, ellipses with their foci, the areas swept out in equal times as a consequence of the conservation of angular momentum and the relation between period and semi-major axis, applied to the planet, to its star and to a satellite of the base
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:osservatorio
concetti: Kepler's laws; Kepler's third law; orbital period; elliptic, parabolic and hyperbolic orbits; circular orbital velocity; orbit as a continuous fall
fonti: Book of the galaxy, chapter “Circular orbits”, paragraph “Kepler’s three laws”; J. Kepler, Astronomia nova (1609) and Harmonices mundi (Linz, 1619); D. Kleppner, R. Kolenkow, An Introduction to Mechanics (Cambridge University Press, 2014), chapter on the two-body problem
c-ms: a^3/(year/365.25)^2
c-ap: ((R+500)+(R+40000))/2
c-tp: 2*pi*sqrt((((R+500)+(R+40000))/2*1000)^3/(g*(R*1000)^2))/3600
c-rv: (R+40000)/(R+500)
c-vp: sqrt(g*(R*1000)^2*(2/((R+500)*1000)-1/((((R+500)+(R+40000))/2)*1000)))
c-va: sqrt(g*(R*1000)^2*(2/((R+40000)*1000)-1/((((R+500)+(R+40000))/2)*1000)))
c-ee: ((R+40000)-(R+500))/((R+40000)+(R+500))
---
## The archives of the observatory {#archivi}

On the hill to the north of {{colonia}} remain the ruins of the old observatory, abandoned when the base built the eclipse observatory on the ridge. The dome collapsed under the meteorites, but in the underground room, still intact and sheltered from the meteorites, Adaeze Okafor keeps the archives: years of positions of the two moons, measured night after night by the first astronomers of the colony. Dmitri Volkov goes down there with her to learn to read them. Adaeze tells him that those registers recall a famous archive in the history of science, the observations of Mars collected by Tycho Brahe at the end of the sixteenth century, from which Johannes Kepler derived the laws of the motion of the planets.

## Tycho and Kepler {#storia}

Tycho Brahe, a Danish astronomer, measured for twenty years the positions of the planets with naked-eye instruments of a precision never reached before, down to a couple of arcminutes. On his death, in 1601, the data passed to his assistant Kepler. Kepler tried for years to make the orbit of Mars fit a circle, as the astronomy of the time required, and found a deviation of eight arcminutes between the predictions and Tycho’s observations. An astronomer less confident in the data would have attributed it to measurement errors; Kepler concluded that the orbit was not a circle. He published the first two laws in 1609, in the Astronomia nova, and the third in 1619, in the Harmonices mundi.

## The first law: ellipses {#prima}

Every planet moves on an ellipse, and the star occupies one of the two foci. An ellipse is the set of points for which the sum of the distances from two fixed points, the foci, is constant. Its size is described with the semi-major axis $a$, half of the longest diameter; its shape with the eccentricity $e$, a number between zero and one that is zero for a circle and approaches one for a very elongated ellipse. The minimum distance from the focus, the pericentre, is $a(1-e)$; the maximum, the apocentre, $a(1+e)$.

The orbits of the planets of the solar system are almost circular, with eccentricities of a few hundredths, and for this reason circles had seemed for centuries a good approximation. The orbits of comets, instead, are extremely elongated ellipses.

## The second law: areas {#seconda}

The segment that joins the star to the planet sweeps out equal areas in equal times. The planet, therefore, goes faster when it is near the star and slower when it is far away. Kepler found it in the data; Newton showed its cause. The force of gravity is central, always directed towards the star, and has zero torque with respect to the star: the angular momentum of the planet with respect to the star is conserved. The area swept out in a short time is proportional to the product of the distance and the component of the velocity perpendicular to the radius, that is to the angular momentum divided by the mass. If the angular momentum is constant, so is the rate at which the area is swept out.

At the pericentre and at the apocentre the velocity is perpendicular to the radius, and the conservation of angular momentum gives a simple relation: the velocities are to each other in the inverse ratio of the distances, $v_p r_p = v_a r_a$.

## Measuring an ellipse from the ground {#misurare}

Dmitri asks how it is possible to know that the orbit of a moon is an ellipse, if from the surface only its position in the sky can be seen. Adaeze opens a register and shows him a column that the first astronomers measured every night: the apparent diameter of the inner moon, the angle under which it is seen. The true diameter is fixed, and the apparent diameter is inversely proportional to the distance. In the course of an orbit the register shows an apparent diameter that oscillates between a minimum and a maximum, and the ratio between the two is the inverse ratio between the maximum distance and the minimum. If the maximum exceeds the minimum by sixteen per cent, the apocentre is sixteen per cent farther away than the pericentre, and the eccentricity is about seven hundredths. The same column shows the second law: the moon moves among the stars faster on the nights when it appears larger, when it is closer.

## Areas with a string {#filo}

To convince himself of the second law, Dmitri repeats in the archive room an experiment that Adaeze suggests to him. He passes a string through a small plastic tube, ties a ball to the upper end and makes it go round in a circle above his head, holding the tube with one hand and the lower end of the string with the other. Then he pulls the string downwards, shortening the radius of the circle: the ball accelerates, and goes round faster and faster. The force of the string is directed towards the tube, like gravity towards the star, and has zero torque with respect to the axis: the angular momentum of the ball is conserved, and the product of the radius and the velocity stays constant. When the radius is halved, the velocity doubles, and the ball sweeps out in the same time the same area as before, on a smaller circle covered faster. It is the second law, seen with the hands.

## Unequal seasons {#stagioni}

The second law has a consequence that on Earth can be counted on the calendar. The Earth passes perihelion, the point closest to the Sun, at the beginning of January, and in that period it moves faster along its orbit. For this reason the half-year from the autumn equinox to the spring equinox, the winter of the northern hemisphere, lasts about a week less than the other half. Adaeze points out to Dmitri that on the colony’s planet the effect depends on the eccentricity of the orbit, which the ship’s data give as small, and that with a year of almost five Earth years even a small difference in velocity turns into weeks.

## The third law: periods and sizes {#terza}

The squares of the periods of the planets are proportional to the cubes of the semi-major axes of their orbits. For circular orbits the relation follows directly from the formula of the period, $T^2 = 4\pi^2 r^3/(GM)$; Newton showed that it also holds for ellipses, with the semi-major axis in place of the radius:

$$ T^2 = \frac{4\pi^2}{G M}\, a^3 . $$

The constant of proportionality depends only on the mass of the central body. For all the planets of a star the ratio $T^2/a^3$ is the same; for all the satellites of a planet it is another, the same for all of them. By measuring the period and the semi-major axis of any orbit around a body, its mass is obtained.

Adaeze applies the law to the planet. Its year lasts about {{year|0}} Earth days and the semi-major axis of its orbit is about {{a|2}} astronomical units, that is times the distance between the Earth and the Sun. With the period in Earth years and the semi-major axis in astronomical units, the ratio $a^3/T^2$ gives directly the mass of the star in solar masses: about {{ms|2}}.

## A satellite on an ellipse {#satellite}

The base has a satellite on a very elongated orbit, designed to watch the polar regions: the pericentre is at a height of 500 km, the apocentre at 40,000 km. The semi-major axis is the mean of the minimum and maximum distances from the centre of the planet, about {{ap|0}} km, and the eccentricity about {{ee|2}}. From the third law, the period is about {{tp|1}} hours. At the pericentre the satellite flashes past at about {{vp|0}} m/s; at the apocentre it drags along at about {{va|0}} m/s, {{rv|1}} times slower, the inverse ratio of the distances. By the second law, it spends almost all its period far from the planet, above the pole that it has to watch, and quickly crosses the part of the orbit near the planet.

## What Newton added {#newton}

Kepler’s three laws describe how the planets move, without saying why. In the Principia Newton proved that all three follow from a force directed towards the star and inversely proportional to the square of the distance, together with the laws of motion. He also proved that the same force allows other trajectories, the parabola and the hyperbola, followed by bodies that pass only once near the star and move away from it for ever, and that in a system of two bodies both go round the common centre of mass: the star itself moves, slightly, under the attraction of the planet. Kepler’s laws hold exactly only for two isolated bodies; the attractions of the other planets perturb them, and perturbations are the subject of another module.

## What to take with you {#portare}

Planets and satellites move on ellipses with the central body at one focus; the segment that joins them to the centre sweeps out equal areas in equal times, a consequence of the conservation of angular momentum; the square of the period is proportional to the cube of the semi-major axis, with a constant that depends only on the mass of the central body. The velocities at the pericentre and at the apocentre are in the inverse ratio of the distances. The paragraph of the book [“Kepler’s three laws”](unit:physics-13#s-4-7) works through the application to the planets of the solar system.

## Check questions {#controllo}

::: esercizio The planet at four units [base]
A planet of the solar system has a semi-major axis of 4 astronomical units. How long does its year last?
>>> soluzione
$T^2 = a^3 = 64$, and so $T = 8$ years.
:::

::: esercizio The ratio of the speeds [medio]
A comet passes perihelion at 0.5 astronomical units from the Sun and aphelion at 35. How many times faster is it at perihelion than at aphelion?
>>> soluzione
In the inverse ratio of the distances: $35/0.5 = 70$ times.
:::

::: esercizio The mass from the satellite [medio]
A satellite goes round a planet on a circular orbit of radius 10,000 km with a period of 3 hours. What is the mass of the planet?
>>> soluzione
$M = 4\pi^2 r^3/(G T^2) = 4\pi^2 \times 10^{21}/(6.674 \times 10^{-11} \times 1.166 \times 10^8) \approx 5.1 \times 10^{24}$ kg.
:::
