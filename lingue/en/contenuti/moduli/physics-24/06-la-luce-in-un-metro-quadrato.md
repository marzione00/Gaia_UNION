---
id: m06
titolo: Light in a square metre
sottotitolo: Estimate on the rim of a crater, at noon, of how much energy the light of the star brings to one square metre, of how large the electric and magnetic fields of the light wave are, of how hard light pushes on the surface that absorbs it and of how much power the whole planet intercepts
tipo: stima
livello: applica
minuti: 35
luogo: raro:cratere
concetti: energy and Poynting vector; electromagnetic waves; Maxwell's equations; polarisation
fonti: Book of the galaxy, chapter “Electromagnetic induction”, paragraph “Electromagnetic waves, energy and momentum”; for Earth’s solar constant, the value of about 1361 W/m² adopted from satellite measurements
c-fl: flux*1361
c-e0: sqrt(2*flux*1361/(3e8*8.854e-12))
c-b0: sqrt(2*flux*1361/(3e8*8.854e-12))/3e8*1e6
c-pr: flux*1361/3e8*1e6
c-pm: flux*1361/3e8/g*1e6
c-pt: pi*(R*1000)^2*flux*1361/1e17
c-pf: pi*(R*1000)^2*flux*1361/3e8/1e8
---
## The crater at noon {#cratere}

The Sami crater is a circular bowl a couple of kilometres across, dug by a meteorite in a plateau a few hours’ walk from the colony. From its rim, at noon, the star shines high in a cloudless sky. Tommaso Rizzi has climbed up there with Sindre Aune, the lighthouse keeper, who wants to measure the transparency of the air to adjust the power of the lantern. Tommaso, sweating under his mask, wonders how much energy is raining down on him. Sindre suggests that he estimate it, and that together they estimate what the electric and magnetic fields that Maxwell speaks of are in that light.

## How much energy {#intensita}

Earth receives from the Sun, outside the atmosphere, about 1361 watts on every square metre perpendicular to the rays. The planet, further from its star in proportion to the star’s luminosity, receives about {{fl|0}} watts per square metre outside the atmosphere, a fifth less than Earth. The atmosphere, dense and rich in carbon dioxide, absorbs and scatters part of it, and perhaps seventy per cent reaches the ground on a clear day: seven or eight hundred watts per square metre. On an exposed human body, with a cross-section of about half a square metre, there arrive therefore a few hundred watts: more than the heat the body produces at rest, and the reason why Tommaso is sweating.

## The fields of light {#campi}

The intensity of an electromagnetic wave is linked to the amplitude of its electric field by $I = \frac12 c\varepsilon_0E_0^2$. Turning the formula round, $E_0 = \sqrt{2I/c\varepsilon_0}$, outside the atmosphere the electric field has an amplitude of about {{e0|0}} volts per metre, almost a kilovolt per metre. The corresponding magnetic field, $B_0 = E_0/c$, is about {{b0|1}} microtesla, less than a tenth of the magnetic field of the planet. They are surprising numbers for something that we perceive only as light and heat. The electric field of Earth’s clear air, the static field between the ground and the upper atmosphere, is about a hundred volts per metre; that of light is ten times as strong, but it oscillates six hundred million million times a second, and no charge of a macroscopic body has time to follow it. The electrons of the atoms do follow it, and this is how light is absorbed.

The light of the star, moreover, is made of waves emitted by billions of billions of independent atoms, with random phases and polarisations. The electric field at a point is the sum of all these waves, and changes direction in a disordered way: the numbers found are typical amplitudes, and describe an average wave.

## The push of light {#pressione}

A wave carries momentum as well as energy, and a surface that absorbs it receives a push from it. The radiation pressure on a black surface perpendicular to the rays is the intensity divided by the speed of light, $p = I/c$, and is about {{pr|1}} millionths of a pascal. On one square metre it is a force of a few millionths of a newton, equal to the weight, on the planet, of about {{pm|2}} milligrams: a grain of sand. A mirror surface, which reflects light instead of absorbing it, receives twice the push. For the bodies of everyday life this force is negligible, but on a sail of extremely thin film in space, far from all friction, it accelerates slowly and without rest: the experimental solar sails launched from Earth have shown that the light of the Sun is enough to change the orbit of a light vehicle.

## The whole planet {#pianeta}

The planet intercepts the light of the star with its disc, of area $\pi R^2$. With a radius of {{R|0}} km the power intercepted, $P = \pi R^2 I$, is about {{pt|2}} × 10¹⁷ watts, thousands of times the power consumed by the whole of humanity on Earth. It is this power that warms the planet, moves its winds, feeds the storms that come up from the sea and makes the forests of the valley grow. The same light pushes the planet away from the star with a force of about {{pf|1}} × 10⁸ newtons, which seems large and is instead minute compared with the gravitational attraction of the star, smaller than it by many orders of magnitude.

## How many photons {#fotoni}

Sindre adds one last estimate, which opens the way to the next planet. If light is made of packets of energy, photons, and a photon of visible light carries on average about two electronvolts, that is $3.2 \times 10^{-19}$ joules, then on every square metre outside the atmosphere there arrive every second about $3 \times 10^{21}$ photons. The number is so large that light seems a continuous wave; to see the single packets the intensity has to be reduced by many orders of magnitude, as the path on [photons](unit:physics-25) will show.

## The light under the clouds {#nuvole}

The sum for the intensity holds for a clear sky. On {{pianeta}} the storms that come up from the sea often cover the sky, and under a thick blanket of cloud perhaps a tenth of the light of a clear day reaches the ground. Clouds are made of water droplets of a few micrometres, larger than the wavelength of visible light, and they scatter it almost equally at all colours: this is why they look white or grey, while the clear sky, where the scattering is done by the molecules of the air, much smaller than the wavelength, is blue. The energy that the clouds send back towards space does not warm the ground, and an overcast day is cooler than a clear one. The colony’s solar fields, in the weeks of the storms, thus produce a fraction of their power, and the power station on the river becomes the main source.

::: esercizio Power under the clouds [base]
A panel of 2.0 m² converts 20% of the light it receives. How much power does it give with 750 W/m² and with 75 W/m²?
>>> soluzione
$0.20 \cdot 750 \cdot 2.0 = 300$ W on a clear day, 30 W under the clouds.
:::

## Summary {#riassunto}

The light of the star brings to the outside of the planet’s atmosphere a little over a thousand watts per square metre, seven or eight hundred at the ground on a clear day. The fields of the corresponding wave are almost a kilovolt per metre for the electric field and a few microtesla for the magnetic one. Light exerts a pressure of a few millionths of a pascal, equal to the intensity divided by $c$, twice that on a mirror. The planet intercepts more than $10^{17}$ watts. With about two electronvolts per photon, one square metre receives a few thousand billion billion photons a second.

## Check questions {#controllo}

::: esercizio The lamp [base]
Two metres from a lamp that emits 100 W of light in all directions, what intensity is received?
>>> soluzione
$I = 100/(4\pi \cdot 2^2) \approx 2.0$ W/m².
:::

::: esercizio The field of the lamp [medio]
What electric field amplitude corresponds to the intensity of the previous exercise?
>>> soluzione
$E_0 = \sqrt{2 \cdot 2.0/(3.0 \times 10^8 \cdot 8.85 \times 10^{-12})} \approx 39$ V/m.
:::

::: esercizio The sail [medio]
A reflecting sail of 100 m² and 1.0 kg, in space near the planet and perpendicular to the rays, receives twice the push of a black surface. What acceleration does it receive?
>>> soluzione
$F = 2IA/c \approx 2 \cdot 1093 \cdot 100/3.0 \times 10^8 \approx 7.3 \times 10^{-4}$ N, and $a = F/m \approx 7 \times 10^{-4}$ m/s²: little, but in a day the speed grows by about sixty metres per second.
:::
