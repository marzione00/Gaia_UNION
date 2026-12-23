---
id: m12
titolo: Measuring the background noise
sottotitolo: An antenna, a receiver and the chart of the radio sky
tipo: esperimento
livello: base
minuti: 55
luogo: sito:spedizione
concetti: system temperature; signal-to-noise ratio; man-made interference
fonti: register of the observatory of {{colonia}}, didactic protocol; Book of the galaxy, chapter “Technosignatures, SETI and the Drake equation”, section An experiment: measuring the background noise
c-gr: g/9.81
c-dayh: dayH
---

The field of the expedition twelve kilometres from the observatory, set up for the outings of survey, houses the exercise on the background noise, because its distance from the colony reduces the interference.

## What is measured {#misura}

The exercise measures the temperature of noise that an antenna gathers as a function of the direction, building a rough chart of the radio sky. The result shows that the background is not uniform, and that its variation follows the structure of the Galaxy.

| Material | Function |
|---|---|
| dipole tuned to 150 megahertz | antenna |
| receiver with a meter of power | measurement |
| resistive load at a known temperature | calibration |
| orientable support with a graduated scale | pointing |
| stopwatch | recording of the times |

The third row constitutes the essential element, because a meter of power supplies an arbitrary number and the conversion into temperature requires a reference.

## The calibration {#calibrazione}

| Step | Operation |
|---|---|
| 1 | connect the load at ambient temperature and record the reading |
| 2 | cool the load by exposing it to the outside and record the second reading |
| 3 | build the straight line between the two readings and the two temperatures |
| 4 | connect the antenna and convert the readings into temperature with that straight line |

The second step exploits a local circumstance, because the outside is at {{T|1}} kelvin and supplies a second point of calibration far from the first with no need of liquid nitrogen.

| Point of calibration | Temperature | Typical reading |
|---|---|---|
| internal load | 293 kelvin | 1,000 units |
| external load | 185 kelvin | 712 units |
| difference | 108 kelvin | 288 units |
| resulting scale | 0.375 kelvin per unit | derived from the two readings |

The last row supplies the factor of conversion, and its uncertainty depends on the stability of the reading during the ten minutes necessary to stabilise the external load.

## The measurements {#misure}

| Direction | Temperature measured at 150 megahertz |
|---|---|
| zenith, far from the galactic plane | from 180 to 220 kelvin |
| towards the galactic plane | from 400 to 700 |
| towards the centre of the Galaxy | more than 1,000 |
| towards the ground | 185, the temperature of the surface |
| towards the colony | off the scale, interference |

The first three rows show the effect sought, that is, the synchrotron emission of the Galaxy, which at 150 megahertz dominates the background and varies by a factor of five between the directions.

The fourth row supplies a useful verification of the calibration, because the surface behaves as a black body at its own temperature and the reading has to correspond to {{T|1}} kelvin: a departure indicates an error in the straight line of calibration.

## The connection with the research {#collegamento}

| Result of the exercise | Corresponding one in the programme |
|---|---|
| the background depends on the direction | the sensitivity of a search varies with the pointing |
| the background falls with the frequency | the band of the water is chosen for its minimum |
| the interference dominates near the colony | the observatory is shielded by a rise |
| the calibration requires a known reference | every session begins with a measurement of calibration |

The first row has a practical consequence that the programme applies: the stars that project near the galactic plane are observed for longer, because the greater background requires more time to reach the same sensitivity.

| Position of the star | Effective temperature of system | Time for the reference sensitivity |
|---|---|---|
| far from the galactic plane | 25 kelvin | 300 seconds |
| at twenty degrees from the plane | 29 | 400 |
| on the galactic plane | 38 | 690 |
| towards the galactic centre | 55 | 1,450 |

The four rows show that the time grows with the square of the temperature of system, a direct consequence of the radiometer equation, and that observing towards the centre of the Galaxy costs almost five times the time necessary elsewhere.

## The variant on the frequency {#frequenza}

For the advanced classes the protocol provides for a second part, which measures how the background depends on the frequency instead of on the direction. The exercise uses three dipoles tuned to different frequencies and repeats the measurement at the zenith, obtaining the law of decrease of the galactic background.

| Frequency | Temperature measured at the zenith | Galactic contribution foreseen |
|---|---|---|
| 50 megahertz | 3,500 kelvin | 3,480 |
| 150 | 200 | 200 |
| 400 | 18 | 15.6 |
| 1,420 | 3.3 | 0.6 |

The fourth row departs from the prediction, because at that frequency the galactic contribution at the zenith has fallen below that of the cosmic microwave background, which is worth 2.7 kelvin and which, summed to the 0.6 foreseen, gives exactly the 3.3 measured.

The law that links the first three rows expresses a decrease with the frequency raised to an exponent close to 2.6, and its origin lies in the spectrum of the electrons that produce the synchrotron emission. The classes obtain it by plotting the data on logarithmic paper and measuring the slope of the straight line on the first three points, an exercise that supplies 2.53 with an uncertainty of about 0.1, a value compatible with the one measured by the campaigns of radio astronomy.

| Step of the analysis | Operation |
|---|---|
| 1 | plot temperature and frequency on logarithmic scales |
| 2 | draw the straight line that best agrees with the four points |
| 3 | measure its slope |
| 4 | compare with the value expected |

The fourth step supplies the occasion for discussing the reason why the point at 1,420 megahertz is to be excluded from the straight line, and the reason lies in the cosmic background, which follows a different law and which at the high frequencies raises the points above it.

Esther Kibaki concludes the exercise with the observation that links it to the cycle. The background measured constitutes the noise against which every search works, and its rapid decrease with the frequency explains why nobody looks for deliberate signals at fifty megahertz: at that frequency the temperature of system would be dominated by the sky and would exceed three thousand five hundred kelvin, that is, one hundred and forty times that of the dish in the band of the water.

## What the exercise does not measure {#nonmisura}

The protocol closes with the list of what the trial leaves out, because the classes tend to consider it a small-scale version of the work of the observatory while it reproduces only a part of it.

| Element of the real work | Present in the exercise |
|---|---|
| measurement of the temperature of noise | yes |
| dependence on the direction and on the frequency | yes |
| calibration with known references | yes |
| separation into narrow channels | no, the meter integrates over the whole band |
| search for signals inside the noise | no |
| crossed verification between instruments | no |

The last three rows describe the part of the work that requires the calculation, and their absence explains why the exercise takes place in one morning while a session of observation produces data for weeks of analysis.

The row on the separation into channels deserves a detail, because it constitutes the greatest conceptual difference. The meter of power of the exercise supplies one number for the whole band of the dipole, which is a few megahertz wide, so a signal in a narrow band inside that band would contribute a minimal fraction of the reading and would stay invisible. Reproducing that part of the work would require a converter and a computer, instruments that the exercise does not employ for reasons of time.

| Quantity | Exercise | Observatory |
|---|---|---|
| width of band analysed together | a few megahertz | 1 hertz per channel |
| number of channels | 1 | 300 million |
| duration of a measurement | a few seconds | 300 seconds |
| sensitivity to a signal of 1 hertz | nil in practice | optimal |

The last row clarifies the point, and Esther Kibaki uses it to introduce the following session on the search in the data: measuring the noise is the first step, and looking for a signal inside it is a problem of a different nature.

## Questions {#esercizi}

::: esercizio The role of the load [base]
Why does the exercise begin with a load at a known temperature?
>>> soluzione
Because the meter of power supplies an arbitrary number: two points at a known temperature are needed to build the straight line that converts the readings into temperature.
:::

::: esercizio The variation of the background [medio]
Why does the temperature measured change with the direction?
>>> soluzione
Through the synchrotron emission of the Galaxy, produced by the electrons that spiral in the magnetic fields: at 150 megahertz it dominates the background and varies by a factor of five between the zenith and the galactic centre.
:::

::: esercizio The cost of the stars on the galactic plane [avanzato]
Why does observing towards the centre of the Galaxy require almost five times more time?
>>> soluzione
Because the sensitivity depends on the temperature of system in direct proportion and on the time of integration with the root, so reaching the same sensitivity with a greater temperature requires a time proportional to the square of the ratio between the temperatures. Towards the galactic centre the background brings the effective temperature of system from twenty-five to fifty-five kelvin, that is, a factor of 2.2, and the time necessary therefore grows by a factor of 4.8: three hundred seconds become one thousand four hundred and fifty. The programme takes account of it in the planning, assigning different times to the stars according to their position with respect to the galactic plane, and this explains why the list of the stars observed is not ordered by distance alone.
:::

## Sources {#fonti}

Register of the observatory of {{colonia}}, didactic protocol. Book of the galaxy, chapter “Technosignatures, SETI and the Drake equation”, section An experiment: measuring the background noise.
