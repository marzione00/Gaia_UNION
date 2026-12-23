---
id: m01
titolo: How hard a collision pushes
sottotitolo: Momentum, the impulse of a force and the theorem that links them, followed along the jetty of the harbour, where the barges stop against the fenders and a crate falls from the crane
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: momentum; impulse of a force; impulse theorem; average force in a collision
fonti: Book of the galaxy, chapter “Momentum and collisions”, paragraph “Momentum and impulse”; I. Newton, Philosophiae Naturalis Principia Mathematica (1687), definition II and second law; D. Halliday, R. Resnick, J. Walker, Fundamentals of Physics, chapter 9
c-pb: 30000*0.5
c-f4: 30000*0.5/4
c-f02: 30000*0.5/0.2
c-fpk: 2*30000*0.5/4
c-vh: sqrt(2*g*2)
c-ve: sqrt(2*9.80665*2)
c-ph: 20*sqrt(2*g*2)
c-fc: 20*sqrt(2*g*2)/0.01
c-fs: 20*sqrt(2*g*2)/0.15
c-pw: 20*g
---
## The jetty of the barges {#molo}

The harbour of {{colonia}} lives on barges. Every day about a dozen flat hulls, loaded with cultivated timber, ore and boxes of fish, cross the strait between the islands and stop against the main jetty, where a row of rubber fenders absorbs the shock of the mooring. Teodora Lungu, who designs the jetties, knows that the wrong fender is dangerous in two ways: too stiff, it passes on to the jetty and to the hull forces able to split timber; too soft, it lets the barge crush it completely and hit the stone. To design it well she needs two quantities that the module introduces: the momentum of the barge and the impulse of the force that stops it.

## Momentum {#quantita}

A barge of thirty tonnes approaching the jetty at half a metre per second is difficult to stop; a canoe of one hundred kilograms at the same velocity is stopped with one hand. A canoe arriving at ten metres per second, in its turn, is more difficult to stop than one arriving slowly. Experience suggests that the difficulty of stopping a body depends both on its mass and on its velocity. The quantity that combines them is momentum,

$$ \vec p = m\,\vec v . $$

Momentum is measured in kilogram metres per second. The barge of the example has a momentum of about {{pb|0}} kg·m/s, the canoe at half a metre per second a momentum of fifty: three hundred times less.

Momentum is a vector, with the direction of the velocity. Two equal barges moving at the same speed in opposite directions have opposite momenta, and their sum is zero, even though neither of the two is at rest. The kinetic energy of the same two barges, which is an always positive scalar, adds up instead without cancelling. The difference is decisive in collisions, and the following modules make use of it: momentum keeps the information on the direction of motion, which kinetic energy loses.

Newton called this quantity quantity of motion in the second definition of the Principia, and his second law, in its original form, concerns precisely its change: the change of motion is proportional to the force impressed and takes place in the direction of the force.

## The impulse of a force {#impulso}

To stop the barge, the fender has to change its momentum from {{pb|0}} kg·m/s to zero. The second law, written with momentum, says that the resultant force on a body is equal to the rate at which its momentum changes:

$$ \vec F = \frac{\Delta \vec p}{\Delta t} , $$

for a constant force in an interval $\Delta t$. Multiplying by the interval we obtain

$$ \vec F\,\Delta t = \Delta \vec p . $$

The product of the force and the duration of its action is called impulse, and the equality is the impulse theorem: the impulse of the resultant force on a body is equal to the change in its momentum. Impulse is measured in newton seconds, a unit equivalent to the kilogram metre per second.

The theorem has a consequence that Teodora uses every day. The same change in momentum is obtained with a large force for a short time or with a small force for a long time. If the fender stops the barge in four seconds, the average force is {{pb|0}} divided by four, about {{f4|0}} N. If the barge hit the stone of the jetty directly and stopped in two tenths of a second, the average force would rise to about {{f02|0}} N, twenty times more. This is what the fender is for: lengthening the time of the collision, and reducing the force in proportion.

## The force that changes {#variabile}

The force of a fender, during a mooring, changes continually: it is zero at the first contact, grows while the rubber is being squashed, reaches a maximum when the barge stops and returns to zero when the barge moves away or stays at rest against the jetty. The impulse theorem holds in this case too, provided the impulse is calculated as the area under the graph of the force as a function of time. On that graph, the change in momentum is the area between the curve and the time axis.

The average force is the constant force that, in the same time, would give the same impulse: the height of a rectangle with the same base and the same area as the curve. For a graph in the shape of a triangle, with the force growing and falling regularly, the maximum is twice the average force. The fender of the barge, with an average force of about {{f4|0}} N in four seconds, therefore reaches a maximum of about {{fpk|0}} N, and it is the maximum that counts for the strength of the jetty and of the hull.

The harbour register keeps the graphs of the force measured by sensors mounted behind the fenders, and Teodora uses them to check her designs: the area under each graph, calculated by adding up thin rectangles, must coincide with the momentum of the barge before the mooring.

## The falling crate {#cassa}

On the jetty, a crane lifts the crates from the barges. One day a crate of twenty kilograms slips from the hook at a height of two metres and falls onto the stone floor. On {{pianeta}}, with its gravity, the crate arrives at the ground at about {{vh|2}} m/s, against the {{ve|2}} m/s or so that it would reach on Earth from the same height, and with a momentum of about {{ph|0}} kg·m/s.

The stone stops the crate in about one hundredth of a second, and the average force of the collision is about {{fc|0}} N, almost sixty times the weight of the crate, about {{pw|0}} N. If the crate fell onto a foam mattress, which stopped it in fifteen hundredths of a second, the average force would fall to about {{fs|0}} N. The momentum to be cancelled is the same; what changes is the time, and with it the force.

The same principle explains many everyday gestures. Someone catching a ball draws their hands back, lengthening the time of the catch; someone jumping from a low wall bends their knees on landing; helmets and car bumpers deform in order to lengthen the duration of the collision. On a planet with a gravity greater than the Earth’s, every fall carries a greater momentum, and precautions count for more.

## A sideways impulse {#traverso}

The vector nature of impulse is seen when the force is not parallel to the motion. A barge gliding along the jetty at half a metre per second, parallel to the quay, is pushed sideways by a tug to bring it against the fenders. The tug pushes at right angles to the motion for ten seconds, with an average force of 600 newtons. The impulse, of six thousand newton seconds, is perpendicular to the initial momentum of the barge, and changes only its sideways component: the barge, of thirty tonnes, acquires a sideways velocity of two tenths of a metre per second, and goes on gliding along the jetty at half a metre per second. Its final momentum is the vector sum of the two components, and the barge approaches the quay along an oblique trajectory.

The calculation shows a useful habit: splitting momentum and impulse along two axes and applying the theorem to each component separately. Along the axis of the jetty the impulse is zero, and that component of the momentum stays the same; along the perpendicular axis it changes by the amount given by the impulse of the tug.

## A force that is not seen {#reazione}

The impulse theorem concerns the resultant force on a body. During the mooring, the barge is also acted on by its weight, by the push of the water from below and by the resistance of the water on the hull. The weight and the push of the water are vertical and balance; the resistance of the water, horizontal, brakes the barge even without fenders, but in a slow mooring it is much smaller than the force of the fender. For this reason, in the calculation, Teodora considers only the fender. In a more accurate calculation, the resistance of the water would contribute to the impulse, and the fender would have to supply a little less.

By the third law, the barge exerts on the fender, and through the fender on the jetty, an equal and opposite force. The impulse that the jetty receives is therefore equal and opposite to that received by the barge: the jetty, firmly anchored to the seabed, passes it on to the planet, whose momentum changes by an imperceptible amount.

## What to take with you {#portare}

The momentum of a body is the product of its mass and its velocity, and is a vector. The impulse of a force is the product of the force and the duration of its action, or the area under the graph of the force as a function of time. The impulse of the resultant force is equal to the change in momentum. To stop a body with a small force the time of the collision must be lengthened: it is the principle of fenders, of helmets and of bent knees. The paragraph of the book [“Momentum and impulse”](unit:physics-09#s-2-19) takes up these themes again and extends them to forces measured at intervals.

## Check questions {#controllo}

::: esercizio The canoe and the barge [base]
A canoe of 120 kg crosses the strait at 3 m/s; a barge of 30 t moves at 0.05 m/s. Which of the two has the greater momentum?
>>> soluzione
Canoe: $120 \times 3 = 360$ kg·m/s. Barge: $30{,}000 \times 0.05 = 1500$ kg·m/s. The barge, although almost at rest, has a momentum more than four times greater.
:::

::: esercizio The softer fender [base]
A softer fender stops the same barge of 30 t, which arrives at 0.5 m/s, in 6 s instead of 4. How large is the average force? And the maximum, if the graph of the force is a triangle?
>>> soluzione
Average force: $15{,}000/6 = 2500$ N. Maximum: twice as much, 5000 N.
:::

::: esercizio A collision with a rebound [medio]
A ball of 0.4 kg hits a wall at 10 m/s and bounces back at 8 m/s. What is the impulse of the wall on the ball? If the contact lasts 0.02 s, what is the average force?
>>> soluzione
The momentum passes from $+4$ to $-3.2$ kg·m/s, and the impulse is $-7.2$ N·s, directed opposite to the initial motion. The average force is $7.2/0.02 = 360$ N. The rebound requires a greater impulse than stopping.
:::
