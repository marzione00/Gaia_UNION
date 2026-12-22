---
id: m12
titolo: The dust days of the Lira station
sottotitolo: Three hundred days of recordings from an automatic weather station, used to estimate the transition matrix of a Markov chain; the counts of the pairs of days, the uncertainty of the frequencies, the estimated stationary distribution, the lengths of the series compared with the geometric law and a check on the memory of the sky
tipo: dati
livello: applica
minuti: 40
luogo: sito:stazione
concetti: Markov chains and stationary distribution; variance and independence; law of large numbers; sampling models and simulation
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraphs “Dipendere soltanto dallo stato presente” and “Una disuguaglianza che controlla le frequenze”; the recordings and the counts are invented
---
## A station visited once a month {#stazione}

The Lira weather station works alone, in an open plain far from the modules of the colony {{colonia}}. It records a mean temperature at the ground of {{Tc|0}} degrees and a pressure of {{pBar|3}} bar; the greenhouse effect of the thin atmosphere, rich in carbon dioxide, raises the temperature by about six degrees with respect to that of radiative equilibrium. Once a month Teodosio Cremonesi, a technician of the colony, downloads its data and cleans the dust off the sensors. Among the measurements there is an index of the transparency of the sky, from which Teodosio classifies every day as clear or dusty.

In the Isca greenhouses Ercolino Sgambati uses a model of the sky in which the next day depends only on the present one: after a clear day the next is clear with probability 0.8, after a dusty day with probability 0.3. Speranza Cavalcanti proposes that the class check that model with three hundred days of recordings from the station.

## Counting the pairs of days {#coppie}

In three hundred consecutive days there are 299 pairs formed by one day and the next. Zelinda Rocchetti counts them and divides them into four types:

| today | tomorrow clear | tomorrow dusty | total |
|---|---|---|---|
| clear | 146 | 36 | 182 |
| dusty | 37 | 80 | 117 |

The pairs in which the sky changes are 36 in one direction and 37 in the other. Speranza points out that the fact is inevitable. In a sequence of only two states, every passage from clear to dusty is followed, sooner or later, by a passage the other way, and the two counts differ by at most one.

The natural estimate of every transition probability is the corresponding fraction in its row. After a clear day the next is clear in $146/182\approx0.802$ of the cases; after a dusty day it is clear in $37/117\approx0.316$ of the cases. The values of Ercolino’s model are 0.8 and 0.3.

## How much chance weighs {#incertezza}

Zelinda asks whether the difference between 0.316 and 0.3 is significant. Speranza treats the days that follow a dusty day as 117 trials, each with a clear outcome with probability $p$. If $p=0.3$, the frequency has standard deviation $\sqrt{0.3\cdot0.7/117}\approx0.042$, and the deviation observed, 0.016, is less than half a standard deviation. For the first row the standard deviation is about $\sqrt{0.8\cdot0.2/182}\approx0.030$, and the deviation is tiny.

Speranza warns that the calculation treats the trials as independent. In a Markov chain, once the present day is known, the next day is independent of the past, and the transitions that start from the same state behave like repeated trials; the number of those trials, however, is itself random. For chains like this one the result is in any case a good approximation.

## The estimated stationary distribution {#stazionaria}

With the estimates of the table, the probability of passing from clear to dusty is $b\approx0.198$, that of passing from dusty to clear is $a\approx0.316$. The stationary distribution of a chain with two states is obtained by equating the two flows, $\pi_L\,b=\pi_P\,a$, and gives
$$\pi_L=\frac{a}{a+b}\approx0.615.$$
The clear days observed in the first 299 days are 182, a fraction of $0.609$, very close. Ercolino’s model predicts 0.6.

Teodosio points out a practical detail: the greenhouses’ backup lamps are switched on during dusty days, and the fraction of those days, around 39 per cent, decides how much backup energy is needed in a month.

## The series of dust {#serie}

If the model is correct, a series of dusty days ends every day with probability $0.3$, and its length follows the geometric law $P(k)=0.3\cdot0.7^{k-1}$, with mean $10/3$ days. The dusty series in the three hundred days are 37, as many as the transitions from dusty to clear, and their mean length is $117/37\approx3.2$ days. The completed clear series are 36, plus one interrupted by the end of the recordings; the ratio $182/36\approx5.1$ days estimates their mean length, against the 5 of the model.

Zelinda compares the distribution of the lengths of the dusty series with the one expected for 37 series:

| length | 1 | 2 | 3 | 4 | 5 | 6 or more |
|---|---|---|---|---|---|---|
| observed | 11 | 8 | 6 | 4 | 3 | 5 |
| expected | 11.1 | 7.8 | 5.4 | 3.8 | 2.7 | 6.2 |

The differences are small compared with the oscillations expected for counts of this size, of the order of the square root of the counts themselves. The five long series cover 41 days altogether, a mean of about 8 days each, close to the $8.3$ days that the geometric law predicts for series of at least six days.

## The memory of the sky {#memoria}

The Markov hypothesis states that, once the present day is known, the preceding day adds nothing. Speranza proposes a direct check: comparing the days that follow two clear days with those that follow a dusty day and then a clear one. In the data the pair clear and clear is followed by another day 145 times, and that day is clear 116 times, a fraction of 0.80. The pair dusty and clear is followed by another day 37 times, and that day is clear 30 times, a fraction of 0.81. The remote past seems irrelevant, as the model requires.

Teodosio raises a more serious objection. A year of the planet lasts 1296 days, and three hundred days cover less than a quarter of the year. The transition probabilities might change with the seasons, and a chain with constant probabilities describes well only a period in which the climate stays similar. The class decides to repeat the analysis with the data of the next season.

## What remains {#bilancio}

The station’s recordings confirm the greenhouses’ model within the expected uncertainty. The method is general: count the pairs of consecutive states, divide by the totals of the rows, compare the deviations with the standard deviations, obtain the stationary distribution from the balance of the flows and check the consequences of the model, such as the geometric law of the series and the absence of memory beyond the present day. The last check, that of the seasons, is a reminder that an estimated model holds in the period in which the data were collected.

## Check questions {#controllo}

::: esercizio One row of the matrix [base]
In another season 150 clear days followed by another day are counted, and 105 of these are followed by a clear day. What transition probability is estimated? With what approximate standard deviation?
>>> soluzione
$105/150=0.7$, with a standard deviation of about $\sqrt{0.7\cdot0.3/150}\approx0.037$.
:::

::: esercizio The stationary distribution of another season [base]
If the probability of passing from clear to dusty is 0.3 and the opposite one is 0.2, what fraction of clear days is expected in the long run?
>>> soluzione
$\pi_L=0.2/(0.2+0.3)=0.4$.
:::

::: esercizio Long series [medio]
With continuation probability 0.7, what is the probability that a dusty series lasts at least six days? How many series of this type are expected out of 37?
>>> soluzione
The series lasts at least six days if it continues five times after the first day: $0.7^5\approx0.168$. Out of 37 series about 6.2 are expected.
:::
