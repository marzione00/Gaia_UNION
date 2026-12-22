---
id: m03
titolo: The mixture of the Fodina Lora
sottotitolo: [sottotitolo] Field chapter in a sulphur mine, where two ores of different grade have to be blended to obtain the load required by the smelter, to learn linear systems, the methods of substitution, comparison, elimination and Cramer, the discussion with a parameter and non-linear systems
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: sito:miniera
concetti: proportions; linear systems and position of the lines; substitution, comparison and elimination; Cramer's method; non-linear systems; equations with a parameter
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Proportions and systems” and “Comparing elimination, substitution and Cramer”
c-p10: 10*gRel
---
## [tit] Two ores, one load {#carico}

In the Fodina Lora four people extract sulphur-rich ore, and a rover carries it to {{colonia}}, 1.0 kilometres away. With a gravity {{gRel|2}} times the Earth’s, ten tonnes of ore weigh as much as {{p10|1}} tonnes on Earth, and the rover cannot carry more than twenty per trip. The mine has two working faces. The ore from the north face contains 40% sulphur by mass; that from the south face, which is poorer, 15%. The colony’s smelter asks for a load of 20 tonnes with a grade of 30%: rich enough to make smelting worthwhile, poor enough not to overload the furnaces.

Clelia Tornabuoni, the mine’s engineer, shows Livia Righini how to set up the problem. There are two unknowns: $x$, the tonnes from the north face, and $y$, those from the south face. There are two conditions, and they must hold together. The total mass is 20 tonnes; the sulphur contained is 30% of 20, that is 6 tonnes:
$$\begin{cases}x+y=20\\0.40\,x+0.15\,y=6.\end{cases}$$
A pair of numbers that satisfies the first equation alone gives a load of the right weight and the wrong grade. The system asks for the pairs that satisfy both.

## [tit] Three elementary methods {#metodi}

**Substitution.** From the first equation we obtain $y=20-x$ and insert it into the second: $0.40x+0.15(20-x)=6$, that is $0.25x+3=6$, from which $x=12$. Going back to the first, $y=8$. The method is convenient when one of the unknowns is easily isolated.

**Comparison.** We obtain the same unknown from both equations and equate the two expressions. From the first $y=20-x$, from the second $y=(6-0.40x)/0.15=40-\tfrac83x$. Equating them, $20-x=40-\tfrac83x$, that is $\tfrac53x=20$ and again $x=12$. Comparison is a symmetric substitution, and becomes handy when both equations are already written in the form “$y$ equals”.

**Elimination.** We multiply the equations by numbers chosen so that, when they are added or subtracted, one unknown disappears. Multiplying the first by 0.15 we have $0.15x+0.15y=3$; subtracting it from the second leaves $0.25x=3$, and once more $x=12$. Elimination is the quickest method when the coefficients lend themselves to it, as in the system $x+y=5$, $2x-y=1$, where a simple sum eliminates $y$ and gives $3x=6$.

Whatever the method, the check concerns the complete pair in both equations: $12+8=20$ and $0.40\cdot12+0.15\cdot8=4.8+1.2=6$. Clelia sends the north face the order for 12 tonnes and the south face the one for 8.

Livia asks which method is the best. Clelia answers that the question has to be asked case by case: substitution is natural when an equation has a coefficient equal to 1, comparison when both express the same quantity, elimination when two coefficients are equal or opposite. A mistake in the calculation with one method is often discovered by redoing the sum with another, and two methods that give the same pair are one more verification.

## [tit] The units in the blend {#unita}

Clelia insists on a check that the miners always make. The first equation of the system contains tonnes of ore; the second tonnes of sulphur, obtained by multiplying tonnes of ore by a pure fraction. The two equations have consistent units, and they can be combined by elimination because multiplying an equation by a pure number, such as 0.15, leaves its units unchanged. If someone had written the grade as a percentage, 40 and 15 instead of 0.40 and 0.15, the second equation would have needed 600 on the right: a forgotten factor of one hundred is one of the most common mistakes in blending problems, and the check on the units reveals it before the system is solved.

## [tit] What geometry sees {#rette}

Each linear equation in two unknowns describes a straight line in the Cartesian plane: the first equation is the line of the loads of 20 tonnes, the second that of the loads with 6 tonnes of sulphur. Solving the system means finding the common points. Two lines in the plane can be in three positions. If they meet, they have a single point in common, and the system has a single solution, as in the case of the blend. If they are parallel and distinct, there are no common points at all, and the system is impossible. If they coincide, every point of one belongs to the other, and the system has infinitely many solutions.

Clelia shows an impossible case. If the two faces had the same grade, 25%, the system would be $x+y=20$ and $0.25x+0.25y=6$. The second equation, divided by 0.25, becomes $x+y=24$: a line parallel to the first. No load of 20 tonnes contains 6 tonnes of sulphur, if every tonne contains a quarter of a tonne. An indeterminate case would arise with a request for 5 tonnes of sulphur: the second equation would become $x+y=20$, identical to the first, and any split would do. The two equations are still written in different ways, but they carry the same information.

## [tit] Cramer’s method {#cramer}

For a general system
$$\begin{cases}a_1x+b_1y=c_1\\a_2x+b_2y=c_2\end{cases}$$
elimination can be carried out once and for all with letters. The result is expressed with three numbers, the determinants:
$$D=a_1b_2-a_2b_1,\qquad D_x=c_1b_2-c_2b_1,\qquad D_y=a_1c_2-a_2c_1.$$
If $D\neq0$ the system has the single solution $x=D_x/D$ and $y=D_y/D$. If $D=0$ the lines are parallel or coincident: they coincide when $D_x$ and $D_y$ are zero too, and otherwise the system is impossible.

For the blend, $D=1\cdot0.15-0.40\cdot1=-0.25$, $D_x=20\cdot0.15-6\cdot1=-3$ and $D_y=1\cdot6-0.40\cdot20=-2$. The ratios give $x=12$ and $y=8$. The method is mechanical, suited to a program, but for a simple system it takes more calculation than elimination. The course book compares it with the other methods on an example, and concludes that choosing the method is part of the problem even when all of them are correct. The determinant $D$ has an advantage of its own, however, because a single number says in advance whether the solution exists and is unique.

## [tit] A parameter that decides {#parametro}

The smelter often changes its request, and Clelia wants a formula valid for any grade required. Writing $p$ for the fraction of sulphur wanted, the system becomes
$$\begin{cases}x+y=20\\0.40\,x+0.15\,y=20p.\end{cases}$$
The determinant does not depend on $p$ and is always $-0.25$, so for every $p$ there is a single solution: $x=80p-12$ and $y=32-80p$. Algebra stops here, the mine does not. The tonnes cannot be negative, and the conditions $x\ge0$ and $y\ge0$ give $p\ge0.15$ and $p\le0.40$. The grade required must lie between those of the two ores: a blend can be neither richer than the richer ore nor poorer than the poorer one. For $p=0.40$ the load comes entirely from the north face, for $p=0.15$ entirely from the south face.

The result can be read in terms of proportions. The quantity from the north face is to that from the south face as the distance of the required grade from the poor one is to its distance from the rich one: for $p=0.30$, $x:y=(0.30-0.15):(0.40-0.30)=15:10=3:2$, and indeed $12:8=3:2$. A proportion $a/b=c/d$, with $b$ and $d$ different from zero, is equivalent to the equality of the cross products $ad=bc$, which is only the multiplication of both sides by $bd$. The miners call this rule the “cross rule” and use it without writing systems.

## [tit] When there are three unknowns {#tre}

A month later the mine opens a third face, to the east, with ore at 25%. The unknowns become three, $x$, $y$ and $z$, and two conditions are now too few to fix them, because the total mass and the sulphur contained leave infinitely many possible splits. A third condition is needed. The east face is close to the hoist of the south face, and the miners ask to take the same quantity from the two, $z=y$. The system is
$$\begin{cases}x+y+z=20\\0.40\,x+0.15\,y+0.25\,z=6\\z=y.\end{cases}$$
The third equation allows us to substitute at once: $x+2y=20$ and $0.40x+0.40y=6$, that is $x+y=15$. Subtracting, $y=5$, so $z=5$ and $x=10$. The check in the three equations gives $20$, $4+0.75+1.25=6$ and $5=5$.

The general strategy is the same as for systems with two unknowns: eliminate one unknown at a time, until an equation with a single one is left. In space, every linear equation in three unknowns describes a plane, and three planes may meet at a point, along a line or at no common point. The number of independent equations must equal that of the unknowns for the solution to be unique.

## [tit] A non-linear system {#nonlineare}

In the area of the mine a vent of sulphurous gases obliges the rovers to stay outside a circle of 5 metres’ radius. On a map with its origin at the vent, the service track follows the line $y=x+1$, in metres. Clelia wants to know where the track enters the forbidden zone. The points we are looking for must lie both on the circle $x^2+y^2=25$ and on the line, and we obtain a system in which one of the two equations is of the second degree. Substituting $y=x+1$,
$$x^2+(x+1)^2=25,\qquad\text{that is}\qquad x^2+x-12=0,$$
with solutions $x=3$ and $x=-4$. Each value of $x$ has to be accompanied by its own value of $y$, worked out with the same substitution: the points are $(3,4)$ and $(-4,-3)$. Pairing $x=3$ with $y=-3$ would be a mistake, because the coordinates of a point cannot be chosen separately. The track crosses the forbidden zone for about ten metres, and Clelia decides to move it.

The number of solutions of a system of a line and a circle depends on the discriminant of the equation obtained: two points, only one if the line is tangent, none if it passes far away. The geometry of the problem and the algebra of the equation tell the same story.

## What remains {#bilancio}

A system imposes several conditions at once, and its solution is a pair that satisfies them all. The methods of substitution, comparison and elimination are different ways of removing an unknown; Cramer’s method is elimination carried out with letters, and the determinant says whether the solution is unique. Geometrically, two lines meet at one point, at none or at infinitely many. With a parameter, algebra gives a formula and the problem adds the constraints that make it sensible. In non-linear systems substitution leads to an equation of higher degree, and every value found has to be paired with its own partner.

## Check questions {#controllo}

::: esercizio [blocco] A second blend [avanzato]
The smelter asks for 16 tonnes at 25%. How many tonnes are needed from each face? Solve it with the method you prefer and check the pair.
>>> soluzione
The system is $x+y=16$ and $0.40x+0.15y=4$. Substituting $y=16-x$: $0.25x+2.4=4$, so $x=6.4$ and $y=9.6$. Check: $6.4+9.6=16$ and $2.56+1.44=4$. With the cross rule, $x:y=10:15=2:3$, consistent with $6.4:9.6$.
:::

::: esercizio [blocco] The zero determinant [avanzato]
For which value of $k$ does the system $2x+ky=3$, $4x+6y=5$ fail to have a single solution? In that case is it impossible or indeterminate?
>>> soluzione
The determinant is $D=2\cdot6-4k=12-4k$, zero for $k=3$. With $k=3$ the first equation, multiplied by 2, becomes $4x+6y=6$, parallel to the second and distinct: the system is impossible. This is confirmed by $D_x=3\cdot6-5\cdot3=3\neq0$.
:::

::: esercizio [blocco] Line and circle [avanzato]
Find the points common to the circle $x^2+y^2=10$ and to the line $y=3x$.
>>> soluzione
Substituting we have $x^2+9x^2=10$, that is $x^2=1$, so $x=1$ or $x=-1$. The values of $y$ are obtained from the line: the points are $(1,3)$ and $(-1,-3)$. The pairs $(1,-3)$ and $(-1,3)$ lie on the circle and off the line.
:::
