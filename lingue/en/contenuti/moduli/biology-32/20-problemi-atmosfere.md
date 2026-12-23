---
id: m20
titolo: Problems on atmospheric spectra
sottotitolo: Scale heights, signals, eclipses and number of transits
tipo: problemi
livello: applica
minuti: 65
luogo: sito:relitto
concetti: scale height; transmission spectrum; secondary eclipse; Planck's law; signal-to-noise ratio
fonti: register of the occultations of {{colonia}}, collection of problems; Book of the galaxy, chapter “Atmospheres of exoplanets and JWST”, section Exercises
c-gr: g/9.81
c-albp: 100*albedo
---

The wreck of the first high-altitude tractor, left on the pass as a store, houses the sessions of exercises of the programme.

## The data {#dati}

| Quantity | Symbol | Value |
|---|---|---|
| constant of the gases | $R$ | 8.314 joules per mole and per kelvin |
| solar radius | $R_\odot$ | 695,700 kilometres |
| terrestrial radius | $R_\oplus$ | 6,371 kilometres |
| constant in the law of Planck | | $x=14{,}388/(\lambda T)$ with $\lambda$ in micrometres |
| radius of {{stella}} | $R_s$ | 136,357 kilometres |
| radius of {{pianeta}} | $R_p$ | {{R|0}} kilometres |
| gravity of {{pianeta}} | $g$ | {{g|2}} metres per second squared |
| temperature of {{pianeta}} | $T$ | {{T|1}} kelvins |
| local mean molar mass | $\mathcal M$ | 40.2 grams per mole |
| temperature of {{stella}} | $T_s$ | {{teff|0}} kelvins |

The last six rows serve in the problems on the local system, the first four in all of them.

## Warnings {#avvertenze}

The solutions reported here stop at two or three significant figures. In the problems on the transmission an isothermal atmosphere is assumed and clouds and refraction are neglected. In the problems on the emission planet and star are approximated as black bodies, an approximation that for a red dwarf in the middle infrared introduces an error of some tens per cent.

## How to set up the problems {#impostazione}

The questions gathered here divide into three families. The first concerns the scale heights and the signals of transmission, and is solved with two relations only: the scale height from the ratio between the thermal energy and the molecular weight, and the signal from the ratio between the area of the ring and that of the stellar disc. The most frequent error concerns the units of the molar mass, to be expressed in kilograms per mole, and the control consists in verifying that the scale height turns out to be of kilometres for a heavy atmosphere and of hundreds of kilometres for one of warm hydrogen.

The second family concerns the secondary eclipses, and requires the ratio between the radiances of two black bodies. It is convenient to calculate the two exponents separately, to verify that the one of the planet is the greater, and to recall that the ratio grows as the wavelength grows: at short wavelengths the contrast collapses, because the emission of the planet falls in the exponential part of the curve of Planck. The control consists in verifying that the depth of the eclipse turns out to be much lower than that of the transit.

The third family concerns the sizing of an observational programme, and is solved with the square of the ratio between the significance wanted and the one obtained on one event. The control consists in comparing the number of events with those available in the time of a programme: a planet with a period of twenty-three days supplies about fifteen transits a year, so forty-seven transits require more than three years of calendar.

| Family | Principal relation | Control |
|---|---|---|
| transmission | scale height and ratio between the areas | order of magnitude of the scale height |
| emission | ratio between the radiances of Planck | depth lower than that of the transit |
| sizing | square of the ratio between significances | comparison with the events available |

One recommendation holds for all three: the atmospheric signals are expressed in parts per million, and it is convenient to keep that unit to the end instead of passing to the fractions, because the quantities at stake go from fractions of unity to some hundreds and the powers of ten are lost with ease.

## Problems {#esercizi}

::: esercizio Local scale height [base]
Calculate the scale height of the atmosphere of {{pianeta}}.
>>> soluzione
$H=R T/(\mathcal M g)=8.314\cdot 304.5/(0.0402\cdot 12.327)=5106$ metres, that is, 5.11 kilometres.
:::

::: esercizio Terrestrial scale height [base]
Calculate the scale height of the terrestrial air at 290 kelvins.
>>> soluzione
$H=8.314\cdot 290/(0.029\cdot 9.81)=8470$ metres, about 8.5 kilometres.
:::

::: esercizio Depth of the transit [base]
Calculate the depth of the transit of {{pianeta}} in front of {{stella}}.
>>> soluzione
$\delta=(8008.347/136{,}357)^2=3.45\times10^{-3}$, that is, 3,449 parts per million.
:::

::: esercizio Signal of one scale height [base]
Calculate the atmospheric signal of one scale height for {{pianeta}}.
>>> soluzione
$\Delta\delta=2HR_p/R_s^2=2\cdot 5106\cdot 8.008\times10^{6}/(1.3636\times10^{8})^2=4.4\times10^{-6}$, that is, 4.4 parts per million.
:::

::: esercizio The terrestrial case [medio]
Calculate the signal of one scale height for the Earth in front of the Sun and compare it with the preceding one.
>>> soluzione
$2\cdot 8470\cdot 6.371\times10^{6}/(6.957\times10^{8})^2=2.23\times10^{-7}$, that is, 0.22 parts per million: twenty times less than the local case.
:::

::: esercizio The gain of the small star [medio]
By how much does the terrestrial signal grow in front of a red dwarf of 0.12 solar radii?
>>> soluzione
The stellar radius appears squared, so the gain is worth $(1/0.12)^2=69.4$: the signal passes from 0.22 to about 15 parts per million.
:::

::: esercizio The ratio of the radiances [medio]
Calculate the ratio between the radiances of {{pianeta}} and {{stella}} at fifteen micrometres.
>>> soluzione
$x_p=14{,}388/(15\cdot 304.5)=3.15$ and $x_s=14{,}388/(15\cdot 3060)=0.313$, from which $(\mathrm e^{0.313}-1)/(\mathrm e^{3.15}-1)=0.368/22.3=0.0165$.
:::

::: esercizio Depth of the eclipse [medio]
Calculate the depth of the secondary eclipse of {{pianeta}} at fifteen micrometres.
>>> soluzione
$\delta_{\text{ecl}}=3.45\times10^{-3}\cdot 0.0165=5.7\times10^{-5}$, that is, 57 parts per million.
:::

::: esercizio The case of the bare rock [medio]
Repeat the calculation for a daytime hemisphere at 243 kelvins, as for a bare and dark rock.
>>> soluzione
$x_p=14{,}388/(15\cdot 243)=3.95$, from which a ratio of radiances of $0.368/50.7=0.00727$ and a depth of 25 parts per million, less than half of the preceding case.
:::

::: esercizio The number of transits [avanzato]
With a signal of five scale heights and a noise of 30 parts per million per transit, how many transits are needed for five standard deviations?
>>> soluzione
The signal is worth $5\cdot 4.4=22$ parts per million, so the ratio over one transit is worth $22/30=0.73$. To reach five $(5/0.73)^2=47$ transits are needed, that is, about eighty-eight hours of observation distributed over more than three years, given the period of {{year|4}} days.
:::

::: esercizio The comparison between the two methods [avanzato]
Compare the number of events necessary in transmission and in emission to distinguish an atmosphere from a bare rock.
>>> soluzione
In transmission the signal is worth 22 parts per million with a noise of 30, so 47 transits are needed. In emission the difference between the two hypotheses is worth $57-25=32$ parts per million, and with a noise of 25 per event the ratio over one event is worth 1.28, from which $(5/1.28)^2=16$ eclipses. The second method requires a third of the events, and for this reason the programmes dedicated to the rocky planets measure the eclipses.
:::

::: esercizio The Rayleigh slope [avanzato]
By how much does the apparent radius of {{pianeta}} grow passing from 1 to 0.5 micrometres, through Rayleigh scattering alone?
>>> soluzione
The cross section grows by a factor of $2^4=16$, and the apparent radius grows by one scale height for every factor e of cross section, that is, by $\ln 16=2.77$ scale heights, equal to 14.2 kilometres. The variation of the depth is worth $2\cdot 14{,}200\cdot 8.008\times10^{6}/(1.3636\times10^{8})^2=12.2$ parts per million.
:::

::: esercizio The effect of the molar mass [avanzato]
If the local atmosphere were of hydrogen and helium, with a mean molar mass of 2.3 grams per mole, how much would the signal be worth?
>>> soluzione
The scale height would grow by a factor of $40.2/2.3=17.5$, reaching 89.4 kilometres, and the signal of one scale height would pass from 4.4 to 77 parts per million. An atmosphere of that kind would therefore be detectable with a few transits, and its absence is established with ease: this is the asymmetry for which the measurements of transmission exclude the light atmospheres and struggle with the heavy ones.
:::

## Sources {#fonti}

Register of the occultations of {{colonia}}, collection of problems. Book of the galaxy, chapter “Atmospheres of exoplanets and JWST”, section Exercises.
