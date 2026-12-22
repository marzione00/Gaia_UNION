---
id: m06
titolo: How far from the top
sottotitolo: [sottotitolo] Fermi estimate on top of a granite monolith fifty-two metres high, to obtain the distance of the horizon with Pythagoras’ theorem, evaluate its uncertainty with a root and compare the result with the one we would have on Earth
tipo: stima
livello: applica
minuti: 30
luogo: raro:inselberg
concetti: Pythagorean theorem and distances; scaling laws; approximation and significant figures; estimating and comparing radicals
fonti: [fonti] Matematica di base, course book, chapter “Radicals”, paragraphs “Estimating and comparing radicals” and “From the exact form to a measurement”, and chapter “Analytic geometry”, paragraph “Pythagoras and Cartesian distance”
c-dm: sqrt(2*R*1000*52)/1000
c-de: sqrt(2*R*1000*1.7)/1000
c-dt: sqrt(2*6371000*1.7)/1000
c-dt52: sqrt(2*6371000*52)/1000
c-tf: sqrt(2*52/g)
c-hx: 52^2/(2*R*1000)
---
## [tit] On top of the monolith {#cima}

The Monolithus Mifen is a block of granite 52 metres high and 161 long, left standing while erosion removed the more fractured rocks around it. At its base the rock bears the weight of the whole column above, with a pressure of about 1.3 megapascals, and the granite, relieved of the weight of the eroded rocks, expands slightly and peels off in curved sheets, like the layers of an onion. A service ladder, installed by the surveyors of {{colonia}}, leads to the top. Tiziano Ravizza climbs it with Nora Buscaglia to install a reflector for the rangefinder, and Nora, looking at the plain, asks how far away the horizon is.

Tiziano suggests estimating it before measuring it, with a Fermi estimate: declared hypotheses, a simple model, a number with its uncertainty.

## [tit] The hypotheses {#ipotesi}

1. The planet is a sphere of radius $R$ equal to about {{R|0}} km. Its real shape may be slightly flattened at the poles by rotation, and the resulting error is negligible for this estimate.
2. The plain around the monolith is flat all the way to the horizon, without hills higher than the observer’s eye.
3. Light travels in a straight line. On Earth the atmosphere bends the rays a little and extends the horizon, in average conditions, by about eight per cent; here the air has a pressure little more than a hundredth of the Earth’s, and the effect is much smaller.
4. Nora’s eye, as she stands on the top, is at about $h=52$ m above the plain; her height adds less than two metres, a correction we shall keep within the uncertainty.

## [tit] The model with Pythagoras {#pitagora}

The line of sight towards the horizon grazes the surface of the planet, and is therefore tangent to the sphere at the point of contact. The radius that arrives at that point is perpendicular to the tangent. A right-angled triangle is formed: one leg is the radius $R$, the other leg is the distance $d$ from the eye to the horizon, the hypotenuse is the distance from the centre of the planet to the eye, $R+h$. By Pythagoras’ theorem
$$(R+h)^2=R^2+d^2,\qquad\text{that is}\qquad d^2=2Rh+h^2.$$
The term $h^2$ is tiny compared with $2Rh$: the ratio between the two is $h/(2R)$, about {{hx}}, that is a few millionths. It can be neglected, and the approximate formula remains
$$d\approx\sqrt{2Rh}.$$
The units must be consistent: with $R$ and $h$ in metres, $d$ comes out in metres. With the numbers of the planet,
$$d\approx\sqrt{2\cdot{{R|0}}\,000\cdot52}\ \text{m}\approx{{dm|1}}\ \text{km}.$$

## [tit] The uncertainty {#incertezza}

The height of the eye is known only approximately. Between the irregular top and Nora’s own height, it may be anything from about 50 to about 54 metres, that is $h=52\pm2$ m, a relative uncertainty of about 4%. Since $d$ is proportional to $\sqrt h$, the relative uncertainty on $d$ is about half of that on $h$, that is about 2%: half a kilometre, on a horizon of about {{dm|0}} kilometres. The rule holds in general: if a quantity is proportional to the square root of another, the relative errors are halved. It is one of the few situations in which an operation reduces the uncertainty instead of amplifying it.

The uncertainty on the radius of the planet weighs in the same way, but the radius is known with many digits from the measurements of the first expedition, and its contribution is negligible. The result is therefore written “about {{dm|0}} km, with an uncertainty of half a kilometre”, and writing more digits would suggest a precision that the hypotheses do not have.

## [tit] Comparisons {#confronti}

From the ground, with the eye at about 1.7 metres, the planet’s horizon is about {{de|1}} km away. Climbing to the top of the monolith, that is increasing the height about thirty times, widens the horizon by a factor $\sqrt{30}\approx5.5$: this is the scaling law of the root, by which doubling the visible distance requires four times the height.

On Earth, with a radius of about 6371 km, the horizon from the ground is about {{dt|1}} km away and from the top of a 52-metre cliff about {{dt52|1}} km. The planet is smaller than the Earth, and so its surface curves away more quickly and the horizon is a little closer; the difference is modest, however, because distances depend on the square root of the radius, and a radius about 7% smaller shortens the horizon by only about 3.5%.

## [tit] A check with the rangefinder {#verifica}

Nora wants to verify the estimate. Tiziano points the rangefinder at a reflector installed on a pylon in the plain, at a known distance of 20 kilometres, and shows that from the top the base of the pylon can be seen in full. A second pylon, at 28 kilometres, shows only its upper part: the base is hidden by the curvature. The check is rough, and yet it is enough to confirm that the horizon lies between 20 and 28 kilometres, in agreement with the estimate.

Before coming down, Nora also works out how long a stone would take to fall from the top to the base, with no air to slow it: $t=\sqrt{2h/g}\approx{{tf|1}}$ seconds. A root once again, and once again a relative error on the height that is halved in the result.

## What remains {#bilancio}

The estimate has followed the path of every Fermi estimate. The hypotheses were written before the calculation, and each has an effect that has been evaluated: the shape of the planet, the flat plain, the negligible refraction in the thin air. The model comes from a right-angled triangle and from Pythagoras’ theorem, and the term neglected was compared with the one kept. The result was written with the digits that the hypotheses justify, and the uncertainty was propagated with the rule of the root, which halves relative errors. Finally, the check with the pylons confirmed the order of magnitude without claiming more.

## Check questions {#controllo}

::: esercizio [blocco] From the colony’s tower [medio]
The colony’s radio tower is 30 m high. Estimate the distance of the horizon from its top. How much higher would it have to be to see twice as far?
>>> soluzione
$d\approx\sqrt{2Rh}$ with $h=30$ m; since the distance is proportional to $\sqrt h$, compared with the 52 m of the monolith we obtain about $\sqrt{30/52}\approx0.76$ times the monolith’s horizon, that is a little less than 19 km. To double the distance the height must become four times as great, that is reach 120 m. Anyone who answers 60 m treats the distance as proportional to the height.
:::

::: esercizio [blocco] The neglected term [medio]
Why can $h^2$ be neglected in the formula $d^2=2Rh+h^2$? In which situation would this no longer be legitimate?
>>> soluzione
The ratio $h^2/(2Rh)=h/(2R)$ is tiny when the height is much smaller than the radius, as for a cliff or an aeroplane. It would not be legitimate for an observer in a high orbit, for example at a height comparable with the radius of the planet: then $h^2$ is of the same order as $2Rh$, and the complete formula has to be used.
:::

::: esercizio [blocco] The error that is halved [medio]
If the height of an observer is known with an uncertainty of 10%, what relative uncertainty does the distance of the horizon have? And the time a stone takes to fall from that height?
>>> soluzione
Both quantities are proportional to the square root of the height, $d\approx\sqrt{2Rh}$ and $t=\sqrt{2h/g}$, so the relative uncertainty is halved: about 5% in both cases. Anyone who answers 10% forgets that the root dampens relative variations.
:::
