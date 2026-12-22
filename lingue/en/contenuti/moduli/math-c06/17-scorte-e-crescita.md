---
id: m17
titolo: The ice stores and the growing colony
sottotitolo: [sottotitolo] How long a reserve lasts when consumption increases every year, and who has to decide
tipo: societa
livello: applica
minuti: 30
luogo: sito:miniera, sito:avamposto
concetti: exponential equations; growth factor and percentage rate; doubling time; rule of 70; limits of exponential growth and logistic model; natural logarithm
fonti: [fonti] Matematica di base, course book; A. A. Bartlett, Forgotten fundamentals of the energy crisis, American Journal of Physics 46 (1978); the data on the supplies are invented
c-Rs: 50000
c-C0: 500
c-Tc0: Rs/C0
c-r5: 0.05
c-T5: ln(1+r5*Rs/C0)/r5
c-r2: 0.02
c-T2: ln(1+r2*Rs/C0)/r2
c-R2: 2*Rs
c-T5b: ln(1+r5*R2/C0)/r5
c-d5: 70/5
---
## [tit] The reserve under the mine {#riserva}

Under the active mine of the area the geologists have found a layer of water ice mixed with rock: it is the main water reserve of the colony {{colonia}}, which obtains from it drinking water, oxygen and hydrogen. The estimates indicate about {{Rs}} tonnes of extractable water. Today the colony consumes about {{C0}} tonnes of it a year. A division gives the answer that appears in all the public speeches: the reserve is enough for {{Tc0|0}} years.

The supply officer, Amira Selassié, knows that the number is misleading. The colony is growing: new colonists arrive, new greenhouses open, new laboratories are built. In recent years the consumption of water has increased by about 5% a year. This module works out how long the reserve really lasts and discusses a question that mathematics on its own leaves open, that is who decides how much the colony should grow.

## [tit] The calculation with growing consumption {#calcolo}

If consumption grows continuously by 5% a year, the annual consumption after $t$ years is $C_0 e^{rt}$, with $r = 0.05$. The total consumption from the beginning up to time $T$ is the area under the consumption curve, which for an exponential equals

$$\int_0^T C_0 e^{rt}\,\mathrm{d}t = \frac{C_0}{r}\left(e^{rT} - 1\right).$$

The reserve runs out when the total consumption equals the reserve $R$. Solving the exponential equation with the logarithm we obtain the time of exhaustion:

$$T = \frac{1}{r}\,\ln\!\left(1 + \frac{rR}{C_0}\right).$$

With the numbers of the colony, $T \approx {{T5|0}}$ years. The reserve that is “enough for a hundred years” is enough for little more than a third of that time, if the growth of 5% continues. With a growth of 2% a year it would last about {{T2|0}} years.

## [tit] The discovery of a new reserve {#doppia}

One result of the calculation surprises anyone who sees it for the first time. Suppose that the geologists discover a second layer of ice, as large as the first, and that the reserve doubles. With constant consumption the duration would double, from a hundred to two hundred years. With consumption that grows by 5% a year the duration goes from {{T5|0}} to about {{T5b|0}} years: just a dozen years more. The reason is the doubling time of consumption, about {{d5|0}} years according to the rule of 70: at the end of the period the colony consumes in a few years as much as it had consumed in all the previous decades, and a double reserve is exhausted after just one more doubling of consumption.

The American physicist Albert Bartlett devoted many lectures and an article of 1978 to this fact, maintaining that the inability to understand the exponential function was one of the most serious problems of humanity. His favourite example was precisely this one: with constant growth in consumption, even enormous discoveries of new resources shift the moment of exhaustion only a little.

## [tit] What mathematics says and does not say {#limiti}

The calculation rests on assumptions that must be stated. It supposes that consumption grows at the same pace for decades, while the growth of a colony slows down when resources become scarce, as in the logistic model. It supposes that the water consumed is lost, while the colony recycles part of it, and more efficient recycling reduces net consumption. It supposes that the reserve is known precisely, while geological estimates have uncertainties of 20 or 30%. Every different assumption changes the result.

Mathematics, however, supplies a solid conclusion that withstands these uncertainties: as long as consumption grows exponentially, the duration of any finite reserve is governed by the logarithm of the reserve, and so it grows very slowly when the reserve increases. A policy that relied only on the discovery of new reserves, without acting on the growth of consumption, is bound to disappoint.

## [tit] The question for the colony {#domanda}

At this point the question leaves mathematics. The colony can choose between different paths, each with costs and benefits.

- **Slowing down growth**, for example by limiting the arrivals of new colonists. It lengthens the duration of the reserve, but reduces the number of people who can benefit from the colony and its ability to do research.
- **Reducing consumption per person**, with more thorough recycling. It requires investment and a certain discipline from everyone, but it does not limit growth.
- **Looking for other sources**, such as extracting water from hydrated minerals or the ice of the polar caps. It costs energy and time, and mathematics shows that on its own it shifts the problem only a little.
- **Accepting exhaustion**, planning to move the colony or to reduce it in a few decades’ time. It is a legitimate choice, if made knowingly.

Who should decide? The present inhabitants, who bear the restrictions, or should the people who will arrive count too, who will inherit the reserve that has been consumed? It is a question of fairness between generations that on Earth arises for aquifers, fossil fuels and the climate. Mathematics leaves the question open, but it prevents us from discussing it with wrong numbers: the “hundred years” of the public speech, compared with the {{T5|0}} of the calculation, changes the nature of the debate.

## Check questions {#controllo}

::: esercizio [blocco] The growth that stops [medio]
If the colony managed to stop the growth of consumption today, keeping consumption at {{C0}} tonnes a year, how long would the reserve last? And if it stopped it in fourteen years’ time, after consumption has doubled?
>>> soluzione
With today’s constant consumption the reserve lasts {{Tc0|0}} years. If the growth is stopped after one doubling, in the first fourteen years about $\frac{C_0}{r}(e^{0.7} - 1) \approx 10{,}000$ tonnes are consumed, and the rest, about 40,000 tonnes, is consumed at a rate of 1000 tonnes a year in about 40 years: fifty years or so in all.
:::

::: esercizio [blocco] The rule of 70 put to the test [base]
With a growth of 2% a year, in how many years does the consumption of water double?
>>> soluzione
About 70/2 = 35 years. The exact value is $\ln 2/0.02 \approx 34.7$ years with continuous growth.
:::
