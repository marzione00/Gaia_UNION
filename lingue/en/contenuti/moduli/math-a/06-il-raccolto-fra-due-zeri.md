---
id: m06
titolo: The harvest between two zeros
sottotitolo: In the greenhouses of the colony the harvest per square metre depends on the density of the plants: two zeros, the empty bench and the overcrowded one, are enough to estimate where the maximum of a second-degree model lies; a third-degree model moves the maximum, an inequality indicates the profitable densities and the final estimate of the harvest carries a margin with it
tipo: stima
livello: applica
minuti: 35
luogo: sito:serre
concetti: zeros of a polynomial; reconstructing a polynomial from its zeros; qualitative graph of a polynomial; polynomial inequalities; leading term and far behaviour
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraph “Multiplicity and change of sign”; chapter “Inequalities”, paragraph “Quadratics: factors, vertex and discriminant”; the models of the harvest are invented
---
## How many plants per square metre {#serre}

In the Domus vitreae Verri eight growers produce part of the food of {{colonia}}. At this distance the star gives a flux equal to {{flux|2}} times that on the Earth, and lamps with red and blue light make up for what is missing. The year of the planet has {{year|0}} Earth days, and the sowing calendar follows its seasons. For the new season the growers must decide the sowing density of a variety of legume: few plants leave light unused, too many shade one another and compete for water. Graziella Ingrassia proposes that the class estimate the best density and the expected harvest.

## Two zeros and a vertex {#vertice}

The growers know two things from past seasons. Without plants, obviously, the harvest is zero. With about 30 plants per square metre the benches become so dense that the plants grow spindly and produce almost nothing. The harvest per square metre $Y$, as a function of the density $n$, therefore has two zeros, 0 and 30, and the simplest model with those two zeros is a parabola:
$$Y(n)=c\,n\,(30-n).$$
Ilde Vaccari observes that the parabola is symmetric with respect to the vertical line through its vertex, and the two zeros are symmetric with respect to that line. The vertex therefore lies halfway between the zeros, at $n=15$. Without any calculation of a maximum, the two zeros give the best density according to the model.

To fix the constant we need a value. In a trial last year, with 10 plants per square metre, the harvest was 4.0 kg/m². So $c\cdot10\cdot20=4.0$, $c=0.02$, and the maximum is $Y(15)=0.02\cdot15\cdot15=4.5$ kg/m².

## The profitable densities {#convenienti}

The harvest repays the water and the energy of the lamps if it exceeds 3 kg/m². The condition is a second-degree inequality:
$$0.02\,n\,(30-n)\ge3\iff n^2-30n+150\le0.$$
The roots of the quadratic are $15\pm\sqrt{75}$, about 6.3 and 23.7. The polynomial $n^2-30n+150$, with positive leading coefficient, is negative between the roots: the profitable densities go from about 6 to about 24 plants per square metre. The interval is symmetric around 15, like the vertex.

## A third-degree model {#cubico}

Orsola Zanetti, who has called at the greenhouses to collect a load of panels, remembers that years before the growers of a greenhouse now closed used a different model, because the parabola gave too large a harvest at high densities. Their model had a third zero, at 60 plants, outside the useful interval:
$$Y_3(n)=k\,n\,(n-30)(n-60).$$
Between 0 and 30 the factors $n-30$ and $n-60$ are both negative, their product is positive, and with $k>0$ the harvest is positive; at 30 it vanishes. Between 30 and 60 the model would give a negative harvest, which makes no sense: the model is valid only between 0 and 30.

Ilde asks whether here too the maximum lies halfway, at 15. Graziella proposes tabulating $n(n-30)(n-60)$:

| $n$ | 10 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|
| $n(n-30)(n-60)$ | 10,000 | 10,368 | 10,387 | 10,304 | 10,125 |

The maximum lies near 13 plants, before the halfway point. The third zero, far to the right, unbalances the curve: the hump between 0 and 30 is steeper on the left and gentler on the right. With a third-degree polynomial the two zeros say between which values to look for the maximum, and its exact position requires one more calculation. With the same trial value, $Y_3(10)=4.0$, we obtain $k=4.0/10{,}000=0.0004$, and the maximum is about $0.0004\cdot10{,}387\approx4.2$ kg/m².

## A datum that distinguishes {#dato}

Ilde looks in the registers for a datum that the two models predict differently. Two seasons ago a bench was sown by mistake with 20 plants per square metre, and gave 3.4 kg/m². The parabola predicts $0.02\cdot20\cdot10=4.0$ kg/m², the third-degree model $0.0004\cdot20\cdot(-10)\cdot(-40)=3.2$ kg/m². The datum lies closer to the second. Graziella points out that a single bench, in a different season, remains a clue, because the harvest also varies with light, water and parasites. The clue, in any case, goes in the direction of caution, towards densities a little lower than 15.

## The estimate of the harvest {#stima}

The benches planted with the legume measure 600 m² in all. With the parabola and the density of 15 plants, the estimate is $600\cdot4.5=2700$ kg; with the third-degree model and 13 plants, $600\cdot4.2\approx2500$ kg. Graziella asks which of them to trust. Neither of the two models is proved: both pass through the same two zeros and through the same trial at 10 plants, and they differ where data are missing. The class writes to the council an estimate between 2400 and 2800 kg, with a density between 13 and 15 plants per square metre, and proposes sowing two trial benches with 13 and with 17 plants to distinguish the models at the end of the season.

Ilde notices a practical advantage: with both models, going down from 15 to 13 plants changes the harvest little, because near the maximum the curve is almost flat. The choice of the density is robust even if the model is uncertain, while the estimate of the total harvest is less so.

## The harvest of a long season {#stagione}

Graziella reminds the class that a season of this planet lasts much longer than a season on the Earth, because the year has almost two thousand days. The model of the harvest concerns a single sowing, and the growers make more than one in a year. With three sowings a year on the same 600 m² and a density of 14 plants, the annual harvest estimated with the parabola is about $3\cdot600\cdot0.02\cdot14\cdot16\approx8000$ kg, with the third-degree model about $3\cdot600\cdot0.0004\cdot14\cdot16\cdot46\approx7400$ kg. Ilde observes that the uncertainty is multiplied together with the harvest: the difference between the two models goes from about 200 kg per sowing to about 600 kg a year.

## What remains {#bilancio}

Two zeros and a value determine a parabola, and its vertex lies halfway between the zeros. A second-degree inequality, solved with the roots and the sign of the leading coefficient, indicates the interval in which the model exceeds a threshold. With a third-degree polynomial the maximum between two zeros does not lie halfway, and must be sought with a table or with a calculation. Different models that agree on the known data can differ elsewhere, and the estimate that comes from them must be given with an interval. The growers sow 14 plants per square metre, with two trial benches.

## Check questions {#controllo}

::: esercizio A parabola from its zeros [medio]
A harvest is zero at 0 and at 24 plants per square metre, and is 3.2 kg/m² at 8 plants. Write the parabolic model, find the best density and the maximum harvest.
>>> soluzione
$Y=c\,n(24-n)$; $c\cdot8\cdot16=3.2$ gives $c=0.025$. Maximum halfway between the zeros, $n=12$: $Y=0.025\cdot144=3.6$ kg/m².
:::

::: esercizio The threshold [medio]
With the model $Y=0.025\,n(24-n)$, for which densities does the harvest exceed 2.5 kg/m²?
>>> soluzione
$0.025\,n(24-n)\ge2.5\iff n^2-24n+100\le0$. Roots $12\pm\sqrt{44}$, about 5.4 and 18.6: densities between about 5 and 19 plants.
:::

::: esercizio The third zero closer [medio]
With the model $n(n-30)(n-40)$, calculate the values for $n=10$, 12 and 14 and indicate roughly where the maximum between 0 and 30 lies.
>>> soluzione
$10\cdot(-20)(-30)=6000$; $12\cdot(-18)(-28)=6048$; $14\cdot(-16)(-26)=5824$. The maximum lies near 11 or 12 plants: with the third zero closer, the hump moves even further to the left.
:::

::: esercizio The vertex from two zeros [medio]
A parabola has zeros 4 and 18 and is equal to 21 at its vertex. Write the polynomial.
>>> soluzione
Vertex halfway, at 11: $P(x)=c\,(x-4)(18-x)$, with $c\cdot7\cdot7=21$, $c=\tfrac37$. $P(x)=\tfrac37(x-4)(18-x)$.
:::
