---
id: m13
titolo: The metal sheets of the Fodina Duli
sottotitolo: [sottotitolo] The colony wants to build storehouses with the metal sheets of the containers left in a closed mine; a formula with a radical says how large a square storehouse can be, and a constraint on the roof changes the final decision
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: radical equations and extraneous solutions; rationalisation; scaling laws; domain of a radical; estimating and comparing radicals
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraphs “Rationalising: using an equivalent form”, “From the exact form to a measurement” and “Review and connections”; the case is invented, with the data of the site
c-ve: vesc
---
## [tit] The problem {#problema}

The Fodina Duli was abandoned twenty-seven years ago, when the vein of silicates ran out. Taking the ore into orbit required reaching the planet’s escape velocity, {{ve|1}} km/s, and the cost had exceeded the value of the load. The tanks, the containers and the idle machines were left. For the same reason, sending those steel sheets into orbit is not worthwhile; reusing them on the planet is.

The council of {{colonia}} wants to turn them into storehouses for the expeditions’ equipment. Corrado Bentivoglio, the geologist who knows the mine, has drawn up the inventory: once the containers are dismantled and the corroded sheets discarded, about 300 square metres of usable surface are left. The walls of the storehouses must be 2.5 metres high. The floor is the rock itself, levelled, without sheets. Elena Castagnola and her class are given the task of preparing the calculations for the council.

## [tit] A square storehouse {#quadrato}

The first idea is a single storehouse with a square plan. Writing $x$ for the side and $H=2.5$ m for the height, we need four walls of area $xH$ each and a roof of area $x^2$. The sheets available, $S=300\ \text{m}^2$, must be enough:
$$x^2+4Hx=S.$$
It is a quadratic equation in $x$. Completing the square, $(x+2H)^2=S+4H^2$, and since $x+2H$ is positive we can take the root without ambiguity:
$$x=\sqrt{S+4H^2}-2H.$$
With the numbers, $x=\sqrt{325}-5\approx18.03-5\approx13.03$ m, and the floor measures about $169.7\ \text{m}^2$. The other solution of the equation, $-\sqrt{325}-5$, is negative and has to be discarded: a side cannot be negative. It is the same check that is made with extraneous solutions, applied to the physical meaning of the variable.

Nora Buscaglia suggests rationalising the formula, multiplying and dividing by the sum $\sqrt{S+4H^2}+2H$:
$$x=\frac{S}{\sqrt{S+4H^2}+2H}.$$
The two forms are equivalent, but the second has two advantages. It shows at once that $x$ is positive for every $S>0$, and it can be calculated well even when $S$ is small: with the first form we subtract two almost equal numbers and lose digits, while the second avoids the subtraction. For very small $S$ the rationalised formula gives $x\approx S/(4H)$, that is almost all the sheet metal ends up in the walls; for very large $S$ it gives $x\approx\sqrt S$, that is the roof counts most.

## [tit] One, two or three storehouses? {#numero}

A council member asks whether it would be better to build more than one storehouse, one for each expedition. The class repeats the calculation dividing the sheets into equal parts. With two storehouses, each with 150 square metres, the side is $\sqrt{175}-5\approx8.23$ m and the total floor about $135\ \text{m}^2$. With three storehouses of 100 square metres the side is $\sqrt{125}-5\approx6.18$ m and the total floor falls to about $115\ \text{m}^2$.

The reason is a scaling law. If we want the same total floor area $A$, divided into $n$ equal squares, each square has side $\sqrt{A/n}$ and the total perimeter is
$$4n\sqrt{\frac An}=4\sqrt n\,\sqrt A.$$
Dividing one storehouse into $n$ separate storehouses multiplies the walls by $\sqrt n$. With four storehouses the walls double, with nine they triple. For the same amount of sheet metal, each additional storehouse takes material away from the roof, and so from the floor.

## [tit] The constraint of the roof {#copertura}

The conclusion seems clear-cut, a single large storehouse. Corrado, however, brings a piece of data that the class did not know: the sheets of the containers, without intermediate beams, can support a flat roof only up to a span of about 6 metres. A roof of 13 metres would require pillars and beams, which the colony does not have. The constraint is $x\le6$ m.

With that limit square storehouses can have a side of at most 6 metres. Each requires $36+4\cdot2.5\cdot6=96$ square metres of sheet metal; with 300 square metres three of them can be built, with a total floor of 108 square metres and 12 left over.

Elena asks the class whether the square is still the best shape. The constraint concerns only the width: a long narrow storehouse, 6 m wide and of length $L$, respects the limit of the roof for any length. The sheets needed are $6L$ for the roof and $2\cdot2.5\cdot(6+L)$ for the walls, in total $11L+30$. Setting $11L+30=300$ we obtain $L\approx24.5$ m, and the floor rises to about 147 square metres, over a third more than the three squares. The inner walls, if they are needed, can be curtains or shelving.

## [tit] How much the constraint weighs {#vincolo}

The council asks the class what would happen if a more careful analysis moved the limit of the roof. Nora generalises the calculation to any width $w$: the sheets needed are $wL+2H(w+L)$, and equating them to $S$ we obtain
$$L=\frac{S-2Hw}{w+2H}.$$
With $w=5$ m the storehouse is 27.5 m long and the floor measures 137.5 square metres; with $w=6$ m, as we have seen, about 147; with $w=7$ m the length falls to about 22.1 m and the floor rises to about 155 square metres. The floor grows with the width up to the square of 13 metres, which remains the absolute maximum.

In technical language the constraint is said to be active: the best solution lies right at the limit, and every additional metre of span allowed translates into floor. This is why it is worth asking the engineers whether the limit of 6 metres is prudent or precise. An active constraint deserves a careful measurement; a constraint far from the solution can be estimated roughly.

## The decision {#decisione}

The council chooses the long storehouse, divided inside into three sections, one for each expedition. The class hands in a note that sums up the path. Without constraints, the best shape is a single square, and the formula $x=\sqrt{S+4H^2}-2H$ says how large it can be. Dividing it into several storehouses costs walls in proportion to $\sqrt n$. The constraint of the roof moves the optimum, and an elongated shape, which without the constraint would be worse than the square, becomes the best.

With the class Elena stresses an aspect of the case that goes beyond radicals. Mathematics answered well every question it was asked, but the right question came from a person who knew the sheets. A model is worth as much as the constraints it contains.

## Check questions {#controllo}

::: esercizio [blocco] With fewer sheets [avanzato]
If the usable sheets were 200 square metres, with walls 2.5 m high, what would be the side of the largest square storehouse? Check the result with the rationalised formula.
>>> soluzione
With the first form $x=\sqrt{200+25}-5=15-5=10$ m. With the rationalised form $x=200/(15+5)=10$ m. The direct check confirms it: a roof of 100 m² plus walls for $4\cdot2.5\cdot10=100$ m², in total 200 m². With the 6 m constraint, however, the side of 10 m would have to be reduced.
:::

::: esercizio [blocco] Four storehouses [avanzato]
Explain why four square storehouses with the same total area as a single one require walls of double the length, and check with a total area of 144 square metres.
>>> soluzione
The total perimeter is $4\sqrt n\sqrt A$, and for $n=4$ the factor $\sqrt4=2$ doubles the walls. With $A=144$: a single square of side 12 has a perimeter of 48 m; four squares of side 6 have a perimeter of $4\cdot24=96$ m, twice as much.
:::

::: esercizio [blocco] The best shape [avanzato]
Without the constraint of the roof, would the storehouse 6 m wide and 24.5 m long be the best choice? Compare its floor with that of the square built with the same sheet metal.
>>> soluzione
Without the constraint, the square with 300 m² of sheet metal has a floor of about 170 m², against about 147 m² for the long storehouse. For the same area, the elongated shape has more wall, and walls use up sheet metal. The long storehouse becomes the best choice only when the 13 m square is ruled out by the limit on the roof.
:::
