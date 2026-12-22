---
id: m10
titolo: Biography of the accelerometer
sottotitolo: From Atwood’s machine to the silicon sensors of telephones, an instrument that measures how velocity changes and that, at rest on a table, shows gravity
tipo: strumento
livello: applica
minuti: 35
luogo: minore:attrezzatura
concetti: accelerometers and the measurement of acceleration; instantaneous acceleration; free fall and gravitational acceleration; step-by-step integration; position law of accelerated motion
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, paragraphs “Vertical motion and free fall” and “Variable acceleration: reconstructing motion step by step”; G. Atwood, A Treatise on the Rectilinear Motion and Rotation of Bodies (1784); A. Einstein, Über das Relativitätsprinzip und die aus demselben gezogenen Folgerungen, Jahrbuch der Radioaktivität und Elektronik 4 (1907); the box of instruments is invented
c-e1: 0.5*0.01*60^2
c-e2: 0.5*0.01*600^2
---
## A sensor in a box {#cassetta}

In a tool store beside the coast track, Bruno Ferraz found a box of discarded instruments of the first expedition. Among cables and connectors there is a shock recorder, a small box that was fixed to crates during transport and noted the jolts they suffered. Inside there is an accelerometer: an instrument that measures acceleration. Bruno connects it to a computer, puts it on the table and reads the value. The sensor shows about {{g|2}} m/s², directed upwards. The instrument is at rest, and shows an acceleration. Understanding why requires the history of the instrument.

## Slowing down the fall {#atwood}

In the eighteenth century free fall was too rapid to be studied precisely. In 1784 the English mathematician George Atwood described a machine for slowing it down: two almost equal masses hung from the ends of a thread that passes over a light, smooth-running pulley. The heavier mass goes down, the other goes up, and the system accelerates with a constant acceleration, much smaller than that of gravity, which depends on the difference between the two masses. With Atwood’s machine it was possible to measure, with a pendulum, the distances travelled in successive times and verify the laws of uniformly accelerated motion. It was an instrument for producing a known acceleration, more than for measuring an unknown one, and it entered all the physics cabinets of nineteenth-century schools.

## A mass on a spring {#principio}

A modern accelerometer works on a different principle. Inside a box there is a small mass, called the test mass, suspended from a spring or from elastic supports. When the box accelerates, the mass lags a little behind because of inertia and the spring deforms; the deformation is proportional to the acceleration of the box. By measuring the deformation, with an electric circuit, we obtain the acceleration.

Here lies the surprise of the sensor on the table. The spring deforms even when the box is at rest, because the test mass, attracted downwards by gravity, pulls it down. For the instrument the situation cannot be told apart from that of a box which, far from any planet, accelerates upwards at {{g|2}} m/s². Conversely, if the box falls freely, the test mass falls together with it and the spring stays relaxed: the accelerometer in free fall shows zero.

In 1907 Albert Einstein had what he later called the happiest thought of his life: a person falling freely does not feel their own weight. He made of it the principle of equivalence, according to which, in a small region, the effects of gravity cannot be told apart from those of an acceleration. The accelerometer is the technical version of that thought. It measures the difference between the acceleration of the box and that of gravity, that is the acceleration due to all the forces other than weight, which engineers call specific force. To know how the box is really moving, the computer has to add the local gravity, and therefore to know it.

## From quartz to silicon {#tecnologie}

In the course of the twentieth century accelerometers changed technology several times. Strain-gauge instruments measured the deformation of a thin plate from the variation of its electrical resistance. Piezoelectric accelerometers, which exploit the electric charge produced by certain crystals, such as quartz, when they are compressed, spread as instruments for measuring vibrations and shocks; the phenomenon had been discovered in 1880 by the brothers Pierre and Jacques Curie. For the navigation of submarines, aircraft and spacecraft, including those of the Apollo programme, accelerometers of very high precision were built, stabilised on gyroscopic platforms.

In the 1990s microelectromechanical accelerometers appeared, carved in silicon with the techniques of integrated circuits: a test mass a fraction of a millimetre wide, suspended from microscopic springs, with electrodes that measure its displacements as variations of electrical capacitance. They cost little and weighed next to nothing, and their first great application was in the sensors that set off car airbags in collisions. Today every telephone contains one, which works out how it is being held by measuring the direction of gravity.

## Reconstructing motion from acceleration {#navigazione}

An accelerometer, together with gyroscopes that measure rotations, makes it possible in principle to reconstruct the motion of a vehicle without any external signal: the acceleration is integrated to obtain the velocity, and the velocity to obtain the position, step by step, with the numerical method of an earlier chapter. It is inertial navigation.

The method has a weak point that Bruno’s register makes evident. A small constant error on the acceleration, for example of a hundredth of a metre per second squared, is integrated twice. After one minute it produces an error on the position of $\tfrac12 \times 0.01 \times 60^2 \approx {{e1|0}}$ metres; after ten minutes, of about {{e2|0}} metres. The error grows with the square of the time, like the distance in uniformly accelerated motion, because it is precisely a fictitious uniformly accelerated motion, added to the true one. For this reason inertial navigation is corrected periodically with external references, such as the radio beacons of the planet’s tracks, and accelerometers are carefully calibrated on the local gravity.

## The shock recorder {#urti}

The recorder of the box still preserves the last data of its last journey. Bruno downloads them: for days the sensor showed a constant value upwards, the planet’s gravity, with small oscillations due to the vibrations of the rover. Then, in an instant, a peak of some tens of metres per second squared, lasting a few hundredths of a second: the crate had fallen from a loading platform, and the sensor had recorded the impact with the floor. Before the peak, for a fraction of a second, the value had fallen almost to zero: the free fall of the crate, seen by the instrument as an absence of weight.

## The telephone as a laboratory {#telefono}

A silicon accelerometer is today the most widespread physics instrument in the world, because there is one in almost every telephone. The children of the colony use it with a program that records the three components of the acceleration a hundred times a second. On a table the telephone shows the planet’s gravity; in a lift, or in the cage of the mine, it shows the starting and braking ramps as small steps above and below the resting value. Thrown gently upwards and caught in flight above a cushion, it shows almost zero for the whole duration of the flight, including the ascent: in flight the telephone is in free fall even when it is going up.

With a little care the telephone becomes a serious measuring instrument. To obtain the velocity of the cage of the mine, the children subtract the local gravity from the vertical reading and integrate the rest with the trapezium rule. The result is good for the first few seconds; after a few minutes the calculated velocity drifts, because a small systematic error of the accelerometer, integrated for a long time, grows. It is the same lesson as inertial navigation, learned with a pocket instrument.

## Check questions {#controllo}

::: esercizio What the accelerometer shows [base]
An accelerometer is fixed to the floor of the cage of the mine. What does it show when the cage is at rest, when it goes up accelerating at 1.0 m/s² and when it goes down at constant velocity?
>>> soluzione
At rest: about {{g|2}} m/s² upwards. In accelerated ascent: about ${{g|2}} + 1.0$ m/s² upwards. In descent at constant velocity: again about {{g|2}} m/s², because the acceleration of the cage is zero.
:::

::: esercizio The fall of the crate [medio]
The recorder shows about zero for 0.35 s before the peak. From what height did the crate fall, and at what velocity did it touch the floor?
>>> soluzione
$h = \tfrac12 \times {{g|2}} \times 0.35^2 \approx 0.49$ m; $v = {{g|2}} \times 0.35 \approx 2.8$ m/s.
:::
