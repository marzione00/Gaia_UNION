---
id: m20
titolo: Problems
sottotitolo: Seventeen problems on three levels, from average rates and stoichiometric ratios to rate laws and orders, from the integrated laws to half-lives, from diagnostic graphs to mechanisms, with the numbers of the plants of {{colonia}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: reaction rate; average velocity and instantaneous velocity; rate law; rate constant; reaction order; method of initial rates; zero-order reactions; first-order reactions; half-life; second-order reactions; recognising the order from graphs; elementary steps and mechanism; orders of magnitude
fonti: original problems written for this planet; relations between orders and integrated laws from P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17B; Book of the galaxy, chapter “Reaction rate”, exercises
---
## The data {#dati}

The natural logarithm of two is 0.693. The units of the rate constant are moles per litre per second for the zero order, per second for the first order, litres per mole per second for the second order. Where nothing else is said, reactions take place at constant volume and temperature and proceed in one direction only.

## How to tackle them {#metodo}

It is best to establish first of all what is being sought: a rate, an order, a constant or a time. Orders are obtained by comparing initial rates or by identifying the straight-line graph. Constants are obtained from a slope or from a single pair of values, and their units should always be checked. Times are obtained from the integrated law of the right order.

## Basic level {#base}

::: esercizio The average speed [base]
In twelve seconds the concentration of a reactant falls from 0.80 to 0.44 moles per litre. What is the average rate of consumption?
>>> soluzione
$0.36/12 = 0.030$ moles per litre per second.
:::

::: esercizio The three rates [base]
In the reaction $\mathrm{2\,A + B \rightarrow 3\,C}$ the substance B is consumed at 0.0025 moles per litre per second. At what rates is A consumed and does C form?
>>> soluzione
A is consumed at 0.0050 and C forms at 0.0075 moles per litre per second.
:::

::: esercizio Halving [base]
A first-order reaction has $k = 3.5 \times 10^{-3}$ per second. What is the half-life?
>>> soluzione
$0.693/3.5 \times 10^{-3} \approx 198$ seconds, a little over three minutes.
:::

::: esercizio The zero order [base]
A zero-order reaction has $k = 2.0 \times 10^{-4}$ moles per litre per second. Starting from 0.050 moles per litre, how much substance is left after two minutes?
>>> soluzione
$0.050 - 2.0 \times 10^{-4} \times 120 = 0.026$ moles per litre.
:::

::: esercizio The units [base]
A rate constant is 0.018 per second. What is the overall order of the reaction?
>>> soluzione
The first: units of a reciprocal second belong only to the first order.
:::

## Intermediate level {#medio}

::: esercizio The constant from the decay [medio]
The absorbance of a reactant falls from 0.80 to 0.35 in 150 seconds, in a first-order reaction. What is the constant?
>>> soluzione
$k = \ln(0.80/0.35)/150 = 0.827/150 = 5.5 \times 10^{-3}$ per second.
:::

::: esercizio The second order [medio]
A second-order reaction has $k = 0.15$ litres per mole per second. What is the half-life starting from 0.25 moles per litre?
>>> soluzione
$t_{1/2} = 1/(0.15 \times 0.25) \approx 27$ seconds.
:::

::: esercizio The probe [medio]
A film decomposes by first order with $k = 0.0231$ per day. How much is left after fifty days? And what is the half-life?
>>> soluzione
$100\,e^{-1.155} = 31.5$ per cent; $t_{1/2} = 0.693/0.0231 = 30$ days.
:::

::: esercizio The orders from the trials [medio]
With A 0.10 and B 0.20 the rate is $8.0 \times 10^{-4}$; with A 0.20 and B 0.20 it is $1.6 \times 10^{-3}$; with A 0.10 and B 0.40 it is $3.2 \times 10^{-3}$. What is the rate law, and what is the constant?
>>> soluzione
Order one with respect to A and two with respect to B: $v = k[\mathrm{A}][\mathrm{B}]^2$, with $k = 8.0 \times 10^{-4}/(0.10 \times 0.040) = 0.20$ litres squared per mole squared per second.
:::

::: esercizio The right graph [medio]
In a series of measurements the reciprocal of the concentration grows linearly with time, with a slope of 0.44 litres per mole per second. How long does it take to go from 0.10 to 0.020 moles per litre?
>>> soluzione
$t = (1/0.020 - 1/0.10)/0.44 = 40/0.44 \approx 91$ seconds.
:::

::: esercizio Doubling the concentrations [medio]
With $v = k[\mathrm{A}]^2$, what happens to the rate on doubling A? And with $v = k[\mathrm{A}][\mathrm{B}]$, on doubling both?
>>> soluzione
In both cases the rate quadruples.
:::

::: esercizio The slow reactor [medio]
The slow reactor is zero-order and completes a cycle in eleven days with a load of 0.21 moles per litre. How long would a cycle last with a double load? And with a catalyst that doubles the active sites?
>>> soluzione
With a double load, twenty-two days, because the rate does not depend on the concentration. With twice the active sites, five and a half days.
:::

::: esercizio The time from the half-life [medio]
A first-order reaction halves in 600 seconds. After how long is an eighth of the reactant left? And what is the constant?
>>> soluzione
An eighth corresponds to three half-lives, 1800 seconds; $k = 0.693/600 = 1.16 \times 10^{-3}$ per second.
:::

## Advanced level {#avanzato}

::: esercizio The expedition’s stock [avanzato]
A reagent decays by first order with a half-life of 50 days. How much of it has to be loaded to have 300 active millilitres after 40 days?
>>> soluzione
The factor is $e^{-0.693 \times 40/50} = e^{-0.554} = 0.575$: it takes $300/0.575 \approx 522$ millilitres.
:::

::: esercizio The mechanism and the law [avanzato]
For the reaction $\mathrm{2\,NO + O_2 \rightarrow 2\,NO_2}$ one measures $v = k[\mathrm{NO}]^2[\mathrm{O_2}]$. Is a mechanism in which the first step is $\mathrm{NO + O_2 \rightarrow NO_3}$, fast and reversible, followed by $\mathrm{NO_3 + NO \rightarrow 2\,NO_2}$, slow, compatible with this law?
>>> soluzione
Yes. From the fast equilibrium, $[\mathrm{NO_3}] = K[\mathrm{NO}][\mathrm{O_2}]$; substituting in the rate of the slow step, $v = k_2 K[\mathrm{NO}]^2[\mathrm{O_2}]$, which has the form observed.
:::

::: esercizio The pseudo-first-order constant [avanzato]
A reaction has $v = k[\mathrm{A}][\mathrm{B}]$ with $k = 6.4 \times 10^{-2}$ litres per mole per second. With B in excess at 0.15 molar, what are the constant observed and the half-life of A?
>>> soluzione
$k' = 6.4 \times 10^{-2} \times 0.15 = 9.6 \times 10^{-3}$ per second; $t_{1/2} = 0.693/9.6 \times 10^{-3} \approx 72$ seconds.
:::

::: esercizio Two measurements, two laws [avanzato]
A bulkhead loses thickness at 0.082 millimetres a year for six years, then the thickness lost begins to grow like the square root of time. If in the sixth year it has lost 0.49 millimetres, how much will it have lost in the twenty-fourth, counting time from the beginning?
>>> soluzione
With the parabolic law anchored to the sixth year, the loss grows like $\sqrt{t/6}$: in the twenty-fourth year the factor is $\sqrt{4} = 2$, and the loss is $0.49 \times 2 = 0.98$ millimetres, against the 1.97 that the straight line would have predicted.
:::
