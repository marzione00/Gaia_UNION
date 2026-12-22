---
id: m06
titolo: Small angles at the Silsa spring
sottotitolo: [sottotitolo] Estimates with small angles around a hot spring: the width of a pool seen from a distance, the distance obtained from a known width, the rules of the thumb and of the fist, and the apparent diameter of the star, with the approximation that takes the sine, the tangent and the angle in radians as one
tipo: stima
livello: applica
minuti: 35
luogo: raro:sorgente
concetti: radians and arc length; sine and cosine; tangent; right-angled triangle; inverse trigonometric functions
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “Angoli orientati e radianti” and “Dai triangoli ai valori notevoli”; for the apparent diameter of the Sun seen from the Earth, about 0.53 degrees, the standard astronomical values
c-th: 2*Rstar*696000/(a*1.496e8)*180/3.14159265
---
## [tit] The pool seen from the ridge {#pozza}

The Scaturigo Silsa is a pool of hot water at the centre of a hollow of mineral deposits. At a pressure of {{pBar|2}} bar water boils only at around 156 degrees, and at the centre of the pool it comes close to that temperature; towards the edge it cools, down to the temperature of the air. Going near is dangerous, and Ottavia Lanzoni takes the class to a ridge from which the whole pool can be seen. Nicolò Fabbriani proposes estimating its width without going down.

## [tit] An angle and a distance {#larghezza}

Corrado Pallavicini measures with the rangefinder the distance from the ridge to the centre of the pool, 400 metres, and with the theodolite the angle between the directions of the two opposite edges, 4.0 degrees. The line from the ridge to the centre divides the triangle into two right-angled triangles, each with an angle of 2 degrees, and the width is
$$L=2\cdot400\cdot\tan2°\approx27.94\ \text{metres}.$$

Ottavia shows a shortcut. For a small angle, the arc and the chord almost coincide, and the width is about the arc of the circle of radius 400 metres that subtends 4 degrees:
$$L\approx400\cdot4.0\cdot\frac\pi{180}\approx27.93\ \text{metres}.$$
The two results differ by one centimetre. The estimate with the arc uses only the definition of radian, $s=r\theta$, without tables or a calculator.

## [tit] Why it works {#approssimazione}

On the unit circle, for a small angle $x$ in radians, the sine is the ordinate of the point, the arc has length $x$, and the tangent is the segment on the vertical line $x=1$. The three lengths are almost equal, with the sine a little shorter than the arc and the tangent a little longer:
$$\sin x<x<\tan x\qquad\text{for }0<x<\frac\pi2.$$
For small angles the difference is minimal: the relative error of $\sin x\approx x$ is about $x^2/6$, that of $\tan x\approx x$ about $x^2/3$. At 2 degrees, that is about 0.035 radians, the first is two ten-thousandths, the second four. At 10 degrees the error of the tangent rises to about 1%; at 30 degrees it reaches about 9%, and the approximation has to be abandoned.

Nicolò stresses one condition: the approximation holds with the angle in radians. Writing $\sin2°\approx2$ would be absurd; the right value is $\sin2°\approx2\pi/180\approx0.035$.

## [tit] From the width to the distance {#distanza}

The same relation can be read in reverse. From the harbour tower of {{colonia}}, on a clear day, the pool is seen at an angle of about 0.8 degrees. Knowing the width, 28 metres, the distance is about
$$D\approx\frac{28}{0.8\cdot\pi/180}\approx2000\ \text{metres}.$$
This is the method of optical rangefinders: an object of known size, seen at a measured angle, reveals its own distance. The relative error in the distance is equal to that in the angle: a tenth of a degree on 0.8 is 12%, and the distance should be written as “about two kilometres”.

## [tit] The thumb and the fist {#pollice}

Ottavia teaches the class two practical rules. A thumb held at arm’s length covers about 2 degrees, a closed fist about 10. The rules hold for an adult of average proportions, because the width of the thumb and the length of the arm grow together. Nicolò tries: from the ridge the pool is about two thumbs wide, that is about 4 degrees, as the theodolite measured.

With the same rules the class estimates the height of a lava wall on the other side of the hollow, about 600 metres away: from the base to the top it takes a fist and a half, about 15 degrees. For an angle of 15 degrees the approximation with the arc gives $600\cdot15\cdot\pi/180\approx157$ metres, the tangent gives $600\tan15°\approx161$. The difference, about 2%, is much smaller than the uncertainty of the measurement by eye.

## [tit] The resolving power of the eye {#occhio}

Nicolò asks whether from the tower, two kilometres away, one could see a person on the edge of the pool. Ottavia recalls that the human eye distinguishes two points separated by about one minute of arc, a sixtieth of a degree; below that angle, the two points merge into one. At 2000 metres one minute corresponds to about $2000\cdot\pi/(180\cdot60)\approx0.58$ metres. A person 1.7 metres tall therefore takes up about three minutes: they are seen as a barely elongated point, without details. With binoculars that magnify ten times, the angle becomes thirty minutes, half a degree, and the person can be recognised.

The same estimate explains why stars appear as points: even the nearest subtends a tiny angle, much smaller than one minute. The planet’s star, about {{th|2}} degrees wide, that is about 25 minutes, is a clearly visible disc, but looking at it directly damages the eyes, and the class observes it only projected onto a sheet of paper.

## [tit] The diameter of the star {#stella}

The last estimate concerns the sky. The star has a radius of about 1.1 times that of the Sun, that is about 766,000 kilometres, and is at a distance from the planet of about {{a|2}} astronomical units, about {{a|2}} times 150 million kilometres. Its apparent diameter is the ratio between the diameter and the distance, in radians:
$$\delta\approx\frac{2\cdot766{,}000}{{{a|2}}\cdot1.496\cdot10^8}\ \text{rad}\approx{{th|2}}°.$$
From the Earth the Sun appears about 0.53 degrees wide: from the planet the star looks a little smaller, because it is further away in proportion to its size. A thumb at arm’s length would cover it almost five times.

Nicolò connects the estimate with the planet’s eclipses. A moon obscures the star completely only if its apparent diameter is at least equal to that of the star; the dimensions of the moon remain unknown to the class, which now knows what angle it would have to reach: about {{th|2}} degrees.

## What remains {#bilancio}

For small angles the sine, the tangent and the angle in radians almost coincide, and a distant length is about the distance times the angle in radians. The error of the approximation grows with the square of the angle, negligible below a few degrees and large above thirty. The same relation, read in reverse, gives a distance starting from a known size, with the same relative error as the angle. The eye distinguishes about one minute of arc, and this limit decides what can be seen at a certain distance. The thumb and the fist are protractors always to hand. The planet’s star, about {{th|2}} degrees wide, appears a little smaller than the Sun seen from the Earth.

## Check questions {#controllo}

::: esercizio [blocco] A width from a distance [medio]
From 250 metres, the two ends of a bank of salt are seen separated by 6 degrees. Estimate the width with the arc and with the tangent.
>>> soluzione
With the arc: $250\cdot6\cdot\pi/180\approx26.2$ metres. With the tangent: $2\cdot250\tan3°\approx26.2$ metres. The two estimates coincide to the decimetre.
:::

::: esercizio [blocco] A distance from a width [medio]
A rover 3 metres wide, seen side-on, takes up an angle of a degree and a half. How far away is it?
>>> soluzione
$D\approx3/(1.5\cdot\pi/180)\approx115$ metres.
:::

::: esercizio [blocco] When the approximation gives way [medio]
Work out the relative error of $\tan x\approx x$ for $x=30°$.
>>> soluzione
$x=\pi/6\approx0.524$, $\tan x\approx0.577$: the relative error is $(0.577-0.524)/0.577\approx9\%$, about $x^2/3\approx9.1\%$.
:::

::: esercizio [blocco] The minute of arc [medio]
At what distance does an object 1 metre wide subtend one minute of arc, the limit of the eye?
>>> soluzione
$D\approx1/(\pi/10{,}800)\approx3438$ metres, about three and a half kilometres.
:::

::: esercizio [blocco] The fist and the wall [medio]
A lava wall 900 metres away takes up, from the base to the top, two fists at arm’s length. Estimate its height with the arc.
>>> soluzione
Two fists are about $20°$: $900\cdot20\cdot\pi/180\approx314$ metres. At $20°$ the approximation is wrong by a few percentage points: with the tangent, $900\tan20°\approx328$ metres.
:::
