---
id: m18
titolo: Problems
sottotitolo: [sottotitolo] Fifteen problems on three levels, from the codes of the radio room to the storms of a whole year, with the miners of the sea floor, the domes of the stromatolites, a test on the seedlings of the greenhouses, the chevalier’s dice and the water consumption of the families
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: product rule for counting; permutations of k objects; permutations with repetition; combinations; binomials and Pascal's triangle; classical probability; union and complement; conditional probability; independence; Bayes' formula; binomial distribution; frequency distributions and histograms; mean, median and mode; variance and standard deviation; conclusions proportionate to the data
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Ripasso e collegamenti” and “Quesiti a scelta multipla”; original problems written for this planet
c-nd: year*24/dayH
c-ns: year*24/dayH*0.2
c-sd: sqrt(year*24/dayH*0.16)
---
## The data {#dati}

The problems are set in {{colonia}} and its surroundings. A day of the planet lasts {{dayH|2}} hours, a year {{year|0}} Earth days. In the Fodina Tense eleven people work, extracting ore from the coastal sea floor. Along the shore the Crustae Fenza form forty layered domes, up to 1.7 m high. The radio room records the messages of the day and of the night, and the colony’s greenhouses check the seedlings before transplanting them. The data needed are given in the texts.

## How to check a result {#verifica}

In a counting problem it is best to ask at once whether the order matters and whether repetitions are allowed, and to try the formula on a case small enough to be listed by hand. A probability must lie between 0 and 1, and the probabilities of cases that exclude one another and cover all the possibilities must add up to 1. For a conditional probability, write down explicitly which group is in the denominator. A mean should be compared with the data: it must fall between the minimum and the maximum value, and a standard deviation larger than the range of the data signals a calculation error.

## Basic level {#base}

::: esercizio [blocco] Codes of four letters [base]
The radio room uses codes of four letters chosen from 26. How many codes can be formed with repetitions allowed? And with four letters all different?
>>> soluzione
With repetitions $26^4=456{,}976$. With different letters $26\cdot25\cdot24\cdot23=358{,}800$.
:::

::: esercizio [blocco] The anagrams of LAGUNA [base]
How many anagrams, meaningless ones included, does the word LAGUNA, the Italian for lagoon, have?
>>> soluzione
Six letters with the A repeated twice: $6!/2!=720/2=360$.
:::

::: esercizio [blocco] Two dice [base]
Two dice are thrown. What is the probability that the sum is at least 10?
>>> soluzione
Of the 36 equally probable pairs, three give 10, two give 11 and one gives 12: probability $6/36=1/6$.
:::

::: esercizio [blocco] Five domes [base]
Five domes of the stromatolites are 1.2, 0.8, 1.7, 0.9 and 1.4 m high. Work out the mean and the median of the heights.
>>> soluzione
Sum 6.0 m, mean 1.2 m. In order 0.8, 0.9, 1.2, 1.4, 1.7: the median is 1.2 m.
:::

::: esercizio [blocco] Three alarm stations [base]
Three independent alarm stations each report an approaching storm with probability 0.85. What is the probability that at least one reports it?
>>> soluzione
By the complement: $1-0.15^3=1-0.003375\approx0.9966$.
:::

## Intermediate level {#medio}

::: esercizio [blocco] A shift with the team leader [medio]
From the eleven miners of the Fodina Tense a shift of four people is formed, one of whom acts as team leader. In how many ways? Check the result by counting in two different ways.
>>> soluzione
Choosing first the team leader and then the three companions: $11\cdot\binom{10}3=11\cdot120=1320$. Choosing first the group and then the team leader within it: $\binom{11}4\cdot4=330\cdot4=1320$.
:::

::: esercizio [blocco] Coarse grains [medio]
In a dune a grain exceeds 0.3 mm with probability 0.2, independently of the others. Out of six grains taken at random, what is the probability that exactly two exceed 0.3 mm? And that at least one does?
>>> soluzione
$\binom62\,0.2^2\,0.8^4=15\cdot0.04\cdot0.4096\approx0.246$. At least one: $1-0.8^6\approx1-0.262=0.738$.
:::

::: esercizio [blocco] Wrong messages [medio]
In one week the radio room received 200 messages, 120 by day and 80 by night; 6 daytime messages and 10 night-time ones contained errors. Work out the probability that a night-time message contains errors and that a message with errors arrived at night.
>>> soluzione
$P(\text{error}\mid\text{night})=10/80=0.125$. $P(\text{night}\mid\text{error})=10/16=0.625$. The denominators are different groups: the messages of the night and the messages with errors.
:::

::: esercizio [blocco] Variance of five data [medio]
Work out the variance and the standard deviation of the values 4, 6, 6, 8, 11.
>>> soluzione
Mean $35/5=7$. Deviations $-3$, $-1$, $-1$, 1, 4, with squares that add up to 28. Variance $28/5=5.6$, standard deviation $\sqrt{5.6}\approx2.37$.
:::

::: esercizio [blocco] A coefficient of the binomial [medio]
Find the coefficient of $x^3$ in the expansion of $(1+2x)^5$.
>>> soluzione
The term is $\binom53(2x)^3=10\cdot8\,x^3$: the coefficient is 80.
:::

## Advanced level {#avanzato}

::: esercizio [blocco] The test of the seedlings [avanzato]
In the greenhouses a fungus affects 2% of the seedlings. A test detects it in 95% of the diseased seedlings, and gives a false positive in 4% of the healthy ones. A seedling tests positive: what is the probability that it is diseased?
>>> soluzione
$P(+)=0.02\cdot0.95+0.98\cdot0.04=0.019+0.0392=0.0582$. By Bayes’ formula $P(\text{diseased}\mid+)=0.019/0.0582\approx0.33$. Two positives out of three are false, because the healthy seedlings are far more numerous.
:::

::: esercizio [blocco] The chevalier’s dice, reversed [avanzato]
How many throws of two dice are needed, at the least, for the probability of obtaining at least one double six to exceed one half?
>>> soluzione
We need $1-(35/36)^n>\tfrac12$, that is $(35/36)^n<\tfrac12$, that is $n>\dfrac{\ln2}{\ln(36/35)}\approx\dfrac{0.6931}{0.02817}\approx24.6$. 25 throws are needed: with 24 the probability is about 0.491, with 25 about 0.506.
:::

::: esercizio [blocco] Sixteen steps [avanzato]
A molecule makes a random walk of sixteen steps in one dimension, up or down with the same probability. What is the probability that it returns to its starting height? And that it moves away by at least eight steps?
>>> soluzione
Return: $\binom{16}8/2^{16}=12{,}870/65{,}536\approx0.196$. A distance of at least eight steps means at most four steps in one direction: $2\,(1+16+120+560+1820)/65{,}536=5034/65{,}536\approx0.077$.
:::

::: esercizio [blocco] The storms of a year [avanzato]
In a long season, a storm arrives on average one planetary day in five, and suppose the days to be independent. How many days of the planet does a year have? How many storms are expected in a year, and with what standard deviation? Is a year with 240 storms surprising?
>>> soluzione
A year contains ${{year|1}}\cdot24/{{dayH|2}}\approx{{nd|0}}$ days of the planet. The number of storms follows the binomial distribution with $p=0.2$: expected value about {{ns|0}}, standard deviation $\sqrt{np(1-p)}\approx{{sd|1}}$. A year with 240 storms departs from the expected value by more than two and a half standard deviations: with independent days it would be rare, and it would suggest rather that storms arrive in groups or that the probability changes with the seasons.
:::

::: esercizio [blocco] Water consumption [avanzato]
Fifty families of the colony declare their daily water consumption: 8 between 0 and 100 litres, 22 between 100 and 200, 15 between 200 and 300, 5 between 300 and 500. Estimate the mean with the midpoints of the classes, find the class that contains the median and estimate the median. What height should be given to the rectangle of the last class in a histogram?
>>> soluzione
Estimated mean $(50\cdot8+150\cdot22+250\cdot15+400\cdot5)/50=9450/50=189$ litres. The median falls between the twenty-fifth and the twenty-sixth family, in the class 100–200, which starts after the first 8; interpolating, about $100+\dfrac{25-8}{22}\cdot100\approx177$ litres. The last class is 200 litres wide: its height is the density $5/200=0.025$ families per litre, against $22/100=0.22$ for the most populated class. Using the height 5 would make the last class look more crowded than it is.
:::
