---
id: m12
titolo: The migration of the leapers
sottotitolo: Nine days of positions of three animals with collars, a straight line for each and the residuals that say which of them really moved with uniform motion
tipo: dati
livello: applica
minuti: 35
luogo: raro:penitenti
concetti: least-squares line for the position law; uniform rectilinear motion; average velocity; position-time graph and slope; models and domain of validity; sampling and finite differences
fonti: Book of the galaxy, chapter “Uniform straight-line motion”, paragraph on equations of motion as models and paragraph “From film to data: sampling, finite differences and noise”; the data are invented
---
## The passage through the penitentes {#penitenti}

At the beginning of the planet’s spring the leapers, light animals that move in bounds on four elastic hind legs, go up the main valley towards the plateaux, where the snow melts first. The route crosses a field of penitentes, spires of ice up to two metres high carved by the light of the star, and the valley is so narrow that the animals move almost in a straight line. The colony’s biologists have put a collar with a position receiver on three animals, called A, B and C, and record one position a day, always at the same time. The position is the distance along the valley floor from the point of capture, in kilometres.

## The data {#dati}

| Day | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| A (km) | 0.0 | 12.1 | 24.3 | 36.0 | 48.4 | 60.2 | 72.5 | 84.3 | 96.6 |
| B (km) | 0.0 | 9.8 | 20.1 | 20.3 | 20.2 | 30.5 | 40.4 | 50.6 | 60.3 |
| C (km) | 0.0 | 6.0 | 12.4 | 18.9 | 25.8 | 33.1 | 40.9 | 49.0 | 57.6 |

The receiver gives the position with an uncertainty of about a tenth of a kilometre, due above all to the choice of the point along the valley floor on which to project the position of the animal, which moves among the spires.

## A straight line for each {#rette}

For each animal the least-squares line can be calculated, which gives a velocity and an initial position. The results are:

| Animal | Velocity of the line | Intercept | Standard deviation of the residuals |
|---|---|---|---|
| A | 12.06 km/day | 0.03 km | 0.14 km |
| B | 6.91 km/day | 0.40 km | 4.6 km |
| C | 7.18 km/day | −1.63 km | 1.2 km |

The three lines always exist, whatever the data: the method of least squares finds the best line even for points that do not lie on a straight line at all. To know whether the model of uniform motion is suitable we have to look at the residuals, that is the differences between the positions measured and those of the line, and compare them with the uncertainty of the measurements.

## A: a uniform motion {#a}

The residuals of A lie between −0.21 and +0.15 km, and change sign almost every day. Their standard deviation, 0.14 km, is of the order of the uncertainty of the receiver. No trend is visible: A moved with uniform motion for nine days, at about 12 kilometres a day, half a kilometre an hour. It is the rhythm of an animal that walks continuously and stops only for short rests spread regularly over the day.

## B: a motion uniform in stretches {#b}

The residuals of B are enormous, up to almost 8 kilometres, and have an evident trend: positive in the first days, then negative, then positive again. The line is the wrong model. A look at the data is enough to understand why: between day 2 and day 4 the position of B stays still at around 20 kilometres. The animal stopped for two days, perhaps for a rich pasture, perhaps because of a wound.

The suitable model is a motion uniform in stretches: three stretches, the first at about 10 km a day, the second at rest, the third again at about 10 km a day. The average velocity over the whole period, $60.3/8 \approx 7.5$ km a day, describes the distance covered, and hides the fact that B, when it walks, goes at almost the same speed as A. A biologist who used the line would conclude that B is a slow walker, and would be wrong.

## C: an accelerating motion {#c}

The residuals of C are smaller than those of B but much larger than the uncertainty, and they form an arc: positive at the beginning, negative in the middle, positive at the end. It is the signature of a motion in which the velocity grows. The differences between one day and the next confirm it: 6.0; 6.4; 6.5; 6.9; 7.3; 7.8; 8.1; 8.6 km. Every day C travels a few hundred metres more than the day before. One possible explanation is temperature: as spring advances the days grow longer, and a cold-blooded animal has more hours in which it can move.

For C the line gives a correct average velocity for the whole period, but the true equation of motion is a curve. The instantaneous velocity, estimated with central differences, grows from about 6 to about 8.5 km a day. The unit on accelerated motion, on another planet, will give the tools to describe it.

## What one position a day hides {#campionamento}

The collars record one position a day, always at the same time. It is a coarse sampling, and the biologists know it. A, which seems to walk with uniform motion at half a kilometre an hour, might in reality walk at two kilometres an hour for six hours and rest for the remainder of the day; with one sample a day, the two behaviours cannot be told apart. The two-day stop of B can be seen only because it lasts longer than the interval between two samples. A stop of half a day would have escaped completely, absorbed into a slightly lower average velocity.

To see the rhythm within the day a denser sampling would be needed, for example one position every ten minutes. The price is energy: the receiver of the collar uses power at every measurement, and the battery that lasts for a whole migration with one position a day would last only a few days with one position every ten minutes. The colony’s biologists have chosen a compromise: next spring one collar in three will record one position an hour. The choice of the sampling interval depends on what we want to see, as for the film of the jellyfish, and on how much every measurement costs.

## The lesson of the residuals {#lezione}

Three animals, three lines, three different stories. The calculation of the line is identical for all, and only the analysis of the residuals tells them apart. The general rule holds for every equation of motion proposed as a model: the residuals are calculated, their dispersion is compared with the uncertainty of the measurements, and we look to see whether they have a systematic trend. Small residuals without a trend confirm the model; large or ordered residuals contradict it, and their shape suggests the better model. The Book of the galaxy insists on this point in the paragraph on [equations of motion as models](unit:physics-03#s-1-5).

## Check questions {#controllo}

::: esercizio The velocity of B when it walks [base]
Work out the average velocity of B between day 0 and day 2 and between day 4 and day 8. Compare it with that of A.
>>> soluzione
Between 0 and 2: $20.1/2 \approx 10.1$ km a day. Between 4 and 8: $(60.3 - 20.2)/4 \approx 10.0$ km a day. When it walks, B goes at about 10 km a day, a little less than A.
:::

::: esercizio Predicting day 12 [medio]
With the least-squares lines, where would A and C be on day 12? For which of the two is the prediction more reliable, and why?
>>> soluzione
A: $0.03 + 12.06 \times 12 \approx 144.8$ km. C: $-1.63 + 7.18 \times 12 \approx 84.5$ km. The prediction for A is reliable, because its residuals confirm uniform motion; for C the line underestimates the position, because C is accelerating.
:::
