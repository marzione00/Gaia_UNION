---
id: m08
titolo: How many worlds like ours
sottotitolo: Four positions on the most uncertain quantity of the field
tipo: dialogo
livello: approfondisci
minuti: 55
luogo: sito:stazione
concetti: biases of a method; habitable zone; statistical vetting
fonti: notebook of the observatory of {{colonia}}, minutes of the meeting of the season; Book of the galaxy, chapter “Discovering exoplanets”, section What we have found
c-albp: 100*albedo
---

The station of data collection on the northern slope houses the meetings of the season, and the minutes of the third record a discussion on the frequency of the planets similar to the Earth.

## The positions {#posizioni}

| Voice | Position |
|---|---|
| Awa Diagne | the quantity is estimated only with an explicit correction of the preferences of the method |
| Ileana Scordato | the uncertainties on the stellar radii dominate, and are to be reduced before any estimate |
| Taavi Rinne | the radial velocities will be able to confirm the candidates only for the bright stars |
| Bruno Zaccagnini | the value is to be presented to the classes as an interval instead of as a number |

The four positions concern the method of estimate, and none proposes a precise value.

## What is being talked about {#definizione}

The quantity in question is the fraction of stars that possesses at least one rocky planet in the habitable zone, and its definition contains three choices that determine its value. The first concerns the limits of the habitable zone, which vary among the authors by some tenths of an astronomical unit for a star like the Sun. The second concerns the definition of rocky, which in practice reduces to an interval of radii or of densities. The third concerns the type of stars on which the fraction is calculated, because the red dwarfs and the stars similar to the Sun give different results.

| Choice | Effect on the result |
|---|---|
| limits of the habitable zone | up to a factor of two |
| interval of radii considered rocky | up to a factor of two |
| type of stars | the red dwarfs give greater frequencies |
| treatment of the unconfirmed candidates | up to some tens per cent |

The first row explains why apparently discordant published values can refer to different populations, and the minutes recommend always reporting the three choices beside the number.

## The correction of the preferences {#correzione}

Awa Diagne sets out the procedure in four steps. First: count the planets detected in each cell of a grid of radius and period. Second: divide by the geometrical probability of transit, equal to the ratio between the stellar radius and that of the orbit, which for an annual period around a star like the Sun is worth about 0.47 per cent. Third: divide by the efficiency of the search, that is, by the fraction of planets of that cell that the algorithm would effectively have found in the data, estimated by injecting artificial transits into the real light curves. Fourth: extrapolate to the cells devoid of detections, an operation that introduces the greatest uncertainty.

| Step | Typical factor for an annual terrestrial planet |
|---|---|
| geometrical probability | about 200 |
| efficiency of detection | between 2 and 10 |
| product | between 400 and 2,000 |

The last row shows the nature of the problem: every planet detected represents between four hundred and two thousand real planets, so a count of a few objects produces an estimate with a large uncertainty.

## The knot of the discussion {#nodo}

Ileana Scordato moves the attention to the stellar radii. The depth of the transit supplies the ratio between the radii, so the radius of the planet requires the radius of the star, which is obtained from models calibrated on parallaxes, colours and spectra. An error of ten per cent on the stellar radius shifts the radius of the planet by ten per cent, and since the radius valley separates populations only thirty-three per cent apart in radius, a systematic error would shift planets from one population to the other. The work of Benjamin Fulton and collaborators of 2017 rested precisely on a redetermination of the stellar radii with spectra at high resolution.

Taavi Rinne adds the instrumental constraint. The confirmation of a terrestrial candidate requires a measurement of radial velocity with a precision of some tens of centimetres per second, reachable only on stars that are bright and quiet: the greater part of the stars of Kepler is too faint, so the candidates stay validated by the statistical route instead of confirmed by the dynamical one. The distinction counts, because the statistical validation assigns a probability and leaves a fraction of residual false positives.

## The conclusion of the meeting {#conclusione}

The minutes record three decisions. The first is to present the quantity always as an interval, accompanied by the three choices of definition. The second is to dedicate the following season to the measurement of the radii of the stars of the local sample with asteroseismology, where the oscillations are measurable. The third is to keep separate in the registers the planets confirmed dynamically and those validated statistically, counting them in two distinct columns.

| Category in the registers of the programme | Criterion |
|---|---|
| confirmed | mass measured with radial velocities or with variations of the times of transit |
| validated | probability of the alternative scenarios estimated and negligible |
| candidate | signal of transit with no complete verification |

The three rows correspond to the practice of the astronomical archives, and the programme adopts them to make its own counts comparable with the published ones.

## What the red dwarfs change in the count {#nane}

The fraction of stars with rocky planets in the habitable zone takes highly different values according to the type of star, and the red dwarfs present three advantages of measurement and one problem of interpretation. The first advantage is the depth of the transits, which grows with the inverse of the square of the stellar radius: in front of a star of 0.196 solar radii a terrestrial planet produces a transit of 2,200 parts per million instead of 84. The second is the brevity of the periods, because the habitable zone falls at fractions of an astronomical unit and the transits repeat every few days. The third is the geometrical probability, greater for tight orbits.

| Quantity for a terrestrial planet in the habitable zone | Star similar to the Sun | Red dwarf of 0.196 solar radii |
|---|---|---|
| depth of the transit | 84 parts per million | about 2,200 |
| orbital period | one year | a few days |
| probability of alignment | 0.47 per cent | some per cent |
| transits observable in a year | 1 | tens |

The four rows together produce a gain of several orders of magnitude in the ease of detection, and explain why the statistics on the red dwarfs are better constrained than those on the solar stars.

The problem of interpretation concerns the environment. A habitable zone that is narrow and close to the star involves probable synchronous rotation, exposure to intense flares and an initial history in which the star was much more luminous for hundreds of millions of years. The fraction measured therefore concerns planets that are found at the right distance, and the question on the effective habitability stays open in a different way with respect to the solar stars.

Awa Diagne sums up the situation with a distinction that the minutes report: the red dwarfs supply the best statistics on the quantity easiest to measure, and the quantity easiest to measure is also the one that says the least about the habitability. The programme therefore maintains separate counts by spectral type, instead of aggregating the sample.

## Questions {#esercizi}

::: esercizio The three choices [base]
Which choices of definition influence the fraction of stars with rocky planets in the habitable zone?
>>> soluzione
The limits of the habitable zone, the interval of radii considered rocky and the type of stars on which the fraction is calculated.
:::

::: esercizio The weight of a detection [medio]
Why does every terrestrial planet detected represent hundreds of real planets?
>>> soluzione
Because the count is to be divided by the geometrical probability of transit, about one two-hundredth for an annual orbit around a star like the Sun, and by the efficiency of detection, between a half and a tenth: the product of the two factors lies between four hundred and two thousand.
:::

::: esercizio The stellar radii [avanzato]
Why does the uncertainty on the stellar radii limit the study of the planetary populations?
>>> soluzione
Because the transit supplies only the ratio between the radius of the planet and that of the star, so every error on the second transfers in its entirety to the first. The radius valley, which separates the rocky planets from those with a gaseous envelope, falls between about 1.5 and 2 terrestrial radii, that is, between two values only thirty-three per cent apart: a systematic error of ten per cent on the stellar radii would shift an appreciable fraction of planets from one population to the other, filling or emptying the valley. For this reason the recent missions measure the stars with asteroseismology, which from the oscillations of the light supplies radius, mass and age with precisions of some parts per cent.
:::

## Sources {#fonti}

Notebook of the observatory of {{colonia}}, minutes of the meeting of the season. Book of the galaxy, chapter “Discovering exoplanets”, section What we have found.
