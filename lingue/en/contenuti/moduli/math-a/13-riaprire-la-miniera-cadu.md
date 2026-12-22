---
id: m13
titolo: Reopening the Cadu mine
sottotitolo: The colony considers whether to reopen an exhausted mine to extract the copper that remains in the waste; the daily balance is a third-degree polynomial in the rate of extraction, its zeros are the break-even thresholds, the sign table indicates the profitable rates, and a higher fixed cost turns two thresholds into a double zero
tipo: caso
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: zeros of a polynomial; rational root test; Ruffini's rule; sign table; polynomial inequalities; multiplicity of a zero
fonti: Matematica di base, course book, in-depth section “From zeros to the structure of a polynomial”, paragraphs “Multiplicity and change of sign” and “Rational roots and quadratic factors”, and worked exercises A.03 and A.10; the model of the balance is invented
---
## A mine to be reopened {#miniera}

The Fodina Cadu was closed seven years ago, when the vein of copper and iron ran out. Sending the ore into orbit meant overcoming the escape velocity of the planet, and the operation had become more expensive than the load. In the waste heaped up around the shafts, however, there remains an appreciable amount of copper, which the colony {{colonia}} could use for its own cables, without sending it anywhere. Orsola Zanetti proposes reopening the mine with a reduced crew, and the planning office hands her a model of the daily balance. Graziella Ingrassia makes it a case for the class.

## The model {#modello}

The balance is measured in hours of work: the hours that the recovered copper saves the colony, minus the hours spent on extracting and treating it. As a function of the rate of extraction $q$, in tonnes of waste treated per day, the office has estimated
$$N(q)=-0.002\,q^3+0.06\,q^2+1.2\,q-16.$$
The constant term, $-16$, says that keeping the mine open without extracting anything costs sixteen hours of work a day, between maintenance, surveillance and energy. The leading term, negative, says that at very high rates the balance gets worse: the machines wear out, the poorer waste yields less, and extra shifts are needed.

## The break-even thresholds {#pareggio}

Orsola’s question is: for which rates is the mine profitable? We need the zeros of $N$, the rates at which the balance exactly breaks even. Ilde Vaccari multiplies by $-500$ to have integer coefficients and leading coefficient 1:
$$q^3-30\,q^2-600\,q+8000=0.$$
The rational candidates are the divisors of 8000, positive and negative, and they are many. Ilde starts from those plausible for a rate of extraction, between 5 and 50, and tries with Ruffini’s scheme: with $q=10$, on the coefficients 1, $-30$, $-600$, 8000, the row gives 1, $-20$, $-800$ and remainder 0. The rate of 10 tonnes a day is a break-even threshold, and the quotient factorises: $q^2-20q-800=(q-40)(q+20)$, because two numbers with sum $-20$ and product $-800$ are $-40$ and 20. So
$$N(q)=-0.002\,(q-10)(q-40)(q+20).$$
The root $-20$ is a negative rate, which makes no sense; two thresholds remain, 10 and 40 tonnes a day.

## The sign table {#segni}

For $q\ge0$ the factor $q+20$ is positive, and the sign of $N$ is that of $-(q-10)(q-40)$:

| $q$ | $0\le q<10$ | $10<q<40$ | $q>40$ |
|---|---|---|---|
| $q-10$ | $-$ | $+$ | $+$ |
| $q-40$ | $-$ | $-$ | $+$ |
| $N(q)$ | $-$ | $+$ | $-$ |

The mine is profitable for rates between 10 and 40 tonnes a day. Below 10 tonnes the recovered copper does not repay the fixed costs; above 40 wear and poor waste eat up the gain. The inequality $N(q)>0$ has solution $10<q<40$.

## The best rate {#ritmo}

Between two zeros the balance has a maximum, which for a third-degree polynomial does not necessarily lie halfway. Ilde tabulates with Ruffini’s scheme: $N(20)=-16+24+24-16=16$; $N(25)\approx20.3$; $N(27)\approx20.8$; $N(30)=-54+54+36-16=20$. The maximum, about 21 hours a day, is found around 27 tonnes, closer to the high threshold than to the low one. The machines that can be recovered in the mine treat at most 30 tonnes a day, and the best rate lies within this limit.

Orsola points out that between 24 and 30 tonnes the balance changes by less than two hours: the choice of the rate is robust, and it is convenient to stay a little below the maximum, around 25 tonnes, to spare the machines.

## With a single shift {#turno}

Orsola adds a constraint that the office had not considered. At first the crew will be able to work with a single shift a day, and with one shift the machines treat at most 20 tonnes. The problem becomes maximising $N(q)$ for $10<q\le20$. In the sign table the balance is positive in the whole interval, and the values grow from 10 to 20: $N(15)\approx8.8$, $N(18)\approx13.4$, $N(20)=16$. With a single shift it is convenient to work at the maximum allowed, 20 tonnes, with a balance of 16 hours a day; the second shift, which would bring the rate towards 25, would add about four hours. Ilde notices that the maximum of a function on an interval can fall at the end, when the highest point of the curve lies outside.

## What happens if the costs grow {#costi}

Graziella introduces an uncertainty. The office has doubts about the fixed costs: if the surveillance of the shafts required more staff, the constant term would go down. With an additional fixed cost $F$, the balance becomes $N(q)-F$, and its graph goes down by $F$. The two thresholds come closer: with $F=10$ hours the profitable range shrinks to an interval around 27, between about 16 and 37 tonnes, which Ilde finds by tabulating the values, because the new polynomial has no simple rational roots.

With $F$ equal to the maximum, about 20.8 hours, the two thresholds meet at the rate of about 27.3 tonnes: the graph of $N(q)-F$ touches the axis and goes back below. The two simple roots have become a double root, and the mine would only just repay itself, at a single rate. With $F$ larger still the polynomial stays negative for every positive rate, and reopening is never worthwhile. Ilde notices that the transition is that of the river flood: two simple zeros close together, a double zero, no zeros.

Ilde finally asks whether the model can be checked before the trial. Orsola has the registers of the last months of activity of the mine, when the rate varied from 12 to 30 tonnes a day. The balances recorded then, recalculated in hours of work, all lie within three hours of the office’s polynomial: a good sign, although the conditions of seven years ago were different from those of today, when the work would be on the waste instead of on the vein.

## The decision {#decisione}

The class writes to Orsola and to the council a note with three points. With the estimated costs, the mine is profitable for rates between 10 and 40 tonnes a day, with the maximum around 27; a rate of 25 tonnes is proposed. The margin at the proposed rate is about 20 hours of work a day: if the fixed costs grew by more than this figure, the reopening would no longer be profitable. The office’s estimates must be checked with a month of trial. The council approves the trial.

## What remains {#bilancio}

A balance described by a polynomial has as its zeros the break-even thresholds, which the rational root criterion and Ruffini’s rule can find when they are simple numbers. The sign table indicates where the balance is positive, and between two zeros there is a maximum to be sought with a table. Increasing a fixed cost lowers the graph, brings the thresholds closer, and in the limit merges them into a double zero. Roots without a physical meaning, such as a negative rate, are discarded. The first load of recovered copper reaches the colony at the end of the month of trial.

## Check questions {#controllo}

::: esercizio A different threshold [avanzato]
Factorise $q^3-32\,q^2-60\,q+3600$ knowing that it has an integer root between 10 and 15, and indicate the positive thresholds.
>>> soluzione
Among the divisors of 3600 between 10 and 15, the number 12 works: $1728-4608-720+3600=0$. Ruffini with 1, $-32$, $-60$, 3600 gives 1, $-20$, $-300$ and remainder 0, and $q^2-20q-300=(q-30)(q+10)$. The positive thresholds are 12 and 30.
:::

::: esercizio The balance at 35 tonnes [avanzato]
Calculate $N(35)$ with the model of the Cadu mine, using the factorised form.
>>> soluzione
$N(35)=-0.002\cdot25\cdot(-5)\cdot55=13.75$ hours a day.
:::

::: esercizio The double zero [avanzato]
A balance is $M(q)=-0.01\,(q-20)^2(q+30)$. For which positive rates is the mine profitable?
>>> soluzione
For $q>0$ the factor $q+30$ is positive and $(q-20)^2$ is positive or zero: $M(q)\le0$, with $M(20)=0$. The mine only just repays itself at 20 tonnes and is not profitable at any other rate.
:::

::: esercizio The balance at 12 tonnes [avanzato]
Calculate $N(12)$ with the factorised form and compare it with the break-even threshold.
>>> soluzione
$N(12)=-0.002\cdot2\cdot(-28)\cdot32\approx3.6$ hours a day: just above the threshold of 10 tonnes the balance is already positive, and small.
:::
