---
id: m05
titolo: A basalt sample at the Excubitorium Lolo
sottotitolo: A laboratory on the cooling of a sample of volcanic rock; the measurements of temperature, the constant ratios between equal intervals, the law of composition that determines an exponential, the logarithm that straightens the data, the estimate of the constant and the halving time of the difference
tipo: laboratorio
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: exponential and composition law; first-order differential equations; derivative as linear approximation; convergence and tolerance
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs “L’esponenziale determinata dalla composizione del tempo” and “Quando l’incognita è una funzione del tempo”, and problems AV-P04.05 and AV-P04.08; Newton’s law of cooling; the measurements of the sample are invented
---
## A rock fresh from the furnace {#campione}

The Excubitorium Lolo stands a kilometre and a half from the colony {{colonia}}. Eleven researchers study there the activity of the volcanic cones and a species that lives only on this planet, and their data reach the colony through the outpost’s aerial and a radio link. Olimpia Sbaraglia, who works at the outpost, studies how newly erupted lava cools, and to understand it she uses samples of basalt heated in a laboratory furnace. She invites Gilberta Mazzocchi’s class to repeat one of her tests.

The materials are simple: a basalt sample of a few hundred grams, a furnace, a thermocouple inserted in a hole at the centre of the sample, a stopwatch and a spreadsheet. The laboratory room is kept at 25 degrees. The sample is brought to 400 degrees, taken out of the furnace and placed on a ceramic support; from that moment the temperature is read every five minutes.

## The measurements {#misure}

Ninfa Bellagamba reads the thermocouple, a classmate writes. The temperatures, rounded to the degree, are these.

| time (min) | 0 | 5 | 10 | 15 | 20 | 30 |
|---|---|---|---|---|---|---|
| temperature (°C) | 400 | 252 | 164 | 108 | 76 | 44 |
| difference from the room (°C) | 375 | 227 | 139 | 83 | 51 | 19 |

The sample cools quickly at the beginning and more and more slowly afterwards. In the first five minutes it loses 148 degrees, between minute 15 and minute 20 only 32. Gilberta asks the class to look at the third row, the difference between the temperature of the sample and that of the room, and to divide every value by the previous one.

## Constant ratios {#rapporti}

Ninfa works out the ratios between successive differences, five minutes apart: $227/375\approx0.605$, $139/227\approx0.612$, $83/139\approx0.597$, $51/83\approx0.614$. The four numbers oscillate around 0.607. Between minute 20 and minute 30, an interval twice as long, the ratio is $19/51\approx0.373$, close to the square of 0.607, which is about 0.368. In every five-minute interval the difference is reduced by the same fraction, regardless of how hot the rock is at the beginning of the interval.

Gilberta explains what this observation means. Let $F(t)$ be the factor by which the difference is multiplied in a time $t$. If the effect of two successive intervals depends only on their duration, we have
$$F(s+t)=F(s)\,F(t),\qquad F(t)>0.$$
Many things follow from this law of composition. With $s=t=0$ we obtain $F(0)=1$; repeating the five-minute interval $n$ times the factor becomes $F(5)^n$; dividing five minutes into $q$ equal parts, every part has factor $F(5)^{1/q}$. In this way the factor is determined for every rational time, and if $F$ is continuous, which for a temperature is natural, it is determined for every time: $F(t)=a^t$, with $a=F(1)$. Writing $a=e^{-k}$, the difference from the room is
$$D(t)=375\,e^{-kt}.$$
A global law, the composition of intervals, produces a local law: differentiating, $D'(t)=-k\,D(t)$. The rate of cooling is proportional to the difference in temperature, as Newton’s law of cooling states.

## Straightening the data {#logaritmo}

To estimate $k$ it is best to transform the exponential into a line. The natural logarithm of the difference is $\ln D(t)=\ln375-k\,t$, a first-degree function of time. Ninfa works out the logarithms of the measured differences: about 5.93, 5.42, 4.93, 4.42, 3.93 and 2.94. On a graph with time on the horizontal axis the points lie almost on a line, which falls by about 0.50 every five minutes. The slope is about $-0.100$ per minute, and so $k\approx0.100$ per minute. The number $k$ has the dimensions of the inverse of a time, because the exponent $kt$ must be a pure number.

Gilberta has the estimate checked with the ratios: with $k=0.1$ the factor for five minutes is $e^{-0.5}\approx0.607$, exactly the mean found. Two roads, the ratios and the line of the logarithms, give the same constant.

## The halving time {#dimezzamento}

Olimpia asks after how long the difference from the room is halved. We need $e^{-kT}=\tfrac12$, that is $T=\ln2/k\approx6.9$ minutes. The same duration holds for any starting level: from 375 to about 188 degrees of difference it takes 6.9 minutes, and as many from 50 to 25. It is the signature of the multiplicative law.

The class uses the model for a prediction: at minute 40 the difference should be $375\,e^{-4}\approx6.9$ degrees, and the sample should show about 31.9 degrees. Ninfa reads the thermocouple at minute 40 and finds 32. The model predicts well, at least as long as the hypotheses remain valid. Olimpia warns that at very high temperatures rock loses energy mainly by radiation, which grows like the fourth power of the absolute temperature, and Newton’s law becomes less precise; this is why her furnace goes up only to 400 degrees, far from the 1100 of real lava.

## The uncertainties of the laboratory {#incertezze}

Ninfa notes that the last measurements are the most delicate. The thermocouple reads the temperature with an uncertainty of about one degree. When the difference from the room is 375 degrees, one degree of error changes the logarithm by about $1/375$, less than three thousandths; when the difference is 19 degrees, it changes it by about $1/19$, five hundredths. Gilberta explains that the derivative of the logarithm, $1/D$, measures precisely this sensitivity: the smaller the difference, the more a fixed absolute error weighs on the logarithm. To estimate $k$ it is therefore best to give more weight to the initial measurements, or to stop before the difference becomes too small. Olimpia adds a second reason for caution: the temperature at the centre of the sample and the one at the surface differ, at the beginning, by a few degrees, and the model with a single temperature holds better when the sample has evened out a little.

## The equation behind the measurements {#equazione}

Gilberta writes the equation for the temperature $y$ of the sample, with the room at temperature $b$: $y'=-k\,(y-b)$. With the initial datum $y(0)=y_0$ the solution is $y(t)=b+(y_0-b)\,e^{-kt}$, and it is checked by differentiating. Every solution approaches the temperature of the room, and none reaches it in a finite time. Ninfa asks when the sample can be called cold. Gilberta answers that a tolerance has to be fixed: if it is enough to be within one degree of the room, we need $375\,e^{-0.1t}\le1$, that is $t\ge10\ln375\approx59$ minutes. With a tolerance of a tenth of a degree 23 more minutes are needed.

## What remains {#bilancio}

If in equal intervals of time a quantity is always reduced by the same fraction, the law of composition $F(s+t)=F(s)F(t)$ and continuity impose an exponential. The logarithm transforms the exponential into a line, whose slope gives the constant $k$, and the halving time $\ln2/k$ is the same at every level. The cooling of a sample towards the temperature of the room solves the equation $y'=-k(y-b)$, and its approach to equilibrium is described with a tolerance fixed in advance.

## Check questions {#controllo}

::: esercizio A law of composition [base]
A positive and continuous function satisfies $F(s+t)=F(s)F(t)$ and $F(2)=9$. Find $F(1)$, $F(\tfrac12)$, $F(-1)$ and $F(t)$.
>>> soluzione
$F(1)^2=F(2)=9$ and $F(1)>0$, so $F(1)=3$; $F(\tfrac12)=\sqrt3$; $F(-1)=1/F(1)=\tfrac13$; in general $F(t)=3^t$.
:::

::: esercizio A constant input and a loss [medio]
Solve $y'=2-y$ with $y(0)=5$, and find the first instant at which $|y(t)-2|\le0.03$.
>>> soluzione
$y(t)=2+3e^{-t}$. We need $3e^{-t}\le0.03$, that is $e^{-t}\le0.01$, that is $t\ge\ln100\approx4.61$. The threshold is a tolerance on the approach to equilibrium, which is never reached exactly.
:::

::: esercizio A larger sample [medio]
A larger sample of basalt has a halving time of the difference of 14 minutes. What is $k$, and what difference is left after 42 minutes starting from 375 degrees?
>>> soluzione
$k=\ln2/14\approx0.0495$ per minute. After 42 minutes, three halvings: $375/8\approx47$ degrees.
:::
