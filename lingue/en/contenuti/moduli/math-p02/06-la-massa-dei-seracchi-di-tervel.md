---
id: m06
titolo: The mass of the Tervel seracs
sottotitolo: How much does a tower of ice measured by eye weigh? An estimate with intervals instead of numbers, the rules for adding and multiplying intervals, the widening that arises when the same quantity appears twice, the completion of the square that removes it and a safety distance chosen for the worst case
tipo: stima
livello: applica
minuti: 35
luogo: raro:seracchi
concetti: interval arithmetic and robust choices; quantities, units and scales; inequality of arithmetic and geometric means
fonti: Matematica di base, course book, advanced topic P02 “Vettori, matrici, dati e vincoli”, paragraphs “Misure incerte e calcoli con intervalli” and “Una scelta che resiste all’incertezza”, and problems AV-P02.07 and AV-P02.08; for the density of compact ice, about 917 kg/m³, the tables of physics; the measurements of the seracs are invented estimates
---
## Towers of ice {#torri}

At the Scopuli Tervel the glacier, going down over a step in the rock, splits into seven towers, the highest of which reaches 17 m. The blue colour comes from the ice itself: in a thickness of a few metres water retains a little of the red, and the light that comes out is mostly blue. At {{Tc|0}} °C the glacier advances very slowly, deforming like a very dense fluid, and over the years some towers fall and others form. Agenore Mancinelli, the head of the ice mine of the colony {{colonia}}, wants to know how much the highest serac weighs, to decide whether it is worth extracting and at what distance to keep the work site.

Nobody can measure a serac with a tape. Fosca Benvenuti and her classmates estimate it from afar, with a rangefinder and a few photographs, and Romilda Ferracuti asks them to write every measurement as an interval that certainly contains the true value.

## Measurements as intervals {#intervalli}

The height is between 16 and 18 m, the width between 8 and 10 m, the thickness between 6 and 8 m. The serac is irregular, and the class approximates it with a block, knowing that this is another source of uncertainty. For the density Lamberto Lucchesini suggests starting from compact ice, about 917 kg/m³, and going down to 900 to take account of a few bubbles and a few cracks: the density lies between 900 and 920 kg/m³.

Romilda explains that an interval is silent about which value is more probable, and says only that the true value lies in there. Calculations with intervals must therefore give intervals that contain all the possible results.

## Adding and multiplying intervals {#regole}

If $x$ lies in $[a;b]$ and $y$ in $[c;d]$, the sum $x+y$ lies in $[a+c;b+d]$: the smallest possible result is obtained by adding the two lower ends, the largest by adding the upper ones. The difference $x-y$ lies instead in $[a-d;b-c]$, because the smallest result comes from the smallest $x$ minus the largest $y$. For the product, if all the numbers are positive, the interval goes from the product of the lower ends to that of the upper ones.

The volume of the block therefore lies between $16\cdot8\cdot6=768$ m³ and $18\cdot10\cdot8=1440$ m³, the mass between $768\cdot900\approx6.9\cdot10^5$ kg and $1440\cdot920\approx1.32\cdot10^6$ kg. The serac weighs between seven hundred and one thousand three hundred tonnes. Fosca notes that the interval is wide: the largest value is almost twice the smallest, although each single measurement was uncertain by only 10–15%. In a product relative uncertainties add up, and three uncertain measurements widen the result a great deal.

When the signs may change, the rule for the product requires more attention. Romilda proposes an example: a change of temperature between $-2$ and $3$ degrees, multiplied by a coefficient between 4 and 5. The four products of the ends are $-8$, $-10$, $12$ and $15$, and the interval of the product goes from the smallest to the largest: $[-10;15]$. With one of the two factors fixed, the product varies linearly with the other, and its extreme values are at the ends of the interval: it is therefore enough to check the four vertices.

Lamberto adds another source of uncertainty: the serac is not a block. Its walls are irregular, and the true volume lies between half and the whole of the volume of the block that contains it. Multiplying by a shape factor between 0.5 and 1, the mass becomes an interval between about 345 and 1320 tonnes. Fosca observes that this uncertainty weighs more than all the measurements with the rangefinder, and that measuring the height better would be of little use as long as the shape stays so uncertain. To narrow the interval it is best to photograph the serac from several sides and reconstruct its profile.

## When a quantity appears twice {#dipendenza}

For the base of the excavation Agenore wants a rectangle with a perimeter of 20 m, already fixed by the barriers available. One side measures $x$, between 4 and 6 m, and the other $10-x$. The area is $x\,(10-x)$. Fosca applies the rules: $x$ lies in $[4;6]$, $10-x$ too, and the product lies in $[16;36]$.

Romilda asks for a check with a few values: with $x=4$ the area is 24, with $x=5$ it is 25, with $x=6$ again 24. No value comes close to 16 or to 36. Fosca’s interval contains the true values, but it is much wider than necessary. The reason is that the rules treat $x$ and $10-x$ as two independent quantities, while they are linked: when one side is the smallest possible, the other is the largest. The rules also consider impossible combinations, such as both sides of 4 m.

The cure is to rewrite the expression so that $x$ appears only once. Completing the square, $x\,(10-x)=25-(x-5)^2$. With $x$ in $[4;6]$, $x-5$ lies in $[-1;1]$, its square in $[0;1]$, and the area in $[24;25]$: the exact interval. Fosca recognises the inequality between the means: for a fixed perimeter, the maximum area is obtained with the square with sides of 5 m. Romilda draws from it the practical rule: before calculating with intervals, it is best to write the expression with the smallest possible number of repetitions of the same quantity.

## A distance for the worst case {#sicurezza}

The distance of the work site remains. If the serac collapsed, the blocks could reach a distance comparable with its height. Agenore wants a rule that is safe for any admissible height, and Romilda stresses the difference between two requests. Asking that the distance should exceed the height for every value of the interval means using the upper end, 18 m. Asking that it should exceed it for at least one admissible value would mean being content with 16 m, and leaving the work site exposed if the serac were higher. A choice that has to resist uncertainty is compared with the most unfavourable case.

Agenore fixes the distance at 25 m, with a further margin for the blocks that roll, and writes in the plan of the site both the rule and the number from which it derives. As for the extraction, seven hundred tonnes of ice are already enough to justify the work: even the lower end of the interval is enough for the decision, and a more precise measurement would change it little.

## What remains {#bilancio}

An uncertain measurement is written as an interval that certainly contains the true value. The sum of intervals is calculated from the corresponding ends, the difference by crossing them, the product by checking the four products of the ends. In products relative uncertainties add up. When the same quantity appears several times, the rules give too wide an interval, and rewriting the expression with a single occurrence, for example by completing the square, narrows it. A robust decision respects the constraint for every admissible value, that is in the worst case. The serac weighs between seven hundred and one thousand three hundred tonnes, and the work site is 25 m away.

## Check questions {#controllo}

::: esercizio The smallest serac [medio]
A serac has a height between 10 and 11 m, a width between 5 and 6 m and a thickness between 4 and 5 m. Between which values does its volume lie? And its mass, with a density between 900 and 920 kg/m³?
>>> soluzione
Volume between $10\cdot5\cdot4=200$ and $11\cdot6\cdot5=330$ m³. Mass between $1.8\cdot10^5$ and about $3.04\cdot10^5$ kg.
:::

::: esercizio A product with signs [medio]
Work out the interval of the product $xy$ with $x$ in $[-3;1]$ and $y$ in $[2;4]$.
>>> soluzione
The products of the ends are $-6$, $-12$, $2$, $4$: the interval is $[-12;4]$.
:::

::: esercizio The same quantity twice [medio]
For $x$ in $[1;2]$, work out $x^2-3x+2$ with the rules for intervals, applied separately to $x^2$ and to $3x$, and compare with the exact interval obtained from the form $(x-\tfrac32)^2-\tfrac14$.
>>> soluzione
With the rules: $x^2$ in $[1;4]$, $3x$ in $[3;6]$, so $[1-6+2;\,4-3+2]=[-3;3]$. With the square: $x-\tfrac32$ in $[-\tfrac12;\tfrac12]$, the square in $[0;\tfrac14]$, the expression in $[-\tfrac14;0]$.
:::
