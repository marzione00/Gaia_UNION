---
id: m11
titolo: Candidates beside the wreck
sottotitolo: [sottotitolo] Dialogue between the two halves of a crashed exploration ship, where the position of a radio beacon, the length of a cable and a family of equations with a parameter show the difference between the candidates found by calculation and the actual solutions
tipo: dialogo
livello: approfondisci
minuti: 30
luogo: sito:relitto
concetti: absolute-value equations; radical equations and checking; parameter that changes the degree; quadratic formula and discriminant; solution set
fonti: [fonti] Matematica di base, course book, chapter “Equations and systems”, paragraphs “Absolute values and radicals”, “Candidates and actual solutions” and “When a parameter changes the degree”; the dialogue is invented
c-ve: vesc
---
## The scene {#scena}

The Naufragium Verver is an exploration ship of the same class as those still serving the system. It crashed fifteen years ago during the descent towards {{colonia}}, because of a failure of its braking engines. The dense air, {{pBar|1}} bar at the ground, slowed the fall, and the hull reached the ground broken in two but recognisable. To recover it would mean bringing it back above the planet’s escape velocity, {{ve|1}} km/s, and nobody has ever tried. The two halves lie along an almost straight line: the bow at one end, the stern twelve metres further on.

Arrigo Sacchetti has to install a radio beacon and a camera for a survey, and has asked Livia Righini for help. Ortensia Balestrieri has joined them with the exercise book of the lesson.

## The dialogue {#dialogo}

**Arrigo.** Let us put an axis along the line of the two sections, in metres, with zero at the bow and the stern at 12. The radio beacon has to go at a point whose distance from the bow is twice its distance from the stern. It is a matter of the power of the signals.

**Livia.** If the point is $x$, the distance from the bow is $|x|$ and the distance from the stern is $|x-12|$. The equation is $|x|=2|x-12|$.

**Ortensia.** How do you remove the absolute values?

**Livia.** I divide the axis into three intervals, according to the sign of the expressions inside the absolute values. For $x<0$ they are both negative: $-x=-2(x-12)$, that is $x=24$. But 24 is not in the interval $x<0$, so I discard it.

**Ortensia.** Good. That 24 is wrong only for that interval, and the calculation that produced it is correct. Go on.

**Livia.** Between 0 and 12, $|x|=x$ and $|x-12|=12-x$: $x=24-2x$, that is $x=8$. It is in the interval, I keep it. Beyond 12, both positive: $x=2x-24$, that is $x=24$, and this time it is in the interval. The solutions are 8 and 24.

**Arrigo.** Two possible places, one between the sections and one beyond the stern. Let me check: at 8 metres, 8 from the bow and 4 from the stern; at 24, 24 and 12. They both work. Let us choose 8, because beyond the stern the ground slopes down towards a lava flow.

**Ortensia.** Notice that the number 24 appeared twice, once as a candidate to be discarded and once as a solution. The calculation in each interval produces candidates; the comparison with the interval decides.

**Livia.** And now the camera?

**Arrigo.** The camera mast is five metres from the bow, at right angles to the axis. The cable goes from the mast to a point on the axis, and the technician told me that the cable is one metre longer than the distance of the point from the bow, measured along the axis towards the stern.

**Livia.** The distance between the mast and the point $x$ is the hypotenuse of a right-angled triangle with legs 5 and $x$: $\sqrt{x^2+25}$. The equation is $\sqrt{x^2+25}=x+1$.

**Ortensia.** And before squaring?

**Livia.** The left-hand side is a principal root, positive. So we need $x+1\ge0$, that is $x\ge-1$. I square: $x^2+25=x^2+2x+1$, the squares cancel, and what is left is $2x=24$, $x=12$. It respects the condition. Check: $\sqrt{169}=13=12+1$.

**Arrigo.** Twelve metres: the cable reaches exactly to the stern. But what if the technician had made a mistake, and the cable were one metre shorter than the distance, $\sqrt{x^2+25}=x-1$?

**Livia.** The condition becomes $x\ge1$. Squaring, $x^2+25=x^2-2x+1$, that is $x=-12$, which violates the condition. No solution.

**Ortensia.** And it makes sense, geometrically. The hypotenuse is always longer than a leg: $\sqrt{x^2+25}$ exceeds $|x|$, and so it also exceeds $x-1$. A cable shorter than the distance along the axis cannot exist. The value $-12$ solves the twin equation, $\sqrt{x^2+25}=1-x$: a cable to a point on the other side of the bow.

**Livia.** So the condition on the sign really matters. It discards precisely the solutions that belong to another question.

**Arrigo.** One last thing, before the sun goes down. The camera’s pointing program uses an equation that depends on a parameter $m$, set by hand: $(m-1)x^2+2x+1=0$. For certain values of $m$ the program gets stuck.

**Ortensia.** Livia, what do you see?

**Livia.** If $m$ is different from 1, the equation is quadratic and the discriminant is $4-4(m-1)=8-4m$. There are two solutions for $m<2$, only one for $m=2$, none for $m>2$.

**Ortensia.** And if $m=1$?

**Livia.** Then the term in $x^2$ disappears, and the equation becomes $2x+1=0$, of the first degree: $x=-\tfrac12$. The quadratic formula, on the other hand, would have $2(m-1)=0$ in the denominator.

**Arrigo.** That is why the program gets stuck: it divides by $2(m-1)$ without checking. For $m=1$ there is a perfectly good solution, and the formula does not see it.

**Ortensia.** It is the case in which a parameter changes the degree. The discussion must begin with the coefficient of the term of highest degree, and separate the value that makes it zero, before using any formula designed for the full degree.

## [tit] A check with the graph {#grafico}

Back at the colony, Livia draws the two situations. For the radio beacon she traces the graphs of $y=|x|$ and of $y=2|x-12|$: the first is a V with its vertex at the origin, the second a steeper V with its vertex at 12. The two figures meet at two points, with abscissae 8 and 24, as the calculation had found. The graph also shows why there are no solutions to the left of the origin, since there the steep V always lies above the other.

For the cable she traces $y=\sqrt{x^2+25}$, a curve always higher than $y=|x|$ that approaches the two half-lines of the V as it moves away from the origin. The line $y=x+1$, inclined like the right-hand half-line but one unit higher, meets the curve at a single point, at $x=12$. The line $y=x-1$, lower than the half-line, always stays below the curve: no intersection, and no solution. The drawing confirms Ortensia’s reasoning with a picture that is easier to remember than a calculation.

## What remains {#bilancio}

The three situations in the dialogue have the same structure. The calculation produces candidates: with absolute values, one for each interval; with radicals, those of the squared equation; with a parameter, those of the formula for the full degree. The actual solutions are the candidates that respect the conditions: the interval, the sign of the side without the root, the value of the parameter that does not change the degree. The check by substitution confirms the result, and geometry, when there is any, explains why some equations have no solutions. Arrigo fixes the program with a line that tests the case $m=1$, and the radio beacon begins to transmit from the point eight metres from the bow.

## Check questions {#controllo}

::: esercizio [blocco] An absolute value with three intervals [avanzato]
Solve $|x-2|+|x+1|=5$, dividing the axis into the three intervals defined by $-1$ and $2$.
>>> soluzione
For $x<-1$: $-(x-2)-(x+1)=5$, that is $-2x+1=5$, $x=-2$, acceptable. For $-1\le x\le2$: $-(x-2)+(x+1)=3$, and $3=5$ is false: no solution. For $x>2$: $2x-1=5$, $x=3$, acceptable. The solutions are $-2$ and 3. Geometrically, the sum of the distances from 2 and from $-1$ is at least 3, and equals 5 at two points outside the interval.
:::

::: esercizio [blocco] The condition on the sign [avanzato]
Solve $\sqrt{x+5}=x-1$, imposing the condition before squaring.
>>> soluzione
We need $x-1\ge0$, that is $x\ge1$, besides the domain $x\ge-5$. Squaring: $x+5=x^2-2x+1$, that is $x^2-3x-4=0$, with candidates 4 and $-1$. The value $-1$ violates $x\ge1$; $x=4$ is left, and the check gives $\sqrt9=3=4-1$.
:::

::: esercizio [blocco] The parameter and the degree [avanzato]
Discuss the equation $(k+2)x^2-4x+1=0$ as $k$ varies.
>>> soluzione
For $k=-2$ the equation is of the first degree, $-4x+1=0$, with the solution $x=1/4$. For $k\neq-2$ the discriminant is $16-4(k+2)=8-4k$: two real solutions for $k<2$, a double one for $k=2$, none for $k>2$. The case $k=-2$ has to be treated separately, because the formula would have a zero denominator.
:::
