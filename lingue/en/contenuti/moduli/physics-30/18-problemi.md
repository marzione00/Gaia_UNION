---
id: m18
titolo: Thermal radiation and starlight problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the wall of the village to the heat of a winter night, by way of the maximum of the ice, the ultraviolet photon, the cooler star, Earth without a greenhouse effect, the luminosity of the star, the flux at the planet, the thin greenhouse, the photons of a lamp, the radiator of the dome, the radius of a giant, the black sphere in orbit, the classical law and the photons of the cosmic background
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: thermal radiation and emissivity; black body; Planck's law and quanta; Wien's law; Stefan-Boltzmann law; photons from a source; temperature, radius and luminosity of stars; colour index and spectral classes; equilibrium temperature of planets; greenhouse effect; cosmic microwave background
fonti: Book of the galaxy, chapter “Thermal radiation and starlight”, paragraph “Exercises”; original problems written for this planet
c-dh: dayH
c-lw: 2.898e-3/T*1e6
c-sp: Lstar*3.828e26/(4*pi*(a*1.496e11)^2)
c-teq: (flux*1361*(1-albedo)/(4*5.67e-8))^0.25
c-gh: T-(flux*1361*(1-albedo)/(4*5.67e-8))^0.25
c-t0: (flux*1361/(4*5.67e-8))^0.25
c-kwh: 52*dayH/2
---
## The data {#dati}

The problems use the Stefan-Boltzmann constant $\sigma = 5.67 \times 10^{-8}$ W/(m²K⁴), the Wien constant $b = 2.898 \times 10^{-3}$ m·K, Planck’s constant $h = 6.63 \times 10^{-34}$ J·s, Boltzmann’s constant $k = 1.38 \times 10^{-23}$ J/K, the luminosity of the Sun $L_\odot = 3.83 \times 10^{26}$ W, the solar radius $R_\odot = 6.96 \times 10^{8}$ m and the temperature of the Sun, 5772 K. On {{pianeta}} the star has a temperature of about 7760 K and a luminosity of about {{Lstar|0}} times that of the Sun, the orbit has a radius of {{a|3}} astronomical units, the albedo is {{albedo|2}}, the mean temperature of the surface {{T|0}} K and the day lasts {{dh|1}} hours.

## How to check a result {#verifica}

The laws of radiation hide three traps, each with a quick check. The first is the temperature scale: in fourth powers and in Wien’s law the temperature always goes in kelvin, and a result obtained with degrees Celsius can be recognised because it is absurdly small or negative. The second is the fourth power itself: doubling the temperature multiplies the power by sixteen, and a temperature that grows by only 19 per cent doubles the power, so results have to be compared with this sensitivity in mind. The third concerns the geometry of planets: a planet intercepts light with a disc and radiates from a sphere, and the factor of four between the two areas is the first thing to check in every balance.

## Basic level {#base}

::: esercizio The wall of the village [base]
How much power per square metre does a wall at 290 K with emissivity 0.90 emit?
>>> soluzione
$P/A = 0.90 \times 5.67 \times 10^{-8} \times 290^4 \approx 360$ W/m².
:::

::: esercizio The maximum of the ice [base]
Where does the Wien maximum fall for the radiation emitted by the surface of the planet, at its mean temperature?
>>> soluzione
$\lambda_{\max} = b/T$, about {{lw|1}} µm, in the thermal infrared.
:::

::: esercizio The ultraviolet photon [base]
How much energy does a 250 nm photon carry, in electronvolts?
>>> soluzione
$E = hc/\lambda \approx 1240$ eV·nm$/250$ nm $\approx 4.96$ eV.
:::

::: esercizio The cooler star [base]
The spectrum of a star has its maximum at 600 nm. What temperature does it have, and in which spectral class does it roughly fall?
>>> soluzione
$T = b/\lambda_{\max} = 2.898 \times 10^{-3}/6.00 \times 10^{-7} \approx 4830$ K, a star of class K.
:::

::: esercizio Earth without a greenhouse effect [base]
With a solar constant of 1361 W/m² and an albedo of 0.30, what equilibrium temperature does Earth have?
>>> soluzione
$T_{\text{eq}} = [1361 \times 0.70/(4 \times 5.67 \times 10^{-8})]^{1/4} \approx 255$ K.
:::

## Intermediate level {#medio}

::: esercizio The luminosity of the star [medio]
The planet’s star has a radius of 1.75 solar radii and a temperature of 7760 K. How many solar luminosities does it emit?
>>> soluzione
$L/L_\odot = 1.75^2 \times (7760/5772)^4 \approx 3.06 \times 3.27 \approx 10$.
:::

::: esercizio The flux at the planet [medio]
With the luminosity of the star and the radius of the orbit, what flux arrives at the planet, given that one astronomical unit is $1.496 \times 10^{11}$ m?
>>> soluzione
$S = L/(4\pi d^2) \approx$ {{sp|0}} W/m².
:::

::: esercizio The thin greenhouse [medio]
What equilibrium temperature does the planet have, with the flux it receives and its albedo, and how large is its greenhouse effect?
>>> soluzione
$T_{\text{eq}} = [S(1 - A)/(4\sigma)]^{1/4} \approx$ {{teq|0}} K. The mean temperature measured exceeds it by about {{gh|0}} K, the greenhouse effect of carbon dioxide.
:::

::: esercizio The photons of a lamp [medio]
A lamp emits 10 W of green light at 550 nm. How many photons does it emit per second?
>>> soluzione
One photon carries $hc/\lambda \approx 3.6 \times 10^{-19}$ J, so the lamp emits about $10/3.6 \times 10^{-19} \approx 2.8 \times 10^{19}$ of them per second.
:::

::: esercizio The radiator of the dome [medio]
A dome has to get rid of 50 kW with a radiator at 300 K, with emissivity 0.90, facing a sky equivalent to a black body at 150 K. What area is needed?
>>> soluzione
Each square metre gets rid of $0.90\sigma(300^4 - 150^4) \approx 388$ W, so about $50{,}000/388 \approx 130$ m² are needed.
:::

## Advanced level {#avanzato}

::: esercizio The radius of a giant [avanzato]
A star at 4500 K has a luminosity 150 times that of the Sun. What is its radius?
>>> soluzione
$R/R_\odot = \sqrt{150} \times (5772/4500)^2 \approx 12.2 \times 1.65 \approx 20$ solar radii.
:::

::: esercizio The black sphere in orbit [avanzato]
A black sphere, with zero albedo and emissivity one, rotates rapidly in orbit around the star at the same distance as the planet. What temperature does it reach? Why is it hotter than the planet’s equilibrium temperature?
>>> soluzione
$T = [S/(4\sigma)]^{1/4} \approx$ {{t0|0}} K. It is hotter because it absorbs all the light, while the planet, with its ice, reflects more than half of it.
:::

::: esercizio The classical law [avanzato]
With $x = hc/(\lambda kT)$, the Rayleigh-Jeans law overestimates Planck’s radiance by the factor $(e^x - 1)/x$. How large is the error for $x = 0.1$? And for 1 cm microwaves emitted by a body at 300 K, with $hc/k = 1.44 \times 10^{-2}$ m·K?
>>> soluzione
For $x = 0.1$ the factor is $(1.105 - 1)/0.1 \approx 1.05$, an error of 5 per cent. For the microwaves $x = 1.44 \times 10^{-2}/(0.01 \times 300) \approx 0.0048$, and the error is about 0.24 per cent: in that region the classical law is enough.
:::

::: esercizio The photons of the cosmic background [avanzato]
What mean energy do the photons of the cosmic background have, at 2.725 K, and to what wavelength does a photon with that energy correspond?
>>> soluzione
$E = 2.70kT \approx 2.70 \times 1.38 \times 10^{-23} \times 2.725 \approx 1.0 \times 10^{-22}$ J, about $6.3 \times 10^{-4}$ eV, and $\lambda = hc/E \approx 2.0$ mm.
:::

::: esercizio The heat of a night [avanzato]
A dome painted white would lose by radiation about 55 kW, a dome covered with metallised film about 3 kW. How much energy is saved in a night of the planet, which lasts half of the day?
>>> soluzione
The difference is 52 kW for half of a day of {{dh|1}} hours, that is about {{kwh|0}} kWh per night.
:::
