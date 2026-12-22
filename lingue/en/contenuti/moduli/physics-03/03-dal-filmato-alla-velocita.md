---
id: m03
titolo: From the film to the velocity
sottotitolo: Sampling a motion, calculating finite differences, taming the noise with the least-squares line and arriving at the derivative as a limit
tipo: capitolo
livello: approfondisci
minuti: 55
luogo: sito:avamposto
concetti: sampling and finite differences; noise and numerical derivative; least-squares line for the position law; instantaneous velocity; limit and derivative; average velocity; position-time graph and slope
fonti: Book of the galaxy, chapter “Uniform straight-line motion”, paragraphs “From film to data: sampling, finite differences and noise”, “Sequences, sums and the idea of limit” and “Finite differences and derivatives”; the film of the jellyfish is invented
c-sv: sqrt(2)*0.01*30
c-sw: sqrt(2)*0.01/1
c-sq: 0.01*sqrt(12/(31*(31^2-1)))*30
---
## A jellyfish in front of the fence {#medusa}

At the inhabited outpost nearest to the colony, the enclosure of the greenhouses is a fence of stakes planted every two metres. On days of constant wind, the floating jellyfish of the planet drift slowly past it, transparent bags full of light gas that let themselves be carried by the air half a metre above the ground. Noah Brandt films one with the camera fixed on a tripod, perpendicular to the fence, at thirty frames a second. He wants to know how fast the jellyfish goes, and whether it really goes at constant velocity, as it seems to the eye.

The problem seems trivial, and it is far from it. The film gives positions at separate instants, each with a small reading error. To pass from positions to velocity differences have to be taken, and differences amplify errors. This chapter shows how to handle the problem, and how the same operation, taken to the limit, defines instantaneous velocity.

## Sampling {#campionare}

A film at thirty frames a second records the position of the jellyfish at intervals of $\Delta t = 1/30$ s, about 33 milliseconds. It is a sampling: the continuous motion is replaced by a succession of positions $x_0, x_1, x_2, \dots$ at the instants $t_0, t_1, t_2, \dots$, separated by the same interval. Between one frame and the next we do not know what happens; if the jellyfish made a rapid zigzag in less than 33 milliseconds, the film would not see it.

The practical rule is that the sampling must be dense enough to follow the most rapid variations of interest. For a jellyfish that moves a metre and a half a second, thirty positions a second are a great many; for the wingbeat of an insect they would be too few. Noah, to begin with, uses one frame in six, that is one position every 0.2 seconds.

## Finite differences {#differenze}

With the stakes of the fence as a scale, Noah reads the positions of the centre of the bag:

| $t$ (s) | 0.0 | 0.2 | 0.4 | 0.6 | 0.8 | 1.0 |
|---|---|---|---|---|---|---|
| $x$ (m) | 0.00 | 0.31 | 0.59 | 0.91 | 1.19 | 1.52 |

The average velocity in each interval is the ratio between the difference of two successive positions and the time interval, a finite difference:

$$ v_{i} \approx \frac{x_{i+1} - x_i}{\Delta t} . $$

The five values are 1.55; 1.40; 1.60; 1.40 and 1.65 m/s. They oscillate around a value of about a metre and a half per second, with deviations of almost a tenth. Does the jellyfish really accelerate and brake, or do the oscillations come from the reading errors?

A second formula, the central difference, uses the two points on either side of the one of interest:

$$ v_{i} \approx \frac{x_{i+1} - x_{i-1}}{2\,\Delta t} . $$

It is more accurate when the velocity changes, because the point at which the velocity is estimated is exactly half-way along the interval used. With Noah’s data it gives 1.48; 1.50; 1.50 and 1.53 m/s, values much more regular than the previous ones.

## Noise grows with division {#rumore}

Noah estimates that he reads every position with an uncertainty of about one centimetre: the bag has a blurred edge and the scale of the stakes is far away. One centimetre in a metre and a half seems little. In the difference of two positions, however, the two independent uncertainties combine in quadrature, and the difference has an uncertainty of $\sqrt 2$ centimetres. Dividing by the time interval, the uncertainty on the velocity is

$$ \sigma_v = \frac{\sqrt 2\,\sigma_x}{\Delta t} . $$

With $\Delta t = 0.2$ s we obtain about 0.07 m/s: the oscillations of the table are of precisely this order, and are explained by the reading errors. With all the frames, that is with $\Delta t = 1/30$ s, the uncertainty on the velocity would rise to about {{sv|2}} m/s, more than a quarter of the velocity to be measured: the differences between successive frames would be almost nothing but noise. With $\Delta t = 1$ s it would fall to about {{sw|3}} m/s.

The lesson is a general one. The numerical derivative, that is the estimate of a velocity from differences of positions, amplifies the noise the more, the smaller the interval. Widening the interval reduces the noise and loses detail: if the jellyfish really changed velocity in a tenth of a second, an interval of one second would hide it. The choice of $\Delta t$ is a compromise between noise and resolution in time, and depends on what we want to see.

## The least-squares line {#minimi-quadrati}

If we know, or suppose, that the motion is uniform, there is a better method than differences: we look for the straight line $x = x_0 + vt$ that passes closest to all the points together. The usual criterion chooses the line that makes smallest the sum of the squares of the vertical distances between the points and the line, that is of the residuals. It is the method of least squares, introduced by Legendre in 1805 and justified by Gauss a few years later.

For a straight line, the slope that minimises the sum of the squares is calculated with a closed formula:

$$ v = \frac{\sum_i (t_i - \bar t)(x_i - \bar x)}{\sum_i (t_i - \bar t)^2} , $$

where $\bar t$ and $\bar x$ are the means of the times and of the positions. With Noah’s six points, $\bar t = 0.5$ s and $\bar x \approx 0.753$ m; the numerator is about 1.056 m·s and the denominator 0.70 s², and the slope is about 1.51 m/s. The intercept is $\bar x - v\,\bar t \approx -0.001$ m, practically zero. The residuals are all of a few millimetres or a centimetre, consistent with the reading uncertainty.

The advantage of the line is that it uses all the points. With $N$ equally spaced points and equal uncertainties $\sigma_x$, the uncertainty of the slope is

$$ \sigma_v = \frac{\sigma_x}{\Delta t}\sqrt{\frac{12}{N\,(N^2 - 1)}} , $$

which decreases rapidly with the number of points. With all 31 frames of the first second and one centimetre of uncertainty each, the uncertainty of the velocity is about {{sq|4}} m/s, more than twice as good as the difference between the first and the last point, and seventy times better than the difference between two successive frames. The least-squares line has a price, however: it presupposes the model. If the jellyfish were accelerating, the line would give an average velocity, and the residuals would show a systematic, arc-shaped trend, instead of oscillating at random around zero. Looking at the residuals is the way to check the model.

## The velocity at an instant {#istantanea}

So far the velocity has always been an average velocity over an interval. What does the velocity of the jellyfish at a precise instant mean? For a uniform motion the question is easy, because the average velocity is the same in every interval. For a motion that changes, the answer requires a new idea.

Consider an object that starts from rest and accelerates, with equation of motion $x = 0.5\,t^2$, in metres and seconds. We want its velocity at the instant $t = 1$ s. The average velocity between 1 and 2 seconds is $(2 - 0.5)/1 = 1.5$ m/s. Between 1 and 1.1 seconds it is $(0.605 - 0.5)/0.1 = 1.05$ m/s. Between 1 and 1.01 seconds it is about 1.005 m/s. As the interval is narrowed, the average velocities come closer and closer to 1 m/s, and the difference is reduced in proportion to the interval. The value to which they tend is called the limit, and defines the instantaneous velocity:

$$ v(t) = \lim_{\Delta t \to 0} \frac{x(t + \Delta t) - x(t)}{\Delta t} = \frac{dx}{dt} . $$

The operation is called the derivative of the position with respect to time. Geometrically, the average velocity between two instants is the slope of the chord that joins two points of the position-time graph; when the two points come together, the chord tends to the tangent to the graph, and the instantaneous velocity is the slope of the tangent. For a uniform motion the graph is already a straight line, every chord coincides with the line itself, and the instantaneous velocity is equal to the average velocity in every interval. The Book of the galaxy develops the idea in the paragraphs on the [limit](unit:physics-03#s-0-26) and on [finite differences and derivatives](unit:physics-03#s-0-27).

## The limit and the film {#limite-filmato}

There is an evident tension between the mathematical definition and the measurement. The derivative asks for an interval that tends to zero; the film offers at most thirty positions a second, and the section on noise showed that the smallest intervals give the worst estimates. In practice the instantaneous velocity is always estimated with a finite interval, small enough to follow the variations of the motion and large enough to contain the noise, or else a model is fitted to the data and its derivative is calculated. The limit remains the definition, the concept towards which the estimates converge when the measurements improve.

## What Noah learned {#imparato}

With all the frames of the first second and the least-squares line, the jellyfish turns out to move at about 1.51 m/s, with an uncertainty of a few millimetres per second, and the residuals oscillate at random around zero, without systematic trends. Within the precision of the film, the motion is uniform. The wind at the station, at the same moment, was blowing at about 1.6 m/s. The jellyfish goes a little more slowly than the air that carries it, and the difference is a question for the biologists.

## Check questions {#controllo}

::: esercizio Central differences [medio]
Work out with the central difference the velocity of the jellyfish at the instants 0.2 s and 0.8 s, with the data of the table.
>>> soluzione
A 0.2 s: $(0.59 - 0.00)/0.4 \approx 1.48$ m/s. A 0.8 s: $(1.52 - 0.91)/0.4 \approx 1.53$ m/s.
:::

::: esercizio The limit of another law [avanzato]
For the equation of motion $x = 2t^2$, work out the average velocities between $t = 3$ s and $t = 3 + \Delta t$ for $\Delta t = 1$; 0.1; 0.01 s, and indicate their limit.
>>> soluzione
The average velocity is $[2(3 + \Delta t)^2 - 18]/\Delta t = 12 + 2\Delta t$: 14, 12.2 and 12.02 m/s. The limit is 12 m/s, that is the derivative $4t$ calculated at $t = 3$ s.
:::
