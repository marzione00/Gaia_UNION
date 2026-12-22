---
id: m03
titolo: From measurements to the model
sottotitolo: Propagation of uncertainties, linearisation and the least-squares line with the stones dropped from the monolith
tipo: capitolo
livello: approfondisci
minuti: 50
luogo: raro:inselberg
concetti: propagation of uncertainties; relative uncertainty; linearisation and least-squares line; power laws and logarithmic graphs; random errors and systematic errors; compatibility between measurements
fonti: JCGM 100:2008, Guide to the expression of uncertainty in measurement (GUM); A.-M. Legendre, Nouvelles méthodes pour la détermination des orbites des comètes (1805), appendix on the method of least squares; C. F. Gauss, Theoria motus corporum coelestium (1809); Book of the galaxy, chapter “Measurements, units and uncertainty”, paragraph “From data to the model”
c-t1: 1.115
c-t2: 1.569
c-t3: 2.217
c-t4: 3.128
c-t5: 4.424
c-y1: sqrt(5)
c-y2: sqrt(10)
c-y3: sqrt(20)
c-y4: sqrt(40)
c-y5: sqrt(80)
c-g1: 2*5/t1^2
c-g2: 2*10/t2^2
c-g3: 2*20/t3^2
c-g4: 2*40/t4^2
c-g5: 2*80/t5^2
c-mx: (t1+t2+t3+t4+t5)/5
c-my: (y1+y2+y3+y4+y5)/5
c-sxx: (t1-mx)^2+(t2-mx)^2+(t3-mx)^2+(t4-mx)^2+(t5-mx)^2
c-sxy: (t1-mx)*(y1-my)+(t2-mx)*(y2-my)+(t3-mx)*(y3-my)+(t4-mx)*(y4-my)+(t5-mx)*(y5-my)
c-bb: sxy/sxx
c-aa: my-bb*mx
c-gf: 2*bb^2
c-dl: -aa/bb
c-rs: (y1-aa-bb*t1)^2+(y2-aa-bb*t2)^2+(y3-aa-bb*t3)^2+(y4-aa-bb*t4)^2+(y5-aa-bb*t5)^2
c-sr: sqrt(rs/3)
c-ub: sr/sqrt(sxx)
c-ugf: 4*bb*ub
c-ut: 0.002
c-uh: 0.05
c-rg1: sqrt((uh/5)^2+(2*ut/t1)^2)*100
c-rg5: sqrt((uh/80)^2+(2*ut/t5)^2)*100
---
## An experiment on the monolith {#monolite}

A few kilometres from the colony the ground rises in a monolith of dark rock, with an almost vertical face more than eighty metres high. Nora Lindqvist and Emeka Obi chose it for the most accurate measurement of gravity ever made on {{pianeta}} with simple means. At the top they mounted an arm that projects beyond the face, from which they drop a steel ball; two light gates, one under the arm and one at the arrival level, measure the time of fall with a resolution of a thousandth of a second. Without air, the ball falls without friction, and the physical model is that of uniformly accelerated motion starting from rest:

$$h = \tfrac{1}{2}\,g\,t^2 .$$

The heights of fall, measured with a laser rangefinder, are 5, 10, 20, 40 and 80 metres, with an uncertainty of about 5 centimetres; the times measured, averaged over ten drops for each height, are {{t1|3}}, {{t2|3}}, {{t3|3}}, {{t4|3}} and {{t5|3}} seconds, with an uncertainty of about 2 thousandths.

## First step: one gravity for each height {#punto}

The most direct road is to obtain $g$ from each pair of data, with $g = 2h/t^2$. Five values are obtained: {{g1|2}}, {{g2|2}}, {{g3|2}}, {{g4|2}} and {{g5|2}} metres per second squared.

To know how reliable each value is we have to know how the uncertainties of the height and of the time are transmitted to gravity. It is the problem of the propagation of uncertainties, introduced in the paragraph [From data to the model](unit:physics-01#s-0-40) of the book. For a quantity obtained as a product or quotient of independent quantities, the relative uncertainties add in quadrature, that is like the sides of a right-angled triangle, and an exponent multiplies the relative uncertainty of the quantity to which it is applied:

$$\frac{u(g)}{g} = \sqrt{\left(\frac{u(h)}{h}\right)^2 + \left(2\,\frac{u(t)}{t}\right)^2} .$$

For the fall from 5 metres the relative uncertainty is about {{rg1|1}}%, for the one from 80 metres about {{rg5|2}}%. The long falls are much more precise, because the same absolute uncertainty on the time and on the height weighs less on larger values. The module on the proof explains why the addition takes place in quadrature instead of simply.

## The signal of a systematic error {#sistematico}

The five values of $g$ have a characteristic that escapes a hasty reading, because they grow with the height. The value from 5 metres is the lowest, those from 40 and 80 metres the highest, and the difference between the first and the last greatly exceeds the uncertainty of the first. If the differences were due only to random errors, the values should be scattered at random around a mean value, without a trend.

A regular trend is the signature of a systematic error. Emeka formulates a hypothesis: the starting light gate records the passage of the ball with a small delay, always the same. A constant delay $\delta$ lengthens all the times by the same amount, and weighs more on short times, so it lowers above all the gravities obtained from the short falls. The hypothesis explains the trend; the delay remains to be measured.

## Second step: making the model linear {#linearizzare}

If the delay exists, the time measured is $t = t_\text{true} + \delta$, and the model becomes $h = \frac{1}{2}g(t - \delta)^2$. Taking the square root of both sides we obtain a linear relation between $\sqrt{h}$ and $t$:

$$\sqrt{h} = \sqrt{\frac{g}{2}}\;t \; - \; \sqrt{\frac{g}{2}}\;\delta .$$

In a graph with $t$ on the horizontal axis and $\sqrt{h}$ on the vertical one the points must lie on a straight line. The slope of the line gives gravity, $g = 2 \times \text{slope}^2$; the intercept, divided by the slope and with its sign changed, gives the delay. Turning a model into a straight line is called linearisation, and is one of the tools most used in laboratories: a straight line is recognised by eye, its two parameters are estimated with simple formulas, and the deviations from the line are seen at once.

## Third step: the least-squares line {#minimi}

Among all the possible lines we choose the one that makes the sum of the squares of the vertical distances between the points and the line smallest. The method was published by Adrien-Marie Legendre in 1805, to calculate the orbits of comets, and justified by Carl Friedrich Gauss in 1809 with the theory of errors: if the errors follow the bell-shaped distribution, the least-squares line is the most probable. For $n$ points $(x_i, y_i)$ with means $\bar x$ and $\bar y$, the slope and the intercept are

$$b = \frac{\sum (x_i - \bar x)(y_i - \bar y)}{\sum (x_i - \bar x)^2}, \qquad a = \bar y - b\,\bar x .$$

With the data of the monolith the slope is about {{bb|4}} and the intercept about {{aa|4}}, in square roots of a metre per second the former and in square roots of a metre the latter. From these follow a gravity of about {{gf|3}} metres per second squared and a delay of the light gate of about {{dl|4}} seconds, some ten milliseconds.

The slope too has its uncertainty, which is estimated from the dispersion of the points around the line. The residuals, that is the differences between the points and the line, have a standard deviation of about {{sr}}, and the uncertainty of the slope is that deviation divided by the square root of $\sum (x_i - \bar x)^2$. Transmitted to gravity, it gives about {{ugf|3}} metres per second squared. The final result is

$$g = ({{gf|3}} \pm {{ugf|3}})\ \mathrm{m/s^2},$$

twenty times as precise as the one that Ivo had obtained with the stopwatch from the roof of the station, and in agreement with the value of the planet’s data sheet.

## Checking the line: the residuals {#scarti}

Before trusting a line it is worth looking at the residuals. If the model is right, the residuals are small, change sign irregularly and show no trends. The residuals of the monolith line alternate positive and negative signs without a tendency: the model with the constant delay describes the data well. If a line without an intercept had been fitted, imposing a zero delay, the residuals would have shown a systematic curvature, the same that was seen in the increase of the gravities with height.

## Points that weigh more {#pesi}

The method of least squares, in the form used above, treats all the points in the same way. If the uncertainties of the points are very different, it is better to give more weight to the more precise points. In weighted least squares every squared residual is divided by the square of the uncertainty of the point before adding, and the line follows above all the points with the smallest uncertainties. A point with twice the uncertainty of another counts four times less.

In the case of the monolith the uncertainties on the vertical axis, on the square root of the height, are similar for all the points, and the simple method is enough. In other experiments the difference is decisive. If Ivo wanted to join in the same line his falls timed by hand, with uncertainties of a few hundredths of a second, and those of the light gates, with uncertainties of a few thousandths, the simple method would let his imprecise points shift the line as much as the good points; the weighted method would make them count for what they are worth.

There is another way of checking a result, simpler than any formula: measuring the same quantity with a different method. Emeka built a pendulum with a string two metres long and measured a hundred oscillations with the light gates. The period gives a gravity compatible with that of the monolith, with a similar uncertainty. Two methods with different systematic errors that give the same result are worth more than a single method repeated a thousand times.

## Power laws and logarithmic graphs {#logaritmi}

The linearisation with the square root works because it was known in advance that the height depends on the square of the time. When the exponent of a power law is unknown, another trick is used. If $y = k\,x^n$, taking the logarithm of both sides we obtain $\log y = \log k + n \log x$: in a graph with both axes logarithmic the power law becomes a straight line, and its slope is the exponent. With the data of the monolith, the slope of the logarithmic graph of the height as a function of the time is about 2, as the physics of the fall predicts. Logarithmic graphs are used in every science to discover power laws: from the period of pendulums to the metabolism of animals, as the module on the bridge between the disciplines discusses.

::: sintesi What to take away
- In products and quotients the relative uncertainties add in quadrature; an exponent multiplies the relative uncertainty.
- A regular trend of the results with a variable indicates a systematic error.
- Linearisation turns a model into a straight line, whose slope and intercept have a physical meaning.
- The least-squares line makes the sum of the squares of the residuals smallest; the residuals always have to be checked.
- In a graph with logarithmic axes a power law is a straight line with slope equal to the exponent.
:::

## Check questions {#controllo}

::: esercizio The uncertainty of the short fall [medio]
Work out the relative uncertainty of the gravity obtained from the fall from 5 m, with $u(h) = 0.05$ m and $u(t) = 0.002$ s. Which of the two contributions weighs more?
>>> soluzione
$u(h)/h = 1\%$ and $2u(t)/t = 2 \times 0.002/{{t1|3}} \approx 0.36\%$. Added in quadrature they give about {{rg1|1}}%: the uncertainty of the height weighs more.
:::

::: esercizio The delay and gravity [medio]
Explain why a constant delay of the starting light gate lowers the gravity obtained from the short falls more than that obtained from the long falls.
>>> soluzione
The delay lengthens every time by the same amount. On a short time the relative increase is greater, and since $g = 2h/t^2$ depends on the square of the time, the gravity calculated decreases by about twice that relative increase. On the long falls the same delay weighs less.
:::

::: esercizio The law of the pendulum [avanzato]
To check that the period of a pendulum is proportional to the square root of the length, which graph should be drawn? What slope is expected?
>>> soluzione
A graph with logarithmic axes, of the logarithm of the period as a function of the logarithm of the length: the law $T \propto L^{1/2}$ becomes a straight line of slope 0.5. Alternatively the square of the period can be plotted as a function of the length, which must give a straight line through the origin.
:::
