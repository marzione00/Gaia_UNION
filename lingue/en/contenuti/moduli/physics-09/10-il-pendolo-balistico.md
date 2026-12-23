---
id: m10
titolo: The ballistic pendulum
sottotitolo: The instrument that in the eighteenth century measured for the first time velocities too great for the eye, with a sack hung from a rope, a collision that sticks and a rise, reconstructed beneath the rock arch
tipo: strumento
livello: applica
minuti: 35
luogo: raro:arco
concetti: ballistic pendulum; perfectly inelastic collisions; conservation of momentum; kinetic energy in collisions; momentum
fonti: Book of the galaxy, chapter “Momentum and collisions”, paragraph “Momentum and impulse”; B. Robins, New Principles of Gunnery (London, 1742); C. Hutton, Tracts on Mathematical and Philosophical Subjects (1812), on the Woolwich experiments; notebook of the weather station of {{colonia}}
c-vp: 0.05*40/2.05
c-hh: (0.05*40/2.05)^2/(2*g)*100
c-hc: (2-sqrt(4-0.4^2))*100
c-vr: 2.05/0.05*sqrt(2*g*(2-sqrt(4-0.4^2)))
c-k0: 0.5*0.05*40^2
c-k1: 0.5*2.05*(0.05*40/2.05)^2
c-fr: 0.5*2.05*(0.05*40/2.05)^2/(0.5*0.05*40^2)*100
---
## The sack beneath the arch {#arco}

Beneath the great rock arch to the south of the weather station there hangs, from a beam fixed to the vault, a sack of sand of two kilograms suspended from four ropes two metres long. Pavel Novák uses it for a measurement that no other instrument at the station can make: the velocity of the plastic pellets that a compressed-air tube shoots at the guards of the sensors, to test their resistance to the small stones that storms hurl at the coast. The pellets travel too fast to be followed by eye, and the station has no camera that is fast enough. The sack of sand, with a ruler and a little physics, is sufficient.

The instrument is called a ballistic pendulum, and is more than two and a half centuries old.

## The principle {#principio}

A pellet of fifty grams hits the sack at rest and stays embedded in it. The collision is perfectly inelastic, and lasts a fraction of a second, during which the sack has no time to move appreciably. In that short interval the horizontal momentum of the system of pellet plus sack is conserved: the pellet gives up its momentum to the sack, and the two go on together with a much smaller velocity,

$$ v' = \frac{m}{m + M}\, v , $$

where $m$ is the mass of the pellet, $M$ that of the sack and $v$ the velocity to be measured. With a pellet at 40 metres per second, the sack sets off at about {{vp|3}} m/s.

After the collision a second, slow phase begins. The sack, with the pellet inside, swings on the ropes and rises, and its kinetic energy is transformed into gravitational potential energy, up to a maximum height

$$ h = \frac{v'^2}{2 g} , $$

of about {{hh|2}} cm on {{pianeta}}. In this phase mechanical energy is conserved, because the ropes always stay perpendicular to the motion of the sack and their work is zero, and air resistance is negligible.

Putting the two phases together, the velocity of the pellet is obtained from the height:

$$ v = \frac{m + M}{m}\,\sqrt{2 g h} . $$

The essential point is the order of the two laws. In the collision we use momentum, because kinetic energy is largely lost; in the rise we use energy, because it is conserved. Using energy in the collision would give a very wrong velocity.

## Measuring a small height {#altezza}

A rise of four centimetres is hard to measure with a vertical ruler, because the sack goes up for an instant and comes down again. The classic method measures instead the horizontal displacement of the sack, larger and easier to read: a paper tape, fixed to the sack, slides through a slot and stays pulled out to the farthest point reached. With ropes of length $L$ and a horizontal displacement $x$, the geometry of the circle gives the height: $h = L - \sqrt{L^2 - x^2}$, which for small displacements is about $x^2/(2L)$.

With ropes of two metres and a displacement of forty centimetres, the height is about {{hc|2}} cm, and the velocity of the pellet turns out to be about {{vr|1}} m/s. An error of one centimetre on the horizontal displacement changes the velocity by two and a half per cent: a remarkable precision for an instrument made of sand and rope.

## Benjamin Robins {#robins}

The ballistic pendulum was invented by the English mathematician Benjamin Robins and described in 1742 in his book New Principles of Gunnery. Until then nobody had known how to measure the velocity of such a fast body. Robins hung a heavy block of wood from a rod and measured how far it swung when a lead ball struck it, with a tape that unrolled from the block. His measurements showed, among other things, that air resistance on a fast body is much greater than was believed, and that Galileo’s parabolic trajectories, valid in a vacuum, describe fast bodies in air badly. For this work Robins received in 1746 the Copley Medal of the Royal Society.

In the last decades of the eighteenth century Charles Hutton repeated Robins’s measurements at the Royal Military Academy at Woolwich with much larger pendulums, and the ballistic pendulum remained for more than a century the standard method for measuring high velocities. In the nineteenth century it was joined and then replaced by electric chronographs, which measure the time between the breaking of two wires stretched along the trajectory, and in the twentieth by Doppler radar, which measures the velocity of a body from the wave that it reflects.

## What is lost {#perde}

The ballistic pendulum is also a lesson on energy in collisions. The pellet arrives with a kinetic energy of about {{k0|0}} J; after the collision, the sack with the pellet has about {{k1|2}} J. Only {{fr|1}} per cent of the kinetic energy is conserved, and the rest goes into the sand, which shifts, warms up and is compacted. It is the fraction predicted for a perfectly inelastic collision with a body at rest, equal to the ratio between the mass of the pellet and the total mass. A ballistic pendulum works precisely because it dissipates almost all the energy: an elastic sack, which gave the energy back, would make the pellet bounce and the measurement would be impossible.

## The pendulum on the planet {#pianeta}

On {{pianeta}}, with its gravity stronger than the Earth’s, for the same velocity of the pellet the sack rises less than on Earth, because the height is inversely proportional to gravity. Pavel chose a sack lighter than those used in tests on Earth, to obtain swings wide enough to be read. The formula for the velocity contains the local gravity, and an instrument calibrated on Earth, taken to the planet, would give velocities wrong by almost ten per cent.

## A modern variant {#variante}

In school physics laboratories a small version of the ballistic pendulum is still used, with a steel ball launched by a spring and caught by a small pendulum with a catch that locks at the highest point. The catch avoids reading the height by eye: the pendulum stays at its maximum height, and it can be measured at leisure. Yara has built one for the school of {{colonia}}, and uses it to measure the velocity of the ball with the pendulum and, independently, with the time of flight of a horizontal launch from a bench. The two measurements agree to within three per cent: a check, with two different laws, of the same velocity.

## Exercises {#esercizi}

::: esercizio A faster pellet [base]
With the same sack and ropes of 2 m, a pellet of 50 g produces a horizontal displacement of 60 cm. What velocity did it have?
>>> soluzione
$h = 2 - \sqrt{4 - 0.36} \approx 0.092$ m. $v = 41 \times \sqrt{2 \times {{g|2}} \times 0.092} \approx 60$ m/s.
:::

::: esercizio The energy mistake [medio]
A pupil uses the conservation of energy in the collision too, writing $\tfrac12 m v^2 = (m + M) g h$. What velocity do they obtain with the data of the module? How wrong is it?
>>> soluzione
$v = \sqrt{2 (m + M) g h/m} = \sqrt{41 \times 2 \times {{g|2}} \times 0.0404} \approx 6.2$ m/s, about a sixth of the correct value: the ratio between the two results is $\sqrt{(m+M)/m} \approx 6.4$.
:::
