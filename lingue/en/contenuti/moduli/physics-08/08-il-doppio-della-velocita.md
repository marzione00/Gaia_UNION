---
id: m08
titolo: Twice the speed
sottotitolo: The mistake of those who think that doubling the speed doubles the braking distance and the energy too, reconstructed beside the wreck of a rover that ended up in a crevasse
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: kinetic energy; kinetic energy theorem; work of dissipative forces; energy cost
fonti: Book of the galaxy, chapter “Work and energy”, paragraphs “Before you start” and “Kinetic energy and work–energy theorem”; report of the colony {{colonia}} on the accident on the glacier track
c-d5: 5^2/(2*0.15*g)
c-d10: 10^2/(2*0.15*g)
c-k5: 0.5*3000*5^2/1000
c-k10: 0.5*3000*10^2/1000
c-ve: sqrt(10^2-2*0.15*g*30)
c-de5: 5^2/(2*0.15*9.80665)
c-de10: 10^2/(2*0.15*9.80665)
---
## The wreck in the crevasse {#relitto}

Along the track that comes down from the glacier towards the colony, just before a tight bend, a transport rover is wedged crosswise in a crevasse, its nose in the ice and its rear wheels hanging over the void. The driver came out of it with a dislocated shoulder, and the rover has stayed there as a warning. The accident report, signed by Rafael Mendes, reconstructs the mistake that caused it, and Rafael tells the story to every new team that uses the track.

## The driver’s reasoning {#ragionamento}

On the glacier track the permitted speed is five metres per second, and the signs warn that about ten metres are needed to stop. The driver, who was late, was coming down at ten metres per second, twice that. He knew that he needed more room to stop, and had made a quick calculation: at twice the speed, twice the distance, that is twenty metres. When he saw the crevasse open across the track, about thirty metres away, he braked with all his strength, sure of having a margin. The rover reached the crevasse still moving.

The reasoning is plausible. Many quantities grow in proportion: at twice the speed, in the same time, we travel twice the distance. Imagining that the braking distance follows the same rule is natural.

## Where the mistake lies {#errore}

The right calculation uses the work–energy theorem. During the braking, the only force that does work on the rover is the friction between the wheels and the ice, a constant force of magnitude $\mu\, m g$, opposite to the motion. Its work, along the braking distance $d$, is $-\mu\, m g\, d$, and must cancel the initial kinetic energy:

$$ -\mu\, m g\, d = 0 - \tfrac12\, m\, v^2 \qquad\Rightarrow\qquad d = \frac{v^2}{2\mu g} . $$

The braking distance is proportional to the square of the speed, because the kinetic energy to be dissipated is proportional to the square of the speed, while the friction force, which dissipates it, is the same at every speed. With a coefficient of friction of about 0.15 between the wheels and the ice of the track, at five metres per second the distance is about {{d5|1}} m, the value on the signs. At ten metres per second it is about {{d10|1}} m: four times as much, twice what the driver had predicted, and more than the distance to the crevasse.

The report adds a detail that makes the mistake more evident. With thirty metres available, the rover dissipated only a part of its kinetic energy: when it reached the crevasse, after braking over the whole distance available, it still had a speed of about {{ve|1}} m/s, enough to fall in.

## Energy rather than speed {#energia}

The same confusion appears in the planning of consumption. A rover of three tonnes travelling at five metres per second has a kinetic energy of about {{k5|1}} kJ; at ten metres per second it has about {{k10|0}}, four times as much. Every time the rover stops, that energy has to be dissipated by the brakes, and every time it sets off again it has to be supplied by the motor. On a route with many stops, doubling the cruising speed multiplies by four the energy spent on accelerating and braking. The introduction to the chapter of the book of the galaxy presents the same mistake with a shuttle: whoever predicts twice the consumption for twice the speed underestimates the kinetic energy by a factor of two.

The mistake comes from confusing two different quantities. Speed grows in proportion to the time of acceleration, if the force is constant; kinetic energy grows in proportion to the distance of acceleration. Doubling the speed with the same force requires twice the time and four times the distance, and the same holds, in reverse, for stopping.

## The planet and the Earth {#terra}

On {{pianeta}}, with a gravity lower than the Earth’s, the friction force for the same coefficient is smaller, and braking distances are longer. The same rover, on the same ice, on Earth would stop in about {{de5|1}} m from five metres per second and in about {{de10|1}} m from ten. Teams newly arrived from Earth, used to the braking distances there, tend to underestimate those of the planet by more than ten per cent, and the signs on the track remind them of it.

## Reaction time {#reazione}

Rafael’s report adds a second effect, which makes things worse. Before braking, a driver takes about one second to see the obstacle, understand what is happening and press the brake, and in that second the rover goes on at its initial speed. At five metres per second, the reaction time adds five metres to the braking distance; at ten metres per second, ten. The reaction distance grows in proportion to the speed, the braking distance with its square, and the overall stopping distance is the sum of the two. For the rover of the crevasse, which started at ten metres per second, the complete stopping distance was about fifty metres, against the thirty available.

The sum of the two terms also explains why the driver’s mistake seems reasonable at low speeds. At very low speeds the reaction distance dominates, proportional to the speed, and the rule of twice as much almost works; at high speeds the braking distance dominates, and the rule of twice as much underestimates the distance more and more. The intuition built up by driving slowly, in a yard, betrays us on the glacier track.

## How it is avoided {#regola}

The rule that Rafael teaches the teams is short: the braking distance grows with the square of the speed. To double the speed with the same safety, the visibility ahead of the rover must become four times as great. The signs on the glacier track, after the accident, give three numbers instead of one: ten metres at five metres per second, twenty-three metres at seven and a half, forty metres at ten.

## Exercises {#esercizi}

::: esercizio Three times the speed [base]
How much room does the rover need to stop on the ice of the track from 15 m/s?
>>> soluzione
Nine times the distance at 5 m/s: about $9 \times {{d5|1}} \approx 91$ m.
:::

::: esercizio The speed at the crevasse [medio]
Check the value of the speed of the rover at the crevasse with the work–energy theorem, for a braking of 30 m from 10 m/s. What speed would the rover have had if the crevasse had been 20 m away?
>>> soluzione
$v^2 = 10^2 - 2 \times 0.15 \times {{g|2}} \times 30 \approx 25.6$, so $v \approx 5.1$ m/s. With 20 m, $v^2 \approx 50.4$ and $v \approx 7.1$ m/s: friction would have acted over a shorter stretch.
:::
