---
id: m13
titolo: Lowering the lens of the lighthouse
sottotitolo: A programme of descent with limited acceleration for recovering a glass lens of 180 kilograms, and the safety zone decided with free fall
tipo: caso
livello: applica
minuti: 35
luogo: sito:faro
concetti: piecewise motions; position law of accelerated motion; relation between velocity and displacement; free fall and gravitational acceleration; velocity-time graph and area of the trapezium; reaction time and stopping distance
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, paragraphs “Motions in stages” and “Vertical motion and free fall”; the recovery of the lens is invented
c-ta: 0.8/0.5
c-da: 0.5*0.5*ta^2
c-dc: 25-2*da
c-tc: dc/0.8
c-tt: 2*ta+tc
c-tf: sqrt(2*25/g)
c-vf: g*tf
---
## The lens {#lente}

The ruined lighthouse on the northern tip of the atoll has lost the roof of its lantern in a storm, but its lens is intact: a great cylinder of glass prisms, mounted in a brass frame, with a mass of about 180 kilograms. The colony wants to recover it to install it in the new lighthouse of the harbour. The lens is 25 metres up, at the top of a stone tower with a spiral staircase too narrow for it to pass through. The only way is to lower it from outside, with a winch fixed to the top of the tower.

Ilse Varga prepares the programme of descent, and the technical council examines it as a case study. There are two questions: how to bring the lens down without damaging it, and what zone around the tower must be kept clear during the operation.

## The constraints {#vincoli}

The lens is fragile. The glass prisms are fixed to the frame with an old putty, and a jolt might detach them. The supplier of the winch advises not exceeding, for a load of this type, an acceleration of 0.5 m/s² in magnitude, either at the start or in braking, and a velocity of 0.8 m/s, to prevent the load from swinging in the wind and striking the tower. The lens must start from rest and arrive at the ground at rest.

## The programme {#programma}

The fastest programme that respects the constraints has three stretches, like that of the cage of the mine. In the first stretch the lens accelerates downwards at 0.5 m/s² until it reaches 0.8 m/s: it takes ${{ta|1}}$ seconds and comes down by $\tfrac12 \times 0.5 \times {{ta|1}}^2 \approx {{da|2}}$ metres. The third stretch, the braking, is symmetrical, and takes up another {{da|2}} metres. The central stretch, at constant velocity, must cover the remaining {{dc|2}} metres, and lasts about {{tc|1}} seconds. The whole descent lasts about {{tt|1}} seconds.

The velocity-time graph is a very low and very wide trapezium: the ramps of acceleration and braking last a few seconds, and almost all the descent takes place at constant velocity. The area of the trapezium must be 25 metres, and it is the check that Ilse makes before loading the programme into the winch.

## A gentler programme {#dolce}

One of the technicians observes that the three-stretch programme has a fault: at the instant at which the first ramp begins, the acceleration passes suddenly from zero to 0.5 m/s², and in the same way at the end. An abrupt change in the acceleration is transmitted to the load like a blow, and long ropes amplify its effects with small oscillations. The engineers of lifts and industrial robots know the problem, and use programmes in which the acceleration grows and falls gradually, with acceleration ramps. The rate at which the acceleration changes is called jerk, and it is limited just like the acceleration itself.

Ilse modifies the programme: the acceleration grows from zero to 0.5 m/s² in one second, stays constant, and falls to zero in one second before the running velocity is reached; the braking follows the same pattern. The velocity-time graph loses its corners, and the descent lasts one second longer. The calculation of each stretch still requires the laws of motion, applied to an acceleration that changes linearly, or else the step-by-step method.

## The rope during the ramps {#fune}

The programme of descent also has an effect on the rope, which the technical council wants to know. When the lens is at rest or comes down at constant velocity, the rope supports it with a force equal to its weight, about $180 \times {{g|2}}$ newtons, that is a little more than 1440 newtons. During the starting ramp, while the lens accelerates downwards, the rope supports it a little less: the difference between the weight and the tension is precisely what makes the lens accelerate. During the braking, while the lens slows down as it descends, the rope has to pull it with more than its weight.

The study of forces, in another unit, shows that the tension in the braking is the mass times the sum of the acceleration of gravity and the deceleration: about $180 \times ({{g|2}} + 0.5)$ newtons, that is about 1530 newtons, six per cent more than the weight. With an acceleration limited to 0.5 m/s² the increase is small, and the rope chosen, with a breaking load of ten thousand newtons, has an ample margin. An abrupt stop, instead, with a deceleration of many metres per second squared, would multiply the tension: this is another reason why the supplier of the winch limits the acceleration.

## The safety zone {#sicurezza}

The second question concerns the worst case: the rope that breaks or the winch that gives way with the lens at the top. In that case the lens would fall freely from 25 metres. On {{pianeta}}, neglecting the air, the fall would last $\sqrt{2 \times 25/{{g|2}}} \approx {{tf|2}}$ seconds, and the lens would touch the ground at about {{vf|0}} m/s.

Two and a half seconds are too few to get to safety. A person at the foot of the tower takes about one second to react to a shout, and in the remaining second and a half can run three or four metres. For this reason the solution accepted by the technical council does not count on escape: during the descent nobody may be less than fifteen metres from the base of the tower, and the two operators of the winch work at the top, under the supporting frame. The distance of fifteen metres also takes account of the fragments of glass and brass that would bounce after the impact, and of the fact that the lens, hanging from a long rope, might swing in the wind before falling.

## The day of the recovery {#recupero}

The recovery takes place on a morning with little wind. The lens comes down in a little less than thirty-four seconds, turns slightly on itself half-way down, and settles on the trolley prepared at the base of the tower with an almost imperceptible contact. An accelerometer fixed to the frame records the whole descent: the two ramps, gentler than the three-stretch programme would have allowed, and a maximum peak of 0.52 m/s², just beyond the limit, during a gust. The safety register notes the value and judges it acceptable.

## Check questions {#controllo}

::: esercizio A slower rope [base]
If the maximum velocity were limited to 0.5 m/s, with the same acceleration of 0.5 m/s², how long would the descent of 25 m last?
>>> soluzione
Each ramp lasts 1 s and takes up 0.25 m. The central stretch covers 24.5 m in 49 s. The descent lasts about 51 s.
:::

::: esercizio The fall on Earth [medio]
How long would the free fall of the lens from 25 m last on Earth, and at what velocity would it touch the ground? Would the margin of time for getting away be greater or smaller?
>>> soluzione
$t = \sqrt{2 \times 25/9.81} \approx 2.26$ s and $v \approx 22.1$ m/s. The margin would be smaller, by about a quarter of a second, and the impact more violent.
:::

::: esercizio The tension in the braking [medio]
If the braking of the lens took place at 2.0 m/s² instead of 0.5 m/s², by how much would the tension of the rope exceed the weight, on {{pianeta}}?
>>> soluzione
The tension would be about $180 \times ({{g|2}} + 2.0) \approx 1804$ N, against a weight of about 1444 N: 25 per cent more.
:::
