---
id: m12
titolo: The recorded braking
sottotitolo: Six and a half seconds of velocity of a braking rover, read to find the reaction time, the deceleration and the stopping distance
tipo: dati
livello: applica
minuti: 35
luogo: sito:abbandonato
concetti: reaction time and stopping distance; deceleration and sign of the acceleration; velocity-time graph and area of the trapezium; piecewise motions; average acceleration; relation between velocity and displacement
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, paragraphs “Reaction times, braking and road safety” and “Graphs of motion: slopes and areas”; the test data are invented
c-mu: 4.013/g
---
## The test track {#pista}

The abandoned outpost on the plain to the north still has a long concrete apron, built by the first expedition for the landing of the shuttles. Bruno Ferraz uses it as a test track for the braking of the rovers. A loaded rover travels at constant velocity; at a light signal placed beside the track, the driver brakes as hard as possible. An on-board sensor records the velocity every half second, starting from the instant at which the signal lights up.

## The data {#dati}

| $t$ (s) | 0.0 | 0.5 | 1.0 | 1.5 | 2.0 | 2.5 | 3.0 | 3.5 | 4.0 | 4.5 | 5.0 | 5.5 | 6.0 | 6.5 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $v$ (m/s) | 20.0 | 20.0 | 19.9 | 18.1 | 16.0 | 14.1 | 12.0 | 10.0 | 8.0 | 6.1 | 4.0 | 2.0 | 0.1 | 0.0 |

The sensor has an uncertainty of about a tenth of a metre per second.

## Three stretches {#tratti}

The velocity-time graph shows three stretches. In the first, up to about one second, the velocity stays at 20 m/s: it is the driver’s reaction time, plus the time that the braking system takes to come into action. The value at one second, 19.9 m/s, suggests that the braking began a little earlier, at around 0.9 seconds. In the second stretch, from a second and a half to five and a half seconds, the velocity falls almost perfectly linearly. In the third, after six seconds, the rover is at rest.

Between the first and the second stretch there is a brief passage, between 0.9 and 1.5 seconds, in which the deceleration grows: the brakes take a few tenths of a second to reach full pressure. The motion of the rover is therefore a motion in stages: uniform, then with variable acceleration for an instant, then uniformly decelerated.

## The deceleration {#decelerazione}

In the linear stretch, the least-squares line on the nine points between 1.5 and 5.5 seconds has a slope of about $-4.01$ m/s². The residuals are all of a few hundredths of a metre per second, within the uncertainty of the sensor. The deceleration is constant, and the model of uniformly decelerated motion describes the braking well.

The value is close to that predicted for a grip of 0.5 between the wheels and the concrete: $0.5 \times {{g|2}} \approx 4.01$ m/s². Working out the coefficient of grip from the deceleration measured gives about {{mu|2}}. Bruno notes the value in the safety register as the grip of the loaded rover on dry concrete.

The line of the linear stretch, extended, cuts the time axis at 6.0 seconds: the instant of stopping, in agreement with the datum at 6.0 seconds, 0.1 m/s, which is zero within the uncertainty. Extended backwards to the initial velocity of 20 m/s, the line arrives at about one second: it is the instant at which an instantaneous braking would have had to begin to give the same stop. It is a good way of defining the effective reaction time, which includes the phase in which the pressure rises in the brakes.

## The stopping distance {#spazio}

The distance travelled from the lighting of the signal to the stop is the area under the velocity-time graph. With the data at intervals of half a second, the area is calculated with the trapezium rule: every strip between two successive measurements is a trapezium with bases equal to the two velocities and height half a second. The sum of the thirteen trapezia is about 70.2 metres.

The calculation with the two-stage model gives the same result. During the effective reaction time, one second at 20 m/s, the rover travels 20 metres. During the braking, with the relation without time, it travels $20^2/(2 \times 4.01) \approx 49.9$ metres. In all 69.9 metres, three tenths of a metre from the calculation with the trapezia. The model is confirmed, and makes it possible to predict the stopping distance at other speeds without repeating the test.

## What the data say {#conclusioni}

The test separated the two parts of stopping with data, instead of supposing them. The effective reaction time, one second, is within the usual values for an attentive driver waiting for a signal; in real driving, when the obstacle is unexpected, the time is longer, often a second and a half or more. The deceleration, about four metres per second squared, is the one allowed by the grip on the concrete of the planet. The stopping distance from 72 km/h, about seventy metres, is the one that the module on the accident at the wreck had calculated; now it has been measured.

Bruno repeats the test on the dirt track, dry and wet, and builds a table of grips for the driving course. Every row of the table comes from a graph like this one, with the same reading: the slope gives the deceleration, the area gives the distance, the initial level stretch gives the reaction time.

## The table of the driving course {#tabella}

With the two numbers obtained from the test, an effective reaction time and a deceleration, Bruno builds the table that the colony’s future drivers have to learn. For the unexpected obstacle he uses a reaction time of a second and a half, half a second more than the one measured with the light signal; for the deceleration he uses the value measured on dry concrete and the one measured, in a second test, on wet dirt.

At 30 km/h the stopping distance is about 21 metres on the dry and about 27 on the wet; at 50 km/h about 45 and 61 metres; at 70 km/h about 76 and 108 metres. The table shows at a glance how fast the distance grows: the speed a little more than doubles, from 30 to 70 km/h, and the stopping distance on the wet becomes four times as long. The column for the wet is the most important, because it is the one that drivers, used to the dry track, tend to underestimate.

Every number in the table carries with it the hypotheses from which it comes: a loaded rover, tyres in good condition, an attentive driver. Bruno writes them at the foot of the table, together with the date of the test, so that nobody takes the table for a law of nature: it is the result of a measurement, and has to be made again when the rovers or the tracks change.

## Check questions {#controllo}

::: esercizio Da 54 km/h [medio]
With the effective reaction time of 1.0 s and the measured deceleration of 4.01 m/s², how much distance is needed to stop starting from 54 km/h?
>>> soluzione
54 km/h is 15 m/s. Reaction: 15 m. Braking: $15^2/(2 \times 4.01) \approx 28.1$ m. In all about 43 m.
:::

::: esercizio A distracted driver [base]
If the effective reaction time were 2.0 s instead of 1.0 s, by how much would the stopping distance from 20 m/s increase?
>>> soluzione
The reaction distance would pass from 20 to 40 m; the braking would remain about 50 m. The stopping distance would increase by 20 m, from about 70 to about 90 m.
:::

::: esercizio From the table [medio]
With a reaction time of 1.5 s and a deceleration on the wet of 2.4 m/s², check the stopping distance at 50 km/h given in the table of the driving course.
>>> soluzione
50 km/h is about 13.9 m/s. Reaction: about 20.8 m. Braking: $13.9^2/(2 \times 2.4) \approx 40.2$ m. Stopping: about 61 m, as in the table.
:::
