---
id: m20
titolo: Problems on exoplanets
sottotitolo: Transits, radial velocities, probabilities and densities
tipo: problemi
livello: applica
minuti: 65
luogo: sito:relitto
concetti: transit depth; transit duration; transit probability; semi-amplitude; mean density; minimum mass
fonti: notebook of the observatory of {{colonia}}, collection of problems; Book of the galaxy, chapter “Discovering exoplanets”, section Exercises
c-gr: g/9.81
c-albp: 100*albedo
---

The wreck of the first high-altitude tractor, left on the pass as a store, houses the sessions of exercises of the programme.

## The data {#dati}

| Quantity | Symbol | Value |
|---|---|---|
| solar radius | $R_\odot$ | 695,700 kilometres |
| terrestrial radius | $R_\oplus$ | 6,371 kilometres |
| radius of Jupiter | $R_J$ | 71,492 kilometres |
| solar mass | $M_\odot$ | $1.989\times10^{30}$ kilograms |
| terrestrial mass | $M_\oplus$ | $5.972\times10^{24}$ kilograms |
| astronomical unit | | $1.496\times10^{8}$ kilometres |
| constant of gravitation | $G$ | $6.674\times10^{-11}$ units of the international system |

The first three rows serve in the problems on the transits, the others in the dynamical ones.

| Quantity of the local system | Value |
|---|---|
| radius of {{stella}} | 136,357 kilometres, 0.196 solar radii |
| mass of {{stella}} | 0.162 solar masses |
| radius of the orbit | {{a|4}} astronomical units |
| period | {{year|4}} days |
| radius of {{pianeta}} | {{R|0}} kilometres |
| mass of {{pianeta}} | {{MRel|3}} terrestrial masses |

The six rows serve in the problems of comparison.

## Warnings {#avvertenze}

The solutions of this collection stop at two or three significant figures. In the problems on the transits the limb darkening is neglected and a central transit is assumed. In the problems on the radial velocities a circular orbit and an inclination of ninety degrees are assumed, and therefore a unit sine.

## How to set up the problems {#impostazione}

The problems of this collection belong to three families. The first concerns the transits, and is solved with ratios between lengths: the depth is the square of the ratio between the radii, the probability is the ratio between the stellar radius and that of the orbit, the duration is the period multiplied by that ratio and divided by pi. The control consists in verifying that the depth turns out to be a small fraction, because a value higher than some per cent would indicate a stellar companion instead of a planet.

The second family concerns the dynamics, and is solved with the third law of Kepler and with the relation of the semi-amplitude. The most frequent error consists in forgetting the fractional exponents: the stellar mass appears raised to two thirds and the period to minus one third, so an error of a factor of two on the stellar mass produces an error of thirty-seven per cent on the semi-amplitude instead of a hundred. The control consists in comparing the result with the two reference values, nine centimetres per second for the Earth-Sun system and 12.5 metres per second for the Sun-Jupiter one.

The third family concerns the densities and the compositions, and requires attention to the units: the masses are expressed in kilograms, the radii in metres, and the result in kilograms per cubic metre is compared with the 5,513 of the Earth and with the 1,326 of Jupiter. The control consists in verifying that a planet with a density higher than the terrestrial one has a mass compatible with a composition of silicates and iron, because much greater densities require implausible fractions of iron.

| Family | Principal relation | Control |
|---|---|---|
| transits | ratios between radii and distances | small depth |
| dynamics | third law and semi-amplitude | comparison with the two references |
| density | mass divided by volume | comparison with Earth and Jupiter |

One recommendation holds for all three: the data of departure have two or three significant figures, so the results are to be rounded accordingly, and a value reported with six figures suggests a non-existent precision.

## Problems {#esercizi}

::: esercizio Transit of the Earth [base]
Calculate the depth of the transit of the Earth in front of the Sun in parts per million.
>>> soluzione
$\delta=(6371/695{,}700)^2=8.39\times10^{-5}$, that is, 84 parts per million.
:::

::: esercizio Transit of Jupiter [base]
Calculate the depth of the transit of Jupiter in front of the Sun.
>>> soluzione
$\delta=(71{,}492/695{,}700)^2=0.0106$, that is, about one per cent.
:::

::: esercizio Local transit [base]
Calculate the depth of the transit of {{pianeta}} in front of {{stella}}.
>>> soluzione
$\delta=(7008.1/136{,}357)^2=2.64\times10^{-3}$, that is, 2,641 parts per million.
:::

::: esercizio Probability of transit [base]
Calculate the probability that {{pianeta}} transits for a distant observer.
>>> soluzione
$R_s/a=136{,}357/3{,}051{,}840=0.0447$, that is, 4.47 per cent.
:::

::: esercizio Duration of the transit [medio]
Calculate the duration of a central transit of {{pianeta}}.
>>> soluzione
$T=(P/\pi)(R_s/a)=(63.38\ \text{h}/\pi)\cdot 0.0447=0.902$ hours, that is, 54 minutes.
:::

::: esercizio Radius from the ratio [medio]
A transit 900 parts per million deep in front of a star of 0.5 solar radii: how much is the radius of the planet worth?
>>> soluzione
$R_p=R_s\sqrt{\delta}=0.5\cdot 695{,}700\cdot 0.03=10{,}436$ kilometres, that is, 1.64 terrestrial radii.
:::

::: esercizio Mean density [medio]
Calculate the mean density of {{pianeta}} and compare it with the terrestrial one.
>>> soluzione
$\rho=M/(\frac43\pi R^3)=7.95\times10^{24}/(1.44\times10^{21})=5514$ kilograms per cubic metre, practically equal to the 5,513 of the Earth.
:::

::: esercizio Local semi-amplitude [medio]
Calculate the semi-amplitude of the radial velocity that {{pianeta}} imposes on {{stella}}.
>>> soluzione
With $P=228{,}165$ seconds, $(2\pi G/P)^{1/3}=1.22\times10^{-5}$ and $M^{2/3}=4.70\times10^{19}$, one obtains $K=1.22\times10^{-5}\cdot 7.95\times10^{24}/4.70\times10^{19}=2.07$ metres per second.
:::

::: esercizio Radius of the orbit from the period [medio]
Verify the radius of the orbit of {{pianeta}} with the third law of Kepler.
>>> soluzione
$a=(GMP^2/4\pi^2)^{1/3}$ with $M=3.22\times10^{29}$ kilograms and $P=228{,}165$ seconds gives $3.05\times10^{9}$ metres, that is, 0.0204 astronomical units.
:::

::: esercizio The number of stars [avanzato]
How many stars is it necessary to survey to expect a transit of a planet like {{pianeta}}, assuming that half of the red dwarfs possesses one?
>>> soluzione
The product of the geometrical probability by the fraction of stars is worth $0.0447\cdot 0.5=0.0224$, so about forty-five stars are necessary, before taking account of the efficiency of detection, which increases the number by a factor between two and ten.
:::

::: esercizio The comparison of the semi-amplitudes [avanzato]
Break down into the three factors the ratio of twenty-three between the local semi-amplitude and that of the Earth-Sun system.
>>> soluzione
The mass of the planet contributes 1.33; the stellar mass raised to minus two thirds contributes $0.162^{-2/3}=3.37$; the period raised to minus one third contributes $(2.6408/365.25)^{-1/3}=5.17$. The product is worth 23.2, in agreement with the ratio between 2.07 metres per second and 9 centimetres per second.
:::

::: esercizio The correction of the radius [avanzato]
By how much does the probability of transit of a planet of the radius of Jupiter in front of a star of 0.196 solar radii grow, including the grazing transits?
>>> soluzione
The numerator passes from 136,357 to 207,849 kilometres, that is, it grows by 52 per cent, and the probability rises from 4.47 to 6.81 per cent. The transits thus included are grazing, with a V profile and a depth reduced with respect to the ratio between the areas, so they require better photometry to be recognised.
:::

::: esercizio The true mass [avanzato]
A star shows a semi-amplitude compatible with a minimum mass of two terrestrial masses. Which true mass corresponds to an inclination of thirty degrees, and which median value is expected for random orientations?
>>> soluzione
With a sine of 0.5 the true mass is worth four terrestrial masses. For random orientations the median value of the sine is worth about 0.87, so the median true mass exceeds the minimum by fifteen per cent, that is, it is worth about 2.3 terrestrial masses.
:::

## Sources {#fonti}

Notebook of the observatory of {{colonia}}, collection of problems. Book of the galaxy, chapter “Discovering exoplanets”, section Exercises.
