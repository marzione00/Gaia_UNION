---
id: m05
titolo: The diodes of the Seis greenhouses
sottotitolo: Experiment in the service cabin of the abandoned greenhouses of Seis, where a student recovers the light-emitting diodes of the old grow lamps, measures for each the voltage at which it begins to emit light and obtains Planck’s constant from the slope of a straight line, then discusses what makes the measurement approximate and how the cold changes it
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre-abbandonate
concetti: black-body radiation and Planck's hypothesis; energy and momentum of the photon; bands in solids and quantum technologies
fonti: Book of the galaxy, chapter “Photons and quantised energy”, paragraph “Case studies and experimental activities”, activity “Estimating Planck’s constant with LEDs”; the measured values are invented
c-dvl: 0.002*(20-Tc)
---
## The forgotten lamps {#lampade}

The Seis greenhouses were closed when {{colonia}} built growing installations closer to the inhabited blocks. Under the dark domes there remain the panels of the old lamps, rows of red and blue light-emitting diodes that once gave the plants the right light for photosynthesis, and beside them a box of spare diodes of other colours: orange, yellow, green and violet. The service cabin at the entrance is still pressurised and heated, because it serves as a shelter along the track. Ottavia Carrara brings there a low-voltage power supply, a potentiometer, a protective resistor, a voltmeter and a tube of black cardboard, and sets out to measure with these objects one of the fundamental constants of nature.

## The idea of the measurement {#idea}

A light-emitting diode is a junction between two semiconductors. When the voltage applied is large enough, electrons cross the junction, come down from the conduction band to the valence band and give up the energy of the jump to a photon. The energy of that photon is roughly equal to the width of the material’s band gap, and the light emitted has a precise colour. The minimum voltage that lights the diode has to supply each electron with a comparable energy:

$$eV_s \approx h\nu = \frac{hc}{\lambda}.$$

If the relation holds for diodes of different colours, the graph of the threshold voltage against the frequency of the light is a straight line with slope $h/e$. By measuring the slope and multiplying it by the elementary charge, Ottavia obtains Planck’s constant.

## The procedure {#procedimento}

Ottavia sets up the diode in series with a one-kilohm resistor and with the potentiometer, which lets her raise the voltage in steps of a hundredth of a volt. The voltmeter measures the voltage across the diode itself. The black tube, closed at one end by the diode, lets her look inside in complete darkness.

The delicate point is the criterion for lighting up. A diode passes gradually from dark to light and emits a very little even before the threshold, and an eye adapted to the dark catches a glimmer that a less sensitive detector would miss. Ottavia chooses a criterion and applies it to all the diodes in the same way: the voltage at which, after two minutes of adaptation to the dark, she sees the glimmer in the tube for the first time. She repeats each reading three times, going up slowly, and notes the mean.

The peak wavelengths she takes from the data sheets of the diodes, which the box of spares still contains.

## The data {#dati}

| Colour | $\lambda$ (nm) | $\nu$ ($10^{14}$ Hz) | $V_s$ (V) |
|---|---|---|---|
| red | 630 | 4.76 | 1.74 |
| orange | 605 | 4.96 | 1.81 |
| yellow | 590 | 5.08 | 1.86 |
| green | 525 | 5.71 | 2.10 |
| blue | 470 | 6.38 | 2.37 |
| violet | 405 | 7.40 | 2.78 |

The points lie on a straight line with deviations of a few thousandths of a volt. The slope of the line that best approximates them is about $3.94 \times 10^{-15}$ volts per hertz, and its product with the elementary charge gives

$$h \approx 3.94 \times 10^{-15}\ \text{V·s} \times 1.602 \times 10^{-19}\ \text{C} \approx 6.3 \times 10^{-34}\ \text{J·s},$$

less than five per cent below the exact value, $6.626 \times 10^{-34}$ J·s. The line cuts the voltage axis at about $-0.14$ V instead of passing through the origin.

## What makes the measurement approximate {#approssimazioni}

Ottavia lists the reasons why the relation $eV_s = h\nu$ holds only approximately. The light of a coloured diode occupies a band of wavelengths twenty or thirty nanometres wide, and the peak value on the data sheet may differ by a few nanometres from that of the single specimen. The threshold depends on the criterion: with an electronic detector that marks the lighting at a fixed current, the values would change by a few hundredths of a volt, differently from one colour to another. The red diodes and the blue ones are made of different materials, and their threshold voltage contains contributions that depend on the structure of the junction. The non-zero intercept gathers up part of these effects. The slope is less affected by them, because it measures how the threshold changes from one colour to another, and this is why the experiment gives Planck’s constant with an error of a few per cent.

## The measurement in the cold {#freddo}

Out of curiosity Ottavia takes the diodes out of the cabin, into the air of the greenhouses at {{Tc|0}} degrees, and repeats the measurements by connecting them with long cables. All the thresholds rise, by about {{dvl|2}} volts. Cold widens the band gap of semiconductors and shifts the colour a little towards the blue; the lighting voltage of a diode grows by about two thousandths of a volt for every degree of cooling. The shift is almost equal for all the colours, and so the slope stays within a few per cent of the value measured in the warm: the cold moves the line upwards and leaves its inclination almost unchanged. The Planck’s constant obtained from it is the same, as it must be for a constant of nature.

## For safety {#sicurezza}

The voltages are low and harmless, but the protective resistor is indispensable: without it, just above the threshold, the current in a diode grows extremely fast and destroys it. The violet diodes emit close to the ultraviolet, and looking at them from close up when they are lit at full current strains the eyes; in the black tube Ottavia observes them only at the glimmer of the threshold.

## Summary {#riassunto}

A light-emitting diode emits photons with an energy close to the width of its band gap, and begins to do so when the voltage applied supplies each electron with a comparable energy. The threshold voltages of diodes of different colours, plotted against the frequency of the light, line up on a straight line whose slope is $h/e$. With one lighting criterion for all of them, Ottavia obtains $h \approx 6.3 \times 10^{-34}$ J·s, within five per cent of the exact value. The width of the spectrum of the diodes, the lighting criterion and the structure of the junctions make the relation approximate; the cold raises all the thresholds by almost the same amount and leaves the slope unchanged.

## Check questions {#controllo}

::: esercizio The energy of the green photon [base]
Calculate in electronvolts the energy of a photon of 525 nm and compare it with the threshold voltage of the green diode.
>>> soluzione
$E = 1240/525 \approx 2.36$ eV, about a quarter of a volt above the measured threshold of 2.10 V. The difference agrees with the negative intercept of the line.
:::

::: esercizio Two points only [medio]
Estimate $h$ using only the red diode and the violet one.
>>> soluzione
$h = e\,\Delta V/\Delta\nu = 1.602 \times 10^{-19} \times (2.78 - 1.74)/(2.64 \times 10^{14}) \approx 6.3 \times 10^{-34}$ J·s, almost equal to the value of the fit, because the points are well aligned.
:::

::: esercizio An infrared diode [medio]
An infrared diode from a remote control emits at 940 nm. What threshold voltage do you expect, using the line of the data?
>>> soluzione
$\nu = 3.19 \times 10^{14}$ Hz, and $V_s \approx 3.94 \times 10^{-15} \times 3.19 \times 10^{14} - 0.14 \approx 1.12$ V. Infrared diodes of this type do in fact light up just above one volt.
:::

::: esercizio The white diode [avanzato]
Why would a white diode, which emits light of all colours, be useless for this measurement?
>>> soluzione
A white diode contains a blue diode covered with a fluorescent substance that absorbs part of the blue light and re-emits it at longer wavelengths. Its threshold is that of the blue diode, while the light we see has an average colour with no definite frequency, and assigning it a frequency would give a point off the line.
:::
