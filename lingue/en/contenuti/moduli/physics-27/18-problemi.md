---
id: m18
titolo: Mirror, lens and telescope problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the ray that enters the lagoon to the best camera obscura, by way of the cabin mirror, the lens that projects, dioptres, the telescope, the critical angle of the green crystal, the deceptive bottom, the image of the star, the limiting magnitude, the horizon of the lighthouse, the shaving mirror, the length of a telescope and the diverging lens
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: reflection and plane mirrors; refraction and Snell's law; refractive index and dispersion; total reflection; spherical mirrors; thin lenses and conjugate points; magnification; refracting telescope; light gathering and limiting magnitude; aberrations
fonti: Book of the galaxy, chapter “Mirrors, lenses and telescopes”, paragraph “Exercises”; original problems written for this planet
c-th: 2*sqrt(flux*1361/(5.67e-8*7760^4))*180/pi
c-is: 1500*2*sqrt(flux*1361/(5.67e-8*7760^4))
c-hz: sqrt(2*R*1000*40)/1000
---
## The data {#dati}

The problems use an index of 1.33 for the water of the lagoon, 1.50 for ordinary glass and 1.62 for the planet’s green crystal. On {{pianeta}} the star, with a surface at about 7760 K, has an apparent diameter of about {{th|2}} degrees, and the planet has a radius of about {{R|0}} km. The naked eye, under a dark sky, reaches the sixth magnitude with a pupil of 7 mm.

## How to check a result {#verifica}

Three habits avoid almost all the errors in these problems. Always draw the ray diagram, at least freehand, before using the formulas: it says at once whether the image is real or virtual, upright or inverted, larger or smaller, and so which sign to expect. Keep to a single sign convention from beginning to end, with negative focal lengths for diverging lenses and negative image distances for virtual images. Check the limiting cases: a very distant object must have its image at the focus, an object at the focus must send it to infinity, and an angle of incidence of zero must leave the ray undeflected.

## Basic level {#base}

::: esercizio The ray in the lagoon [base]
A ray enters the water of the lagoon at an angle of incidence of 50°. At what angle does it continue?
>>> soluzione
$\sin\theta_2 = \sin 50°/1.33 \approx 0.576$, so $\theta_2 \approx 35.2°$.
:::

::: esercizio Moving away from the mirror [base]
A person moves away from a plane mirror, going from 1.0 to 2.5 m. By how much does the distance between her and her image increase?
>>> soluzione
The distance from the image is twice that from the mirror: it goes from 2.0 to 5.0 m, and increases by 3.0 m.
:::

::: esercizio The lens that projects [base]
A 10 cm converging lens projects the image of an object 30 cm away. Where does the image form, and with what magnification?
>>> soluzione
$1/q = 1/10 - 1/30 = 1/15$, $q = 15$ cm; $m = -15/30 = -0.5$.
:::

::: esercizio Dioptres [base]
What is the power of a diverging lens with a focal length of 40 cm?
>>> soluzione
$P = 1/(-0.40) = -2.5$ dioptres.
:::

::: esercizio The telescope [base]
A telescope has a 1200 mm objective and a 20 mm eyepiece. How much does it magnify?
>>> soluzione
$1200/20 = 60$ times, with the image inverted.
:::

## Intermediate level {#medio}

::: esercizio The critical angle of the crystal [medio]
What critical angle does the green crystal have towards air?
>>> soluzione
$\theta_c = \arcsin(1/1.62) \approx 38.1°$.
:::

::: esercizio The deceptive bottom [medio]
The bottom of the lagoon is 3.0 m down. How deep does it seem to someone looking vertically from the boat?
>>> soluzione
$3.0/1.33 \approx 2.26$ m.
:::

::: esercizio The image of the star [medio]
How wide is the image of the star at the focus of a telescope with a focal length of 1500 mm?
>>> soluzione
$d = f\theta \approx$ {{is|1}} mm.
:::

::: esercizio The limiting magnitude [medio]
Down to what magnitude can one see, by eye, with a 20 cm telescope?
>>> soluzione
$m = 6 + 5\log_{10}(200/7) \approx 6 + 7.3 = 13.3$.
:::

::: esercizio The horizon of the lighthouse [medio]
How far away can the lantern of a lighthouse 40 m high be seen from sea level on the planet?
>>> soluzione
$d = \sqrt{2Rh} \approx$ {{hz|1}} km.
:::

## Advanced level {#avanzato}

::: esercizio The shaving mirror [avanzato]
A concave mirror has a radius of curvature of 60 cm. Where does the image of a face 20 cm away form, and how much is it magnified?
>>> soluzione
$1/q = 2/60 - 1/20 = -1/60$, $q = -60$ cm: a virtual image behind the mirror, upright, with $m = 60/20 = 3$.
:::

::: esercizio The length of the telescope [avanzato]
How long is a Keplerian telescope with a 90 cm objective and a 3 cm eyepiece, adjusted for distant objects and for a relaxed eye?
>>> soluzione
The focus of the objective coincides with that of the eyepiece: the length is $90 + 3 = 93$ cm.
:::

::: esercizio The biconcave lens [avanzato]
A biconcave glass lens has two surfaces of radius 20 cm. What is its focal length?
>>> soluzione
With the sign convention $R_1 = -20$ cm and $R_2 = +20$ cm: $1/f = 0.50 \times (-1/20 - 1/20) = -0.05$ per cm, $f = -20$ cm.
:::

::: esercizio Dispersion in the prism [avanzato]
A 60° prism of green crystal has indices of 1.615 for red and 1.628 for light blue. Calculate the two minimum deviations and the difference between them.
>>> soluzione
$D = 2\arcsin(n/2) - 60°$: for red $2 \times 53.85° - 60° \approx 47.7°$, for light blue $2 \times 54.49° - 60° \approx 49.0°$; the difference is about 1.3°.
:::

::: esercizio The best camera obscura [avanzato]
What hole gives the sharpest image in a camera obscura 3.0 m long, with light of 550 nm?
>>> soluzione
$d \approx 1.9\sqrt{\lambda L} = 1.9\sqrt{5.5 \times 10^{-7} \times 3.0} \approx 2.4$ mm.
:::
