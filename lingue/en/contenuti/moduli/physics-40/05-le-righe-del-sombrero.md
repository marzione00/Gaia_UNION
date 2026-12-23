---
id: m05
titolo: The lines of the Sombrero
sottotitolo: Experiment carried out on the dark headland beside the remains of a radio lighthouse, where a small telescope with a slit spectrograph gathers for an hour the light of a distant galaxy, to measure the shift of its lines, derive its speed as Slipher did more than a century ago and understand what that speed says, and what it leaves unsaid, about the distance
tipo: esperimento
livello: applica
minuti: 45
luogo: sito:faro
concetti: expansion and the Hubble-Lemaître law; cosmological redshift
fonti: Book of the galaxy, chapter “Particles, expansion and the Big Bang”, paragraph “The expansion of the universe”; the colony’s measurements are invented
c-vo: 2*pi*a*1.496e11/(year*86400)/1000
c-dk: 393.37*(1+1023/299792)
c-dn: 588.995*(1+1023/299792)
c-dm: 518.36*(1+1023/299792)
---
## The Momar headland {#momar}

The Momar radio lighthouse guided the ships of the first expedition to the site of {{colonia}}, a little over a kilometre from the base. Four years ago the tower collapsed, and the headland on which it stood has remained the darkest place near the city, far from the lights and sheltered from the sea wind. Teodolinda Sanseverino takes there the colony’s small portable telescope, a thirty-centimetre mirror, with a slit spectrograph and a cooled digital camera. Mirko Bellotti and Kesaru help her to set it up. The night’s target is a galaxy seen almost edge-on, with a bright central bulge and a thin dark band of dust, called the Sombrero for its shape. In 1913 Vesto Slipher measured its speed and found about a thousand kilometres per second, the greatest recorded until then. Teodolinda proposes repeating his measurement.

## Setting up {#montaggio}

The experiment is carried out in six steps.

1. The telescope is pointed at the galaxy and its nucleus, the brightest part, is brought onto the slit of the spectrograph, which lets through a thin strip of its image.
2. The spectrum of the galaxy is recorded with exposures of ten minutes, for an hour in all, guiding the telescope with care so that the nucleus stays on the slit.
3. Immediately before and immediately after, the spectra of a neon lamp and of a hydrogen lamp, mounted in front of the slit, are recorded: their lines, of known wavelength, serve to calibrate the wavelength scale.
4. The exposures of the galaxy are added together and the light of the sky, measured in the part of the slit that falls outside the galaxy, is subtracted.
5. The strongest absorption lines, produced by the atmospheres of its billions of stars, are picked out in the galaxy’s spectrum, and their position is measured with the calibrated scale.
6. Each line is compared with the wavelength measured in the laboratory and the shift is calculated.

## The measurements {#misure}

The spectrum of the galaxy, after an hour, shows a yellowish continuum with a few clearly recognisable dark lines. Mirko measures them and fills in the table.

| line | in the laboratory (nm) | in the galaxy (nm) | shift (nm) |
|---|---|---|---|
| ionised calcium, K | 393.37 | {{dk|2}} | 1.34 |
| magnesium, b | 518.36 | {{dm|2}} | 1.77 |
| sodium, D | 589.00 | {{dn|2}} | 2.01 |

All the lines are shifted towards the red, and the shift grows with the wavelength, as must happen if all wavelengths lengthen by the same factor. The ratio between shift and wavelength is about 0.00341 for all three.

## Why those very lines {#righe}

Kesaru asks why Mirko looked for calcium, magnesium and sodium in particular. Teodolinda explains that the light of the Sombrero comes above all from its large central bulge, populated by old stars, orange and red giants, colder than the colony’s star. In the atmospheres of these stars the atoms of ionised calcium, of magnesium and of sodium absorb certain precise wavelengths very effectively, and the dark lines that result are the most marked in the spectrum. When the light of billions of stars is added together, those lines stay visible even when the others blur.

The names of the lines are more than two centuries old. In 1814 Joseph von Fraunhofer, studying the spectrum of the Sun with a prism of his own making, counted hundreds of dark lines and marked the most evident with letters: K for one of the two lines of ionised calcium in the violet, b for the magnesium group in the green, D for the sodium pair in the yellow. Only decades later did Kirchhoff and Bunsen show that each line belongs to a precise element. Mirko remarks that the same table by Fraunhofer, compiled while looking at the Sun, now serves to measure by how much the space between the planet and a distant galaxy has dilated.

## From the line to the speed {#velocita}

For so near a galaxy the shift is small, and the speed of recession is $v\approx cz$:
$$v\approx299{,}792\ \text{km/s}\times0.00341\approx1020\ \text{km/s}.$$
Teodolinda points out that the measurement also contains the motion of the planet. The planet circles its star at about {{vo|1}} kilometres per second, and depending on the season it approaches the galaxy or recedes from it; the correction, calculated from the planet’s position on its orbit that night, changes the speed by a few tens of kilometres per second at most. The corrected result, about 1023 kilometres per second, matches the value of the catalogues on Earth, around 1024.

Kesaru asks how a thirty-centimetre mirror can do in one night what took Slipher many nights with a larger telescope. Teodolinda answers that the credit goes to the digital camera: Slipher’s photographic plates recorded about one photon in a hundred, modern sensors almost all of them.

## Speed and distance {#distanza}

With the Hubble-Lemaître law, at 70 kilometres per second per megaparsec, a speed of 1023 kilometres per second would correspond to a distance of about 14.6 megaparsecs. Direct measurements of the distance of the Sombrero, based on the luminosity of its brightest giant stars, give instead about 9.5 megaparsecs. The experiment is correct, and the difference has another cause: at such small distances every galaxy also has a peculiar motion, of a few hundred kilometres per second, due to the attraction of the neighbouring galaxies, and the Hubble-Lemaître law holds only on average. Teodolinda concludes that a well-measured speed says where a galaxy is only when the galaxy is distant enough for the expansion to dominate, beyond a few tens of megaparsecs.

Before taking down the telescope, Mirko points it out of curiosity at the Andromeda galaxy, which is much brighter, and records its spectrum for a few minutes. The lines are shifted towards the blue: Andromeda is approaching. Teodolinda reminds him that this was precisely Slipher’s first measurement, in 1912.

## Check questions {#controllo}

::: esercizio The speed from sodium [base]
The D line of sodium, at 589.00 nm in the laboratory, appears at 591.01 nm. What is the speed of recession?
>>> soluzione
$z=2.01/589.00\approx0.00341$, and $v\approx299{,}792\times0.00341\approx1023$ km/s.
:::

::: esercizio The correction for the planet [medio]
The planet moves at {{vo|1}} km/s. If that night its velocity has a component of 18 km/s towards the galaxy, how should the measured speed be corrected?
>>> soluzione
The motion of the planet towards the galaxy reduces the observed shift: 18 km/s must be added to the measured speed to obtain the speed relative to the system’s star.
:::

::: esercizio Andromeda [base]
Andromeda is approaching at about 300 km/s. Where does the K line of calcium, at 393.37 nm in the laboratory, appear?
>>> soluzione
$\Delta\lambda=393.37\times300/299{,}792\approx0.39$ nm towards the blue: at about 392.98 nm.
:::
