---
id: m09
titolo: The scale height
sottotitolo: From the hydrostatic equilibrium to the exponential law
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:arco
concetti: scale height; density of the atmosphere
fonti: register of the pools of {{colonia}}, notebook of calculation; Book of the galaxy, chapter “Titan, chemistry without water”, section An atmosphere denser than ours
c-gr: g/9.81
c-albp: 100*albedo
---

The natural arch on the eastern edge of the field offers a difference in height of sixty metres on which the teams verify the barometric measurements, and the session of calculation is held there.

## The statement {#enunciato}

In an isothermal atmosphere in hydrostatic equilibrium, composed of an ideal gas of constant molar mass, the pressure decreases exponentially with the altitude according to

$$p(z)=p_0\,\mathrm e^{-z/H},\qquad H=\frac{RT}{Mg}$$

where $H$ takes the name of scale height.

## The steps {#passi}

The first step is the hydrostatic equilibrium. Consider a layer of atmosphere of infinitesimal thickness $\mathrm dz$ and unit area: its weight is worth $\rho g\,\mathrm dz$, and it has to be balanced by the difference of pressure between the lower face and the upper one. From this follows

$$\frac{\mathrm dp}{\mathrm dz}=-\rho g$$

where the negative sign expresses that the pressure diminishes going up.

The second step introduces the equation of state. For an ideal gas of molar mass $M$ at the temperature $T$ the relation $pV=nRT$ holds, and dividing by the volume the density is obtained

$$\rho=\frac{pM}{RT}$$

which links the density to the pressure at the same point.

The third step substitutes the density in the equation of the equilibrium:

$$\frac{\mathrm dp}{\mathrm dz}=-\frac{pMg}{RT}$$

a differential equation with separable variables, in which the derivative of the pressure turns out to be proportional to the pressure itself.

The fourth step separates the variables and integrates. One writes $\mathrm dp/p=-(Mg/RT)\,\mathrm dz$, and integrating between the ground and the altitude $z$, with $T$, $M$ and $g$ constant, one obtains

$$\ln\frac{p}{p_0}=-\frac{Mgz}{RT}$$

from which the exponential form stated, with $H=RT/(Mg)$.

## What the quantity means {#significato}

| Altitude | Pressure relative to the one at the ground |
|---|---|
| $H$ | 0.368 |
| $2H$ | 0.135 |
| $3H$ | 0.050 |
| $0.693\,H$ | 0.500 |

The last row indicates the altitude of halving, equal to the product of the scale height by the natural logarithm of two.

| Body | Scale height | Altitude of halving |
|---|---|---|
| Titan | 20.6 kilometres | 14.3 |
| Earth | 8.4 | 5.8 |
| {{pianeta}} | 4.56 | 3.16 |

The last row explains why on the local plateau, at three thousand metres above the port, the pressure falls to a little more than half of the one at the ground.

## Where the demonstration halts {#limiti}

| Hypothesis | Reality |
|---|---|
| temperature constant with the altitude | it varies by tens of kelvins |
| constant gravity | it diminishes with the square of the distance from the centre |
| constant molar mass | it changes where the species separate or dissociate |
| ideal gas | good approximation at the pressures considered |

The first row introduces the greatest error in the first kilometres, because the temperature of a troposphere diminishes going up and the atmosphere turns out to be more compressed than the isothermal model foresees.

The second hypothesis becomes relevant when the altitude considered is comparable with the radius of the body. On Titan the atmosphere extends for more than a thousand kilometres against a radius of 2,574.7, so the gravity in the upper atmosphere turns out to be appreciably lower than the one at the ground and the scale height grows with the altitude. On {{pianeta}}, with a radius of {{R|0}} kilometres and a flattened atmosphere, the effect stays negligible up to some tens of kilometres.

## The verification on the spot {#verifica}

| Quantity | Value measured at the arch |
|---|---|
| difference in height between the base and the summit | 60.4 metres |
| pressure at the base | 412.1 millibars |
| pressure at the summit | 406.7 |
| ratio measured | 0.98690 |
| ratio foreseen with $H$ equal to 4,556 metres | 0.98683 |

The agreement between the last two rows falls within the precision of the barometers, and the register of the pools reports it as a local verification of the law over a difference in height small with respect to the scale height.

The difference in height of the arch corresponds to a little more than one per cent of the scale height, so the verification probes the regime in which the exponential is well approximated by a straight line. To probe the curvature of the law the teams repeat the measurement on the plateau, where the difference in height reaches three thousand metres: there the ratio measured is worth 0.517 against a value foreseen of 0.518, and the difference between the exponential law and its linear approximation, which would give 0.342, becomes evident. Fulvio Baraldi considers this second measurement the most instructive, because it shows that an exponential law is distinguished from a linear one only when the interval of measurement is comparable with the characteristic scale.

## From the scale height to the mass of the atmosphere {#massa}

The exponential law allows the overall mass of an atmosphere to be obtained with a short calculation. The mass per unit of area is obtained by integrating the density along the vertical, and since the density follows the same exponential law as the pressure one obtains $\rho_0 H$, that is, the product of the density at the ground by the scale height. The same result follows from the hydrostatic equilibrium with no integration, because the pressure at the ground is the weight of the column per unit of area, so the mass is worth $p_0/g$: the two expressions coincide, as is verified by substituting $\rho_0=p_0M/(RT)$ and $H=RT/(Mg)$.

| Body | Density at the ground | Scale height | Mass per square metre |
|---|---|---|---|
| Titan | 5.2 kilograms per cubic metre | 20.6 kilometres | 107,000 kilograms |
| Earth | 1.22 | 8.4 | 10,200 |
| {{pianeta}} | 0.73 | 4.56 | 3,330 |

The values of the fourth column coincide within the rounding with those obtained as the ratio between pressure and gravity, and the small difference derives from the hypothesis of constant temperature.

The total mass of the atmosphere follows by multiplying by the surface of the body. For Titan, with a radius of 2,574.7 kilometres, the surface is worth about $8.33\times10^{13}$ square metres, from which an atmospheric mass of about $9\times10^{18}$ kilograms, almost twice the terrestrial one, which amounts to about $5.1\times10^{18}$. The result sums up in one figure the particular character of the satellite: a moon less massive than Mercury carries an atmosphere more massive than that of the Earth.

The calculation also clarifies which quantity counts for the chemistry. The reactions depend on the number of molecules available along the column, and therefore on the mass per unit of area, instead of on the pressure: the pressure at the ground of Titan exceeds the terrestrial one by only one and a half times, while the quantity of gas exceeds it by ten times. A photochemistry that acts on the whole column therefore has ten times the terrestrial material available, and a correspondingly long time of processing.

## Questions {#esercizi}

::: esercizio The altitude of halving [base]
Why is the altitude of halving worth 0.693 times the scale height?
>>> soluzione
Because from the exponential law, imposing that the pressure reduce to half, one obtains $z=H\ln 2$, and the natural logarithm of two is worth 0.693.
:::

::: esercizio The most fragile hypothesis [medio]
Which hypothesis of the demonstration introduces the greatest error in the first kilometres?
>>> soluzione
The constant temperature: in a troposphere the temperature diminishes going up, so the atmosphere is more compressed than the isothermal model foresees and the pressure falls more rapidly than the exponential law at fixed temperature.
:::

::: esercizio Why the verification on the arch says little [avanzato]
Why does the difference in height of the arch verify the law only in part?
>>> soluzione
Because sixty metres correspond to a little more than one per cent of the local scale height, and in that regime the exponential coincides with its linear approximation within one part in ten thousand: the measurement verifies the value of the scale height without distinguishing between the exponential law and a linear law with the same initial slope. The distinction requires an interval comparable with the scale height, such as the three thousand metres of the plateau, where the exponential law foresees a ratio of 0.518 against the 0.342 of the linear approximation, and the measurement supplies 0.517.
:::

## Sources {#fonti}

Register of the pools of {{colonia}}, notebook of calculation, first season. Book of the galaxy, chapter “Titan, chemistry without water”, section An atmosphere denser than ours.
