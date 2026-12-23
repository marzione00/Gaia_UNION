---
id: m11
titolo: From spectrographs to PLATO
sottotitolo: The instruments that have found the worlds and those that will find them
tipo: strumento
livello: applica
minuti: 55
luogo: sito:sonda
concetti: asteroseismology; gravitational microlensing; astrometry; coronagraph
fonti: notebook of the observatory of {{colonia}}, notebook of the instruments; Book of the galaxy, chapter “Discovering exoplanets”, sections Other methods and Next steps
c-albp: 100*albedo
---

The wreck of the survey probe that fell on the glacier serves as a test bench for the photometers of the programme, and the session on the instruments is held there.

## The spectrographs {#spettrografi}

| Instrument | Precision | Notes |
|---|---|---|
| ELODIE | about ten metres per second | discovery of 51 Pegasi b, 1995 |
| HARPS | about one metre per second | La Silla, since 2003 |
| ESPRESSO | target of 0.1 metres per second | Very Large Telescope, since 2018 |
| spectrograph of the observatory | about three metres per second | {{colonia}}, since the second season |

The progress of two orders of magnitude in twenty years derives from three choices of design: the high vacuum, the thermal control to the thousandth of a degree and a source of calibration with dense and stable reference lines.

## The space photometers {#fotometri}

| Mission | Activity | Characteristic |
|---|---|---|
| CoRoT | from 2006 to 2013 | first search for transits from space |
| Kepler | from 2009 to 2018 with K2 | 150,000 stars in a fixed field, measurements every half hour |
| TESS | from April 2018 | almost all the sky in sectors of about twenty-seven days |
| PLATO | launch foreseen between the end of 2026 and the beginning of 2027 | twenty-six cameras, bright stars, asteroseismology |

The fourth row introduces a novelty of method: PLATO will measure the oscillations of the light of the stars to obtain their radius, mass and age, quantities on which the characterisation of the planets depends.

The asteroseismology exploits the acoustic waves that cross the interior of a star and make its surface vibrate with periods of minutes. The frequencies of those oscillations depend on the internal structure, and therefore on the mass, on the radius and on the age, and their measurement supplies those parameters with precisions of some parts per cent. The technique requires photometry at a rapid cadence on bright stars, a condition that orients the choice of the sample of PLATO towards stars different from those of Kepler.

## The other methods {#altri}

| Method | Sensitivity | Limit |
|---|---|---|
| gravitational microlenses | planets at some astronomical units, stars at thousands of light years | every event happens a single time |
| direct images | giants that are young and far from the star | a few tens of objects |
| astrometry | giant planets on wide orbits | precisions of thousandths of a second of arc |
| variations of the times of transit | planets in multiple systems | requires a planet that transits |

The first row describes the complementary method par excellence, because it covers the region of orbits that transits and radial velocities reach with difficulty.

The space telescope Roman, launched on 30 August 2026, will repeatedly observe millions of stars towards the centre of the Galaxy and should find with the microlenses more than a thousand planets, including free planets devoid of a star. Gaia has measured the positions of almost two billion stars, and its fourth publication of data, foreseen for 2 December 2026, will contain for the first time the temporal series of the positions, from which according to some estimates thousands of giant planets could emerge.

## The coronagraphs {#coronografi}

A coronagraph suppresses the light of the star in the focal plane of the telescope, letting that of the planet pass. The principle consists in placing a mask on the stellar image and a second mask, called a Lyot mask, in the plane of the pupil, where the light diffracted by the first concentrates on the edge. The suppression reaches today, in the laboratory trials, ratios of one ten-billionth, sufficient in principle for a planet like the Earth, and in the sky the result depends on the stability of the wavefront.

| Quantity | Typical value |
|---|---|
| suppression in the laboratory | up to one ten-billionth |
| inner working separation | from two to four widths of the stellar image |
| stability of the wavefront required | fractions of a picometre over hours |

The third row indicates the principal difficulty, because a minimal deformation of the mirror fills the suppressed region with light.

## What the next generation will seek {#prossima}

| Instrument | Objective |
|---|---|
| PLATO | rocky planets with annual periods around bright stars |
| Roman | cold planets and free planets with the microlenses |
| Gaia | census of the giants with the astrometry |
| ELT, mirror of 39 metres | radial velocities and images of nearby planets |
| Habitable Worlds Observatory | spectra of planets similar to the Earth in reflected light |

The last row describes the step that the chapter of the Book of the galaxy indicates as decisive, because the spectrum is the measurement that answers the question about life.

## What limits a spectrograph {#limiti-spettrografo}

The precision of a measurement of radial velocity depends on four factors, and the progress of the last thirty years has acted on all four. The first is the number of photons gathered, because the statistical uncertainty on the position of a line decreases as the root of their number: on a faint star no instrumental stability helps. The second is the number of lines available, which depends on the spectral type and on the resolution of the instrument: the red dwarfs offer spectra extremely rich in molecular lines in the near infrared, and to exploit them detectors sensitive to those wavelengths are needed.

The third factor is the stability of the reference in wavelength. A spectrograph compares the position of the stellar lines with that of calibration lines, and the quality of the comparison depends on how dense and stable the reference lines are: the hollow cathode lamps supply some thousands of lines, the optical frequency combs supply tens of thousands of them with positions known to enormously higher precisions. The fourth factor is the mechanical and thermal stability of the apparatus, which the modern instruments obtain by closing the optical bench under vacuum and controlling the temperature to the thousandth of a degree.

| Factor | Remedy adopted by the modern instruments |
|---|---|
| number of photons | large telescopes, long exposure times |
| number of lines | high resolution, extension to the near infrared |
| reference in wavelength | optical frequency combs |
| mechanical and thermal stability | vacuum, control to the thousandth of a degree |

The fifth factor, the stellar noise, stays today the principal limit for the small planets, and no instrumental improvement reduces it.

The spectrograph of the observatory treats the first four with modest means: the telescope gathers little light, the resolution stays medium, the reference comes from a hollow cathode lamp and the thermal stability is guaranteed by the rock instead of by an active system. Taavi Rinne estimates that a frequency comb would bring the precision from three metres per second to about one, and that beyond that value the limit would become the number of photons, resolvable only with a larger mirror.

## Questions {#esercizi}

::: esercizio The asteroseismology [base]
What does the measurement of the oscillations of a star supply?
>>> soluzione
Radius, mass and age of the star with precisions of some parts per cent, quantities on which the radius and the mass of its planets depend.
:::

::: esercizio The complementarity of the microlenses [medio]
Why do the microlenses complete the picture of the other methods?
>>> soluzione
Because they are sensitive to planets at some astronomical units from their star, a region in which transits and radial velocities lose effectiveness, and they reach stars at thousands of light years.
:::

::: esercizio The limit of the coronagraphs [avanzato]
Why does the suppression obtained in the laboratory not translate to the sky?
>>> soluzione
Because it requires a wavefront stable to fractions of a picometre for the whole duration of the observation. In the laboratory the apparatus is isolated and the source is fixed; on a space telescope the thermal variations due to the orientation with respect to the Sun, the vibrations of the mechanisms and the slow deformation of the structures produce aberrations that fill the suppressed region with light. The remedy consists in a system of active correction that measures the wavefront from the field itself and compensates it with deformable mirrors, and its effectiveness decides which planets an observatory will be able to reach.
:::

## Sources {#fonti}

Notebook of the observatory of {{colonia}}, notebook of the instruments. Book of the galaxy, chapter “Discovering exoplanets”, sections Other methods and Next steps.
