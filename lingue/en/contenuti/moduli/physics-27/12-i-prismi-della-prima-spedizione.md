---
id: m12
titolo: The prisms of the first expedition
sottotitolo: Data from the notebook kept at the camp of the first expedition, which cut prisms from two crystals of the planet and measured the minimum deviation of the dark hydrogen lines in the light of the star, and an analysis that obtains from them the refractive indices, the dispersion of the two materials and the possibility of building with them lenses without coloured haloes
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: refractive index and dispersion; refraction and Snell's law; aberrations; thin lenses and conjugate points
fonti: Book of the galaxy, chapter “Mirrors, lenses and telescopes”, paragraph “Reflection and refraction”; the data of the notebook are invented
---
## The notebook of the prisms {#quaderno}

The first expedition to arrive on the planet brought little optical glass, and one of its tasks was to find out whether the crystals of the planet could serve to build lenses and windows for its instruments. In the store of the camp, which the settlers of {{colonia}} preserve, there is still the notebook of the technician who dealt with this, with two sixty-degree prisms cut from two different crystals: one clear and colourless, found in the caves inland, and one pale green, much heavier, found in an outcrop of the mine. Sakura Hayashi and Eitan Mizrahi analyse its data again.

## The minimum deviation method {#metodo}

A ray that passes through a prism is deflected towards the base, and the deviation depends on the angle at which it enters. By rotating the prism we find a position in which the deviation is smallest: in that position the ray passes through the prism symmetrically, parallel to the base. From Snell’s law applied to the two faces it follows that the index of the prism is

$$n = \frac{\sin\left(\frac{A + D_{\min}}{2}\right)}{\sin\frac{A}{2}},$$

where $A$ is the angle of the prism and $D_{\min}$ the minimum deviation. The method is precise because the minimum deviation is an extremum: close to it, small errors in the position of the prism change the deviation extremely little.

The technician had no lamp with lines of known wavelength. He used the light of the star. Type A stars have in their spectrum very intense dark absorption lines of hydrogen, and their wavelengths are known with great precision: 656.3 nanometres for the red line, 486.1 for the light-blue one, 434.0 and 410.2 for the two violet ones. With a small telescope mounted on a graduated circle, the technician measured the minimum deviation for each line.

## The data {#dati}

| Line (nm) | $D_{\min}$, clear crystal | $D_{\min}$, green crystal |
|---|---|---|
| 656.3 | 33.47° | 47.70° |
| 486.1 | 34.04° | 48.94° |
| 434.0 | 34.35° | 49.70° |
| 410.2 | 34.58° | 50.26° |

## The indices {#indici}

With $A = 60°$ the formula becomes $n = 2\sin(30° + D_{\min}/2)$. Eitan calculates the indices:

| Line (nm) | $n$, clear crystal | $n$, green crystal |
|---|---|---|
| 656.3 | 1.4564 | 1.6150 |
| 486.1 | 1.4632 | 1.6276 |
| 434.0 | 1.4669 | 1.6353 |
| 410.2 | 1.4696 | 1.6409 |

The clear crystal has indices very close to those of fused quartz, and could be a form of silica; the green crystal refracts much more. In both the index grows towards violet, and grows faster and faster: between the red line and the light-blue one, 170 nanometres apart, the index of the clear crystal grows by 0.0068, between the light-blue one and the furthest violet one, 76 nanometres apart, by 0.0064. It is the typical behaviour of transparent materials, whose dispersion increases on approaching the ultraviolet, where they begin to absorb.

## The uncertainty of the measurement {#incertezza}

The technician’s graduated circle could be read with a precision of about one hundredth of a degree. Eitan calculates how much this uncertainty weighs on the index. If we differentiate $n = 2\sin(30° + D_{\min}/2)$ with respect to the deviation, an error $\delta D$ produces an error $\delta n = \cos(30° + D_{\min}/2)\,\delta D$, with $\delta D$ in radians. For the clear crystal the cosine is about 0.68, and one hundredth of a degree, 0.000175 radians, changes the index by about 0.00012: the four decimal digits are reliable down to the last, to within one unit. The difference between the indices of red and light blue, 0.0068, is more than fifty times this error, and the dispersion is measured with certainty. The most insidious error, Sakura remarks, is another one: the angle of the prism. A prism cut at 60.1 degrees instead of 60 shifts all the indices by about one thousandth in the same direction, and the technician checked it by measuring the angle with the same circle, reflecting light off the two faces.

## Spread {#dispersione}

For an optician, besides how much a material bends light, it matters how much it separates colours compared with how much it bends them. The measure used is the ratio between the difference of the indices for the light-blue line and for the red one, $n_F - n_C$, and the mean refraction, $n - 1$. For the clear crystal it is about 0.0148, that is about one in 68; for the green crystal about 0.0203, about one in 49. The inverse of this ratio, which opticians call the Abbe number, is about 68 for the clear crystal and 49 for the green one: the larger it is, the less the material disperses colours.

## A lens without haloes {#acromatica}

A simple lens brings colours to a focus at different points, and the difference between the focal length for red and for light blue is about the focal length divided by the Abbe number. With the clear crystal a one-metre lens would have the foci of red and light blue separated by about a centimetre and a half. By combining a converging lens of one material and a diverging lens of another, with different dispersions, two colours can be brought to the same focus: it is the principle of achromatic objectives. The condition is that the powers of the two lenses, divided by their respective Abbe numbers, cancel each other out.

With the two crystals of the planet the correction is possible, but the Abbe numbers are close, 68 and 49, and to correct the colours the two lenses must have large, opposite powers, with strongly curved surfaces. The technician concluded in the notebook that the clear crystals were good for windows and prisms, while for objectives it was better to wait for a glass with a much higher dispersion. Sakura later found that very glass, by melting quartz sand from inland with lead oxide, and that is how the colony’s first achromatic objectives were born.

## Summary {#riassunto}

The first expedition measured with the minimum deviation method, using as a reference the hydrogen lines in the light of the star, the refractive indices of two crystals of the planet: from 1.4564 to 1.4696 for the clear crystal and from 1.6150 to 1.6409 for the green one, between 656 and 410 nm. In both the index grows towards violet more and more rapidly. The Abbe numbers, about 68 and 49, measure how little the materials disperse colours. A simple lens separates the foci of the colours by about $f/V$; a pair of lenses of materials with different dispersions can correct chromatic aberration, the more easily the more different the Abbe numbers are.

## Check questions {#controllo}

::: esercizio An index from the notebook [base]
Check the index of the green crystal for the line at 486.1 nm.
>>> soluzione
$n = 2\sin(30° + 48.94°/2) = 2\sin 54.47° \approx 2 \times 0.8138 \approx 1.6276$.
:::

::: esercizio The deviation of glass [medio]
What minimum deviation would a 60° prism of glass with index 1.52 produce?
>>> soluzione
$\sin(30° + D/2) = 0.76$, so $30° + D/2 \approx 49.46°$ and $D \approx 38.9°$.
:::

::: esercizio The two foci [medio]
A lens of green crystal has a focal length of 50 cm for yellow light. How far apart are the foci of red and light blue?
>>> soluzione
About $f/V = 50/49 \approx 1.0$ cm.
:::

::: esercizio The achromatic pair [avanzato]
An objective of 2.0 dioptres is wanted, with one lens of clear crystal, $V = 68$, and one of green crystal, $V = 49$. What powers must the two lenses have?
>>> soluzione
$P_1 + P_2 = 2.0$ and $P_1/68 + P_2/49 = 0$. From the second $P_2 = -0.72P_1$, and from the first $0.28P_1 = 2.0$: $P_1 \approx 7.2$ dioptres and $P_2 \approx -5.2$ dioptres, strongly curved lenses.
:::

::: esercizio The error in the index [medio]
By how much does the index of the green crystal change, for the red line, if the minimum deviation is wrong by 0.02°?
>>> soluzione
$\cos(30° + 23.85°) = \cos 53.85° \approx 0.59$, and $\delta n = 0.59 \times 0.02 \times \pi/180 \approx 0.0002$.
:::
