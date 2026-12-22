---
id: m08
titolo: The calculations of the Vali outpost
sottotitolo: In the computer of an outpost abandoned after a swarm of meteoroids six analyses remain, with one mistake each; a distance between different quantities, a system with zero determinant, an optimum rounded beyond a constraint, a shield designed on the average case, a line used backwards and an interval that widens by itself
tipo: errore
livello: base
minuti: 30
luogo: sito:abbandonato
concetti: quantities, units and scales; determinant as an area factor; null space and solution set; linear programming and certificates; interval arithmetic and robust choices; least squares and orthogonal projection
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs “Numeri, unità e coordinate”, “L’area spiega il determinante”, “La forma dell’insieme delle soluzioni”, “Una regione costruita con semipiani”, “Tre misure, due parametri e una proiezione”, “Misure incerte e calcoli con intervalli” and “Una scelta che resiste all’incertezza”; the analyses are invented
---
## The analyses that remained {#analisi}

The Excubitorium Vali was abandoned fourteen years ago, when a swarm of meteoroids pierced two of its modules. With so thin an air small bodies reach the ground almost without slowing down, and repairing the outpost would have cost more than building a new one. The instruments have stayed in their places, covered by the fine dust of the cryovolcanoes. Lamberto Lucchesini recovered the main computer and found in it the analyses that the staff had prepared in the last months. Romilda Ferracuti has chosen six of them, each with a mistake, and sets them to the class of the colony {{colonia}}.

## First analysis: the nearest station {#unita}

To correct its own sensors, the outpost had to choose the “most similar” weather station as a reference. The analysis describes each place with a pair of numbers, temperature in degrees and pressure in pascals, and calculates the Euclidean distance between the pairs. The outpost measured $(-39;1690)$, station A $(-40;1700)$, station B $(-35;1688)$. The distances turn out to be about 10 from A and 4.5 from B, and the analysis chooses B.

Fosca Benvenuti asks in which unit the pressure is. In pascals the differences in pressure are large numbers and dominate the calculation; in bars, the pressure would be 0.0169, 0.0170 and 0.01688, its differences would become tiny, and the distance would depend almost only on the temperature: A is 1 away, B is 4 away, and the choice is reversed. A Euclidean distance between quantities of different types depends on the units chosen, and therefore on an arbitrary decision. Before comparing, a scale has to be stated for each quantity, for example by dividing each difference by the typical uncertainty of that measurement.

## Second analysis: a solution that was not unique {#singolare}

Two impact sensors, mounted on the same panel, measured combinations of two unknown quantities $x$ and $y$: the first read $x+2y=5$, the second $2x+4y=10$. The program printed the solution $x=1$, $y=2$, and the analysis used it as if it were the only one.

Fosca notes that the second equation is twice the first. The determinant of the matrix of the coefficients is $1\cdot4-2\cdot2=0$: the two rows are proportional, the parallelogram built on the columns is flattened. The solutions are infinite, all the pairs with $x=5-2y$, and they form a line: $(1;2)$ is only one of them, chosen by the program with an internal criterion. A zero determinant means that the two sensors measure the same thing, and to identify $x$ and $y$ an independent measurement is needed.

## Third analysis: the rounding that goes over {#arrotondamento}

To rebuild the shields the outpost had to produce two types of panels, in quantities $x$ and $y$, with two machines: $x+2y\le8$ hours on the first, $2x+y\le8$ on the second. The aim was the maximum total number of panels, $x+y$. The real optimum is at the vertex $(\tfrac83;\tfrac83)$, with $x+y=\tfrac{16}3\approx5.33$. The analysis rounds to the nearest whole number and orders 3 panels of each type.

With $x=y=3$ the first machine would have to work $3+6=9$ hours, beyond the 8 available. Panels are whole objects, and the real optimum has to be replaced by the best admissible integer point, which here is $(2;3)$ or $(3;2)$, with 5 panels. Rounding a real optimum may lead outside the admissible region; integer points have to be checked on the constraints, one by one.

## Fourth analysis: designing on the average case {#robusto}

The thickness of the new shields had been calculated to stop a meteoroid of fixed mass at a speed of 20 km/s, the average of the estimated interval, between 18 and 22 km/s. The energy of a moving body is proportional to the square of the speed, and at 22 km/s it is $(22/20)^2\approx1.21$ times that at 20 km/s.

The analysis guaranteed protection for at least one admissible speed, the average, while it should have guaranteed it for every admissible speed. Fosca recognises the exchange between “there exists” and “for every”. A shield that has to resist uncertainty should be designed on the most unfavourable case, 22 km/s, with an energy 21% greater than the one used.

## Fifth analysis: the line backwards {#retta}

For three impacts the analysis had recorded the depth of the crater $x$ and the diameter of the meteoroid $y$, in suitable units: $(1;1)$, $(2;3)$, $(3;2)$. With least squares, which minimise the vertical deviations of $y$, it had found the line $y=2+\tfrac12(x-2)$, and had then used it to obtain the diameter of the unknown meteoroids from the depth of their craters, inverting it when needed.

Romilda makes clear that the least squares of $y$ with respect to $x$ and those of $x$ with respect to $y$ give different lines. Minimising the horizontal deviations we obtain $x=2+\tfrac12(y-2)$, that is $y=2+2(x-2)$: slope 2 instead of $\tfrac12$. The line depends on which quantity is considered affected by error and on which one is to be predicted. To predict one quantity from the other we use the line that minimises the deviations of the quantity to be predicted.

## Sixth analysis: an interval that widens {#dipendenza}

The last analysis calculates the net mass of a sample of dust. The gross mass, sample plus container, had been calculated as the sum of two intervals, sample between 49 and 51 g and container between 19 and 21 g, and gave between 68 and 72 g. Then the analysis subtracts the container again, between 19 and 21 g, and obtains for the sample an interval between 47 and 53 g, wider than the one it started from.

Fosca finds the mistake: the container appears twice, added and subtracted, but it is the same object with the same mass, and the two contributions cancel exactly. The rules for intervals treat the two occurrences as independent quantities, and widen the result. Writing the expression with a single occurrence, $(s+c)-c=s$, the interval stays that of the sample, between 49 and 51 g.

## Where the errors come from {#origine}

Romilda groups the six mistakes. The first mixes different units in a distance. The second takes one solution for the only one without looking at the determinant. The third forgets that rounding must respect the constraints. The fourth exchanges “there exists” and “for every”. The fifth uses a model for a question different from the one for which it had been built. The sixth treats two occurrences of the same quantity as independent. Fosca observes that none of the calculations contained an arithmetical mistake: the six analyses all went wrong in connecting the numbers to the problem.

## Six questions before signing {#firma}

Lamberto proposes turning the six mistakes into questions to be asked before signing an analysis, and the class writes them on the board. In which units are the quantities compared expressed, and is the scale chosen stated? Does the system have a single solution, that is, is the determinant different from zero, or are the measurements redundant? Does the rounded result still respect all the constraints? Must the design work for one value of the interval or for all of them? Was the model built to predict precisely the quantity that is needed? Does the same quantity appear more than once in the expression?

Brunella Zanardelli notes that each question takes a few seconds, while each of the outpost’s mistakes could have cost weeks of work or an insufficient shield. Agenore Mancinelli asks for a seventh question to be added, valid for all analyses: who has checked the calculation, apart from the person who did it? Romilda accepts it and recalls that the staff of the outpost were four, and that the six analyses all bore the signature of one person alone. A second reader, who looks at the problem from outside, notices more easily a wrong connection between the numbers and the question.

## Check questions {#controllo}

::: esercizio A determinant to be checked [base]
Does the system $3x-y=4$, $-6x+2y=-8$ have a single solution? Work out the determinant and describe the solutions.
>>> soluzione
The determinant is $3\cdot2-(-1)(-6)=0$. The second equation is the first multiplied by $-2$: the solutions are infinite, $y=3x-4$.
:::

::: esercizio An admissible integer point [base]
With the constraints $x+2y\le8$ and $2x+y\le8$, check which of $(3;3)$, $(2;3)$ and $(3;2)$ are admissible.
>>> soluzione
$(3;3)$: $9>8$, excluded. $(2;3)$: $8\le8$ and $7\le8$, admissible. $(3;2)$: $7\le8$ and $8\le8$, admissible.
:::

::: esercizio The same quantity [base]
If $x$ lies in $[9.9;10.1]$, which interval do the rules give for $x-x$? What is the exact value?
>>> soluzione
The rules give $[9.9-10.1;\,10.1-9.9]=[-0.2;0.2]$. The exact value is 0, because the two occurrences are the same quantity.
:::
