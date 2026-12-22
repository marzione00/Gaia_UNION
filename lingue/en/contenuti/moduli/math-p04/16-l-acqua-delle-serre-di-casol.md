---
id: m16
titolo: The water of the Domus vitreae Casol
sottotitolo: A common decision on the colony’s water reserve; the difference between a rate of consumption and an accumulated quantity, a fall that slows without stopping, a deadline calculated with an integral, the seasons that balance out over a year and the way of presenting the data so that everyone can decide
tipo: societa
livello: base
minuti: 35
luogo: sito:serre
concetti: fundamental theorem of calculus; Riemann sums and integral; second derivative and convexity; derivative as linear approximation
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs “Il teorema fondamentale e le primitive”, “Rettangoli, sezioni e integrale di Riemann” and “Dalla pendenza locale a un controllo su un intervallo”; the water reserve and the decisions of the council are invented
---
## A reserve that is falling {#riserva}

In the Domus vitreae Casol four growers produce food for the colony {{colonia}}. The light of the orange star is abundant, more than six times what the Earth receives from the Sun, and the greenhouses follow seasons of their own, because a year lasts only {{year|0}} Earth days. Water, instead, is scarce: the colony obtains it from the air with the atmospheric processors and keeps it in a common reserve. Two greenhouses, in past years, were abandoned after a parasitic fungus had destroyed the crops, and there too the water had to come from the colony. Now the council has to decide how to share out the water, and Gilberta Mazzocchi proposes that the class prepare the data for the assembly.

Tarcisio Pignatelli, who looks after the processors, supplies the numbers. The reserve contains 1200 m³. The processors produce on average 20 m³ a day, and the colony, greenhouses included, consumes 35. Below 300 m³ emergency rationing comes into force.

## A rate and a quantity {#velocita}

Gilberta writes two different quantities on the board. The first is the amount of water in the reserve, $L(t)$, in cubic metres. The second is the rate at which it changes, $L'(t)$, in cubic metres per day: production minus consumption, today $20-35=-15$. By the fundamental theorem of calculus the amount at a future instant is today’s amount plus the integral of the rate:
$$L(t)=L(0)+\int_0^t\bigl(\text{production}-\text{consumption}\bigr)\,ds.$$
With a constant rate of $-15$ m³ a day, the reserve loses 900 m³, and arrives at the threshold of 300 m³, in 60 days.

Ninfa Bellagamba observes that in the colony’s discussions the two quantities are often confused. “Consumption has decreased” speaks of the rate; “the reserve has increased” speaks of the amount. One sentence may be true while the other is false.

## A fall that slows {#rallenta}

The council approves a first saving: the greenhouses reduce irrigation, and consumption falls from 35 to 28 m³ a day. The next day, a poster in the common room announces: “The water problem is solved, the fall has almost halved”. Gilberta asks the class to check. The rate has gone from $-15$ to $-8$ m³ a day: the fall has indeed almost halved, but the reserve goes on falling. The threshold of 300 m³ is now reached in $900/8\approx112$ days instead of 60. The saving has gained time, and the problem remains.

Ninfa draws the graph of the reserve: a curve that falls, first steeply and then less steeply. Whoever looks at the graph in a hurry sees the curve “turning upwards” and thinks that the reserve is rising again. Gilberta explains the difference between the first derivative and the second derivative. The curve is convex, because the rate of descent decreases, that is the second derivative is positive; but the first derivative stays negative, and as long as it is negative the reserve falls. For the reserve to stop falling consumption has to be no greater than production, 20 m³ a day.

Gilberta also gives a warning about the third graph, that of the days to the threshold. That number is obtained by extending the reserve in a straight line with today’s rate: it is a tangent, and like every tangent it is good near the present and less and less so far away. If consumption changes, or production follows the seasons, the deadline moves. Ninfa proposes recalculating it every week and showing it together with a band that takes account of the possible variations, because a single date, written large on a poster, would give an idea of precision that the data do not have.

## The seasons {#stagioni}

Tarcisio adds a detail. The production of the processors varies with the humidity of the air, which follows the planet’s seasons. On average it is 20 m³ a day, but it oscillates between 14 and 26 over a year of {{year|0}} days. Ninfa asks whether the seasons change the balance. Gilberta answers with an integral: the oscillation around the mean, added up over a whole year, gives zero, because the days above the mean exactly compensate those below. Over a year only the means count.

The seasons do count for the minimum, however. If consumption were exactly equal to mean production, the reserve would oscillate during the year: in the dry periods it would fall, in the humid ones it would rise again. With an oscillation of production of 6 m³ a day around the mean, the reserve would oscillate by about 90 m³ between its maximum and its minimum. Tarcisio concludes that the emergency threshold should be compared with the seasonal minimum, lower than the mean value.

## Data for deciding together {#assemblea}

The class prepares three graphs for the assembly: the amount of water in the reserve, the rate at which it changes, and the number of days left to the threshold if the rate stayed as it is now. Gilberta insists that every graph give its units, cubic metres or cubic metres per day, because confusion almost always starts from there.

At the assembly the growers of the various greenhouses discuss how to share the water. The Domus vitreae Casol, with four growers, produce less food than the larger greenhouses, but they grow the varieties that best resist drought. One grower proposes sharing the water in proportion to the food produced; another proposes protecting the crops that would be lost for ever if irrigation were interrupted. Ninfa observes that the choice between these proposals belongs to the assembly, while mathematics says precisely how much time each leaves before the threshold: with a consumption of 24 m³ a day the reserve loses 4 m³ a day and arrives at the threshold in 225 days, with 20 m³ a day it stays stable.

The council decides to bring consumption down to 22 m³ a day, with a reduction spread among all the sectors of the colony, and to install a new processor that will add 3 m³ a day within an Earth year. Tarcisio calculates that with these numbers the reserve will start growing again, by about 1 m³ a day, when the processor is in operation.

## What remains {#bilancio}

An accumulated quantity and its rate of change are different quantities, with different units, linked by the fundamental theorem: the future amount is the present one plus the integral of the rate. A fall that slows is still a fall as long as the rate is negative, even if the graph is convex. Seasonal oscillations balance out over a whole year, and count for the minima. Presenting amount, rate and times to the threshold separately, with their units, allows a community to discuss its choices on a common basis, leaving to people the decision about what to protect.

## Check questions {#controllo}

::: esercizio The deadline [base]
With 1200 m³ in the reserve, a production of 20 m³ a day and a consumption of 30 m³ a day, after how many days is the threshold of 300 m³ reached?
>>> soluzione
The reserve loses 10 m³ a day; to lose 900 m³ it takes 90 days.
:::

::: esercizio True or false [base]
Consumption goes from 30 to 25 m³ a day with a production of 20. Assess the sentences “consumption has decreased” and “the reserve is growing”.
>>> soluzione
The first is true: the rate of consumption has fallen. The second is false: the reserve goes on losing 5 m³ a day, more slowly than before.
:::

::: esercizio The new processor [medio]
With a consumption of 22 m³ a day and a mean production of 20, the new processor comes into operation after 200 days and adds 3 m³ a day. What is the reserve after 300 days, starting from 1200 m³?
>>> soluzione
In the first 200 days the reserve loses $2\cdot200=400$ m³, and falls to 800. In the following 100 days it gains $1\cdot100=100$ m³: after 300 days it contains 900 m³.
:::
