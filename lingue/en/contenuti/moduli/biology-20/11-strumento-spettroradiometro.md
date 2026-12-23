---
id: m11
titolo: The spectroradiometer of the outpost
sottotitolo: How a spectrum is measured and what falsifies it
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: stellar spectrum; absorption spectrum; photosynthetically active radiation; red edge; vegetation index
fonti: manual of the instruments of {{colonia}}; N. Y. Kiang et al., Spectral signatures of photosynthesis, Astrobiology, 2007; Book of the galaxy, chapter “Photosynthesis and the light of other stars”, section “The light of other stars”
c-gr: g/9.81
---

The outpost on the eastern ridge houses the spectroradiometer, placed there to have a free horizon in both directions.

## The principle {#principio}

| Component | Function |
|---|---|
| diffuser of entry | it gathers the light from a hemisphere |
| diffraction grating | it separates the wavelengths |
| matrix detector | it measures the intensity of every band |
| internal reference | it allows the calibration in absolute value |

The second row achieves the separation, and the resolution of the instrument, equal to three nanometres, is determined by the pitch of the grating together with the width of the slit.

| Quantity | Value of the instrument |
|---|---|
| spectral interval | from 300 to 1,100 nanometres |
| resolution | 3 nanometres |
| time of integration | from 10 milliseconds to 10 seconds |
| uncertainty in absolute value | 4 per cent |

The first row coincides with the interval that the dialogue at the observatory identified as accessible to the pigments, and the notebook of the light records that the coincidence is fortunate instead of designed.

## The two modes {#modalita}

| Mode | What it measures | Use |
|---|---|---|
| irradiance | light that arrives on a surface | incident spectrum |
| radiance | light that comes from one direction | reflected spectrum |
| reflectance | ratio between the two | property of the surface |

The third row is the quantity that interests the biosignatures, and it requires two successive measurements: one on the surface and one on a white reference of known reflectance.

| Quantity | Value |
|---|---|
| reflectance of the reference | 0.99 between 400 and 1,000 nanometres |
| time between the two measurements | below 30 seconds |
| variation tolerated of the incident light | 2 per cent |

The second row is the operational constraint: with clouds in movement the light changes, so the two measurements are to be carried out in rapid succession and repeated if the variation exceeds the tolerance.

## What falsifies the measurement {#falsa}

| Problem | Effect | Remedy |
|---|---|---|
| variation of the light between the two measurements | reflectance in error | measurements close together and repeated |
| light reflected by the operator | spurious contribution | positioning to one side |
| angle of observation | the reflectance depends on the geometry | angle fixed and recorded |
| saturation of the detector | spectrum truncated | time of integration reduced |

The third row is the least obvious problem: a leaf reflects more light in some directions than in others, so the reflectance measured depends on the geometry and is to be reported together with the value.

| Angle of observation | Reflectance in the infrared |
|---|---|
| perpendicular to the leaf | 0.50 |
| at 30 degrees | 0.54 |
| at 60 degrees | 0.63 |

The last row exceeds the first by twenty-five per cent, and for this reason the notebook of the light prescribes always measuring at perpendicular incidence.

## Calibration {#taratura}

| Operation | Frequency |
|---|---|
| spectral reference lamp | monthly |
| check of the white reference | seasonal |
| control of the instrumental dark | at every measurement |
| check of the wavelength with a line lamp | every six months |

The third row is the most rapid operation and the most important: the detector has a signal in the dark as well, and subtracting it is part of the measurement.

| Drift measured in four seasons | Value |
|---|---|
| overall sensitivity | −3 per cent |
| position of the wavelengths | below 0.5 nanometres |
| instrumental dark | increased by 12 per cent |

The last row grows with the age of the detector and is compensated for with the subtraction, while the first requires the reference lamp, which the notebook signals as a stock that cannot be renewed locally.

Ferranti records that the instrument measures the spectrum with four per cent of uncertainty and that the geometry of observation, if it goes unrecorded, introduces twenty-five of it, so the difficult part of the measurement lies in the protocol instead of in the apparatus.

## What the instrument does not measure {#nonmisura}

| Quantity | Measured |
|---|---|
| spectrum of irradiance and of radiance | yes |
| reflectance | yes, as a ratio |
| fluorescence of the chlorophyll | no, it requires a modulated source |
| spectrum of photosynthetic action | no, it requires measurements of gas exchange |
| polarisation of the light | no |

The third row is the gap that the programme feels most, because the fluorescence is the direct indicator of the photoinhibition, and the notebook of the light estimates it instead with the model with three factors.

| Quantity | Method available | Better method |
|---|---|---|
| photoinhibition | model with three factors | modulated fluorimeter |
| spectrum of action | by difference between curves with filters | measurements with a monochromator |
| vegetation index | two bands from the photodiodes | complete spectrum |

The last row shows that the instrument allows the better measurement precisely where a simpler alternative exists, and the programme uses the photodiodes for the continuous series and the spectroradiometer for the monthly control.

## The protocol of a measurement {#protocollo}

| Step | Operation | Duration |
|---|---|---|
| 1 | control of the instrumental dark with the shutter closed | 20 seconds |
| 2 | measurement of the white reference | 15 seconds |
| 3 | measurement of the surface, at perpendicular incidence | 15 seconds |
| 4 | repetition of the white reference | 15 seconds |
| 5 | comparison between the two references | immediate |

The fifth step is the control that validates the whole measurement, because a difference greater than two per cent between the two references indicates that the light has changed and requires the sequence to be repeated.

| Outcome of the control | Frequency in the fourth season |
|---|---|
| difference below two per cent | 0.81 |
| repetition necessary | 0.19 |
| measurement abandoned on account of variable cover | 0.04 |

The last row comprises the cases in which no repetition gave an acceptable comparison, and the notebook of the light records them so as not to attribute to a season more spectra than were actually validated.

## Questions {#esercizi}

::: esercizio The two measurements [base]
Why does the reflectance require two measurements?
>>> soluzione
Because it is a ratio: the radiance of the surface and that of a white reference of known reflectance are needed, measured in the same conditions of light.
:::

::: esercizio The instrumental dark [medio]
Why is the control of the dark carried out at every measurement?
>>> soluzione
Because the detector produces a signal in the absence of light as well, and that signal varies with the temperature and with the age of the instrument: subtracting it is part of the measurement instead of a periodic calibration.
:::

::: esercizio Protocol and instrument [avanzato]
Why does the geometry of observation weigh more than the instrumental uncertainty?
>>> soluzione
Because it introduces a variation of twenty-five per cent between perpendicular incidence and sixty degrees, while the uncertainty of the instrument in absolute value is four per cent. A measurement carried out at an angle that goes unrecorded is therefore affected by an error six times greater than the instrumental one, and no improvement of the apparatus would correct it: a protocol that fixes the geometry is needed.
:::
