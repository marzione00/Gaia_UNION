---
id: m04
titolo: A hundred and twenty radioactive dice
sottotitolo: [sottotitolo] An experiment with chance to understand decay and half-life
tipo: esperimento
livello: applica
minuti: 45
luogo: minore:attrezzatura
concetti: half-life; exponential function and its graph; radioactive decay and dating; semi-logarithmic graphs; natural logarithm
fonti: [fonti] Matematica di base, course book; National Nuclear Data Center, Brookhaven National Laboratory, data on potassium-40; the classic activity of simulating decay with dice, widespread in introductory courses of physics and chemistry
c-N0: 120
c-p: 1/6
c-q: 1-p
c-thalf: ln(2)/ln(1/q)
c-e3: N0*q^3
c-e6: N0*q^6
c-e10: N0*q^10
c-slope: ln(q)
c-sigma: sqrt(N0*q^3*(1-q^3))
c-tK: 1.248
c-ratioK: 0.25
c-ageK: tK*ln(1/ratioK)/ln(2)
---
## [tit] The crates of the drill {#trivella}

Beside the first expedition’s abandoned drill, on its rusty tripod, the crates of samples are still there: cylinders of rock extracted from underground, labelled with their depth. The colony’s geologist, Pavel Okonkwo, uses them for a question that fascinates all the inhabitants: how old are the planet’s rocks? The method he uses is based on the radioactive decay of certain isotopes, which follows an exponential law. Before applying it, Pavel offers the students an experiment that is done with a bag of dice and that contains, in miniature, all the mathematics of the method.

## [tit] The experiment {#esperimento}

We need 120 six-sided dice, a surface to throw them on and a sheet of paper for noting the results. Each die represents a radioactive nucleus. The rules are these.

1. Throw all the dice.
2. The dice that show a six have “decayed”: remove them and set them aside.
3. Count the dice left and note the number.
4. Throw the remaining dice again, and repeat until very few are left.

Each throw represents an interval of time. In each throw every die has probability $1/6$ of decaying, regardless of how many throws it has already survived: a die that has resisted ten times has the same probability of showing a six at the next throw as a new die. It is the same property as that of radioactive nuclei, which always stay “young”; the probability of decaying in the next second is the same for a nucleus just formed and for one that has existed for billions of years.

## [tit] The results of a class {#risultati}

A class of the colony’s school carried out the experiment and obtained:

| Throw | Dice left | Expected value |
|---|---|---|
| 0 | 120 | 120 |
| 1 | 97 | 100 |
| 2 | 85 | 83.3 |
| 3 | 71 | {{e3|1}} |
| 4 | 60 | 57.9 |
| 5 | 49 | 48.2 |
| 6 | 39 | {{e6|1}} |
| 7 | 33 | 33.5 |
| 8 | 29 | 27.9 |
| 9 | 22 | 23.3 |
| 10 | 18 | {{e10|1}} |

The expected value is worked out with the exponential law. If at each throw every die survives with probability $q = 5/6$, the expected number of dice after $n$ throws is

$$N(n) = N_0\, q^n = 120\left(\frac56\right)^n .$$

The observed data follow the expected value closely, but with deviations of a few units: at the first throw 23 decayed instead of the 20 expected, at the second 12 instead of about 17. The deviations are the effect of chance. Probability theory makes it possible to estimate their size: after three throws, for example, the typical deviation expected is about {{sigma|1}} dice. The deviations observed are of this order, and so the data are compatible with the model.

## [tit] The semi-logarithmic graph {#grafico}

Plotted on a normal graph, the data draw a curve that falls quickly at the beginning and then more and more slowly. It is hard to judge by eye whether the curve is an exponential or some other decreasing curve. The method used by scientists consists in representing the logarithm of the data. Applying the natural logarithm to the expected law,

$$\ln N(n) = \ln N_0 + n\ln q,$$

we obtain a relation of the first degree in $n$: in the plane with $n$ on the horizontal axis and $\ln N$ on the vertical one the points must line up on a straight line, with slope $\ln q = \ln(5/6) \approx {{slope|3}}$. A graph of this type is called semi-logarithmic, because only one of the two axes is logarithmic.

Working out $\ln N$ for the class’s data, from $\ln 120 \approx 4.79$ to $\ln 18 \approx 2.89$, and drawing the line that passes best among the points, the students found a slope of about $-0.19$, close to the theoretical value. The line also made it possible to recognise an anomalous point, the second throw, which falls a little above the line: a fluctuation of chance, which is made up for in the following throws.

::: metodo [blocco] Reading a slope on a semi-logarithmic graph
We choose two points of the line, far apart and different from the data points, and work out the ratio of the difference of the ordinates to the difference of the abscissae. On semi-logarithmic paper, where the vertical axis shows the values of $N$ directly with logarithmic spacing, we work out $(\ln N_2 - \ln N_1)/(n_2 - n_1) = \ln(N_2/N_1)/(n_2 - n_1)$.
:::

## [tit] The half-life of the dice {#dimezzamento}

After how many throws are half of the dice left on average? We have to solve $q^{n} = 1/2$:

$$n_{1/2} = \frac{\ln 2}{\ln(1/q)} = \frac{\ln 2}{\ln(6/5)} \approx {{thalf|2}} \text{ throws}.$$

The result can be checked on the data: after four throws 60 were left, exactly half of the 120 at the start; after eight, 29, about a quarter. The half-life is the same from whatever moment we start, because the probability of decaying stays the same over time: from 60 dice we go down to about 30 in another four throws, from 30 to about 15 in another four.

With the dice the half-life is about four throws. With a twenty-sided die, decayed when it shows a twenty, it would be about $\ln 2/\ln(20/19) \approx 13.5$ throws: a smaller probability of decay corresponds to a longer half-life. Radioactive nuclei behave like dice with an enormous number of faces: for potassium-40 the probability of decaying in one year is so small that the half-life exceeds a billion years.

## [tit] From rocks to dice, and back {#rocce}

Pavel uses precisely potassium-40, present in small quantities in many minerals, to date the planet’s volcanic rocks. The half-life of potassium-40 is about {{tK|3}} billion years. When a lava solidifies, the potassium-40 is trapped in the crystals, and from that moment it decays, turning partly into argon-40, a gas that is trapped too. By measuring how much potassium-40 is left and how much argon has formed, we obtain the fraction of the original nuclei still present, and from it the time elapsed.

For a sample in which a quarter of the original nuclei were left, two half-lives would have elapsed, and the age of the rock

$$t = t_{1/2}\,\frac{\ln(1/0.25)}{\ln 2} = 2\,t_{1/2} \approx {{ageK|2}} \text{ billion years}.$$

The real method requires some corrections, because potassium-40 decays in two different ways and only one produces argon, and because we must rule out that part of the argon has escaped from the rock. The underlying mathematics, however, is that of the dice: exponential decay, half-life, logarithms to solve the equation in the unknown time.

## Check questions {#controllo}

::: esercizio [blocco] Almost all the dice [medio]
After how many throws do we expect only one die to be left out of the initial 120?
>>> soluzione
We have to solve $120(5/6)^n = 1$, that is $n = \ln 120/\ln(6/5) \approx 26$ throws. The result is an expected value: in the real experiment the last die may last several throws more or less, because with few dice the fluctuations of chance are large compared with the numbers at play.
:::

::: esercizio [blocco] The die that resists [base]
A die has survived ten throws without showing a six. What is the probability that it decays at the next throw?
>>> soluzione
It is $1/6$, as for any other die. The throws are independent and the die has no memory; this is the property that makes the decay exponential and the half-life constant.
:::
