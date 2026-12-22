---
id: m02
titolo: The laws of accelerated motion
sottotitolo: The cage of the mine shaft, three stretches of motion and the three relations that link time, velocity and position
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:miniera
concetti: position law of accelerated motion; relation between velocity and displacement; velocity-time graph and area of the trapezium; parabolic position-time graph; piecewise motions; uniformly accelerated motion; law of the rate
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, paragraphs “Uniformly accelerated motion”, “Graphs of motion: slopes and areas” and “Motions in stages”; the mine shaft is invented
c-t1: 8/1.0
c-d1: 0.5*1.0*t1^2
c-du: 300-2*d1
c-tu: du/8
c-tt: 2*t1+tu
c-vm: 300/tt
c-ae: 8^2/(2*4)
c-ag: ae/g
---
## A shaft of three hundred metres {#pozzo}

The inhabited mine nearest to {{colonia}} goes underground by a vertical shaft three hundred metres deep. A steel cage, hung from ropes, carries miners and materials up and down. Ilse Varga has designed its running programme, that is the sequence of accelerations and velocities that the motor of the cage must follow on every trip. The programme has three stretches. In the first the cage starts from rest and accelerates at 1.0 m/s² until it reaches 8 m/s. In the second it travels at constant velocity. In the third it brakes with an acceleration of 1.0 m/s² in magnitude, until it stops exactly at the level of arrival.

To write the programme the laws of uniformly accelerated motion are needed: how long each stretch lasts, how much distance it takes up, what velocity it reaches. This chapter derives them from the velocity-time graph and uses them to plan the trip.

## The equation of motion from the area {#legge-oraria}

In uniformly accelerated motion the velocity grows linearly, $v = v_0 + at$, and the velocity-time graph is a straight line. The displacement between instant zero and the instant $t$ is the area under the line, that is a trapezium with bases $v_0$ and $v_0 + at$ and height $t$. Alternatively, the same trapezium can be split into a rectangle of base $t$ and height $v_0$, plus a triangle of base $t$ and height $at$. Adding the two areas:

$$ x(t) = x_0 + v_0\,t + \tfrac12\,a\,t^2 . $$

It is the equation of motion of uniformly accelerated motion. The first term is the initial position; the second is the displacement that the object would make if it kept its initial velocity; the third is the contribution of the acceleration, which grows with the square of the time. A later module derives the same law with every step justified.

For the cage, in the first stretch, $x_0 = 0$, $v_0 = 0$ and $a = 1.0$ m/s². The cage reaches 8 m/s after $t_1 = 8/1.0 = {{t1|0}}$ s, and in that time travels $\tfrac12 \times 1.0 \times 8^2 = {{d1|0}}$ m. The third stretch, a symmetrical braking, lasts another {{t1|0}} seconds and takes up another {{d1|0}} metres.

## The position-time graph is a parabola {#parabola}

The equation of motion contains the square of the time, and the position-time graph of a uniformly accelerated motion is an arc of a parabola. In the first stretch of the cage the curve starts horizontal, because the initial velocity is zero, and becomes steeper and steeper: the slope, that is the velocity, grows by 1.0 m/s every second. In the second stretch the graph becomes a straight line, with constant slope 8 m/s. In the third stretch the curve bends the opposite way, and becomes horizontal again at the instant at which the cage stops.

The graph also shows why, in motion accelerated from rest, displacements grow as the squares of the times. In one second the cage travels half a metre, in two seconds two metres, in four seconds eight metres: when the time doubles, the displacement becomes four times as large. The distances travelled in successive seconds, half a metre, a metre and a half, two and a half metres, three and a half metres, are to each other as the odd numbers 1, 3, 5, 7. It is the rule that Galileo discovered with the inclined plane, and that a module of this planet tells about.

## The running programme {#programma}

With the two stretches of acceleration and braking that together take up {{d1|0}} + {{d1|0}} metres, the stretch at constant velocity must cover the remaining ${{du|0}}$ metres. At 8 m/s it requires ${{du|0}}/8 \approx {{tu|1}}$ s. The whole trip therefore lasts about {{tt|1}} seconds, and the average velocity is about $300/{{tt|1}} \approx {{vm|1}}$ m/s, less than the running velocity because the cage spends sixteen seconds accelerating and braking.

The velocity-time graph of the trip is a trapezium: it rises in 8 seconds, stays level for about 29.5 seconds, falls in 8 seconds. Its area, mean of the bases times height, must be 300 metres, and it is a good check of the programme. Ilse uses it at every change: if the acceleration or the running velocity is altered, she recalculates the duration of the central stretch so that the area stays exactly equal to the depth of the shaft. A cage that stopped one metre before or one metre after the level of arrival would be unusable.

## A relation without time {#senza-tempo}

Many practical problems ask for the velocity as a function of distance, with no interest in the time. What distance is needed to stop the cage going down at 8 m/s, with a given braking? To answer, it is best to eliminate time from the two laws. From the law of velocity, $t = (v - v_0)/a$; substituting in the equation of motion and simplifying we obtain

$$ v^2 = v_0^2 + 2\,a\,(x - x_0) . $$

The relation links the velocities and the displacement, and is the one most used in braking calculations. Applied to the normal braking of the cage, from 8 m/s to rest with $a = -1.0$ m/s², it gives a displacement of $8^2/(2 \times 1.0) = 32$ m, in agreement with the earlier calculation.

## A slightly weaker brake {#sensibilita}

The running programme works if the motor and the brake do exactly what is expected. Ilse wonders what happens if the service brake, as it wears, brakes five per cent less than expected, with 0.95 m/s² instead of 1.0. The relation without time gives the answer at once: to stop from 8 m/s $8^2/(2 \times 0.95) \approx 33.7$ metres are needed instead of 32. If the computer begins braking at the expected point, the cage stops a metre and seventy beyond the level of arrival, that is below the floor of the gallery.

The relative error on the final position is small, half a percentage point of the three hundred metres of the shaft, but the absolute error is unacceptable for those who have to get out of the cage. For this reason the programme does not rely on the calculation alone. Along the guides, thirty-five metres before each level, a sensor measures the position and the velocity of the cage, and the computer corrects the braking in real time: if the cage arrives at the sensor too fast, it brakes harder. It is the same principle as the dead reckoning of the caravans and the radio beacons of the tracks: a calculation that accumulates errors, corrected by an independent measurement before the error becomes damage.

The same analysis shows why the three laws are useful even when the numbers of the design are not exact. The relation without time shows that, for the same initial velocity, a small relative error on the acceleration produces an equal and opposite relative error on the braking distance: five per cent less braking, five per cent more distance.

## The emergency brake {#emergenza}

The shaft has an emergency brake that acts on the guides of the cage, and the mine regulations require it to stop the cage running at 8 m/s in no more than 4 metres. The relation without time gives the deceleration needed:

$$ |a| = \frac{v_0^2}{2\,d} = \frac{8^2}{2 \times 4}\ \mathrm{m/s^2} = {{ae|0}}\ \mathrm{m/s^2} . $$

It is about as large as the planet’s gravity, {{g|2}} m/s². Such a strong deceleration, directed upwards while the cage goes down, presses the miners against the floor as if their weight doubled for a second: it is bearable for someone sitting or crouching, dangerous for someone standing without support. This is why the regulations require the miners, during the trip, to keep their hands on the side handles. The problem shows a typical compromise of safety: a shorter stopping distance requires a stronger deceleration, and beyond a certain limit the braking itself becomes a danger.

## What happens if the rope breaks {#fune}

The worst case, which the emergency brake has to prevent, is the breaking of the ropes with the cage at rest at the top of the shaft. Without a brake the cage would fall freely, with acceleration {{g|2}} m/s² if the friction of the guides and of the air is neglected. In free fall from rest, the relation without time gives the velocity after a fall of $h$ metres, $v = \sqrt{2gh}$, and the equation of motion gives the time, $t = \sqrt{2h/g}$. Over 300 metres the cage would arrive at the bottom in less than nine seconds, at more than 69 m/s.

The law and common sense say the same thing: an emergency brake has to act at once, in the first metres, when the velocity is still low. The brake of the shaft is activated automatically if the velocity of the cage exceeds that expected by the programme by a fifth. Another system, simpler, is released in case of a fall: a spring-loaded beam that, freed from the tension of the ropes, jams into the guides.

## The three laws together {#insieme}

Uniformly accelerated motion is described by three relations, of which only two are independent:

$$ v = v_0 + at, \qquad x = x_0 + v_0 t + \tfrac12 a t^2, \qquad v^2 = v_0^2 + 2a(x - x_0) . $$

Every problem gives some of the five quantities $x - x_0$, $v_0$, $v$, $a$ and $t$, and asks for the others. It is best to choose the relation that lacks the quantity the problem ignores: the third when the time is superfluous, the first when the displacement is. Each relation holds for a single stretch with constant acceleration; a motion made up of different stretches, like the trip of the cage, is solved stretch by stretch, using as initial conditions of each stretch the final position and velocity of the previous one. The paragraph [Motions in stages](unit:physics-04#s-1-16) of the book shows other examples.

## Check questions {#controllo}

::: esercizio A quicker cage [medio]
If the cage accelerated and braked at 1.5 m/s² without a stretch at constant velocity, starting from rest and arriving at rest at the bottom of the 300 m shaft, what maximum velocity would it reach and how long would the trip last?
>>> soluzione
Each stretch covers 150 m. With $v^2 = 2 \times 1.5 \times 150$ we obtain $v \approx 21.2$ m/s, reached after $21.2/1.5 \approx 14.1$ s. The trip lasts twice as long, about 28.3 s.
:::

::: esercizio The equation of motion [base]
An object starts from $x_0 = 5$ m with $v_0 = 2$ m/s and accelerates at $a = 3$ m/s². Where is it and how fast is it going after 4 s?
>>> soluzione
$x = 5 + 2 \times 4 + \tfrac12 \times 3 \times 16 = 37$ m; $v = 2 + 3 \times 4 = 14$ m/s.
:::
