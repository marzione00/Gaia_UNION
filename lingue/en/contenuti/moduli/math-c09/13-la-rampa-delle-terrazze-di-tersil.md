---
id: m13
titolo: The ramp of the Tersil terraces
sottotitolo: [sottotitolo] A ramp for the researchers’ trolleys has to climb the slope of the travertine pools without exceeding eight degrees; the slope is too steep for going straight up, and the right angle for crossing it diagonally comes from a relation between tangents and a cosine, with the number of hairpin bends decided by the width available
tipo: caso
livello: approfondisci
minuti: 40
luogo: raro:travertino
concetti: right-angled triangle; tangent; inverse trigonometric functions; sine and cosine; law of cosines
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “Dai triangoli ai valori notevoli”, with the sub-paragraph “Ricavare un angolo da un rapporto”, and “Triangoli qualunque: area, seni e coseni”; the measurements of the slope are invented
c-gs: g*0.13917
---
## [tit] The pools and the trolleys {#vasche}

The Scalae Tersil are six travertine pools in steps, one below the other along a slope. The underground water, rich in carbon dioxide, dissolves the limestone deep down; when it flows out it loses the gas, and the calcium carbonate is deposited, faster on the edges, where the water runs quickly. The researchers of {{colonia}} climb the slope every week with trolleys loaded with instruments, and the present path, steep and slippery, puts the trolleys and the edges of the pools at risk.

The council has decided to build a ramp, and Corrado Pallavicini has to design it. Ottavia Lanzoni follows the work with the class.

## [tit] The slope {#pendio}

Corrado measures the slope. From the base of the pools to the top the difference in height is 9 metres, over a horizontal distance of 24.7 metres along the line of steepest slope, the one a drop of water would follow. The inclination is
$$\alpha=\arctan\frac9{24.7}\approx20.0°.$$
The trolleys, with their load, can climb safely on slopes of 8 degrees at most: beyond that, the brakes are not enough to hold them on the way down. With a gravity {{gRel|2}} times the Earth’s, the component of the weight along a ramp of 8 degrees pushes the trolley with an acceleration of $g\sin8°\approx{{gs|2}}$ m/s², more than on Earth for the same slope, and Corrado does not want to exceed that limit.

## [tit] Climbing diagonally {#diagonale}

A ramp along the line of steepest slope would have 20 degrees, too many. Corrado proposes crossing the slope diagonally, as mountain paths do. Ottavia asks the class which angle to choose.

Suppose that the ramp forms, in plan, an angle $\beta$ with the line of steepest slope. Covering a horizontal distance $s$ along the ramp, we move by $s\cos\beta$ along the line of steepest slope and by $s\sin\beta$ in the transverse direction, where the ground is level. The height gained depends only on the displacement along the line of steepest slope: $s\cos\beta\tan\alpha$. The gradient of the ramp, the ratio between the difference in height and the horizontal displacement, is therefore
$$\tan r=\tan\alpha\cos\beta.$$
For $\beta=0$ we find again the gradient of the slope; for $\beta=90°$ the ramp runs level, along a contour line.

For a ramp of 8 degrees:
$$\cos\beta=\frac{\tan8°}{\tan20°}\approx\frac{0.1405}{0.3640}\approx0.386,\qquad\beta\approx67.3°.$$
The ramp must form in plan an angle of about 67 degrees with the line of steepest slope. Nicolò Fabbriani checks the limiting case: if the slope had less than 8 degrees, the ratio would exceed 1 and the equation would have no solutions; one could then go straight up.

## [tit] How many hairpin bends {#tornanti}

To gain 9 metres with a slope of 8 degrees a horizontal run of $9/\tan8°\approx64.0$ metres is needed. The slope, however, is only 40 metres wide, and Corrado has to leave 2 metres of margin on each side, away from the edges of the outermost pools, and 36 metres are left. A stretch of ramp with horizontal run $s$ crosses the slope by $s\sin\beta$, and with $\sin67.3°\approx0.922$ each stretch can be at most $36/0.922\approx39.0$ metres long in plan.

A single stretch is not enough, because $64.0>39.0$. Two stretches, with a hairpin bend halfway, are sufficient: each measures about 32 metres in plan, climbs by 4.5 metres and crosses the slope by about 29.5 metres, within the 36 available. The true length of each stretch, measured along the inclined ramp, is the hypotenuse of a right-angled triangle with legs of 32 and 4.5 metres: $32/\cos8°\approx32.3$ metres. At the bend a level platform is needed, where the trolleys turn.

## [tit] The ramp in plan {#pianta}

Corrado draws the ramp on the map, with the origin at the base of the slope, the $y$ axis along the line of steepest slope, pointing upwards, and the $x$ axis in the transverse direction. The first stretch starts from $(-14.75;0)$ and forms an angle of $67.3°$ with the $y$ axis: in 32 metres of horizontal run it moves by $32\sin67.3°\approx29.5$ metres along $x$ and by $32\cos67.3°\approx12.35$ along $y$, and arrives at the bend at $(14.75;12.35)$. The second stretch comes back with the same angle, on the other side, and arrives at $(-14.75;24.7)$, at the top. The height gained by each stretch is $12.35\tan20°\approx4.5$ metres, as expected. The ramp stays within the strip of 36 metres, from $-18$ to $18$, with over three metres of margin on each side.

## [tit] The platform of the bend {#piazzola}

Ottavia asks how much space the bend takes up. The two stretches form angles of $67.3°$ with the line of steepest slope, on opposite sides: both climb, and their directions of climb form between them, in plan, an angle of $134.6°$. At the bend the trolley arrives along the first stretch and leaves along the second, so it has to change direction by $134.6°$. Seen from the platform, the two branches leave one towards the base and one towards the top, and the angle between them is the supplement, $180°-134.6°=45.4°$.

Corrado draws the platform as a triangle with two sides of 5 metres along the axes of the two branches and the angle of $45.4°$ between them. The third side, by the cosine rule, measures
$$\sqrt{25+25-50\cos45.4°}\approx\sqrt{50-35.1}\approx3.9\ \text{metres},$$
and the area is $\tfrac12\cdot5\cdot5\cdot\sin45.4°\approx8.9$ square metres. Nicolò notes that the same area would be obtained with the angle of $134.6°$, because supplementary angles have the same sine, while the third side would change, because their cosines are opposite. A trolley 3 metres long, however, needs space to turn, and Corrado widens the platform to a rectangle of 6 by 4 metres, easier to build on the travertine.

## The decision {#decisione}

The council examines the project. The ramp with two stretches climbs 9 metres with 8 degrees of slope, stays away from the edges of the pools and requires a single bend. An alternative with three shorter stretches would have allowed a greater margin from the edges, at the price of two bends and a few more metres of ramp. The researchers prefer the solution with two stretches, which costs less and is quicker to travel, and the council approves it, with a parapet along the downhill side.

The parapet along the downhill side follows the whole ramp, that is the two inclined stretches, about $2\cdot32.3=64.6$ metres, plus the side of the platform, 6 metres. Corrado orders 72 metres of parapet, with a small margin for the joints.


## What remains {#bilancio}

The inclination of a slope is the arctangent of the ratio between difference in height and horizontal distance. A ramp that crosses the slope at an angle $\beta$ to the line of steepest slope has a gradient given by $\tan r=\tan\alpha\cos\beta$, and the right angle is obtained with the arccosine. The horizontal run needed is the difference in height divided by the tangent of the slope of the ramp, and the width available decides the number of hairpin bends. Drawn in coordinates, the ramp is checked point by point. The cosine rule and the formula for the area give the size of the platform of the bend. The stakes of the ramp are already planted, and the researchers have left the old path to the pools.

## Check questions {#controllo}

::: esercizio [blocco] A different slope [avanzato]
If the trolleys could climb up to 10 degrees, what angle $\beta$ would be needed on the same slope of 20 degrees? How much horizontal run would be needed?
>>> soluzione
$\cos\beta=\tan10°/\tan20°\approx0.1763/0.3640\approx0.484$, so $\beta\approx61.0°$. The run is $9/\tan10°\approx51.0$ metres.
:::

::: esercizio [blocco] A gentler slope [avanzato]
On a slope of 12 degrees, what angle $\beta$ gives a ramp of 8 degrees?
>>> soluzione
$\cos\beta=\tan8°/\tan12°\approx0.1405/0.2126\approx0.661$, so $\beta\approx48.6°$.
:::

::: esercizio [blocco] The length of a stretch [avanzato]
A stretch of ramp has a horizontal run of 40 metres and a slope of 8 degrees. How long is it along the surface, and by how much does it climb?
>>> soluzione
Length: $40/\cos8°\approx40.4$ metres; height gained: $40\tan8°\approx5.6$ metres.
:::

::: esercizio [blocco] Three stretches [avanzato]
With three equal stretches instead of two, how long is each stretch in plan, and by how much does it cross the slope?
>>> soluzione
The total run stays 64.0 metres, so each stretch measures about 21.3 metres and crosses the slope by $21.3\cdot0.922\approx19.7$ metres, with a greater margin from the edges.
:::
