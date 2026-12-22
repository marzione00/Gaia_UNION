---
id: m10
titolo: The sextant of the Riri wreck
sottotitolo: [sottotitolo] The spare sextant of a crashed courier measures the height of the star with a double reflection; the geometry of the mirrors doubles the angle, the height at noon gives the latitude, the dip of the horizon is corrected with the cosine, and one minute of arc on the planet is worth more than two kilometres
tipo: strumento
livello: applica
minuti: 35
luogo: sito:relitto
concetti: directed angles; unit circle; right-angled triangle; inverse trigonometric functions; related angles
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “Angoli orientati e radianti”, “La circonferenza goniometrica” and “Dai triangoli ai valori notevoli”; for the principle of the sextant, the manuals of astronomical navigation
c-km: 2*3.14159265*R/360
c-kmm: 2*3.14159265*R/360/60
c-dip: sqrt(2*0.003/R)*180/3.14159265*60
---
## [tit] The courier and the instrument {#relitto}

The Naufragium Riri is a courier that crashed twenty-three years ago during the descent towards {{colonia}}, through a failure of the braking engines. With {{pBar|2}} bar at the surface the air slowed the fall, and the hull reached the ground broken in two but recognisable. To take it back into orbit one would have to exceed the planet’s escape velocity, about {{vesc|1}} km/s.

In the cockpit Corrado Pallavicini found a case with a spare sextant, required by the regulations in case all the electronic navigation systems break down. He takes it to the school, and Ottavia Lanzoni makes it the theme of the lesson: an instrument of brass and mirrors that turns an angle in the sky into a position on the planet.

## [tit] Two mirrors and a double angle {#specchi}

The sextant has a telescope, a fixed mirror, half silvered, and a movable mirror mounted on an arm that rotates along a graduated arc. Looking into the telescope one sees the horizon directly through the transparent part of the fixed mirror and, together with it, reflected by the two mirrors, the image of the star. The arm is rotated until the star touches the horizon, and the angle is read.

The reading makes use of a property of reflection. When a mirror is rotated by an angle $\theta$, the reflected ray rotates by $2\theta$, because the angle of incidence and that of reflection both change by $\theta$. With two mirrors the effect is preserved: the angle between the star and the horizon is twice the angle between the two mirrors. This is why the arc of the sextant, a sixth of a circle long, that is $60°$, is graduated up to $120°$, and each degree of the arc is marked with double its value. Nicolò Fabbriani checks with a drawing: with the mirrors parallel, the reflected image coincides with the direct one, and the sextant reads zero.

## [tit] From the height to the latitude {#latitudine}

On the day of the equinox the star, at noon, culminates above the point of the equator that lies on the observer’s own meridian. For an observer at latitude $\varphi$, the angle between the vertical and the direction of the star is equal to $\varphi$, because the rays of the star arrive parallel and the vertical passes through the centre of the planet. The height of the star above the horizon, complementary to that angle, is $h=90°-\varphi$.

On the other days of the year the star culminates above a parallel different from the equator. The planet’s axis is tilted by about 19 degrees, and in the course of the year of {{year|0}} days the latitude of the point below the star, called the declination $\delta$, varies between about $-19°$ and $+19°$. The formula becomes
$$h=90°-\varphi+\delta,\qquad\text{that is}\qquad\varphi=90°-h+\delta.$$
The colony’s almanac gives the declination for each day. Ottavia proposes an example: on a day with $\delta=+8.0°$, the sextant measures at noon a height of $61.4°$, and the latitude is $90°-61.4°+8.0°=36.6°$.

## [tit] The correction for the horizon {#depressione}

Corrado warns that the sextant measures the angle between the star and the visible horizon, and the visible horizon lies a little below the horizontal plane, because the observer’s eye is above sea level and the surface of the planet is curved. From the eye at a height $a$ above the sea, the line of sight tangent to the surface forms with the horizontal an angle $\gamma$, the dip of the horizon.

The triangle formed by the centre of the planet, by the eye and by the point of tangency has its right angle at the point of tangency, with hypotenuse $R+a$ and one leg $R$. The angle at the centre is equal to the dip, so
$$\cos\gamma=\frac R{R+a}.$$
With the eye 3 metres above the sea and the planet’s radius of {{R|0}} kilometres, $\gamma\approx{{dip|1}}$ minutes of arc. The measured height has to be reduced by this quantity before calculating the latitude. Nicolò remarks that the ratio $R/(R+a)$ is so close to 1 that the calculator has to work with many digits: with the small-angle approximation we obtain the same value from $\gamma\approx\sqrt{2a/R}$ in radians.

Corrado adds a second correction, that for refraction: the air bends the rays of the star, and makes it appear higher than it is, above all near the horizon. With air as dense as the planet’s the correction is greater than on Earth, and the courier’s tables, calculated for other worlds, would have to be redone.

## [tit] What a minute is worth {#precisione}

On the planet one degree of latitude corresponds to an arc of meridian of length $2\pi R/360\approx{{km|0}}$ kilometres, and one minute of arc to about {{kmm|2}} kilometres. On Earth, which is smaller, one minute is about 1.85 kilometres, the nautical mile. A good sextant reads the tenth of a minute, and an expert observer, with a sharp horizon, obtains the latitude with an error of a few kilometres.

Longitude is more difficult. The planet rotates by $360°$ in about {{dayH|1}} hours, and to know by how many degrees one’s own meridian differs from the reference one it is necessary to compare the time of local noon with that of a clock set to the colony’s meridian. On Earth the problem was solved in the eighteenth century with marine chronometers, precise enough not to accumulate errors during a long voyage.

## [tit] A trial on the quay {#prova}

Before putting the instrument away, Nicolò tries it on the colony’s quay, with his eye 3 metres above the sea. The almanac gives for that day a declination of $-5.2°$. At noon the sextant reads a height of the star of $45.85°$; after subtracting the dip of the horizon, about {{dip|1}} minutes, that is about $0.05°$, the true height is about $45.8°$. The latitude is $90°-45.8°+(-5.2°)=39.0°$. Corrado compares it with that of the colony’s map and finds a difference of a few minutes, that is of a few kilometres, due above all to refraction, which Nicolò has neglected.

Ottavia asks why a modern courier still carried such an ancient instrument. Corrado answers that electronic navigation systems depend on transmitters, satellites or on-board computers, and that an electrical failure can switch them all off together; the sextant requires only a horizon, a star, a clock and a table. Its precision is lower, a few kilometres instead of a few metres, but it is enough to bring a ship back towards a port. This is why many navies and nautical schools on Earth have gone on teaching its use.

## What remains {#bilancio}

The sextant measures the height of a heavenly body above the horizon with two mirrors, and the reflection doubles the angle of rotation of the movable mirror. At noon the height of the star and its declination give the latitude with the formula $\varphi=90°-h+\delta$, a consequence of the parallel rays and of the vertical directed towards the centre of the planet. The dip of the horizon is obtained from a right-angled triangle with the cosine, and for small angles with a square root. A trial on the quay gives the latitude of the colony with an error of a few minutes. On the planet one minute of latitude is worth more than two kilometres. The sextant of the Naufragium Riri is now in the school’s display case, with the sheet of Ottavia’s calculations beside it.

## Check questions {#controllo}

::: esercizio [blocco] A latitude at the equinox [medio]
At the equinox, the sextant measures at noon a height of the star of $52.5°$, already corrected. What is the latitude?
>>> soluzione
At the equinox $\delta=0$: $\varphi=90°-52.5°=37.5°$.
:::

::: esercizio [blocco] The dip from higher up [medio]
With the eye 12 metres above the sea, what is the dip of the horizon compared with that from 3 metres?
>>> soluzione
The dip is about $\sqrt{2a/R}$: when the height is quadrupled it doubles. From 12 metres it is about twice {{dip|1}} minutes.
:::

::: esercizio [blocco] The movable mirror [medio]
The arm of the sextant is rotated by $25°$ with respect to the position with the mirrors parallel. What height does the instrument read?
>>> soluzione
The reflection doubles the angle: the height read is $50°$.
:::

::: esercizio [blocco] The latitude on any day [medio]
On a day with declination $+12.0°$ the sextant measures at noon a corrected height of $63.0°$. What is the latitude?
>>> soluzione
$\varphi=90°-63.0°+12.0°=39.0°$.
:::
