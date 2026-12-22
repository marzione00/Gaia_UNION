---
id: m08
titolo: The diary of the first expedition
sottotitolo: Twelve days at the camp of the first expedition, from landing with a tiny parachute to the tent torn by the storm, read with drag and friction
tipo: diario
livello: base
minuti: 30
luogo: sito:spedizione
concetti: quadratic drag; terminal velocity; static friction and the threshold of sliding; equilibrium condition; contact forces and field forces
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraphs “Drag in a medium and terminal velocity” and “Equilibrium and stability”; diary of the first expedition, kept in the archive of {{colonia}}; the text of the diary is invented
c-rho: pPa*0.029/(8.314*T)
c-ap: 2*2000*g/(pPa*0.029/(8.314*T)*1.4*16)
c-dp: sqrt(2*2000*g/(pPa*0.029/(8.314*T)*1.4*16)/pi)*2
c-dpe: sqrt(2*2000*9.80665/(1.2*1.4*16)/pi)*2
c-ft: 0.5*pPa*0.029/(8.314*T)*1.2*6*16
c-fw: 0.5*pPa*0.029/(8.314*T)*1*0.7*9
c-al: atan(0.5*pPa*0.029/(8.314*T)*1*0.7*9/(100*g))*180/pi
c-vk: sqrt(2*0.5*g/(pPa*0.029/(8.314*T)*1.2*0.0075))
c-fs: 0.5*pPa*0.029/(8.314*T)*1.2*6*144
c-fse: 0.5*1.2*1.2*6*144
---
## A note on the diary {#nota}

The archive of {{colonia}} keeps the diary that Halvard Lindqvist, engineer of the first expedition, wrote during the twelve days spent at the base camp, before the living modules arrived. The camp is today a ruin on the plain to the east of the harbour, with the concrete foundations of the main tent and a row of rusty pegs. The pages chosen for the module tell of the first human beings’ encounters with the planet’s dense air. Every page is followed by a comment, written for today’s readers.

## Day 1 {#g1}

*“We are down. The capsule, two thousand kilos with us inside, came down for the last two kilometres hanging from a parachute that on Earth would barely do for one parachutist, and we touched the ground at four metres per second, more gently than in any test at home. The atmosphere was our cushion.”*

The parachute brakes the capsule until the drag equals the weight: at four metres per second, with a drag coefficient of about 1.4, the cross-section needed is about {{ap|0}} square metres, that is a parachute about {{dp|1}} metres in diameter. On Earth, for the same capsule and the same velocity, a parachute of about {{dpe|0}} metres would be needed.

## Day 2 {#g2}

*“Put up the main tent. The sea wind is weak, four metres per second, but it pushes on the wall like an enormous hand. We had to double the pegs on the seaward side. Each peg, in the compact ash of the ground, holds about four hundred newtons before it pulls out.”*

The wall of the tent, of about six square metres, with a drag coefficient of about 1.2 for a flat surface exposed to the wind, undergoes a force of about {{ft|0}} N. For the tent to stay in equilibrium, the sum of the forces of the pegs must balance that of the wind. With pegs of 400 N at least seven are needed, and prudence suggests putting in more. The force that holds each peg is the static friction between the metal and the compressed ground: it holds as long as the demand stays below the threshold.

## Day 4 {#g4}

*“First long walk, towards the coast, in the refrigerated suits. You walk leaning forwards, against a wind of three metres per second, as if against a constant push. Ingrid says it feels like wading across a river.”*

On a person in a suit, with a cross-section of about 0.7 square metres, a wind of three metres per second exerts a force of about {{fw|0}} N. To stay in equilibrium, the walker has to lean forwards so that the resultant of the weight and the push of the wind passes through the feet: with a mass of 100 kilograms, suit included, the inclination needed is about {{al|0}} degrees.

## Day 6 {#g6}

*“I dropped a spanner from the ladder, from a height of five metres. I watched it come down, almost calmly, and touch the ground without bouncing. On Earth I would have shouted to warn whoever was below.”*

A spanner of half a kilo, 25 centimetres long, which falls flat with a cross-section of about 75 square centimetres and a shape coefficient of about 1.2, has in the planet’s air a terminal velocity of about {{vk|1}} m/s, and reaches it after a few metres. On Earth, from the same height, it would arrive at the ground at almost ten metres per second. A spanner that falls end-on, with a much smaller cross-section, comes down faster: terminal velocity depends on the orientation.

## Day 7 {#g7}

*“We tried dragging the instrument case over the black sand of the beach, with a rope. It breaks away when you pull hard and then slides with less effort, as on Earth. Ingrid tied the rope higher up, to the handle on the lid, and the case tipped forwards, digging its edge into the sand. We put the rope back low down.”*

The laborious breakaway and the easier sliding are the signature of the difference between static and kinetic friction, identical on the planet and on Earth, because the coefficients depend on the surfaces and the air has no part in it. The rope tied high up, instead, pulls the case with a force applied above the point where the friction acts, and the two effects together tend to rotate the case forwards, until its front edge sinks in. It is an equilibrium of rotation, which the modules of the planet leave to other chapters: to drag a low, wide case it is best to pull near the base.

## Day 9 {#g9}

*“We rolled an empty drum down the slope of the lava flow. It gathered speed for a few metres and then went down calmly, always at the same pace, to the bottom. Nobody had to run after it.”*

The drum reaches a terminal velocity even while rolling: the component of the weight along the slope is balanced by the sum of the rolling friction and the drag. On Earth air resistance, for a slow drum, would be negligible, and the drum would accelerate all the way down the slope.

## Day 12 {#g12}

*“Night of storm. The wind rose to twelve metres per second. The wall of the main tent tore at two in the morning, the pegs on the seaward side pulled out one after the other. Nobody hurt. Tomorrow we will ask for the living modules to be anchored to concrete foundations.”*

At twelve metres per second, the force of the wind on the wall of the tent rises to about {{fs|0}} N, nine times that of the second day, because it grows with the square of the velocity. No row of pegs could hold it. On Earth the same wind on the same wall would have pushed with about {{fse|0}} N, a modest force. Lindqvist’s request was granted: the living modules of the colony rest today on concrete foundations, and the main tent of the camp is remembered by its remains.

## Exercises {#esercizi}

::: esercizio Pegs for the storm [base]
How many 400 N pegs would have been needed to hold the wall of the tent on the night of the storm? Is it a practicable solution?
>>> soluzione
About ${{fs|0}}/400$, that is more than fifty pegs, on a wall of a few metres: an impracticable solution, which justifies the choice of the foundations.
:::

::: esercizio The spanner end-on [base]
If the spanner falls end-on, with a cross-section of 7.5 square centimetres instead of 75, how does its terminal velocity change?
>>> soluzione
Terminal velocity is proportional to $1/\sqrt{A}$: with a cross-section ten times smaller it grows by about $\sqrt{10} \approx 3.2$ times, for the same shape coefficient.
:::
