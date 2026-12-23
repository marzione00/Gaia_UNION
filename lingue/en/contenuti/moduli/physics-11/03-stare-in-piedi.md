---
id: m03
titolo: Standing upright
sottotitolo: The centre of gravity, the base of support and toppling, the three types of equilibrium and the role of friction, studied on the tank and the ladder of the outpost, where the wind in the dense air and the light gravity conspire against stability
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: centroid; stability and toppling; stable, unstable and neutral equilibrium; friction in equilibrium; equilibrium conditions of the rigid body; torque of a force; constraint reactions
fonti: Book of the galaxy, chapter “Torques, levers and equilibrium”, paragraph “Centre of gravity and stability”; J. L. Meriam, L. G. Kraige, Engineering Mechanics: Statics (Wiley), chapters on friction; D. Halliday, R. Resnick, J. Walker, Fundamentals of Physics, chapter on equilibrium
c-zg: (2000*4+800*2)/2800
c-wf: 0.8*2.56*0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-vf: sqrt(2800*g*1/4/(0.8*2.56)*2/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)))
c-ve: sqrt(1100*g*1/4/(0.8*2.56)*2/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)))
c-vt: sqrt(1100*9.81*1/4/(0.8*2.56)*2/1.225)
c-tg: sqrt(1/g)
c-tt: sqrt(1/9.81)
c-th: atan(1/(2*0.4))*180/pi
c-tc: atan((0.5+2)/(3*0.4))*180/pi
---
## The outpost on the ridge {#cresta}

The outpost to the east of {{colonia}} stands on a basalt ridge, from which the geysers of the valley are watched. On the roof of the main hut there is a water tank, a steel cylinder mounted on four legs, which collects condensation and distributes it by gravity. An aluminium ladder for climbing up to the tank leans against the wall. After the last storm, the tank, emptied for cleaning, was found tilted and with one leg bent, and the ladder on the ground, having slipped on the gravel. Marta Kovač goes up to the outpost to understand what happened, with Kofi Asante carrying the tape measure and the notebook.

## The centre of gravity {#baricentro}

The weight of an extended body is the sum of the weights of its pieces, distributed throughout its volume. For the torque with respect to a horizontal axis, however, all those weights behave like a single force, equal to the total weight, applied at one point: the centre of gravity. In a uniform gravitational field, like the one near the surface of the planet, the centre of gravity coincides with the centre of mass, the average of the positions of the pieces weighted with their masses.

For a uniform, symmetrical body the centre of gravity is at its centre of symmetry. For a composite body it is calculated as the weighted average of the centres of gravity of the parts. The full tank has 2000 kg of water and steel with its centre of gravity 4 m from the ground; the frame and the platform, 800 kg with their centre of gravity at 2 m. The centre of gravity of the whole is at a height of about {{zg|2}} m, closer to that of the heavier part. When the tank is emptied, the weight at the top decreases and the centre of gravity of the whole comes down; the module on the experiment at the terraces shows how the centre of gravity of an irregular body is found by hanging it.

## When a body topples over {#ribalta}

A body resting on a base stays upright as long as the vertical line through its centre of gravity falls inside the base of support, that is inside the polygon whose vertices are the points of contact with the ground. In that case the weight, with respect to every edge of the base, has a torque that brings the body back down, on the side of the base. If the vertical line leaves the base, the weight has a torque that turns the body about the edge, and the body topples over.

For a body with a base of width $b$ and a centre of gravity at height $h$, tilted slowly about an edge, toppling begins when the angle of tilt $\theta$ satisfies

$$ \tan\theta = \frac{b/2}{h} . $$

A wide base and a low centre of gravity give a large critical angle and a body that is hard to topple. For this reason heavy loads are placed low down, building-site rovers have wide-set wheels and cranes spread their outriggers before lifting. Gravity is missing from the formula: a body tilted slowly topples at the same angle on any planet.

## Three types of equilibrium {#tipi}

Kofi puts three objects on the table of the outpost: a marble in a bowl, a marble on top of an upturned bowl, a marble on a flat shelf. All three are in equilibrium, because the weight and the reaction of the support balance. What happens if they are moved a little? The first comes back: the equilibrium is stable. The second moves further and further away: the equilibrium is unstable. The third stays where it is put: the equilibrium is neutral.

The criterion can be read with potential energy. In stable equilibrium a small displacement raises the centre of gravity, and the potential energy has a minimum; in unstable equilibrium the centre of gravity goes down, and the energy has a maximum; in neutral equilibrium the centre of gravity stays at the same height. A body resting on a base is in stable equilibrium for small tilts, because when it is tilted about an edge the centre of gravity rises; it becomes unstable when the centre of gravity arrives above the edge, at the highest point of its arc, and from there on it comes down as the body topples over.

## Unstable equilibrium and time {#tempo}

An unstable equilibrium can be maintained, provided it is corrected quickly. A person standing, a child balancing a stick on the palm, a tightrope walker on the wire are bodies in unstable equilibrium that stay upright thanks to continual corrections. Physics says how much time they have for correcting. A body that tilts about a pivot, with its centre of gravity above the pivot, moves away from equilibrium exponentially, with a characteristic time that for a thin body is about $\sqrt{h/g}$, where $h$ is the height of the centre of gravity. For a stick two metres long, with its centre of gravity at one metre, the time is about {{tg|2}} s on the planet and about {{tt|2}} s on Earth: with the light gravity of {{pianeta}} there is a little more time to react, and a stick balanced on the palm is slightly easier to hold.

The tightrope walker’s long pole makes use of the same principle in another way. It increases the moment of inertia of the system about the wire, and with it the characteristic time: an accidental tilt develops more slowly, and the walker has time to shift the pole to bring the centre of gravity back above the wire. The longest poles are also flexible and droop at the ends, and their weight, lower than the wire, lowers the centre of gravity of the whole.

## The wind and the tank {#vento}

Marta reconstructs the storm. The wind presses on the tank, a cylinder 1.6 m in diameter and 1.6 m high, with a force that can be estimated as $C \cdot \tfrac12 \rho v^2 \cdot A$, where $A$ is the area that the tank presents to the wind, about 2.56 m², $\rho$ the density of the air and $C$ a coefficient that for a cylinder is about 0.8. With the air of the planet, the force is about {{wf|2}} N multiplied by the square of the wind speed in metres per second. The force acts at a height of about 4 m and tends to make the frame rotate about its leeward feet. The weight of the whole, applied at the centre of gravity, 1 m horizontally from the leeward feet because the legs are 2 m apart, opposes it.

The tank topples over when the torque of the wind exceeds that of the weight. When full, with 2800 kg in all, it resists up to about {{vf|0}} m/s. When empty, with 1100 kg, it already gives way at about {{ve|0}} m/s, a speed that the storms of the valley reach. On Earth the same empty tank would resist up to about {{vt|0}} m/s: the planet plays twice against stability, with a lower gravity that reduces the torque of the weight and with a denser air that increases that of the wind. Marta prescribes steel guys anchored to the rock and an operating rule: the tank is never to be emptied when a storm is forecast.

## Friction and the ladder {#scala}

There remains the ladder. A ladder leaning against a smooth wall is in equilibrium under four forces: its weight, at the centre of gravity; the reaction of the wall, horizontal, because a smooth wall can only push; the normal reaction of the ground, vertical; the friction of the ground, horizontal, which prevents the foot from sliding away from the wall. With the pole at the foot of the ladder, the two forces of the ground disappear, and the torque equation links the push of the wall to the weight. Horizontal equilibrium says that the friction must equal the push of the wall.

For a uniform ladder, the calculation gives a simple condition: the ladder stays at rest if the coefficient of static friction $\mu$ between foot and ground satisfies

$$ \mu \geq \frac{1}{2 \tan\theta} , $$

where $\theta$ is the angle between the ladder and the ground. With a coefficient of 0.4, typical of rubber on loose gravel, the ladder has to make with the ground an angle of at least about {{th|0}} degrees. When a person climbs, the weight shifts upwards and the condition becomes stricter: with a person at the top, twice as heavy as the ladder, the minimum angle rises to about {{tc|0}} degrees. The ladder of the outpost was leaning at about 60 degrees, sufficient without a load; when a worker climbed up to disconnect the pipe of the tank, the foot slipped.

Here too gravity disappears from the result: all the forces are proportional to weight, and a ladder slips at the same angle on any planet, for the same friction. Marta has two hard rubber tips fitted to the foot of the ladder and a bar that ties it to the wall.

## What to take with you {#portare}

The weight of a body acts, for torques, at the centre of gravity, which in a uniform field coincides with the centre of mass. A body resting on a base stays upright as long as the vertical through the centre of gravity falls inside the base of support; it topples, if tilted slowly, when $\tan\theta$ exceeds the ratio between half the width of the base and the height of the centre of gravity. The equilibrium is stable, unstable or neutral according to whether a small displacement raises the centre of gravity, lowers it or leaves it at the same height. Static friction is a reaction that can grow up to a maximum, and decides when a ladder slips. The paragraph of the book [“Centre of gravity and stability”](unit:physics-11#g-baricentro) takes up the calculation of the toppling of a crate.

## Check questions {#controllo}

::: esercizio The crate on the rover [base]
A crate 1.2 m high and 0.8 m wide, with its centre of gravity at the centre, travels on the platform of a rover. Beyond what tilt of the platform does it topple over, if friction prevents it from slipping?
>>> soluzione
$\tan\theta = 0.4/0.6$, so $\theta \approx 34°$.
:::

::: esercizio The pencil standing up [base]
A pencil resting on its point and a pencil resting on its flat base are both in equilibrium. Of what type is the equilibrium in each case?
>>> soluzione
On its point it is unstable: every small tilt lowers the centre of gravity. On its base it is stable for small tilts, because the centre of gravity rises as long as its vertical stays inside the base.
:::

::: esercizio The smoother ladder [medio]
With a coefficient of friction of 0.25, at what minimum angle to the ground must a uniform ladder without a load stand?
>>> soluzione
$\tan\theta \geq 1/(2 \times 0.25) = 2$, so $\theta \geq 63.4°$.
:::
