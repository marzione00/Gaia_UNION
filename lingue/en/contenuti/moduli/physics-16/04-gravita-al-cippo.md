---
id: m04
titolo: Measuring gravity at the marker
sottotitolo: A thread, a stone, a stopwatch and the planet’s card to be checked
tipo: esperimento
livello: base
minuti: 40
luogo: minore:cippo
concetti: measuring g with a pendulum; uncertainty of a time measurement; simple pendulum; small-angle approximation
fonti: Book of the galaxy, chapter “Harmonic oscillations”, sections 5.5 and “Case studies and experimental activities”; Bureau international des poids et mesures, Guide to the expression of uncertainty in measurement (JCGM 100:2008)
c-Lc: 0.85
c-Pc: 2*pi*sqrt(Lc/g)
c-n20: 20*Pc
c-r1: n20-0.12
c-r2: n20+0.09
c-r3: n20+0.18
c-mean: (r1+r2+r3)/3
c-half: (r3-r1)/2
c-Tm: mean/20
c-gm: 4*pi^2*Lc/Tm^2
c-dLc: 0.005
c-relg: dLc/Lc+2*half/mean
c-dg: relg*gm
c-adiff: abs(gm-g)
c-La: 0.4
c-Lb: 0.8
c-Lcc: 1.2
c-Ta: 2*pi*sqrt(La/g)
c-Tb: 2*pi*sqrt(Lb/g)
c-Tcc: 2*pi*sqrt(Lcc/g)
c-Ta2: Ta^2
c-Tb2: Tb^2
c-Tc2: Tcc^2
c-slope: 4*pi^2/g
c-gs: 4*pi^2/slope
c-tilt10: 10*pi/180
---
## The marker of the first expedition {#cippo}

The marker is a pile of dry stones with a metal plaque. The plaque recalls that at that point the first expedition measured the planet’s gravity with a pendulum one metre long, before assembling the electronic instruments. The gesture had a practical value: gravity decides the load that structures must bear, the power of the shuttle’s engines, even the amount of physical exercise that the crew had to do so as not to lose muscle mass. It also had a symbolic value: with a thread and a stone it is possible to measure a property of the whole planet.

This module proposes repeating the measurement with the equipment in the explorer’s rucksack. The purpose is twofold. The first is to check the value of $g$ written on the physical card of {{pianeta}}, {{g|2}} m/s². The second is to learn to say how reliable the result is, that is to estimate its uncertainty: a measurement without an uncertainty says little, because it prevents us from deciding whether the value found agrees or disagrees with the expected one.

## What is needed and how it is set up {#montaggio}

What is needed is a thin thread that stretches little, slightly longer than a metre; a compact stone, of a few hundred grams; a tape measure; a stopwatch, the one in the visor will do; a stable support from which to hang the thread. At the marker the support is already there: the plaque is fixed to a metal rod that projects from the stones, and the first expedition used it precisely for this.

The thread is tied to the rod in such a way that the point of suspension is sharp: a knot that slips or a thread that winds round the rod changes the length during the oscillations. The length $L$ of the pendulum is the distance between the point of suspension and the centre of the stone, because in the model of the simple pendulum the mass is concentrated at a point, and for a compact stone that point is its centre of mass. It is measured with the tape up to the upper edge of the stone and half of the stone’s height is added. An uncertainty of half a centimetre on the position of the centre of mass is realistic.

Before beginning it is best to check the wind. Gusts push the stone and the thread, adding forces that the model neglects; if there is wind, the measurement is made on the leeward side of the stones of the marker, or we wait for a lull.

## The procedure {#procedura}

1. The length $L$ is measured and written down with its uncertainty.
2. The stone is shifted by a small angle, less than ten degrees: with a thread of 85 cm this means moving it away from the vertical by no more than fifteen centimetres.
3. The stone is let go without pushing it and one oscillation is allowed to pass, so that the motion settles in a plane.
4. The stopwatch is started as the stone passes through the lowest point and twenty complete oscillations are counted, each from the passage through the lowest point in one direction to the next passage in the same direction.
5. The measurement is repeated at least three times, setting the stone swinging again each time.

The choice of twenty oscillations has a precise reason. Starting and stopping a stopwatch by hand involves an error of a few tenths of a second. If a single oscillation were timed, of about two seconds, that error would be ten per cent of the period. On twenty oscillations, about forty seconds, it is less than one per cent.

## The data of a measurement {#dati}

A student at the colony’s school carried out the procedure with a thread of length $L = ({{Lc|2}} \pm {{dLc|3}})\un{m}$. She obtained three times for twenty oscillations:

| Trial | Time for 20 oscillations |
|---|---|
| 1 | {{r1|2}} s |
| 2 | {{r2|2}} s |
| 3 | {{r3|2}} s |

The mean of the three times is {{mean|2}} s. The three values deviate from the mean by one or two tenths of a second, in one direction or the other: it is the effect of the reflexes of the person using the stopwatch, who at times is early and at times late. A simple, honest estimate of the uncertainty is the half-range, that is half of the difference between the greatest value and the smallest: {{half|2}} s.

The period is the mean time divided by twenty, $T = {{Tm|4}}\un{s}$. Gravity is obtained from the formula of the pendulum:

$$g = \frac{4\pi^2 L}{T^2} = {{gm|3}}\un{m/s^2}.$$

## How far we can trust it {#incertezza}

The uncertainty on $g$ comes from two sources: the length and the time. In the formula the length appears to the first power and the time squared, and for small uncertainties the relative uncertainties add up with the same exponents:

$$\frac{\Delta g}{g} = \frac{\Delta L}{L} + 2\,\frac{\Delta t}{t} = \frac{{{dLc|3}}}{{{Lc|2}}} + 2\cdot\frac{{{half|2}}}{{{mean|2}}} = {{relg|4}}.$$

The absolute uncertainty is therefore $\Delta g = {{dg|2}}\un{m/s^2}$, and the result is written

$$g = ({{gm|2}} \pm {{dg|2}})\un{m/s^2}.$$

The value on the card, {{g|2}} m/s², falls within this interval: the measurement agrees with the card within its uncertainty. The difference between the two values, {{adiff|3}} m/s² in absolute value, is smaller than the uncertainty, and so the measurement does not allow us to say that the card is wrong, or that it is right beyond the precision reached. This is the correct form of a comparison between a measurement and an expected value.

::: metodo Adding relative uncertainties
If a quantity is calculated as a product or quotient of measured quantities, each raised to a power, the relative uncertainty of the result is, to a first approximation, the sum of the relative uncertainties of the factors, each multiplied by the absolute value of its exponent. For $g = 4\pi^2 L T^{-2}$ the exponent of $L$ is 1 and that of $T$ is $-2$.
:::

## The sources of error {#errori}

Not all errors are reduced by repeating the measurement. Random errors, like those of reflexes, change sign from one trial to another and the mean reduces them. Systematic errors shift all the trials in the same direction and the mean keeps them intact. Here are the main ones of this experiment.

- **Amplitude too large.** Beyond about ten degrees the period grows with the amplitude: at ten degrees the true period is longer than that for small angles by about two parts in a thousand. A period measured too long leads us to underestimate $g$.
- **Length badly measured.** Measuring to the edge of the stone instead of to its centre underestimates $L$ by a few centimetres and so $g$ as well.
- **Elastic thread.** A thread that stretches under the weight of the stone makes the length during the oscillation greater than the one measured at rest without the stone. It is best to measure $L$ with the stone hanging.
- **Motion out of the plane.** If the stone describes an ellipse instead of an arc, the pendulum becomes conical and the period changes. This is recognised by looking at the thread from above.
- **Wrong count.** Counting “one” at the first passage, instead of “zero”, makes us measure nineteen oscillations believing that there are twenty, an error of five per cent.

## A variant: changing the length {#variante}

A single length gives a single value of $g$. A more robust method measures the period for several lengths and studies how it varies. From the formula of the pendulum, squaring,

$$T^2 = \frac{4\pi^2}{g}\,L ,$$

so the square of the period is proportional to the length. In a graph with $L$ on the horizontal axis and $T^2$ on the vertical axis the points must line up along a straight line through the origin, with slope $4\pi^2/g$. On {{pianeta}} we expect:

| Length | Expected period | Square of the period |
|---|---|---|
| {{La|1}} m | {{Ta|3}} s | {{Ta2|3}} s² |
| {{Lb|1}} m | {{Tb|3}} s | {{Tb2|3}} s² |
| {{Lcc|1}} m | {{Tcc|3}} s | {{Tc2|3}} s² |

The expected slope is {{slope|3}} s²/m, and from it $g = 4\pi^2/\text{slope} = {{gs|2}}\un{m/s^2}$. The method has two advantages. A constant systematic error on the length, such as having always measured to the edge of the stone, shifts all the points horizontally by the same amount: the line is translated and its slope stays the same. Moreover an anomalous point, due for example to a wrong count, stands out because it falls off the line.

::: nota Why the square
Plotting $T$ as a function of $L$ would give a curve, a square root, on which it is difficult to judge by eye whether the points follow the expected law. When the period is squared the relation becomes linear, and a straight line is easily recognised and measured. Transforming the variables to obtain a straight line is a technique used in all the experimental sciences.
:::

## Check questions {#controllo}

::: esercizio Twenty or ten [base]
Why is it best to time twenty oscillations instead of just one?
>>> soluzione
Because the error of the reflexes, a few tenths of a second, is the same whatever the duration measured: on twenty oscillations it weighs twenty times less on the period. Repeating many times the measurement of a single oscillation would help less, because every trial would contain the whole error of starting and stopping.
:::

::: esercizio The edge of the stone [medio]
A classmate measures the length to the upper edge of the stone, three centimetres above its centre. Will the value of $g$ obtained be higher or lower than the true one? And would the method of the straight line save it?
>>> soluzione
Lower: with $L$ underestimated, $g = 4\pi^2 L/T^2$ turns out underestimated by about three parts in 85, that is by 3.5%. With the method of the straight line the constant error on $L$ translates the points without changing the slope, so the value of $g$ obtained from the slope stays correct.
:::
