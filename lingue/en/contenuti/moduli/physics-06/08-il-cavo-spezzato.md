---
id: m08
titolo: The broken cable
sottotitolo: An uphill tow planned while forgetting one component of the weight, and the method that would have prevented the break
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: inclined plane with friction; free-body diagram; weight and mass; tension of strings and ropes; strategy for solving a dynamics problem
fonti: Book of the galaxy, chapter “Forces and Newton’s laws”, paragraphs “The free-body diagram” and “Typical mistakes to recognise”; workshop register of {{colonia}}, entry on the recovery of the transporter
c-pe: 1400*g
c-tst: 0.05*1400*g
c-par: 1400*g*sin(25*pi/180)
c-att: 0.05*1400*g*cos(25*pi/180)
c-tv: 1400*g*(sin(25*pi/180)+0.05*cos(25*pi/180))
c-rap: 1400*g*(sin(25*pi/180)+0.05*cos(25*pi/180))/(0.05*1400*g)
c-thmax: (asin((5000/(1400*g))/sqrt(1+0.0025))-atan(0.05))*180/pi
c-tsic: 2*1400*g*(sin(25*pi/180)+0.05*cos(25*pi/180))
---
## What happened {#fatto}

The workshop register of {{colonia}} contains a short entry, written at night in hurried handwriting. A wheeled transporter of 1400 kilograms, which had run out of energy at the bottom of a gully, had to be brought back to the track, at the top of a ramp of compact gravel inclined at 25 degrees. The recovery team anchored a winch to a boulder on the edge of the gully, hooked the transporter with a steel cable with a breaking load of 5000 newtons and put it under tension. The cable broke after a few metres. The transporter went back to the bottom of the gully, where it still lies, and it is the wreck that can be seen today from the track.

The entry in the register also gives the calculation with which the cable had been chosen. The transporter has free wheels, and on compact ground the rolling resistance is about 5 per cent of the weight. The team worked out the weight, about {{pe|0}} N, took 5 per cent of it and obtained a required tension of about {{tst|0}} N. A 5000 N cable seemed more than ample, by almost eight times.

## Where the mistake lies {#errore}

Yusuf Demir reconstructed the calculation with the workshop apprentices, and the first step was the drawing that the team had skipped: the free-body diagram of the transporter on the ramp. Four forces act on the transporter. The weight, vertical, downwards. The normal force of the ground, perpendicular to the ramp. The rolling resistance, parallel to the ramp, opposite to the motion, and so directed down the ramp. The tension of the cable, parallel to the ramp, upwards.

The weight is the only force oblique to the ramp, and has to be split along two directions: one parallel to the ramp, one perpendicular. The parallel component is $m g \sin\theta$ and pulls the transporter towards the bottom of the gully. The perpendicular component is $m g \cos\theta$ and is balanced by the normal force. The rolling resistance is proportional to the normal force, and so to $m g \cos\theta$, and the team’s calculation contained a second, smaller mistake: the 5 per cent should have been applied to the normal force instead of to the whole weight.

The big mistake, however, is another. The team had treated the climb like a level road, completely forgetting the component of the weight along the ramp. With the numbers of the recovery:

- component of the weight along the ramp: $1400 \times {{g|2}} \times \sin 25^\circ \approx {{par|0}}$ N;
- rolling resistance: $0.05 \times 1400 \times {{g|2}} \times \cos 25^\circ \approx {{att|0}}$ N;
- minimum tension for climbing at constant velocity: the sum, about {{tv|0}} N.

The tension needed was about {{rap|1}} times the one estimated, and exceeded the breaking load of the cable. The cable held for the first few metres only because the winch, at the start, had pulled gently and the transporter had stayed almost still, held back in part by its wheels, which were stuck in the gravel. As soon as the transporter began to move, the tension required exceeded 5000 N.

## Why the mistake is frequent {#perche}

The mistake comes from a habit. On the level, the weight is perpendicular to the motion and its work is zero: anyone towing a trolley along a horizontal road has only the resistances to overcome, and a small force is enough. This everyday experience suggests that weight matters little to those who tow, and the intuition remains valid as long as the road is level. On a slope, a part of the weight becomes a force along the motion, and on a ramp of 25 degrees this part is about 42 per cent of the whole weight: much more than the resistances.

Hanna Kowalczyk, who advises the workshop apprentices on safety at work, adds an observation from her own field. The same mistake is made when a wheelchair is pushed up an access ramp: a slope that seems modest, to the eye, requires a push many times greater than on the level, and the standards on wheelchair ramps set low maximum slopes for precisely this reason.

## How to avoid it {#metodo}

The method that would have prevented the break is that of the chapter on the second law, applied without skipping steps.

1. Draw the free-body diagram, with all the forces acting on the body and no others.
2. Choose the axes along the ramp and perpendicular to the ramp, because the motion takes place along the ramp.
3. Split the oblique forces, and on the ramp the only oblique force is the weight.
4. Write the second law along each axis and solve.
5. Check the result with a limiting case: with zero inclination the formula must give back the tension on the level, and with an inclination of 90 degrees it must give back the whole weight.

The formula obtained, $T = m g (\sin\theta + \mu \cos\theta)$, passes both checks. With $\theta = 0$ it gives back $\mu m g$, the resistance on the level. With $\theta = 90^\circ$ it gives back $m g$, the weight of a body lifted vertically.

A last step belongs to safety. The breaking load of a cable is the value at which the cable breaks, and a cable must never work close to that value, because jerks at the start, wear and knots reduce it. After the accident, the workshop of {{colonia}} adopted a simple rule: the calculated tension, multiplied by a safety factor of 2, must stay below the breaking load. For the recovery of the transporter a cable of at least {{tsic|0}} N would be needed.

## Exercises {#esercizi}

::: esercizio The right calculation [base]
Repeat the calculation for a ramp inclined at 10 degrees, with the same transporter and the same rolling resistance. Would the 5000 N cable have held, applying the safety factor of 2?
>>> soluzione
$T = 1400 \times {{g|2}} \times (\sin 10^\circ + 0.05 \cos 10^\circ) \approx 2858$ N. With the factor of 2 about 5716 N are needed, more than the breaking load: according to the workshop rule, the cable is still insufficient even if, without jerks, it would probably have survived.
:::

::: esercizio The limiting slope [medio]
What is the maximum inclination of the ramp for which a 5000 N cable holds the tow at constant velocity, without a safety factor?
>>> soluzione
We solve $\sin\theta + 0.05\cos\theta = 5000/(1400 \times {{g|2}})$. The result is about {{thmax|1}} degrees.
:::

::: esercizio The check at 90 degrees [base]
Why, with $\theta = 90^\circ$, does the rolling resistance disappear from the formula?
>>> soluzione
On a vertical wall the component of the weight perpendicular to the wall is zero, so the normal force is zero, and with it the rolling resistance, which is proportional to it.
:::
