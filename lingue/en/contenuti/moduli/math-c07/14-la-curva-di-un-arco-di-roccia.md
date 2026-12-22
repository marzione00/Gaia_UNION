---
id: m14
titolo: The curve of a rock arch
sottotitolo: [sottotitolo] In front of a natural arch, the question of which conic describes its profile opens a review of the limits of analytic geometry: curves that no conic describes, flat maps of a curved planet, equations that have no real points and measurements that are not enough to choose between two models
tipo: limiti
livello: approfondisci
minuti: 35
luogo: raro:arco
concetti: classification of conics; reduction to canonical form; parabola, focus and directrix; ellipse, foci and semi-axes; distance between two points; geometric locus
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraphs “Classificazione delle coniche”, “Riduzione delle coniche alla forma canonica” and “Ripasso e collegamenti”; Robert Hooke, A Description of Helioscopes, London 1676
---
## [tit] The arch of Saton {#arco}

The Arcus Saton has a span of 37 metres and a height of 23. Water and wind have removed a soft layer, leaving suspended the harder rock that covered it. The weight compresses the arch along its curve, and the structure stands as long as the curve follows the path of the internal thrusts. Since the stress grows with gravity, which here is {{gRel|2}} times the Earth’s, the maximum size of an arch like this exceeds by about 10% that of its twin on Earth.

Ercole Canossa has to put the arch on the map of {{colonia}}, and Fulvio Gherardesca proposes describing its profile with an equation. A parabola? A half ellipse? Ercole answers that the question is a good one, and that the answer shows some limits of the tools studied.

## [tit] First limit: not all curves are conics {#coniche}

With the origin at the centre of the base and the arch 37 metres wide, the feet are at $(\pm18.5;0)$ and the top at $(0,23)$. Through these three points pass both the parabola $y=23\left(1-x^2/342.25\right)$ and the half ellipse $x^2/342.25+y^2/529=1$. At a quarter of the span, at $x=9.25$, the parabola predicts a height of 17.25 metres, the ellipse about 19.9. A measurement at that point would be enough to choose between the two.

Ercole warns, however, that probably neither of the two is right. An arch that bears only its own weight, with a uniform thickness, has the best shape when it follows the curve of a hanging chain turned upside down. Robert Hooke understood this: in his book on helioscopes, printed with the date 1676, he hid the idea in a Latin anagram that was solved only after his death. The sense of the sentence is that the rigid arch stands by turning upside down the shape of the flexible hanging chain. Galileo, in the Discourses of 1638, had compared the curve of the chain to a parabola; in 1691 Leibniz, Huygens and Johann Bernoulli found its exact equation. The curve, called a catenary, resembles a parabola near the vertex. It stays outside the family of conics, however, because its equation contains an exponential function and cannot be written as a second-degree equation in $x$ and $y$.

Conics are a small and precious family, described by second-degree equations. Many important curves lie outside this family, and analytic geometry studies them with different tools, such as exponential and trigonometric functions.

## [tit] Second limit: a flat map of a curved planet {#curvatura}

Ercole’s map is flat, and on it distances are calculated with Pythagoras’ theorem. The planet, however, is a sphere of radius {{R|0}} kilometres. Over distances of a few kilometres the difference is invisible, and it grows rapidly with distance. Ercole works out that between the length of an arc of a great circle and that of the corresponding chord there is a difference of about one metre in a hundred kilometres, and of more than a kilometre in a thousand. Besides, no flat map can preserve all the distances of a curved region at once: it is a theorem proved by Gauss in 1827.

For the map of the colony, which covers a few kilometres, the Cartesian plane is an excellent approximation. For a map of the whole continent coordinates on the sphere would be needed, latitude and longitude, and different formulas for distances.

## [tit] Third limit: equations that describe nothing {#vuote}

Fulvio tries writing a second-degree equation at random, $x^2+4y^2+2x+10=0$, and asks which conic it is. The coefficients of $x^2$ and $y^2$ are positive and different, and the type should be elliptic. Completing the square, however, we obtain $(x+1)^2+4y^2=-9$: no real point satisfies the equation. The classification by type concerns only the second-degree terms; whether the curve exists depends on the sign of what is left after completing the square. In other cases the equation describes a degenerate figure: $x^2-y^2=0$ is the pair of lines $y=\pm x$, and $x^2+y^2=0$ a single point.

## [tit] Fourth limit: measurements and models {#misure}

Three points are enough for a parabola or an ellipse with a vertical axis and its vertex at the top to pass through them, and precisely for this reason three points are not enough to choose between the two models. Other points are needed, and with other points the measurements almost always fall a little off any curve. We must then look for the closest curve, with least squares, and compare the deviations. If the deviations of the two models are of the same order as the error of measurement, the data do not allow a choice. Fulvio measures the height of the arch at a quarter of the span with the rangefinder, and finds 18.4 metres, halfway between the parabola and the ellipse, and close to that of a catenary with the same feet and the same height.

## [tit] Fifth limit: fragile intersections {#fragili}

The last limit concerns calculations. Fulvio intersects two edges of the path that passes under the arch, almost parallel, with equations $y=x$ and $y=1.01x-1$, and finds the point $(100,100)$. A small correction of the second gradient, from 1.01 to 1.02, shifts the intersection to $(50,50)$: a change of 1% in one datum halves the distance of the point from the origin. The system is ill-conditioned, and the reason is geometrical: two almost parallel lines meet far away, and a small rotation of one of the two makes the meeting point slide a long way along the other.

Ercole draws from it a practical rule for the map. A point obtained as the intersection of measured lines deserves trust only if the lines cut each other at a wide angle. When the angle is small, it is best to measure the point directly, or to add a third line that cuts the first two almost at right angles.

## What remains {#bilancio}

Analytic geometry describes lines and conics precisely, and with them many useful shapes. The catenary, the ideal shape for arches, requires an exponential function and shows that conics cover only part of the curves. Flat maps work over small regions, and on a whole planet they fail by a theorem. A second-degree equation may describe no point, or describe a degenerate figure. Three measurements determine a model, and to test it others are needed. The intersection of two almost parallel lines is fragile, because small errors in the coefficients shift it a great deal. Ercole puts the arch on the map with the coordinates of its feet and of its top, and with a note on its shape: probably a catenary.

## Check questions {#controllo}

::: esercizio [blocco] Parabola or ellipse [avanzato]
For an arch 20 m wide and 10 m high, with its feet at $(\pm10,0)$ and its top at $(0,10)$, what heights do the parabola and the half ellipse through the three points predict at $x=5$?
>>> soluzione
Parabola: $y=10(1-x^2/100)$, at $x=5$ it is 7.5 m. Half ellipse: $x^2/100+y^2/100=1$, here a semicircle of radius 10, at $x=5$ it is $\sqrt{75}\approx8.66$ m. The difference, more than a metre, can be measured.
:::

::: esercizio [blocco] An empty equation [avanzato]
Establish whether $x^2+y^2-4x+6y+20=0$ describes a circle, a point or no point.
>>> soluzione
Completing the squares: $(x-2)^2+(y+3)^2=4+9-20=-7$. A sum of squares is always greater than or equal to zero, so the equation describes the empty set.
:::

::: esercizio [blocco] A degenerate conic [avanzato]
What figure does $4x^2-9y^2=0$ describe? To which type does it belong according to its coefficients?
>>> soluzione
The equation factorises as $(2x-3y)(2x+3y)=0$: it is the pair of lines $y=\tfrac23x$ and $y=-\tfrac23x$. Because of the opposite signs of the coefficients it is of the hyperbolic type, and it represents the asymptotes of a family of hyperbolas.
:::
