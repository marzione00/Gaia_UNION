---
id: m18
titolo: [titolo] Collision problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the momentum of a rover to the belt that receives sand, by way of trolleys that couple, bounces, ballistic pendulums, collisions in the plane and rockets
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: momentum; impulse of a force; impulse theorem; average force in a collision; conservation of momentum; centre of mass; elastic collisions; perfectly inelastic collisions; coefficient of restitution; kinetic energy in collisions; collisions in two dimensions; ballistic pendulum; recoil and propulsion; rocket equation; variable-mass systems
fonti: Book of the galaxy, chapter “Momentum and collisions”, paragraph “Exercises”; original problems written for this planet
c-q8v: sqrt(2*g*1.2)
c-q8f: 25*sqrt(2*g*1.2)/0.02+25*g
c-q11: 3.03/0.03*sqrt(2*g*0.06)
c-q13: 2500*ln(2.5)
c-q13a: (2500*20-1000*g)/1000
c-q15: sqrt(3/g)*(1+0.7)/(1-0.7)
---
## How to tackle them {#uso}

For every problem it is best to choose the system, fix a positive direction and decide whether the external forces are negligible during the collision. Where the text is silent, use the acceleration of gravity of {{pianeta}}, {{g|2}} m/s², and neglect friction and air resistance during the collisions.

## Basic level {#base}

::: esercizio The harbour rover [base]
What is the momentum of a rover of 1200 kg travelling at 5 m/s?
>>> soluzione
$p = 1200 \times 5 = 6000$ kg·m/s, in the direction of motion.
:::

::: esercizio Pushing the trolley [base]
A constant force of 300 N acts for 0.4 s on a trolley of 15 kg initially at rest, without friction. What is the impulse? With what velocity does the trolley set off?
>>> soluzione
$J = 300 \times 0.4 = 120$ N·s, and $v = 120/15 = 8$ m/s.
:::

::: esercizio Two trolleys that join [base]
A trolley of 2 kg at 4 m/s hits a trolley of 3 kg at rest and the two stay joined. With what velocity do they go on?
>>> soluzione
$v = 2 \times 4/5 = 1.6$ m/s.
:::

::: esercizio The throw from the raft [base]
A person of 60 kg at rest on a raft of 40 kg throws horizontally a sack of 3 kg at 8 m/s. With what velocity does the raft recoil, person included?
>>> soluzione
The momentum stays zero: $97\,v = 3 \times 8$, from which $v \approx 0.25$ m/s in the direction opposite to the throw.
:::

::: esercizio The ball caught in flight [base]
A ball of 0.15 kg arrives at 30 m/s and is stopped by a glove in 0.05 s. What is the average force on the glove?
>>> soluzione
$F = 0.15 \times 30/0.05 = 90$ N.
:::

## Intermediate level {#medio}

::: esercizio The elastic collision of two different masses [medio]
A sphere of 1 kg at 6 m/s elastically hits a sphere of 2 kg at rest along the same straight line. Work out the velocities after the collision and check the conservation of kinetic energy.
>>> soluzione
$v_1' = (1 - 2)/3 \times 6 = -2$ m/s, $v_2' = 2/3 \times 6 = 4$ m/s. Energy before: 18 J; after: $\tfrac12 \times 1 \times 4 + \tfrac12 \times 2 \times 16 = 2 + 16 = 18$ J.
:::

::: esercizio The centre of mass of three crates [medio]
Three crates are in line on a jetty: 2 kg at the origin, 3 kg at 2 m, 5 kg at 5 m. Where is their centre of mass?
>>> soluzione
$x_\text{cm} = (0 + 6 + 25)/10 = 3.1$ m.
:::

::: esercizio The crate on the floor [medio]
A crate of 25 kg falls from 1.2 m onto a stone floor and stops in 0.02 s. What is the average force of the floor, taking account also of the weight of the crate during the arrest?
>>> soluzione
The crate arrives at $\sqrt{2 g h} \approx {{q8v|2}}$ m/s. During the arrest, $F - m g = m v/\Delta t$, from which $F \approx {{q8f|0}}$ N.
:::

::: esercizio The bounce measured [medio]
A ball dropped from 2 m rebounds to 1.28 m. What is the coefficient of restitution? Does it depend on the gravity of the planet?
>>> soluzione
$e = \sqrt{1.28/2} = 0.8$. The coefficient depends on the materials, and the ratio between the heights is the same on any planet.
:::

::: esercizio The wagons that catch up [medio]
A wagon of 6 t at 2 m/s catches up with a wagon of 4 t travelling at 0.5 m/s in the same direction, and the two couple. With what velocity do they go on? How much kinetic energy do the couplings absorb?
>>> soluzione
$v = (12{,}000 + 2000)/10{,}000 = 1.4$ m/s. Energy before: $12{,}000 + 500 = 12{,}500$ J; after: $\tfrac12 \times 10{,}000 \times 1.96 = 9800$ J. The couplings absorb 2700 J, equal to $\tfrac12 \times 2400 \times 1.5^2$ with the reduced mass.
:::

## Advanced level {#avanzato}

::: esercizio The pendulum of the station [avanzato]
A pellet of 30 g hits a block of 3 kg hung from ropes and stays embedded in it; the block rises by 6 cm. What velocity did the pellet have?
>>> soluzione
After the collision, $v' = \sqrt{2 g h}$; before, $v = (m + M)/m \times v'$, that is $v \approx {{q11|0}}$ m/s.
:::

::: esercizio The glancing collision [avanzato]
A sphere of 2 kg at 3 m/s towards the east hits a sphere of 2 kg at rest. After the collision the first moves at 2.6 m/s in a direction inclined at 30 degrees towards the north with respect to the east. Find the velocity of the second sphere and check whether the collision is elastic.
>>> soluzione
Along the east: $6 = 2 \times 2.6\cos 30^\circ + 2\,v_x$, from which $v_x \approx 0.75$ m/s. Along the north: $0 = 2 \times 2.6 \times 0.5 + 2\,v_y$, from which $v_y = -1.3$ m/s. The second sphere goes at about 1.5 m/s, 60 degrees south of east. The kinetic energy is about 9 J before and after: the collision is elastic, and the two spheres move apart at right angles.
:::

::: esercizio The rocket of the station [avanzato]
A rocket of 1000 kg, 600 of them fuel, expels gas at 2500 m/s at a rate of 20 kg/s. What change in velocity does it reach in a vacuum? With what acceleration does it lift off vertically from the ramp on {{pianeta}}?
>>> soluzione
$\Delta v = 2500 \ln(1000/400) \approx {{q13|0}}$ m/s. The thrust is $2500 \times 20 = 50{,}000$ N, and the initial acceleration $(50{,}000 - 1000\,g)/1000 \approx {{q13a|1}}$ m/s².
:::

::: esercizio The sand belt [avanzato]
A hopper discharges 5 kg of sand per second onto a belt moving at 1.5 m/s. What force must the motor supply to keep the velocity constant? What power? What part of this power becomes kinetic energy of the sand?
>>> soluzione
$F = 5 \times 1.5 = 7.5$ N, and $P = F v = 11.25$ W. The kinetic energy given to the sand every second is $\tfrac12 \times 5 \times 1.5^2 \approx 5.6$ W, a half: the other half is dissipated in the sliding of the sand on the belt while it accelerates.
:::

::: esercizio All the bounces [avanzato]
A ball with a coefficient of restitution of 0.7 is dropped from 1.5 m on {{pianeta}}. How much time passes before it stops bouncing, in the ideal model?
>>> soluzione
The total time is the time of the first fall times $(1 + e)/(1 - e)$: $\sqrt{2 \times 1.5/g} \times 1.7/0.3 \approx {{q15|2}}$ s.
:::
