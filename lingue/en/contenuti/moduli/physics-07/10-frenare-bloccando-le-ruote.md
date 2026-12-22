---
id: m10
titolo: Braking with locked wheels
sottotitolo: The mistake of a driver convinced that a locked wheel brakes more than a turning wheel, reconstructed beside the wreck of a rover that ended up on the rocks
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: static friction and the threshold of sliding; kinetic friction; rolling friction; quadratic drag; equilibrium condition
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraphs “Static and kinetic friction” and “Real friction: model, threshold and limits”; report of the harbour of {{colonia}} on the accident on the coast road; H. B. Pacejka, Tyre and Vehicle Dynamics (Butterworth-Heinemann, third edition 2012), chapter 1
c-v0: 30/3.6
c-dl: (30/3.6)^2/(2*0.45*g)
c-da: (30/3.6)^2/(2*0.6*g)
c-dd: (30/3.6)^2/(2*0.45*g)-(30/3.6)^2/(2*0.6*g)
c-fd: 0.5*pPa*0.029/(8.314*T)*1.6*(30/3.6)^2
c-ff: 0.45*1500*g
c-ar: 0.5*pPa*0.029/(8.314*T)*1.6*(30/3.6)^2/1500
---
## The wreck on the rocks {#relitto}

On the coast road, where a tight bend goes round a spur of lava, a transport rover lies overturned on the rocks, ten metres below the edge. Nobody was hurt, because the driver and the passenger were held by their belts and the cab withstood the fall, but the rover is still there, too badly damaged to be worth recovering. The accident report, kept at the harbour, contains the driver’s explanation, and it is the explanation of a very widespread mistake.

## The driver’s explanation {#spiegazione}

The driver was going down towards the bend at 30 kilometres per hour, the maximum speed allowed, on basalt asphalt wet with rain. Coming over a hump he saw that the bend was closer than he expected, and braked as hard as he could, locking the wheels. The rover slid straight on, without turning, and left the road. The driver told the harbour manager that he had done the right thing: a locked wheel, he explained, slides on the asphalt and brakes more than a turning wheel, because a turning wheel, as it rolls, lets the rover go.

The explanation has a plausibility of its own. A wheel rolling freely, without a brake, slows the rover down very little, as the module on rolling friction shows; a locked wheel that slides, instead, produces noise, smoke and black marks on the asphalt, all clues to a large force. It is natural to conclude that the more the wheel slides, the more it brakes.

## Where the mistake lies {#errore}

Farida Nazari, who wrote the technical comment on the report, begins by distinguishing three cases. A wheel rolling freely undergoes only rolling friction, which is very small. A braked wheel that goes on turning, without sliding, has its point of contact at rest with respect to the asphalt at every instant: the tread comes down, stays still for a moment and lifts off. Between tyre and asphalt there therefore acts static friction, and the brake can push it up to the threshold, $\mu_s N$. A locked wheel, finally, slides, and between tyre and asphalt there acts kinetic friction, $\mu_d N$.

The decisive point is that, for rubber on asphalt, kinetic friction is smaller than the threshold of static friction. On wet basalt asphalt, Farida estimates a static coefficient of about 0.6 and a kinetic one of about 0.45. The wheel braked to the limit, just before it locks, brakes more than the locked wheel. By locking the wheels, the driver chose the less effective braking.

The numbers show it. With the wheels locked, the deceleration is $\mu_d g$, and the stopping distance from {{v0|1}} m/s is $v^2/(2\mu_d g)$, about {{dl|1}} m. With braking at the limit of static friction, the deceleration is $\mu_s g$, and the distance falls to about {{da|1}} m: two metres of difference, about {{dd|1}} m, which at the bend on the spur might have been enough.

## The second, more serious mistake {#sterzo}

There is a second effect, however, more important than the first. A wheel that rolls, even if braked, can exert a sideways force, perpendicular to the direction of travel: it is the force that makes it possible to turn, and it too comes from the static friction between tread and asphalt. A locked wheel that slides loses this capacity: kinetic friction opposes the sliding motion, in the direction in which the rover is slipping, and the steering ceases to have any effect. The rover with locked wheels goes straight on, whatever the position of the steering wheel. It is exactly what happened at the bend on the spur.

For this reason modern vehicles, on Earth and on the planet, have anti-lock systems. A sensor measures the rotation of each wheel, and when a wheel is about to lock, a valve reduces the pressure of the brake for an instant, letting it turn again. The cycle is repeated many times a second, and the wheel stays close to the threshold of static friction, without exceeding it. The rover brakes almost as hard as possible and, above all, goes on turning.

## Unexpected help from the air {#aria}

Farida’s comment adds a note that holds only for the planet. At {{v0|1}} m/s, the drag of the dense air on the nose of the rover, with an effective cross-section of about 1.6 square metres, is about {{fd|0}} N, about two fifths of the friction of the locked wheels, about {{ff|0}} N. At the beginning of the braking the air contributes a deceleration of about {{ar|2}} m/s², which decreases rapidly with the velocity. The real stopping distances are therefore a little shorter than those calculated with friction alone. The air helps both ways of braking, and leaves the conclusion intact.

## When intuition is right {#eccezione}

The driver’s intuition has a grain of truth in one particular situation. On loose ground, gravel, sand or snow, the locked wheel pushes ahead of itself a wedge of material that brakes it, and the stopping distance may turn out to be shorter than with braking at the limit. For this reason the anti-lock systems of field rovers have a mode for loose ground. On asphalt, wet or dry, the rule remains that of the comment: a wheel that turns brakes better and steers.

## Exercises {#esercizi}

::: esercizio On dry asphalt [base]
On dry basalt asphalt the coefficients are about 0.8 static and 0.65 kinetic. Work out the stopping distances from 30 km/h with the wheels locked and with braking at the limit, neglecting the air.
>>> soluzione
Locked wheels: $8.33^2/(2 \times 0.65 \times {{g|2}}) \approx 5.9$ m. Braking at the limit: $8.33^2/(2 \times 0.8 \times {{g|2}}) \approx 4.8$ m.
:::

::: esercizio The mark on the asphalt [medio]
The traffic police estimate the speed of a vehicle from the length of its braking marks. If the marks of a rover on wet basalt are 6 m long, what was the speed of the rover at the beginning of the braking, neglecting the air?
>>> soluzione
From $v^2 = 2\mu_d g d$ we obtain $v = \sqrt{2 \times 0.45 \times {{g|2}} \times 6} \approx 7.0$ m/s, about 25 km/h. Taking account of the air, the estimate would be a little higher.
:::
