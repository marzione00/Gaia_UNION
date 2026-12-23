---
id: m16
titolo: A repeater in place of the Liver lighthouse
sottotitolo: In front of the ruins of an old radio lighthouse, the colony discusses where to install a repeater for the inhabited places of the valley; three criteria that give three different positions, the median, the mean and the centre of the interval, the range constraint that cuts the possible choices and the question of which distance should count most
tipo: societa
livello: base
minuti: 30
luogo: sito:faro
concetti: median and mean as optimal choices; norms and distances; feasible regions and convexity; quantities, units and scales
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs “Tre modi di misurare lo stesso spostamento”, “Una sede centrale: mediana oppure media” and “Il segmento che rimane dentro”; the positions and the range of the repeater are invented
---
## The ruins of the lighthouse {#faro}

The Pharus Liver guided the ships of the first expedition towards the place where the colony {{colonia}} would rise. It collapsed six years ago: the colony had switched on its own lighthouse, and nobody has repaired it since. From its base to the colony there are 1.5 km, which radio waves cover in about five millionths of a second. Now the council of the colony has to decide where to install a radio repeater that connects the inhabited places of the valley, and someone proposes using precisely the foundations of the old lighthouse. Romilda Ferracuti brings the discussion to class, with a small map.

## The places to be connected {#luoghi}

To simplify, the class arranges the places along the main road of the valley, measuring the distance from the colony in kilometres: the colony at 0, the greenhouses at 0.4, the ice mine at 1.3, the meteorite outpost at 1.7 and the weather station at 6.0. Fosca Benvenuti checks that all the positions are in the same unit and measured from the same point, and observes that the foundations of the lighthouse would be at 1.5 km.

Romilda asks: where is it best to put the repeater? The class soon discovers that the question is incomplete. Best according to which criterion?

## Three criteria, three positions {#criteri}

The first criterion minimises the sum of the distances from the repeater to all the places, for example because every link costs in proportion to its length. As for the place for the tools in the greenhouses, the best position is the median, the central value of the ordered data: 1.3 km, at the mine. The sum of the distances is $1.3+0.9+0+0.4+4.7=7.3$ km.

The second criterion minimises the sum of the squares of the distances, because the quality of the signal worsens faster than the distance grows. The best position is the mean of the positions, $(0+0.4+1.3+1.7+6.0)/5=1.88$ km. The distant station attracts it towards itself more than it attracts the median.

The third criterion minimises the distance from the farthest place, that is the worst of the distances, so that no place is left too isolated. The best position is the centre of the interval occupied by the places, $(0+6.0)/2=3.0$ km, where the maximum distance is 3 km, for the colony and for the station.

Fosca recognises the three norms of the chapter on the greenhouses: the sum of the absolute values, the sum of the squares and the maximum. Each answers a different question, and none is wrong. The choice of the criterion comes before the mathematics, and the mathematics says only which position corresponds to each criterion.

## The range constraint {#portata}

Lamberto Lucchesini adds a piece of technical information: the repeater that the colony owns has a range of 3.5 km. Every place must be within 3.5 km, and each of these conditions selects an interval of admissible positions. For the colony, the repeater must be between $-3.5$ and $3.5$; for the station, between 2.5 and 9.5. The intersection of all the intervals, like the intersection of the half-planes in the greenhouses, is in its turn an interval, a convex one: between 2.5 and 3.5 km.

The lighthouse proposal, at 1.5 km, falls outside: it is 4.5 km from the station, beyond the range. The median and the mean are outside too. Within the admissible interval, the sum of the distances decreases as we approach the median, so the best position for the first criterion becomes the nearer end, 2.5 km, with a sum of $2.5+2.1+1.2+0.8+3.5=10.1$ km. The centre of the interval, 3 km, is still admissible.

Romilda recalls that the class put the places on a line for simplicity. On the real map the places are scattered in the plane, and the three criteria stay the same. The mean becomes the centroid of the positions, easy to calculate. The centre of the worst distance becomes the centre of the smallest circle that contains all the places. The point that minimises the sum of the distances, instead, lacks a simple formula and is found with approximate procedures. The choice of the criterion, Fosca observes, also decides how difficult the calculation will be.

## If the station were further away {#sensibilita}

Agenore asks what would happen if the weather station were moved further down the valley, to 7.0 km. The median would stay at 1.3 km, because it depends only on the order of the places, and the station would still be the last. The mean would rise by 0.2 km, to 2.08 km. The centre of the interval would move to 3.5 km. The range constraint would change more: the station would require a position beyond 3.5 km, the colony a position within 3.5 km, and the intersection would be reduced to a single point, 3.5 km, without any margin.

Fosca tries with the station at 7.5 km. The conditions become “at least 4.0” and “at most 3.5”, and the intersection is empty: no position satisfies all the constraints. Romilda observes that the admissible region may shrink until it disappears, and that in that case no criterion of preference can help. A more powerful repeater or a second repeater is needed, and the question changes its nature. Lamberto concludes that it is best to work this out too: the maximum distance of the station for which the present repeater is still enough is 7.0 km, twice the range.

## Which distance counts most {#chi}

The discussion in class becomes lively. Fosca observes that the station is automatic and nobody lives there, while almost the whole population lives in the colony: perhaps the distances should be weighted with the number of people. With weights equal to the people, the weighted median would fall in the colony itself, and the station would be left out of range. Agenore Mancinelli, who uses the station’s data to decide when the miners can work in the open, recalls that on the station depends the safety of people who do not live there.

Romilda proposes distinguishing two types of requests. Some are constraints: every place must be connected, and the range translates this into an interval. Others are preferences among the admissible positions: the sum of the distances, the people served, the worst distance. The constraints are decided first, because they guarantee what the community considers essential; the preferences choose among what is left. Fosca notes that, in this case, the constraints leave an interval of a single kilometre, and that the discussion about preferences by now concerns a few hundred metres.

## The decision {#decisione}

The council of the colony chooses the position at 3 km, at the centre of the admissible interval. It is less advantageous for the sum of the distances, and in exchange it leaves all the places a margin of at least 0.5 km from the maximum range, useful if the repeater lost power as it aged. The foundations of the Liver lighthouse stay where they are. Romilda asks the class to write the reason for the choice in one sentence, and Fosca writes: “We first chose who had to be connected, then how much margin to leave”.

## What remains {#bilancio}

Where to put a shared service depends on the criterion: the median minimises the sum of the distances, the mean the sum of the squares, the centre of the interval the worst distance. Each criterion corresponds to a norm and to a different idea of what counts. Constraints, such as a maximum range, cut the set of the admissible positions, which stays convex, and the best choice is looked for within it. Weighting the distances with people, with services or with safety is a decision of the community, which mathematics makes explicit and comparable.

## Check questions {#controllo}

::: esercizio Without the station [base]
If only the four places at 0, 0.4, 1.3 and 1.7 km were connected, which positions would the three criteria give?
>>> soluzione
The median is any point between 0.4 and 1.3 km, the mean is $3.4/4=0.85$ km, the centre of the interval is 0.85 km.
:::

::: esercizio The shorter range [base]
With a range of 2.9 km and the five places of the module, is there an admissible position? Use the intersection of the intervals.
>>> soluzione
The colony requires a position up to 2.9 km, the station from 3.1 km onwards: the intersection is empty. No position connects all the places with a single repeater.
:::

::: esercizio The sum of the distances at the lighthouse [base]
Work out the sum of the distances from the five places to the position of the lighthouse, at 1.5 km, and compare it with that of the median.
>>> soluzione
$1.5+1.1+0.2+0.2+4.5=7.5$ km, just more than the 7.3 km of the median; but the station, at 4.5 km, is left out of range.
:::
