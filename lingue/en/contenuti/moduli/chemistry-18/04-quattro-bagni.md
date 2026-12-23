---
id: m04
titolo: The same reaction in four baths
sottotitolo: An experiment in the greenhouses of {{colonia}}: the disappearing cross timed at four temperatures, the Arrhenius plot built with the times instead of the constants, the activation energy that comes out and the prediction for the temperature of the surface
tipo: esperimento
livello: base
minuti: 50
luogo: sito:serre
concetti: Arrhenius equation; Arrhenius plot; activation energy; comparison between two temperatures; ten-degree rule
fonti: A. I. Vogel, Vogel’s Textbook of Quantitative Chemical Analysis, 6th edition, Prentice Hall, 2000, chapter 15; Royal Society of Chemistry, Classic Chemistry Experiments, experiment “Rate of reaction between sodium thiosulfate and hydrochloric acid”; K. J. Laidler, The development of the Arrhenius equation, Journal of Chemical Education 61 (1984) 494-498; Book of the galaxy, chapter “Temperature and activation”, section “The Arrhenius plot”
---
## The idea of the experiment {#idea}

Ingvild Rasch takes the class to the greenhouses of {{colonia}}, where four thermostatted baths are ready at 5, 20, 35 and 50 degrees. The reaction is that of the thiosulfate clock, known to the students from the previous planet: the acid precipitates sulfur, the liquid turns opaque and the cross drawn under the flask can no longer be seen.

This time the concentration stays the same in all the trials, and only the temperature changes. The aim is to measure the activation energy.

## Why times are enough {#tempi}

Before beginning, Ingvild clears up a point that simplifies everything. The rate is proportional to one divided by the time of disappearance, and the rate constant is proportional to the rate at fixed concentrations. Since the logarithm of the constant appears in the Arrhenius plot, and since

$$\ln k = \ln(\text{constant} \times 1/t) = \text{constant} + \ln(1/t) ,$$

using $\ln(1/t)$ instead of $\ln k$ shifts the straight line up or down and leaves the slope identical. The activation energy is therefore obtained from the times alone, without knowing any constant.

## What is done {#procedura}

Four flasks are prepared with fifty millilitres of 0.060 molar thiosulfate and left in the baths for twenty minutes, so that they reach the temperature. The acid is prepared too, in test tubes immersed in the same baths, because pouring cold acid into a warm flask would shift the temperature.

One flask at a time is placed on the cross, five millilitres of acid are poured in and the stopwatch is started. One records the time of disappearance and, immediately afterwards, the actual temperature of the mixture, which is the figure that goes into the plot.

## The data {#dati}

| $T$ (°C) | $T$ (K) | Time (s) | $1/T$ (10⁻³ K⁻¹) | $\ln(1/t)$ |
|---|---|---|---|---|
| 5 | 278 | 103 | 3.597 | −4.635 |
| 20 | 293 | 42 | 3.413 | −3.738 |
| 35 | 308 | 18 | 3.247 | −2.890 |
| 50 | 323 | 8.0 | 3.096 | −2.079 |

## The analysis {#analisi}

The four points, plotted on graph paper, lie on a straight line. The slope, calculated between the first and last points, is

$$\frac{-2.079 - (-4.635)}{(3.096 - 3.597)\times 10^{-3}} = -5100\ \text{K},$$

and the activation energy is

$$E_a = 5100 \times 8.314 \approx 42\ \text{kJ mol}^{-1} .$$

The value is plausible for a reaction in solution, and falls in the band that the second module calls convenient to follow.

## The check with the ten-degree rule {#verifica}

The students check the result with the practical rule. Between 20 and 35 degrees the time goes from 42 to 18 seconds, that is, the rate grows 2.3 times in fifteen degrees: about 1.8 times every ten.

The table of the second module gives, for an activation energy of 42 kilojoules per mole at room temperature, a factor of about 1.8 every ten degrees. The agreement confirms the slope, and shows that the doubling rule would have been a little optimistic for this reaction.

## The prediction for the surface {#previsione}

The last sum is the one that interests the colony. Extrapolating the straight line to the temperature of the surface of {{pianeta}}, 260 kelvins, one predicts a time of disappearance of about 360 seconds: six minutes, against the forty-two seconds of the laboratory.

Ingvild points out that the extrapolation goes eighteen degrees beyond the coldest point measured, and that at that distance it is still reasonable. It would be risky if one wanted to predict the behaviour at minus fifty degrees, where moreover the solution would be frozen, and the kinetics of a reaction in a solid is another matter.

## The sources of error {#errori}

The temperature of the mixture is the critical quantity: it has to be measured after the mixing, because the twenty minutes in the bath do not guarantee that acid and thiosulfate are at the same temperature. The judgement on the disappearance of the cross is worth a few seconds, and weighs more on the trial at fifty degrees, where the total time is eight seconds: it is best to repeat it three times. Evaporation, in the warm flasks, concentrates the solution a little and speeds up the reaction. Finally the reaction releases heat, and in the rapid trials the temperature rises by a few tenths during the measurement itself.

## What is learnt {#conclusioni}

The experiment shows that an activation energy can be measured with a stopwatch, four baths and a sheet of graph paper. It also shows the structure of all Arrhenius measurements: changing a single variable, the temperature, keeping all the rest still, and reading the slope of a straight line.

The class finally notes the value of the logarithmic transformation. The raw times, from 8 to 103 seconds, seem to change irregularly; their logarithms, against the reciprocal of the temperature, fall on a straight line with a scatter of a few hundredths.

## What a fifth temperature adds {#quinta}

The class has a fifth bath available, and Ingvild asks where it is best to put it: between 20 and 35 degrees, where the points are already dense, or beyond 50, widening the interval.

The students discuss and arrive at the right answer. The slope of a straight line is determined the better the further apart the end points are: a point in the middle reduces the uncertainty little, while a point outside widens the base over which the slope is measured. The fifth bath should therefore go at 65 degrees, or at the limit that the solvent allows.

There is a check to be made first, however. Widening the interval increases the risk that the mechanism changes, and a straight line drawn through points that belong to different laws is worse than a straight line through few points. The check consists in verifying that the new point falls on the line of the previous ones: if it does, the interval is valid and the uncertainty improves; if it departs from it, the information is even more precious, because it marks the boundary of the law.

The class adds the trial at 65 degrees and finds a time of 4.2 seconds, against the 4.0 predicted by the straight line. The difference is within the error, and the new slope, calculated on all five points, gives 42.0 kilojoules per mole with an uncertainty reduced by a third.

## Questions {#esercizi}

::: esercizio The fifth trial [base]
What time of disappearance is predicted at 65 degrees, that is, 338 kelvins?
>>> soluzione
From the straight line, $\ln(1/t) = -2.079 + 5100 \times (3.096 - 2.959)\times 10^{-3} = -1.38$, so $t \approx 4.0$ seconds.
:::

::: esercizio The factor for ten degrees [base]
With $E_a = 42$ kilojoules per mole, by how much does the rate grow in going from 20 to 30 degrees?
>>> soluzione
$\exp[(42{,}000/8.314)(1/293 - 1/303)] = e^{0.569} = 1.77$: about 1.8 times.
:::

::: esercizio The point that does not fall on the line [medio]
A fifth point, measured at 80 degrees, gives a time twice that predicted by the straight line. What does one do?
>>> soluzione
One first checks the measurement, then the solvent, which at 80 degrees might evaporate or degrade. If the measurement stands, the point marks the limit of the interval of validity, and the straight line is reported only for the four lower temperatures.
:::
