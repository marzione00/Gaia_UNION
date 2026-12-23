---
id: m04
titolo: The jet of the spring
sottotitolo: A photograph of the jet of water that comes out of a crack in the rock, a grid of stakes and the velocity and angle of the water obtained from a straight line
tipo: esperimento
livello: applica
minuti: 40
luogo: raro:sorgente
concetti: parabolic motion; equation of the trajectory; launch angle and maximum range; maximum height; range of a projectile; uncertainty and sensitivity of the range; independence of horizontal and vertical motions
fonti: Book of the galaxy, chapter “Trajectories and projectiles”, paragraphs “Projectile motion: two motions that happen together” and “Measurement, uncertainty and validity of the model”; the measurements are invented
c-tt: 0.7009
c-kk: 0.17380
c-th: atan(tt)*180/pi
c-vv: sqrt(g/(2*kk*cos(atan(tt))^2))
c-xr: tt/kk
c-xh: tt/(2*kk)
c-hh: tt^2/(4*kk)
c-ve: sqrt(9.81/(2*kk*cos(atan(tt))^2))
---
## A spurting crack {#fessura}

At the foot of a rock face, upstream of the floodplain, a spring pushes water out of an inclined crack in a constant jet, which draws a shining arc in the air and falls into a pool. The inhabitants of the nearby village have known it for generations, and Tavi says that the jet never changes, either in summer or in winter. Matteo Rinaldi wants to know at what velocity and at what inclination the water comes out, because he is designing a channel to carry part of it to the greenhouses, and the velocity of the water at the mouth tells how much pressure there is in the rock.

The crack is inaccessible, and a flow meter cannot be put into the mouth. The experiment therefore uses the trajectory itself: if the jet is a parabola, its shape contains the velocity and the angle of exit.

## The method {#metodo}

Every drop of the jet behaves like a small projectile launched from the mouth of the crack. They all start with the same velocity and the same inclination, and a steady jet shows the whole trajectory at every instant. To measure it, the pupils plant beside the jet a row of vertical stakes, at horizontal intervals of half a metre starting from the mouth, with marks every centimetre. A photograph taken perpendicularly to the plane of the jet, with a camera on a tripod, makes it possible to read for every stake the height of the jet above the mouth.

It is best to write the equation of the trajectory in a form that lends itself to the analysis. With the origin at the mouth, $y = x\tan\theta - k\,x^2$, where $k = g/(2v_0^2\cos^2\theta)$. Dividing by $x$,

$$ \frac{y}{x} = \tan\theta - k\,x . $$

The ratio $y/x$ depends linearly on $x$. A graph of $y/x$ as a function of $x$ must give a straight line, whose intercept is the tangent of the angle of exit and whose slope, changed in sign, is $k$. It is a linearisation, like the one that turns the fall of a stone into a straight line by plotting the distance as a function of the square of the time.

## The measurements {#misure}

| $x$ (m) | 0.5 | 1.0 | 1.5 | 2.0 | 2.5 | 3.0 | 3.5 |
|---|---|---|---|---|---|---|---|
| $y$ (m) | 0.31 | 0.52 | 0.66 | 0.71 | 0.66 | 0.54 | 0.33 |
| $y/x$ | 0.620 | 0.520 | 0.440 | 0.355 | 0.264 | 0.180 | 0.094 |

The height is read with an uncertainty of about one centimetre, due to the thickness of the jet and to the spray that surrounds it.

## The analysis {#analisi}

The points of the graph of $y/x$ as a function of $x$ lie on a straight line with great precision. The least-squares line has an intercept of about 0.701 and a slope of about $-0.1738$ per metre. The residuals are all of a few thousandths, without a trend: the jet is a parabola, within the uncertainty of the reading.

The intercept gives the angle of exit: $\tan\theta \approx 0.701$, that is $\theta \approx {{th|1}}$ degrees. The slope, with the angle, gives the velocity of exit:

$$ v_0 = \sqrt{\frac{g}{2k\cos^2\theta}} \approx {{vv|2}}\ \mathrm{m/s} . $$

The parabola also predicts other quantities, which can be compared with the observations. The vertex is at $x = \tan\theta/(2k) \approx {{xh|2}}$ m from the mouth, at a height of about {{hh|2}} m; the jet returns to the level of the mouth at about {{xr|2}} m. The measurements at the stakes confirm the vertex beside the fourth stake, and the pool, dug by the water in the rock, is exactly four metres from the mouth, a little below its level.

## The uncertainties {#incertezze}

The angle is well determined: the intercept has an uncertainty of about half a hundredth, which corresponds to less than half a degree. The velocity is more delicate. It depends on the slope of the line, known to within a few per cent, through a square root, which halves the relative error, and on the local gravity, known much better. The team estimates an uncertainty on the velocity of about a tenth of a metre per second.

Two systematic errors have to be checked. If the camera is not perpendicular to the plane of the jet, the horizontal distances appear shortened, and the parabola seems narrower: the velocity would turn out to be underestimated. The pupils check this by photographing a rigid metre rule resting horizontally in the plane of the jet. The second error comes from the air: a compact jet of water, at six metres per second, is braked little over four metres of flight, but the fine spray, which breaks away from its edges, slows down and falls earlier. The pupils therefore read the centre of the jet, and ignore the spray.

## An independent check {#controllo-portata}

A velocity obtained by a single method remains suspect, and Matteo proposes a second, completely different one. A boy holds a graduated bucket under the jet, near the mouth, for exactly ten seconds, and measures the volume of water collected: four litres, that is a flow rate of 0.40 litres per second. With a caliper they then measure the thickness of the jet just outside the mouth, where it is still a compact cylinder: about nine millimetres. The cross-section of the jet is therefore about $\pi \times 0.0045^2 \approx 6.4 \times 10^{-5}$ square metres.

If all the water crosses that section at the same velocity, the velocity is the flow rate divided by the section: about $0.40 \times 10^{-3}/6.4 \times 10^{-5} \approx 6.3$ metres per second. The value agrees with the one obtained from the parabola to within five per cent, a difference compatible with the uncertainties of the two methods: the thickness of the jet, which enters squared, is difficult to measure precisely, and the velocity inside the jet is a little higher at the centre than at the edges. Two independent methods, one kinematic and one based on the conservation of the quantity of water, give the same result: the team can trust the number.

## What Matteo learns from it {#matteo}

A velocity of exit of about six metres per second corresponds, for the water, to the velocity it would have after falling freely from about two metres. In terms of pressure, it is as if in the rock the water were pushed by a column of water a couple of metres high above the mouth. For Matteo it is good news: a channel that starts a little below the mouth can carry the water to the greenhouses by gravity, without pumps, if its slope is sufficient. The design of the channel thus passes through a photograph and a straight line.

Tavi observes that on Earth a jet with the same velocity and the same angle would be narrower, because the stronger gravity would bend it more. The team works it out: with the same slope of the line, the velocity obtained using the Earth’s gravity would be about {{ve|2}} m/s. The same photograph, interpreted with the wrong gravity, would give a velocity wrong by about eight per cent.

## Check questions {#controllo}

::: esercizio Another jet [medio]
A second jet of the same spring gives a graph of $y/x$ with intercept 0.364 and slope $-0.120$ per metre. Work out the angle and the velocity of exit on {{pianeta}}.
>>> soluzione
$\theta = \arctan 0.364 \approx 20^\circ$. Then $v_0 = \sqrt{{{g|2}}/(2 \times 0.120 \times \cos^2 20^\circ)} \approx \sqrt{{{g|2}}/0.212} \approx 6.3$ m/s.
:::

::: esercizio The crooked photograph [base]
If the camera were tilted so that the horizontal distances appear reduced by 5 per cent, would the velocity obtained be too large or too small? Would the heights measured change?
>>> soluzione
The parabola would seem narrower, with a larger apparent coefficient $k$, and the velocity obtained would be too small. The heights, measured on the vertical stakes, would remain correct.
:::
