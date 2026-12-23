---
id: m09
titolo: Mr Clock
sottotitolo: Discovery told in the camp of the first expedition, where the ship’s log preserves the comparison between a clock left in orbit and one taken down to the ground, to retrace the experiment with which Joseph Hafele and Richard Keating carried four atomic clocks around the world on scheduled flights in 1971, with a seat booked for each
tipo: scoperta
livello: base
minuti: 30
luogo: sito:spedizione
concetti: time dilation; twin paradox; relativity and satellite navigation
fonti: Book of the galaxy, chapter “Special relativity”, paragraphs “Time dilation” and “The twin paradox and interstellar travel”; for the history, the articles by Hafele and Keating in Science of 1972 and the statement of the United States Naval Observatory for the fiftieth anniversary of the experiment
c-gm: g*(R*1000)^2
c-ro: R+400
c-vo: sqrt(gm/(ro*1000))
c-srd: vo^2/(2*299792458^2)*86400e6
c-grd: gm/299792458^2*(1/(R*1000)-1/(ro*1000))*86400e6
c-netd: srd-grd
c-n30: netd*30
---
## The expedition’s log {#registro}

The camp of the first expedition is a group of abandoned modules on a terrace above the river, upstream from {{colonia}}. Velio Gherardini has gone up there with Ivano Calamai to recover the ship’s archive, and among the files of the control room he has found a table that made him smile. The expedition had brought two twin atomic clocks: one stayed on the ship in low orbit, at an altitude of 400 kilometres, the other went down with the camp. After thirty days the two clocks were compared by radio. The one in orbit had fallen behind by about half a millisecond.

Ivano asks whether it is a fault. Velio does the calculation. In low orbit the ship travelled at about {{vo|0}} metres per second, and time dilation slowed its clock by about {{srd|1}} microseconds a day; altitude, by general relativity, speeded it up by about {{grd|1}}. In such a low orbit speed wins: the orbiting clock lost about {{netd|1}} microseconds a day, that is about {{n30|0}} in thirty days. The expedition’s log, Velio concludes, is a small replica of a famous experiment, done on Earth with four clocks and an air ticket.

## A physicist, an astronomer and four clocks {#idea}

At the end of the 1960s Joseph Hafele, a physicist at Washington University in St Louis, realised that portable caesium atomic clocks, which had recently come onto the market, were precise enough to reveal relativistic effects on a scheduled flight. For a year he looked in vain for someone to finance the idea. Then, after one of his lectures, he was approached by Richard Keating, an astronomer at the United States Naval Observatory, who looked after the clocks of the official American time. Keating obtained 8000 dollars from the navy’s research office.

Of that sum, 7600 dollars went on the air tickets. The clocks were four, each the size of a suitcase, too delicate to travel in the hold, and two cabin seats were bought for them on every flight. On the tickets, beside the names of the two scientists, there appeared for two seats a passenger called “Mr. Clock”.

## Two trips around the world {#viaggi}

On 4 October 1971 Hafele and Keating left Washington heading east with the four clocks, on ordinary scheduled flights, and went around the world in 65.4 hours, of which 41.2 in the air. On 13 October they left again heading west and completed a second trip in 80.3 hours, of which 48.6 in the air. Each time, on their return, they compared the clocks that had flown with those that had stayed at the Naval Observatory.

The comparison required a common frame of reference. Seen from a frame that does not rotate with the Earth and has its origin at its centre, the clocks on the ground move eastwards with the ground. An aeroplane flying east goes faster than they do, and its clock slows down more; an aeroplane flying west goes slower, and its clock slows down less. To this is added the effect of altitude, which makes the clocks beat faster ten kilometres up.

## The results {#risultati}

The calculations predicted that the clocks on the eastward trip would lose about 40 nanoseconds, with an uncertainty of 23, and that those on the westward trip would gain about 275, with an uncertainty of 21. The uncertainties came above all from the imperfect knowledge of the routes, altitudes and speeds of the aeroplanes. The clocks lost 59 nanoseconds going east and gained 273 going west, with uncertainties of 10 and 7. The results were published in the journal Science on 14 July 1972.

The experiment, one of the cheapest ever done to test a fundamental theory, showed with real clocks, carried around by the experimenters themselves, what the twin paradox predicts: two clocks that start together, follow different paths and meet again no longer show the same time. Neither of them is faulty. Each has measured the proper time along its own path in spacetime, and the paths were different.

## Travelling clocks {#difficolta}

The technical report that Hafele presented at the end of 1971 also tells of the difficulties. The clocks, jolted by take-offs, landings and changes of temperature in the cabin, worked worse than in the laboratory, and every now and then each of them changed its rate. This is why there were four clocks: by comparing them with one another during the trip one could recognise the jumps of each and use the set of four as a clock more reliable than any single instrument. The predictions too had a weak point: to calculate the effects one needed the routes, altitudes and speeds of every flight, and Hafele and Keating reconstructed them from the data supplied by the crews. The uncertainties of the predictions, some twenty nanoseconds, came above all from there. Velio points out to Ivano that, in spite of everything, the sign and the size of the effects came out without ambiguity: a lag going east, a much larger lead going west.

## From aeroplanes to satellites {#satelliti}

The measurements of Hafele and Keating were at the limit of the technology of 1971, with clocks that lost a few nanoseconds a day on their own account. A few years later the launches of the satellites of the GPS network began, whose clocks are set before launch precisely to compensate for the effects the two researchers had measured. Today the effects are measured every day by billions of receivers, and laboratory optical clocks see the difference in rate between two tables 33 centimetres apart in height.

In 2010, Velio recalls, the same group at NIST that raised a clock by 33 centimetres also set one of the two clocks in motion, back and forth, at a few metres per second: the speed of a person running. That slowing too, of less than one part in $10^{15}$, was measured. The journey of Hafele and Keating, which took two trips around the world by plane, could be repeated today in a room.

Ivano suggests adding to the expedition’s log a line with the calculations they did together. Velio agrees, and signs as second author.

## Check questions {#controllo}

::: esercizio The cost of the tickets [base]
Of the 8000 dollars of the experiment, 7600 were spent on the tickets. What percentage of the budget?
>>> soluzione
$7600/8000=0.95$, that is 95%.
:::

::: esercizio The speed of an aeroplane [medio]
Estimate only the effect of speed for a clock moving at 250 m/s with respect to another, for 41.2 hours. Use $\gamma-1\approx v^2/(2c^2)$.
>>> soluzione
$v^2/(2c^2)=250^2/(2\times9.0\times10^{16})\approx3.5\times10^{-13}$; in $1.48\times10^5$ s the lag is about $5\times10^{-8}$ s, that is 50 ns, the same order of magnitude as the results.
:::

::: esercizio The ship’s clock [avanzato]
The clock in low orbit loses {{srd|1}} μs a day because of speed and gains {{grd|1}} because of altitude. How far does it fall behind the one on the ground in 30 days?
>>> soluzione
Every day it loses $({{srd|1}}-{{grd|1}})$ μs, about {{netd|1}}; in 30 days about {{n30|0}} μs, that is about half a millisecond.
:::

::: esercizio Prediction and measurement [medio]
For the westward trip the prediction was $+275\pm21$ ns and the measurement $+273\pm7$ ns. Is the difference between the two compatible with the uncertainties?
>>> soluzione
The difference is 2 ns, much smaller than the uncertainties, which combined come to some twenty nanoseconds: the measurement confirms the prediction.
:::
