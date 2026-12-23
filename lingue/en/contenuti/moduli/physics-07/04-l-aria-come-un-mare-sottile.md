---
id: m04
titolo: The air as a thin sea
sottotitolo: A guided analogy between the planet’s atmosphere and the water of a river, put to the test by the ruins of the lighthouse, with the points where it holds and those where it gives way
tipo: analogia
livello: base
minuti: 25
luogo: sito:faro
concetti: quadratic drag; viscous drag; terminal velocity; contact forces and field forces
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraph “Drag in a medium and terminal velocity”; notebook of the weather station of {{colonia}}; F. M. White, Fluid Mechanics (McGraw-Hill, eighth edition 2016), chapters 1 and 7
c-rho: pPa*0.029/(8.314*T)
c-q5: 0.5*pPa*0.029/(8.314*T)*25
c-ve: sqrt(2*0.5*pPa*0.029/(8.314*T)*25/1.2)
c-vek: sqrt(2*0.5*pPa*0.029/(8.314*T)*25/1.2)*3.6
c-vw: sqrt(2*0.5*pPa*0.029/(8.314*T)*25/1000)
c-sh: 8.314*T/(0.029*g)/1000
c-hh: 8.314*T/(0.029*g)/1000*0.693
c-bu: pPa*0.029/(8.314*T)/1000*100
c-nu: 2.05e-5/(pPa*0.029/(8.314*T))
---
## The lighthouse on the cliff {#faro}

The lighthouse built by the first settlers on the tip of the cliff half collapsed during a storm, and of the tower there remains a stone stump about ten metres high. Tomás Ortega takes newcomers there for a precise reason: up there the sea wind, even when it is weak, pushes with a force that surprises, and surprise is the best way of beginning to understand the planet’s air.

The sentence that Tomás repeats to visitors is simple: on {{pianeta}} the air behaves like a thin sea. It is an analogy, and like every analogy it has to be put to the test. The module looks for the points where it holds and those where it stops working.

## Where the analogy holds {#regge}

The analogy holds, first of all, for drag. A body moving fast in a fluid, air or water, undergoes a quadratic drag, proportional to the density of the fluid and to the square of the velocity. The planet’s atmosphere has a density of about {{rho|0}} kilograms per cubic metre: tens of times that of the Earth’s air, about a twentieth of that of water. Moving in the planet’s air is, as far as drag is concerned, like moving in a very light liquid.

The wind gives the measure of it. A breeze of 5 m/s, on the cliff, exerts on every square metre of exposed surface a dynamic pressure of about {{q5|0}} pascals. On Earth, to obtain the same pressure, a wind of about {{ve|0}} m/s would be needed, about {{vek|0}} kilometres per hour, a very violent storm. In a river, a current of about {{vw|2}} m/s would be enough. Standing on the cliff in a light breeze is like standing in a stream with the water up to your knees: the push is felt, and you learn to walk leaning forwards.

The analogy also holds for falling. A stone dropped in water quickly reaches a modest terminal velocity and goes down at an almost constant velocity. A stone dropped from the lighthouse, on the planet, does the same, with a terminal velocity higher than that in water and much lower than the one it would have on Earth. The flyers of the planet, the animals that inhabit the cliffs, exploit this density as fish exploit water: with small wings and slow beats they obtain thrusts that on Earth would require enormous wings.

## Where the analogy gives way {#cede}

The first weak point concerns buoyancy. A body immersed in a fluid receives an upward push equal to the weight of the displaced fluid. In water the push is large, and the human body almost floats. In the planet’s air the push on a body of the density of water is about {{bu|1}} per cent of its weight: a swimmer who dived from the cliff would sink in the air, and the fall, slowed down by drag, would still be a fall.

The second weak point concerns viscosity. The viscosity of the atmosphere, like that of every gas, is very small, about $2 \times 10^{-5}$ Pa·s, fifty times less than that of water. The ratio between viscosity and density, which governs when a fluid flows in an orderly way and when it becomes turbulent, is for the planet’s air about {{nu}} square metres per second, less than that of water. The result is counter-intuitive: for the same size and velocity, the planet’s air becomes turbulent more easily than water. For a grain of pollen or a cloud droplet, which fall in the viscous regime, the planet’s air is as thin as the Earth’s air, and has nothing of the sea.

The third weak point concerns compressibility. Water is almost incompressible, and its density changes very little with depth. Air is a gas, and its density decreases with height, because the upper layers press less on the lower ones. In the planet’s atmosphere, with its temperature and its gravity, the density is halved every {{hh|1}} kilometres or so of ascent. A thin sea, then, which grows thinner upwards, without a surface like that of the real sea.

## A test on the cliff {#prova}

Tomás closes the visit with a test that submits the analogy to the verdict of the senses. He hands every visitor a panel of light plastic, as large as a tray, and asks them to hold it at arm’s length, first edge-on to the wind, then flat. Edge-on the panel is held without effort; flat, the breeze pushes it with the force of a hand pressing, and whoever is holding it has to stiffen their arm. Then he asks them to move the panel back and forth, flat, like an oar. The resistance grows quickly with the speed of the gesture, and a rapid movement costs a disproportionate effort: it is quadratic drag felt in the muscles. Anyone who has rowed a boat recognises the sensation, and for a few moments the analogy of the thin sea becomes literal.

## What remains of the analogy {#resta}

The analogy of the thin sea works for large, fast bodies, where quadratic drag dominates: people, rovers, stones, wings, turbine blades. It works badly for small, slow bodies, where viscosity counts, and for great heights, where compressibility counts. It leaves out buoyancy altogether, which in the real sea is the main phenomenon. Tomás uses it as a lens that magnifies one aspect of the planet and leaves others out of focus: a good way to begin, as long as one knows where it ends.

## Check questions {#controllo}

::: esercizio A stronger breeze [base]
If the wind on the cliff passes from 5 to 10 m/s, by how much does the push on a wall grow? To what wind on Earth would it correspond?
>>> soluzione
The dynamic pressure grows with the square of the velocity: when the wind doubles, it becomes four times as large, about $4 \times {{q5|0}}$ Pa. The equivalent wind on Earth doubles too, and becomes about $2 \times {{ve|0}}$ m/s, well beyond hurricane force.
:::

::: esercizio Where it breaks [base]
For each of the three situations, say whether the analogy of the thin sea is suitable: a person walking against the wind; a cloud droplet falling; a weather balloon rising to a height of twenty kilometres.
>>> soluzione
Suitable for the person, because quadratic drag counts. Unsuitable for the droplet, because it falls in the viscous regime, where the density of the air counts little. Unsuitable for the weather balloon, because at twenty kilometres the density of the air is much lower than at the ground, and a real sea would keep the same density.
:::
