---
id: m08
titolo: Corrections under the Moar dome
sottotitolo: [sottotitolo] Among the ruins of the first expedition’s observatory, a class corrects its homework on inequalities together and finds seven frequent mistakes, from the forgotten direction to the forbidden end point, each with the check that would have revealed it
tipo: errore
livello: base
minuti: 25
luogo: sito:osservatorio
concetti: transformations that keep or reverse the direction; rational inequalities and excluded points; inequalities with radicals; absolute-value inequalities; intervals, intersection and union; quadratic inequalities
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “Order, transformations and domain”, “Fractions: distinguishing zeros and forbidden points”, “The absolute value measures a distance” and “Radicals: first the sign, then the square”
c-yr: year
---
## [tit] The lesson among the ruins {#rovine}

The Observatorium Moar was built by the first expedition and left behind when {{colonia}} had one of its own. From here the planet’s year was measured, about {{yr|0}} Earth days, and its distance from the star, 3.18 astronomical units. The dome has collapsed and the telescope has been taken to the colony. The circular walls are left, and a concrete platform, sheltered from the wind, where Sveva Chiaramonti sometimes takes the class for a lesson in the open, with pressurised suits and helmets linked to the same radio.

Today the lesson is a collective correction. Sveva has collected the most frequent mistakes from the homework on inequalities, without the names of the authors, and projects them on the visors of the helmets one at a time. Galeazzo Malaspina and his classmates have to find the mistake and the check that would have revealed it.

## [tit] First mistake: the forgotten direction {#verso}

The first piece of homework solves $-2x<6$ by dividing by $-2$ and writing $x<-3$. Galeazzo tries a value: with $x=0$ the starting inequality gives $0<6$, true, while the solution written excludes zero. Dividing by a negative number the direction is reversed, and the correct answer is $x>-3$. The check is a test number chosen inside and one outside the set found: if the inner number makes the inequality false, or the outer one makes it true, there is a mistake.

## [tit] Second mistake: multiplying by an unknown {#incognita}

The second piece of homework tackles $\dfrac{x+1}{x-2}>1$ by multiplying both sides by $x-2$: it obtains $x+1>x-2$, that is $1>-2$, always true, and concludes that the inequality holds for every $x$ different from 2. It is enough to try $x=0$: the left-hand side is $-\tfrac12$, which does not exceed 1. The mistake lies in multiplying by an expression of unknown sign: where $x-2$ is negative the direction had to be reversed. The safe method brings everything to the left and studies the sign of a single quotient:
$$\frac{x+1}{x-2}-1=\frac{3}{x-2}>0,$$
true only for $x>2$. The check is to remember that in fractional inequalities we never multiply by a denominator of unknown sign.

## [tit] Third mistake: squaring with a negative side {#quadrato}

The third piece of homework solves $\sqrt{x+3}>x-1$ by squaring at once: $x+3>x^2-2x+1$, that is $x^2-3x-2<0$, with solutions between $\tfrac{3-\sqrt{17}}2\approx-0.56$ and $\tfrac{3+\sqrt{17}}2\approx3.56$. Galeazzo tries $x=-2$, which is in the domain of the root and outside the interval found: $\sqrt1=1$ exceeds $-3$, so $-2$ is a forgotten solution.

Squaring preserves the order only among positive or zero numbers. For $x<1$ the right-hand side is negative, and the inequality is true over the whole domain, that is for $-3\le x<1$, because a root is positive or zero. For $x\ge1$ we can square, and we obtain $1\le x<\tfrac{3+\sqrt{17}}2$. Uniting, the solution is $\left[-3;\tfrac{3+\sqrt{17}}2\right)$. The check is to separate the cases according to the sign of the side without the root, before squaring.

## [tit] Fourth mistake: an absolute value less than a negative number {#assoluto}

The fourth piece of homework contains $|x-4|<-1$, expanded into $1<x-4<-1$, then into $5<x<3$, and left with the note “to be checked”. The chain is contradictory, and the reason lies before the calculation: an absolute value is positive or zero, so it cannot be less than $-1$. The inequality is impossible. The check is to look at the sign of the threshold before removing the absolute value.

## [tit] Fifth mistake: “and” in place of “or” {#unione}

The fifth piece of homework solves $x^2>9$ and writes “$x>3$ and $x<-3$”, concluding that there are no solutions. The two conditions cannot hold together, and the author has taken the intersection. Yet $x^2>9$ is true for $x=4$ and for $x=-4$: the solution is the union $(-\infty;-3)\cup(3;+\infty)$. A number greater than 3 or less than $-3$ is enough. The check is to try a number in each of the stretches, and to ask which conjunction really describes the set.

## [tit] Sixth mistake: the forbidden point included {#vietato}

The next piece of homework solves $\dfrac{x-1}{x+2}\ge0$ with a correct sign table, and writes the answer $(-\infty;-2]\cup[1;+\infty)$. The square bracket at $-2$ is wrong: at $-2$ the denominator is zero and the expression does not exist, so the point is excluded even though the requirement includes equality. The correct answer is $(-\infty;-2)\cup[1;+\infty)$. The check is to substitute every included end point into the starting inequality.

## [tit] Seventh mistake: the rounded end point {#arrotondato}

A last piece of homework concerns a concrete problem: how many 12-litre oxygen cylinders are needed to have at least 75 litres? The student writes $12n\ge75$, obtains $n\ge6.25$ and answers “6 cylinders”. Galeazzo checks: six cylinders give 72 litres, less than 75. The rounding went in the wrong direction. With $n$ an integer and $n\ge6.25$, the smallest integer allowed is 7, because 6 lies outside the half-line. The check is to substitute the integer chosen into the starting inequality.

Sveva points out that the direction of the rounding depends on the direction of the inequality: for a condition of the type $n\ge6.25$ we round up, for one of the type $n\le6.25$ we round down. In both cases the integer chosen must lie inside the real solution set, and substitution confirms it in a moment.

## Where the errors come from {#origine}

Sveva groups the seven mistakes. The first, the second and the third come from transformations that change the direction or the solution set: dividing by a negative number, multiplying by an expression of unknown sign, squaring with a negative side. The fourth ignores the sign of an absolute value. The fifth confuses intersection and union. The sixth treats a forbidden point as a zero, the seventh rounds in the wrong direction. All seven are discovered with the same tool: a carefully chosen test number, and the end points substituted one by one.

Galeazzo suggests turning the checks into a list to be written at the bottom of every piece of homework: direction checked at each division, domain written before the calculation, signs of the sides checked before every square, conjunctions read twice, end points substituted, test numbers inside and outside. Sveva hangs it on the classroom wall, next to the map of the colony.

## What remains {#bilancio}

Inequalities offer more occasions for mistakes than equations, because besides the values the direction, the signs and the conjunctions count. They also offer a richer check: every interval found can be tested with one number inside and one outside, and every end point with a substitution. On the platform of Moar, while the light of the star sinks behind the walls of the dome, Galeazzo suggests adding the check with test numbers to the last line of every piece of homework.

## Check questions {#controllo}

::: esercizio [blocco] Find the mistake [base]
A piece of homework solves $3-x\ge5$ by writing $x\ge-2$. Find the mistake with a test number and correct it.
>>> soluzione
With $x=0$, which belongs to the set written, we have $3\ge5$, false. Subtracting 3 we obtain $-x\ge2$, and multiplying by $-1$ the direction is reversed: $x\le-2$. Check with $x=-3$: $6\ge5$.
:::

::: esercizio [blocco] Union or intersection [base]
Solve $x^2\le16$ and $x^2\ge16$, stating in which case the solution is a union.
>>> soluzione
$x^2\le16$ is equivalent to $-4\le x\le4$, a single interval, that is an intersection of two conditions. $x^2\ge16$ is equivalent to $x\le-4$ or $x\ge4$, a union of two half-lines.
:::

::: esercizio [blocco] The forbidden end point [base]
Solve $\dfrac{x}{x-3}\le0$ and check the end points.
>>> soluzione
The numerator is zero at 0, the denominator at 3, excluded. The quotient is negative between 0 and 3 and zero at 0. The set is $[0;3)$: zero is included because the requirement includes equality, 3 is excluded because the expression does not exist.
:::
