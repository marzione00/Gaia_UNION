---
id: m12
titolo: The registers of the Neis radio
sottotitolo: Data recovered from the radio receiver of the Neis probe, which sits on the plain with a fixed aerial that listened to the sky for months, to derive from the instants of the maxima of the Galaxy’s hiss the sidereal day and the length of the planet’s year, and from the intensities measured at different frequencies the proof that the emission is non-thermal and that at very low frequencies the gas of the Galaxy absorbs it
tipo: dati
livello: applica
minuti: 35
luogo: sito:sonda
concetti: radio receivers; LC oscillations; resonance and quality factor
fonti: Book of the galaxy, chapter “Induction, oscillating circuits and radio”, paragraphs “Receivers for radio astronomy” and “Listening to Jupiter”; the data of the probe are invented, with trends similar to those measured by Earth’s low-frequency satellites
---
## The probe on the plain {#sonda}

The Neis probe was one of the first machines sent to {{pianeta}}, long before the colony. It landed on a plain of regolith, opened a dipole aerial about ten metres long and for months listened to the sky with a receiver that tuned in turn to five frequencies, until its batteries gave in to the cold. Today the probe is a shell covered in dust south of {{colonia}}, but the memory of the receiver is intact. Tiziana Moretto has extracted its registers and brings them to Matilde Rovelli, beside the remains of the probe, with two questions: how long the planet’s day is with respect to the stars, and what kind of emission arrives from the Galaxy.

## The maxima of the Galaxy {#massimi}

The aerial was fixed, and the planet’s rotation made it point every day at the same regions of the sky. When the central region of the Galaxy passed above the aerial, the hiss reached its maximum. The table gives the instants of eight consecutive maxima at 5 megahertz, measured with the probe’s clock in hours from the start of the series.

| Maximum | Instant (hours) |
|---|---|
| 0 | 6.10 |
| 1 | 23.26 |
| 2 | 40.39 |
| 3 | 57.55 |
| 4 | 74.68 |
| 5 | 91.85 |
| 6 | 108.98 |
| 7 | 126.14 |

Matilde works out the intervals between one maximum and the next: 17.16, 17.13, 17.16, 17.13, 17.17, 17.13, 17.16 hours. They waver by a few hundredths, because each maximum is read on a broad curve. To reduce the error it is best to divide the total interval by the number of days: $(126.14 - 6.10)/7 = 17.149$ hours. This is the **sidereal day** of the planet, the time the planet takes to turn once with respect to the stars.

## The day of the star {#giorno}

The registers also contain the receiver pointed at the star, which marked its own maximum when the star was highest in the probe’s sky. Those maxima repeat every 17.22 hours: it is the solar day, the one the colony uses for its shifts. The difference between the two days, about 0.07 hours, a little over four minutes, is the same that Karl Jansky noticed on Earth between the 24 hours of the Sun and the 23 hours and 56 minutes of the Galaxy’s hiss. The reason is the motion of the planet along its orbit: in one day the planet advances by a small arc around the star, and to bring the star back to the same point of the sky it has to turn a little more than one full revolution.

## The length of the year {#anno}

Tiziana suggests that Matilde work out the length of the year from the two days. For a planet that rotates in the same direction in which it travels along its orbit, the three periods are linked by

$$\frac{1}{T_{\rm sid}} = \frac{1}{T_{\rm sol}} + \frac{1}{T_{\rm year}}.$$

Matilde obtains

$$\frac{1}{T_{\rm year}} = \frac{1}{17.149} - \frac{1}{17.22} \approx 0.058312 - 0.058072 = 0.000240\ \text{h}^{-1},$$

that is about 4160 hours, 173 Earth days. The value measured from the motion of the star among the constellations is 171.9 days. Matilde is a little disappointed, but Tiziana points out how delicate the calculation is: two almost equal numbers are being subtracted, and an error of one thousandth of an hour on the sidereal day changes the year by almost two and a half days. Getting the year to within a couple of days from eight maxima of a radio hiss is a good result.

## Why the maxima are broad {#larghi}

Matilde remarks that each maximum takes up almost an hour on the trace, and asks how its instant can be read with an error of a few hundredths of an hour. Tiziana explains that a short dipole receives from a broad region of the sky, tens of degrees, and that the hiss grows and falls slowly while the Galaxy crosses that region. The instant of the maximum is found by fitting a regular shape, a bell, to the curve, and taking its centre: the error on the centre is much smaller than the width of the bell, if the signal is strong compared with the noise. This is why the calculation on the seven intervals works.

## The hiss at five frequencies {#spettro}

The second table gives, for each of the five frequencies, the intensity of the hiss at its maximum, expressed as brightness temperature: the temperature a black body would need in order to emit, at that frequency, the same power.

| Frequency (MHz) | Brightness temperature (K) |
|---|---|
| 30 | $2.0\times10^{4}$ |
| 10 | $3.0\times10^{5}$ |
| 3 | $4.0\times10^{6}$ |
| 1 | $1.2\times10^{7}$ |
| 0.3 | $6\times10^{6}$ |

Matilde notices at once that the temperatures are enormous, millions of kelvins, and grow on going down in frequency. A hot gas, which emits by thermal agitation, would have the same brightness temperature at all frequencies: its own temperature. Here the temperature changes hundreds of times over from one frequency to another. Between 30 and 10 megahertz it grows 15 times over a factor of 3 in frequency, and Matilde works out a trend of about $T \propto f^{-2.5}$. This is the signature of synchrotron radiation, emitted by extremely fast electrons spiralling in the magnetic fields of the Galaxy, the same that Grote Reber recognised as non-thermal.

## The gas that absorbs {#assorbimento}

The last row breaks the rule: at 0.3 megahertz the temperature falls instead of growing. Tiziana explains that at such low frequencies the ionised gas between the stars of the Galaxy begins to absorb the radio waves, like a thickening fog. The hiss that arrives at 0.3 megahertz comes only from the nearest regions, and the maximum of the spectrum, around one megahertz, marks the point where emission and absorption balance. On Earth this part of the spectrum can be measured only with satellites, above the ionosphere. The Neis probe measured it from the ground, resting on the regolith of an airless planet. Tiziana wants to repeat the measurement with the aerials of Palo, much more sensitive, to draw a map of the ionised gas in the region of the Galaxy that surrounds the planet’s star.

## Summary {#riassunto}

The instants of the maxima of the Galaxy’s hiss recorded by the Neis probe give, averaging over seven intervals, a sidereal day of 17.149 hours, shorter than the solar day of 17.22 hours. The relation $1/T_{\rm sid} = 1/T_{\rm sol} + 1/T_{\rm year}$ gives a year of about 173 Earth days, close to the 171.9 measured by astronomy, with an error due to the subtraction of two almost equal numbers. The brightness temperatures of the hiss grow on going down in frequency as about $f^{-2.5}$, the sign of synchrotron radiation, and fall below one megahertz because of the absorption by the ionised gas of the Galaxy.

## Check questions {#controllo}

::: esercizio The daily lead [base]
By how many minutes does the maximum of the Galaxy come earlier each day than the maximum of the star, with a sidereal day of 17.149 h and a solar day of 17.22 h?
>>> soluzione
$17.22 - 17.149 = 0.071$ h, about 4.3 minutes.
:::

::: esercizio The trend of the spectrum [medio]
Work out the exponent $\alpha$ of $T \propto f^{-\alpha}$ between 10 and 3 MHz with the data of the table. Is it close to the one between 30 and 10 MHz?
>>> soluzione
$\alpha = \ln(4.0\times10^{6}/3.0\times10^{5})/\ln(10/3) = \ln13.3/\ln3.33 \approx 2.59/1.20 \approx 2.15$. It is a little smaller than 2.47: the spectrum begins to flatten, a foretaste of the absorption below one megahertz.
:::

::: esercizio The sensitivity of the year [avanzato]
If the sidereal day were 17.148 h instead of 17.149 h, what year would one obtain? What does the result teach about the precision required?
>>> soluzione
$1/17.148 - 1/17.22 \approx 0.0583158 - 0.0580720 = 0.0002438$ h⁻¹, that is about 4102 hours, 171 days. A difference of one thousandth of an hour on the sidereal day changes the year by about two and a half days: to obtain the year to the day one must know the sidereal day to a ten-thousandth of an hour.
:::
