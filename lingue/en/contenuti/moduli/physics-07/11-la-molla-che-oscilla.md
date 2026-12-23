---
id: m11
titolo: The oscillating spring
sottotitolo: A quick laboratory with a spring and four masses found in a toolbox, to check the law of the period and discover the hidden mass of the spring itself
tipo: laboratorio
livello: base
minuti: 35
luogo: minore:attrezzatura
concetti: oscillations of a mass on a spring; measuring forces; equilibrium condition; quadratic drag
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraph “Springs, equilibrium and small oscillations”; A. P. French, Vibrations and Waves (Norton, 1971), chapter 3
c-x1: 0.1*g/40*100
c-x2: 0.2*g/40*100
c-x4: 0.4*g/40*100
c-x8: 0.8*g/40*100
c-kd: 4*pi^2/((0.7974-0.1096)/0.7)
c-me: (0.1096-(0.7974-0.1096)/0.7*0.1)/((0.7974-0.1096)/0.7)*1000
---
## The toolbox {#cassa}

In a toolbox left by the technicians of the weather station, Mei Zhou finds a steel spring with a hook, four cylindrical masses of 100, 200, 400 and 800 grams and an old stopwatch. The question of the laboratory is precise: does the period of oscillation of a mass hung from a spring really follow the law $T = 2\pi\sqrt{m/k}$? And does the constant of the spring, measured by making it oscillate, coincide with that measured by hanging the masses at rest?

## The static measurement {#statica}

The first measurement is made with the masses at rest. Mei hangs the spring from a stand, marks the position of the free end and hangs on the masses one at a time. Each mass, in equilibrium, stretches the spring until the elastic force equals the weight. She measures the extensions with a ruler.

| mass (g) | weight (N) | extension (cm) |
|---:|---:|---:|
| 100 | 0.903 | 2.26 |
| 200 | 1.81 | 4.52 |
| 400 | 3.61 | 9.03 |
| 800 | 7.23 | 18.06 |

The extensions are proportional to the weights: when the mass doubles, the extension doubles. The constant of the spring is the ratio between the weight and the extension, and for all four masses it is about 40 N/m. The spring follows Hooke’s law, at least up to 800 grams.

## The dynamic measurement {#dinamica}

Then Mei makes each mass oscillate. She pulls the mass a couple of centimetres below the position of equilibrium, lets it go, and times ten complete oscillations. Timing ten oscillations instead of one reduces the relative error: the reaction time at the stopwatch, about two tenths of a second, weighs ten times less on the period. For each mass she repeats the measurement three times and takes the mean.

| mass (g) | ten periods (s) | period (s) | predicted period (s) |
|---:|---:|---:|---:|
| 100 | 3.31 | 0.331 | 0.314 |
| 200 | 4.55 | 0.455 | 0.444 |
| 400 | 6.37 | 0.637 | 0.628 |
| 800 | 8.93 | 0.893 | 0.889 |

The predicted period is calculated with the formula, the constant of 40 N/m and the hanging mass. The measured periods grow with the mass as predicted, but they are all a little longer, and the relative difference is greater for the small masses: more than 5 per cent with 100 grams, less than 1 per cent with 800.

## The hidden mass {#nascosta}

A difference that decreases as the hanging mass grows suggests an extra mass that the formula forgets, the same for all the trials. Mei looks for it with a graph. If the period follows the law $T = 2\pi\sqrt{(m + m_0)/k}$, with an additional mass $m_0$, the square of the period is a linear function of the hanging mass:

$$ T^2 = \frac{4\pi^2}{k}\,m + \frac{4\pi^2}{k}\,m_0 . $$

When $T^2$ is plotted as a function of $m$, the four points fall almost exactly on a straight line. The slope, obtained from the first and the last point, gives $k \approx {{kd|1}}$ N/m, in excellent agreement with the static measurement. The intercept gives an additional mass of about {{me|0}} grams.

The additional mass is that of the spring itself. The spring weighs 30 grams, and while it oscillates its coils move too, those near the hook a little and those near the mass almost as much as the mass. A calculation, given here without proof, shows that the effect is equivalent to adding to the hanging mass a third of the mass of the spring, that is 10 grams: the value obtained from the graph is very close.

## Damping {#smorzamento}

A last observation concerns the air. On {{pianeta}}, with its dense air, the amplitude of the oscillations decreases visibly: with the 100-gram mass, it is halved in about fifteen oscillations. Mei glues under the mass a cardboard disc ten centimetres in diameter, and the amplitude is halved in three oscillations. The period, measured again over ten oscillations, stays the same within the uncertainty: damping uses up the amplitude and leaves the rhythm almost intact. For measurements of the period it is better to remove the disc in any case, because ten clearly visible oscillations are easier to count.

## Counting oscillations properly {#contare}

Mei has learned to her cost that counting oscillations requires a method. If the stopwatch is started when the mass passes through a certain point and the counting begins from one, at the count of ten only nine complete oscillations have been made: the error is ten per cent, larger than all the others. The correct method counts zero at the start and stops the stopwatch at the tenth passage through the same point in the same direction.

The choice of the point matters too. At the position of equilibrium the mass has its greatest velocity and passes the reference mark at a precise instant; at the ends of the oscillation the mass slows down and stops for a moment, and the instant of the passage is harder to catch. A thin reference mark, a thread stretched horizontally behind the mass at the position of equilibrium, makes the reading easier. With these precautions, the three measurements of each series differ from one another by a few hundredths of a second over ten periods, much less than the estimated reaction time, because the errors at the start and at the stop tend to repeat themselves identically and partly compensate.

## What Mei learns from it {#conclusione}

The law of the period holds, provided a third of the mass of the spring is included in the mass. The constant of the spring measured at rest and that measured from the oscillations coincide, and this coincidence is a check of the second law applied to a restoring force proportional to the displacement. The two measurements check each other: if they were different, one of the two would be hiding an error.

## Exercises {#esercizi}

::: esercizio The period to be predicted [base]
With the same spring, what period does Mei expect for a mass of 600 g, taking account of the mass of the spring?
>>> soluzione
$T = 2\pi\sqrt{(0.600 + 0.010)/40} \approx 0.776$ s.
:::

::: esercizio The stopwatch and the period [medio]
With an overall reaction error of 0.2 s in starting and stopping the stopwatch, what is the relative uncertainty of the period measured over ten oscillations with the 100 g mass? And over a single oscillation?
>>> soluzione
The uncertainty on the time measured is about 0.2 s. Over ten oscillations, about 3.3 s, the relative uncertainty is about 6 per cent; over a single oscillation, about 0.33 s, it exceeds 50 per cent, and the measurement loses its meaning.
:::
