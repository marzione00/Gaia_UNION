---
id: m05
titolo: The ruler of light
sottotitolo: Experiment in the dark shed of the abandoned greenhouses of Verse, where a student projects the fringes of two slits at different distances, measures the wavelength of a red laser and of a green one with a tape measure and a ruler, assesses which measurement weighs most on the uncertainty and then uses the known wavelength to measure the distance between two slits invisible to the naked eye
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre-abbandonate
concetti: Young's experiment; path difference; coherence; length measurements with light
fonti: Book of the galaxy, chapter “Interference and interferometers”, paragraphs “Young’s experiment” and “An experiment: the fringes of two slits”; the measured values are invented
---
## The Verse shed {#capannone}

The Verse greenhouses were abandoned when {{colonia}} moved its crops under larger domes, and their tool shed, pressurised and windowless, is now a laboratory of the school. Nicolò Arena sets up in it a bench more than four metres long: at one end two laser pointers, one red and one green, fixed to a support; in front of the lasers a slide with pairs of slits; at the other end a graph paper screen on a carriage that can slide. Before starting, Nicolò measures with the school microscope the distance between the two slits of the first pair: 0.250 millimetres, with an uncertainty of five thousandths of a millimetre.

## The procedure {#procedimento}

For each position of the screen Nicolò measures the distance $L$ between the slide and the screen with a tape measure, then marks on the graph paper the centres of two bright fringes ten intervals apart and measures the distance between them with a ruler. Measuring ten intervals instead of one divides the reading error of the ruler by ten. The distance between two successive fringes is a tenth of the measurement, and the wavelength is obtained from

$$\lambda = \frac{d\,\Delta y}{L}.$$

The measurements are made in the dark, with eyes adapted to it, and of the lasers Nicolò observes only the light scattered by the paper, never the direct beam.

## The data of the red laser {#rosso}

| $L$ (m) | Ten intervals (mm) | $\Delta y$ (mm) | $\lambda$ (nm) |
|---|---|---|---|
| 1.50 | 39.2 | 3.92 | 653 |
| 2.00 | 52.1 | 5.21 | 651 |
| 3.00 | 78.0 | 7.80 | 650 |
| 4.00 | 104.3 | 10.43 | 652 |

The four measurements give a mean of 651.5 nanometres, with a spread of a little more than a nanometre. The distance between the fringes grows in proportion to the distance of the screen, as expected: when $L$ doubles from two to four metres, $\Delta y$ doubles to within the reading error.

## What weighs on the uncertainty {#incertezza}

The spread of the four measurements, a nanometre and a bit, is deceptive: they all use the same distance between the slits, and an error in $d$ shifts them all in the same direction. Nicolò assesses the weight of each measurement. The distance of the screen is known to a millimetre in metres, one part in a thousand. The distance of ten intervals is read to half a millimetre over a few centimetres, one per cent or less. The distance between the slits is known to five thousandths in 250 thousandths of a millimetre: two per cent. It is this last one that dominates. The wavelength of the red laser is therefore $652 \pm 13$ nanometres, compatible with the 650 nanometres stated by the manufacturer. To improve the measurement it is better to measure the slits more accurately than to repeat the measurements on the screen.

## The line of the data {#retta}

To calculate the wavelength point by point and take the mean is the simplest procedure. There is a more instructive one: to plot the four distances between the fringes against the distance of the screen. If the formula is right, the points lie on a straight line through the origin, with slope $\lambda/d$. The line that best fits the four points has a slope of 2.603 millimetres of fringe spacing for every metre of distance, and cuts the vertical axis at 0.006 millimetres, a value compatible with zero within the reading error. Multiplying the slope by the distance between the slits we obtain a wavelength of about 651 nanometres, in agreement with the mean.

The value of the line lies in what it reveals. If Nicolò had measured all the distances from the edge of the support instead of from the slide, always wrong by a few centimetres in the same direction, each wavelength calculated on its own would have been a little wrong, and the mean would have inherited the error. The line, instead, would have cut the axis at a point far from the origin, giving the mistake away, and its slope would have stayed right, because a constant error in $L$ shifts the line without tilting it. The intercept of 0.006 millimetres corresponds to an error in the distance of the screen of about two millimetres: the distance was being measured from the right point.

## The green laser {#verde}

With the green laser and the screen at three metres, ten intervals measure 63.7 millimetres: $\Delta y = 6.37$ millimetres and $\lambda \approx 531$ nanometres, against the 532 stated. The ratio between the fringe distances of the two lasers, $7.80/6.37 \approx 1.22$, is equal to the ratio between the wavelengths, whatever the distance between the slits: in a comparison between two colours the error in $d$ cancels out, and the relative measurement is precise to one per cent.

## The invisible slits {#invisibili}

On the slide there is a second pair of slits, so thin and close together that with the school microscope they cannot be told apart well. Nicolò turns the method round: he uses the green laser, whose wavelength he now knows, and measures the fringes to obtain the distance between the slits. With the screen at three metres, ten intervals measure 31.8 millimetres, and

$$d = \frac{\lambda L}{\Delta y} = \frac{532 \times 10^{-9} \times 3.00}{3.18 \times 10^{-3}} \approx 0.50\ \text{mm}.$$

Light has become a ruler for measuring objects that the plastic ruler does not see. It is the same principle by which, at the beginning of the twentieth century, physicists measured the distance between the atoms of crystals, using the planes of atoms as slits and X-rays as light.

## Summary {#riassunto}

By projecting the fringes of two slits 0.250 mm apart at distances from 1.5 to 4 m and measuring ten intervals at a time, Nicolò obtains for the red laser $\lambda = 652 \pm 13$ nm, with the measurements proportional to $L$ as expected. The uncertainty is dominated by the distance between the slits, and the spread of the measurements underestimates it. The green laser gives 531 nm, and the ratio between the fringes of the two lasers, which is independent of $d$, is precise to one per cent. With the known wavelength, the fringes of a second pair of slits reveal their distance, about 0.50 mm.

## Check questions {#controllo}

::: esercizio A measurement at 2.5 m [base]
What distance between the fringes do you expect for the red laser with the screen at 2.50 m?
>>> soluzione
$\Delta y = \lambda L/d = 6.52 \times 10^{-7} \times 2.50/2.5 \times 10^{-4} \approx 6.5$ mm.
:::

::: esercizio The relative uncertainty [medio]
If the distance between the slits were known to a thousandth of a millimetre, what would the uncertainty in the wavelength be?
>>> soluzione
$0.001/0.250 = 0.4\%$, and with the 1% of the reading on the screen the overall uncertainty would fall to about 1%, that is about 7 nm.
:::

::: esercizio Slits further apart [medio]
With the slits 0.50 mm apart and the red laser, at what distance must the screen be placed to have fringes 5 mm apart?
>>> soluzione
$L = d\Delta y/\lambda = 5 \times 10^{-4} \times 5 \times 10^{-3}/6.52 \times 10^{-7} \approx 3.8$ m.
:::
