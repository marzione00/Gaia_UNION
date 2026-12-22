---
id: m12
titolo: The sprinklers of the greenhouses
sottotitolo: Seven angles, seven measured ranges and the comparison with the ideal formula, which reveals where and by how much the air shortens the jets
tipo: dati
livello: applica
minuti: 35
luogo: sito:serre
concetti: range of a projectile; launch angle and maximum range; air resistance in trajectories; time of flight; uncertainty and sensitivity of the range; limits of kinematic idealisations
fonti: Book of the galaxy, chapter “Trajectories and projectiles”, paragraphs “Limits of kinematic idealisations” and “Measurement, uncertainty and validity of the model”; the measurements are invented
c-ri: 64/g
---
## A nozzle and a protractor {#ugello}

In the colony’s greenhouses, Matteo Rinaldi has to replace the sprinklers of the largest beds with jet nozzles, which throw the water in long arcs over the plants. To choose the inclination of the nozzles he makes a test: he mounts a nozzle on a swivelling support at ground level, with a protractor, and adjusts the pump so that the water always comes out at 8.0 m/s, measured with a flow meter. For seven different inclinations he measures with a tape the distance at which the centre of the jet touches the ground.

## The data {#dati}

With the nozzle at ground level, the ideal range formula gives $R = v_0^2\sin 2\theta/g$, that is about {{ri|2}} metres multiplied by the sine of twice the angle.

| Angle | Ideal range (m) | Measured range (m) | Ratio |
|---|---|---|---|
| 15° | 3.82 | 3.70 | 0.97 |
| 30° | 6.61 | 6.25 | 0.95 |
| 40° | 7.52 | 6.95 | 0.92 |
| 45° | 7.63 | 6.90 | 0.90 |
| 50° | 7.52 | 6.70 | 0.89 |
| 60° | 6.61 | 5.70 | 0.86 |
| 75° | 3.82 | 3.10 | 0.81 |

Each measured range is the mean of three tests, with a dispersion of about five centimetres.

## What can be seen {#lettura}

The first observation is that the measured ranges are all smaller than the ideal ones. The difference varies with the angle: the ratio between measurement and theory falls from 0.97 for the lowest jet to 0.81 for the highest. If the only cause were an error in the calibration of the velocity, for example a flow meter that shows two per cent more than the truth, the ratio would be the same for all the angles, because the range is proportional to the square of the velocity. A ratio that changes with the angle indicates a cause that depends on the trajectory.

The second observation concerns the twin angles. According to the ideal formula, 30 and 60 degrees give the same range, as do 40 and 50, and 15 and 75. In the data, instead, the higher angle of the pair always goes less far: 5.70 m against 6.25, 6.70 against 6.95, 3.10 against 3.70. The symmetry of the ideal parabola is broken.

The third observation concerns the best angle. The longest measured range, 6.95 m, is obtained at 40 degrees, before 45. With the data available, the optimal angle lies between 40 and 45 degrees, probably closer to 40.

## The cause {#causa}

The three observations have a common explanation: air resistance, which takes speed away from the jet during the flight. The effect grows with the duration of the flight, because the air acts for longer the longer the jet stays up. In the ideal formula the time of flight is $2v_0\sin\theta/g$, and it grows with the angle: a jet at 75 degrees stays in the air more than three and a half times as long as one at 15 degrees. It is precisely the order in which the ratio between measurement and theory gets worse.

The air also explains the breaking of the symmetry. Two twin jets have the same ideal range, but the higher one flies for longer and loses more speed; it therefore goes less far. And it shifts the optimal angle downwards: it is worth giving up a little of the ideal range, which at 40 degrees is only just below that at 45, to gain a shorter flight that is braked less.

Matteo observes a detail that confirms the explanation. The jets at high angles, during the flight, break up into drops earlier than the low ones: the drops, smaller than the compact jet, are braked much more by the air, and fall earlier. The measurements ought to be repeated with a more compact jet, or with different nozzles, to separate the effect of the jet breaking up from that of the air on the whole jet.

## From the test to the choice {#scelta}

For the largest beds, fourteen metres wide, Matteo wants two rows of nozzles, one on each side, with jets that reach the centre of the bed, at seven metres. At 8.0 m/s, the table says that only the angles between 40 and 45 degrees reach almost seven metres, with no margin at all. Matteo chooses to mount the nozzles at 40 degrees and to increase the pressure of the pump a little, so that the velocity of exit rises to about 8.3 m/s: with the range proportional to the square of the velocity, the jet gains almost eight per cent, and reaches the centre with a margin of a few tens of centimetres.

The test illustrates a typical use of ideal models. The range formula gives the order of magnitude and the main dependences, on the square of the velocity and on the sine of twice the angle. The measurements say by how much reality departs from it, and in what direction. The final choice is made with both.

## Watering a whole bed {#aiuola}

A jet with a single angle and a single velocity wets a narrow strip around the point of arrival. The plants, instead, grow over the whole bed. Real sprinklers solve the problem in two ways, and Matteo knows both. The first is to rotate the nozzle about a vertical axis: the jet then describes a circle around the sprinkler, at the distance of the range. The second is to vary continuously the angle or the velocity of exit, so that the point of arrival moves back and forth between the sprinkler and the maximum range.

The physics of projectiles says where the water is concentrated in this second case. If the angle varies uniformly between 0 and 45 degrees, the range grows rapidly for low angles and slowly near 45, where the range curve is flat. The angles near 45 degrees therefore send the water almost all to the same place, near the maximum range, and the outer edge of the wetted area receives more water than the centre. Well-designed sprinklers compensate the effect by spending less time near the angle of maximum range. Matteo observes that the same flatness of the curve, which makes the lighthouse line thrower not very sensitive to errors of aim, here becomes a fault to be corrected.

## Check questions {#controllo}

::: esercizio The constant ratio [base]
If the flow meter showed 8.0 m/s while the true velocity was 7.8 m/s, in the absence of air, what ratio between measured and ideal range would be found for all the angles?
>>> soluzione
$(7.8/8.0)^2 \approx 0.95$, the same for all the angles, because the range is proportional to the square of the velocity.
:::

::: esercizio The new pressure [medio]
With the nozzle at 40° and the velocity increased to 8.3 m/s, estimate the real range, supposing that the ratio between measured and ideal range stays at about 0.92.
>>> soluzione
The ideal range is $8.3^2\sin 80^\circ/{{g|2}} \approx 8.09$ m; with the ratio 0.92, the real range is about 7.4 m, beyond the seven metres required.
:::

::: esercizio The twin angles in the data [medio]
With the data of the table, work out the percentage difference between the ranges measured at 30° and at 60°. What does the ideal formula predict?
>>> soluzione
$(6.25 - 5.70)/6.25 \approx 8.8$ per cent. The ideal formula predicts zero difference, because $\sin 60^\circ = \sin 120^\circ$: the difference measured is an effect of the air.
:::
