---
id: m05
titolo: Melde's string
sottotitolo: Experiment in the colony’s greenhouses, where a luthier and a student make a thread stretched by a weight vibrate with a vibrator of fixed frequency, look for the weights that produce one, two, three and more loops, verify the law of the velocity on a string and derive from it, with a thread of known mass, the planet’s gravity
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:serre
concetti: standing waves and normal modes; speed on a string; wavelength, frequency and speed; reflection; superposition and interference
fonti: Book of the galaxy, chapter “Waves and superposition”, paragraphs “Mechanical waves: propagation and energy transport” and “Superposition, reflection and standing waves”; F. Melde, on the vibrations of stretched strings (Marburg, 1860); measurements by Davi Brandão, invented data built for the exercise
c-m1: 5e-4*(2*1.2*60)^2/g*1000
c-m2: 5e-4*(2*1.2*60)^2/(4*g)*1000
c-m3: 5e-4*(2*1.2*60)^2/(9*g)*1000
c-m4: 5e-4*(2*1.2*60)^2/(16*g)*1000
c-m5: 5e-4*(2*1.2*60)^2/(25*g)*1000
c-sl: 5e-4*(2*1.2*60)^2/g
c-gg: 5e-4*(2*1.2*60)^2/(5e-4*(2*1.2*60)^2/g)
c-me: 5e-4*(2*1.2*60)^2/9.81*1000
---
## The bench in the greenhouses {#banco}

The greenhouses of {{colonia}} are long pressurised galleries, lit and heated, where the air is that of the living modules and people work without suits. In a corner, beside the seedling tables, Mira Sandoval has a workbench for the school’s musical instruments, and here she and Davi Brandão are preparing a classic experiment, devised in the nineteenth century by the German physicist Franz Melde.

The apparatus is simple. An electric vibrator, a strip that oscillates back and forth sixty times a second, is tied to the end of a thin nylon thread. The thread runs horizontally for 1.20 metres, passes over a pulley and holds up a pan on which weights can be placed. The tension of the thread is the weight of the pan and of the weights. A stroboscopic lamp, which flashes sixty times a second, makes it possible to see the thread as if it were still.

## The idea {#idea}

The vibrator produces on the thread a transverse wave of fixed frequency, 60 hertz. The wave runs as far as the pulley, where the thread cannot move, is reflected upside down and comes back; it is reflected again, almost completely, near the vibrator, whose amplitude is tiny. The waves going and those coming back are superposed. For most tensions the result is a confused trembling; but for certain tensions the superposition produces a standing wave, with the thread divided into loops, stretches that oscillate with a large amplitude separated by motionless nodes.

The condition for the standing wave is that the length of the thread contains a whole number of half wavelengths, $L = n\lambda/2$. The wavelength, at a fixed frequency, depends on the velocity, $\lambda = v/f$, and the velocity on the tension, $v = \sqrt{T/\mu}$. Putting the three relations together, the tension that produces $n$ loops is

$$T_n = \mu\,\frac{(2Lf)^2}{n^2}.$$

With a thread of known mass per unit length $\mu$, the mass to be hung to obtain $n$ loops is $T_n/g$, where $g$ is the planet’s gravity.

## The measurements {#misure}

Davi weighs a long stretch of the thread and obtains a mass per unit length of 0.50 grams per metre. Then he adds weights to the pan and takes them away until the thread divides into sharp loops, motionless in the light of the stroboscope, and writes down the total mass, pan included.

| loops $n$ | measured hanging mass (g) | predicted mass (g) |
|---:|---:|---:|
| 1 | 835 | {{m1|0}} |
| 2 | 206 | {{m2|0}} |
| 3 | 93 | {{m3|0}} |
| 4 | 52 | {{m4|0}} |
| 5 | 33 | {{m5|0}} |

The last column is calculated with the planet’s gravity, {{g|2}} m/s². The measurements follow the prediction to within a few grams, the uncertainty with which Davi manages to judge when the loops are sharpest.

## The analysis {#analisi}

The prediction says that the hanging mass is inversely proportional to the square of the number of loops. Davi verifies it by plotting the masses as a function of $1/n^2$: the five points lie on a straight line through the origin, with a slope of about {{sl|3}} kg. The relation is confirmed: when the number of loops is halved, the tension has to become four times as great, because the velocity has to double.

Mira then suggests using the experiment the other way round. The slope of the line is $\mu(2Lf)^2/g$. If the mass of the thread, its length and the frequency are known, the slope gives gravity:

$$g = \frac{\mu\,(2Lf)^2}{\text{slope}}.$$

With Davi’s numbers we obtain about {{gg|2}} m/s², the planet’s gravity. A thread, a vibrator and a few weights have measured the same quantity that the first expedition measured with a pendulum. On Earth, with the same thread and the same frequency, a single loop would have needed about {{me|0}} grams: the stronger gravity of the planet makes every weight more effective at stretching the thread.

## The vibrator turned through ninety degrees {#longitudinale}

Mira suggests a variant that Melde himself had studied. She turns the vibrator through ninety degrees, so that the strip oscillates along the thread instead of across it. Now the vibrator pulls and slackens the thread sixty times a second, and the tension oscillates around its average value. Davi expects nothing interesting to happen; instead, with certain weights, the thread divides into loops again, but with weights four times smaller than before for the same number of loops.

The explanation lies in the frequency. The thread, pulled and slackened, oscillates sideways once every two cycles of the vibrator: it bulges to one side when the tension drops, comes back when it grows, and bulges to the other side in the next cycle. Its frequency of oscillation is therefore thirty hertz, half that of the vibrator, and to obtain the same loops with half the frequency half the velocity is enough, and so a tension four times smaller. It is a first example of parametric oscillation, in which a system is excited by varying one of its properties periodically, here the tension, instead of pushing it directly.

## The sources of error {#errori}

Davi lists the limits of the measurement. The frequency of the vibrator is known precisely, but its strip moves a little, and the end of the thread near the vibrator is a node only approximately: the effective length of the thread is slightly different from 1.20 metres. The nylon thread stretches under tension, and its mass per unit length decreases a little as the tension grows; for the largest weights the error is a few thousandths. The friction of the pulley makes the tension of the thread differ a little from the hanging weight. Finally, the judgement about which weight gives the sharpest loops is subjective: Davi repeated each measurement three times, adding weights and taking them away, and took the mean.

Mira adds a luthier’s observation. The nylon of instrument strings behaves in the same way, and a newly fitted string, which stretches in the first days, loses tension and drops in pitch: this is why new guitars have to be retuned often.

## Check questions {#controllo}

::: esercizio Six loops [base]
What mass has to be hung, with the same thread and the same frequency, to obtain six loops?
>>> soluzione
The mass is inversely proportional to $n^2$: $835/36$, about 23 grams.
:::

::: esercizio Twice the frequency [medio]
If the vibrator oscillated at 120 Hz, what mass would produce a single loop?
>>> soluzione
The tension is proportional to $f^2$: twice the frequency requires four times the tension, about $4 \times 835$ g, that is more than 3 kg.
:::

::: esercizio The heavier thread [medio]
With a thread of twice the mass per unit length, for the same frequency and the same number of loops, how does the mass to be hung change?
>>> soluzione
It doubles: the tension needed is proportional to $\mu$, to keep the same velocity $\sqrt{T/\mu}$.
:::

::: esercizio Gravity from the thread [avanzato]
On another planet, with the same thread and the same vibrator, the single loop is obtained with 600 g hanging. What is the gravity of that planet?
>>> soluzione
The tension needed is the same, about {{m1|0}} g times {{g|2}} m/s², that is about 10.4 N; divided by 0.600 kg it gives about 17 m/s².
:::
