---
id: m11
titolo: The aerial of the outpost
sottotitolo: How to collect a microwave signal from a cloud
tipo: strumento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: spectral lines; rotational spectroscopy; molecular cloud; census of interstellar molecules
fonti: J. D. Kraus, Radio Astronomy, 2nd edition, Cygnus-Quasar Books, 1986, chapters 3 and 6; T. L. Wilson, K. Rohlfs, S. Hüttemeister, Tools of Radio Astronomy, 5th edition, Springer, 2009; A. G. G. M. Tielens, The Physics and Chemistry of the Interstellar Medium, Cambridge University Press, 2005, chapters 4, 6 and 10; Book of the galaxy, chapter “Elements and molecules of life in space”, section “Recognising molecules from a distance”
c-fluxp: 100*flux
c-Lstarp: 100*Lstar
---

## The instrument {#strumento}

The outpost’s antenna is a paraboloid twelve metres in diameter, with a surface of aluminium panels adjusted to a precision of 0.12 millimetres root mean square.

It observes between 80 and 350 gigahertz, that is, between 0.86 and 3.7 millimetres of wavelength.

The receiver is cooled to 4 kelvins with a closed-cycle cryostat, because the thermal noise of the receiver itself would otherwise be much greater than the signal.

## Why the precision of the surface counts {#precisione}

An antenna works well as long as the deviations from the ideal parabola are small compared with the wavelength.

The surface efficiency follows the Ruze relation:

$$\eta = \eta_0\, e^{-(4\pi\sigma/\lambda)^2} ,$$

with $\sigma$ the root mean square deviation of the surface.

At 3.7 millimetres, with $\sigma = 0.12$ millimetres, the exponent is $-(4\pi \times 0.12/3.7)^2 = -0.166$, so the efficiency stays at eighty-five per cent of the ideal one.

At 0.86 millimetres the exponent becomes $-3.07$ and the efficiency falls to 4.6 per cent.

The precision of the surface therefore fixes the maximum usable frequency, and for this antenna the practical limit is around 230 gigahertz.

## The angular resolution {#risoluzione}

The beam of an antenna has an angular width

$$\theta \approx 1.22\,\frac{\lambda}{D} ,$$

which at 115 gigahertz, that is, 2.6 millimetres, with $D = 12$ metres is $2.6\times10^{-4}$ radians, equal to 55 seconds of arc.

The value is modest compared with an optical telescope, and for molecular clouds, which extend over many minutes of arc, it is sufficient.

Observing finer details requires interferometry, that is, combining several antennas far apart, a technique the colony does not have.

## The noise and the integration time {#rumore}

The sensitivity of a radio measurement follows the radiometer relation:

$$\Delta T = \frac{T_{\text{sys}}}{\sqrt{B\,t}} ,$$

with $T_{\text{sys}}$ the system temperature, $B$ the bandwidth of the channel and $t$ the integration time.

For the outpost’s antenna, with $T_{\text{sys}} = 120$ kelvins and channels of 100 kilohertz, one hour of integration gives

$$\Delta T = \frac{120}{\sqrt{10^{5} \times 3600}} = \frac{120}{1.90\times10^{4}} = 6.3 \ \text{millikelvins} .$$

To detect a line with an amplitude of 20 millikelvins with a signal-to-noise ratio of five one therefore needs $\Delta T = 4$ millikelvins, that is, 2.5 hours.

The dependence on the square root of time explains the table in the module on the data: every factor of ten in the weakness of the line costs a factor of a hundred in time.

## Why this planet is a good place {#posto}

Three characteristics of {{pianeta}} favour microwave observation, and the notebook of lines lists them.

**The thin atmosphere.** At {{pBar|3}} bars the column of gas above the antenna is less than half the terrestrial one, and atmospheric absorption is proportional to the quantity of matter crossed.

**The cold.** At {{Tc|1}} degrees the water vapour in the atmosphere is practically absent, and water vapour is the main absorber in the millimetre range. The column of precipitable vapour measured is 0.08 millimetres, against the half millimetre or more of the best terrestrial sites.

**The faint star.** A red dwarf that emits {{Lstarp|2}} per cent of the light of the Sun contributes little to the noise, and the sky stays observable even by day.

Lorcan Byrne notes that the third advantage is the greatest in practice: the antenna observes day and night, so it accumulates in one year what a terrestrial site accumulates in three.

## What the instrument cannot do {#tace}

Four limits, listed in the register.

**It does not resolve.** Fifty-five seconds of arc mix different regions of a cloud.

**It does not see above 230 gigahertz.** Many diagnostic lines lie higher.

**It does not see molecular hydrogen.** The main tracer stays invisible, and all the abundances are referred to carbon monoxide with a conversion factor uncertain by thirty per cent.

**It does not distinguish components along the line of sight.** Two clouds at the same velocity add up.

The third limit is the one Lorcan considers most serious, because it introduces a systematic error into every abundance published by the outpost.

## How a radio measurement is calibrated {#calibrazione}

An antenna measures a power, and turning it into an antenna temperature requires a calibration, which the outpost carries out every fifteen minutes.

The method is called hot-cold load calibration.

One inserts in front of the receiver an absorber at room temperature, then one cooled with liquid nitrogen, and records the two powers.

The relation between power and temperature is linear, so two points determine it:

$$T = T_{\text{cold}} + (P - P_{\text{cold}})\frac{T_{\text{hot}} - T_{\text{cold}}}{P_{\text{hot}} - P_{\text{cold}}} .$$

The calibration corrects at the same time the gain of the receiver, which drifts slowly, and its own noise.

## The atmospheric correction {#atmosferica}

There remains the absorption of the atmosphere to be corrected, which depends on the angle of observation.

The quantity of atmosphere crossed grows with the inverse of the cosine of the angle from the zenith, so

$$T_{\text{observed}} = T_{\text{true}}\, e^{-\tau/\cos z} ,$$

with $\tau$ the optical depth at the zenith.

For {{pianeta}}, at 115 gigahertz, $\tau$ is 0.018, an excellent value due to the absence of water vapour.

At sixty degrees from the zenith the attenuation is $e^{-0.036} = 0.965$, that is, three and a half per cent.

For comparison, a terrestrial high-altitude site has $\tau$ around 0.1 on the best nights, and a site at sea level from three to five times as much.

The advantage of this planet is therefore measured by a factor of five in the optical depth, which translates into a lower system temperature and into shorter integration times.

## Measuring τ {#tau}

The optical depth is measured with an elevation scan, observing the empty sky at different heights.

The sky temperature observed is

$$T_{\text{sky}} = T_{\text{atm}}\left(1 - e^{-\tau/\cos z}\right) ,$$

so by plotting the logarithm of the difference against $1/\cos z$ one obtains a straight line whose slope, in absolute value, is $\tau$.

The method is called a sky dip, and the outpost carries it out at the start of every observing night.

Lorcan Byrne notes that the measurement takes eight minutes and has avoided, in eleven years, several dozen campaigns wasted in bad weather conditions.

## Questions {#esercizi}

::: esercizio The Ruze relation [avanzato]
Calculate the relative efficiency at 0.86 mm for an antenna with σ = 0.12 mm.
>>> soluzione
$(4\pi \times 0.12/0.86)^2 = (1.753)^2 = 3.07$, so $\eta/\eta_0 = e^{-3.07} = 0.046$, that is, 4.6 per cent.
:::

::: esercizio The integration time [avanzato]
How much time is needed to detect a line of 8 mK with a signal-to-noise ratio of 5, with $T_{\text{sys}} = 120$ K and channels of 100 kHz?
>>> soluzione
One needs $\Delta T = 1.6$ mK, so $t = (T_{\text{sys}}/\Delta T)^2/B = (120/0.0016)^2/10^{5} = 5.6\times10^{9}/10^{5} = 5.6\times10^{4}$ seconds, that is, 15.6 hours.
:::

::: esercizio The advantage of the cold [medio]
Why does the low temperature favour millimetre observation?
>>> soluzione
Because water vapour, the main absorber in that interval, is almost absent at temperatures far below zero. The column of precipitable vapour is 0.08 millimetres against the half millimetre or more of the best terrestrial sites.
:::

::: esercizio The systematic limit [avanzato]
Why does the invisibility of molecular hydrogen introduce an error into all the abundances?
>>> soluzione
Because the abundances are expressed relative to molecular hydrogen, which has to be deduced from carbon monoxide with a conversion factor uncertain by thirty per cent. The uncertainty propagates to every value.
:::
