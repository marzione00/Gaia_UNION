---
id: m16
titolo: The forces inside the body
sottotitolo: A physiotherapist among the greenhouse benches explains why running loads the legs more than the weight, why the hip bears more than the whole body and how to land from a jump
tipo: ponte
livello: applica
minuti: 35
luogo: sito:serre
concetti: second law of dynamics; third law and interaction pairs; normal force; weight and mass; apparent weight; free-body diagram
fonti: Book of the galaxy, chapter “Forces and Newton’s laws”, paragraphs “Third law: interactions are mutual” and “The forces you will meet most often”; J. Nilsson, A. Thorstensson, Ground reaction forces at different speeds of human walking and running, Acta Physiologica Scandinavica 136 (1989); G. Bergmann and others, Hip contact forces and gait patterns from routine activities, Journal of Biomechanics 34 (2001); F. Pauwels, Der Schenkelhalsbruch, ein mechanisches Problem (1935)
c-pw70: 70*g
c-pt70: 70*9.80665
c-run: 2.5*70*g
c-avg: 70*g/0.65
c-pk: 70*g/0.65*pi/2
c-pkr: pi/2/0.65
c-pk5: pi/2/0.5
c-hip: 2.38*70*g
c-soft: 1+0.5/0.3
c-hard: 1+0.5/0.03
c-fsoft: 70*g*(1+0.5/0.3)
c-fhard: 70*g*(1+0.5/0.03)
---
## Among the greenhouse benches {#serre}

In the greenhouses of {{colonia}} people work standing up, walk a great deal, lift trays of compost and go up and down the ladders of the highest benches. Hanna Kowalczyk, the colony’s physiotherapist, goes round the greenhouses two mornings a week, and the pains that the growers tell her about are almost always the same: knees, back, ankles. To explain where they come from, Hanna uses Newton’s laws, and starts from a question that surprises everyone: how hard does the floor push under the feet of someone walking?

## The floor pushes more than the weight {#reazione}

A person standing still receives from the floor a normal force equal to their weight. For a person of 70 kg, on {{pianeta}}, the weight is about {{pw70|0}} N, a little less than the {{pt70|0}} N or so that the same person would weigh on Earth. When the person walks, however, the force of the floor changes all the time, and the force plates of biomechanics laboratories record it instant by instant.

The classic measurements of Johnny Nilsson and Alf Thorstensson, published in 1989, give the reference values. In walking, the peak of the vertical component of the ground force varies between about once and one and a half times the weight, and grows with speed. In running, the peak rises to between two and almost three times the weight. A grower of 70 kg running along the greenhouse corridor receives from the floor, at every footfall, a push that may reach about {{run|0}} N.

The second law explains why. Applied to the whole body, with the positive direction upwards, it says that the normal force minus the weight is equal to the mass times the vertical acceleration of the centre of mass: $N - m g = m\,a$. When the foot touches the ground, the body is coming down, and the floor has to brake its descent and then launch it upwards again: the acceleration is upwards, and the normal force exceeds the weight. It is the same mechanism as that of the scale in the cage of the mine, when the cage slows down on the way down.

## A calculation about running {#corsa}

There is a simple way of understanding why running loads the legs so much. At the end of every step, a runner is back at the same height and with the same vertical velocity with which the step began, so, on average over a step, the vertical acceleration is zero. By the second law, the average resultant of the vertical forces is zero too: the force of the ground, averaged over the whole step, is equal to the weight.

The ground, however, pushes only when a foot is resting on it. In walking there is always at least one foot on the ground, and the push is spread over the whole step. In running, at every step the runner stays in contact for a fraction of the time, between half and three quarters depending on the speed, and for the rest is in flight. With a contact fraction of 65 per cent, for the average over the whole step to remain equal to the weight, the force during contact must on average be the weight divided by 0.65, about one and a half times the weight: for the grower of 70 kg, about {{avg|0}} N.

During contact the force grows and then falls, with a trend similar to an arc, and its peak exceeds the average. For an arc of sinusoidal shape the peak is the average multiplied by $\pi/2$, and the calculation gives about {{pk|0}} N, about {{pkr|1}} times the weight. The result, obtained with the second law alone, falls in the range measured by the force plates.

## The hip bears more than the body {#anca}

The forces inside the joints are even greater. As early as 1935 the orthopaedist Friedrich Pauwels had understood why: when we stand on one leg, the weight of the upper part of the body tends to make the pelvis rotate towards the raised side, and the hip muscles hold it back by pulling with a lever arm much shorter than that of the weight. To balance the effect of the weight with a short lever arm, the muscles have to pull with a force several times greater, and the head of the femur has to bear the sum of the force of the muscles and of the weight.

Direct measurements came with instrumented hip prostheses, which contain force sensors and transmit the data by radio. In 2001 Georg Bergmann’s group, in Berlin, published the data of four patients: in walking at about 4 km/h, the force on the hip was on average 238 per cent of body weight, and rose to 251 per cent when climbing stairs and to 260 per cent when going down them. For the grower of 70 kg on {{pianeta}}, walking means loading the hip, at every step, with about {{hip|0}} N.

By the third law, the force with which the femur pushes on the pelvis is equal and opposite to that with which the pelvis pushes on the femur. The tissues of the joint, the cartilage above all, are the point at which this pair of forces is exchanged, and their wear depends on the magnitude of the pair and on the number of repetitions: a few million steps a year.

## Landing from a jump {#salto}

Hanna insists above all on a gesture that is often repeated in the greenhouses: jumping down from the last rung of the bench ladder, half a metre above the floor. On impact, the body arrives with a vertical velocity $v = \sqrt{2 g h}$, and has to stop in a distance $d$, the one through which the legs bend. The average deceleration is $v^2/(2d) = g\,h/d$, and the average force of the floor is

$$ N = m\,(g + a) = m g \left(1 + \frac{h}{d}\right) . $$

The formula shows that the force depends on the ratio between the height of the jump and the braking distance. Landing with knees that bend through 30 cm, the average force is about {{soft|1}} times the weight, about {{fsoft|0}} N. Landing with stiff legs, with a braking distance of 3 cm left only to the soles and the heels, the average force rises to about {{hard|0}} times the weight, about {{fhard|0}} N. The same jump, with the same velocity of impact, produces forces that differ by more than six times according to the way of landing.

## From physics to advice {#consiglio}

The recommendations that Hanna leaves to the growers translate the formulas into gestures. Climb down the ladder instead of jumping, and, if you do jump, land with bent knees. Walk, in the corridors, instead of running with trays in your hands. Lift the trays holding them close to your body, to shorten the lever arm of the load and reduce the effort of the back muscles. In all cases the rule is the same: reducing the accelerations of the body and the lever arms of the loads reduces the forces that the tissues have to bear.

## Exercises {#esercizi}

::: esercizio The force plate in the greenhouse [base]
A grower of 80 kg is standing still on a force plate. What does the plate show on {{pianeta}}? What does it show at the instant at which the grower, after bending his knees to jump, accelerates his body upwards at 4 m/s²?
>>> soluzione
At rest, the plate shows the weight, $80 \times {{g|2}} \approx 733$ N. During the push, $N = m(g + a) = 80 \times ({{g|2}} + 4) \approx 1053$ N.
:::

::: esercizio The flight time of running [medio]
Running faster, a runner stays in contact for 50 per cent of the time instead of 65. What are the average force and the peak of the ground force during contact, in multiples of the weight?
>>> soluzione
The average force during contact is the weight divided by the contact fraction, and so twice the weight. With the sinusoidal arc, the peak is about {{pk5|1}} times the weight, a little above the greatest values measured for fast running.
:::
