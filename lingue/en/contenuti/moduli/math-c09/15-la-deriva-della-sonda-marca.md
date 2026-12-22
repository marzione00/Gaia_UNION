---
id: m15
titolo: The drift of the Marca probe
sottotitolo: [sottotitolo] A probe that came down by parachute was carried along by the wind; the bridge to physics passes through the decomposition of velocities with sine and cosine, the sum of the displacements of two layers of air, the cosine rule as a check and the arc of uncertainty that decides the search area
tipo: ponte
livello: applica
minuti: 35
luogo: sito:sonda
concetti: sine and cosine; tangent; inverse trigonometric functions; law of cosines; unit circle
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “La circonferenza goniometrica”, “Dai triangoli ai valori notevoli” and “Triangoli qualunque: area, seni e coseni”; the data of the descent and of the wind are invented
---
## [tit] The probe {#sonda}

The Bolis Marca was launched from {{colonia}} to study the atmosphere. Twelve years ago it lost contact and came down by parachute; during the descent it went on measuring pressure and temperature, and on the ground it recorded {{pBar|2}} bar and {{Tc|0}} degrees. Its recorder was recovered only recently, and Corrado Pallavicini wants to understand why the probe was found so far from the point expected. Ottavia Lanzoni makes of it a lesson on the link between trigonometry and the physics of motion.

## [tit] Two velocities, one trajectory {#velocita}

Under the parachute the probe was descending at almost constant speed, and meanwhile the wind was pushing it horizontally. The motion was the composition of two motions: a vertical one, downwards, and a horizontal one, with the velocity of the wind. In the upper part of the descent the probe was descending at 6 metres per second, and the wind was blowing at 12 metres per second towards the direction that forms $60°$ with east, counted anticlockwise.

The horizontal velocity is decomposed along the axes of the map like the point of the unit circle: component towards east $12\cos60°=6$ metres per second, component towards north $12\sin60°\approx10.4$. The total velocity, which combines the horizontal part and the vertical one, measures $\sqrt{12^2+6^2}\approx13.4$ metres per second, and descends with respect to the horizontal at an angle of $\arctan(6/12)\approx26.6°$. Nicolò Fabbriani notes that the probe was travelling more horizontally than vertically.

Nicolò proposes a check with the tangent. In the upper layer the probe descended by 6 metres and moved by 12 horizontally every second, so the trajectory was inclined by $\arctan(6/12)\approx26.6°$ to the horizontal; 6 kilometres of descent along that inclination correspond to $6/\tan26.6°\approx12$ kilometres horizontally, the same displacement as found with the time. The trigonometry of the trajectory and the kinematics of the two motions give the same result, because they describe the same line.

## [tit] The displacements of the two layers {#strati}

The probe descended from 8000 metres. Down to an altitude of 2000 metres it crossed the upper layer, with the wind just described: 6000 metres of descent at 6 metres per second, that is 1000 seconds, during which the wind moved it by $12\cdot1000=12$ kilometres towards the direction of $60°$. The displacement, decomposed, is $(12\cos60°;12\sin60°)\approx(6.00;10.39)$ kilometres.

Below 2000 metres the air is denser, and the probe was descending more slowly, at 5 metres per second; the wind, weaker, was blowing at 5 metres per second towards the direction of $120°$. The 2000 metres took 400 seconds, and the displacement was 2 kilometres: $(2\cos120°;2\sin120°)\approx(-1.00;1.73)$ kilometres.

The displacements are added component by component:
$$(6.00-1.00;\ 10.39+1.73)=(5.00;12.12)\ \text{kilometres}.$$
The distance from the point of release is $\sqrt{5.00^2+12.12^2}\approx13.1$ kilometres, in the direction with tangent $12.12/5.00\approx2.42$, that is about $67.6°$. Both components are positive, and the angle lies in the first quadrant, towards north-north-east.

## [tit] The check with the cosine rule {#controllo-coseno}

Ottavia proposes an independent check. The two displacements, of 12 and 2 kilometres, form a triangle with their resultant. The angle between the directions of $60°$ and $120°$ is $60°$; in the triangle, the angle included between the two consecutive sides is the supplement, $120°$. The cosine rule gives
$$d^2=12^2+2^2-2\cdot12\cdot2\cos120°=144+4+24=172,$$
and $d\approx13.1$ kilometres, as with the components. Nicolò remarks that the sign of the cosine is decisive: with the positive cosine of $60°$ we would obtain 124 and a distance of about 11.1 kilometres, which is wrong.

## [tit] Why the probe ended up far away {#perche}

The point expected by the technicians of the time had been calculated with the wind measured at ground level, a weak one, and the probe had been sought within three kilometres of the point of release. The wind at altitude, six times as strong, had done most of the displacement. Corrado adds a note of physics: the speed of descent under a parachute settles when the resistance of the air balances the weight, and it grows with gravity and decreases with the density of the air. On the planet gravity, {{gRel|2}} times the Earth’s, and the dense air act in opposite directions, and the probe descended more slowly near the ground, where the air is denser.

## [tit] The wrong prediction {#previsione}

Ottavia wants to know by how much the technicians of the time had been wrong. With the wind at ground level, 2 metres per second towards the direction of $120°$, applied for all the 1400 seconds of the descent, they had predicted a displacement of 2.8 kilometres: $(2.8\cos120°;2.8\sin120°)\approx(-1.40;2.42)$. The distance between the point predicted and the true one is
$$\sqrt{(5.00+1.40)^2+(12.12-2.42)^2}\approx\sqrt{41.0+94.1}\approx11.6\ \text{kilometres}.$$
The searches of the time had concentrated on an area more than eleven kilometres away from the probe. Corrado proposes a rule for future probes: measure the wind at altitude before every launch, and calculate the drift layer by layer.

## [tit] The search area {#ricerche}

The wind at altitude was known with an uncertainty of about $10°$ in its direction. Ottavia asks how far the point of arrival moves. Rotating by $10°$ the 12-kilometre displacement of the upper layer, its end describes an arc of a circle about $12\cdot10\cdot\pi/180\approx2.1$ kilometres long, on either side. The search area is therefore a band over four kilometres wide, about thirteen kilometres from the point of release, well away from the circle around the point predicted. An error of 10% in the speed of the wind would instead shift the point along the same direction, by about 1.3 kilometres. The two uncertainties, one angular and one radial, draw on the map a sector of an annulus.

## What remains {#bilancio}

A velocity or a displacement is decomposed along the axes with the cosine and the sine of its direction, like a point of the unit circle. Successive displacements are added component by component, and the distance and the direction of the resultant are obtained with Pythagoras’ theorem and with the tangent, choosing the quadrant from the signs. The cosine rule gives the same result, provided that the interior angle of the triangle is used. The wind at ground level, used for the whole descent, led to an error of more than eleven kilometres. An uncertainty in direction produces an arc, one in strength a radial shift. Corrado updates the probe’s record card with the recalculated point of arrival, a few steps from the one where it was found.

## Check questions {#controllo}

::: esercizio [blocco] A component towards west [medio]
A wind blows at 8 metres per second towards the direction of $150°$. Find the components towards east and towards north.
>>> soluzione
East: $8\cos150°=-4\sqrt3\approx-6.93$ metres per second, that is towards west; north: $8\sin150°=4$ metres per second.
:::

::: esercizio [blocco] A resultant displacement [medio]
A probe moves by 5 kilometres towards $0°$ and then by 3 kilometres towards $90°$. Find the distance and direction of the total displacement.
>>> soluzione
Components $(5;3)$: distance $\sqrt{34}\approx5.83$ kilometres, direction $\arctan\tfrac35\approx31.0°$.
:::

::: esercizio [blocco] The angle of the trajectory [medio]
In the lower layer, with descent at 5 metres per second and wind at 5 metres per second, what angle did the trajectory form with the horizontal?
>>> soluzione
$\arctan(5/5)=45°$: in the lower layer the probe was descending along a trajectory inclined at $45°$.
:::

::: esercizio [blocco] A third layer [medio]
If between 2000 and 1000 metres the wind had blown at 8 metres per second towards $90°$, with descent at 5 metres per second, by how much and in which direction would the probe have moved in that layer?
>>> soluzione
The stretch lasts $1000/5=200$ seconds, and the displacement is $8\cdot200=1600$ metres towards north: components $(0;1.6)$ kilometres.
:::

::: esercizio [blocco] The distance from the point predicted [medio]
If the point predicted had been 3 kilometres away towards $90°$ and the probe had arrived 13.1 kilometres away towards $67.6°$, how far would the true point have been from the one predicted?
>>> soluzione
The angle between the two directions is $22.4°$: $d^2=3^2+13.1^2-2\cdot3\cdot13.1\cos22.4°\approx9+171.6-72.7=107.9$, so $d\approx10.4$ kilometres.
:::
