---
id: m05
titolo: The pendulum of the camp
sottotitolo: A quick laboratory with a wire, a lead sphere and a stopwatch found among the equipment, to measure the gravitational field of the planet with the period of a pendulum and compare it with the one obtained from its mass and radius
tipo: laboratorio
livello: base
minuti: 40
luogo: minore:attrezzatura
concetti: gravitational field; surface gravity; mass and weight; inertial mass and gravitational mass; law of universal gravitation
fonti: Book of the galaxy, chapter “Gravitation”, paragraph “Gravitational field, mass and weight”; measurements by Mateus Ribeiro, invented data built for the exercise
c-t1: 2*pi*sqrt(1/g)
c-gg: 6.6743e-11*M/(R*1000)^2
c-te: 2*pi*sqrt(1/9.81)
c-lc: 0.994*g/9.81
c-dl: (0.994-0.994*g/9.81)*100
c-lo: 60*(1-sqrt(g/9.81))
---
## The question {#domanda}

Among the equipment of an old laboratory, dismantled when the school of {{colonia}} moved into a new building, Mateus Ribeiro finds a lead sphere with a hook, a reel of thin steel wire, a rigid metre rule and a stopwatch. With this material the simplest measurement of gravity can be made: the period of a pendulum. The laboratory has a single question. Does the gravitational field measured with the pendulum coincide with the one calculated from the mass and the radius of the planet?

## The principle {#principio}

A simple pendulum, a small mass hanging from a wire of length $L$, swings with a period that for small amplitudes is

$$ T = 2\pi \sqrt{\frac{L}{g}} . $$

The mass of the sphere is missing from the formula, and it is another consequence of the equality of inertial mass and gravitational mass. The weight, which brings the sphere back down, is proportional to the gravitational mass; the inertia, which opposes changes in velocity, to the inertial mass. Their ratio is the same for all bodies, and the period depends only on the length and on the field. Once $L$ and $T$ have been measured, the field is obtained as $g = 4\pi^2 L/T^2$.

## The set-up {#montaggio}

Mateus hangs the wire from a hook fixed under a beam, adjusts the length until the distance between the point of suspension and the centre of the sphere measures 1.000 m, with an uncertainty of about one millimetre, and lets the sphere swing with an amplitude of a few degrees. To reduce the error due to his reflexes he times twenty swings in a row: an error of a tenth of a second in starting and stopping the stopwatch, shared among twenty periods, counts twenty times less. He repeats the measurement five times.

## The data {#dati}

| trial | time for 20 swings (s) |
|---:|---:|
| 1 | 45.95 |
| 2 | 46.08 |
| 3 | 46.01 |
| 4 | 46.15 |
| 5 | 45.93 |

The mean is 46.02 s, with a standard deviation of about 0.09 s. The period is 2.301 s. The uncertainty of the mean of the five times is the standard deviation divided by the square root of five, about 0.04 s, which on the period becomes 0.002 s, less than one part in a thousand.

## The calculation {#calcolo}

With $L = 1.000$ m and $T = 2.301$ s, the field is

$$ g = \frac{4\pi^2 \times 1.000}{2.301^2} \approx 7.46\ \text{m/s}^2 . $$

The relative uncertainty on $g$ is the sum of that on $L$, one part in a thousand, and of twice that on $T$, because $T$ appears squared: about two and a half parts in a thousand, that is about 0.02 m/s². The result is $g = 7.46 \pm 0.02$ m/s².

## The comparison {#confronto}

From the mass and the radius of the planet, known from the orbital measurements of the ship, the law of gravitation gives $GM/R^2$, about {{gg|2}} m/s², from which the small correction due to the rotation of the planet is subtracted, a few hundredths of a metre per second squared at the latitudes of the colony. The value that the colony’s geophysicists use, {{g|2}} m/s², coincides with Mateus’s within the uncertainty. The pendulum has weighed the field of the planet with a wire and a stopwatch.

On Earth the same pendulum would swing with a period of about {{te|2}} s, shorter, because the field is more intense. A pendulum clock built on Earth and taken to the planet would lose about {{lo|0}} minutes every hour: to make it keep time, its pendulum would have to be shortened in the same proportion as the field.

## The sources of error {#errori}

In the notebook Mateus lists the causes that could falsify the result, and for each of them a check. The amplitude: for wide swings the period grows a little; at five degrees the effect is five parts in ten thousand, below the uncertainty. The length: it has to be measured to the centre of the sphere, and the wire stretches a little under the weight; Mateus measures it again with the sphere hanging. The mass of the wire and the size of the sphere, which make the pendulum a little different from a simple pendulum: with a thin wire and a sphere of two centimetres, the effect is negligible. The air, which slows the pendulum and increases its period very slightly: on the planet it is thin, and the effect is even smaller than on Earth.

## The pendulum in history {#storia}

Before the questions, Mateus writes a paragraph that Lucía Ferreyra suggested to him. For two centuries the pendulum was the main instrument for measuring gravity. In 1672 the French astronomer Jean Richer, having taken a pendulum clock from Paris to Guiana, realised that the clock lost about two and a half minutes a day, and that to make it keep time he had to shorten its pendulum: near the equator the field is weaker. Newton and Huygens deduced from this that the Earth rotates and that it is flattened at the poles. From then on geodesists carried calibrated pendulums to every corner of the Earth, and from their measurements the first map of the planet’s gravity was born. Mateus’s pendulum belongs to that tradition: every measurement of the period, with the length known, is a measurement of the field in the place where the pendulum swings.

## Repeating it elsewhere {#altrove}

Lucía suggests that Mateus take the pendulum to three places: the jetty, the summit of the island and the bottom of the mine. The differences in field between these places, some hundreds of milligals at most, are parts in ten thousand of the field, and Mateus’s pendulum, with its uncertainty of a few parts in a thousand, would confuse them with the noise of the measurement. To see them he would have to count many more swings, hundreds instead of twenty, or compare two identical pendulums with a common clock, as Airy did in the English mine. Mateus decides to try with two hundred swings and an electronic stopwatch controlled by a light gate, and writes the prediction in the notebook before climbing to the summit: the period should lengthen by about six tenths of a millisecond.

## Check questions {#controllo}

::: esercizio A half-metre pendulum [base]
What period is to be expected, on the planet, for a pendulum 0.500 m long?
>>> soluzione
The period is proportional to the square root of the length: $2.301/\sqrt2 \approx 1.627$ s.
:::

::: esercizio The Earth clock [medio]
By how much would the pendulum of a clock, 0.994 m long and calibrated on Earth, have to be shortened for it to beat seconds on the planet too?
>>> soluzione
For the same period, the length is proportional to $g$: $0.994 \times {{g|2}}/9.81$, about {{lc|3}} m, that is about {{dl|0}} cm shorter.
:::

::: esercizio The summit of the island [medio]
Mateus takes the one-metre pendulum to the summit of the island, where the field is lower by about 370 milligals. By how much would the period change? Would he manage to measure the difference with his method?
>>> soluzione
The relative variation of $g$ is about $3.7 \times 10^{-3}/7.46 \approx 5 \times 10^{-4}$, and the period grows by half of it, about $2.5 \times 10^{-4}$, that is about 0.6 milliseconds. With an uncertainty of 2 milliseconds on the period, the difference would escape: many more swings or a more precise clock would be needed.
:::
