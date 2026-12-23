---
id: m18
titolo: Diffraction and resolving power problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the laser slit to the mass of the star, by way of the telescope on the ridge, the pupil at night, the fine grating, quartz in the diffractometer, the disc on the sensor, the probe above the base, the doublet in the second order, the rotation in the lines, the comparison with Earth’s sky, the hair, the missing orders, the planet too close to its star and the steerable dish
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: single-slit diffraction; Babinet's principle; Airy disc; Rayleigh criterion; resolution of the eye and of instruments; turbulence and adaptive optics; sampling and pixels; coronagraphs and extrasolar planets; diffraction gratings; resolving power of a grating; spectrographs and radial velocities; Bragg's law and X-rays
fonti: Book of the galaxy, chapter “Diffraction and resolving power”, paragraph “Exercises”; original problems written for this planet
c-dh: dayH
c-yy: year/365.25
c-v4: sqrt(g*(R*1000)^2/((R+400)*1000))
c-vg4: sqrt(g*(R*1000)^2/((R+400)*1000))*R/(R+400)
c-tp: 0.895/(sqrt(g*(R*1000)^2/((R+400)*1000))*R/(R+400))*1e6
c-vrot: 2*pi*R*1000/(dayH*3600)
c-dl: 2*pi*R*1000/(dayH*3600)/3e8*550e-9*1e12
c-ms: a^3/(year/365.25)^2
---
## The data {#dati}

The problems use the speed of light $c = 3.00 \times 10^{8}$ m/s, the conversion factor of 206,265 arcseconds per radian and, where nothing else is stated, visible light of 550 nm. On {{pianeta}} gravity is {{g|2}} m/s², the radius {{R|0}} km, the day lasts {{dh|2}} hours and the year about {{yy|2}} Earth years; the orbit has a radius of {{a|3}} astronomical units. Without an atmosphere, the planet’s telescopes work at their diffraction limit.

## How to check a result {#verifica}

In these problems the most frequent errors are three, and each has its own check. The first is confusing the minima of a slit with the maxima of a grating: before using $a\sin\theta = m\lambda$ or $d\sin\theta = m\lambda$ it is worth asking whether one is looking for dark bands or for lines. The second is the unit of angles: the formulas give radians, and the change to arcseconds has to be made at the end, with 206,265. The third concerns the angle of Bragg’s law, which is measured from the planes and is half the deflection of the beam. An overall check is always available: a telescope of a few tenths of a metre, in the visible, resolves a few tenths of an arcsecond, and a result far from this order of magnitude has to be checked again.

## Basic level {#base}

::: esercizio The laser slit [base]
A 633 nm laser lights a slit 0.20 mm wide. How wide is the central patch on a wall 2.5 m away?
>>> soluzione
The first minimum falls at $\sin\theta = 633 \times 10^{-9}/2.0 \times 10^{-4} \approx 3.2 \times 10^{-3}$, and the patch is $2 \times 2.5 \times 3.2 \times 10^{-3} \approx 1.6$ cm wide.
:::

::: esercizio The telescope on the ridge [base]
What is the smallest separation that a 40 cm telescope resolves at 500 nm?
>>> soluzione
$\theta_R = 1.22 \times 5.0 \times 10^{-7}/0.40 \times 206{,}265 \approx 0.31''$.
:::

::: esercizio The pupil at night [base]
At night the pupil widens to 7 mm. What Rayleigh limit would the eye have at 550 nm, and why does eyesight not improve in proportion?
>>> soluzione
$\theta_R = 1.22 \times 550 \times 10^{-9}/7 \times 10^{-3} \times 206{,}265 \approx 20''$. Eyesight stays at around one arcminute, because the retina samples the image with cells that are too far apart and because with a wide pupil the optical defects of the eye grow.
:::

::: esercizio The fine grating [base]
A grating has 1000 grooves per millimetre. At what angle does the first order of light of 600 nm fall, and does the second exist?
>>> soluzione
$d = 1$ µm, $\sin\theta = 0.60$ and $\theta \approx 36.9°$. The second order would require $\sin\theta = 1.2$, and is missing.
:::

::: esercizio Quartz in the diffractometer [base]
A family of planes of quartz has a distance of 0.426 nm. At what angle $2\theta$ does its reflection fall with the X-rays of copper, of 0.154 nm?
>>> soluzione
$\sin\theta = 0.154/(2 \times 0.426) \approx 0.181$, $\theta \approx 10.4°$ and $2\theta \approx 20.8°$.
:::

## Intermediate level {#medio}

::: esercizio The disc on the sensor [medio]
A camera with a focal ratio of 8 photographs a star at 650 nm on a sensor with pixels of 3.45 µm. How large is the diameter of the Airy disc in pixels, and does the sampling satisfy the Nyquist criterion?
>>> soluzione
The radius is $1.22 \times 650 \times 10^{-9} \times 8 \approx 6.3$ µm, the diameter about 12.7 µm, that is about 3.7 pixels. Nyquist requires pixels of at most $\lambda f/(2D) = 650 \times 10^{-9} \times 8/2 = 2.6$ µm: with 3.45 µm the sampling is a little insufficient.
:::

::: esercizio The probe above the base [medio]
A probe with a 30 cm telescope orbits at 400 km above the planet. What detail does it distinguish on the ground, and how long can an exposure last at most without blurring?
>>> soluzione
The detail is $1.22 \times 550 \times 10^{-9} \times 4 \times 10^{5}/0.30 \approx 0.89$ m. With the gravity and the radius of the planet the probe orbits at about {{v4|0}} m/s and the ground runs by beneath it at about {{vg4|0}} m/s, so the exposure must last less than about {{tp|0}} microseconds.
:::

::: esercizio The doublet in the second order [medio]
A grating of 300 grooves per millimetre is lit over 5.0 cm. What difference in wavelength does it distinguish at 600 nm in the second order?
>>> soluzione
$N = 300 \times 50 = 15{,}000$, $R = 2N = 30{,}000$ and $\Delta\lambda = 600/30{,}000 = 0.020$ nm.
:::

::: esercizio The rotation in the lines [medio]
By how much is a line at 550 nm shifted by the velocity of a telescope placed on the planet’s equator, due to the rotation?
>>> soluzione
The velocity at the equator is about {{vrot|0}} m/s, and the shift $\lambda v/c$ is about {{dl|2}} picometres, an enormous amount compared with the shifts produced by planets, which has to be subtracted with care.
:::

::: esercizio The comparison with Earth’s sky [medio]
At an observatory on Earth the Fried parameter is 12 cm at 500 nm. How much sharper, at the same wavelength, is the planet’s 1.20 m telescope?
>>> soluzione
The seeing is $\lambda/r_0 \approx 5.0 \times 10^{-7}/0.12 \times 206{,}265 \approx 0.86''$, the Rayleigh limit of the telescope $1.22 \times 5.0 \times 10^{-7}/1.20 \times 206{,}265 \approx 0.105''$: about eight times sharper.
:::

## Advanced level {#avanzato}

::: esercizio The hair [avanzato]
A hair lit with a 532 nm laser gives on a screen 2.0 m away minima 3.0 cm apart. How thick is the hair?
>>> soluzione
By Babinet’s principle it diffracts like a slit of the same width, with minima $\lambda L/a$ apart. So $a = 532 \times 10^{-9} \times 2.0/0.030 \approx 35$ µm.
:::

::: esercizio The missing orders [avanzato]
In a grating the slits are a quarter as wide as the spacing. Which orders are missing, and what is the envelope of the single slit in the second order?
>>> soluzione
With $d = 4a$ orders 4, 8, 12 are missing. In the second order $\alpha = \pi a \sin\theta/\lambda = 2\pi a/d = \pi/2$, and the envelope is $(\sin(\pi/2)/(\pi/2))^2 = 4/\pi^2 \approx 0.41$.
:::

::: esercizio The planet that is too close [avanzato]
A planet orbits at 1 astronomical unit from a star 10 parsecs away, and appears at $0.1''$ from the star. At how many times $\lambda/D$ does it fall for the 1.20 m telescope at 550 nm? What diameter would be needed for it to fall at three times $\lambda/D$?
>>> soluzione
$\lambda/D \approx 0.0945''$, so the planet falls at about $1.06\,\lambda/D$, inside the first dark ring of the star. For three times $\lambda/D$ we need $D = 3\lambda/\theta = 3 \times 550 \times 10^{-9}/4.85 \times 10^{-7} \approx 3.4$ m.
:::

::: esercizio The mass of the star [avanzato]
From the radius of the orbit and the length of the planet’s year, what is the mass of the star, in solar masses?
>>> soluzione
With $a$ in astronomical units and $P$ in years, Kepler’s third law gives $M = a^3/P^2$, that is about {{ms|2}} solar masses.
:::

::: esercizio The steerable dish [avanzato]
A steerable dish of 200 m is being designed on the planet. What sharpness does it have at 21 cm, and how much area does it gain compared with a dish of 100 m on Earth?
>>> soluzione
$\theta_R = 1.22 \times 0.21/200 \approx 1.3 \times 10^{-3}$ rad, about $4.4'$, half that of the 100 m dish; the area grows with the square of the diameter and is four times as large.
:::
