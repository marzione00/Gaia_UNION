---
id: m14
titolo: Triangles too large at the Solis lighthouse
sottotitolo: [sottotitolo] From the ruins of a radio lighthouse, the limits of the geometry of the plane: a spherical planet makes the sum of the angles greater than 180 degrees, the horizon hides what lies behind the curvature, two parallel roads end up meeting, measured angles are never exact and the parallel postulate turns out to be a choice
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:faro
concetti: sum of the angles of a triangle; parallel lines and transversals; Pythagorean theorem; circumference and circle; sufficient data and auxiliary constructions
fonti: [fonti] Matematica di base, course book, chapter “Geometria elementare”, paragraphs “Rette e angoli: riconoscere le ipotesi”, “Triangoli: esistenza e classificazione” and “Dati sufficienti e costruzioni ausiliarie”, with the reference to the advanced topic “Geometrie, trasformazioni e simmetrie”
c-hor: sqrt(2*R*1000*20)/1000
c-hor2: sqrt(2*R*1000*80)/1000
c-exs: 0.5/(R*R)*206265
c-exc: 433000/(R*R)*180/3.14159265
c-oct: 3.14159265*R*R/2
c-e1: 1000/(R*R)*206265
---
## [tit] The lighthouse and its horizon {#faro}

The Pharus Solis guided the ships of the first expedition towards the site of the colony {{colonia}}. It collapsed twenty-one years ago, when the colony switched on its own lighthouse, and nobody has repaired it since. Its signal, which travelled at the speed of light, covered the little more than 0.7 km to the base in 2.4 µs. Of the mast the base remains, and beside it a reserve aerial 20 m high, still standing.

Ersilia Mancuso brings the class here with a question: how far does the geometry that the class has studied reach? All the theorems of the path hold in a plane. The planet, instead, is a sphere with a radius of {{R|0}} km, and the ground is full of craters.

## [tit] First limit: the planet is curved {#curvatura}

On a sphere the shortest line between two points is an arc of a great circle, a circle whose centre is the centre of the sphere, like the equator or a meridian. The triangles traced with arcs of great circles have angles that add up to more than $180°$, and the excess, measured in radians, is equal to the area of the triangle divided by the square of the radius:
$$\alpha+\beta+\gamma-\pi=\frac{A}{R^2}.$$
The formula, which is proved in the geometry of the sphere, is assumed here.

For the triangle that joins the base, the Pharus Solis and the Excubitorium Dune, with sides of one or two kilometres and an area of about half a square kilometre, the excess is about {{exs}} seconds of arc: no instrument of the colony could measure it. For an equilateral triangle with sides of a thousand kilometres and an area of about 433,000 km², the excess rises to about {{exc|2}} degrees, easily measurable. The extreme case is the triangle with one vertex at the pole and two vertices on the equator, a quarter of a turn apart: it has three right angles, the sum is $270°$, and its area, an eighth of the sphere, is about {{oct}} km².

The geometry of the plane is therefore an excellent approximation for the colony’s problems, and becomes wrong for triangles comparable with the radius of the planet.

## [tit] Second limit: behind the horizon {#orizzonte}

The reserve aerial is 20 m high. How far do its signals reach? Radio waves travel in a straight line, and the curvature of the planet hides what lies beyond the horizon. The distance of the horizon is obtained with Pythagoras: the radius that goes to the point of the horizon is perpendicular to the line of sight, which is tangent to the sphere, and the triangle formed by the centre, the top of the aerial and the point of the horizon is right-angled. With $h$ the height of the aerial,
$$d^2=(R+h)^2-R^2=2Rh+h^2\approx2Rh,$$
because $h^2$ is negligible compared with $2Rh$. For the aerial, $d\approx\sqrt{2Rh}\approx{{hor|1}}$ km.

On Earth the atmosphere bends radio waves slightly downwards, and the radio horizon extends about fifteen per cent beyond the geometrical one. There is no air here, the waves travel straight, and the geometrical calculation is the right one. Damiano Casadei observes that a crater or a monolith may shorten the horizon much more than the curvature does: the model of the smooth sphere ignores the relief.

## [tit] Third limit: parallels that meet {#parallele}

Two roads that start from the equator, a few kilometres apart, both perpendicular to the equator and heading north, seem parallel. As they go on they draw closer, and they meet at the pole: they are two meridians. On a sphere two great circles always meet at two opposite points, and parallel lines in Euclid’s sense do not exist. The theorem that the class used at the beginning of the path, the one about equal alternate interior angles between parallels, presupposes the plane.

## [tit] Fourth limit: angles never exact {#misure}

Even on ground that can be treated as flat, measurements have a limit. The colony’s theodolite measures angles with an error of about a tenth of a degree. Once the three angles of a triangle have been measured, their sum lies between $179.7°$ and $180.3°$, and deviations of that order are normal. The sum of $180°$ is a property of the ideal triangle, made of points without size and sides without thickness; a triangle of pegs and ropes respects it within the errors.

Damiano asks whether by measuring a large enough triangle one could discover the curvature of the planet. One can, provided that the excess exceeds the error of the measurements: with a tenth of a degree per angle an excess of a few tenths of a degree would be needed, that is a triangle with sides of several hundred kilometres. A story, probably legendary, has it that Gauss measured a triangle of mountain tops to check whether space was flat.

## [tit] Fifth limit: the postulate as a choice {#postulato}

In the nineteenth century Nikolai Lobachevsky and János Bolyai built, independently, a geometry in which infinitely many parallels pass through a point outside a line, and in which the sum of the angles of a triangle is less than $180°$. Bernhard Riemann studied geometries in which the curvature varies from point to point. These geometries are as consistent as Euclid’s, and they differ in the parallel postulate. Which one describes physical space is a question for physics: in Einstein’s general relativity, of 1915, matter curves space, and a ray of light that passes close to the Sun is deflected by about 1.75 seconds of arc, a tiny angle, yet measured for the first time in 1919. Euclidean geometry remains the right one for the colony’s problems, because the curvatures at play are tiny compared with the precision of the measurements.

## What remains {#bilancio}

The geometry of the plane describes well figures that are small compared with the radius of the planet. On the sphere the sum of the angles exceeds $180°$ by an excess proportional to the area, parallels meet, and the horizon, calculated with Pythagoras, limits what a straight line can reach. Measurements have errors that make it impossible to verify on a small scale properties such as the exact sum of the angles. The parallel postulate is a choice, and other choices give consistent geometries. Ersilia concludes that every theorem carries its hypotheses with it, and that the first check is to ask whether they hold.

## Check questions {#controllo}

::: esercizio [blocco] The horizon from a taller tower [avanzato]
By what factor does the distance of the horizon grow if the aerial goes from 20 m to 80 m? How much is it on the planet?
>>> soluzione
The distance grows like $\sqrt h$: when the height is made four times as great it doubles, and reaches about {{hor2|1}} km.
:::

::: esercizio [blocco] The triangle with three right angles [avanzato]
Check the formula of the excess for the triangle with one vertex at the pole and two on the equator a quarter of a turn apart.
>>> soluzione
The excess is $270°-180°=90°=\pi/2$ radians. The area is an eighth of the sphere, $4\pi R^2/8=\pi R^2/2$, and divided by $R^2$ it gives $\pi/2$.
:::

::: esercizio [blocco] A neglected error [avanzato]
In the formula of the horizon $h^2$ was neglected. Work out $2Rh$ and $h^2$ for the 20 m aerial and estimate the relative error on the distance.
>>> soluzione
$2Rh\approx3.2\cdot10^8$ m², $h^2=400$ m²: the ratio is about $1.3\cdot10^{-6}$, and the relative error on the distance, half of this ratio, is about $6\cdot10^{-7}$.
:::

::: esercizio [blocco] A triangle of a thousand square kilometres [avanzato]
Estimate the spherical excess, in seconds of arc, of a triangle of 1000 km² traced on the planet. Could the colony’s theodolite detect it?
>>> soluzione
$1000/R^2$ radians, with $R={{R|0}}$ km, that is about {{e1|1}} seconds of arc: much less than the tenth of a degree, 360 seconds, that the theodolite distinguishes.
:::
