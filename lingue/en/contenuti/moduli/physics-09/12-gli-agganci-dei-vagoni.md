---
id: m12
titolo: The couplings of the wagons
sottotitolo: Six collisions between ore wagons recorded on the mine track, from which the conservation of momentum is checked, a failed coupling is recognised and the energy that the couplings have to absorb is estimated
tipo: dati
livello: applica
minuti: 35
luogo: sito:miniera
concetti: perfectly inelastic collisions; conservation of momentum; kinetic energy in collisions; coefficient of restitution; inelastic collisions
fonti: Book of the galaxy, chapter “Momentum and collisions”, paragraph “Momentum and impulse”; register of the mine track of {{colonia}}, invented data built for the exercise
c-e5: 0.5*4000*12000/16000*3^2
c-e2: 0.5*8000*12000/20000*2^2
c-vl: sqrt(10000*2*16000/(4000*12000))
---
## The mine track {#binario}

The working mine of the main island brings the ore to the harbour in wagons that run along a gently sloping track. At the end of the track, in the marshalling yard, the wagons are sent one at a time against those already at rest, and couple by themselves: the automatic coupling of every wagon, when it hits that of another hard enough, snaps shut. Two infrared sensors, before and after the point of collision, measure the velocities; a weighbridge on the track measures the masses. Teodora Lungu, called in because the couplings break too often, has downloaded six consecutive collisions from the register.

## The data {#dati}

For every collision the register gives the mass of the moving wagon, its velocity, the mass of the wagon at rest and the velocities of the two wagons after the collision, measured one second after the contact.

| collision | moving wagon (t) | velocity (m/s) | wagon at rest (t) | first after (m/s) | second after (m/s) |
|---:|---:|---:|---:|---:|---:|
| 1 | 8 | 1.2 | 8 | 0.60 | 0.60 |
| 2 | 8 | 2.0 | 12 | 0.80 | 0.80 |
| 3 | 12 | 1.5 | 8 | 0.90 | 0.90 |
| 4 | 8 | 1.8 | 8 | 0.25 | 1.55 |
| 5 | 4 | 3.0 | 12 | 0.75 | 0.75 |
| 6 | 12 | 0.5 | 8 | 0.30 | 0.30 |

## First reading: momentum {#quantita}

For every collision we calculate the total momentum before, that of the moving wagon, and after, the sum of the two. In the first collision we pass from 9.6 to 9.6 tonne metres per second; in the second from 16 to 16; in the third from 18 to 18; in the fourth from 14.4 to 14.4; in the fifth from 12 to 12; in the sixth from 6 to 6. In all the collisions momentum is conserved within the precision of the sensors. The track, almost horizontal in the yard, and the short time of the collision make the external forces negligible.

## Second reading: the failed coupling {#mancato}

Five collisions out of six end with the two wagons at the same velocity: the couplings have closed, and the collision is perfectly inelastic. The fourth collision is different: the moving wagon slows down to 0.25 metres per second and the one at rest sets off at 1.55. The wagons have separated, and the coupling has not snapped shut. The coefficient of restitution of the collision, the ratio between the velocity with which they move apart and that with which they were approaching, is about 0.72: the spring buffers of the wagons gave back a large part of the energy, as in an almost elastic collision. The register, consulted in more depth, confirms that that wagon had its coupling blocked by a crust of mud, and reports it for maintenance.

## Third reading: the energy in the couplings {#energia}

For every collision we calculate the kinetic energy before and after. The difference is the energy absorbed by the couplings, by the shock absorbers and by the frames of the wagons, transformed into deformation and heat.

| collision | energy before (kJ) | energy after (kJ) | energy absorbed (kJ) |
|---:|---:|---:|---:|
| 1 | 5.76 | 2.88 | 2.88 |
| 2 | 16.0 | 6.40 | 9.60 |
| 3 | 13.5 | 8.10 | 5.40 |
| 4 | 12.96 | 9.86 | 3.10 |
| 5 | 18.0 | 4.50 | 13.5 |
| 6 | 1.50 | 0.90 | 0.60 |

The most violent collision, for the couplings, is the fifth, in which an empty, light wagon, sent off at three metres per second, hits a loaded wagon. The result is surprising: the moving wagon has the smallest mass in the table. The explanation comes from a formula of the module on the formulas of the collision: in a perfectly inelastic collision the energy absorbed is half the reduced mass times the square of the relative velocity. The reduced mass, the product of the masses divided by their sum, is three tonnes in the fifth collision and 4.8 in the second; but the relative velocity of the fifth collision, three metres per second, is the largest, and its square decides. The calculation gives {{e5|0}} J for the fifth collision and {{e2|0}} J for the second, the same values as in the table.

## The new rule {#regola}

The couplings of the wagons are designed to absorb, without damage, up to ten kilojoules per collision. The fifth collision exceeds the limit, and is probably one of those that break the couplings; the second comes close to it. Teodora proposes a simple rule to the yard: the velocity at which a wagon is sent off must depend on the mass of the two wagons, so that the energy absorbed stays below the limit. For an empty wagon of four tonnes against a loaded one of twelve, the maximum velocity is obtained from the formula for the energy absorbed, and is about {{vl|1}} m/s. The most convenient rule for the yard operators is a single limit, one and a half metres per second for any pair of wagons, which respects the limit of the couplings in all the cases of the table.

## Precautions {#cautele}

The sensors measure the velocities one second after the contact, and in that second the friction of the wheels slows the wagons down a little. For the collisions of the table the effect is small, a few hundredths of a metre per second, and leaves the conclusions intact. The energies absorbed depend, however, on the square of the velocities, and an error of two hundredths on a velocity of sixty hundredths becomes an error of seven per cent on the energy. For finer decisions, such as the choice of a new type of coupling, measurements closer to the instant of the collision would be needed.

## What the data say about the broken couplings {#rotti}

Teodora compares the register of the collisions with that of maintenance. In the previous three months seven couplings broke, and in all the cases the register shows a collision with an energy absorbed greater than ten kilojoules in the days before the break. Often a coupling cracks at the first violent collision and gives way a few collisions later. For this reason the rule of the yard also requires an inspection of the coupling every time the register reports a collision beyond the limit. The data do not prove that every violent collision breaks a coupling; they show, however, that almost all the breaks follow a violent collision, and that is enough to justify the rule.

## Exercises {#esercizi}

::: esercizio The fourth collision coupled [base]
If in the fourth collision the coupling had closed, at what velocity would the two wagons have gone on? How much energy would the couplings have absorbed?
>>> soluzione
$v = 14.4/16 = 0.9$ m/s. Energy after: $\tfrac12 \times 16{,}000 \times 0.81 = 6480$ J; energy absorbed: $12{,}960 - 6480 = 6480$ J, a half, as in every collision between equal masses that stay joined.
:::

::: esercizio Two loaded wagons [medio]
With the limit of 1.5 m/s, how much energy do the couplings absorb in the collision between two loaded wagons of 12 t, one moving and one at rest? Is the limit of 10 kJ respected?
>>> soluzione
Reduced mass: 6 t. Energy absorbed: $\tfrac12 \times 6000 \times 1.5^2 = 6750$ J, below the limit.
:::
