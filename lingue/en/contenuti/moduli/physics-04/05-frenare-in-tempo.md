---
id: m05
titolo: Braking in time
sottotitolo: A driver who doubles the speed and doubles the safety distance, a rover against a wreck and the square he had forgotten
tipo: errore
livello: base
minuti: 25
luogo: sito:relitto
concetti: reaction time and stopping distance; relation between velocity and displacement; deceleration and sign of the acceleration; piecewise motions; law of the rate
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, paragraph “Reaction times, braking and road safety”; the story of the rover is invented
c-ab: 0.5*g
c-r1: 10*1.0
c-b1: 10^2/(2*ab)
c-d1: r1+b1
c-r2: 20*1.0
c-b2: 20^2/(2*ab)
c-d2: r2+b2
c-ae: 0.5*9.81
c-de: 20+400/(2*ae)
c-vi: sqrt(20^2-2*ab*(50-20))
c-vk: vi*3.6
---
## A rover and a wreck {#relitto}

On the coast track, a few kilometres from {{colonia}}, there is the wreck of an old mobile platform, a structure of rusty metal that juts out onto the roadway behind a bend. It has been there since before the track was laid out, and nobody has ever removed it because it rests on a rock that supports the edge of the road. The sign that gives warning of it stands fifty metres away. One evening, a rover arriving at high speed failed to stop and struck it. The driver got away with a few bruises; the rover spent weeks in the workshop. Bruno Ferraz, who is responsible for safety on the tracks, reconstructed the accident and found the mistake in the driver’s reasoning.

## The driver’s reasoning {#ragionamento}

The driver knew the rule of the safety distance learned on the colony’s driving course. At 36 km/h, that is 10 m/s, a rover on the dry track stops in about 22 metres. That evening he was going at 72 km/h, twice as fast. He reasoned like this: if at 10 m/s I stop in 22 metres, at 20 m/s I stop in 44. The sign at 50 metres leaves me time. It was not true.

## The two parts of stopping {#due-parti}

The stopping distance is the sum of two distances, travelled in two different motions. In the first part, the reaction time, the driver sees the obstacle, decides to brake and moves his foot to the brake. The rover, in that time, goes on at its initial velocity: it is a uniform motion, and the reaction distance is $v_0\,t_r$. For an attentive driver the reaction time is about one second, to which is added the time in which the braking system comes into action. In the second part, the braking, the rover slows down with a constant deceleration $a$, and the relation without time gives the braking distance, $v_0^2/(2a)$:

$$ d_\text{stop} = v_0\,t_r + \frac{v_0^2}{2a} . $$

The first term is proportional to the velocity; the second to its square.

## The numbers {#numeri}

On the dry track, with a coefficient of grip between the wheels and the ground of about 0.5, the maximum deceleration is about $0.5\,g \approx {{ab|2}}$ m/s². With a reaction time of one second:

| Speed | Reaction distance | Braking distance | Stopping distance |
|---|---|---|---|
| 10 m/s (36 km/h) | {{r1|0}} m | {{b1|1}} m | {{d1|1}} m |
| 20 m/s (72 km/h) | {{r2|0}} m | {{b2|1}} m | {{d2|1}} m |

When the speed doubles, the reaction distance doubles, and the braking distance becomes four times as long. The stopping distance at 20 m/s is about {{d2|0}} metres, more than three times that at 10 m/s. With the sign at 50 metres, the driver had run out of space before stopping.

The relation between velocity and displacement also makes it possible to reconstruct the speed of the impact. After twenty metres travelled during the reaction, the rover had thirty metres in which to brake. With the deceleration of {{ab|2}} m/s² the velocity is reduced, in thirty metres, from 20 m/s to $\sqrt{20^2 - 2 \times {{ab|2}} \times 30}$, that is to about {{vi|1}} m/s, more than {{vk|0}} km/h. The rover had braked well, but too late to stop.

## The planet’s gravity {#gravita}

There is a second aspect, which had escaped the driver, who had recently arrived from Earth. The maximum deceleration that the wheels can give depends on the grip, and the grip depends on the force with which the rover presses on the ground, that is on its weight. On {{pianeta}} gravity is {{g|2}} m/s², about four fifths of that on Earth, and the maximum deceleration is smaller in the same proportion. On Earth, with the same grip, the rover at 20 m/s would have stopped in about {{de|0}} metres. The driving rules learned on Earth, applied here without corrections, underestimate the braking distance by about a fifth.

## The mistake and its root {#radice}

The driver’s mistake is a mistake of proportionality. He treated the stopping distance as if it were proportional to the speed, while its largest part, at the speeds of the track, grows with the square of the speed. It is the same mistake as thinking that a car at 100 km/h needs twice the distance of one at 50 km/h. The physical reason is simple: at twice the speed the rover has to lose twice the speed, and with the same deceleration it takes twice the time; in that doubled time it travels, on average, at twice the speed. Two factors of two are multiplied.

## Why limits come down near houses {#case}

The same law explains why, in the streets among the colony’s dwellings, the speed limit is 20 km/h, much lower than that on the tracks. In a street among houses an obstacle, a person or a trolley coming out of a door, often appears a few metres from the rover. At 20 km/h, that is at about 5.6 m/s, with one second of reaction and the deceleration of the dry track, the stopping distance is about 9 metres. At 40 km/h it would be about 26 metres. Doubling the speed almost trebles the distance needed, and turns a safe stop into an impact.

There is a second effect, just as important. Even when the impact is not avoided, the speed at which it takes place depends on the initial speed in a very sensitive way. A rover that sees an obstacle at 10 metres, starting from 20 km/h, manages to stop; starting from 40 km/h, after about 11 metres of reaction, it reaches the obstacle before it has even begun to brake. A few more kilometres per hour at the start may mean an impact at full speed instead of a stop.

## The rules of the track {#regole}

After the accident, Bruno had a second sign installed, a hundred and fifty metres from the wreck, with a limit of 40 km/h on the stretch before the bend. To the colony’s driving course he added a table of stopping distances calculated with the planet’s gravity, and a practical exercise: every learner brakes from 36 and from 72 km/h on a test track and measures the distance with a tape. Seeing with their own eyes that the distance more than trebles, when the speed doubles, is more convincing than any formula.

## Check questions {#controllo}

::: esercizio Wet track [base]
On the wet track the grip falls to about 0.3. Work out the stopping distance at 15 m/s on {{pianeta}}, with a reaction time of one second.
>>> soluzione
The deceleration is $0.3 \times {{g|2}} \approx 2.41$ m/s². Reaction: 15 m. Braking: $15^2/(2 \times 2.41) \approx 46.7$ m. Stopping: about 62 m.
:::

::: esercizio The maximum speed [medio]
What maximum speed makes it possible to stop within 50 m on a dry track, with a reaction time of one second and a deceleration of {{ab|2}} m/s²?
>>> soluzione
We solve $v + v^2/(2 \times {{ab|2}}) = 50$, that is $v^2 + 2 \times {{ab|2}}\,v - 2 \times {{ab|2}} \times 50 = 0$. The positive solution is about 16.4 m/s, that is about 59 km/h.
:::
