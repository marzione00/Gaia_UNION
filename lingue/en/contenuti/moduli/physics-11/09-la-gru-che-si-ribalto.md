---
id: m09
titolo: The crane that toppled over
sottotitolo: The log of a wreck tells how an unloading crane toppled over while lifting a load that its plate said was light, and how two mistakes, one on the capacity and one on the gravity of the planet, arise from the same misunderstanding about torques
tipo: errore
livello: base
minuti: 30
luogo: sito:relitto
concetti: stability and toppling; torque of a force; arm and line of action; centroid; levers and mechanical advantage; equilibrium conditions of the rigid body
fonti: Book of the galaxy, chapter “Torques, levers and equilibrium”, paragraphs “Levers” and “Centre of gravity and stability”; the log of the wreck is invented, and the data of the crane are rounded
c-mr: 20*3
---
## The wreck and the crane {#relitto}

On the coast to the south of {{colonia}} lies the hull of a cargo ship that ran aground in the years of the foundation and served for a long time as a warehouse. On the deck there is still the unloading crane, bent over on one side, with its jib broken among the rocks. Diego Salvatierra takes Kofi Asante there: in the cab of the crane the logbook has remained, and the last page tells of the accident. The crane operator had to unload a generator of five tonnes onto a barge alongside the ship. The plate on the crane said “maximum capacity 18 t”. Five tonnes seemed few, and the operator extended the jib to reach the barge, which was far away, without repositioning the crane. The load left the deck, the jib came down, and the crane tilted until it toppled over.

## The mistake on the capacity {#portata}

The mistake lies in the reading of the plate. A crane topples about the line that joins its supports nearest to the load, the outriggers that spread out over the deck. The load, hanging from the tip of the jib, has a torque with respect to that line equal to its weight times the horizontal distance between the line and the hook. The crane, with its counterweight, has an opposite torque, equal to its weight times the distance of its centre of gravity from the same line. The crane stays upright as long as the second torque exceeds the first.

The quantity that counts, then, is a torque, and the capacity of a crane depends on the distance at which it is lifting. The “18 t” of the plate was the capacity at the minimum radius, with the hook close to the crane. The manual of the crane, which Kofi finds in the cab, contained a table with the capacity for every radius.

## The numbers {#numeri}

The crane, counterweight included, weighed 20 tonnes, with its centre of gravity half a metre behind the axis of rotation, on the side opposite the jib. The front outriggers were 2.5 m from the axis. With respect to the line of the outriggers, the weight of the crane therefore had a lever arm of 3 m, and a stabilising torque of {{mr|0}} tonne metres, multiplied by gravity.

A load hanging at a radius $R$ from the axis has a lever arm of $R - 2.5$ m with respect to the outriggers. At a radius of 5 m, the lever arm is 2.5 m, and the crane would have toppled only with 24 tonnes; the capacity on the plate, 18 t, is three quarters of that value, a common safety margin for mobile cranes. At 15 m, instead, the lever arm rises to 12.5 m, and the crane topples already with 4.8 tonnes. The capacity allowed at that radius, with the same margin, was 3.6 t. The five-tonne generator, taken out to 15 m, made a torque of 62.5 tonne metres, beyond the limit of 60.

The table in the manual gave precisely these values, and the operator, reading only the plate, had mistaken a torque for a weight. Modern cranes have a load moment limiter, a device that measures the load and the radius and blocks the movement when their product approaches the limit. The crane on the ship had one, which had been disabled for some time, as the log notes.

## The second mistake {#gravita}

On the same page the operator had written a justification: on {{pianeta}} gravity is lower than on Earth, so the crane can take more. The argument seems reasonable, because here the generator weighs about a fifth less than on Earth. It is wrong for toppling. The torque of the load is proportional to its mass times gravity times the lever arm; the stabilising torque, to the mass of the crane times gravity times its lever arm. Gravity multiplies both torques and leaves their ratio intact, and the crane topples with the same load, in tonnes, on any planet. A lower gravity reduces the load in newtons, but reduces in the same proportion the weight of the counterweight that balances it.

The lower gravity helps instead the strength of the structures: the jib, the cables and the hook are stressed by the weight of the load, and here they work a little less than on Earth. For this reason the capacity tables of the colony’s cranes have two columns: one for toppling, the same as on Earth, and one for the strength of the jib, more generous. The capacity allowed is always the smaller of the two.

## What should have been done {#correzione}

Diego lists the right choices for Kofi. Bringing the crane closer to the barge, or the barge to the ship, so as to lift the generator at a smaller radius. Reading the capacity table for the actual radius, instead of the plate. Keeping the load moment limiter active. Spreading the outriggers as far as possible, because moving the toppling line towards the load reduces the lever arm of the load and increases that of the crane. And watching the wind: in the dense air of the planet, a gust on the load and on the jib adds an overturning torque that the tables from Earth do not foresee.

## The load moment limiter {#limitatore}

With Diego’s permission, Kofi dismantles the load moment limiter of the crane of the wreck, which has remained in the cab. It is a box connected to two sensors: a load cell on the cable of the hook, which measures the weight lifted, and an angle sensor at the base of the jib, which measures the inclination of the jib and so, since its length is known, the radius. A small computer multiplies the load by the radius, compares the product with the capacity table and, when it approaches the limit, switches on a warning light; at the limit, it blocks the movements that would increase the torque, that is lifting the load or extending and lowering the jib, and leaves free only those that reduce it. In the log, a technician had noted that the limiter “tripped too often” and had bypassed it: it is the decision that, more than the wrong reading of the plate, allowed the accident.

## Check questions {#controllo}

::: esercizio The right radius [base]
With the data of the crane of the wreck, at what maximum radius could the five-tonne generator have been lifted while respecting the margin of three quarters?
>>> soluzione
The torque allowed is $0.75 \times 60 = 45$ tonne metres. The lever arm of the load can be at most $45/5 = 9$ m, and the radius $9 + 2.5 = 11.5$ m.
:::

::: esercizio The counterweight [base]
If 4 tonnes of counterweight were added, with the centre of gravity 3 m behind the axis, by how much would the stabilising torque grow?
>>> soluzione
The new counterweight has a lever arm of $3 + 2.5 = 5.5$ m with respect to the outriggers: the torque grows by $4 \times 5.5 = 22$ tonne metres, from 60 to 82.
:::

::: esercizio On the Moon [medio]
On the Moon, with a sixth of the Earth’s gravity, would the same crane topple with a larger load, a smaller one or an equal one, at the same radius?
>>> soluzione
Equal, in tonnes: gravity multiplies both torques, and the comparison does not change.
:::
