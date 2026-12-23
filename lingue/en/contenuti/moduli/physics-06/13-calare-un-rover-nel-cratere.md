---
id: m13
titolo: Lowering a rover into the crater
sottotitolo: A design case on the inner wall of a crater, with three slopes, a winch, a cable and a safety factor to be respected
tipo: caso
livello: applica
minuti: 40
luogo: raro:cratere
concetti: inclined plane with friction; tension of strings and ropes; static and kinetic friction; free-body diagram; strategy for solving a dynamics problem; second law of dynamics
fonti: Book of the galaxy, chapter “Forces and Newton’s laws”, paragraphs “Solving a dynamics problem” and “The forces you will meet most often”; workshop register of {{colonia}}, record of the descent into the crater; invented data for the case, with friction coefficients in a realistic range for wheels and regolith
c-pr: 900*g
c-t20: 900*g*(sin(20*pi/180)-0.05*cos(20*pi/180))
c-t30: 900*g*(sin(30*pi/180)-0.05*cos(30*pi/180))
c-t38: 900*g*(sin(38*pi/180)-0.05*cos(38*pi/180))
c-tfr: 900*g*(sin(38*pi/180)-0.05*cos(38*pi/180))+900*0.5
c-amm: 12000/2
c-fv: 0.6*2500*g
c-tl: 900*g*(sin(38*pi/180)-0.4*cos(38*pi/180))
c-tang: atan(0.55)*180/pi
c-afree: g*(sin(38*pi/180)-0.05*cos(38*pi/180))
c-vfree: sqrt(2*g*(sin(38*pi/180)-0.05*cos(38*pi/180))*20)
---
## The problem {#problema}

On the floor of the crater to the south of the plateau, about seventy metres below the rim, there is an outcrop of a rock layer that the colony’s geologists want to study from close by. The field rover, 900 kilograms with the instruments on board, can travel over the flat floor of the crater, and climb back with the cable; the inner wall, however, is too steep to go down under its own power. The team decides to lower it with a winch, and asks Yusuf Demir to check the plan before the descent.

The wall, surveyed with a rangefinder, has three stretches: at the top a slope of 20 degrees, in the middle one of 30, at the bottom, for the last twenty metres, one of 38. The winch is mounted on the load bed of a transporter of 2500 kilograms, parked on the level rim of the crater. The cable has a breaking load of 12,000 N, and the workshop rule imposes a safety factor of 2: the working tension must stay below {{amm|0}} N.

Two decisions remain to be taken: whether to lower the rover with its wheels free or with its wheels locked by the brake, and at what velocity.

## The model {#modello}

During the descent the rover is a body on an inclined plane, held back by a cable parallel to the wall. The free-body diagram contains four forces: the weight, vertical, of about {{pr|0}} N; the normal force, perpendicular to the wall; the tension of the cable, parallel to the wall, upwards; the friction, parallel to the wall, opposite to the motion, and so upwards too, because the rover is going down.

With the axis along the wall and the positive direction downwards, the second law gives, for a descent with acceleration $a$,

$$ m\,a = m g \sin\theta - \mu\, m g \cos\theta - T \qquad\Rightarrow\qquad T = m g\,(\sin\theta - \mu \cos\theta) - m\,a . $$

At constant velocity the acceleration is zero. When the winch brakes the descent, the acceleration is directed upwards, and so negative with this choice of axes, and the tension grows.

## First hypothesis: free wheels {#libere}

With free wheels, the friction is the rolling resistance, with a coefficient of about 0.05 on the compact regolith of the wall. The tensions at constant velocity, in the three stretches, are:

| stretch | slope | tension (N) |
|---|---:|---:|
| top | 20° | {{t20|0}} |
| middle | 30° | {{t30|0}} |
| bottom | 38° | {{t38|0}} |

The tension grows with the slope, because the component of the weight along the wall grows and the normal force decreases, and the friction with it. The critical stretch is the last. If the winch, in the bottom stretch, has to stop the rover with a deceleration of 0.5 m/s², the tension rises to about {{tfr|0}} N, still below the working limit. The hypothesis is acceptable, with a narrow margin: a more abrupt deceleration, for example that of an emergency stop, might exceed the limit.

## Second hypothesis: locked wheels {#bloccate}

With the wheels locked by the brake, the rover slides on the regolith, and the friction becomes the kinetic friction between rubber and dust, with a coefficient of about 0.4. In the bottom stretch the tension at constant velocity falls to about {{tl|0}} N, a little more than half of the previous case: the friction does a large part of the work of holding back, and the cable is stressed much less.

The hypothesis has two defects, and the team knows them. The first concerns static friction. With a static coefficient of about 0.55, the rover standing with its wheels locked stays in equilibrium by itself only on slopes of less than about {{tang|0}} degrees, the angle whose tangent is 0.55. In the top stretch the rover would stop by itself as soon as the cable slackened; in the middle stretch, just beyond that angle, and in the bottom one it would slide in any case, and the cable would have to hold it. So far, no harm done. The second defect is more serious: a rover that slides on locked wheels digs furrows in the regolith, may meet a stone and overturn, and the kinetic friction, on an irregular wall, changes from one metre to the next, with jerks on the cable that are difficult to predict.

## The decision {#decisione}

Yusuf Demir proposes an intermediate solution, and the team adopts it. In the top and middle stretches the descent is made with free wheels, at a low, constant velocity, about 0.3 m/s, with tensions well below the limit. Before the bottom stretch the rover stops, and the team checks the anchorage. In the bottom stretch the descent is made with free wheels and the brake ready, at a velocity of 0.2 m/s, and with a second safety cable, anchored to a boulder on the rim, which goes taut only if the first gives way.

There remains the transporter that carries the winch to be checked. The cable pulls the transporter towards the crater with a force equal to the tension. What holds it back is the static friction of the tyres on the level rim, which with a coefficient of 0.6 is at most about {{fv|0}} N, more than twice the greatest tension expected. The team, to be on the safe side, anchors the transporter in any case to two stakes driven into the rock.

## What happens if the cable gives way {#cedimento}

The safety factor exists because the consequences of a break are serious. If the cable broke at the beginning of the bottom stretch, with the wheels free, the rover would accelerate along the wall at $a = g(\sin 38^\circ - 0.05\cos 38^\circ) \approx {{afree|2}}$ m/s², and after the twenty metres of the stretch it would arrive at the floor at about {{vfree|0}} m/s, a velocity that would destroy the instruments. The safety cable serves to prevent precisely this scenario.

## Questions for discussion {#domande}

::: esercizio The tension in the middle stretch [base]
Check the value of the tension at constant velocity in the 30-degree stretch, with free wheels, starting from the formula of the model.
>>> soluzione
$T = 900 \times {{g|2}} \times (\sin 30^\circ - 0.05 \cos 30^\circ) = 900 \times {{g|2}} \times (0.500 - 0.043) \approx {{t30|0}}$ N.
:::

::: esercizio The maximum deceleration [medio]
In the bottom stretch, with free wheels, what is the maximum deceleration that the winch can impose on the rover without exceeding the working tension of 6000 N?
>>> soluzione
From $6000 = {{t38|0}} + 900\,a$ we obtain $a \approx 1.39$ m/s². A more abrupt braking would exceed the working limit.
:::

::: esercizio The slope of equilibrium [medio]
Explain why the rover with its wheels locked stays at rest by itself on a slope of 25 degrees and slides on one of 32, with a coefficient of static friction of 0.55.
>>> soluzione
Equilibrium requires $m g \sin\theta \le \mu_s\, m g \cos\theta$, that is $\tan\theta \le 0.55$. At 25 degrees the tangent is about 0.47 and the equilibrium holds; at 32 degrees it is about 0.62 and the rover slides.
:::
