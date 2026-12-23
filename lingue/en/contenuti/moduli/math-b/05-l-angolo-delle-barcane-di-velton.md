---
id: m05
titolo: The angle of the Velton barchans
sottotitolo: At the foot of four crescent-shaped dunes, the class finds the angle of repose of the sand by tilting a board and halving at every trial the interval of the possible angles; bisection gives an ever narrower interval, until the variability of the sand and the precision of the protractor say that going on no longer makes sense
tipo: laboratorio
livello: applica
minuti: 40
luogo: raro:barcane
concetti: bisection method; interval containing the root; maximum error of the midpoint; stopping criterion; number of steps needed; sign computed with rounded values
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraphs “Bisection: an interval that certifies the answer” and “From the exact solution to the controlled error”; the trials with the board are invented
---
## The dunes and their steep side {#dune}

The Arenae Velton are four crescent-shaped dunes, from 2.9 to 8.8 m high, with their horns turned towards the south: the prevailing wind blows from the north. The side exposed to the wind is gentle, the opposite one is steep, close to the angle of repose of the sand, the maximum inclination at which a heap of dry sand stays still. Baldassarre Spadoni wants to know that angle for the sand of these dunes, because on it depends the stability of the slopes on which the colony {{colonia}} is planning a road. Nerina Orlandini proposes that the class measure it with a board, a protractor and a method already known.

## The trial and its answer {#prova}

On the board, a metre long and covered with a thin layer of glued sand so that the bottom is as rough as the dune, the class pours a small heap of sand from the crest. Then it tilts the board to a fixed angle, locks it, and observes: the sand slides or stays still. Every trial gives a yes-or-no answer, like the sign of a function. If the sand stays still at a certain angle, it will stay still at every smaller angle too; if it slides, it will slide at every larger angle. There is therefore a threshold angle, and only one, that separates the two answers: it is the root to be sought.

Iacopo Testoni observes that the situation has the same hypotheses as bisection: an answer that changes only once going from one end of the interval to the other, and the possibility of making a trial at any point.

## The search by halves {#bisezione}

The class starts from the interval $[20°;45°]$: at $20°$ the sand stays still, at $45°$ it slides. The first trial is made halfway, at $32.5°$.

| Trial | Angle | Result | Interval kept |
|---|---|---|---|
| 1 | $32.5°$ | still | $[32.5°;\,45°]$ |
| 2 | $38.75°$ | slides | $[32.5°;\,38.75°]$ |
| 3 | $35.6°$ | slides | $[32.5°;\,35.6°]$ |
| 4 | $34.1°$ | slides | $[32.5°;\,34.1°]$ |
| 5 | $33.3°$ | still | $[33.3°;\,34.1°]$ |
| 6 | $33.7°$ | slides | $[33.3°;\,33.7°]$ |

After six trials the interval is about $0.4°$ long, and its midpoint, $33.5°$, is at most $0.2°$ away from the threshold. The bisection formula predicted it: from an interval $25°$ long, after six halvings the length is $\tfrac{25}{64}\approx0.39°$.

## How many trials it makes sense to make {#quante}

Iacopo would like to go on to the tenth of a degree: $\tfrac{25}{2^{n+1}}\le0.1$ would be needed, that is, $2^{n+1}\ge250$, seven trials in all, one more. Nerina first proposes a check: repeating the trial at $33.5°$ five times, with sand taken from the crest each time. The sand slides three times and stays still twice. Near the threshold the answer becomes unreliable, because it depends on how the grains have arranged themselves, on how the sand has been poured, on small vibrations.

In numerical bisection the same happens when the value of $f$ at the midpoint is so small that rounding errors make its sign uncertain. Going on halving, in those conditions, produces ever narrower intervals that may no longer contain the threshold. The stopping criterion, then, takes into account the desired precision and also how reliable every single answer is.

## The variability of the sand {#variabilita}

To understand how much the threshold varies, the class repeats the whole search with sand taken at the foot of the highest dune and with sand from the lowest dune. The two new searches stop at $33.1°$ and at $34.0°$. The threshold of the Velton sand therefore lies around $33.5°$, with a variability of about half a degree from one sample to another, larger than the error of $0.2°$ of a single search. The protractor, moreover, is read to the half degree. Nerina concludes that seven trials would have given a result as useful as six, because the precision of the method had already exceeded that of the data.

Baldassarre compares the result with the steep side of the highest dune, measured with a clinometer: $33°$. The leeward side of a barchan lies precisely at the angle of repose, because the sand that the wind carries over the crest accumulates there until it avalanches.

## Two thresholds {#due-soglie}

Baldassarre adds a warning about the way of making the trials. For granular materials two angles are distinguished: the one at which a still slope begins to avalanche and the one at which an avalanche already under way stops, lower by a few degrees. Between the two the sand may stay still or flow, depending on what happened before. In the class’s trials the board starts horizontal and is tilted to the chosen angle, so the threshold found is the first, the angle at which still sand begins to move. The side of the dune, where the sand arrives by avalanching, settles instead close to the second, and this might explain part of the difference between the 33° of the dune and the 33.5° of the trials.

Iacopo draws from it a consequence for the method. Bisection presupposes that the answer at a point is always the same, however we get there. If in some trials the board were tilted starting from horizontal and in others brought back from a steeper angle, the same inclination might give different answers, and the search would mix two thresholds. The protocol must be fixed before beginning, just as the function must be defined before calculating its signs.

## Gravity counts for little {#gravita}

Iacopo asks whether on this planet, with a gravity {{gRel|2}} times that of the Earth, the angle is different. To a first approximation no: the angle of repose depends on the ratio of the force that pushes a grain down the slope to that which holds it still by friction, and gravity appears in both in the same way. Experiments on reduced-gravity flights indicate that, with a gravity much lower than that of the Earth, the angle tends to grow, because of the cohesion forces between the grains, which count for more when the weight is smaller; with a gravity close to that of the Earth, as here, the difference is small. With such thin air, moreover, the air resistance on the rolling grains is negligible.

## What remains {#bilancio}

A physical threshold, at which a yes-or-no answer changes only once, is found with bisection like a root: every trial halves the interval, and after $n$ trials from an interval of length $L$ the error is at most $L/2^{n+1}$. When the answers near the threshold become uncertain, like signs calculated with few digits, going on halving does not improve the result. The useful precision is decided by the variability of the data and by the measuring instruments, even before the number of steps that could be made. The Velton sand has an angle of repose of about $33.5°$, and the road will be designed with slopes below $30°$.

## Check questions {#controllo}

::: esercizio Trials for a quarter of a degree [medio]
How many trials are needed, starting from $[20°;45°]$, to have an error of the midpoint not greater than $0.25°$?
>>> soluzione
$25/2^{n+1}\le0.25$, that is, $2^{n+1}\ge100$: $n+1=7$, $n=6$ trials.
:::

::: esercizio Another sand [medio]
For a finer sand, the first three trials from $[20°;40°]$ give: at $30°$ still, at $35°$ slides, at $32.5°$ still. What is the interval kept and the error of its midpoint?
>>> soluzione
$[32.5°;35°]$, $2.5°$ long. Midpoint $33.75°$, error at most $1.25°$.
:::

::: esercizio A wrong answer [medio]
In the laboratory table, if at trial 3 the sand had by chance stayed still, which interval would have been kept? What would have happened to the later trials?
>>> soluzione
$[35.6°;38.75°]$, which does not contain the threshold. All the later trials would have given “slides”, and the interval would have narrowed towards $35.6°$, without ever including the true value, $33.5°$ or so.
:::
