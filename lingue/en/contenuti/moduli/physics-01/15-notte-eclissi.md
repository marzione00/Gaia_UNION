---
id: m15
titolo: The night of the eclipse
sottotitolo: The chronicle of a collective measurement, five stations, a running shadow and a clock that was fast
tipo: cronaca
livello: applica
minuti: 30
luogo: sito:faro
concetti: time and frequency; random errors and systematic errors; compatibility between measurements; linearisation and least-squares line; traceability of measurements
fonti: Book of the galaxy, chapter “Measurements, units and uncertainty”; Bureau International des Poids et Mesures, coordinated time and the distribution of time signals; the chronicle and its data are invented
c-x5: 49.0
c-t5: 61.2
c-vs: x5/t5
c-p4: 37.0/vs
c-d4: 48.4-p4
c-p2: 12.0/vs
c-p3: 24.5/vs
c-d2: 15.1-p2
c-d3: 30.5-p3
---
## From the laboratory register, three days before {#prima}

The calculation of the orbits announces for Saturday afternoon an eclipse of the star by one of the planet’s moons. The moon will pass right in front of the disc of the star, and its shadow will run over the landscape to the north-west of {{colonia}}, along a band some tens of kilometres wide. Nora Lindqvist proposes to take advantage of it for a measurement: the speed of the shadow over the ground, which depends on the motion of the moon and on the rotation of the planet, and which the calculation predicts at about eight hundred metres per second.

The method is simple. Five teams take up position at five stations aligned along the path of the shadow, at known distances from the ruined lighthouse, which acts as the starting point; each records the instant at which the light of the star disappears. The distances between the stations, measured with the colony’s position receivers, are 0; 12.0; 24.5; 37.0 and 49.0 kilometres. Every team has an electronic stopwatch, synchronised that very morning with the laboratory’s atomic clock.

## Saturday afternoon {#notte}

At 14.40 colony time the team at the lighthouse signals that the light has gone out. Within a minute the times of the other stations arrive by radio, measured from that instant: 15.1 seconds for the second, 30.5 for the third, 48.4 for the fourth, 61.2 for the fifth. From the fifth station Emeka Obi describes the arrival of the shadow as a dark wall advancing over the plain, with a slightly blurred edge.

The first calculation is immediate: the shadow has travelled {{x5|1}} kilometres in {{t5|1}} seconds, with a speed of about {{vs|3}} kilometres per second, in good agreement with the prediction.

## Sunday: a point that does not add up {#domenica}

Nora puts the five points on a graph, with the distance as a function of the time. If the shadow moves at constant speed, the points lie on a straight line. Four points do so to an excellent approximation; the fourth does not. With the mean speed, the fourth station should have seen the shadow after about {{p4|1}} seconds, and instead recorded it after 48.4: about {{d4|1}} seconds later. For the second and third stations the deviations from the line are of the order of a tenth of a second, {{d2|2}} and {{d3|2}}, consistent with the difficulty of deciding the exact instant at which the blurred edge of the shadow arrives.

A deviation of two seconds is about twenty times as large as the others. Can it be a random error? With an uncertainty of a few tenths of a second for every instant, the probability of such a large deviation by chance is practically zero. The deviation suggests a systematic error of the fourth station: a stopwatch out of step, or a wrong distance.

## Monday: the cause {#lunedi}

The fourth team came from the most distant inhabited outpost. When asked, its members say that the stopwatch had been synchronised in the morning, like the others, but that during the journey its battery had run down and it had been restarted with the rover’s clock. The rover’s clock, checked in the laboratory, turns out to be about two seconds fast with respect to the atomic clock: it marked every instant as later than the true one, and the time recorded was therefore too long. The distance of the station, checked, is correct.

The mistake has been found. The laboratory register gives the time of the fourth station corrected for the clock being fast, with the uncertainty of the correction, and notes the cause. The new point falls on the line. With all five points, a least-squares line gives a speed of the shadow with an uncertainty of about half a percentage point.

## Tuesday: what the eclipse taught {#lezione}

In Tuesday’s meeting Nora sums up four lessons, which the colony’s bulletin publishes for everyone.

The first concerns time. A measurement made in several places requires clocks synchronised with a common reference, and the synchronisation has to be checked after every interruption. On Earth the time signals distributed by navigation satellites and by communication networks allow every instrument to know the time with an uncertainty of millionths of a second; on {{pianeta}} the colony has a single atomic clock, and every copy of the time must be traced back to it.

The second concerns traceability. The rover’s clock was a good clock, but nobody had compared it with the reference for months. Every instrument used in a shared measurement must have a recent and documented calibration.

The third concerns the graph. The deviation of the fourth station leapt to the eye only when the points were drawn; the speed calculated with the first and the last point, the only ones used on the day of the eclipse, was correct by chance, because those two points were not affected by the error. A calculation with only two points does not allow an anomalous point to be seen.

The fourth concerns the way of treating a wrong datum. The time of the fourth station was neither cancelled nor replaced with the value predicted by the line. It was corrected for a cause identified and measured, and the correction was written in the register. If the cause had not been found, the point would have been kept, flagged, and excluded from the final calculation with a note explaining why.

## Check questions {#controllo}

::: esercizio The speed of the shadow [base]
Work out the speed of the shadow from the third station to the fifth, with distances 24.5 km and 49.0 km and times 30.5 s and 61.2 s. Is it compatible with that obtained from the first and the last station?
>>> soluzione
$(49.0 - 24.5)/(61.2 - 30.5) \approx 0.798$ km/s, practically equal to {{vs|3}} km/s: the two estimates are compatible.
:::

::: esercizio A clock that is slow [medio]
If the clock of the fourth station had been two seconds slow instead of fast, where would its point have fallen on the distance-time graph? What estimate of the speed would the calculation with only the third and the fourth station have given?
>>> soluzione
The time recorded would have been about 2 s shorter than the true one, around 44.2 s, and the point would have fallen to the left of the line. The calculation with the third and the fourth station would have attributed to the shadow 12.5 km in about 13.7 s instead of about 15.7 s, with an apparent speed of about 0.91 km/s, higher than the true one.
:::
