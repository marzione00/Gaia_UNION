---
id: m14
titolo: Five equations at the Topa station
sottotitolo: Next to an automatic weather station, five equations before which bisection stops or deceives; data affected by noise, a minimum that touches the threshold without crossing it, a thermostat that jumps, two unknowns to be found together and the slowness of a method that gains one binary digit at every step
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:stazione
concetti: continuity as a hypothesis; existence of a root; sign computed with rounded values; separating the roots; comparison between methods; number of steps needed
fonti: Matematica di base, course book, in-depth section “Existence, uniqueness and approximation”, paragraphs “Existence and uniqueness are distinct results” and “From the exact solution to the controlled error”, with the reference to the advanced topic “Iteration, stability and numerical precision” (P08), and worked exercise B.03; the data of the station are invented
---
## The station {#stazione}

The Statio tempestatum Topa works on its own. It records temperature, pressure and wind, and the technicians of the colony {{colonia}} visit it once a month to clean the dust from the sensors. The annual average at the ground is {{Tc|0}} °C, the pressure {{pBar|3}} bar. During the last visit Nerina Orlandini brought the class, with the idea of looking for the cases in which the method studied in the previous weeks stops working. Iacopo Testoni finds five of them.

## First limit: noise {#rumore}

At dawn the temperature of the air rises by about 2 °C an hour. A simple model, with time in hours from dawn, is $T(t)=-45+2t$: the threshold of $-40$ °C, below which the heater of the batteries stays on, is passed at $t=2.5$. The station, however, knows the temperature only through the sensor, which has a noise of $\pm0.1$ °C: two readings at the same instant may differ by two tenths.

Applied to the readings, bisection works as long as $|T(t)+40|$ exceeds 0.1 °C, because there the sign is certain. When the interval gets inside the band in which $|2t-5|<0.1$, that is, between 2.45 and 2.55 hours, the measured signs become random: the procedure keeps one half or the other by chance, and the final interval falls at any point of the band. The instant of passing is known with an uncertainty of three minutes, and no number of steps reduces it.

The guarantee of bisection concerns the function that is calculated. If that function is a noisy measurement, the guarantee holds for the measurement, and the true error includes the width of the band, equal to the noise divided by the slope. Iacopo proposes a partial cure: averaging four readings the noise is halved and the band narrows to a minute and a half on each side.

## Second limit: the threshold touched {#doppia}

On a clear night the temperature goes down to a minimum and then rises again. A model is $T(t)=-40+0.5\,(t-4)^2$, with $t$ in hours from midnight: at four o’clock the temperature touches exactly $-40$ °C, without going lower. The equation $T(t)=-40$ has a double root, and $T(t)+40$ is positive before and after. A table of the values finds positive numbers everywhere, and bisection lacks an interval from which to start.

With the noise of the sensor the situation gets worse: close to four o’clock some readings may go below $-40$, creating two fictitious changes of sign a few minutes apart, or else stay above and make every trace of it disappear. The question “did the temperature reach $-40$?” becomes a question about the minimum of $T$, and the minimum is sought with other tools, for example by looking for where the differences between successive readings change sign.

An extreme case of the same limit is the equation without real roots. The mast of the anemometer, struck by a gust, oscillates and is damped, and its motion depends on the roots of an equation such as $x^2+0.2x+1=0$. The discriminant is negative, and $x^2+0.2x+1=(x+0.1)^2+0.99$ is always positive: no change of sign, on any interval. The roots exist among the complex numbers, $-0.1\pm i\,\sqrt{0.99}$, and bisection, which works on ordered real numbers, is left without a foothold.

## Third limit: the thermostat {#termostato}

Inside the station, an insulated box protects the electronics. A 20 W heater switches on when the temperature of the box goes below $-45$ °C and switches off above it. The box loses heat towards the outside with a coefficient of 0.5 W per degree. With the air at $-50$ °C, equilibrium requires the power of the heater to be equal to the loss:
$$g(T)=P(T)-0.5\,(T+50)=0,$$
with $P(T)=20$ below $-45$ and $P(T)=0$ above. At the ends of $[-50;-40]$ we have $g(-50)=20$ and $g(-40)=-5$: opposite signs. Bisection converges to $-45$.

And yet $-45$ has no meaning as an equilibrium. Just below that temperature $g$ is about 17.5, just above it about $-2.5$, and the zero is missing: the function jumps. With the heater on the box would tend to $-10$ °C, with the heater off to $-50$ °C, and neither of the two temperatures is compatible with the state of the thermostat. The box oscillates around $-45$, switching on and off. Bisection has found the point at which the function changes sign, and here that point is a jump. Without continuity the change of sign loses its meaning.

## Fourth limit: two unknowns {#due}

To locate the station with respect to the two collapsed radio lighthouses of the first expedition two numbers are needed, the coordinates on the ground, and two equations, one for each distance. Bisection works on a line, where every point divides the interval into two ordered parts. In the plane a point leaves infinitely many directions around it, and the sign of two functions at four corners of a rectangle says little about where they vanish together.

Iacopo remembers the tank of the Arto greenhouses, where a system of two equations had become an equation in a single unknown by eliminating the other. When elimination is possible, bisection can be used again; when the equations are too intertwined, different methods are needed, which work in several dimensions.

## Fifth limit: slowness {#lentezza}

Every step halves the interval and adds one binary digit. To go from an interval of length 1 to an error of $10^{-15}$, the limit of the numbers with which an ordinary computer works, about fifty steps are needed. For the station it is a negligible cost; for a program that solves millions of equations a second, or for a function whose evaluation takes hours, it is too much. The methods that use the slope of the curve near the root can double the number of correct digits at every step, only if they start close enough, and without the guarantee of the interval. The course book deals with them in the advanced topic on iteration, stability and numerical precision. In practice they are combined: bisection narrows safely, then a fast method refines, and at the end two opposite signs certify.

## What remains {#bilancio}

Bisection asks for three things: a continuous function, an interval with ends of opposite sign and calculated values with a reliable sign. Noise takes away the reliability of the signs near the root; a double root takes away the change of sign; a discontinuity takes away the meaning of the change of sign; several unknowns take away the order of the line; and the request for many digits at minimum cost brings out the slowness. In each case the method signals something to those who look at the numbers: random signs, values of the same sign everywhere, values that do not approach zero.

## Check questions {#controllo}

::: esercizio The band of the noise [avanzato]
If the temperature rose by 0.5 °C an hour instead of 2, with the same noise of 0.1 °C, how wide would the band of uncertainty on the instant of passing be?
>>> soluzione
The band is where $|0.5\,(t-t^*)|<0.1$, that is, $|t-t^*|<0.2$ hours: 24 minutes in all. A smaller slope widens the band in proportion.
:::

::: esercizio The less powerful heater [avanzato]
With a 2 W heater instead of a 20 W one, repeat the analysis of the third limit. Is there now an equilibrium?
>>> soluzione
With the heater on the equilibrium would be $T=-50+2/0.5=-46$ °C, below $-45$, so compatible with the thermostat on. $g(T)=2-0.5\,(T+50)$ vanishes at $-46$: there is a true equilibrium, where $g$ is continuous.
:::

::: esercizio Fifty steps [avanzato]
Check that fifty bisection steps bring an interval of length 1 to an error of the midpoint of less than $10^{-15}$, using $2^{10}\approx10^3$.
>>> soluzione
After 50 steps the error is at most $1/2^{51}$. Since $2^{50}=(2^{10})^5\approx10^{15}$, we have $1/2^{51}\approx0.5\cdot10^{-15}$, just below $10^{-15}$.
:::
