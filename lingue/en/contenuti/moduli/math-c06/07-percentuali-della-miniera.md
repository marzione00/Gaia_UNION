---
id: m07
titolo: The percentages of the abandoned mine
sottotitolo: [sottotitolo] Three wrong calculations on the yield of a vein and how they are corrected
tipo: errore
livello: base
minuti: 25
luogo: sito:miniera-abbandonata
concetti: growth factor and percentage rate; additive growth and multiplicative growth; half-life; exponential equations; definition of logarithm
fonti: [fonti] Matematica di base, course book; the data of the mine and the characters are invented
c-q: 0.8
c-y5: 100*q^5
c-y10: 100*q^10
c-tq: ln(0.25)/ln(q)
c-th: ln(0.5)/ln(q)
c-b: 1.1^10
c-bp: 100*(b-1)
c-ud: 1.5*0.5
---
## [tit] The closure report {#rapporto}

The abandoned mine of the area extracted an iron ore from a vein that, going deeper, became poorer and poorer. The colony’s archive keeps the report with which the manager of the mine proposed closing it, written in haste and with good intentions. Here are its key passages.

::: storia [blocco] From the manager’s report
The yield of the vein, that is the quantity of ore obtained for every metre of tunnel dug, decreases by 20% every year. Since 20% a year over five years makes 100%, in five years’ time the vein will be exhausted and the yield will be zero. I propose extracting as much as possible in the next five years and closing the mine at the end of the fifth. To motivate the miners, I also propose a production bonus that grows by 10% every year: in ten years the bonus will have doubled, as promised to the workers’ representatives. Should the yield rise again by 50% after a year in which it fell by 50%, as has already happened in the past, we would be back where we started.
:::

The report contains three errors of calculation, all tied to the same confusion: treating successive percentage variations as if they added up. This module examines them one at a time.

## [tit] First mistake: the vein that runs out in five years {#esaurimento}

A decrease of 20% a year means that every year the yield is multiplied by 0.8, because 80% of the previous year’s yield is left. After five years the yield has been multiplied by $0.8^5$:

$$0.8^5 \approx 0.33 .$$

If we call the initial yield 100, after five years the yield is about {{y5|0}}, that is a third: very far from zero. After ten years it is about {{y10|1}}. A constant percentage decrease reaches zero only after an infinite time, because every year it takes away a fraction of what is left, and what is left is always something.

The manager’s mistake is plausible because, with quantities that decrease by a fixed amount, the reasoning would be correct: a yield that fell by 20 units a year starting from 100 really would vanish in five years. But the mine loses a percentage, that is a quantity that is smaller the more the yield has already fallen. In the first year it loses 20 units, in the second 16, in the third 12.8.

## [tit] What he should have asked himself {#domanda}

The useful question concerns the moment when the yield will fall below the threshold beyond which extraction stops being worthwhile. If, for example, the mine stops being profitable when the yield falls to a quarter of the initial one, we have to solve

$$0.8^t = 0.25 \qquad\Longrightarrow\qquad t = \frac{\ln 0.25}{\ln 0.8} \approx {{tq|1}} \text{ years}.$$

The mine could have worked at a profit for more than six years, instead of the five foreseen. The halving time of the yield is instead $\ln 0.5/\ln 0.8 \approx {{th|1}}$ years: every three years or so the yield is halved. With this figure in mind, a quarter of the initial yield corresponds to two halving times, about {{tq|1}} years, in agreement with the calculation.

::: errore [blocco] Two halving times do not make zero
A mistake similar to the manager’s is often met with the halving time. After one halving time half of the quantity is left; after two halving times a quarter of it is left, and zero is still far away. The second halving time halves what is left after the first.
:::

## [tit] Second mistake: the bonus that doubles {#premio}

The production bonus grows by 10% a year. After ten years it has been multiplied by $1.1^{10}$:

$$1.1^{10} \approx {{b|3}} .$$

The bonus more than doubles: it increases by {{bp|0}}%. Here the mistake goes in the opposite direction to that of the vein. Adding the ten increases of 10% we obtain 100%, but each increase applies to a bonus already increased in the previous years, and so the increases in absolute value grow every year. The manager promised the workers less than his own scheme would have given, and the colony would have paid more than expected.

The rule of 70, presented in the second field chapter, would have made it possible to notice this in one’s head: with a rate of 10% the doubling time is about $70/10 = 7$ years. In ten years the bonus doubles and then goes on growing for another three years.

## [tit] Third mistake: the fall and the rise {#risalita}

The last passage of the report maintains that a fall of 50% followed by a rise of 50% brings us back to the starting point. With factors the calculation is immediate:

$$0.5 \cdot 1.5 = {{ud|2}} .$$

After a fall of 50% and a rise of 50% we are at 75% of the initial value: we have lost a quarter. To get back to the starting point after a halving, a rise of 100% is needed, that is a doubling. In general, after a fall of a fraction $p$, getting back to the initial value takes an increase of the fraction $p/(1 - p)$, always greater than $p$. After a fall of 20% a rise of 25% is needed; after a fall of 90% a rise of 900% is needed.

The asymmetry between percentage losses and gains is one of the most important facts to understand for anyone who works with economic data, with populations or with natural resources. Percentages refer each time to a different starting value, and so they can be neither added up nor set off against one another.

## [tit] A rule for avoiding all three mistakes {#regola}

The three mistakes of the report have a common cause and a common remedy. The cause is thinking of percentages as quantities to be added. The remedy is to translate every percentage variation into its multiplicative factor before doing any calculation: a decrease of 20% becomes a factor of 0.8, an increase of 10% a factor of 1.1, a fall of 50% a factor of 0.5. Then we multiply the factors and, if need be, we use the logarithm to find the number of periods. With this method the calculations of the report are corrected in a few lines.

## Check questions {#controllo}

::: esercizio [blocco] A fall of 30% [base]
After a fall of 30%, by how much must the yield rise again to return to the initial value?
>>> soluzione
The factor of the fall is 0.7; to go back we need the factor $1/0.7 \approx 1.43$, that is a rise of about 43%, more than 30%.
:::

::: esercizio [blocco] The threshold of profitability [medio]
With a yield that falls by 20% a year, how much time passes before it falls to 10% of the initial one?
>>> soluzione
We have to solve $0.8^t = 0.1$: $t = \ln 0.1/\ln 0.8 \approx 10.3$ years. It is a little more than three halving times, because $0.5^3 = 0.125$, just above 10%.
:::
