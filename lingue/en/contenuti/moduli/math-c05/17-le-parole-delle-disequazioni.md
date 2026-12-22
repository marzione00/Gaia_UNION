---
id: m17
titolo: The words of inequalities
sottotitolo: [sottotitolo] Reasoned glossary of the terms met in the modules of the planet, from the direction of an inequality to the convex region, with the correct use of each and the mistake that most often goes with it
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: order and direction of the inequality; transformations that keep or reverse the direction; intervals, intersection and union; linear inequalities; inequalities with a parameter; sign of a product; sign table; simple zeros and double zeros; quadratic inequalities; sign of the quadratic and discriminant; rational inequalities and excluded points; absolute value as distance; absolute-value inequalities; inequalities with radicals; systems of inequalities; geometric constraints; discrete quantities and integer solutions; regions of the plane and linear constraints; notable inequalities
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs from “Order, transformations and domain” to “Review and connections”; unit “Inequalities” of the guided path
---
Sveva Chiaramonti has collected these entries for the school of {{colonia}}, starting from the words that Galeazzo Malaspina had noted down between the ice mine, the greenhouses and the weather station. Each entry carries a definition, a short example and, where needed, the mistake most often met in homework.

## How the entries are ordered {#ordine}

The entries follow the path of someone solving an inequality: first the words of order, then those of the intervals with which the solutions are written, then the tools for studying the sign, then the structures that require special conditions, and finally the systems and regions of the plane. Each group collects six terms.

## [tit] Order {#ordine-retta}

**Numerical inequality.** The comparison of two numbers according to their position on the line: $a<b$ means that $a$ lies to the left of $b$. It is true or false, like an equality.

**Inequality with an unknown.** An inequality that contains an unknown, understood as a question: for which values is it true? The solution set is usually an interval or a union of intervals.

**Direction.** Which way an inequality points, less than or greater than. It is preserved by adding the same quantity to both sides or by multiplying by a positive number, it is reversed by multiplying or dividing by a negative one.

**Strict inequality.** An inequality with $<$ or $>$, which excludes the case of equality. In texts it corresponds to “less than” and “more than”.

**Non-strict inequality.** An inequality with $\le$ or $\ge$, which includes the case of equality. It corresponds to “at most” and “at least”; confusing it with the strict one changes the outcome for values on the boundary.

**Solution set of an inequality.** The set of the values in the domain that make the inequality true. It is checked with one test number inside and one outside, and by substituting every included end point.

## [tit] Intervals {#intervalli}

**Closed interval.** The set of the numbers between two end points, both included: $[a;b]$ means $a\le x\le b$. On the line it is drawn with two filled dots.

**Open interval.** The set of the numbers between two end points, both excluded: $(a;b)$ means $a<x<b$. There are also intervals with one end point included and the other excluded, such as $[a;b)$.

**Half-line.** An interval unlimited on one side, such as $(2;+\infty)$ or $(-\infty;5]$. Next to infinity the bracket is always round, because infinity indicates a direction and no point.

**Intersection.** The set of the values that satisfy two conditions together; it corresponds to the conjunction “and”. The intersection of $(-1;+\infty)$ with $(-\infty;3]$ is $(-1;3]$.

**Union.** The set of the values that satisfy at least one of two conditions; it corresponds to “or”. It also includes the values that satisfy both.

**End point.** The number that bounds an interval. Each end point has to be decided separately, included or excluded; in a chain multiplied by a negative number the end points change places and each keeps its own type.

## [tit] The sign {#segno}

**Sign table.** A scheme that gives the sign of each factor on the stretches of the line separated by the zeros, and derives from it the sign of the product or of the quotient. It rests on the fact that a linear factor has a constant sign on each stretch.

**Simple zero.** A zero of a factor that appears with an odd exponent, such as $x-a$. In crossing it, the sign of the product changes.

**Double zero.** A zero of a factor that appears with an even exponent, such as $(x-a)^2$. In crossing it the sign does not change, and the zero may enter the solution as an isolated point.

**Sign of the trinomial.** A trinomial $ax^2+bx+c$ with two distinct real roots has the sign of $a$ outside the roots and the opposite one between the roots; with a double root it has the sign of $a$ except at the zero; without real roots it always has the sign of $a$.

**Discriminant.** The number $\Delta=b^2-4ac$, which decides which of the three cases of the sign of the trinomial occurs. With $\Delta<0$ and $a>0$ the trinomial is positive for every $x$.

**Parabola.** The graph of $y=ax^2+bx+c$, opening upwards if $a>0$. The stretches below the horizontal axis correspond to the negative values of the trinomial, and the vertex to its maximum or minimum.

## [tit] Structures that call for conditions {#strutture}

**Fractional inequality.** An inequality with the unknown in the denominator. We bring everything to one side and study the sign of a single quotient; multiplying by a denominator of unknown sign is a mistake.

**Excluded point.** A value that makes a denominator zero, and at which the expression does not exist. It stays out of the solution even when the requirement includes equality and even after a simplification.

**Vertical asymptote.** A vertical line that the graph of a quotient approaches without touching it, at the excluded points: for $(x-1)/(x+2)$ it is the line $x=-2$.

**Absolute-value inequality.** An inequality that is read as a comparison of distances. $|x-c|\le r$ means $c-r\le x\le c+r$; $|x-c|>r$ means $x<c-r$ or $x>c+r$. With a negative threshold we reason about the sign first.

**Inequality with radicals.** An inequality with the unknown under a root. We impose the domain and the sign of the other side; we square only where both sides are positive or zero, separating the cases according to the direction.

**Parameter.** A number left variable that describes a family of inequalities. The discussion separates the values that make the coefficient of the unknown zero or that make special points coincide.

## [tit] Systems and regions {#regioni}

**System of inequalities.** Several inequalities that must hold together; the solution is the intersection of the single solutions, and may be empty.

**Half-plane.** The set of the points of the plane that satisfy a linear inequality in two variables. To find out which half-plane is chosen we try a point outside the boundary line.

**Convex region.** A region that contains the segment between any two of its points. Every intersection of half-planes is convex.

**Linear programming.** The study of the maximum or of the minimum of a linear function over a region defined by linear inequalities. The maximum and the minimum, if they exist, are found at the vertices.

**Triangle inequality.** For every pair of real numbers, $|a+b|\le|a|+|b|$. In geometric form, a direct distance never exceeds the sum of the distances passing through a third point.

**Integer solutions.** The solutions of an inequality when the unknown counts objects, people or years. They are obtained by intersecting the real set with the integers: $1<x<6$ gives $\{2,3,4,5\}$.

## To check the entries {#verifica}

::: esercizio [blocco] Strict or not [base]
Translate into an inequality “the pressure must be at least 0.7 bar and less than 1.1 bar”, write the interval and state the entries used.
>>> soluzione
The condition is $0.7\le p<1.1$, that is the interval $[0.7;1.1)$: “at least” gives a non-strict inequality, “less than” a strict one. The entries used are “Non-strict inequality”, “Strict inequality”, “Intersection” and “End point”.
:::

::: esercizio An excluded point [base]
Why, in $\dfrac{x+1}{x-4}\ge0$, does the value 4 stay out of the solution, while $-1$ is part of it? Which entries explain it?
>>> soluzione
At $-1$ the numerator is zero and the quotient equals zero, allowed by the non-strict requirement. At 4 the denominator is zero and the expression does not exist. The entries “Excluded point” and “Fractional inequality” explain it; the complete solution is $(-\infty;-1]\cup(4;+\infty)$.
:::
