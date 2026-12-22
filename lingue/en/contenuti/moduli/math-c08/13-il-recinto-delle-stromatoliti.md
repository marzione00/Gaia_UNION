---
id: m13
titolo: The enclosure of the stromatolites
sottotitolo: [sottotitolo] A fence of 120 metres has to protect the domes of micro-organisms along a shore, with the shore as the fourth side; the area is a second-degree function of the side, the maximum is found by completing the square, the constraints narrow the domain until they exclude the vertex, and a curved enclosure offers an alternative with a different cost
tipo: caso
livello: approfondisci
minuti: 40
luogo: raro:stromatoliti
concetti: constrained optimisation; maxima and minima; increase and decrease; function, domain and codomain; step functions
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Massimi e minimi: punti e valori”, “Area del rettangolo a perimetro fissato” and “Funzioni definite a tratti”; the measurements of the site and the prices are invented
---
## [tit] The domes on the shore {#cupole}

The Crustae Ulza are thirty-three layered domes, up to 2.1 metres high, along the shore and partly submerged. They are built by mats of micro-organisms that grow towards the light, trap grains of sediment and make carbonate precipitate, one thin layer after another. In recent months some grazing animals have begun to climb on the domes that stand out of the water, and Ruggero Tassinari has asked the council of {{colonia}} to fence the area.

The colony’s storeroom has 120 metres of fencing panels, in modules of 5 metres. The shore will act as the fourth side: the animals arrive from inland, and towards the water a fence is useless. The council entrusts the project to Ruggero, and Benedetta Marangoni follows the work with the class.

## The model {#modello}

The simplest enclosure is a rectangle with one side along the shore. Let us call $x$ the length of the two sides perpendicular to the shore; the parallel side, the only other side to be fenced, measures $120-2x$. The area enclosed is
$$A(x)=x\,(120-2x)=120x-2x^2.$$
The sides must be positive, so $0<x<60$: this is the geometrical domain of the function.

Tobia Ranuzzi completes the square:
$$A(x)=-2\,(x^2-60x)=-2\,\big((x-30)^2-900\big)=1800-2\,(x-30)^2.$$
The square is greater than or equal to zero, so $A(x)\le1800$, with equality only for $x=30$. Without other constraints, the best enclosure measures 30 metres inland and 60 along the shore, and encloses 1800 square metres. The side along the shore is twice the other two: the result coincides with half of the square that would be obtained by doubling the figure about the shore.

## [tit] The constraints {#vincoli}

Ruggero adds two conditions obtained from the map of the site. The domes that stand out of the water are spread along 70 metres of shore, and the parallel side must cover them all: $120-2x\ge70$, that is $x\le25$. The innermost domes are 18 metres from the water, and Ruggero wants two metres of margin: $x\ge20$. The domain of the problem narrows to $[20;25]$.

The vertex of the parabola, $x=30$, is outside the domain. Benedetta asks where the maximum is then. The function $A$ increases on $(0;30]$, because there the parabola rises towards the vertex: for $0<x_1<x_2\le30$ we have $(x_1-30)^2>(x_2-30)^2$, and so $A(x_1)<A(x_2)$. On the interval $[20;25]$, all to the left of the vertex, the function is therefore increasing, and the maximum is reached at the right-hand end point, $x=25$:
$$A(25)=25\cdot70=1750\ \text{square metres}.$$
The minimum, still within the domain, is at the left-hand end point: $A(20)=20\cdot80=1600$. Tobia remarks that the constraint on the shore costs 50 square metres with respect to the free maximum, less than 3%.

The case teaches a general rule. The maximum of a downward-facing parabola on a closed interval is found at the vertex, if the vertex falls within the interval, or at one of the end points. Looking only for the vertex would lead to an enclosure of 60 metres along the shore, which would leave out ten metres of domes.

## [tit] A curved enclosure {#curvo}

A student proposes a semicircular enclosure, with the diameter along the shore. The length of the fence is half a circumference, $\pi r=120$, so $r\approx38.2$ metres, and the area is $\tfrac12\pi r^2\approx2292$ square metres, more than 1750. The diameter, about 76.4 metres, covers the 70 metres of domes, and the depth, 38.2 metres, exceeds the 20 required. Among the figures with one side lying on a line and an outline of fixed length, the semicircle is the one of greatest area, and the calculation confirms it in this case.

The problem is the construction. The panels in the storeroom are straight and 5 metres long; a semicircle of 120 metres is approximated with 24 panels arranged in a polygon, which enclose a little less than the true semicircle, about 2290 square metres, still much more than the rectangle. However, 23 made-to-measure angled joints are needed, which the colony has to manufacture. Ginevra Salimbeni estimates the cost of each joint at 4 credits, against 1 credit for a straight joint, and the rectangle requires only two angled ones, at the corners.

The cost of the panels is a step function of the length to be fenced, because whole modules of 5 metres are bought: for 112 metres 23 panels are needed all the same, as for 115. The 120 metres in the storeroom coincide with exactly 24 modules, and in both projects no panel has to be cut.

## [tit] A shore that is not quite straight {#riva}

The model treats the shore as a straight line. Ruggero measures the water line along the 70 metres of the enclosure and finds that it departs from the line by at most a metre and a half, inland or towards the lake. Benedetta asks the class to estimate the effect on the area. The strip between the true shore and the line is at most 1.5 metres wide and 70 long, so its area is at most $1.5\cdot70=105$ square metres. The true area of the enclosure lies between $1750-105$ and $1750+105$ square metres, that is within 6% of the calculated value.

Tobia remarks that the uncertainty does not change the choice, because it is much smaller than the difference between the rectangle and the semicircle. An estimate with a margin, obtained from a simple measurement, is enough to decide whether the model is precise enough for its purpose.

## The decision {#decisione}

The council compares the two proposals. The rectangle of 25 by 70 metres encloses 1750 square metres, respects the constraints, uses panels and joints already available and can be put up in a day. The semicircular polygon encloses about 30% more, and requires three weeks for making the joints. Ruggero explains that the extra area counts for little, because all the domes that stand out of the water are already inside the rectangle, while haste counts for a great deal, because the grazers come back every night. The council chooses the rectangle at once, and puts off the semicircle to the following year, should the submerged domes emerge.

## What remains {#bilancio}

An optimisation problem with a constraint becomes a function of a single variable, with a geometrical domain. Completing the square we find the maximum value and the point at which it is reached, if the point lies in the domain; when the constraints exclude it, monotonicity on the allowed interval takes the maximum to an end point. An estimate with a margin says whether the imprecisions of the model matter for the decision. The best figure in absolute terms may cost more than the best among those that can be built, and the final choice weighs area, cost and time. The day after the meeting, the panels of the rectangle are already planted along the shore.

## Check questions {#controllo}

::: esercizio [blocco] Without the shore [avanzato]
With the same 120 metres, which rectangle closed on four sides encloses the greatest area? Compare it with that of the enclosure leaning on the shore without constraints.
>>> soluzione
With sides $x$ and $60-x$, $A(x)=900-(x-30)^2$: the square of side 30 encloses 900 square metres, half of the 1800 of the enclosure leaning on the shore.
:::

::: esercizio [blocco] A tighter constraint [avanzato]
If the domes that stand out of the water occupied 90 metres of shore, what would the new domain be, and what the greatest area?
>>> soluzione
$120-2x\ge90$ gives $x\le15$, in conflict with $x\ge20$: the domain is empty, and no rectangle with 120 metres satisfies both constraints. More panels are needed, or a smaller margin inland.
:::

::: esercizio [blocco] The cost of the joints [avanzato]
With Ginevra’s prices, how much do the joints of the two projects cost, counting 25 joints for 24 panels in an open row?
>>> soluzione
Rectangle: 2 angled joints at 4 credits and 23 straight ones at 1, that is 31 credits. Polygon: 23 angled at 4 and 2 straight ones at the ends, that is 94 credits, about three times as much.
:::
