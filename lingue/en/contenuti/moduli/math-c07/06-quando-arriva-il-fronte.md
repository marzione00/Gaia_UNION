---
id: m06
titolo: When the front arrives
sottotitolo: [sottotitolo] A Fermi estimate at the weather station, where a storm front recorded by two instruments becomes a line, its position an hour later a parallel line, and the distance of a point from a line says when the storm will reach the colony
tipo: stima
livello: applica
minuti: 30
luogo: sito:stazione
concetti: line through two points; parallel and perpendicular lines; distance of a point from a line; equation of the line; Cartesian coordinates
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraph “La retta e la scelta della forma”, with the sub-paragraphs “Scegliere la forma dai dati” and “Distanza di un punto da una retta”; the data of the front are invented
---
## [tit] A front from the sea {#fronte}

The Statio tempestatum Isca records an average temperature at the surface of {{Tc|0}} degrees and a pressure of {{pBar|2}} bar; the greenhouse effect of the atmosphere, dense and rich in carbon dioxide, raises the temperature by 71 degrees with respect to that of radiative equilibrium, about $-61$. Storms arrive from the sea as elongated fronts, tens of kilometres long, which advance almost straight. When a front approaches, the colony takes in the leaf platforms and closes the membrane greenhouses.

One afternoon Ercole Canossa and Fulvio Gherardesca are at the station for the monthly visit when the barometer plunges. At 2 p.m. the front passes over the station and, at the same instant, over a weather buoy out at sea. Ercole asks Fulvio to estimate when the storm will arrive at {{colonia}}, using only the map and two measurements.

## [tit] The assumptions {#ipotesi}

1. The front, on the scale of a few tens of kilometres, is a straight line.
2. The front advances parallel to itself, that is without turning, at constant speed.
3. The positions of the station and of the buoy are known with an error of a few hundred metres, negligible compared with the distances involved.

On Ercole’s map, with the origin in the central hall of the colony and the coordinates in kilometres, the station is at $S(12,3)$ and the buoy at $B(4,15)$.

## [tit] The line of the front {#retta}

At 2 p.m. the front passes through $S$ and through $B$, so it coincides with the line through those two points. The gradient is $(15-3)/(4-12)=-\tfrac32$, and the point and gradient form gives $y-3=-\tfrac32(x-12)$. Multiplying by 2 and rearranging:
$$3x+2y-42=0.$$
Fulvio checks with the two points: $36+6-42=0$ and $12+30-42=0$.

The distance of the colony, at the origin, from this line is
$$d_{14}=\frac{|0+0-42|}{\sqrt{9+4}}=\frac{42}{\sqrt{13}}\approx11.6\ \text{km}.$$
The distance of a point from a line is the length of the perpendicular segment, and that is precisely the distance the front has to cover to arrive, if it advances perpendicularly to itself.

## [tit] The speed of the front {#velocita}

At 3 p.m. a seaweed fisher from the colony, in a boat, reports having been reached by the front at the point $Q(9,0)$, near the coast. By assumption 2, at 3 p.m. the front is a line parallel to the previous one, that is with equation $3x+2y+c=0$, and it passes through $Q$: $27+0+c=0$, so $c=-27$. The line at 3 p.m. is
$$3x+2y-27=0.$$
The distance between two parallel lines is obtained by measuring the distance of a point of one from the other. From the colony, the 3 p.m. line is $27/\sqrt{13}\approx7.5$ km away. In one hour the front has covered $11.6-7.5\approx4.2$ km towards the colony: a speed of about 4.2 kilometres per hour. Fulvio checks it in another way: the distance of $Q$ from the 2 p.m. line is $|27-42|/\sqrt{13}\approx4.2$ km.

The sign of the expression $3x+2y-42$ says on which side of the line a point lies. At the origin it equals $-42$, negative, and in the 3 p.m. line the constant term has gone from $-42$ to $-27$: the front has moved closer on the side where the colony is. If the constant term had moved away from zero, the front would be receding.

## [tit] The estimate of the arrival {#arrivo}

At the estimated speed, the 7.5 kilometres that separate the colony from the 3 p.m. front are covered in about $7.5/4.2\approx1.8$ hours, that is one hour and forty-eight minutes. The storm would arrive at about ten to five.

Ercole asks how far the result can be trusted. The weakest assumptions are two: the front might speed up or slow down, and it might bend. An error of 20% in the speed shifts the arrival by twenty minutes or so either way; a front that turns by a few degrees changes the perpendicular distance by a few hundred metres. Fulvio writes the estimate as “between 4.30 and 5.15 p.m.”, and Ercole sends it to the council: the leaf platforms must be taken in by 4 p.m.

## [tit] The four o’clock check {#controllo16}

At 4 p.m. two new reports arrive. A technician at $T(2,3)$ and a boat at $U(5;-1.5)$ say that they have been reached by the front at the same moment. Fulvio uses them to put assumption 2 to the test. If the front advances without turning, at 4 p.m. it must be a line parallel to the previous ones, $3x+2y+c=0$, and pass through both points. For $T$ we obtain $6+6+c=0$, that is $c=-12$; for $U$ we obtain $15-3+c=0$, once again $c=-12$. The two reports lie on the same parallel line, $3x+2y-12=0$, and the assumption holds.

The 4 p.m. line is $12/\sqrt{13}\approx3.3$ km from the colony. Between 3 and 4 p.m. the front covered $7.5-3.3\approx4.2$ km, the same distance as in the previous hour, and the constant speed is confirmed too. The time left is $3.3/4.2\approx0.8$ hours, about fifty minutes: the updated estimate gives 4.48 p.m.

Ercole proposes imagining the opposite case. If the boat had reported the front at $(4,-1)$, the line through $T$ and that point would have gradient $(-1-3)/(4-2)=-2$, different from $-\tfrac32$: the front would have turned. The angle between two lines with gradients $m_1$ and $m_2$ has tangent $\left|\dfrac{m_2-m_1}{1+m_1m_2}\right|$, here $\left|\dfrac{-2+1.5}{1+3}\right|=0.125$, that is about 7 degrees. The new line would be $2x+y-7=0$, $7/\sqrt5\approx3.1$ km from the colony, and the arrival would come a few minutes earlier. The check with two points at the same instant serves precisely to tell the two cases apart.

## What remains {#bilancio}

Two points of a front give its line; a third point, an hour later, gives the parallel line; the distance between the two lines gives the speed, and the distance of the colony from the second line gives the time that is left. The sign of the expression $ax+by+c$ at a point says on which side of the line it lies, and its change says whether the front is approaching. The estimate is worth as much as the assumptions, and a good result is written as an interval. Two reports collected at the same instant put to the test the assumption of a front that advances without turning. That evening the front reaches the colony at 4.55 p.m., inside the interval predicted.

## Check questions {#controllo}

::: esercizio [blocco] Another buoy [medio]
A second buoy is at $(10,6)$. At 2 p.m. did the front also pass over it? Check with the equation of the 2 p.m. line.
>>> soluzione
Substituting: $30+12-42=0$. The point lies on the line, so at 2 p.m. the second buoy was under the front, in agreement with the assumption that the front is straight.
:::

::: esercizio [blocco] The distance between parallels [medio]
Work out the distance between the lines $3x+2y-42=0$ and $3x+2y-27=0$ with the formula $|c_1-c_2|/\sqrt{a^2+b^2}$, and compare it with the value in the text.
>>> soluzione
$|-42+27|/\sqrt{13}=15/\sqrt{13}\approx4.16$ km, the same value obtained as the difference of the distances from the colony. The formula holds because the two lines have the same coefficients of $x$ and $y$.
:::

::: esercizio [blocco] A slower front [medio]
If the 3 p.m. front had passed through $(11,0)$ instead of $(9,0)$, what speed and what time of arrival would you estimate?
>>> soluzione
The 3 p.m. line would be $3x+2y-33=0$, $33/\sqrt{13}\approx9.2$ km from the colony. In one hour the front would have covered about $11.65-9.15=2.5$ km, and the remaining 9.15 km would take about 3.7 hours: arrival at about 6.40 p.m.
:::

::: esercizio [blocco] The five o’clock front [medio]
The lines of the front at 2, 3 and 4 p.m. have constant terms $-42$, $-27$ and $-12$. If the front goes on in the same way, which line does it occupy at 5 p.m.? On which side is the colony?
>>> soluzione
The constant term grows by 15 every hour, so at 5 p.m. the line is $3x+2y+3=0$. At the origin the expression equals $+3$, positive, while at the earlier hours it was negative: the colony is by now on the other side of the front, which has already gone past it.
:::
