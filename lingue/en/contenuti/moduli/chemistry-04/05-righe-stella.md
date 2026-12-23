---
id: m05
titolo: The lines of the star
sottotitolo: A night of measurements at the observatory of {{pianeta}}, with the dark lines of the stellar spectrum to identify and the Rydberg constant to work out
tipo: dati
livello: applica
minuti: 45
luogo: sito:osservatorio
concetti: continuous, emission and absorption spectra; Rydberg formula and series of hydrogen; black-body radiation and Wien's law; absorption spectroscopy and Beer–Lambert law
fonti: A. Kramida, Yu. Ralchenko, J. Reader and NIST ASD Team, NIST Atomic Spectra Database, version 5, National Institute of Standards and Technology; C. E. Moore, M. G. J. Minnaert, J. Houtgast, The Solar Spectrum 2935 Å to 8770 Å, National Bureau of Standards Monograph 61, 1966; B. Edlén, The refractive index of air, Metrologia 2 (1966) 71-80; Book of the galaxy, chapter “Atomic levels and spectra”, sections “Continuous spectra and line spectra” and “The Balmer series”
---
## The observatory notebook {#quaderno}

The observatory notebook collects, night after night, the measurements of the spectrograph. Each page gives the date, the height of the star above the horizon at the moment of the exposure, and a list of lines with their wavelength and depth. The depth says what fraction of the light of the continuum is missing at the centre of the line: zero for an absent line, one for a completely black line. The measurements in this module come from a clear day, with the star recorded twice, high and low on the horizon. The task is to recognise the elements that produce the lines and to use the lines of hydrogen to verify the Rydberg formula.

## The lines measured {#misure}

Marisol Valdés notes these lines in the visible, with the star at an altitude of sixty degrees. The wavelengths are measured in the air of the dome, as is usual in astronomy.

| Line | Wavelength (nm, air) | Depth |
|---|---|---|
| 1 | 393.37 | 0.92 |
| 2 | 396.85 | 0.90 |
| 3 | 410.17 | 0.55 |
| 4 | 422.67 | 0.70 |
| 5 | 434.05 | 0.58 |
| 6 | 486.13 | 0.62 |
| 7 | 517.27 | 0.75 |
| 8 | 518.36 | 0.78 |
| 9 | 527.04 | 0.60 |
| 10 | 588.99 | 0.82 |
| 11 | 589.59 | 0.79 |
| 12 | 656.28 | 0.70 |

To identify them they are compared with the lines measured in the laboratory for some elements. Hydrogen: 656.28, 486.13, 434.05 and 410.17 nanometres. Sodium: 588.99 and 589.59. Magnesium: 516.73, 517.27 and 518.36. Neutral calcium: 422.67. Singly ionised calcium: 393.37 and 396.85. Iron: 527.04, 438.35 and 430.79.

## Identifying the elements {#identificare}

The comparison is almost immediate. Lines 3, 5, 6 and 12 are the four Balmer lines of hydrogen. Lines 10 and 11 are the yellow pair of sodium, the same as in the quay lamps. Lines 7 and 8 belong to magnesium, line 9 to iron, line 4 to neutral calcium. Lines 1 and 2, the deepest in the whole spectrum, belong to ionised calcium, that is, to calcium atoms that have lost an electron.

Two observations deserve attention. The first: the magnesium line at 516.73 nanometres is missing from the list. Marisol explains that in the spectrum of the star that line overlaps with an iron line and is recorded as a single broadened line, which she has noted separately. The second: the deepest lines are those of ionised calcium, even though calcium is much less abundant in the star than hydrogen. At a few thousand degrees most of the calcium is ionised, while hydrogen is almost all neutral and almost all in the ground state; the Balmer lines require atoms in the second level, of which there are very few. The intensity of a line therefore depends on the abundance of the element and on the temperature, which determines how many atoms are in the right level. This is how astronomers classify stars: a G-type star like this one has very strong lines of ionised calcium and hydrogen lines of medium intensity.

## Verifying the Rydberg formula {#rydberg}

To compare the Balmer lines with the formula, the wavelengths must be converted to a vacuum. In the visible the refractive index of air is about 1.00028: it is enough to multiply the measured wavelengths by this number. The results are 656.46, 486.27, 434.17 and 410.29 nanometres. For each line, with $n_1 = 2$ and $n_2 = 3, 4, 5, 6$, one calculates

$$R_\mathrm{H} = \frac{1}{\lambda_\mathrm{vacuum}}\left(\frac14 - \frac{1}{n_2^2}\right)^{-1}.$$

The four lines give values between $1.09678\cdot10^{7}$ and $1.09680\cdot10^{7}$ per metre, in agreement with one another to within two parts in a hundred thousand and with the value measured in the laboratory. Four integers and a single constant reproduce four independent measurements: it is the proof that the lines of the star are indeed those of hydrogen, and that the formula holds even more than a hundred million kilometres from the laboratory.

## The continuum and the temperature {#continuo}

Between the lines, the spectrum of the star has a continuous course with a maximum that Marisol places at around 510 nanometres, after correcting for the response of the instrument and the absorption of the atmosphere. With Wien’s law the maximum corresponds to a temperature of about 5680 kelvins, close to the {{teff|0}} kelvins obtained with more accurate methods. The difference is a reminder that a star is only an approximation of a black body: the absorption lines, very crowded in the blue, take away light unevenly and shift the apparent maximum a little.

## The lines that come from the planet {#telluriche}

The spectrograph also covers the near infrared, where broad bands appear that do not belong to the star. The notebook records the band around 2.01 micrometres at two moments of the same day.

| Altitude of the star | Air mass crossed | Fraction of light absorbed at the centre of the band |
|---|---|---|
| 60 degrees | 1.15 | 0.55 |
| 15 degrees | 3.86 | 0.93 |

The air mass is the thickness of atmosphere crossed, in units of the vertical thickness; it is about the inverse of the sine of the altitude. The band deepens when the star is low, while the sodium and calcium lines stay the same: the band arises in the atmosphere of {{pianeta}} and belongs to carbon dioxide. The numbers are consistent with the Beer-Lambert law: if the light transmitted is $e^{-\tau X}$, where $X$ is the air mass, the first measurement gives a vertical optical depth $\tau \simeq 0.69$, and the second measurement predicts a transmission of about 7 per cent, just as observed.

## Questions about the data {#esercizi}

::: esercizio Another constant [medio]
Calculate the Rydberg constant from line 6, after converting it to a vacuum, and compare it with that from line 12.
>>> soluzione
$486.13 \times 1.00028 \approx 486.27$ nanometres; $R_\mathrm{H} = 1/(486.27\cdot10^{-9} \times 0.1875) \approx 1.0968\cdot10^{7}$ per metre, the same value as for the red line to within two parts in a hundred thousand.
:::

::: esercizio The star at thirty degrees [medio]
Using the optical depth obtained in the module, predict the fraction of light absorbed at the centre of the band at 2.01 micrometres when the star is thirty degrees high.
>>> soluzione
The air mass is about 2.0; the transmission $e^{-0.69 \times 2.0} \approx 0.25$. The band absorbs about 75 per cent of the light.
:::

::: esercizio Strong lines, rare element [avanzato]
Why do the deepest lines in the spectrum belong to ionised calcium, which in the star is much less abundant than hydrogen?
>>> soluzione
The depth depends on the number of atoms in the starting level. Calcium ions absorb from their ground state, which is heavily populated; the Balmer lines start from the second level of hydrogen, occupied by a minute fraction of the atoms.
:::
