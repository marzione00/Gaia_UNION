---
id: m12
titolo: Two methods in the Elva greenhouses
sottotitolo: [sottotitolo] Ten beds grown in soil and ten in hydroponics, assigned by lot in the same season; means, medians, modes and standard deviations compare the crops, two beds that failed because of a shared fault shift the mean and widen the spread, and the choice between the methods depends on what is to be protected
tipo: dati
livello: applica
minuti: 35
luogo: sito:serre
concetti: mean, median and mode; variance and standard deviation; frequency distributions and histograms; relative frequency and the law of large numbers; conclusions proportionate to the data
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Raccolta e rappresentazione dei dati”, “Centro e dispersione”, “Probabilità teorica e frequenza osservata” and “Scegliere una conclusione proporzionata ai dati”; the crop data are invented, rounded to a tenth of a kilogram
---
## [tit] The greenhouses and the trial {#serre}

In the Domus vitreae Elva nine growers produce part of the food of {{colonia}}. The star, of type F2V, gives at this distance a flux equal to {{flux|2}} times that which the Earth receives from the Sun, and a year of the planet lasts {{year|0}} Earth days, with seasons of its own. The water comes from the colony, and the growers would like to reduce its consumption. In the last season they compared two methods for the same variety of vegetable: cultivation in soil, used until now, and closed-circuit hydroponics, which recycles the nutrient solution and consumes about a third of the water.

The beds close to the glass walls receive more light than the central ones. To prevent the position from favouring one method, the twenty beds were assigned by lot: ten to soil, ten to hydroponics. Annunziata Varchi has obtained the crop data, and the class has to tell the council of the colony what they show.

## The data {#dati}

Crop per bed, in kilograms.

| Bed | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Soil | 4.2 | 4.8 | 5.1 | 4.5 | 4.9 | 5.3 | 4.6 | 5.0 | 4.7 | 4.9 |
| Hydroponics | 5.9 | 3.1 | 6.2 | 5.7 | 6.0 | 2.8 | 5.8 | 6.1 | 5.5 | 6.4 |

The register notes that the hydroponic beds 2 and 6, close to each other, shared the same recirculation pump, which was blocked for nine days halfway through the season.

## [tit] The three measures of position {#posizione}

For soil the sum of the ten crops is 48.0 kg, and the mean 4.80 kg. In increasing order the values are 4.2, 4.5, 4.6, 4.7, 4.8, 4.9, 4.9, 5.0, 5.1, 5.3: the median is the mean of the two central values, $(4.8+4.9)/2=4.85$ kg, and the mode is 4.9 kg, the only value that appears twice. The three measures lie within a tenth of a kilogram of one another, the sign of an almost symmetrical distribution.

For hydroponics the sum is 53.5 kg, and the mean 5.35 kg. In order: 2.8, 3.1, 5.5, 5.7, 5.8, 5.9, 6.0, 6.1, 6.2, 6.4. The median is $(5.8+5.9)/2=5.85$ kg, half a kilogram above the mean; there is no mode, because the values are all different. The distance between mean and median reveals the skewness: two low values pull the mean down, and leave the median where most of the beds are.

## [tit] The spread {#dispersione}

For soil the deviations from the mean 4.80 are $-0.6$, 0, 0.3, $-0.3$, 0.1, 0.5, $-0.2$, 0.2, $-0.1$, 0.1. The sum of their squares is 0.90, the variance $0.90/10=0.090$ kg², the standard deviation $\sqrt{0.090}\approx0.30$ kg.

For hydroponics the sum of the squares of the deviations from the mean 5.35 is 15.03, the variance 1.50 kg², the standard deviation about 1.23 kg, four times that of soil. Almost all of it comes from the two beds of the faulty pump: their deviations, $-2.25$ and $-2.55$, have squares that add up to 11.57, more than three quarters of the total. Without those two beds, the remaining eight have mean 5.95 kg and standard deviation about 0.27 kg, similar to that of soil.

## [tit] Frequencies and histogram {#frequenze}

A histogram with classes half a kilogram wide, from 2.5 to 6.5 kg, shows the two distributions. Soil occupies three adjacent classes: one bed between 4.0 and 4.5, six between 4.5 and 5.0, three between 5.0 and 5.5, counting each boundary value in the upper class. Hydroponics has two beds between 2.5 and 3.5, then a gap, then eight beds between 5.5 and 6.5. The shape with two separate groups says more than any single number: the hydroponic beds either worked well or failed, with no middle way.

The relative frequency of the beds with at least 5 kg is 3/10 for soil and 8/10 for hydroponics. The relative frequency of the hydroponic failures is 2/10. Ten beds are few for estimating a probability of failure: by the law of large numbers the frequency approaches the probability only over many trials, and two failures out of ten are compatible with very different true probabilities.

## [tit] A shared fault {#guasto}

If each hydroponic bed failed independently with probability 0.2, the probability that two given beds both fail would be $0.2^2=0.04$. The register, however, says that the two beds shared the pump: the two failures are a single event, the blocking of a pump, and should be counted as one failed trial that hit two beds. If each pump serves two beds, the ten beds depend on five pumps, and the data say that one pump in five became blocked. The practical consequences change: a spare pump, or an alarm that reports the blockage within a day, would remove much of the risk.

## [tit] How much a single season weighs {#incertezza}

Leopoldo Cicognani, who has dropped in at the greenhouses to collect the registers, suggests asking how much the comparison could change if the trial were repeated. The mean of $n$ crops varies from one season to another less than a single crop does, and its typical uncertainty is the standard deviation divided by $\sqrt n$. For soil it is $0.30/\sqrt{10}\approx0.09$ kg, for the eight working hydroponic beds $0.27/\sqrt8\approx0.10$ kg; for the difference between the two means, combining the two uncertainties like the sides of a right-angled triangle, about 0.13 kg. The observed difference, 1.15 kg, is almost nine times as large: the advantage of working hydroponics is unlikely to arise by chance. With all ten hydroponic beds the standard deviation is 1.23 kg, the uncertainty of the mean rises to about 0.39 kg, that of the difference to about 0.40 kg, and the difference between the means, 0.55 kg, is less than one and a half times as large. With the failures included a single season leaves the question open.

## What the data say {#bilancio}

In the beds that worked, hydroponics produced on average 5.95 kg against 4.80, about 24% more, with a similar spread. Counting the failures, the hydroponic mean exceeds that of soil by 11%, but the worst crop falls from 4.2 to 2.8 kg. Soil is predictable; hydroponics yields more and depends on the pumps. The class writes to the council that a single season, with ten beds per method, indicates an advantage of hydroponics when the circuit works, and suggests repeating the trial for another season with an alarm on the pumps before converting all the greenhouses.

## Check questions {#controllo}

::: esercizio [blocco] The median of the eight beds [medio]
Work out the median of the eight hydroponic beds that worked, and compare it with their mean.
>>> soluzione
In order: 5.5, 5.7, 5.8, 5.9, 6.0, 6.1, 6.2, 6.4. The median is $(5.9+6.0)/2=5.95$ kg, equal to the mean: the distribution of the eight beds is symmetrical.
:::

::: esercizio [blocco] The variance of the eight [medio]
Check that the variance of the eight working hydroponic beds is about 0.073 kg².
>>> soluzione
The deviations from 5.95 are $-0.05$, 0.25, $-0.25$, 0.05, $-0.15$, 0.15, $-0.45$, 0.45. The squares add up to 0.58, and the variance is $0.58/8\approx0.073$ kg², with standard deviation about 0.27 kg.
:::

::: esercizio [blocco] The expected crop [medio]
If each pump becomes blocked with probability 0.2 and a bed with a blocked pump produces on average 2.95 kg, while one with a working pump produces 5.95, what is the expected crop per bed?
>>> soluzione
$0.8\cdot5.95+0.2\cdot2.95=4.76+0.59=5.35$ kg, equal to the observed mean of the ten beds.
:::

::: esercizio [blocco] The crop with the alarm [medio]
With an alarm the probability that a pump stays blocked for a long time falls to 0.05. What is the new expected crop per bed? By how much does it exceed the mean of soil?
>>> soluzione
$0.95\cdot5.95+0.05\cdot2.95=5.6525+0.1475=5.80$ kg, one kilogram above the mean of soil, about 21% more.
:::
