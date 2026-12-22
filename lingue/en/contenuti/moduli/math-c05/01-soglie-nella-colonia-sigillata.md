---
id: m01
titolo: Thresholds in the sealed colony
sottotitolo: [sottotitolo] Field chapter in a colony of sealed modules, where the safety rules are written as inequalities, to learn about order on the line, the transformations that preserve or reverse the direction, intervals with their intersections and unions, linear inequalities with a parameter and integer solutions
tipo: capitolo
livello: base
minuti: 45
luogo: colonia
concetti: order and direction of the inequality; transformations that keep or reverse the direction; intervals, intersection and union; linear inequalities; inequalities with a parameter; discrete quantities and integer solutions
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “Order, transformations and domain”, “From the condition to the real line” and “Geometric constraints and discrete quantities”; unit “Inequalities” of the guided path
c-dT: 18-Tc
---
## [tit] A colony made of thresholds {#soglie}

The colony {{colonia}} is a cluster of sealed modules, towers of modules and geodesic domes, linked by pressurised corridors. Outside, the air has a pressure of {{pBar|3}} bar, is made almost entirely of carbon dioxide, and the mean ground temperature is {{Tc|0}} degrees. Inside, life depends on numbers that must stay within certain limits: the pressure of a module, the temperature of the rooms, the charge of the suits, the reserve of oxygen. The colony’s regulations are largely written with the words “at least”, “at most”, “no less than”, “no more than”.

Sveva Chiaramonti, the school teacher, opens the course on inequalities with a page of the regulations. Galeazzo Malaspina, a student, reads it aloud: “The pressure in an inhabited module must be at least 0.70 bar and at most 1.05 bar.” Sveva asks for it to be written with symbols. Galeazzo writes $0.70\le p\le1.05$, and Sveva asks him to draw it on the line: a segment with both ends filled in, because both boundary values are allowed.

Sveva points out that the words of the regulations have a precise meaning. “At least 0.70” is written $\ge0.70$ and includes the boundary; “more than 0.70” is written $>0.70$ and excludes it. In the same way “at most” corresponds to $\le$ and “less than” to $<$. In a technical text the difference between the two families decides whether a module at exactly 0.70 bar complies or raises an alarm, and anyone who translates regulations into symbols has to choose the sign with the same care as the numbers.

## [tit] Order and its rules {#ordine}

An inequality between numbers compares two of them according to their position on the line: $a<b$ means that $a$ lies to the left of $b$. An inequality with an unknown asks for which values of the unknown the comparison is true, and its solution set is usually an interval, or a union of intervals, instead of a few isolated numbers.

The legitimate transformations resemble those of equations, with one decisive difference. Adding the same number to both sides preserves the order: moving two points by the same amount does not change which of the two lies further to the right. Multiplying by a positive number preserves the order. Multiplying by a negative number reverses it: from $2<5$ we obtain $-2>-5$. On the line, multiplication by $-1$ is a reflection about zero, which swaps right and left, and so overturns every comparison.

Galeazzo tries with an inequality from the course book, $7-3x\ge16$. He subtracts 7 from both sides: $-3x\ge9$. He divides by $-3$, a negative number, and reverses the direction: $x\le-3$. The end point is included, because for $x=-3$ both sides equal 16. Sveva stresses that each step is justified by the operation carried out on both sides, more than by the abbreviated rule of “taking across”, and that before dividing we must know the sign of the divisor.

## [tit] Chained inequalities {#catena}

The regulations often contain two limits for the same expression, and Sveva shows how to treat them together. The air mixture of a module is regulated by a valve whose opening $x$, in tenths, produces a partial pressure of oxygen of $2x+3$ kilopascals above a base value; the regulations require this quantity to stay between $-1$ and 7, the first end point included and the second excluded. The condition $-1\le2x+3<7$ is a chain of two inequalities, and it is solved by applying the same operation to all three members. Subtracting 3 we obtain $-4\le2x<4$, dividing by 2 we obtain $-2\le x<2$: the interval $[-2;2)$.

With a negative coefficient the chain has to be turned round. For $1<5-2x\le9$ we subtract 5, obtaining $-4<-2x\le4$, then we divide by $-2$ and reverse both directions: $2>x\ge-2$. Rewritten with the smaller number on the left, the condition is $-2\le x<2$. Galeazzo notices that each end point keeps its own type, included or excluded, even when they change places: the reversal concerns the order, and leaves the nature of each end point untouched.

## [tit] The suits and the choice of the charger {#tute}

To go out of the modules the colonists wear pressurised suits, which have to be recharged after each outing. Recharging at the shared station costs 4 kilowatt-hours taken from the colony’s grid. Alternatively a personal charger can be installed, which is more efficient: the installation costs 12 kilowatt-hours, and then each recharge costs 2. Galeazzo wants to know after how many outings the personal charger is worthwhile.

Writing $n$ for the number of outings, the personal charger costs $12+2n$ and the shared station $4n$. The strict advantage of the charger is written
$$12+2n<4n.$$
Subtracting $2n$ we obtain $12<2n$, and dividing by 2, a positive number, $n>6$. At this point the domain of the problem comes in: $n$ counts outings, so it is a positive or zero integer. The solution set of the inequality among the real numbers is the half-line $(6,+\infty)$, but among the integers it becomes $\{7,8,9,\dots\}$. With exactly 6 outings the two solutions both cost 24 kilowatt-hours: this is the break-even point, excluded because the requirement is strict. The personal charger is worthwhile for those who go out at least 7 times.

## [tit] The endurance of the suits {#autonomia}

The regulations on outings also contain a rule on duration. A suit has an endurance of 6 hours, and anyone who goes out must come back with at least one hour in reserve. Galeazzo has to reach an aerial $d$ kilometres from the colony, walking at 3 kilometres per hour, and stay there for 2 hours of maintenance. The total time, there, work and back, is $2d/3+2$ hours, and the rule requires
$$\frac{2d}3+2\le6-1.$$
Subtracting 2 we have $2d/3\le3$, and multiplying by $3/2$, positive, $d\le4.5$. Galeazzo can reach on foot the aerials within four and a half kilometres; for the others the rover is needed. The inequality has turned a safety rule into a range on the colony’s map.

## [tit] Intervals, intersections, unions {#intervalli}

Safety conditions rarely come singly. The rule on pressure contains two requirements that must hold together, $p\ge0.70$ and $p\le1.05$; the set of the values allowed is the intersection of the two half-lines, the closed interval $[0.70;1.05]$. Galeazzo draws it with the method that Sveva recommends: first each condition on a separate row, then a third row with only the points covered by both.

The pressure alarm, on the other hand, goes off when the value leaves the interval: $p<0.70$ or $p>1.05$. Here one of the two conditions is enough, and the set is the union of two open half-lines, $(-\infty;0.70)\cup(1.05;+\infty)$, in practice limited on the left by zero, because a pressure is never negative. The end points of the alarm are excluded, because at exactly 0.70 bar the module still complies.

The notation for intervals has precise rules. A square bracket indicates an included end point, a round one an excluded end point. The infinity symbol indicates an unlimited direction, which no point of the line represents: this is why next to $\pm\infty$ there is always a round bracket. “And” means intersection, “or” means union; the union also includes the points that satisfy both conditions, when there are any.

## [tit] The temperature of the modules {#temperatura}

A living module loses heat to the outside in proportion to the difference in temperature. For the school module the engineers estimate a loss of 0.5 kilowatts for each degree of difference. With the outside at {{Tc|0}} degrees, keeping the inside at $T$ degrees requires a heating power of at least $0.5\,(T-T_{\text{ext}})$ kilowatts. The module’s heater provides at most 30 of them. Galeazzo wants to know which internal temperatures can be maintained: we must have
$$0.5\,(T-T_{\text{ext}})\le30.$$
Multiplying by 2, positive, we have $T-T_{\text{ext}}\le60$, so $T\le T_{\text{ext}}+60$. With the mean external temperature the result is about 13 degrees: the heater alone is not enough to keep the school at 18 degrees, which would require a difference of about {{dT|0}} degrees and a power of about 33 kilowatts. The colony does in fact supplement the heating with waste heat from the reactor. The inequality showed a limit of the system before the thermometer did, during the first cold night of the year.

## [tit] A parameter and the discussion {#parametro}

The regulations on outings contain a formula that depends on a number $a$, different for each type of suit: a certain quantity must satisfy $ax>2$. Galeazzo would like to divide by $a$, but Sveva stops him: the direction depends on the sign of $a$, and the sign of $a$ is unknown. The discussion comes before the division. If $a>0$, dividing preserves the direction and we obtain $x>2/a$. If $a<0$, dividing reverses the direction and we obtain $x<2/a$. If $a=0$, the inequality becomes $0>2$, false for every $x$, and the solution set is empty.

The three cases produce three sets of different form: a half-line to the right, one to the left, the empty set. A single formula that sums them up does not exist, and this is why the answer to an inequality with a parameter is a list of cases.

## What remains {#bilancio}

An inequality is a question about order, and its answer is a set, almost always made of intervals. Adding the same quantity and multiplying by a positive number preserve the direction; multiplying by a negative number reverses it, because it reflects the line. Conditions that hold together are intersected, alternative ones are united, and the end points have to be decided one by one. With a parameter the cases are separated according to its sign before dividing. The domain of the problem, finally, may turn an interval into a list of integers. Galeazzo, who goes out twelve times a month to maintain the aerials, asks for the personal charger.

## Check questions {#controllo}

::: esercizio [blocco] The direction [base]
Solve $5-2x>11$ and represent the solution set with an interval.
>>> soluzione
Subtracting 5: $-2x>6$. Dividing by $-2$, negative, the direction is reversed: $x<-3$. The set is $(-\infty;-3)$, with the end point excluded because the inequality is strict. Check with $x=-4$: $5+8=13>11$.
:::

::: esercizio [blocco] Intersection or union [base]
Write with intervals the set of the values that satisfy “$x>-1$ and $x\le3$” and that of the values that satisfy “$x\le-1$ or $x>3$”. What is the relation between the two sets?
>>> soluzione
The first is $(-1;3]$, the second $(-\infty;-1]\cup(3;+\infty)$. The two sets are complementary: every real number belongs to one and only one of them, because the second condition is the negation of the first.
:::

::: esercizio [blocco] Integer solutions [base]
How many integers satisfy $1<x<6$? And $1\le x\le6$?
>>> soluzione
In the first case the integers are 2, 3, 4 and 5, four in all, because the end points are excluded. In the second case 1 and 6 are added, and the integers become six.
:::
