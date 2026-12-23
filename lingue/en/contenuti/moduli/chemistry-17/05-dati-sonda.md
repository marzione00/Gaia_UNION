---
id: m05
titolo: Sixty days of a probe
sottotitolo: The measurements that an automatic probe on {{pianeta}} collected on a film of reactant exposed at the surface: a series of concentrations over time, the three graphs that recognise the order, the constant that comes out and the prediction checked on the ninetieth day
tipo: dati
livello: applica
minuti: 45
luogo: sito:sonda
concetti: first-order reactions; half-life; recognising the order from graphs; rate constant; measuring velocity; orders of magnitude
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17B; D. C. Harris, Quantitative Chemical Analysis, 9th edition, Freeman, 2015, chapter 4; J. E. House, Principles of Chemical Kinetics, 2nd edition, Academic Press, 2007, chapter 2; Book of the galaxy, chapter “Reaction rate”, section “Recognising the order from the data”
c-giorno: dayH
---
## The data {#dati}

On a rocky terrace north of {{colonia}}, an automatic probe holds a sample carrier with ten cells closed by a quartz window. In each there is a thin film of a compound that the colony uses as an indicator, and that slowly decomposes in the light of the white star. A miniaturised spectrophotometer measures the absorbance of every cell once a day, and from that the concentration is obtained.

Saoirse Bannon hands Rasmus Thorvald’s class the first sixty days of one cell.

| Day | Concentration (% of the initial) | $\ln c$ | $1/c$ |
|---|---|---|---|
| 0 | 100.0 | 4.605 | 0.0100 |
| 10 | 63.0 | 4.143 | 0.0159 |
| 20 | 39.7 | 3.681 | 0.0252 |
| 30 | 25.0 | 3.219 | 0.0400 |
| 40 | 15.8 | 2.760 | 0.0633 |
| 60 | 6.3 | 1.841 | 0.159 |

## First observation: which graph is straight {#grafico}

The class draws the three graphs of the chapter. The concentration against time is a curve steep at the beginning and flat at the end. The reciprocal against time is a curve that soars. The logarithm against time is a straight line: between one point and the next it always falls by about 0.462 every ten days.

The reaction is therefore first-order, and the constant is the slope with its sign changed:

$$k = \frac{0.462}{10} = 0.0462\ \text{per day}.$$

## Second observation: the half-life {#dimezzamento}

From the constant follows the half-life:

$$t_{1/2} = \frac{0.693}{0.0462} \approx 15.0\ \text{terrestrial days}.$$

The figure can also be read directly in the table: from 100 to 50 one passes just before the fifteenth day, from 50 to 25 around the thirtieth, from 25 to 12.5 around the forty-fifth. The halvings are all equal, as the first order requires, and it is the check the class prefers because it needs no logarithms.

A day on {{pianeta}} lasts {{giorno|0}} hours, so the half-life is about seven of the planet’s days: Saoirse notes both numbers, because the colony’s shifts follow the local day and the laboratory’s tables the terrestrial day.

## Third observation: the prediction {#previsione}

With the constant known, the concentration at any time can be calculated:

$$c(t) = 100\,e^{-0.0462\,t} .$$

On the ninetieth day the prediction gives 1.6 per cent. The probe, which went on measuring, recorded 1.5: the agreement is good, and confirms that the law holds over six half-lives, that is, over an interval in which the concentration has fallen almost seventy times.

Rasmus points out that a law checked over six half-lives is a solid law, while one checked over half a half-life cannot tell the first order from the zero order. It is the reason why kinetic measurements are designed by first asking how many half-lives one will be able to follow.

## Fourth observation: what the other cells say {#celle}

The other nine cells contained the same compound with different additives, and their constants go from 0.012 to 0.21 per day, that is, half-lives from sixty to three days. The best additive makes the film last twenty times as long as the worst.

The class notes that the quantity to compare, here, is the constant, never the time of a single measurement. Two cells read on the thirtieth day would give numbers that cannot be compared if the measurements had begun on different days, while constants can always be compared.

## Fifth observation: what is missing {#manca}

Rasmus asks what the table leaves out, and the students make a list. The temperature of the cell is missing, which on the surface varies by tens of degrees between day and night, and which affects the rate a great deal. The dose of light received is missing, because the reaction is started by the radiation of the star and a cell in the shade lasts longer. The uncertainty of each point is missing, which for a miniaturised spectrophotometer is a few per cent and grows when the concentration becomes small. Finally the check is missing that the compound disappears by decomposition instead of by sublimation, which at those temperatures and in a vacuum is far from excluded.

Saoirse confirms that the last objection is the most serious, and tells how it was closed: a control cell, screened from the light and kept at the same temperature, lost less than two per cent of its contents in sixty days.

## Sixth observation: what one does with the constant {#uso}

The class concludes by asking what use, in practice, the number found is. Saoirse lists three uses, which are the same in every laboratory.

The first is prediction, already seen: with the constant one calculates how much will be left at a future date, and decides when to replace a material or renew a stock.

The second is comparison. Two additives, two coatings or two storage conditions are compared by their constants, which are numbers independent of the quantity, of the moment when the measurement began and of the length of the trial. A comparison made on “how much is left today” would be meaningless, if the samples had been exposed on different days.

The third is feedback on the design. A constant very different from the one expected indicates that the mechanism is different from the one imagined, and prompts a search for the cause. In the ten cells of the sample carrier the constants cover a factor of twenty, and the best cell has an additive that absorbs the ultraviolet radiation before it reaches the compound: it is a physical protection instead of a chemical one, and this is understood from the fact that the constant depends on the transparency of the additive instead of on its reactivity.

Rasmus closes by observing that the series of sixty measurements, born to find out how long a film lasted, ended up also saying how to protect it.

## Questions {#esercizi}

::: esercizio The seventieth day [medio]
How much will be left in the cell on the seventieth day?
>>> soluzione
$100\,e^{-0.0462 \times 70} = 100\,e^{-3.23} \approx 4.0$ per cent.
:::

::: esercizio The best cell [medio]
A cell has a constant of 0.012 per day. What is its half-life, and after how many days is a quarter of the contents left?
>>> soluzione
$t_{1/2} = 0.693/0.012 \approx 58$ days; a quarter corresponds to two half-lives, about 116 days.
:::

::: esercizio The comparison between two cells [medio]
One cell has a constant of 0.021 and another of 0.084 per day. After how many days does the first arrive where the second arrives in ten?
>>> soluzione
In ten days the second falls to $e^{-0.84} = 0.43$. The first reaches that fraction after $0.84/0.021 = 40$ days, that is, four times as long, like the ratio between the constants.
:::
