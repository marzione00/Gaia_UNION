---
id: m15
titolo: Flying in dense air
sottotitolo: The flyers that nest under the rock arch, bacteria, fish and drones read with the same number, that of Reynolds, in a bridge between physics, biology and engineering
tipo: ponte
livello: approfondisci
minuti: 40
luogo: raro:arco
concetti: viscous drag; quadratic drag; terminal velocity; contact forces and field forces
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraphs “Drag in a medium and terminal velocity” and “Case studies and experimental activities”; E. M. Purcell, Life at Low Reynolds Number, American Journal of Physics 45 (1977); S. Vogel, Life in Moving Fluids (Princeton University Press, second edition 1994); notebook of the weather station of {{colonia}}, observations of the flyers
c-rho: pPa*0.029/(8.314*T)
c-nu: 2.05e-5/(pPa*0.029/(8.314*T))
c-ra: 1.5e-5/(2.05e-5/(pPa*0.029/(8.314*T)))
c-rw: 1.0e-6/(2.05e-5/(pPa*0.029/(8.314*T)))
c-aw: 2*1*g/(pPa*0.029/(8.314*T)*1*9)
c-ae: 2*1*9.80665/(1.2*1*9)
c-rev: 3*0.3/(2.05e-5/(pPa*0.029/(8.314*T)))/1e6
c-reb: 30e-6*2e-6/1e-6
---
## Under the arch {#arco}

Under the great rock arch to the south of the coast nest hundreds of flyers, the winged animals that inhabit the planet’s cliffs. Mei Zhou watches them from below with Tomás Ortega, with binoculars and a high-speed camera. The animals, as big as a cat, leave the walls of the arch with a few slow beats of surprisingly small wings, glide over the sea almost motionless against the wind and climb again without apparent effort. A bird of the same mass on Earth, with those wings, would fall like a stone.

The difference depends on the air. To understand it, the module uses a number that physics, biology and engineering share, the Reynolds number, and follows it from bacteria to fish, from birds to the colony’s drones.

## One number for all fluids {#reynolds}

The Reynolds number compares two effects of a fluid on a body that moves in it: the inertia of the fluid, which the body has to push aside, and its viscosity, which the body has to overcome. It is written

$$ Re = \frac{v\, L}{\nu} , $$

where $v$ is the velocity, $L$ the size of the body and $\nu$ the kinematic viscosity of the fluid, the ratio between the viscosity and the density. The number has no unit of measurement, and in this lies its strength: two bodies with the same Reynolds number, one in water and one in air, one large and one small, see around themselves the same type of flow, with the same proportions between viscous drag and quadratic drag.

The kinematic viscosity of the planet’s air is about {{nu}} m²/s. It is about {{ra|0}} times smaller than that of the Earth’s air and about {{rw|1}} times smaller than that of water. For the same size and velocity, a body in the planet’s air therefore has a Reynolds number thirty times larger than in the Earth’s air, and about twice as large as in water.

## Life at low Reynolds number {#batteri}

At the lower extreme there are bacteria. A bacterium two micrometres long, swimming at about thirty micrometres per second, has in water a Reynolds number of about {{reb}}. In that regime inertia counts for nothing, and the drag is purely viscous. Edward Purcell, in a famous talk of 1976 published the following year, described the world of bacteria as that of a swimmer immersed in treacle: if the bacterium stops waving its flagellum, it comes to a halt in about a millionth of a second, after travelling less than a tenth of the diameter of an atom. To advance, a bacterium has to move in such a way that its motion, seen backwards, is different from the forward one, as a turning corkscrew does: a tail that bent back and forth like a fin would leave it exactly where it is.

Cloud droplets and grains of pollen also live at small Reynolds numbers, and for them the density of the fluid counts little. It is the reason why the mist of the hot spring falls on the planet as slowly as mists on Earth.

## Flying and swimming {#volo}

At the opposite extreme there are birds, aircraft, fish and whales, with Reynolds numbers that go from tens of thousands to hundreds of millions. In that regime the drag and the lift of wings are quadratic forces, proportional to the density of the fluid, to the surface and to the square of the velocity. Lift, the force perpendicular to the motion that holds up a wing, follows the same law as quadratic drag, with a different coefficient.

For an animal that flies at constant velocity, lift must balance the weight. The wing surface needed to support one kilogram, at three metres per second, with a lift coefficient of about 1, is

$$ A = \frac{2\, m\, g}{\rho\, C_L\, v^2} , $$

that is about {{aw|3}} square metres in the planet’s air, a wing of thirty centimetres by fifteen. In the Earth’s air, at the same velocity, about {{ae|1}} square metres would be needed, a wing as wide as a table for an animal of one kilo. To fly at low velocities on Earth, birds need large wings or rapid beats; on the planet, the density of the air makes slow flight with small wings possible. The flyers of the arch, with a wingspan of a little more than half a metre and a flying speed of a few metres per second, have a Reynolds number of about {{rev|1}} million, calculated on the length of the body, in the regime of a large fish.

Slow flight with small wings is in fact more like swimming than like flight on Earth. The flyers beat their wings as a penguin moves its flippers under water, with wide, slow strokes, and exploit the density of the fluid to push themselves along. Tomás has observed that they glide against the wind for minutes, held up by rising currents along the walls of the arch: a technique that many seabirds on Earth also use along cliffs.

## The other side of the coin {#costi}

The density that supports slow flight makes fast flight costly. Drag grows with the square of the velocity and with the density, and a flyer that accelerated to the speeds of a falcon on Earth would meet a drag tens of times greater. It is a constraint that holds for animals and for machines. The colony’s drones, designed for the planet’s air, have small propellers that turn slowly, and they fly at a few metres per second; a drone from Earth, taken to the planet, would have propellers that are needlessly large and motors too weak to overcome the drag at its cruising speed.

## The same number, three disciplines {#discipline}

The Reynolds number is one of the tools with which physics speaks to other disciplines. The biologist uses it to understand why a bacterium swims with a corkscrew and a tuna with a sickle-shaped tail; the engineer to test a scale model of a wing in a wind tunnel, choosing the speed of the air so that the number is that of the real wing; the meteorologist to know whether a drop falls in the viscous or the quadratic regime. On the planet the same number explains why the flyers have small wings, why the mist falls slowly and why the colony’s rovers travel slowly.

## Exercises {#esercizi}

::: esercizio A model in the wind tunnel [avanzato]
Mei wants to test in the Earth’s air, in a wind tunnel, a full-size model of the wing of a flyer, which on the planet flies at 3 m/s. At what speed must the air of the tunnel blow for the Reynolds number to be the same? What practical problem does the result raise?
>>> soluzione
For the same size, the velocity must grow like the kinematic viscosity: about {{ra|0}} times more, almost a hundred metres per second. At that speed the forces on the model would be very different from the real ones, and the air would begin to be compressed appreciably: it is best to use a different fluid, for example water, or compressed air.
:::

::: esercizio The flyer’s wings [medio]
A flyer of 2 kg flies at 4 m/s with a lift coefficient of 1.2. What wing surface does it need on the planet?
>>> soluzione
$A = 2 \times 2 \times {{g|2}}/({{rho|1}} \times 1.2 \times 16) \approx 0.043$ m², a little less than that of the flyer of one kilo at 3 m/s, because the higher velocity and the larger coefficient compensate the doubled mass.
:::
