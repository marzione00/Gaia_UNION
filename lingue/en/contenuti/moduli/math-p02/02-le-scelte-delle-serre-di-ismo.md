---
id: m02
titolo: The choices of the Ismo greenhouses
sottotitolo: An applied chapter on constraints and on measures of deviation, starting from the sowing plan of a greenhouse; the region of the admissible choices built with half-planes, its convexity, the optimum at a vertex with a certificate that proves it, the flower bed of maximum area, three ways of measuring a displacement and the choice between median and mean
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:serre
concetti: feasible regions and convexity; linear programming and certificates; inequality of arithmetic and geometric means; norms and distances; median and mean as optimal choices; quantities, units and scales
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs “Una regione costruita con semipiani”, “Il segmento che rimane dentro”, “Le disuguaglianze che nascono da un quadrato”, “Tre modi di misurare lo stesso spostamento” and “Una sede centrale: mediana oppure media”; the data of the greenhouse are invented
---
## The sowing plan {#piano}

At the Domus vitreae Ismo nine growers produce part of the food of the colony {{colonia}}. The star gives at this distance a little less than the energy that the Earth receives from the Sun, and the light enters the greenhouses filtered by the panels; the water, instead, comes from the ice extracted in the mine, and is the most precious resource. For the next season the growers have to decide how much surface to give to beans and how much to potatoes, and Romilda Ferracuti brings their numbers to class.

Fosca Benvenuti starts with the units. The surfaces are measured in tens of square metres: $x$ for beans, $y$ for potatoes. Every ten square metres of beans consume 200 litres of water a day, every ten of potatoes 100 litres, and the plant supplies at most 1000 of them: in hundreds of litres, $2x+y\le10$. The free surface is 70 m², so $x+y\le7$. Beans require one hour of work a week for every ten square metres, potatoes three hours, and the growers can devote 18 to them: $x+3y\le18$. Finally, the surfaces are positive or zero. Every ten square metres of beans produce 3000 food calories a week, every ten of potatoes 4000, and the growers want the most nourishing crop.

## A region built with half-planes {#regione}

The line $2x+y=10$ divides the plane into two parts, and the points that respect the water constraint are those on the side of the origin, the line itself included: a half-plane. Each constraint selects a half-plane, and the admissible choices are the points that lie in all of them, that is their intersection. The class draws it and finds a polygon with five vertices: $(0;0)$, $(5;0)$, $(3;4)$, $(1.5;5.5)$ and $(0;6)$. The vertex $(3;4)$ is obtained by solving $2x+y=10$ and $x+y=7$ together, the vertex $(1.5;5.5)$ by solving $x+y=7$ and $x+3y=18$.

Fosca observes that an inner point leaves some resource unused, while a point on a side uses it up. A constraint that holds with equality at a choice is called active at that choice. At the vertex $(3;4)$ water and surface are active, at the vertex $(1.5;5.5)$ surface and work. The region contains infinitely many sowing plans, because the surfaces can vary continuously, and trying them all is impossible. The rest of the chapter shows that the shape of the region and that of the objective reduce the search to five points, and that a single calculation is enough to prove that the choice found is the best.

## The segment that stays inside {#convessita}

If two sowing plans are both admissible, so is every plan in between, obtained for example by splitting the surface half and half between the two. Romilda asks for a proof of this. The points of the segment between $P$ and $Q$ are written $(1-t)P+tQ$, with $t$ between 0 and 1: they are weighted means of the two end points. If $P$ and $Q$ satisfy $2x+y\le10$, the same weighted mean of the two sides gives $(1-t)\cdot10+t\cdot10=10$, and the inequality stays true. A half-plane is therefore convex, that is it contains the segment between any two of its points, and an intersection of convex sets is convex. The shape of the region derives from the way in which the constraints have been combined.

## The optimum at a vertex {#ottimo}

The crop is worth $G=3x+4y$ thousand calories a week. The choices with the same crop lie on a line $3x+4y=c$, and as $c$ increases the line moves parallel to itself. The last point of the region touched by the level lines is the best. The class works out $G$ at the vertices: 0, 15, 25, 26.5 and 24. The maximum is at the vertex $(1.5;5.5)$: 15 m² of beans and 55 m² of potatoes, with 26,500 calories a week.

Agenore Mancinelli, who supplies the greenhouses with water from the mine, asks how one can be sure that no other plan does better, without trying them all. Romilda shows a certificate. The surface constraint is multiplied by 2.5 and the work constraint by 0.5, and they are added:
$$2.5\,(x+y)+0.5\,(x+3y)=3x+4y\le2.5\cdot7+0.5\cdot18=26.5.$$
The multipliers are positive, so the inequalities keep their direction, and the sum gives exactly the crop. Every admissible plan therefore has a crop of at most 26.5, and the vertex reaches it. The certificate can be checked in a few seconds, even by someone who has not seen how it was found.

The multipliers also have a meaning. Every ten square metres of extra surface would be worth 2.5 thousand calories, every extra hour of work 0.5; water, of which some is left over at the optimal vertex, has multiplier zero, because one more litre would leave the best crop unchanged. Looking for the multipliers that give the tightest bound is a second problem, linked to the first, which the theory of linear programming calls the dual problem.

Fosca notes one last thing: the surfaces are real numbers, but the beds are built in modules. Here the optimum, with 15 and 55 m², is built without difficulty. In other problems the best vertex may have awkward coordinates, and rounding them may violate a constraint.

::: figura calcolo-math-p02
{"w":560,"h":380,"items":[{"t":"poly","pts":[[52,340],[310.51,340],[207.11,166.67],[129.55,101.67],[52,80]],"c":"body","w":2,"fill":1,"close":1},{"t":"arrow","p":[48,340,552,340],"c":"ax","w":1.4,"head":9},{"t":"arrow","p":[52,344,52,14],"c":"ax","w":1.4,"head":9},{"t":"text","p":[552,374],"s":"x, beans (tens of m²)","c":"ax","size":13,"a":"end"},{"t":"text","p":[61,22],"s":"y, potatoes (tens of m²)","c":"ax","size":13,"a":"start"},{"t":"line","p":[155.4,340,155.4,345],"c":"ax"},{"t":"text","p":[155.4,359],"s":"2","c":"muted","size":12,"a":"middle"},{"t":"line","p":[258.81,340,258.81,345],"c":"ax"},{"t":"text","p":[258.81,359],"s":"4","c":"muted","size":12,"a":"middle"},{"t":"line","p":[362.21,340,362.21,345],"c":"ax"},{"t":"text","p":[362.21,359],"s":"6","c":"muted","size":12,"a":"middle"},{"t":"line","p":[465.62,340,465.62,345],"c":"ax"},{"t":"text","p":[465.62,359],"s":"8","c":"muted","size":12,"a":"middle"},{"t":"line","p":[47,253.33,52,253.33],"c":"ax"},{"t":"text","p":[43,257.33],"s":"2","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,166.67,52,166.67],"c":"ax"},{"t":"text","p":[43,170.67],"s":"4","c":"muted","size":12,"a":"end"},{"t":"line","p":[47,80,52,80],"c":"ax"},{"t":"text","p":[43,84],"s":"6","c":"muted","size":12,"a":"end"},{"t":"poly","pts":[[52,340],[310.51,340],[207.11,166.67],[129.55,101.67],[52,80],[52,340]],"c":"force2","w":2.4},{"t":"poly","pts":[[52,210],[258.81,340]],"c":"muted","w":1.6,"dash":1},{"t":"text","p":[263.81,330],"s":"12","c":"muted","size":12,"a":"start"},{"t":"poly","pts":[[52,123.33],[396.68,340]],"c":"muted","w":1.6,"dash":1},{"t":"text","p":[401.68,330],"s":"20","c":"muted","size":12,"a":"start"},{"t":"poly","pts":[[52,52.92],[508.7,340]],"c":"force","w":2.4},{"t":"text","p":[513.7,330],"s":"26.5","c":"force","size":12,"a":"start"},{"t":"circle","p":[310.51,340,4.5],"c":"force2"},{"t":"circle","p":[207.11,166.67,4.5],"c":"force2"},{"t":"circle","p":[129.55,101.67,4.5],"c":"force"},{"t":"circle","p":[52,80,4.5],"c":"force2"},{"t":"text","p":[139.55,93.67],"s":"(1.5; 5.5)","c":"force","size":13,"a":"start"},{"t":"text","p":[197.11,174.67],"s":"(3; 4)","c":"force2","size":12,"a":"end"}]}
---
The admissible region of the sowing plan, with its five vertices, and three level lines of the crop $3x+4y$. The last line that touches the region passes through $(1.5;5.5)$, where the crop is worth 26.5.
:::

## The bed of maximum area {#aiuola}

For a new rectangular bed the growers have 20 m of edging in insulating material, and want the largest possible area. With sides $a$ and $b$, we have $a+b=10$, and the area is $ab$. Romilda uses a square: $(\sqrt a-\sqrt b)^2\ge0$ gives $a+b\ge2\sqrt{ab}$, that is
$$\frac{a+b}{2}\ge\sqrt{ab},$$
the inequality between the arithmetic mean and the geometric mean of two non-negative numbers, with equality only when $a=b$. With $a+b=10$ we obtain $ab\le25$, reached by the square with sides of 5 m. Fosca points out that the argument has avoided trying different rectangles: an inequality valid for every pair has solved the problem in one line.

## Three ways of measuring a displacement {#norme}

Lamberto Lucchesini is programming the robot that checks the plants, and has to estimate the times of its movements. Between one sensor and the next the robot has to move 5 m in one direction and 12 m in the perpendicular direction. In a straight line the displacement measures $\sqrt{5^2+12^2}=13$ m: it is the Euclidean norm. But in the greenhouses the robot can move only along the corridors, parallel to the two sides, and has to cover $5+12=17$ m: it is the norm of the sum of the absolute values. Finally, the arm that adjusts the taps has two independent motors that move together at the same speed, and the time depends on the longer coordinate, 12: it is the maximum norm.

Romilda explains that all three are norms: they are positive for every displacement different from zero, they are multiplied by $|\lambda|$ when the displacement is multiplied by $\lambda$, and they satisfy the triangle inequality, by which the measure of a sum of displacements does not exceed the sum of the measures. Which norm to use depends on the movement to be described, and changing the norm changes the answers.

## Median or mean {#mediana}

The last choice concerns a tool cupboard, to be placed along the main corridor, where four workplaces are at distances 0, 2, 3 and 15 m from the entrance. If what counts is the total distance walked to reach it, $S(z)=|z|+|z-2|+|z-3|+|z-15|$ is to be minimised. The class pairs the extreme data: $|z|+|z-15|$ is at least 15, and is 15 for every $z$ between 0 and 15; $|z-2|+|z-3|$ is at least 1, and is 1 between 2 and 3. The two sums are minimal together for every $z$ between 2 and 3: the median of the data, here an interval, with a total distance of 16 m.

If instead the squares of the distances count, because long walks are much more tiring, the best position is the mean, $(0+2+3+15)/4=5$ m. Completing the square is enough: $z^2+(z-2)^2+(z-3)^2+(z-15)^2=4z^2-40z+238=4(z-5)^2+138$, and the first term vanishes only at $z=5$, where the sum of the squares is 138. Here too no differential calculus was needed: a suitable way of writing makes the minimum evident. Fosca notes that the workplace at 15 m attracts the mean much more than the median. The median resists a distant value; the mean follows it. Neither of the two is the right answer in absolute terms: each is optimal for the criterion that has been stated.

## What remains {#bilancio}

Linear constraints define half-planes, and their intersection is the region of the admissible choices, which is convex. A linear objective reaches its maximum at a vertex, and a combination of the active constraints with positive multipliers certifies that no choice does better. The inequality between the arithmetic mean and the geometric one solves problems of maximum without long calculations. A displacement is measured with different norms, according to the movement, and the median and the mean are the best positions for two different criteria. The growers sow 15 m² of beans and 55 m² of potatoes.

## Check questions {#controllo}

::: esercizio More water [medio]
If the plant supplied 1200 litres a day instead of 1000, would the optimum change? Use the multiplier of the water.
>>> soluzione
The water constraint becomes $2x+y\le12$ and the vertex $(1.5;5.5)$ is still admissible, with the water still not used up. The multiplier of the water is zero, and the certificate with 2.5 and 0.5 still holds: the optimum remains 26.5.
:::

::: esercizio A longer edge [medio]
With 30 m of edging, what is the rectangular bed of maximum area? What is the area of a rectangle with sides 6 m and 9 m with the same edging?
>>> soluzione
$a+b=15$, so $ab\le56.25$, reached by the square with sides of 7.5 m. The 6 by 9 rectangle has an area of 54 m².
:::

::: esercizio Three norms [medio]
Work out the three norms of the displacement $(-8;6)$ and check the triangle inequality for the Euclidean norm with the displacements $(-8;0)$ and $(0;6)$.
>>> soluzione
Euclidean 10, sum of the absolute values 14, maximum 8. The norms of the two addends are 8 and 6, and $10\le8+6$.
:::
