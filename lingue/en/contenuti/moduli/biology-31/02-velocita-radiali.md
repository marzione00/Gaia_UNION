---
id: m02
titolo: Radial velocities
sottotitolo: From the Doppler effect to the minimum mass of a planet
tipo: capitolo
livello: applica
minuti: 70
luogo: base
concetti: radial velocity; Doppler effect; semi-amplitude; minimum mass
fonti: notebook of the observatory of {{colonia}}, module of the velocities; A. M. Shaw, Astrochemistry, paragraph 7.8; Book of the galaxy, chapter “Discovering exoplanets”, section Radial velocities
c-albp: 100*albedo
c-dayh: dayH
---

The instrumental base under the crest houses the spectrograph of the programme, and the session on the radial velocities is held there.

## The principle {#principio}

The star and the planet orbit around the common centre of mass with the same period, so the star approaches and moves away from the observer periodically. The lines of its spectrum shift accordingly towards the blue and towards the red, and from the shift the component of the velocity along the line of sight is obtained, called radial velocity. A periodic variation of that component indicates the presence of a companion, and the method works even when the planet passes far from the stellar disc, because it requires only a component of the motion along the line of sight.

| Quantity | Relation |
|---|---|
| Doppler shift | the ratio between the variation of wavelength and the wavelength equals the ratio between the velocity and that of the light |
| semi-amplitude | $K=\left(\dfrac{2\pi G}{P}\right)^{1/3}\dfrac{m\sin i}{M^{2/3}}$ |
| quantity measured | the product of the mass by the sine of the inclination, that is, a minimum mass |

The third row indicates the structural limit of the method, and the module on the errors takes it up again because it is forgotten with ease.

## The orders of magnitude {#ordini}

| System | Semi-amplitude | Period |
|---|---|---|
| Sun and Jupiter | about 12.5 metres per second | almost twelve years |
| Sun and Earth | about 9 centimetres per second | one year |
| 51 Pegasi and its planet | about 56 metres per second | 4.23 days |
| {{stella}} and {{pianeta}} | 2.07 metres per second | {{year|4}} days |

The third row explains the first discovery: a massive planet in a tight orbit produces a large signal, and the hot Jupiters were therefore the first to be found.

The fourth row deserves a comparison with the second. {{pianeta}} has a mass of {{MRel|3}} times the terrestrial one, a little more than that of the Earth, and produces a signal twenty-three times greater: the gain comes from the light star, whose mass appears in the denominator raised to two thirds, and from the tight orbit, whose short period appears in the numerator raised to minus one third. The module on the demonstration obtains the relation and discusses its exponents.

## The measurements {#misure}

| Quantity | Value |
|---|---|
| shift produced by one metre per second on a line at 500 nanometres | about 1.7 femtometres |
| fraction of the wavelength | about one three-hundred-millionth |
| lines combined in one measurement | thousands |

The last row indicates the road followed to reach that precision: no single line suffices, and the measurement combines the information of the whole spectrum.

| Spectrograph | Precision | Notes |
|---|---|---|
| ELODIE | about ten metres per second | with it 51 Pegasi b was found in 1995 |
| HARPS | about one metre per second | in operation since 2003 at La Silla |
| ESPRESSO | target of 0.1 metres per second | at the Very Large Telescope since 2018 |

The three rows cover twenty years of instrumental progress, with a gain of two orders of magnitude.

The instruments of this class work under vacuum, at a controlled temperature, with a source of calibration that supplies a grid of reference lines. The spectrograph of the observatory belongs to a lower class, with a precision of three metres per second, sufficient for the hot Jupiters of the nearby stars and insufficient for a planet like {{pianeta}}: the signal of 2.07 metres per second stays below the threshold, and the programme cites it as an example of a measurement just out of reach.

::: figura libro-ampiezze
{"w":760,"h":250,"items":[{"t":"text","p":[256,44],"s":"51 Pegasi b","c":"ax","size":11,"a":"end"},{"t":"rect","p":[270,33,393.6,14],"c":"force","r":3},{"t":"text","p":[671.6,44],"s":"56 m/s","c":"force","size":10,"a":"start"},{"t":"text","p":[256,80],"s":"Jupiter around the Sun","c":"ax","size":11,"a":"end"},{"t":"rect","p":[270,69,325.2,14],"c":"force","r":3},{"t":"text","p":[603.2,80],"s":"12.5 m/s","c":"force","size":10,"a":"start"},{"t":"text","p":[256,116],"s":"Earth around a red dwarf","c":"ax","size":11,"a":"end"},{"t":"rect","p":[270,105,234.2,14],"c":"force3","r":3},{"t":"text","p":[512.2,116],"s":"1.7 m/s","c":"force3","size":10,"a":"start"},{"t":"text","p":[256,152],"s":"Earth around the Sun","c":"ax","size":11,"a":"end"},{"t":"rect","p":[270,141,99.7,14],"c":"force2","r":3},{"t":"text","p":[377.7,152],"s":"0.089 m/s","c":"force2","size":10,"a":"start"},{"t":"line","p":[585,26,585,184],"c":"force4","w":1.3,"dash":true},{"t":"text","p":[588,218],"s":"ELODIE, 1995","c":"force4","size":9,"a":"start"},{"t":"line","p":[480,26,480,184],"c":"force4","w":1.3,"dash":true},{"t":"text","p":[483,218],"s":"HARPS, 2003","c":"force4","size":9,"a":"start"},{"t":"line","p":[375,26,375,184],"c":"force4","w":1.3,"dash":true},{"t":"text","p":[378,218],"s":"ESPRESSO, target","c":"force4","size":9,"a":"start"},{"t":"line","p":[270,184,690,184],"c":"ax","w":1.2},{"t":"line","p":[270,180,270,188],"c":"ax","w":1.2},{"t":"text","p":[270,202],"s":"0.01","c":"muted","size":10},{"t":"line","p":[375,180,375,188],"c":"ax","w":1.2},{"t":"text","p":[375,202],"s":"0.1","c":"muted","size":10},{"t":"line","p":[480,180,480,188],"c":"ax","w":1.2},{"t":"text","p":[480,202],"s":"1","c":"muted","size":10},{"t":"line","p":[585,180,585,188],"c":"ax","w":1.2},{"t":"text","p":[585,202],"s":"10","c":"muted","size":10},{"t":"line","p":[690,180,690,188],"c":"ax","w":1.2},{"t":"text","p":[690,202],"s":"100","c":"muted","size":10},{"t":"text","p":[480,238],"s":"semi-amplitude K, m/s, logarithmic scale","c":"muted","size":11}]}
---
Semi-amplitude of the radial velocity produced by some planets, on a logarithmic scale, compared with the precision of three spectrographs. A planet like the Earth around a star like the Sun stays below the present precision; around a light red dwarf, with a narrower orbit, the signal grows by a factor of twenty.
:::

## The limit that comes from the star {#stella}

| Stellar phenomenon | Effect on the apparent velocity |
|---|---|
| spots that rotate with the star | up to some metres per second |
| granulation of the surface | some tens of centimetres per second |
| acoustic oscillations | some tens of centimetres per second |

The first row constitutes today the principal limit for the small planets, because a spot that enters and leaves the visible disc deforms the spectral lines and imitates a Doppler shift.

The distinction between a planetary signal and a stellar signal passes through three checks. The first concerns the period: a spot produces a signal with the period of rotation of the star or with its submultiples, so a planetary signal with a different period stays credible. The second concerns the dependence on the wavelength: the spots, colder than the photosphere, produce different effects in the blue and in the red, while a Doppler shift acts equally on all the lines. The third concerns the form of the lines, which a spot deforms in an asymmetrical way measurable with the so-called bisector.

In the red dwarfs the problem worsens, because these stars have intense magnetic fields, extensive spots and slow rotations, with periods of weeks or months. Awa Diagne notes that precisely the stars most favourable for the amplitude of the signal are the noisiest, and that the balance between the two effects is to be evaluated case by case instead of being assumed a priori.

## Why the method stays indispensable {#indispensabile}

The method of the transits has produced the greater part of the confirmed planets, and the radial velocities stay indispensable for three reasons. The first is the mass, which the transits leave undetermined, and without it the density and every indication on the composition are lacking. The second is the verification of the candidates, because a signal of radial velocity with the period of the transit excludes almost all the false positives. The third is the coverage of the planets devoid of a transit, which are the great majority, because with a probability of alignment of 4.5 per cent, as for {{pianeta}}, out of twenty similar systems only one would show transits.

## How a curve of velocity is built {#curva}

A single measurement of radial velocity stays mute, because a series of measurements distributed in time is needed from which to seek a periodicity. The search proceeds by calculating, for every trial period within an interval, how well a sinusoid with that period describes the data, and building in this way a diagram that shows the quality of the agreement as a function of the period. The highest peak indicates the candidate period, and its height is to be compared with that of the peaks produced by the noise alone, estimated by reshuffling the data many times and repeating the calculation.

The sampling introduces spurious signals. If the measurements are made only at night, the series contains a periodicity of one day imposed by the observer, and a true signal with a period close to one day becomes indistinguishable from that cadence. The same happens with the monthly periodicity imposed by the Moon on the Earth and with the annual one imposed by the seasons of visibility: the periods that fall close to those values require caution, and the literature contains cases of planets announced and then withdrawn for this motive.

On the observatory of {{colonia}} the problem takes a particular form, because the local day lasts {{dayh|2}} hours and the year {{year|4}} terrestrial days. The window of observation therefore repeats every seventeen hours or so, and any signal with a period close to that value or to its multiples is to be treated with suspicion. Taavi Rinne for this reason maintains a register of the instrumental and observational periodicities, which the programme consults before announcing a period.

| Origin of a spurious periodicity | Period imposed |
|---|---|
| alternation between local day and night | {{dayh|2}} hours |
| cycle of calibration of the spectrograph | 6 hours |
| season of visibility of a star | fractions of the local year |
| rotation of the star observed | weeks or months |

The last row concerns the star instead of the observer, and the module on the limits takes it up again.

## What is obtained from the form of the curve {#forma}

A curve of radial velocity contains more information than the period alone. Its amplitude supplies the semi-amplitude, from which the minimum mass; its form supplies the eccentricity of the orbit, because a circular orbit produces a sinusoid while an elongated orbit produces an asymmetrical curve, with a rapid rise and a slow fall or the reverse. The orientation of the major axis of the orbit with respect to the line of sight is obtained from the phase at which the maximum falls, and the mean value of the velocity supplies the motion of the centre of mass of the system with respect to the observer.

A system with several planets produces the sum of several curves, and the separation requires subtracting the signal of the most evident planet and seeking periodicities in the residuals. The procedure is repeated until the residuals stay compatible with the noise, and every passage introduces the risk of attributing to a planet a residual periodicity of stellar origin. Awa Diagne for this reason keeps a rule of the programme: a planet announced starting from the third passage of subtraction requires an independent confirmation, for example a transit or a variation of the times of transit of another planet of the system.

| Characteristic of the curve | Quantity that it supplies |
|---|---|
| period | orbital period |
| semi-amplitude | minimum mass |
| asymmetry | eccentricity |
| phase of the maximum | orientation of the orbit |
| mean value | velocity of the system |

The third row has consequences for the habitability, because an elongated orbit makes the flux received vary along the year.

## Questions {#esercizi}

::: esercizio The minimum mass [base]
Why do the radial velocities supply a minimum mass?
>>> soluzione
Because they measure only the component of the motion along the line of sight, and therefore the product of the mass by the sine of the inclination: the true mass is obtained if the inclination is known, for example from a transit.
:::

::: esercizio The gain of the red dwarfs [medio]
Why does {{pianeta}}, barely more massive than the Earth, produce a signal twenty-three times greater?
>>> soluzione
Because the stellar mass appears in the denominator raised to two thirds and is worth 0.162 solar masses, and the period appears in the numerator raised to minus one third and is worth {{year|4}} days instead of one year: both factors act in the same direction.
:::

::: esercizio The stellar noise [avanzato]
How is a planetary signal distinguished from one produced by the spots?
>>> soluzione
With three checks. The period: a spot produces a signal with the period of rotation of the star or with its submultiples, so a markedly different period supports the planetary origin. The dependence on the wavelength: the spots are colder than the photosphere and alter the lines in the blue and in the red differently, while a Doppler shift acts proportionally on all of them. The form of the lines: a spot that crosses the disc deforms the profile in an asymmetrical way, measurable with the bisector, while a motion of the star translates the profile without deforming it. The three checks are to be applied together, because each one admits exceptions.
:::

## Sources {#fonti}

Notebook of the observatory of {{colonia}}, module of the velocities. Book of the galaxy, chapter “Discovering exoplanets”, section Radial velocities.
