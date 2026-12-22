---
id: m08
titolo: The notebook of the Excubitorium Tento
sottotitolo: [sottotitolo] In the outpost partly buried by a landslide, the notebook of the old survey contains six frequent mistakes of analytic geometry, from the coordinates of the centre read with the wrong sign to the inverted gradient, each with the check that would have uncovered it
tipo: errore
livello: base
minuti: 25
luogo: sito:abbandonato
concetti: distance between two points; midpoint; slope and intercept; parallel and perpendicular lines; circle, centre and radius; distance of a point from a line
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraphs “Coordinate, distanze e punti medi”, “La retta e la scelta della forma” and “Circonferenze: distanza costante”
---
## [tit] The outpost and the landslide {#frana}

The Excubitorium Tento was abandoned thirty-three years ago. After a season of heavy rains a landslide covered the road and the lowest modules; the instruments are still in their places, covered by the dust of the steppe. Ercole Canossa has to update the map of the area for {{colonia}}, and in the highest module, which was left intact, he finds the notebook of the original survey. He takes it into Ludmilla Ghislieri’s class: the notebook is carefully written, but it contains mistakes, some corrected in pencil by a different hand, others never discovered.

Ludmilla turns the notebook into a lesson. Fulvio Gherardesca and his classmates have to find every mistake and the check that would have revealed it.

## [tit] First mistake: the distance without squares {#distanza}

For the distance between two modules, at $(2,1)$ and $(5,5)$, the notebook writes $\sqrt{(5-2)+(5-1)}=\sqrt7\approx2.6$ metres. The correct formula squares the displacements: $\sqrt{3^2+4^2}=5$ metres. The simplest check is to compare the result with the displacements: the straight-line distance cannot be less than the larger of the two, here 4 metres. A result of 2.6 metres is impossible. A similar mistake adds the displacements, $3+4=7$: it is the walk along a grid, longer than the straight line.

## [tit] Second mistake: the midpoint as a difference {#medio}

For the midpoint between $(2,1)$ and $(8,5)$ the notebook writes $\left(\tfrac{8-2}2,\tfrac{5-1}2\right)=(3,2)$. The coordinates of the midpoint are the means, that is the half-sums: $(5,3)$. The check is to look at the position: the midpoint must lie between the two end points, and $(3,2)$ has an abscissa between 2 and 8 but is much closer to the first point. Working out the distances, from $(3,2)$ to the first end point there are about 1.4 metres, to the second about 5.8: the point is not equidistant.

## [tit] Third mistake: the inverted gradient {#pendenza}

The outpost road, in the notebook, passes through $(0,2)$ and $(4,10)$, and its gradient is written as $4/8=\tfrac12$. The gradient is the ratio between the vertical displacement and the horizontal one, $8/4=2$. The check is to draw the line: with gradient $\tfrac12$ the road would rise by 2 metres for every 4 of advance, and from the point $(0,2)$ it would arrive at height 4 instead of height 10. Substituting the second point into the equation found, $y=\tfrac12x+2$, gives 4 instead of 10.

## [tit] Fourth mistake: the perpendicular with the sign changed {#perpendicolare}

For a drainage channel perpendicular to the road, the notebook uses the gradient $-2$, the opposite of that of the road. The perpendicular gradient is the opposite of the reciprocal: $-\tfrac12$. The check is the product of the gradients, which for two perpendicular lines is $-1$: $2\cdot(-2)=-4$, so the two lines of the notebook were not perpendicular. The channel dug according to the notebook formed an acute angle with the road, and part of the water stagnated right under the lowest modules.

## [tit] Fifth mistake: the vertical line {#verticale}

The western edge of the outpost’s enclosure passes through $(3,1)$ and $(3,8)$. The notebook writes “infinite gradient” and then the equation $y=3$. The line through two points with the same abscissa is vertical, and its equation is $x=3$: all its points have abscissa 3, whatever the ordinate. The equation $y=3$ describes instead a horizontal line. The check is to substitute the two points: $(3,1)$ does not satisfy $y=3$. Vertical lines cannot be written in the form $y=mx+q$, and the general form $Ax+By+C=0$, with $B=0$, includes them without difficulty.

## [tit] Sixth mistake: centre and radius {#centro}

The last page concerns the protected zone around a well, described by the equation $(x+2)^2+(y-1)^2=9$. The notebook reads the centre as $(2,-1)$ and the radius as 9 metres. The centre is the point that makes the two brackets vanish, that is $(-2,1)$, and the radius is the square root of the right-hand side, 3 metres. The check is to substitute the stated centre into the brackets: with $(2,-1)$ we obtain $(4)^2+(-2)^2=20$, far from zero. And a point that is 9 metres from the true centre, such as $(7,1)$, gives $81$ instead of 9: it does not lie on the circle.

With this mistake the protected zone drawn on the map had a radius three times and an area nine times greater than it should have been, and was displaced by more than four metres, and two modules had been built further from the well than was necessary, on the lowest ground.

## Where the errors come from {#origine}

Ludmilla groups the mistakes into three families. The first and the second get a formula wrong: forgotten squares, a difference instead of the sum. The third and the fourth confuse two ratios or two operations: horizontal displacement with vertical, opposite with opposite of the reciprocal. The fifth and the sixth misread an equation: the vertical line written as horizontal, the centre read with the wrong sign and the radius without the root. In all cases the check is the same: substitute into the equation a point whose position is known, or compare the result with a rough drawing.

## [tit] One more mistake: parallels written in different ways {#parallele}

Fulvio proposes adding to the notebook a mistake he has found in the class’s homework. The lines $3x+4y-10=0$ and $6x+8y-5=0$ are parallel, because the coefficients of $x$ and of $y$ are proportional. A classmate worked out their distance by comparing the constant terms, $|-10-(-5)|/5=1$. The result is wrong, because the formula with the constant terms alone holds for two equations with the same coefficients of $x$ and of $y$. Dividing the second equation by 2 we obtain $3x+4y-2.5=0$, and the right distance is $|-10+2.5|/5=1.5$.

The check is simple. We take a point of the first line, for example $(2,1)$, and work out its distance from the second line with the general formula: $|12+8-5|/\sqrt{36+64}=15/10=1.5$. Ludmilla puts the mistake into the second family, that of confused operations, and remarks that the same mistake appears when constant terms of equations multiplied by different numbers are compared, outside geometry too.

## What remains {#bilancio}

The mistakes of analytic geometry are often small in the calculation and large on the ground: a changed sign shifts a centre by metres, an inverted ratio changes the direction of a channel. The checks are quick: the distance is no less than the displacements, the midpoint lies between the end points, perpendicular gradients have product $-1$, the known points satisfy the equation. Ercole copies the correct coordinates onto the new map, and leaves the old notebook to the colony’s archive, with a note on the mistakes found.

## Check questions {#controllo}

::: esercizio [blocco] The distance [base]
A piece of homework works out the distance between $(1,1)$ and $(7,9)$ as $\sqrt{6+8}$. Correct the mistake and give a check.
>>> soluzione
The distance is $\sqrt{6^2+8^2}=\sqrt{100}=10$. The result $\sqrt{14}\approx3.7$ is less than the larger displacement, 8, so it is certainly wrong.
:::

::: esercizio [blocco] The perpendicular [base]
A line has gradient $\tfrac34$. What gradient does a perpendicular have? Check with the product.
>>> soluzione
The perpendicular gradient is $-\tfrac43$. The product $\tfrac34\cdot\left(-\tfrac43\right)=-1$ confirms it. Anyone who answers $-\tfrac34$ takes only the opposite, and the product is $-\tfrac9{16}$.
:::

::: esercizio [blocco] The centre [base]
Read the centre and radius of $(x-4)^2+(y+3)^2=25$ and check by substituting the centre.
>>> soluzione
The centre is $(4,-3)$ and the radius 5. Substituting the centre, the brackets vanish: $0+0$. The point $(9,-3)$, at 5 from the centre, gives $25$, and lies on the circle.
:::
