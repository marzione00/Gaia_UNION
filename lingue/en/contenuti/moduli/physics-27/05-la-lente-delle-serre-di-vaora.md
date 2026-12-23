---
id: m05
titolo: The lens of the Vaora greenhouses
sottotitolo: Experiment in the dark shed of the abandoned greenhouses of Vaora, where a student recovers a lens from the old grow lamps, projects onto a screen the image of a luminous arrow at different distances, obtains the focal length with the conjugate-point equation and with a straight line, checks the magnification and discovers that red light and blue light come to a focus at different points
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre-abbandonate
concetti: thin lenses and conjugate points; magnification; refractive index and dispersion; aberrations
fonti: Book of the galaxy, chapter “Mirrors, lenses and telescopes”, paragraphs “Thin lenses” and “An experiment: a telescope with two lenses”; the measured values are invented
---
## The lamp shed {#capanno}

The Vaora greenhouses were abandoned when {{colonia}} built the new greenhouses near the harbour. In the tool shed, which has no windows, there remain the old grow lamps, each with a glass lens in front of the bulb to concentrate the light on the plants. Eitan Mizrahi takes one apart and carries the lens to a table, with a tape measure, a white cardboard screen and a small lamp to which he has fixed a black mask with an arrow cut out of it, two centimetres high. He wants to measure the focal length of the lens.

## The procedure {#procedimento}

Eitan fixes the lamp with the arrow at one end of the table and the lens on a sliding support. For each position of the lens he measures the distance $p$ between the arrow and the lens, then moves the screen on the other side until the image of the arrow is sharp, and measures the distance $q$ between the lens and the screen. The most delicate point is to find the position of the sharpest image: the screen can move by a few millimetres without any difference being seen. Eitan moves the screen closer and further away several times and takes the mean of the two positions at which the image begins to blur. He also measures the height of the image on the screen.

## The data {#dati}

| $p$ (cm) | $q$ (cm) | Height of the image (cm) | $pq/(p + q)$ (cm) |
|---|---|---|---|
| 18 | 35.6 | 3.95 | 11.96 |
| 20 | 30.3 | 3.05 | 12.05 |
| 25 | 23.0 | 1.85 | 11.98 |
| 30 | 20.2 | 1.35 | 12.07 |
| 40 | 17.0 | 0.85 | 11.93 |
| 60 | 15.1 | 0.50 | 12.06 |

With the object far away the image forms a little beyond the focus, and is small; with the object close to the focus the image moves away and grows. Eitan found no image on the screen when the arrow was less than twelve centimetres from the lens: there the lens forms a virtual image, visible only by looking through the lens.

## The focal length {#focale}

From the conjugate-point equation, $1/p + 1/q = 1/f$, each pair of measurements gives an estimate of the focal length, $f = pq/(p + q)$. The six values in the last column go from 11.93 to 12.07 centimetres, with a mean of 12.01 centimetres and a spread of about six hundredths of a centimetre.

Eitan also tries a graphical method. He plots $1/q$ against $1/p$: if the equation is right, the points must lie on a straight line of slope $-1$ that cuts the vertical axis at $1/f$. The points lie on a line with slope $-0.99$, and the intercept is 0.0830 per centimetre, that is $f \approx 12.0$ centimetres. The graph also checks the law itself: a slope very different from $-1$ would have pointed to a systematic error, for example in the point from which distances are measured in a thick lens.

## The magnification {#ingrandimento}

The expected magnification is $q/p$ in absolute value, and the real image is inverted. With the arrow at 18 centimetres the image should be $35.6/18 \approx 1.98$ times the arrow, that is 3.96 centimetres, and Eitan measures 3.95. With the arrow at 60 centimetres it should be a quarter, half a centimetre, and it is. In the position with $p = q$, about 24 centimetres, the arrow and its image would be the same size: this is the smallest distance between object and real image, four times the focal length.

## A second method {#bessel}

Sakura Hayashi suggests to Eitan an independent check, which avoids measuring distances from the lens, always a little uncertain. Eitan fixes the arrow and the screen a constant distance $D = 60$ centimetres apart and slides the lens between the two. He finds two positions in which the image is sharp: one with the lens 16.6 centimetres from the arrow, which gives a large image, and one at 43.4 centimetres, which gives a small one. The two positions are symmetrical, because when object and image are exchanged the conjugate-point equation stays the same. If $d$ is the distance between the two positions, the focal length is

$$f = \frac{D^2 - d^2}{4D}.$$

With $d = 26.8$ centimetres, $f = (3600 - 718)/240 \approx 12.0$ centimetres, in agreement with the earlier measurements. The method, attributed to the German astronomer Friedrich Bessel, measures only the shift of the lens, which can be read precisely, and works for thick lenses too, for which it is not clear from which point $p$ and $q$ should be measured.

## The colours that do not agree {#colori}

Sakura Hayashi, who has dropped in to look, suggests that Eitan put a red filter and then a blue one in front of the lamp, leaving the arrow at 30 centimetres. With the red filter the sharp image forms at 20.4 centimetres, with the blue filter at 19.8. The glass of the lens has a slightly higher index for blue, and so bends blue light more: the focal length for blue is a few millimetres shorter. With white light, the two colours come to a focus at different positions, and no position of the screen makes the image perfectly sharp in all colours: the edges of the arrow are fringed with red or with light blue. It is chromatic aberration, the defect that drove astronomers towards mirror telescopes and opticians towards lenses made of two different glasses.

## Summary {#riassunto}

By projecting onto a screen the image of a luminous arrow with a lens, at six different distances, and measuring $p$ and $q$, Eitan obtains with $f = pq/(p + q)$ a focal length of 12.01 cm with a spread of six hundredths, and with the line of $1/q$ against $1/p$, of slope $-0.99$, a focal length of 12.0 cm. The measured magnifications agree with $q/p$ to within a millimetre. With the arrow inside the focal length the image is virtual. Blue light comes to a focus a few millimetres before red: it is chromatic aberration.

## Check questions {#controllo}

::: esercizio One more measurement [base]
With the arrow at 50 cm, where should the image form?
>>> soluzione
$1/q = 1/12.0 - 1/50 \approx 0.0633$, so $q \approx 15.8$ cm.
:::

::: esercizio The smallest distance [medio]
Prove that object and real image are as close together as possible when $p = q = 2f$, and calculate the smallest distance for this lens.
>>> soluzione
The distance $d = p + q$ with $1/p + 1/q = 1/f$ is smallest when $p = q$, by symmetry; then $2/p = 1/f$ and $p = 2f$, with $d = 4f = 48$ cm.
:::

::: esercizio The two foci [medio]
From the two positions of the image with the filters, with the arrow at 30 cm, obtain the focal lengths for red and for blue.
>>> soluzione
Red: $30 \times 20.4/50.4 \approx 12.14$ cm. Blue: $30 \times 19.8/49.8 \approx 11.93$ cm. The difference is about two millimetres.
:::

::: esercizio The lens in water [avanzato]
The glass of the lens has index 1.52. What focal length would the lens have when immersed in water, with index 1.33?
>>> soluzione
The power is proportional to $n_{\text{lens}}/n_{\text{medium}} - 1$: in air this is 0.52, in water $1.52/1.33 - 1 \approx 0.143$. The focal length grows by a factor of $0.52/0.143 \approx 3.6$, to about 44 cm.
:::

::: esercizio Bessel’s method [medio]
With object and screen 80 cm apart, the two sharp positions of a lens are 40 cm from each other. What is the focal length of the lens?
>>> soluzione
$f = (80^2 - 40^2)/(4 \times 80) = 4800/320 = 15$ cm.
:::
