---
id: m13
titolo: The region of possible sites
sottotitolo: [sottotitolo] The three members of the first expedition had to choose where to found the colony; in their notebook every constraint of the terrain is an inequality in two variables, the set of possible sites is a polygon, and the best site depends on the criterion but always lies at a vertex
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:spedizione
concetti: regions of the plane and linear constraints; systems of inequalities; linear inequalities; geometric constraints; intervals, intersection and union
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “Geometric constraints and discrete quantities” and “Review and connections”; the case is invented, reconstructed on a simplified model of the terrain
c-anni: 20
---
## [tit] The expedition’s notebook {#quaderno}

{{anni|0}} years have passed since the first expedition landed here to prepare the birth of {{colonia}}. Three people lived here for a few months to choose the site, measuring the soil, the water and the radiation. Of their modules the hulls are left, bent, covered by dust and by the thin ice of the nights. Their notebook is kept in the colony’s archive, and Sveva Chiaramonti has photographed a page of it for the class: a map on squared paper, a few lines drawn in pencil and a shaded region.

Galeazzo Malaspina recognises at once that the lines are inequalities. Sveva suggests reconstructing the expedition’s reasoning, with a simplified model of the terrain, and using the case to study the regions of the plane defined by several constraints.

## [tit] The constraints {#vincoli}

On the map the coordinates $x$ and $y$ are the distances from the camp, in kilometres, towards the east and towards the north. The expedition had set four conditions.

**Far from the landing strip.** The ships came down to the west of the camp, and the colony had to be at least one kilometre to the east: $x\ge1$.

**North of the crater zone.** South of the camp the terrain was dotted with small recent craters, a sign of frequent meteoroid falls: $y\ge0$.

**Reachable by rover.** The expedition’s rover travelled along the tracks of the terrain, which ran only to the east and to the north, and had to be able to return to the camp on one charge: the sum of the two stretches could not exceed 6 kilometres, $x+y\le6$.

**Off the steep slopes.** To the north-west the terrain rose towards a ridge too steep to build on; the line of the slope, on the map, was the line $y=2x$, and the zone where building was possible lay below it: $y\le2x$.

## [tit] The admissible region {#regione}

Every linear inequality in two variables divides the plane into two half-planes, separated by a straight line. The line $x=1$ divides the plane into a part on the right and one on the left; the condition $x\ge1$ chooses the right-hand part, line included. To find out which half-plane a condition such as $y\le2x$ chooses, Galeazzo tries a point outside the line, for example $(1,0)$, and finds $0\le2$, a true inequality; so the half-plane allowed is the one that contains $(1,0)$, below the line.

The set of possible sites is the intersection of the four half-planes: a quadrilateral. Its vertices are the points where two boundary lines meet. Galeazzo finds them by solving systems of two equations: $x=1$ and $y=0$ give $(1,0)$; $y=0$ and $x+y=6$ give $(6,0)$; $x+y=6$ and $y=2x$ give $3x=6$, that is $(2,4)$; $y=2x$ and $x=1$ give $(1,2)$. Each vertex has to be checked against all the other conditions: $(2,4)$ satisfies $x\ge1$ and $y\ge0$, so it really belongs to the region.

The region is convex: the segment that joins two of its points lies entirely inside the region. This is a property of every intersection of half-planes, and it has a practical consequence. If two sites are suitable, every point between them is suitable too.

## [tit] Sites on a grid {#griglia}

The expedition’s notebook adds a detail: the sites had been examined only at the points of a grid with a side of one kilometre, where the expedition had taken soil samples. The candidate sites were therefore the points of the region with integer coordinates. Galeazzo counts them: for $x=1$, $y$ goes from 0 to 2, three points; for $x=2$, from 0 to 4, five points; for $x=3$, from 0 to 3, four points; for $x=4$, three; for $x=5$, two; for $x=6$, one. In all eighteen candidate sites. The vertex $(2,4)$ is one of them, and so the restriction to the grid leaves the choice unchanged, because when the best vertex has integer coordinates, it is also the best among the points of the grid.

## [tit] The criterion of choice {#criterio}

Inside the region all the sites respect the constraints, and one has to be chosen. The notebook gives a score, constructed by the expedition: towards the north the underground ice was more abundant, towards the east the terrain was flatter, and the expedition gave the ice twice the weight of the flat ground. The score of a site was $P=x+2y$.

The lines on which $P$ has a constant value are parallel, $x+2y=c$; as $c$ grows they move towards the north-east. The greatest value of $P$ over the region is reached at the last point touched by these lines, which is a vertex. Galeazzo works out the score at the four vertices: 1 at $(1,0)$, 6 at $(6,0)$, 10 at $(2,4)$, 5 at $(1,2)$. The best site is $(2,4)$, at the crossing of the rover’s limit and the foot of the slope.

The result illustrates the principle of linear programming: when the constraints are linear inequalities and the criterion is a linear function, the maximum and the minimum, if they exist, are found at the vertices of the region. It is enough to work out the criterion at a finite number of points.

## [tit] A different criterion {#altro}

Sveva suggests changing the weights: if the expedition had given twice the weight to the flat ground, the score would have been $P'=2x+y$. At the vertices it equals 2, 12, 8 and 4, and the best site becomes $(6,0)$, at the eastern end of the region, far from the ice. A change of weights moves the choice from one vertex to another. There is also an intermediate case: with $P''=x+y$ the vertices $(6,0)$ and $(2,4)$ both score 6, and all the points of the side that joins them are equally good.

Galeazzo remarks that constraints and weights have different natures. The constraints come from the terrain and from the machines: craters, slopes, the rover’s range. The weights come from a decision: how much ice counts compared with flat ground. Mathematics finds the region and works out the vertices; the choice of the weights is left to people. In the notebook, beside the score, the expedition had noted the reason for its weights: without water no colony survives.

Sveva adds that the weights of the score can be discussed with an inequality. The site $(2,4)$ remains the best as long as the weight of the ice, relative to that of the flat ground, is greater than 1: with a score $x+wy$, the vertex $(2,4)$ beats $(6,0)$ when $2+4w>6$, that is $w>1$. For $w<1$ the winner is $(6,0)$, for $w=1$ the two sites are equivalent. An inequality on the weight says how much the decision depends on the choice of the values.

## The decision {#decisione}

The expedition indicated a site near the vertex $(2,4)$, moved a few hundred metres towards the inside of the region to get away from the foot of the slope, where stones were falling. A site on the boundary respects the constraints with zero margin, and a small error in the measurements of the terrain could take it outside. The convexity of the region guaranteed that moving inwards would not violate any constraint.

## What remains {#bilancio}

A linear inequality in two variables describes a half-plane, and a system of inequalities describes the intersection of the half-planes, a convex region with its vertices at the meeting points of the boundary lines. When the criterion of choice is linear, the best is found at a vertex. The constraints come from the situation, the weights of the criterion from a decision, and a prudently chosen site moves a little away from the boundary.

## Check questions {#controllo}

::: esercizio [blocco] A point in the region [avanzato]
Does the point $(3,2)$ belong to the region of possible sites? And the point $(1.5;3.5)$?
>>> soluzione
For $(3,2)$: $3\ge1$, $2\ge0$, $3+2=5\le6$, $2\le6$: all the conditions are satisfied. For $(1.5;3.5)$: $1.5+3.5=5\le6$, but $3.5\le2\cdot1.5=3$ is false: the point is on the slope, outside the region.
:::

::: esercizio [blocco] The minimum [avanzato]
At which vertex is the score $P=x+2y$ smallest? What would this mean for the expedition?
>>> soluzione
The minimum is 1, at the vertex $(1,0)$: the site closest to the landing strip and to the craters, with less ice. By the expedition’s criterion it would be the worst choice among those allowed.
:::

::: esercizio [blocco] One more constraint [avanzato]
If the rover had had a range of 4 kilometres, with the constraint $x+y\le4$, what would be the vertices of the region and the best site with $P=x+2y$?
>>> soluzione
The vertices become $(1,0)$, $(4,0)$, the crossing of $x+y=4$ with $y=2x$, that is $(\tfrac43;\tfrac83)$, and $(1,2)$. The scores are 1, 4, about 6.67 and 5: the best is still the crossing of the rover’s limit and the slope, $(\tfrac43;\tfrac83)$.
:::
