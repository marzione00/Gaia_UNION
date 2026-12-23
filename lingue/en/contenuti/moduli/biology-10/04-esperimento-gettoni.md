---
id: m04
titolo: Paper replicators
sottotitolo: Simulating growth and errors with counters, a coin and a die
tipo: esperimento
livello: base
minuti: 45
luogo: sito:serre
concetti: geometric growth; copying accuracy; error threshold
fonti: Book of the galaxy, chapter “The RNA world”, section “An experiment: copies with coins and dice”; J. R. Taylor, An Introduction to Error Analysis, 2nd ed., ch. 11
c-gr: g/9.81
---

The greenhouses of {{colonia}} host the exercise because they have the longest benches, and counters that multiply require space.

Aurelio Pinto proposes it before the formula, so that the classes see the growth before they calculate it.

## The material and the procedure {#procedura}

You need about a hundred counters or small squares of paper, a coin, a die and a table with three columns.

1. You start with four counters, which represent correct molecules.
2. In every cycle, the coin is tossed for each counter present: with heads the counter is copied and a new one is added.
3. For each copy the die is thrown too: if a one comes up the copy contains an error and the new counter is marked with a cross.
4. A copy of a marked counter is marked as well.
5. This is repeated for six cycles, recording each time the total and the number of counters without a cross.

The copied fraction is therefore one half, and the probability of error per copy one sixth.

## What the model predicts {#prevede}

The total follows geometric growth with a copied fraction of one half:

$$N_n = 4 \times 1.5^n$$

The correct counters follow the same law with the copied fraction reduced by the probability of a correct copy, five sixths:

$$C_n = 4 \times \left(1 + \frac{1}{2}\cdot\frac{5}{6}\right)^n = 4 \times 1.4167^n$$

| Cycle | Total predicted | Correct predicted | Correct fraction |
|---|---|---|---|
| 0 | 4.0 | 4.0 | 100% |
| 1 | 6.0 | 5.67 | 94.4% |
| 2 | 9.0 | 8.03 | 89.2% |
| 3 | 13.5 | 11.4 | 84.2% |
| 4 | 20.3 | 16.1 | 79.6% |
| 5 | 30.4 | 22.8 | 75.1% |
| 6 | 45.6 | 32.3 | 71.0% |

The last column drops by about five points per cycle, and its trend is geometric with ratio 0.944.

## The results of the class {#risultati}

The table reports the average of seven groups.

| Cycle | Total observed | Correct observed |
|---|---|---|
| 1 | 6.3 | 5.9 |
| 2 | 9.4 | 8.3 |
| 3 | 13.9 | 11.6 |
| 4 | 21.1 | 16.4 |
| 5 | 31.6 | 23.4 |
| 6 | 47.3 | 33.1 |

The deviations from the model stay within five per cent on all the rows, and the average of seven groups is much closer to the prediction than any single group.

The comparison is the main teaching point: the group that obtained the highest total after six cycles had 61, the lowest 34, that is, a deviation of thirty per cent around the average.

## Why the single groups deviate {#singoli}

The reason is statistical, and the calculation makes it precise.

In each cycle the number of copies follows a binomial distribution: with $N$ counters, the number of heads has mean $N/2$ and standard deviation $\sqrt{N}/2$.

| Cycle | Mean N | Standard deviation of the copies | Relative deviation |
|---|---|---|---|
| 1 | 4 | 1.0 | 25% |
| 2 | 6 | 1.2 | 20% |
| 3 | 9 | 1.5 | 17% |
| 4 | 13.5 | 1.8 | 14% |
| 5 | 20.3 | 2.3 | 11% |
| 6 | 30.4 | 2.8 | 9.1% |

The relative deviations of the single cycles accumulate, and the final result has a spread of the order of thirty per cent, in agreement with the observation.

Pooling seven groups divides the spread by the root of seven, that is, it brings it to eleven per cent, and this is the reason why the average is close to the prediction.

## The variant with more errors {#variante}

The exercise goes on by changing the rule: the error occurs if a one or a two comes up, that is, with probability one third.

| Cycle | Correct fraction with error 1/6 | With error 1/3 |
|---|---|---|
| 1 | 94.4% | 88.9% |
| 3 | 84.2% | 70.2% |
| 6 | 71.0% | 49.3% |
| 10 | 56.5% | 30.8% |
| 20 | 31.9% | 9.5% |

With twice the errors the correct fraction drops below one half in six cycles instead of thirteen, and after many cycles the correct counters become a negligible minority.

## The missing piece {#manca}

Pinto closes the exercise with the observation that makes it useful.

In this game the correct counters have no advantage at all, because they are copied with the same probability as the marked ones, so their fraction falls inexorably.

In a real population the functional molecules have a selective advantage, and that very advantage allows a sequence to resist the errors.

| Situation | Outcome of the correct fraction |
|---|---|
| no advantage, as in the game | falls towards zero |
| insufficient advantage | falls towards zero more slowly |
| advantage that makes up for the errors | becomes stable |
| ample advantage | becomes stable close to one |

The condition in the third row is exactly the error threshold, and the module on the demonstration derives it.

Adding it to the game requires one more rule, and the following section proposes one: removing part of the marked counters from the table in every cycle. The correct fraction then becomes stable around a value that depends on how many are removed.

## The variant with selection {#variante}

The game in its basic form shows degradation and is silent about selection, so Aurelio Pinto proposes a second round with an additional rule.

**The rule.** At the end of every cycle, the coin is tossed for each marked counter: with tails the counter is removed from the table. The correct counters always stay.

The rule imitates the fact that a defective molecule stops working and disappears from the population, and it is enough to change the outcome of the game.

| Cycle | Correct fraction without selection | Correct fraction with selection |
|---|---|---|
| 0 | 100% | 100% |
| 5 | 55.5% | 88.1% |
| 10 | 30.8% | 87.5% |
| 20 | 9.5% | 87.5% |
| 40 | 0.9% | 87.5% |

The second column tends to zero, the third becomes stable at eighty-seven and a half per cent after just ten cycles, and the comparison is the most direct picture of what selection does.

The equilibrium value depends on the severity, that is, on the probability with which a marked counter is removed.

| Probability of removal | Correct fraction at equilibrium |
|---|---|
| tails on the coin, 1/2 | 87.5% |
| two faces of the die out of six, 1/3 | 75.0% |
| one face of the die out of six, 1/6 | 37.5% |
| no removal | tending to zero |

The last row points to the limiting condition: with an error of one third per copy the correct counters grow by four thirds per cycle and the marked ones by three halves, so without removal the latter always prevail.

The condition for the fraction to become stable is that the growth factor of the marked counters, equal to three halves multiplied by the probability of survival, stays below four thirds, that is, that the removal exceeds one ninth. It is the elementary form of the error threshold.

A curious regularity closes the table: at equilibrium the fraction of counters taken off the table in each cycle is one ninth in all three cases, because in the steady state the two populations grow at the same pace and the removal must make up exactly for the errors produced.

Pinto points out that the compromise visible in the second table is the same that the formula of the error threshold expresses in compact form: a severe selection conserves much information at the price of a smaller population, a mild one conserves little and wastes nothing.

The discussion that follows the game always concerns the same point, and the register of the copies reports it as the question that students ask most often: what plays the role of the teacher who discards, in a chemical system without anybody to decide.

The answer is that removal does not require an arbiter, because a molecule with too many marks simply stops working and therefore stops copying, and the game simulates it with an explicit rule in order to make it visible in ten minutes.

## Questions {#esercizi}

::: esercizio The total after eight cycles [base]
How many counters does the model predict after eight cycles, starting from four?
>>> soluzione
$4 \times 1.5^{8} = 4 \times 25.6 = 102.5$ counters.
:::

::: esercizio The correct fraction [medio]
After how many cycles does the correct fraction drop below fifty per cent, with an error probability of one sixth?
>>> soluzione
The fraction follows $0.944^n$, so from $0.944^n = 0.5$ one obtains $n = \ln 0.5/\ln 0.944 = 12$: from the thirteenth cycle onwards the correct counters are in the minority.
:::

::: esercizio The spread between groups [avanzato]
Explain why the spread between the groups is thirty per cent, and how it depends on the number of cycles.
>>> soluzione
Because in each cycle the number of copies is a binomial variable with a relative deviation equal to one half divided by the root of the number of counters present. The deviations of successive cycles compound: an initial excess is amplified by all the cycles that follow, because the growth is multiplicative. With four initial counters the deviation reaches twenty-eight per cent after six cycles and stops at around twenty-nine, because the later cycles start from many counters.
:::
