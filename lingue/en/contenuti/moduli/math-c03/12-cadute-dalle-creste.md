---
id: m12
titolo: Falls from the ridges
sottotitolo: [sottotitolo] Five spheres dropped from the crests of the Arenae Ulton produce a table of times and heights; the square root of the height turns it into a straight line, and the slope of the line gives back the planet’s gravitational acceleration with its uncertainty
tipo: dati
livello: applica
minuti: 35
luogo: raro:barcane
concetti: scaling laws; square root and nth root; approximation and significant figures; estimating and comparing radicals
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraphs “From the exact form to a measurement” and “Estimating and comparing radicals”; the data are invented, calculated with the planet’s gravity and rounded as a video timer would do
c-t84: sqrt(2*8.4/g)
---
## [tit] The barchans {#barcane}

The Arenae Ulton are five crescent-shaped dunes, from 2.6 to 8.4 metres high, with their horns pointing south: the prevailing wind blows from the north. The side exposed to the wind rises gently; the opposite one, the slip face, is steep, close to the angle of repose of sand, about 33 degrees. Small dunes advance faster than large ones, because to move forward by one metre a tall dune has to shift more sand.

Elena Castagnola’s class uses the dunes as natural drop towers. From the crest of each, Nora Buscaglia drops a steel sphere along the vertical of the slip face, and a high-speed camera, set up at a distance, records the instant of release and that of impact. The difference in height between the crest and the point of arrival, measured with Tiziano Ravizza’s rangefinder, coincides with the height of the dune. With air as thin as this planet’s, the drag on a steel sphere falling for a few metres is negligible.

## The data {#dati}

The table gives the height $h$ of each dune, with an uncertainty of about 5 cm, and the fall time $t$, read from the frames with an uncertainty of about 5 thousandths of a second.

| dune | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $h$ (m) | 2.6 | 3.9 | 5.2 | 6.8 | 8.4 |
| $t$ (s) | 0.76 | 0.92 | 1.07 | 1.22 | 1.36 |

Elena’s first question concerns the form of the relation. The highest dune is about 3.2 times the lowest, while the fall time grows only by a factor of 1.79. If the time were proportional to the height, the two ratios would coincide. The square root of 3.23, on the other hand, is 1.80, almost exactly the ratio of the times: the data suggest that $t$ is proportional to $\sqrt h$.

## [tit] Straightening the curve {#retta}

On a graph with $h$ on the horizontal axis and $t$ on the vertical one the five points lie on a curve that bends downwards, like the graph of the square root. Recognising a curve by eye is hard; recognising a straight line is easy. Nora therefore works out a new column, $\sqrt h$:

| $\sqrt h$ ($\sqrt{\text{m}}$) | 1.61 | 1.97 | 2.28 | 2.61 | 2.90 |
|---|---|---|---|---|---|
| $t$ (s) | 0.76 | 0.92 | 1.07 | 1.22 | 1.36 |

With $\sqrt h$ on the horizontal axis the points line up on a straight line which, when extended, passes very close to the origin. The model of free fall predicts exactly this: from $h=\tfrac12gt^2$ we obtain
$$t=\sqrt{\frac{2h}{g}}=\sqrt{\frac2g}\cdot\sqrt h,$$
a direct proportionality between $t$ and $\sqrt h$, with coefficient $k=\sqrt{2/g}$. The slope of the line therefore contains the gravitational acceleration: $g=2/k^2$.

The change of variable is a general technique. When we suspect that a quantity depends on a power of another, we build the column of that power and check whether the points line up. An equivalent way, in this case, is to square the times: $t^2$ is proportional to $h$, with coefficient $2/g$.

## [tit] From the slope to gravity {#gravita}

To estimate the slope of the line through the origin that best fits the five points, Nora uses the method of least squares, which gives
$$k=\frac{\sum t_i\sqrt{h_i}}{\sum h_i}\approx\frac{12.61}{26.9}\approx0.4686\ \text{s}/\sqrt{\text{m}}.$$
It follows that $g=2/k^2\approx9.11\ \text{m/s}^2$. The accepted value for the planet is {{g|2}} m/s². Working out $g=2h/t^2$ dune by dune we obtain instead five different values: 9.00, 9.22, 9.08, 9.14 and 9.08, with mean 9.10.

The width of the scatter is explained by the propagation of the uncertainties. In the formula $g=2h/t^2$ the relative error on the height passes through as it is, while the one on the time doubles, because the time appears squared. For the lowest dune, 5 cm in 2.6 m make almost 2%, and 5 thousandths in 0.76 seconds make 0.7%, which doubled becomes 1.3%: in total, in the worst case, more than 3%. For the highest dune the same absolute errors weigh far less, about 0.6% on the height and 0.7% on the doubled time, and the overall uncertainty falls to about 1.3%. The longest falls are the most reliable, and a careful analysis should give them more weight.

It is the reverse of the rule met with the horizon: taking a root halves the relative error, squaring doubles it. Whoever designs an experiment chooses, when possible, to measure the quantity that appears under the root and to derive the one that appears squared.

## [tit] Repeating the measurements {#ripetere}

Elena suggests an improvement that uses a root once again. If Nora repeats the fall from the same dune $n$ times and takes the mean of the times, the random error of the mean decreases as $1/\sqrt n$: with four repetitions it is halved, with a hundred it is reduced to a tenth. The law holds for independent random errors, such as the small uncertainties in recognising the frame of the impact, and leaves systematic errors unchanged, such as a camera with a badly calibrated frame rate. To reduce the uncertainty on $g$ by a factor of ten a hundred falls per dune would therefore be needed: the square root makes the improvement slow and costly, and explains why experimenters first try to remove the causes of error and only afterwards to multiply the measurements.

## [tit] A comparison with the Earth {#terra}

On Earth, with $g\approx9.81$ m/s², the same sphere would take a time shorter by a factor $\sqrt{9.12/9.81}\approx0.964$. From the highest dune the time would go from about {{t84|2}} s to about 1.31 s. A difference of five hundredths of a second is at the limit of a hand-held stopwatch and well above the resolution of the camera: the measurement on the dunes is enough to tell this planet from the Earth, while a measurement with a hand-held stopwatch would fall short.

The sand adds a warning. The slip face is inclined at about 33 degrees, and a sphere that touched the slope during its fall would lose speed. For this reason Nora releases the spheres from a pole that sticks out one metre beyond the crest, and checks on the frames that the trajectory is clear all the way to the impact at the base.

## What the data say {#bilancio}

The data, by themselves, show a curved relation. The square root straightens it, the physical model explains why, and the slope provides an estimate of $g$ that differs from the accepted value by less than 0.2%. The analysis of the errors shows which measurements deserve more confidence, and suggests how to improve the experiment: higher falls, or more repetitions from the same dune.

## Check questions {#controllo}

::: esercizio [blocco] The form of the relation [medio]
If a sixth dune were 10.4 m high, four times the lowest, what fall time would you predict? Answer without using the value of $g$.
>>> soluzione
Since $t$ is proportional to $\sqrt h$, making the height four times as great doubles the time: about $2\cdot0.76\approx1.52$ s. Anyone who answers about 3 s treats the time as proportional to the height.
:::

::: esercizio [blocco] The propagation of the error [medio]
If the fall time is measured with a relative error of 1% and the height with a negligible error, what relative error does the estimate of $g$ have? And the estimate of the time, if we calculated $t$ from known $h$ and $g$, with a 1% error on $h$?
>>> soluzione
In the formula $g=2h/t^2$ the relative error on the time doubles: about 2%. In the inverse calculation $t=\sqrt{2h/g}$ the error on the height is halved: about 0.5%. The two situations are symmetric, and the exponent decides whether the error grows or shrinks.
:::

::: esercizio [blocco] Another representation [medio]
Explain why the graph of $t^2$ as a function of $h$ should be a straight line through the origin, and work out its expected slope with the planet’s gravity.
>>> soluzione
From $h=\tfrac12gt^2$ it follows that $t^2=(2/g)\,h$, a direct proportionality between $t^2$ and $h$. The expected slope is $2/g\approx2/9.12\approx0.219\ \text{s}^2/\text{m}$. With the data in the table the points $(h,t^2)$ line up with a slope close to this value.
:::
