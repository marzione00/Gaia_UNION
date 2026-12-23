---
id: m10
titolo: The accelerometer of the Fodina Lose rover
sottotitolo: An instrument that integrates twice; the accelerometer of a rover that reconstructs velocity and position by adding samples, rectangles and trapezia, the error that grows with the square of time when the measurement has a constant offset, gravity that is confused with acceleration and the corrections that keep the position under control
tipo: strumento
livello: applica
minuti: 40
luogo: sito:miniera
concetti: Riemann sums and integral; fundamental theorem of calculus; Taylor's formula and order of the error; differentiation rules and chain rule
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs “Rettangoli, sezioni e integrale di Riemann”, “Il teorema fondamentale e le primitive” and “Dalla pendenza locale a un controllo su un intervallo”; principle of inertial navigation; the rover and its sensors are invented
---
## A rover that has to know where it is {#rover}

In the Fodina Lose twelve people extract ore rich in sulfur, and a rover takes the load to the colony {{colonia}}, a little less than two kilometres away. With a gravity {{gRel|2}} times that of the Earth, ten tonnes of ore weigh as much as less than eight tonnes on Earth, while the mass stays the same. The rover follows a track between the lava flows and the geyser fields, and the planet has no artificial satellites to tell it its position. Venanzio Ruggerini, the head of the mine, shows Gilberta Mazzocchi’s class the instrument with which the rover reconstructs its own path: an accelerometer, which measures ten times a second the acceleration along the direction of travel.

Ninfa Bellagamba asks how one passes from acceleration to position. Gilberta answers with the fundamental theorem of calculus. Velocity is the function whose derivative is the acceleration, and so $v(t)=v(0)+\int_0^t a(s)\,ds$; position is the function whose derivative is the velocity, and so $x(t)=x(0)+\int_0^t v(s)\,ds$. The accelerometer measures, the computer integrates twice.

## A typical journey {#viaggio}

Venanzio describes the journey. The rover starts from rest, accelerates at 0.5 m/s² for 10 seconds up to 5 m/s, covers the track at constant speed and brakes at 0.5 m/s² in the last 10 seconds. In the acceleration phase the speed grows linearly and the distance covered is the area of a triangle, 25 m; the same in braking. To reach 1900 m there remain 1850 m at 5 m/s, that is 370 seconds. The journey lasts 390 seconds.

The rover’s computer knows nothing of this description and receives only a list of numbers, one every tenth of a second, and has to add them. With rectangles it multiplies every acceleration by a tenth of a second and adds the product to the velocity, then does the same with the velocity to obtain the position. Gilberta proposes using trapezia: instead of the value at the beginning of every interval, the mean of the values at the two ends is used. For a constant acceleration the two methods give the same result for the velocity, but in the position, which integrates a growing velocity, rectangles are wrong in every interval and trapezia are not. In general the error of rectangles decreases in proportion to the step, that of trapezia in proportion to the square of the step, because trapezia also follow the slope of the function inside the interval.

## An offset that grows {#scarto}

Now Venanzio tells of the real problem of the instrument. Every accelerometer has a small constant offset: even at rest it shows a value slightly different from zero. Suppose that the offset is $b=0.01$ m/s², one hundredth of a metre per second squared. Integrating once, the error in the velocity grows like $b\,t$; integrating the second time, the error in the position grows like
$$\int_0^t b\,s\,ds=\frac{b\,t^2}{2}.$$
After the 390 seconds of the journey the position calculated is wrong by about 760 m, almost half of the route. With an offset ten times smaller, a thousandth of a metre per second squared, the error is still about 76 m.

Ninfa observes that the error grows with the square of time: if the duration of the journey doubles, the error becomes four times as large. Gilberta connects the observation with the order of the error: integrating a constant twice produces a quadratic term, like the remainder of Taylor’s formula with a constant second derivative. Double integration accumulates errors, and accumulates them fast.

## Gravity in the accelerometer {#gravita}

Venanzio adds a more insidious problem. An accelerometer does not distinguish the acceleration due to motion from the one due to gravity. If the track climbs even slightly, the accelerometer, tilted with the rover, measures a part of gravity along the direction of travel, equal to $g\sin\alpha$, where $\alpha$ is the inclination. On the planet gravity is about 7.7 m/s², and an inclination of a single degree introduces an offset of about 0.135 m/s², thirteen times that of the previous example. If the computer did not correct it, after 390 seconds the position would be wrong by about ten kilometres.

This is why the rover also carries an inclinometer, which measures the angle $\alpha$, and the computer subtracts $g\sin\alpha$ from every measurement. Gilberta points out that the inclinometer has an error too: with a tenth of a degree of error in the angle an offset of about 0.0135 m/s² is left, and an error of position of about a kilometre. Ninfa uses the derivative to understand how much the error in the angle weighs: the derivative of $g\sin\alpha$ with respect to the angle, in radians, is $g\cos\alpha$, almost equal to $g$ for small angles; a tenth of a degree is about 0.00175 radians, and the product gives precisely 0.0135 m/s².

## Correcting with external references {#correzioni}

No accelerometer, by itself, can keep under control an error that grows with the square of time. The rover therefore combines several instruments. The wheel counter measures the distance travelled with an error that grows only in proportion to time, because it requires one integration fewer. Along the track there are signs with a code readable by the camera, in known positions: every time the rover passes one, the computer resets the accumulated error to zero. Venanzio tells that the signs are at intervals of about 400 m, and that between one sign and the next the error stays within a few metres.

Gilberta sums up the principle: an integration turns a constant error into an error that grows, and direct measurements of the integrated quantity are needed to bring it back to zero. Ninfa notes that the same idea holds for the account of the water in the colony’s tanks, which is calculated by adding the flow rates measured and is corrected by reading the level every now and then.

## What remains {#bilancio}

An accelerometer reconstructs velocity and position by integrating twice, and the computer approximates the integrals with sums of rectangles or of trapezia, whose error decreases respectively with the step and with its square. A constant offset of the measurement produces an error of velocity that grows with time and an error of position that grows with its square. The accelerometer also measures gravity, and a small uncorrected inclination produces enormous errors. To keep the position under control direct measurements are needed, such as the wheel counter or known reference points.

## Check questions {#controllo}

::: esercizio The braking distance [base]
A rover travelling at 5 m/s brakes with a constant deceleration of 0.5 m/s². In how long does it stop and what distance does it cover?
>>> soluzione
It stops in $5/0.5=10$ s. The distance is $\int_0^{10}(5-0.5t)\,dt=50-25=25$ m.
:::

::: esercizio A longer journey [base]
With an offset of 0.001 m/s², what error of position is accumulated in a journey of 780 seconds?
>>> soluzione
$\tfrac12\cdot0.001\cdot780^2\approx304$ m, four times the 76 m of the 390-second journey, because the time has doubled.
:::

::: esercizio Rectangles and trapezia [medio]
The speed of the rover grows from 0 to 5 m/s in 10 s with constant acceleration. Work out the distance covered with two rectangles of 5 s taken at the beginning of every interval, with two trapezia, and compare them with the exact value.
>>> soluzione
The speeds at 0, 5 and 10 s are 0, 2.5 and 5. With rectangles: $5\cdot0+5\cdot2.5=12.5$ m. With trapezia: $5\cdot\frac{0+2.5}2+5\cdot\frac{2.5+5}2=6.25+18.75=25$ m, equal to the exact value, because the speed is linear.
:::
