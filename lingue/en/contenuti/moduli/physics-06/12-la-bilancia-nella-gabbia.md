---
id: m12
titolo: The scale in the cage
sottotitolo: A standard mass on an electronic scale, inside the cage that goes down the mine shaft, and the readings from which accelerations, velocities and depth are reconstructed
tipo: dati
livello: applica
minuti: 35
luogo: sito:miniera
concetti: apparent weight; second law of dynamics; normal force; weight and mass; inertial reference frames
fonti: Book of the galaxy, chapter “Forces and Newton’s laws”, paragraphs “Second law: force, mass and acceleration” and “The forces you will meet most often”; test register of the hoisting plant, invented data built for the exercise
c-pw: 10*g
c-a1: g-76.6/10
c-a3: 106.6/10-g
c-v1: (g-76.6/10)*4
c-d1: 0.5*(g-76.6/10)*16
c-d2: (g-76.6/10)*4*20
c-dtot: 0.5*(g-76.6/10)*16*2+(g-76.6/10)*4*20
c-pmin: 10*(g-2.5)
---
## Testing the plant {#collaudo}

The vertical shaft of the mine goes down more than a hundred metres into the rock, and a steel cage, hung from a cable, carries the miners and the material between the surface and the galleries. After every overhaul of the winch, the colony’s regulations prescribe a test, and one of the checks is simple: an electronic scale with a standard mass of 10.000 kg is placed on the floor of the cage, it is connected to a recorder and the cage is made to complete a descent, from the surface to the bottom of the shaft.

The scale measures the normal force that its plate exerts on the mass, and shows it in newtons. With the cage at rest, the normal force balances the weight of the mass, about {{pw|1}} N on {{pianeta}}. During the descent, the reading changes: it is the apparent weight of the mass, the force with which the mass presses on the plate, equal by the third law to the normal force.

## The data {#dati}

The recorder samples the reading ten times a second. The table gives some of the readings, rounded to a tenth of a newton. Time zero corresponds to the starting of the winch.

| time (s) | reading (N) |
|---:|---:|
| −2 | 91.6 |
| 0 | 91.6 |
| 1 | 76.5 |
| 3 | 76.7 |
| 5 | 91.5 |
| 8 | 91.7 |
| 12 | 91.6 |
| 16 | 91.5 |
| 20 | 91.7 |
| 23 | 91.6 |
| 25 | 106.5 |
| 27 | 106.7 |
| 29 | 91.6 |
| 32 | 91.6 |

The complete graph, which the recorder prints on a sheet, shows three flat stretches separated by sharp jumps: a low reading for four seconds, from time zero to time 4; a normal reading for twenty seconds; a high reading for another four seconds, from time 24 to time 28; then the normal reading again, with the cage at rest at the bottom.

## From the reading to the acceleration {#accelerazione}

The free-body diagram of the standard mass contains two forces: the weight, downwards, and the normal force of the plate, upwards. We choose the vertical axis with the positive direction downwards, that of the descent. The second law, written in the reference frame of the shaft, which to an excellent approximation is inertial, gives

$$ m\,a = m\,g - N \qquad\Rightarrow\qquad a = g - \frac{N}{m} . $$

The formula translates every reading into an acceleration.

- In the first stretch, with $N \approx 76.6$ N, the acceleration is about {{a1|2}} m/s², downwards: the cage sets off and gathers speed.
- In the second stretch, with $N$ equal to the weight, the acceleration is zero: the cage goes down at constant velocity.
- In the third stretch, with $N \approx 106.6$ N, the acceleration is about −{{a3|2}} m/s²: it is directed upwards, and the cage, which is still going down, is slowing down.

The first and the third stretch have accelerations of equal magnitude, and last for the same time: the winch is programmed to start and stop the cage in the same way.

## From the acceleration to the depth {#profondita}

With the accelerations and the durations of the stretches, the kinematics of uniformly accelerated motion reconstructs the whole descent.

- At the end of the first stretch, after 4 s of acceleration, the velocity is about {{v1|1}} m/s, and the cage has travelled about {{d1|1}} m.
- In the second stretch, the cage travels at constant velocity about {{d2|0}} m in 20 s.
- In the third stretch, symmetrical to the first, the cage travels another {{d1|1}} m and stops.

The depth of the shaft turns out to be about {{dtot|0}} m. The register of the plant gives, for the same shaft, a depth measured with a tape of 144 m: the comparison is a check of the scale, of the winch and of the method.

The result is sensitive to the reading of the first and third stretches. An error of a tenth of a newton on the reading, that is about a thousandth of the value, changes the acceleration by 0.01 m/s², and the depth by about one metre. This is why the test uses a large standard mass and a sensitive scale.

## What a miner feels {#minatore}

A miner standing in the cage experiences the same sequence as the standard mass. At the start of the descent, he feels lighter, because the floor pushes him less than his weight; during the stretch at constant velocity, he feels normal; on arrival, he feels heavier, because the floor has to slow him down. His weight, that is the force with which the planet attracts him, always stays the same: only the normal force changes, and it is what the body perceives, through the pressure on the soles of the feet and the effort of the legs.

The mine regulations limit the accelerations of the cage for precisely this reason. Too abrupt a start downwards would make the miners lose their balance, and too abrupt a stop would crush them down onto their knees.

## A scale in your pocket {#accelerometro}

Every miner carries an instrument that works like the scale in the cage: the accelerometer of the wrist terminal. Inside the chip there is a tiny mass, of a few micrograms, suspended from elastic supports of silicon. When the terminal accelerates, the supports deform until their force gives the mass the same acceleration as the terminal, and a circuit measures the deformation. The instrument, in substance, is a scale in miniature, which measures the force of the supports on the mass per unit of mass.

From this follows a behaviour that surprises those who see it for the first time. A terminal at rest on the table shows an acceleration of about {{g|2}} m/s² upwards, although it is motionless: it measures the force with which the supports hold up the mass against its weight, the same as the scale in the cage measures with the cage at rest. A terminal in free fall shows zero, because the internal mass falls with the rest of the chip and the supports stay relaxed. To obtain the true acceleration of the terminal, the program of the device subtracts from the reading the contribution of the weight, which it knows after a calibration at rest.

The test of the cage could also be made with an accelerometer resting on the floor. The regulations prefer the ten-kilogram standard mass and the scale for a practical reason: a large mass makes the relative errors small, and the reading in newtons is checked by eye, without any programs in between.

## Exercises {#esercizi}

::: esercizio The ascent [base]
On the way up, the cage accelerates upwards for 4 s, rises at constant velocity and slows down for 4 s, with accelerations of the same magnitude as on the descent. What readings are expected in the three stretches?
>>> soluzione
At the start upwards the reading is high, about 106.6 N; in the constant stretch it is equal to the weight, about {{pw|1}} N; in the slowing down the reading is low, about 76.6 N. The sequence is reversed compared with the descent.
:::

::: esercizio The comfort limit [medio]
The regulations set a maximum acceleration of 2.5 m/s² for the cage. What minimum reading of the scale, with the standard mass, signals that the limit is being exceeded in a downward start?
>>> soluzione
$N = m\,(g - a) = 10 \times ({{g|2}} - 2.5) \approx {{pmin|1}}$ N. A lower reading indicates a downward acceleration greater than the limit.
:::

::: esercizio Free fall [medio]
What would the scale show if the cable broke and the cage fell freely, neglecting friction? What would a miner feel?
>>> soluzione
With $a = g$, the formula gives $N = 0$: the scale shows zero, because scale and mass fall with the same acceleration. The miner would feel weightless, like astronauts in orbit, who fall together with their station. The emergency brakes of cages exist to prevent this situation.
:::
