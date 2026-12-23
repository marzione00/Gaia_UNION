---
id: m15
titolo: The pixels of the probe
sottotitolo: Bridge between physics and information theory beside the remains of the Caver probe, whose camera had pixels a little too large for its telescope, to follow the sampling theorem from the sounds of music discs to the images of telescopes, understand what is lost when pixels are too large, how it is recovered by shifting the camera by fractions of a pixel and how much information can really come down from an orbit along a radio link
tipo: ponte
livello: approfondisci
minuti: 40
luogo: sito:sonda
concetti: sampling and pixels; Rayleigh criterion; Airy disc
fonti: Book of the galaxy, chapter “Diffraction and resolving power”, paragraph “Pixels and sampling”; for the work of Nyquist and of Shannon, their publications of 1928, 1948 and 1949; the probe and its images are invented
---
## The remains of Caver {#resti}

The Caver probe is the same one that the first expedition put into orbit to photograph the planet, and that years later, when its propellant was used up, fell on a plain a few hours from {{colonia}}. Its remains are scattered over a few hundred metres; the camera, protected by a sturdy casing, is almost intact. Ettore Valsecchi, who with Ludovica Ferrandi has already estimated what the probe could see of the Gisil crater, is now studying its heart: the sensor, a grid of millions of pixels, each of which recorded on the ground a square of forty centimetres on a side. The probe’s telescope distinguished finer details. What was being lost between one pixel and the next?

## The sampling theorem {#teorema}

The question is an old one, and the answer came from telecommunications engineers. Between the 1920s and the 1940s, studying how to transmit signals along telegraph and telephone lines, Harry Nyquist and then Claude Shannon proved a theorem of surprising generality. A signal that contains no oscillations faster than a certain greatest frequency can be reconstructed without losses from its values taken at regular intervals, provided that there are at least two samples for every cycle of the greatest frequency. With fewer samples, fast oscillations disguise themselves as slow oscillations absent from the true signal, a phenomenon called aliasing.

The theorem is everywhere in technology. The human ear hears sounds up to about twenty thousand oscillations per second, and digital music discs record sound with 44,100 samples per second, a little more than double. In films, turning cartwheels sometimes seem to stand still or to turn backwards: the camera samples the motion of the spokes too slowly, and a fast rotation disguises itself as a slow one. In digital photographs of a finely woven fabric wavy bands that do not exist sometimes appear, children of the same phenomenon.

## The sampling of an image {#immagine}

For a telescope the greatest frequency is set by diffraction. A circular aperture of diameter $D$ transmits details up to a greatest spatial frequency of $D/\lambda$ cycles per radian: structures with a period shorter than $\lambda/D$ are wiped out by the optics itself, before they reach the sensor. Applied to the image, the sampling theorem requires at least two pixels for every period $\lambda/D$, that is pixels with an angular size

$$p \le \frac{\lambda}{2D}.$$

The Caver telescope, of 25 centimetres, had at 550 nanometres a ratio $\lambda/D$ of about $2.2 \times 10^{-6}$ radians, and the Nyquist limit required pixels of $1.1 \times 10^{-6}$ radians. The probe’s pixels, forty centimetres seen from 250 kilometres, covered $1.6 \times 10^{-6}$ radians: about one and a half times too much. The image was undersampled, and the finest details that the telescope transmitted were in part confused.

## The same problem as Hubble {#hubble}

Ettore discovers that the probe was in good company. The visible-light channel of the main camera of the Hubble space telescope has pixels of about $0.0395''$ on the sky, while at 550 nanometres Hubble’s ratio $\lambda/D$ is $0.047''$ and the Nyquist limit $0.024''$: in the visible the camera undersamples by a factor close to 1.7, and sampling becomes complete only beyond about 920 nanometres. Designers choose pixels larger than the limit for good reasons: small pixels gather few photons each, add electronic noise and reduce the field framed by a sensor of given size.

## Shifting by half a pixel {#dithering}

The lost information is recovered with a trick. Between one exposure and the next the telescope is shifted by a fraction of a pixel, half a pixel in one direction, half in the other. Each exposure samples the same image at different points, and the exposures together contain more closely spaced samples than a single one. Astronomers call the procedure dithering, and they combine the exposures with algorithms that reconstruct a finer grid than that of the sensor. The most widely used, called drizzle, was born in the mid-1990s to combine the hundreds of exposures of the Hubble Deep Field, the first deep image of an almost empty patch of sky, full of distant galaxies.

The Caver probe, luckily, passed over the same region many times, on slightly shifted orbits. Ettore collects from the archive twelve images of the Gisil crater, taken from slightly different positions, and combines them with a drizzle-type program on a grid of twenty centimetres. The two tracks of the rovers, which in the single images were slightly jagged lines, become sharp lines, and beside one of them the mark of a halt appears, which the single images had blurred.

## The information that comes down {#canale}

Shannon did not stop at sampling. In 1948 he also found how much information can pass along a communication channel disturbed by noise: with a band of frequencies $B$ and a ratio between the power of the signal and that of the noise $S/N$, at most

$$C = B\log_2\!\left(1 + \frac{S}{N}\right)$$

bits per second. For the probe the limit was a concrete one. Its transmitter worked with a band of one million hertz, and at the ground station the signal was about ten times more powerful than the noise: at most about three and a half million bits per second. An image of sixteen million pixels, with twelve bits per pixel, contains about two hundred million bits, and required almost a minute of transmission in the best conditions. This is why the probe compressed the images before sending them, eliminating repetitions without losing detail, and kept on board only the most interesting areas.

## Two sides of the same idea {#facce}

Ettore notices that diffraction and Shannon’s theorem say the same thing in different words. The aperture of a telescope is a filter that lets through spatial frequencies up to $D/\lambda$, as a telephone line lets through frequencies up to a limit. The sensor samples, like a digital recorder. Noise limits how much information is extracted from each sample. An astronomical image is a message that has arrived from the star through a channel made of optics, pixels and noise, and information theory measures how much of that message is preserved.

## Summary {#riassunto}

The sampling theorem, proved by Nyquist and by Shannon, states that a signal without frequencies higher than a maximum can be reconstructed from at least two samples per cycle; with fewer samples aliasing appears, as in the wheels that seem to turn backwards. A telescope of diameter $D$ transmits spatial frequencies up to $D/\lambda$, and pixels must be at most $\lambda/(2D)$: the Caver probe undersampled by a factor of about 1.5, Hubble in the visible by about 1.7. By shifting the exposures by fractions of a pixel and combining them with algorithms such as drizzle, born for the Hubble Deep Field, the information is recovered. Shannon’s theorem on channels, $C = B\log_2(1 + S/N)$, limits how much information comes down from orbit.

## Check questions {#controllo}

::: esercizio The music disc [base]
With 44,100 samples per second, what is the greatest frequency that a digital music disc can record?
>>> soluzione
Half of that, 22,050 hertz, a little beyond the limit of hearing.
:::

::: esercizio Complete sampling [medio]
From what wavelength upwards did the pixels of the Caver probe, of $1.6 \times 10^{-6}$ radians, completely sample the image of the 25 cm telescope?
>>> soluzione
We need $\lambda/(2D) \ge p$, that is $\lambda \ge 2Dp = 2 \times 0.25 \times 1.6 \times 10^{-6} = 8 \times 10^{-7}$ m, 800 nm.
:::

::: esercizio The noisier channel [avanzato]
If the probe’s signal had been as powerful as the noise, how long would the same image of two hundred million bits have taken, with the same band?
>>> soluzione
$C = 10^{6}\log_2 2 = 10^{6}$ bits per second, and the image would have taken about 200 seconds, more than three minutes.
:::
