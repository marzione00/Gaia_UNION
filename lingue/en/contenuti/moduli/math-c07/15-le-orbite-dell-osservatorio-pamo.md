---
id: m15
titolo: The orbits of the Observatorium Pamo
sottotitolo: [sottotitolo] Between the walls of the first expedition’s observatory, conics become trajectories; Kepler’s third law gives the mass of the star, the ellipse of a comet is written with the star at one focus, and the launch speed decides whether a probe describes an ellipse, a parabola or a hyperbola
tipo: ponte
livello: applica
minuti: 35
luogo: sito:osservatorio
concetti: ellipse, foci and semi-axes; eccentricity; parabola, focus and directrix; hyperbola and asymptotes; classification of conics
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraphs “Ellisse: somma di distanze costante”, “Iperbole: differenza di distanze costante” and “Classificazione delle coniche”; Isaac Newton, Philosophiae Naturalis Principia Mathematica, London 1687, book I, section 3
c-Ms: pow(a,3)/pow(year/365.25,2)
c-yr: year/365.25
c-Tcm: sqrt(27/(pow(a,3)/pow(year/365.25,2)))
c-vc: vesc/sqrt(2)
c-vinf: sqrt(144-vesc*vesc)
c-vper: 2*3.14159265*3*sqrt(2.75)/sqrt(27/(pow(a,3)/pow(year/365.25,2)))/0.5*4.7406
c-vaf: 2*3.14159265*3*sqrt(2.75)/sqrt(27/(pow(a,3)/pow(year/365.25,2)))/5.5*4.7406
---
## [tit] An observatory without a dome {#osservatorio}

The first expedition built the Observatorium Pamo on a rise far from the lights of the base camp. When {{colonia}} had an observatory of its own, the telescope was taken down and moved; later the dome collapsed, and today the sky can be seen directly from the circular floor. In this place the two quantities that fix the planet’s orbit were measured: the length of the year, about {{year|0}} Earth days, and the average distance from the star, about {{a|2}} astronomical units.

Ludmilla Ghislieri brings the class here to connect conics with physics. The curves studied so far as loci of points, she explains, also describe the motion of bodies under gravity, and their parameters have a precise physical meaning: the semi-major axis fixes the period, the eccentricity measures how far the orbit departs from a circle, the type of conic depends on the energy.

## [tit] From the length of the year to the mass of the star {#massa}

Kepler’s third law links the period $T$ and the semi-major axis $a$ of the orbit to the mass $M$ of the star. With the period in Earth years, the semi-major axis in astronomical units and the mass in solar masses, the law takes the form $T^2=a^3/M$. The planet’s year lasts {{yr|2}} Earth years, and so

$$M=\frac{a^3}{T^2}\approx{{Ms|2}}\ \text{solar masses}.$$

Fulvio Gherardesca remarks that the result is just above one solar mass, compatible with a star of type G0, a little hotter and more massive than the Sun. Ludmilla adds that the most direct way of weighing a star is to observe the motion of a body that travels around it.

In the Principia, in 1687, Newton proved that Kepler’s law follows from universal gravitation, and that under a force inversely proportional to the square of the distance the possible orbits are conics with the centre of attraction at one focus. In the ellipse the focus is a special point, and the star occupies one of the two foci, while the other stays empty.

## [tit] The ellipse of a comet {#cometa}

Ludmilla proposes an example. A comet of the star of {{colonia}} passes at perihelion 0.5 astronomical units from the star, and at aphelion it goes as far away as 5.5. Perihelion and aphelion are the ends of the major axis, so $2a=0.5+5.5=6$ and $a=3$. The star is at one focus, at distance $c$ from the centre, with $a-c=0.5$: hence $c=2.5$. The semi-minor axis comes from $b^2=a^2-c^2=9-6.25=2.75$, that is $b\approx1.66$, and the eccentricity is $e=c/a\approx0.83$, a very elongated ellipse.

With the centre at the origin and the major axis on the $x$ axis, the orbit has equation

$$\frac{x^2}{9}+\frac{y^2}{2.75}=1,$$

with the star at the focus $F(2.5;0)$. The perihelion is $(3,0)$, the aphelion $(-3,0)$. Fulvio checks an easy point: at the end of the minor axis, $(0;1.66)$, the distance from the star is $\sqrt{6.25+2.75}=3$, exactly the semi-major axis. The result holds for every ellipse, because the end of the minor axis is equally far from the two foci and the sum of the two distances is $2a$.

The period follows from Kepler’s law: $T=\sqrt{a^3/M}=\sqrt{27/M}\approx{{Tcm|1}}$ Earth years. Kepler’s second law, that of equal areas in equal times, also says how the speed varies: at the end points of the major axis the speed is inversely proportional to the distance from the star, and so at perihelion the comet moves eleven times as fast as at aphelion.

## [tit] Equal areas {#aree}

Fulvio asks how the ratio of eleven between the speeds is obtained. Ludmilla starts from the second law: the segment joining the star to the comet sweeps out equal areas in equal times. In one period the segment sweeps the whole ellipse, whose area is $\pi ab=\pi\cdot3\cdot1.66\approx15.6$ square astronomical units, and so in every year it sweeps about $15.6/{{Tcm|1}}$ of them.

At perihelion the velocity is perpendicular to the segment that goes to the star. In a short time $\Delta t$ the comet covers an almost straight stretch of length $v\,\Delta t$, and the segment sweeps a thin triangle of base $v\,\Delta t$ and height $r$, with area $\tfrac12 r v\,\Delta t$. Equating this area to the one swept in the same time we obtain $v=2\pi ab/(Tr)$. With $r=0.5$ astronomical units at perihelion and $r=5.5$ at aphelion, the two speeds are about {{vper|0}} and {{vaf|1}} km/s, in the ratio $5.5/0.5=11$.

The calculation uses only the parameters of the ellipse and the period. Fulvio notes that the comet spends most of its time far from the star: near aphelion it moves slowly, and there the same area requires a much shorter arc. Ludmilla adds that periodic comets are observed just like this, bright and fast for a few weeks around perihelion, then slow and faint for years.

## [tit] Ellipse, parabola or hyperbola {#lancio}

The last question concerns a probe launched horizontally from a point of the planet, neglecting the atmosphere and the rotation. The conic described depends on the launch speed $v$, and the threshold values come from the radius of the planet and from its gravity.

1. With $v=\sqrt{gR}\approx{{vc|1}}$ km/s the probe describes a circle that skims the ground.
2. Between this speed and the escape velocity, about {{vesc|1}} km/s, the orbit is an ellipse, with the launch point at the point closest to the centre of the planet.
3. With $v$ equal to the escape velocity the orbit is a parabola: the probe moves away for ever, and its speed tends to zero.
4. With $v$ greater than the escape velocity the orbit is one branch of a hyperbola, and the probe keeps a residual speed at a great distance.
5. With $v$ less than $\sqrt{gR}$ the ellipse cuts the ground, and the probe falls back.

The criterion is the sign of the energy per unit of mass, $E=v^2/2-GM/r$: negative for the ellipse, zero for the parabola, positive for the hyperbola. Fulvio notes that in the classification of conics too the type depends on a sign, the one that links the coefficients of the second-degree terms, and that the parabola lies on the border between the two cases, like the probe launched at exactly the escape velocity.

The asymptotes of the hyperbola have a physical meaning. Far from the planet the trajectory of the probe approaches a line, and the direction of that line is the direction in which the probe will travel in space. Missions that pass close to a planet to change direction, the so-called gravity assists, make use precisely of the angle between the two asymptotes.

## What remains {#bilancio}

Orbits under gravity are conics with the centre of attraction at one focus. The semi-major axis of the ellipse fixes the period through Kepler’s third law, which with the year and the distance of the planet gives the mass of the star. The eccentricity measures the elongation, and perihelion and aphelion are enough to write the equation of the orbit; the law of areas gives the speeds at the end points. The type of conic depends on the sign of the energy, as in the classification it depends on the sign of a combination of coefficients.

## Check questions {#controllo}

::: esercizio [blocco] The perihelion of another comet [medio]
A comet has its perihelion at 1 astronomical unit and its aphelion at 9. Work out semi-axes, eccentricity and period, taking for the star the mass found in the module.
>>> soluzione
$2a=10$, $a=5$; $c=a-1=4$; $b=\sqrt{25-16}=3$; $e=0.8$. The period is $T=\sqrt{125/M}$: with $M\approx{{Ms|2}}$ solar masses it comes to a little less than 11 Earth years.
:::

::: esercizio [blocco] The flux at perihelion [medio]
If the orbit of the planet had eccentricity 0.05, by how much would the flux of light received vary between aphelion and perihelion? The flux is inversely proportional to the square of the distance.
>>> soluzione
The extreme distances are $a(1-e)$ and $a(1+e)$, in the ratio $1.05/0.95\approx1.105$. The flux varies by the square of this ratio, about 1.22: at perihelion the planet would receive about 22% more light than at aphelion.
:::

::: esercizio [blocco] The residual speed [avanzato]
A probe leaves the planet at 12 km/s, neglecting atmosphere and rotation. Knowing that $v^2-v_{fuga}^2$ stays equal to the square of the residual speed at a great distance, work out that speed.
>>> soluzione
$v_\infty=\sqrt{12^2-({{vesc|2}})^2}\approx{{vinf|1}}$ km/s. The trajectory is one branch of a hyperbola, because $12$ km/s exceeds the escape velocity.
:::
