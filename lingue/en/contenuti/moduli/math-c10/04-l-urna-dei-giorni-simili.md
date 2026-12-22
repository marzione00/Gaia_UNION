---
id: m04
titolo: The urn of similar days
sottotitolo: [sottotitolo] The weather station’s forecast “seventy per cent chance of rain” as a draw from an urn of similar days: the composition of the urn as a probability, repeated draws as successive days, the check on frequencies and the points where the weather stops behaving like an urn
tipo: analogia
livello: base
minuti: 30
luogo: sito:stazione
concetti: classical probability; relative frequency and the law of large numbers; independence; sample space and events
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Modelli di probabilità”, “Condizionamento e indipendenza” and “Probabilità teorica e frequenza osservata”; the station’s data are invented
---
## [tit] A forecast to be understood {#previsione}

The Statio tempestatum Risol works on its own, and the technicians of {{colonia}} visit it once a month. At the surface it records on average {{Tc|0}} degrees and {{pBar|2}} bar. Every evening the forecast for the next day appears on its screen, and tonight it says: “rain, seventy per cent”. Ippolito Gualandi, who accompanies the technician with Annunziata Varchi, asks what it means. Tomorrow it will rain or it will not, he says, and the seventy per cent will be nowhere to be seen.

Annunziata answers with an image.

## [tit] The urn {#urna}

The station keeps the records of many years. Among all the past days it chooses those that resembled today: same season, similar fall in pressure, wind from the same direction, close humidity. Let us imagine putting into an urn one ball for each of those days, red if the next day it rained, white if it did not. If there are 70 red balls and 30 white ones in the urn, the forecast says that tomorrow is like drawing a ball at random from that urn.

The analogy translates every part of the forecast. The composition of the urn is the probability: 70 red balls out of 100 correspond to a probability of 0.7. The draw is tomorrow, a single day, which will give a single colour. The seventy per cent describes the urn, and no single draw shows it: tomorrow it will rain or it will not, just as a ball is either red or white.

Ippolito then asks how a forecast can be checked, if the next day always half contradicts it. Annunziata answers that the check concerns the urn, never the single ball.

## [tit] The check on frequencies {#frequenze}

The technician opens the archive of the forecasts. Over the last three years the station forecast “seventy per cent” on 50 evenings, and the next day it rained 33 times: a frequency of $33/50=66\%$. It forecast “twenty per cent” on 40 evenings, and it rained 9 times, 22.5%. The observed frequencies are close to the probabilities announced, and meteorologists say that the forecast is well calibrated.

The check follows the same logic as repeated draws. Drawing a ball many times from an urn with 70 red balls out of 100, putting it back every time, the fraction of red balls approaches 0.7 as the draws increase: it is the law of large numbers. Over 50 evenings we expect a frequency close to 70%, with deviations of a few points: 66% is a normal result, while 40% would signal a wrong urn, that is a forecasting method to be corrected.

Annunziata adds that a “seventy per cent” forecast followed by a dry day is perfectly consistent: it has to happen about three times in ten. A station whose seventy per cent forecasts always came true would be badly calibrated, because it would be announcing probabilities that are too low.

## [tit] Two days in a row {#due}

Ippolito wants to know the probability of two rainy days in a row, if both have a forecast of seventy per cent. With the urn, it would be like drawing twice and putting the ball back: $0.7\cdot0.7=0.49$. The technician shakes his head. Rainy days tend to follow one another, because a disturbance often lasts more than a day, and the two days are not independent like two draws. In the archive, after a day of rain forecast at seventy per cent, the following day, with the same forecast, was rainy more often than seven times in ten.

Here the analogy shows its first limit: draws from an urn with replacement are independent, the days of the weather are not. To calculate the probability of two rainy days we need the conditional probability of the second day, knowing that the first was rainy, which the archive makes it possible to estimate.

## [tit] Where the urn is not enough {#limiti}

Annunziata asks the class to list the other limits. The composition of an urn is known exactly, while that of the urn of similar days is estimated, and depends on which days are considered similar: a stricter criterion gives a smaller urn and a more uncertain estimate, a broader one mixes different days. The weather, moreover, changes over the years, and an old archive might describe a climate different from the present one. Finally, no day is really repeated: the urn collects days that are alike, never identical, and the exact prediction of the single day stays out of reach of the model.

The technician adds that modern forecasts go beyond searching for similar days in the archive: they calculate the evolution of the atmosphere with the laws of physics, many times with slightly different initial conditions, and count in how many simulations it rains. The urn, in that case, is made of simulated futures instead of past days, and the meaning of the seventy per cent stays the same.

## [tit] The urn and the shared alarm {#allarme}

On the way back the technician meets Oseme, whom the village has put in charge of following the shared storm alarm system. The alarm goes off when the storm forecast exceeds thirty per cent, and Oseme wants to know how many times the village must expect an alarm for nothing. Annunziata answers with the urn: if in one season the alarm goes off on twenty evenings with forecasts of around thirty per cent, the storm arrives on average on about six of those evenings, and on the other fourteen the sea stays calm. Alarms for nothing are the price of a low threshold, chosen because a storm without an alarm costs much more than a night of useless preparations. Raising the threshold would reduce the alarms for nothing and increase the storms not reported. The choice of the threshold is a decision about the value of the two errors, and probability serves to say how many errors of each type to expect.

## What remains {#bilancio}

A probability describes an urn, that is a set of similar cases, and the single case has only one outcome. A probabilistic forecast is checked on the frequencies of many forecasts of the same value, and good calibration requires that dry days after a seventy per cent forecast should occur about three times in ten. The analogy with the urn works as long as the cases are independent and the composition of the urn is known; the weather has a memory, and the urn of similar days is estimated with an uncertainty. Before leaving, the technician looks at the screen again: the forecast for tomorrow has risen to seventy-five per cent.

## Check questions {#controllo}

::: esercizio [blocco] A calibration [base]
On 80 evenings with a “forty per cent” forecast it rained the next day 30 times. Does the forecast seem well calibrated?
>>> soluzione
The frequency is $30/80=37.5\%$, close to 40%: the calibration is good.
:::

::: esercizio [blocco] Two draws [base]
From an urn with 3 red balls and 7 white ones two balls are drawn, putting back each time the ball drawn. What is the probability of two white ones? And of at least one red one?
>>> soluzione
Two white ones: $0.7\cdot0.7=0.49$. At least one red one: $1-0.49=0.51$.
:::

::: esercizio [blocco] A dry day [base]
With a rain forecast of seventy per cent, what is the probability of a dry day? Out of 30 evenings with that forecast, how many dry days are to be expected?
>>> soluzione
$1-0.7=0.3$; out of 30 evenings about $30\cdot0.3=9$ dry days.
:::
