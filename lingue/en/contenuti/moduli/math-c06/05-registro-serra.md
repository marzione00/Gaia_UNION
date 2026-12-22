---
id: m05
titolo: The register of the abandoned greenhouse
sottotitolo: [sottotitolo] Recognising exponential growth in data, and the moment when it stops being so
tipo: dati
livello: applica
minuti: 35
luogo: sito:serre-abbandonate, sito:serre
concetti: additive growth and multiplicative growth; growth factor and percentage rate; doubling time; semi-logarithmic graphs; limits of exponential growth and logistic model; natural logarithm
fonti: [fonti] Matematica di base, course book; P.-F. Verhulst, Notice sur la loi que la population suit dans son accroissement, Correspondance mathématique et physique 10 (1838); the greenhouse register is invented
c-K: 2400
c-N0: 30
c-r: 0.35
c-f2: exp(2*r)
c-t2: ln(2)/r
c-N2: K/(1+(K-N0)/N0*exp(-r*2))
c-N4: K/(1+(K-N0)/N0*exp(-r*4))
c-N6: K/(1+(K-N0)/N0*exp(-r*6))
c-N8: K/(1+(K-N0)/N0*exp(-r*8))
c-N10: K/(1+(K-N0)/N0*exp(-r*10))
c-N12: K/(1+(K-N0)/N0*exp(-r*12))
c-N14: K/(1+(K-N0)/N0*exp(-r*14))
c-N16: K/(1+(K-N0)/N0*exp(-r*16))
c-N18: K/(1+(K-N0)/N0*exp(-r*18))
c-N20: K/(1+(K-N0)/N0*exp(-r*20))
c-E20: N0*exp(r*20)
c-q24: N4/N2
c-q1012: N12/N10
c-q1820: N20/N18
c-rr: ln(N8/N0)/8
c-rr6: ln(f2*1.06)/2
c-td6: ln(2)/rr6
c-rr4: ln(f2/1.06)/2
c-td4: ln(2)/rr4
---
## [tit] What is left of the greenhouse {#serra}

The abandoned greenhouse of the area is a dome whose panels are opaque with dust, at the edge of the colony’s cultivated land. Inside there are still the empty tanks, encrusted with salts, and a work register on a terminal still powered by a small solar panel. For the last culture started before the greenhouse was abandoned, the register gives the mass of algae measured every two days. The agronomist Lina Ostrova has extracted the data for her students with a question: what happened, and what could have predicted it?

| Day | Mass of algae |
|---|---|
| 0 | {{N0}} g |
| 2 | {{N2|0}} g |
| 4 | {{N4|0}} g |
| 6 | {{N6|0}} g |
| 8 | {{N8|0}} g |
| 10 | {{N10|0}} g |
| 12 | {{N12|0}} g |
| 14 | {{N14|0}} g |
| 16 | {{N16|0}} g |
| 18 | {{N18|0}} g |
| 20 | {{N20|0}} g |

The register breaks off at day 20, with a note by the technician: “Nutrients exhausted, impossible to replenish them: the greenhouse is being closed and the cultures transferred.”

## [tit] First reading: the ratios {#rapporti}

The first step in recognising exponential growth is to work out the ratios between successive measurements made at equal intervals. If the ratios are constant, the growth is exponential; if the differences are, it is linear. Between day 2 and day 4 the ratio is about {{q24|2}}; between day 10 and day 12 it has fallen to {{q1012|2}}; between day 18 and day 20 it is just {{q1820|2}}. The ratios decrease regularly. The culture started with an almost exponential growth, with a factor close to 2 every two days, and then slowed down until it almost stopped.

The differences tell the same story from another point of view. At the beginning they grow: every two days the culture adds more mass than the time before. Between day 12 and day 14 the increase reaches its maximum, about four hundred grams; then the increases diminish. The point at which the absolute growth is fastest lies halfway between the initial mass and the final one: it is a property of the model that the next section presents.

## [tit] Second reading: the semi-logarithmic graph {#semilog}

When the natural logarithm of the mass is plotted against time, exponential growth becomes a straight line. For the first eight days the points lie to a good approximation on a line, and its slope measures the continuous growth rate. From the data of day 0 and day 8,

$$k \approx \frac{\ln(N_8/N_0)}{8} = \frac{\ln({{N8|0}}/{{N0}})}{8} \approx {{rr|3}} \text{ per day}.$$

The value corresponds to a doubling every $\ln 2/k$ days, about two days. After day 8 the points bend downwards from the line: the culture grows less and less than an exponential would. The semi-logarithmic graph makes visible the moment when the exponential model stops holding, which is hard to see on a normal graph.

## [tit] The model that explains the data {#logistica}

A culture of algae cannot grow exponentially for ever. At the initial rate, on day 20 the mass would have been $N_0 e^{20k} \approx {{E20|0}}$ grams, over thirty kilograms in a tank meant for a few. What slows the growth is the resources: the nutrients dissolved in the water, the light that reaches the depths, the carbon dioxide. The more algae there are, the fewer resources are left for each, and the growth rate decreases.

The simplest model that describes this brake was proposed in 1838 by the Belgian mathematician Pierre-François Verhulst for human populations, and is called the logistic model. The growth rate, instead of being constant, decreases in proportion to the quantity already reached, until it vanishes at a maximum value $K$, the carrying capacity of the environment. The solution is

$$N(t) = \frac{K}{1 + \dfrac{K - N_0}{N_0}\,e^{-rt}} .$$

For short times, when $N$ is much smaller than $K$, the formula behaves like the exponential $N_0 e^{rt}$. For long times it tends to $K$. Halfway, when $N = K/2$, the absolute growth is greatest. The data of the register are described very well by a logistic curve with initial rate $r = {{r|2}}$ a day and carrying capacity $K = {{K}}$ grams: it is the mass of algae that the nutrients available in the tank could support.

## [tit] Two measurements are not enough {#rumore}

Lina asks the class to imagine a technician who, on the second day, had wanted to predict everything with just two weighings. Every weighing in the register has an error: the greenhouse scale reads to a tenth of a gram, but the water that stays among the algae when they are taken out of the tank changes the mass by a few per cent. Suppose an error of 3% per weighing.

In the worst case the first weighing is read low and the second high, and the ratio of the two turns out about 6% greater than the true one. The estimated continuous rate becomes $\ln({{f2|2}} \cdot 1.06)/2 \approx {{rr6|3}}$ a day instead of {{r|2}}, and the doubling time falls from {{t2|2}} to {{td6|2}} days. With the error in the opposite direction the doubling time rises to {{td4|2}} days. A difference of a few hours may seem small, but it is repeated at every doubling: a prediction ten doublings ahead would be wrong by more than a day and a half.

The remedy is to use all the points. On the semi-logarithmic graph the measurements of the first eight days should lie on a straight line; the errors shift them a little above and a little below, at random. The line that passes closest to all the points, drawn by eye with a transparent ruler or calculated with the method of least squares, has a much more reliable slope than the one obtained from two points alone, because the errors of the single weighings tend to compensate. The slope between the first and the eighth day, {{rr|3}} a day, is already closer to the value of the model.

Lina adds a remark that holds for every set of data. The deviations from the line contain information: if they are distributed at random, above and below, they are errors of measurement; if after a certain day they are all on the same side, the model has stopped working. This is exactly what happens in the register after day 8.

## [tit] What could have predicted it {#previsione}

Reading the data suggests that the closure of the greenhouse was no sudden accident. Already on day 10 or 12 the ratios between successive measurements had fallen clearly below the initial value, and the semi-logarithmic graph was bending. A technician who had worked out the ratios would have seen that the culture was approaching the limit of its resources almost a week in advance, enough to dilute the culture, add nutrients or transfer part of it. The last note in the register says that replenishing the nutrients was impossible; the greenhouse store was probably empty.

Lina ends the lesson with a remark on method. An exponential model, fitted to the data of the first days, would have predicted enormous masses; the logistic model, fitted to all the data, predicts that the mass levels off. Neither of the two is “true” in absolute terms: they are descriptions of a phenomenon, valid within certain limits. The ability to notice, from the data, that a model has stopped working is one of the most important skills of those who work with numbers.

## Check questions {#controllo}

::: esercizio [blocco] Ratios and differences [base]
Why, in order to recognise exponential growth, do we look at the ratios between successive measurements instead of the differences?
>>> soluzione
Because in exponential growth equal intervals correspond to equal ratios, while the differences grow. Constant differences characterise linear growth instead.
:::

::: esercizio [blocco] The point of fastest growth [medio]
In the logistic model the absolute growth is greatest when the mass is half the carrying capacity. Between which days of the register does this happen, and do the data confirm it?
>>> soluzione
Half the carrying capacity is {{K}}/2 = 1200 g, reached between day 12 ({{N12|0}} g) and day 14 ({{N14|0}} g). The data confirm it: the largest increases, of about four hundred grams every two days, are observed between day 10 and day 14.
:::

::: esercizio [blocco] Random or systematic deviations [medio]
On a semi-logarithmic graph, the points of days 0, 2, 4, 6 lie alternately above and below the line drawn; those of days 10, 12, 14 all lie below it, further and further away. What can be concluded about the two groups of points?
>>> soluzione
In the first group the deviations change sign and stay small: they are compatible with errors of measurement around exponential growth. In the second group the deviations all have the same sign and grow: the growth is slowing down systematically, and the exponential model has to be replaced, for example with the logistic one.
:::
