---
id: m12
titolo: The last years of the Fodina Rine
sottotitolo: [sottotitolo] Eight years of output from an ice mine now closed; a linear model and one of the second degree, each with its own inequality, say until when the extraction covered the costs, and the requirement of a whole year turns an interval into a number
tipo: dati
livello: applica
minuti: 35
luogo: sito:miniera-abbandonata
concetti: linear inequalities; quadratic inequalities; discrete quantities and integer solutions; sign of the quadratic and discriminant; intervals, intersection and union
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “Quadratics: factors, vertex and discriminant” and “Geometric constraints and discrete quantities”; the data are invented, reconstructed for the lesson
---
## [tit] The closed mine {#miniera}

The Fodina Rine was abandoned thirty-two years ago, when the vein of water ice ran out. Taking the ice into orbit required reaching the planet’s escape velocity, {{vesc|1}} km/s, and the mine sold only to the colony; when output fell, the cost exceeded the value of the load. In the yard there are still empty tanks, stacked containers and excavators that have been idle for three decades.

Fiammetta Folengo has found in the archive of {{colonia}} the production register of the last eight years of activity, and takes it to Galeazzo Malaspina for an exercise. The mine covered its costs if it extracted at least 280 tonnes of ice a year, between wages, energy and rover maintenance. Galeazzo has to understand until which year the mine stayed at break-even, and whether the closure could have been foreseen.

## The data {#dati}

The table gives the year of activity $n$, counted from the beginning of the period recorded, and the output $E$ in tonnes, with an uncertainty of about 10 tonnes.

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| $E$ (t) | 520 | 495 | 470 | 430 | 405 | 370 | 340 | 300 |

Output falls every year. The differences between successive years are $-25$, $-25$, $-40$, $-25$, $-35$, $-30$, $-40$: irregular, with a tendency to grow in absolute value towards the end.

## [tit] A linear model {#lineare}

The simplest model is a straight line through the first and the last point. The slope is $(300-520)/7\approx-31.4$ tonnes a year, and the model is
$$E(n)\approx520-31.4\,(n-1).$$
The break-even condition is $E(n)\ge280$:
$$520-31.4\,(n-1)\ge280,\qquad31.4\,(n-1)\le240,\qquad n\le1+\frac{240}{31.4}\approx8.64.$$
Among the real numbers the solution set is $n\le8.64$; but $n$ counts whole years, and the accounts are drawn up at the end of the year. The mine was at break-even up to and including year 8, and according to the model it would have fallen below the threshold in year 9.

The residuals between the data and the line, at the inner points, are all positive: from 4 to 13 tonnes. The data lie above the line, which touches them only at the ends. It is a sign that the decline speeds up towards the end, instead of proceeding uniformly, and that a straight line describes the tendency and neglects the shape.

## [tit] A model of the second degree {#parabola}

Galeazzo then tries a parabola through three points, years 1, 5 and 8. Solving the system of the coefficients he obtains
$$E(n)\approx544.3-23.39\,n-0.893\,n^2.$$
The residuals at the other five points are now of a few tonnes, with different signs, all within the uncertainty of the measurements: the parabola describes the data better than the line. The break-even condition becomes a quadratic inequality:
$$544.3-23.39\,n-0.893\,n^2\ge280,\qquad\text{that is}\qquad0.893\,n^2+23.39\,n-264.3\le0.$$
The coefficient of $n^2$ is positive, and the trinomial is negative or zero between its roots. The discriminant is positive, and the quadratic formula gives the roots $n\approx-34.7$ and $n\approx8.52$. The solution set among the reals is the interval $[-34.7;8.52]$; intersected with the domain of the problem, the years from 1 onwards, and with the requirement of whole numbers, it gives $n\in\{1,2,\dots,8\}$.

The negative root has no meaning for the mine, because it corresponds to a time long before the opening, where the parabola, extended backwards, goes below the threshold again. The model holds only over the interval of the data and a little beyond.

## [tit] Two models, one conclusion {#confronto}

The two models give different end points, 8.64 and 8.52, but the same whole answer: the last year at break-even is the eighth. The conclusion also withstands the uncertainty of the measurements. If we ask, for prudence, that the linear model should exceed the threshold by at least 10 tonnes, $E(n)-10\ge280$, the limit falls to about 8.32: still the eighth year. Galeazzo remarks that the requirement of whole numbers makes the answer robust: small changes in the real end point do not move the integer.

Fiammetta confirms that the mine closed during the ninth year, when the output of the first months showed that break-even had been lost. The closure could already have been foreseen at the end of year 6 or 7, when the tendency was clear; a council attentive to the data could have prepared the opening of the next mine in good time.

Galeazzo also remarks that the choice of the break-even threshold is itself an estimate. If break-even had been at 300 tonnes, the linear model would have given $n\le1+220/31.4\approx8.0$, on the boundary between year 7 and year 8, and the whole answer would have become fragile. The robustness of a conclusion depends on how far the real end point is from the nearest integer.

## [tit] How much notice was needed {#anticipo}

Fiammetta adds a figure that makes the problem more interesting. Opening a new mine, with its tunnels, cranes and tracks, required about two years of work. To avoid a period without ice, the council should have started the work at least two years before the Fodina Rine fell below the threshold. With the linear model the threshold is crossed at $n\approx8.64$, so the work had to be started by $n\le8.64-2=6.64$, that is by the end of year 6.

Galeazzo notes that in year 6 the output was still 370 tonnes, well above the threshold of 280: a council looking only at the figure for the year would have thought there was no hurry. The right decision required looking at the tendency and solving an inequality about the future. Fiammetta confirms that the new mine, the Fodina Dune, was opened a year late, and that for a few months the colony had to ration water.

## What the data say {#bilancio}

An economic threshold, applied to a model of the data, becomes an inequality: linear if the model is a straight line, quadratic if it is a parabola. The real solution is an interval; the meaning of the problem intersects it with the domain and reduces it to the integers. Residuals all of the same sign indicate that a model has the wrong shape, even when its conclusion remains valid. When two different models and a prudent margin give the same whole answer, the answer is reliable.

## Check questions {#controllo}

::: esercizio A different threshold [medio]
If break-even required 350 tonnes a year, until which year would the mine have been at break-even according to the linear model?
>>> soluzione
From $520-31.4\,(n-1)\ge350$ it follows that $n-1\le170/31.4\approx5.41$, so $n\le6.41$. With whole years, until year 6. The data confirm it: 370 tonnes in year 6, 340 in year 7.
:::

::: esercizio [blocco] The sign of the trinomial [medio]
Explain why the inequality $0.893\,n^2+23.39\,n-264.3\le0$ has as its solution the interval between the roots, and check the sign of the trinomial for $n=10$.
>>> soluzione
The coefficient of $n^2$ is positive, so the trinomial is negative between the roots and positive outside. For $n=10$ it is about $89.3+233.9-264.3=58.9$, positive: year 10 is outside the interval, and the output predicted is below the threshold.
:::

::: esercizio [blocco] Integers and reals [medio]
Why does the requirement of whole numbers make the answer less sensitive to the uncertainty in the data? In which case would it fail to do so?
>>> soluzione
The real end point may change by a few tenths without changing the last integer before it: 8.64, 8.52 and 8.32 all give 8. If the real end point were very close to an integer, for example 8.98 or 9.02, a small variation in the data would change the whole answer.
:::
