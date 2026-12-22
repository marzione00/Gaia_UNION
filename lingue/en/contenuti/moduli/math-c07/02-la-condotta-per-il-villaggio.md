---
id: m02
titolo: The pipeline for the village
sottotitolo: [sottotitolo] A field chapter on the route of a water pipeline between the colony and the village, to learn the equation of the straight line in its forms, the gradient, parallel and perpendicular lines, the line through two points, the alignment of three points and the distance of a point from a line
tipo: capitolo
livello: applica
minuti: 45
luogo: villaggio
concetti: equation of the line; slope and intercept; parallel and perpendicular lines; line through two points; distance of a point from a line
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraph “La retta e la scelta della forma”, with the sub-paragraphs “Confrontare le direzioni”, “Scegliere la forma dai dati” and “Distanza di un punto da una retta”
---
## [tit] An agreement about water {#accordo}

The colony {{colonia}} and the {{villaggio}} have signed an agreement: a pipeline will carry water from the colony’s pumping station to the village cistern, and the maintenance will be shared. The village has put Noralu in charge of following the works; the colony has sent the cartographer Ercole Canossa. Fulvio Gherardesca, the student whom Ercole has taken on as an assistant for the summer, carries the tablet with the map and the rangefinder.

On Ercole’s map, with the coordinates in metres, the pumping station is at $P(100,50)$ and the village cistern at $C(700,850)$. The pipeline will follow the straight stretch between the two points, the shortest one. Ercole explains why the straight stretch is best: of all the routes that connect two points, the segment is the shortest, and every deviation lengthens the pipeline and increases the pipes to be laid. Deviations are needed only for avoiding obstacles, and along this route the steppe is flat, without rocks or watercourses to cross.

Noralu asks two things: where exactly the pipeline will pass, and how far it will stay from the village granary, which is at $G(400,700)$ and must not be disturbed by the digging.

## [tit] The gradient of a line {#pendenza}

Two distinct points determine a line. To go from $P$ to $C$ we move $700-100=600$ metres towards the east and $850-50=800$ metres towards the north. The ratio between the vertical displacement and the horizontal one,
$$m=\frac{\Delta y}{\Delta x}=\frac{800}{600}=\frac43,$$
is called the gradient, or slope. Its value stays the same whichever pair of points of the line we choose, because for any two points the right-angled triangles built on the displacements are similar, and the ratios between their legs are equal. A positive gradient indicates a line that rises towards the right, a negative one a line that falls, a zero one a horizontal line.

## [tit] The forms of the equation {#forme}

A point $(x,y)$ lies on the line if the displacement from $P$ has the same gradient: $(y-50)/(x-100)=4/3$. Multiplying, to avoid the denominator, we obtain the “point and gradient” form,
$$y-50=\frac43\,(x-100).$$
Isolating $y$ we obtain the explicit form $y=\tfrac43x-\tfrac{250}3$, in which $\tfrac43$ is the gradient and $-\tfrac{250}3$ the intercept, that is the ordinate of the point where the line cuts the $y$ axis. Multiplying by 3 and bringing everything to the left we obtain the general form
$$4x-3y-250=0.$$
Fulvio checks with the two points: $400-150-250=0$ and $2800-2550-250=0$.

The general form $Ax+By+C=0$, with $A$ and $B$ not both zero, describes all the lines of the plane. The explicit form does not: a vertical line, such as the fence $x=300$ that bounds the colony’s fields, has a zero horizontal displacement, and the ratio would have denominator zero. Vertical lines have the equation $x=k$ and no gradient.

Ludmilla Ghislieri, who has joined the group with the rest of the class, recommends choosing the form according to the data: with one point and the gradient the first is best, with two points the best form is
$$(y-y_1)(x_2-x_1)=(y_2-y_1)(x-x_1),$$
which also holds for vertical lines, and with the two intercepts on the axes the best form is $x/a+y/b=1$.

## [tit] Where the line cuts the axes {#intercette}

Ercole asks Fulvio to find where the line of the pipeline, extended, meets the axes of the map. Setting $y=0$ in the general form we obtain $4x=250$, that is $x=62.5$; setting $x=0$ we obtain $-3y=250$, that is $y\approx-83.3$. The intercepts are 62.5 on the $x$ axis and $-83.3$ on the $y$ axis, and the equation can be written in the intercept form
$$\frac{x}{62.5}+\frac{y}{-83.3}=1.$$
The two points lie outside the pipeline, which begins at $P$ and ends at $C$, and they serve as a check of the drawing: the line must rise towards the right, because the gradient is positive, and pass to the right of the origin on the horizontal axis and below the origin on the vertical axis. Gradient and intercepts give three independent checks of the same drawing.

## [tit] Three points in line {#allineati}

Along the route there is an old valve, at $V(400,450)$, left by an abandoned project. Noralu asks whether the new pipeline can reuse it. The valve is useful only if it lies on the line. Fulvio substitutes the coordinates into the general equation: $4\cdot400-3\cdot450-250=1600-1350-250=0$. The point is in line with $P$ and $C$, and the valve can be reused. Another manhole, at $(500,600)$, gives $2000-1800-250=-50$: it does not lie on the line, and the pipeline passes beside it.

## [tit] Parallels and perpendiculars {#direzioni}

Beside the pipeline there will have to be a track for the maintenance vehicles, parallel to it. Among lines that have a gradient, two are parallel when the gradient is the same, and so the track will have equation $y=\tfrac43x+q$ with a different intercept $q$, that is, in general form, $4x-3y+c=0$ with $c$ different from $-250$. In general form parallelism is checked with the condition $A_1B_2-A_2B_1=0$: the two lines have the same direction.

Two lines that are not vertical are perpendicular when the product of their gradients is $-1$. A branch perpendicular to the pipeline will have gradient $-\tfrac34$, because $\tfrac43\cdot\left(-\tfrac34\right)=-1$. In general form perpendicularity is checked with $A_1A_2+B_1B_2=0$. The pair formed by a vertical line and a horizontal one has to be considered separately, because one of the two has no gradient.

## [tit] The height along the pipeline {#quota}

The straight route is only half of the project: the pipeline must also go downhill, if possible, to make use of gravity. The pumping station stands 40 metres above the level of the shore, the village cistern 25. Ercole describes the points of the pipeline with a parameter $t$ that goes from 0 to 1: the point $P+t\,(C-P)$ has coordinates $(100+600t,\;50+800t)$, and its height, if the ground falls uniformly, is $40-15t$ metres. The point of the valve, $V(400,450)$, corresponds to $t=\tfrac12$, and its predicted height is 32.5 metres. Noralu confirms that the ground near the valve is indeed halfway between the two heights. The pipeline falls by 15 metres in 1000 metres of route, a slope of 1.5%, enough for the water to flow on its own without intermediate pumps.

## [tit] The distance from the granary {#distanza}

To answer Noralu’s second question we have to calculate the distance of the granary from the line of the pipeline, that is the length of the perpendicular segment that goes from the granary to the line. The course book gives the formula: for a point $(x_0,y_0)$ and a line $Ax+By+C=0$,
$$d=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}.$$
For the granary $G(400,700)$ and the line $4x-3y-250=0$,
$$d=\frac{|1600-2100-250|}{\sqrt{16+9}}=\frac{750}{5}=150\ \text{metres}.$$
The absolute value makes the distance independent of the side of the line on which the point lies; the denominator is never zero, because $A$ and $B$ are not both zero.

Fulvio also wants the point of the pipeline closest to the granary, the foot of the perpendicular. The line through $G$ with gradient $-\tfrac34$ has equation $3x+4y=4000$. The system with the line of the pipeline, $4x-3y=250$, is solved by elimination: multiplying the first by 3, the second by 4 and adding, $25x=13{,}000$, that is $x=520$, and then $y=610$. The foot is $H(520,610)$, and the distance $GH=\sqrt{120^2+90^2}=150$ metres confirms the formula.

The regulations agreed between the village and the colony require the digging to stay at least 100 metres from the granary, so as not to raise dust over the supplies and not to weaken the ground under the posts that hold it up. The pipeline respects this, with a margin of 50 metres, and Noralu can report to the village, at the evening meeting, that the route is fine.

Ludmilla proposes a third check, which uses the parameter of the pipeline. The square of the distance between the granary and the point of the pipeline with parameter $t$ is
$$(600t-300)^2+(800t-650)^2=1{,}000{,}000\,t^2-1{,}400{,}000\,t+512{,}500.$$
It is a quadratic trinomial in $t$, with its minimum at the vertex, that is for $t=1{,}400{,}000/(2\cdot1{,}000{,}000)=0.7$. At that point the trinomial equals $490{,}000-980{,}000+512{,}500=22{,}500$, and its square root is 150. The point with parameter 0.7 is $(520,610)$, precisely the foot $H$. Three different methods, the formula, the system and the vertex of a parabola, give the same result.

## [tit] The service track {#pista}

The track for the maintenance vehicles must run parallel to the pipeline, 20 metres away. The lines parallel to the pipeline have equation $4x-3y+c=0$, and the distance between two parallel lines is worked out by taking any point of the first and measuring its distance from the second. The point $P(100,50)$ lies on the pipeline; its distance from the track is $|400-150+c|/5=|250+c|/5$. Requiring this to be 20, we obtain $|250+c|=100$, that is $c=-150$ or $c=-350$: two possible tracks, one on each side.

Noralu asks which of the two stays further from the granary. Fulvio works out the two distances of the point $G(400,700)$: from the line $4x-3y-150=0$, $|1600-2100-150|/5=130$ metres; from the line $4x-3y-350=0$, $|1600-2100-350|/5=170$ metres. The second track is on the opposite side from the granary, and Noralu prefers it. Ercole draws it on the map, to the south-east of the pipeline, with a dashed line.

## What remains {#bilancio}

A line is determined by two points, and the ratio between the displacements is its gradient. The equation can be written in several forms: point and gradient, explicit, general, through two points, intercept; the general form includes them all, vertical lines too, and the choice of the form depends on the data. A point belongs to the line if its coordinates satisfy the equation. Parallel lines have the same gradient, perpendicular ones gradients with product $-1$. The distance of a point from a line is calculated with a formula, or by finding the foot of the perpendicular. The route of the pipeline, drawn by Ercole and approved by Noralu, passes through the old valve and leaves the granary 150 metres away.

## Check questions {#controllo}

::: esercizio [blocco] A line through two points [medio]
Find the equation of the line through $(0,1)$ and $(2,5)$, and check the two points.
>>> soluzione
The gradient is $(5-1)/(2-0)=2$, and the intercept is 1: $y=2x+1$. For $x=0$ we obtain 1, for $x=2$ we obtain 5. In general form: $2x-y+1=0$.
:::

::: esercizio [blocco] Parallel and perpendicular [medio]
Write the lines through $(3,1)$ parallel and perpendicular to $y=2x-4$.
>>> soluzione
The parallel has gradient 2: $y-1=2(x-3)$, that is $y=2x-5$. The perpendicular has gradient $-\tfrac12$: $y-1=-\tfrac12(x-3)$, that is $y=-\tfrac12x+\tfrac52$. Check: $2\cdot\left(-\tfrac12\right)=-1$.
:::

::: esercizio [blocco] A distance [medio]
Work out the distance of the point $(3,2)$ from the line $2x+y-5=0$.
>>> soluzione
$d=|6+2-5|/\sqrt{4+1}=3/\sqrt5\approx1.34$. The numerator is different from zero, so the point does not belong to the line.
:::
