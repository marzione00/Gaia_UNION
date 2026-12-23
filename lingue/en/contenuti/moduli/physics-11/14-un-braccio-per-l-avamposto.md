---
id: m14
titolo: An arm for the outpost
sottotitolo: The case of the device for lifting supply crates onto a raised platform, at an abandoned outpost to be reopened, where a jib crane, a counterweighted lever and a hoist on a cantilever beam are compared by means of torques, reactions and the wind
tipo: caso
livello: applica
minuti: 45
luogo: sito:abbandonato
concetti: levers and mechanical advantage; beams and brackets; constraint reactions; equilibrium conditions of the rigid body; torque of a force; stability and toppling; classes of levers
fonti: Book of the galaxy, chapter “Torques, levers and equilibrium”, paragraphs “The conditions for the equilibrium of the rigid body” and “Levers”; the case is invented, and the values are rounded
c-wc: 200*g
c-tj: g*(200*3+60*1.5)/(3*sin(45*pi/180))
c-hj: g*(200*3+60*1.5)/3
c-mj: g*(200*3+60*1.5)
c-fs: (200*3-200*1.5)*g/3
c-t3: g*(200*3+60*1.5)/(3*sin(30*pi/180))
---
## The outpost to be reopened {#avamposto}

The outpost on the plain to the north of {{colonia}} was abandoned when a landslide blocked the road; now the road has been reopened, and the colony wants to go back there to watch the geysers of the valley. The huts are on a concrete platform four metres high, built above the level of the mud floods that the eruptions bring down the valley. The supply crates, up to 200 kg, arrive by rover and have to be lifted from the load bed onto the platform. The old goods lift is destroyed. Diego Salvatierra has to propose a simple replacement, one that the outpost can maintain by itself, and Marta Kovač helps him with the calculations. Kofi Asante takes notes.

## The constraints {#vincoli}

The device has to lift 200 kg by four metres, one crate at a time, and bring it onto the platform starting from the load bed of the rover, which stops three metres from the edge. It has to work even without electricity, with the strength of one or two people. It has to withstand the storms, during which it stands idle. The concrete of the platform is old, and Marta wants to limit the loads concentrated on the edge. A crate of 200 kg weighs here about {{wc|0}} N.

## First solution: the jib crane {#bandiera}

A jib crane is a vertical post, fixed to the platform, with a horizontal arm hinged to the post and supported by a slanting stay. The arm can swing round the post like a flag, carrying the load from the rover to the platform. A hand winch, with a crank and a reduction gear, lifts the load.

With an arm of 3 m, of 60 kg, and a stay that goes from the tip of the arm to the post at an angle of 45 degrees, the equilibrium of the torques with respect to the hinge of the arm gives a tension of the stay of about {{tj|0}} N with the crate hanging at the tip. The hinge pushes the arm outwards with about {{hj|0}} N. The post, as a whole, is a cantilever built into the platform: the torque at the fixed end at its base is about {{mj|0}} N·m, and Marta prescribes a wide base plate, bolted to a part of the platform far from the edge, to spread it.

The jib crane is compact and versatile, but concentrates an important torque on the base of the post. The force on the crank depends on the winch: with a reduction gear that multiplies the force by forty, one person lifts the crate by pushing with less than 50 N, at the price of many turns of the crank.

## Second solution: the counterweighted lever {#leva}

Diego proposes taking inspiration from an extremely ancient device, the shaduf, the counterweighted lever with which water is still lifted from canals today in some regions of the Earth. A rod 4.5 m long is hinged on a trestle at the top of the platform, with the long arm of 3 m towards the rover and the short one of 1.5 m towards the inside, where it carries a counterweight. The crate is hooked to the end of the long arm, one person pulls a rope, and the rod rotates, lifting it.

Marta calculates the counterweight. To balance the crate completely, the counterweight should have an equal torque: 200 kg at 3 m require 400 kg at 1.5 m. But with such a counterweight, the empty rod would spring upwards with the whole force of the counterweight. The classic compromise is a counterweight that balances half the load: 200 kg at 1.5 m. Then, in lifting the crate, the person has to supply at the end of the long arm a force of about {{fs|0}} N; in bringing the empty rod back down, they have to hold it back with the same force. The effort is shared between the two directions, but the force remains large: the counterweighted lever works well for buckets of water of a few kilograms, and badly for crates of two hundred.

## Third solution: the cantilever beam with the hoist {#paranco}

The third proposal is the simplest: a steel beam built into the wall of the hut, which sticks out by 3 m beyond the edge of the platform, with a chain hoist hung from its end. The hoist, with a reduction ratio of thirty, allows one person to lift the crate by pulling a chain with less than 100 N. The beam, fixed in the wall, has at its fixed end the same torque as the post of the jib crane, but unloads it onto a wall instead of onto the platform. The drawback is that the beam is fixed: the crate goes up vertically and then has to be pulled onto the platform by hand with a trolley.

## The comparison {#confronto}

| solution | force of the person | most critical load | wind |
|---|---|---|---|
| jib crane | less than 50 N, many turns | torque at the base of the post, about {{mj|0}} N·m | the arm turns to leeward |
| counterweighted lever | about {{fs|0}} N | hinge of the trestle | long rod, exposed |
| beam with hoist | less than 100 N | torque at the fixed end in the wall | fixed beam, little exposed |

Kofi observes that the torque of the load with respect to the edge is the same in all three solutions: the weight of the crate times the three metres that separate it from the edge. What changes is who supplies it: the base of the post in the jib crane, the wall in the cantilever beam, the counterweight and the person in the lever. It is a direct consequence of equilibrium: whoever carries a load at a certain distance must, somewhere, supply the corresponding torque.

## The decision {#decisione}

The council of the outpost chooses the jib crane with the hand winch, for its capacity to set the crate down directly on the platform. Marta sets three conditions. The base plate of the post must be anchored with bolts that go right through to the edge beam of the platform, which is the most solid part of the concrete. During storms the arm must be left free to swing, so that it turns to leeward like a weathervane and offers the wind the smallest outline. On the arm the maximum capacity must be painted, clearly visible, with the warning that it holds with the load at the tip and that no extension of the arm is allowed: the story of the crane of the wreck is known to everyone.

## The arm in the storm {#tempesta}

Kofi adds to the dossier a calculation that the council had not asked for. During a storm the arm of the jib crane, free to swing, turns to leeward and offers the wind only the cross-section of its own steel profile. If instead it stayed locked crosswise, with the hook empty, the push of the wind on its three metres, in the dense air of the planet, would produce on the post a twisting torque, about the vertical axis, that the post and its plate are not designed to bear for long. The rule of leaving it free, then, protects the base of the post besides reducing the push. Marta has it written on the plate, beside the capacity.

## Check questions {#controllo}

::: esercizio The full counterweight [base]
What counterweight, 1.5 m from the fulcrum, would completely balance a crate of 200 kg at 3 m?
>>> soluzione
$200 \times 3/1.5 = 400$ kg.
:::

::: esercizio The flatter stay [medio]
If the stay of the jib crane made an angle of 30 degrees with the arm, instead of 45, how would its tension change?
>>> soluzione
The tension is inversely proportional to the sine of the angle: it would grow by the factor $\sin 45°/\sin 30° \approx 1.41$, to about {{t3|0}} N.
:::
