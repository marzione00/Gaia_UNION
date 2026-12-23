---
id: m18
titolo: Wave and light problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the journey of light from the star to the temperature that the planet would have without its air, by way of the flux, radio waves, the fields of the wave, Malus’s law, the push on a panel, the air mass, the force on the sail, a more distant planet, expelled dust, the time of a sail, the near field of an aerial and the pressure in the furnace
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: propagating fields; speed of light and vacuum constants; electromagnetic spectrum; windows of the atmosphere; intensity and Poynting vector; inverse-square law; solar constant and flux of the planets; momentum of light; radiation pressure; ratio of light pressure to gravity; solar sails; Malus's law; luminosity of stars
fonti: Book of the galaxy, chapter “Electromagnetic waves and light pressure”, paragraph “Exercises”; original problems written for this planet
c-tl: a*1.496e11/3e8/60
c-wm: flux*1361
c-em: sqrt(2*flux*1361/(3e8*8.854e-12))
c-ig: flux*1361*0.87
c-fp: flux*1361*0.87*20/3e8*1e6
c-im: flux*1361*exp(-0.1*2)
c-fv: 2*flux*1361*1000/3e8*1000
c-wq: flux*1361/4
c-ms: a^3/(year/365.25)^2
c-bd: 0.57*Lstar/ms
c-bg: bd/2.5
c-ac: 2*flux*1361/(3e8*0.010)*1000
c-td: 1e4/(ac/1000)/86400
c-te: ((1-albedo)*flux*1361/(4*5.67e-8))^0.25
c-dt: T-((1-albedo)*flux*1361/(4*5.67e-8))^0.25
---
## The data {#dati}

The problems use $c = 3.00 \times 10^{8}$ m/s, $\varepsilon_0 = 8.854 \times 10^{-12}$ F/m, $\mu_0 = 4\pi \times 10^{-7}$ T·m/A, the Stefan-Boltzmann constant $\sigma = 5.67 \times 10^{-8}$ W/(m²·K⁴), the astronomical unit $1.496 \times 10^{11}$ m and the solar constant 1361 W/m². On {{pianeta}} the star is about {{Lstar|0}} times as luminous as the Sun and lies about {{a|2}} astronomical units away; the flux at the edge of the atmosphere is about {{wm|0}} W/m², the albedo of the planet about {{albedo|2}} and the mean temperature of the ground about {{T|0}} K.

## How to check a result {#verifica}

Three questions uncover most of the errors in these problems. Is the quantity sought an intensity, a pressure or a force? The first two refer to one square metre, the third to the whole surface, and the conversion between intensity and pressure always goes through a division by $c$, which brings the number down by eight orders of magnitude. Does the surface absorb, does it reflect or is it tilted? The factor changes between one and two, and a tilt brings in cosines that must not be forgotten. And does the result have a reasonable order of magnitude? The pressures of light are measured in micropascals, the electric fields of starlight in hundreds of volts per metre, and radio wavelengths in centimetres or metres.

## Basic level {#base}

::: esercizio The journey of light [base]
How long does the light of the star take to reach the planet?
>>> soluzione
$t = d/c$, with $d$ equal to {{a|2}} astronomical units: about {{tl|0}} minutes.
:::

::: esercizio The flux of the planet [base]
Check the flux at the edge of the atmosphere from the luminosity and the distance of the star, using the solar constant.
>>> soluzione
$F = 1361 \times L/d^2$, with $L$ in solar luminosities and $d$ in astronomical units: about {{wm|0}} W/m².
:::

::: esercizio The radio [base]
How long is a radio wave at 100 MHz?
>>> soluzione
$\lambda = 3.00 \times 10^{8}/10^{8} = 3.0$ m.
:::

::: esercizio The magnetic field [base]
A wave has an electric field of amplitude 1000 V/m. What is the amplitude of its magnetic field?
>>> soluzione
$B = E/c \approx 3.3 \times 10^{-6}$ T.
:::

::: esercizio Malus [base]
Polarised light of 200 W/m² passes through a polariser inclined at 70°. How much of it passes?
>>> soluzione
$200 \times \cos^2 70° = 200 \times 0.117 \approx 23$ W/m².
:::

## Intermediate level {#medio}

::: esercizio The field of the star [medio]
What amplitude would the electric field of a sinusoidal wave with the intensity of the star’s light at the edge of the atmosphere have?
>>> soluzione
$E_0 = \sqrt{2I/(c\varepsilon_0)} \approx$ {{em|0}} V/m.
:::

::: esercizio The push on the panel [medio]
A black panel of 20 m² receives at the ground 87% of the light at the edge of the atmosphere, perpendicularly. What force does light exert on it?
>>> soluzione
$F = IA/c \approx$ {{fp|0}} µN, the weight of a few milligrams.
:::

::: esercizio The air mass [medio]
With an optical depth of 0.10, what direct flux arrives with the star 60° from the vertical?
>>> soluzione
The air mass is 2, and $I = I_0e^{-0.2} \approx$ {{im|0}} W/m².
:::

::: esercizio The force on the sail [medio]
A perfectly reflecting sail of 1000 m² is perpendicular to the light of the star at the distance of the planet. What force does it receive?
>>> soluzione
$F = 2IA/c \approx$ {{fv|2}} mN.
:::

::: esercizio The more distant planet [medio]
What flux would a planet at twice the distance from the star receive?
>>> soluzione
A quarter: about {{wq|0}} W/m².
:::

## Advanced level {#avanzato}

::: esercizio The expelled dust [avanzato]
Around this star the ratio between the push of light and gravity is about {{bd|1}}$/(\rho s)$, with $\rho$ in g/cm³ and $s$ in µm. Does a grain of rock 1 µm in radius, with a density of 2.5 g/cm³, detached from a comet in a circular orbit, stay bound to the star?
>>> soluzione
The ratio is about {{bg|2}}, more than one half and indeed more than one: light overcomes gravity, and the grain is pushed out of the system.
:::

::: esercizio Ten kilometres per second [avanzato]
How long does a sail of 10 g/m², at the distance of the planet, take to gain 10 km/s, if the push stays the same?
>>> soluzione
The acceleration is about {{ac|2}} mm/s², and $t = \Delta v/a \approx$ {{td|0}} days.
:::

::: esercizio The near field [avanzato]
To what distance does the near field of a 2.0 m dish at 10 GHz extend?
>>> soluzione
$\lambda = 3$ cm and $2D^2/\lambda = 2 \times 4/0.03 \approx 270$ m.
:::

::: esercizio The pressure in the furnace [avanzato]
What pressure does radiation at equilibrium exert inside a furnace at 3000 K?
>>> soluzione
$p = 4\sigma T^4/(3c) = 4 \times 5.67 \times 10^{-8} \times 8.1 \times 10^{13}/(9.0 \times 10^{8}) \approx 0.020$ Pa.
:::

::: esercizio The planet without air [avanzato]
What mean temperature would the planet have if it emitted like a black body and absorbed the light of the star with its albedo, without the effect of its air? Compare it with the measured one.
>>> soluzione
$T = [(1 - A)F/(4\sigma)]^{1/4} \approx$ {{te|0}} K. The ground measures on average about {{T|0}} K: the carbon dioxide air warms it by about {{dt|0}} K.
:::
