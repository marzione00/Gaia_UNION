---
id: m10
titolo: The hyperbolic navigator of the wreck
sottotitolo: [sottotitolo] In the cabin of a crashed courier there is still a radio navigation receiver that locates the ship by measuring the difference between the arrival times of two signals; each measurement places the receiver on one branch of a hyperbola, and two measurements fix it at a point
tipo: strumento
livello: applica
minuti: 30
luogo: sito:relitto
concetti: hyperbola and asymptotes; geometric locus; distance between two points; classification of conics; Cartesian coordinates
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraphs “Iperbole: differenza di distanze costante” and “Equazioni di luoghi e appartenenza”; historical documentation on the LORAN and Decca systems
c-ve: vesc
---
## [tit] The wreck and the receiver {#relitto}

The Naufragium Tenri is a courier of the same class as those that still serve the system. It crashed twenty-five years ago during the descent towards {{colonia}}, through a failure of the braking engines; the dense air, {{pBar|2}} bar at the surface, slowed the fall, and the hull reached the ground broken in two but recognisable. To take it back into orbit one would have to exceed the planet’s escape velocity, {{ve|1}} km/s, and nobody has ever tried.

Ercole Canossa and Fulvio Gherardesca visit the wreck to recover the navigation receiver, which the colony’s museum wants to exhibit. It is a box with a screen on which families of curves appear, and Fulvio recognises them: they are branches of hyperbolas. Ercole explains that the receiver used two pairs of radio beacons on the ground, and that each pair placed the ship on a curve.

## [tit] The difference in times {#tempi}

Two transmitters, $A$ and $B$, emit radio pulses at the same instant. The ship’s receiver measures how much time passes between the arrival of the pulse from $A$ and that from $B$. Radio waves travel at the speed of light, about 300,000 kilometres per second, and a delay of one microsecond corresponds to 300 metres of extra path. If the pulse from $B$ arrives 40 microseconds after the one from $A$, the ship is 12 kilometres further from $B$ than from $A$.

The receiver does not know the two distances and knows only their difference. The set of the points whose distance from $B$ exceeds by 12 kilometres the distance from $A$ is a geometric locus: one branch of a hyperbola with its foci at the two transmitters. Each delay measured corresponds to a different branch, and the receiver’s screen showed a family of them, with the number of the delay beside each curve.

## [tit] The equation of the curve {#equazione}

Ercole puts the two transmitters on the $x$ axis, 40 kilometres apart, symmetric about the origin: $A(20,0)$ and $B(-20,0)$. The distance between the foci is $2c=40$, so $c=20$. The difference of the distances is $2a=12$, so $a=6$. The third parameter is $b^2=c^2-a^2=400-36=364$. The points with a constant difference lie on the hyperbola
$$\frac{x^2}{36}-\frac{y^2}{364}=1,$$
and precisely on the right-hand branch, the one closer to $A$, because the ship is nearer to $A$ than to $B$. The vertex of the branch is $(6,0)$: a point of the axis that is 14 kilometres from $A$ and 26 from $B$, with a difference of exactly 12.

Fulvio checks another point. With $x=10$ the equation gives $y^2=364\cdot(100/36-1)=364\cdot\tfrac{64}{36}\approx647$, that is $y\approx25.4$. The point $(10;25.4)$ is about $A$ kilometres from $\sqrt{100+647}\approx27.3$ and about $B$ from $\sqrt{900+647}\approx39.3$: the difference is 12, as it must be.

## [tit] The asymptotes and the precision {#asintoti}

Far from the transmitters, the branches of the hyperbola approach the lines $y=\pm\tfrac ba\,x$, the asymptotes, with gradient $\pm\sqrt{364}/6\approx\pm3.18$. A distant ship, then, is almost on a line that leaves the midpoint between the two transmitters: the measurement of the delay tells it in which direction it lies, more than at what distance. This is why a single delay is not enough.

The receiver used a second pair of transmitters, with another base line. The second measurement places the ship on a branch of another hyperbola, and the position is the intersection of the two branches. Two hyperbolas may meet at more than one point, and the receiver chose the one compatible with the estimated course.

The precision depends on the angle at which the two curves cross. If they cut each other almost at right angles, a small error in the delays shifts the intersection only a little; if they cut at a small angle, like two almost parallel lines, the same error shifts the intersection a great deal. It is the same phenomenon as in ill-conditioned systems, seen with curves.

## [tit] How far the curve moves {#spostamento}

Fulvio wants a number for the effect of the angle. An error of one microsecond in the delay changes the difference of the distances by 300 metres, that is $2a$ by 0.3 kilometres and $a$ by 0.15. On the axis, between the two transmitters, the vertex of the branch moves by 150 metres: in that zone the curves of the family are almost perpendicular to the base line and close together, and the measurement is precise.

Beyond the transmitter $A$, on the extension of the base line, the situation changes. For every point of the axis with $x>20$ the difference of the distances is exactly 40 kilometres, the distance between the transmitters: with $2a=2c$ the hyperbola degenerates into the half-line that starts from $A$. A slightly smaller delay is enough to obtain a very narrow branch. With $2a=39.7$ kilometres, that is one microsecond less, we have $a=19.85$ and $b^2=400-394.02\approx5.98$; at the point of the branch with $x=25$ we find $y^2=5.98\cdot(625/394.02-1)\approx3.50$, so $y\approx1.87$ kilometres. The same microsecond that between the transmitters shifts the curve by 150 metres shifts it here by almost two kilometres.

Fulvio checks the point $(25;1.87)$: the distances from $B$ and from $A$ are about $\sqrt{45^2+3.50}\approx45.04$ and $\sqrt{5^2+3.50}\approx5.34$ kilometres, with a difference of 39.70. Ercole explains that navigators knew this defect well: near the extension of the base lines the charts marked zones in which the position should not be obtained from that pair of transmitters.

## [tit] A story of the twentieth century {#storia}

Hyperbolic radio navigation was developed during the Second World War. In the United States the LORAN system was born, in the United Kingdom the Decca system, used to guide the ships in the Normandy landings of 1944. For half a century ships and aircraft found their position on nautical charts printed with families of hyperbolas. Navigation satellites then replaced them with a different principle: instead of the difference between the times from two transmitters, the receiver measures the times from many satellites, and the position is the intersection of spheres instead of hyperbolas. In the United States the stations of the last LORAN system were switched off in 2010.

Ercole adds a detail tied to the planet. In the colony’s dense air radio waves travel a little more slowly than in a vacuum, by about one and a half thousandths; over 12 kilometres the error is twenty metres or so, negligible for a ship and significant for a topographical survey. The receiver of the wreck contained a correction for this effect.

## What remains {#bilancio}

A receiver that measures the difference between the arrival times of two signals knows the difference of the distances from two points, and so it lies on a branch of a hyperbola with its foci at the transmitters. The parameters of the hyperbola are obtained from the distance between the transmitters and from the difference measured; the asymptotes show that far from the foci the measurement gives above all a direction. Two pairs of transmitters give two branches, and the position is their intersection, the more precise the closer to a right angle the curves cut each other. The receiver of the wreck, cleaned up, is now on show in the central hall, with its screen lit on a family of hyperbolas.

## Check questions {#controllo}

::: esercizio [blocco] Another delay [medio]
With the same transmitters, 40 kilometres apart, the receiver measures a delay of 100 microseconds. What is the difference of the distances? Write the equation of the hyperbola.
>>> soluzione
The difference is $100\cdot0.3=30$ km, so $a=15$. With $c=20$, $b^2=400-225=175$, and the hyperbola is $x^2/225-y^2/175=1$.
:::

::: esercizio [blocco] An impossible delay [medio]
Why does a delay of 150 microseconds, with transmitters 40 kilometres apart, indicate an error of measurement?
>>> soluzione
The difference of the distances would be 45 km, greater than the distance between the transmitters. By the triangle inequality, the difference of the distances of a point from two foci is at most equal to the distance between the foci, so no point of the plane achieves it.
:::

::: esercizio [blocco] Zero delay [medio]
What does the locus of the points with zero delay describe? Is it still a hyperbola?
>>> soluzione
With zero delay the points are equidistant from the two transmitters: the locus is the perpendicular bisector of the segment $AB$, the line $x=0$. It is the limiting case of the family, with $a=0$, and in that case the curve degenerates into a line.
:::

::: esercizio [blocco] One microsecond more [medio]
On the axis between the two transmitters, how far does the vertex of the branch move if the delay goes from 40 to 41 microseconds?
>>> soluzione
The difference of the distances goes from 12 to 12.3 kilometres, and $a$ from 6 to 6.15. The vertex goes from $(6,0)$ to $(6.15;0)$: it moves by 150 metres towards $A$, because a greater difference indicates a point closer to $A$.
:::
