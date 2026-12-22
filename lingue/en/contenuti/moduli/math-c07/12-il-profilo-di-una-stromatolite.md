---
id: m12
titolo: The profile of a stromatolite
sottotitolo: [sottotitolo] Nine measurements of the profile of a dome built by micro-organisms along the shore; a parabola and a half ellipse pass through the same three points, the deviations say which of the two describes the shape, and the equation of the ellipse checks the measurements one by one
tipo: dati
livello: applica
minuti: 35
luogo: raro:stromatoliti
concetti: ellipse, foci and semi-axes; parabola, focus and directrix; eccentricity; geometric locus; Cartesian coordinates
fonti: [fonti] Matematica di base, course book, chapter “Geometria analitica”, paragraphs “Parabola: equidistanza da punto e retta” and “Ellisse: somma di distanze costante”, with the sub-paragraph “Leggere semiassi e fuochi”; the data are invented, rounded to the centimetre
---
## [tit] The domes on the shore {#cupole}

The Crustae Velul are thirty-four layered domes, up to 1.8 metres high, along the shore and partly submerged. They are built by mats of photosynthetic micro-organisms, which grow towards the light, trap grains of sediment and make carbonate precipitate, one thin layer on top of another. On Earth the oldest stromatolites are about 3.4 billion years old and are among the first traces of life; the cyanobacteria that build them release oxygen, and similar organisms filled the Earth’s atmosphere with oxygen about 2.4 billion years ago.

Saverio Lambertini, the botanist of the outpost of {{colonia}}, wants to compare the shape of the domes with that of stromatolites from other places, and asks Fulvio Gherardesca to measure the profile of a dome that stands out of the water. Fulvio stretches a horizontal string above the dome, from one side of the base to the other, and with a graduated staff he measures the height of the surface every 30 centimetres.

## The data {#dati}

The origin is the centre of the base, the $x$ axis is horizontal along the string, the $y$ axis vertical. The base is 2.4 metres wide and the dome is 1.25 metres high.

| $x$ (m) | −1.2 | −0.9 | −0.6 | −0.3 | 0 | 0.3 | 0.6 | 0.9 | 1.2 |
|---|---|---|---|---|---|---|---|---|---|
| $y$ (m) | 0 | 0.83 | 1.09 | 1.20 | 1.25 | 1.22 | 1.07 | 0.81 | 0 |

The profile is almost symmetric, with small differences between the two sides due to the irregularities of growth and to the errors in reading the staff, about one centimetre.

## [tit] Two models for three points {#modelli}

Saverio proposes two shapes: a parabola with its vertex at the top, and a half ellipse with its centre at the centre of the base. Both can be made to pass through the three simplest points: the top $(0;1.25)$ and the two ends of the base $(\pm1.2;0)$.

The parabola with vertex $(0;1.25)$ and vertical axis has equation $y=1.25-kx^2$; passing through $(1.2;0)$ requires $1.44k=1.25$, so
$$y=1.25\left(1-\frac{x^2}{1.44}\right).$$

The half ellipse with centre at the origin, horizontal semi-axis $a=1.2$ and vertical semi-axis $b=1.25$ has equation $x^2/1.44+y^2/1.5625=1$, with $y\ge0$, that is
$$y=1.25\sqrt{1-\frac{x^2}{1.44}}.$$
The two curves coincide at the three points chosen and differ at the others.

## [tit] The deviations {#scarti}

For every measurement Fulvio works out the difference between the value measured and the one predicted by the two models. With the parabola the deviations are, from left to right at the interior points, about $+0.28$, $+0.15$, $+0.03$, $+0.05$, $+0.13$ and $+0.26$ metres: all positive, and large near the edges. The dome is “fuller” than the parabola: at the sides it rises faster. With the half ellipse the deviations are $+0.003$, $+0.007$, $-0.01$, $+0.01$, $-0.013$ and $-0.017$ metres: small, of the order of the reading error, and of alternating sign.

The difference between the two shapes is visible even without calculations. A parabola, at the edges, comes down with a finite gradient; a half ellipse comes down vertically, because at the ends of the axis lying on the base the tangent is perpendicular to that axis. The measured dome has almost vertical sides near the base: a hint of the elliptical shape, which the deviations confirm.

## [tit] The equation as a check {#controllo-misure}

Fulvio uses the equation of the ellipse for a different check: for every point measured he works out $x^2/1.44+y^2/1.5625$, which for a point exactly on the ellipse must equal 1. He obtains values between 0.98 and 1.02. The point $(0.6;1.09)$, for example, gives $0.25+0.76\approx1.01$. The discrepancies of a few hundredths correspond to errors of one centimetre in the heights, consistent with the precision of the staff.

The check with the equation is more convenient than the comparison of the heights when the points have been measured at irregular positions: it is enough to substitute the coordinates, without calculating the curve at every abscissa. It is the method of membership of a locus, used in class for the circle, applied to real measurements.

## [tit] One number to sum up the deviations {#rms}

To compare the models with a single number, Fulvio works out the root mean square deviation: he squares the six deviations of the interior points, takes their mean and extracts its root. The squares remove the sign, so positive and negative deviations add up without cancelling. For the parabola the sum of the squares is about 0.19 square metres, the mean about 0.032 and the root about 0.18 metres. For the half ellipse the sum is about 0.0007, the mean about 0.00012 and the root about 0.011 metres.

The root mean square deviation of the half ellipse, about one centimetre, coincides with the reading error of the staff: the model explains the measurements up to the limit of their precision, and a more complicated model would add little. That of the parabola, almost twenty centimetres, exceeds the error of measurement by more than an order of magnitude, and points to a defect in the shape. Saverio adopts this criterion for all the domes: a model is acceptable when its root mean square deviation is of the same order as the precision of the instruments.

## [tit] Semi-axes, foci, eccentricity {#parametri}

In this ellipse the vertical semi-axis, 1.25 metres, is longer than the horizontal one, 1.2: the major axis is vertical, and the foci lie on the $y$ axis. The distance of the foci from the centre is $c=\sqrt{b^2-a^2}=\sqrt{1.5625-1.44}=0.35$ metres, and the eccentricity is $e=c/b=0.28$: a slightly elongated ellipse, close to a circle. Saverio notes the value in order to compare it with the other domes. An eccentricity that grows with the height of the domes, if he finds it, will indicate that the taller stromatolites grow above all upwards, towards the light.

## What the data say {#bilancio}

Two models that pass through the same points are told apart at the other points, through the deviations: deviations all of the same sign indicate the wrong shape, small and alternating deviations the right shape. The profile of the dome is a half ellipse, with almost vertical sides at the base. The equation of the ellipse becomes a check on the measurements, point by point, and the root mean square deviation sums up the deviations in one number to be compared with the precision of the instruments. Semi-axes and eccentricity sum up the shape in two numbers, which Saverio will compare with those of the other thirty-three domes.

## Check questions {#controllo}

::: esercizio [blocco] One more point [medio]
A later measurement gives the point $(1.1;0.52)$. Work out $x^2/1.44+y^2/1.5625$ and judge whether the point is compatible with the ellipse.
>>> soluzione
$1.21/1.44\approx0.840$ and $0.2704/1.5625\approx0.173$: the sum is about 1.013, within the discrepancies of the other measurements. The point is compatible.
:::

::: esercizio [blocco] The parabola at the edges [medio]
What height does the parabola predict at $x=1.1$? And the ellipse? Which model is closer to the measurement of the previous point?
>>> soluzione
The parabola gives $1.25(1-1.21/1.44)\approx0.20$ m, the ellipse $1.25\sqrt{1-0.840}\approx0.50$ m. The measurement, 0.52 m, is much closer to the ellipse.
:::

::: esercizio [blocco] A taller dome [medio]
A dome with a base 2.4 m wide and a height of 1.8 m has a half-ellipse profile. Find foci and eccentricity.
>>> soluzione
$a=1.2$ and $b=1.8$, with the major axis vertical. $c=\sqrt{3.24-1.44}=\sqrt{1.8}\approx1.34$ m, and $e=c/b\approx0.75$: an ellipse much more elongated than the first.
:::

::: esercizio [blocco] A root mean square deviation [medio]
A model leaves six deviations of $0.02$, $-0.01$, $0.01$, $-0.02$, $0.01$ and $-0.01$ metres. Work out the root mean square deviation and compare it with the reading error of one centimetre.
>>> soluzione
The sum of the squares is $(4+1+1+4+1+1)\cdot10^{-4}=12\cdot10^{-4}$, the mean $2\cdot10^{-4}$, the root about $0.014$ metres. The deviation, about one and a half centimetres, is of the same order as the reading error: the model is acceptable.
:::
