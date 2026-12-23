---
id: m14
titolo: Where the black body is not enough
sottotitolo: Limits discussed in the abandoned tunnels of the Duver mine, where the expedition’s old solar collectors and a light-emitting diode lamp show bodies that the black-body model describes badly, to understand why stars have lines and jumps in their spectra, why emissivity changes with colour, when the equilibrium temperature of a planet is wrong and which sources of light have no temperature at all
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:miniera-abbandonata
concetti: black body; thermal radiation and emissivity; temperature, radius and luminosity of stars; equilibrium temperature of planets
fonti: Book of the galaxy, chapter “Thermal radiation and starlight”, paragraphs “The black body”, “Temperature, radius and luminosity of stars”, “The equilibrium temperature of planets” and “Common mistakes”
c-t2: (flux*1361*(1-albedo)/(2*5.67e-8))^0.25
---
## The Duver store {#deposito}

When the Duver mine was closed, its tunnels became the store for the equipment of the first expedition that {{colonia}} no longer uses. Maddalena Ruspoli takes Samuele Vianello there to recover an old spectrometer, and along the tunnel they stop in front of two objects: a blackened solar collector, with a surface of an almost black blue, and a light-emitting diode lamp with a label that says “4000 K”. Maddalena uses them for a lesson on the limits of the model they have been using for weeks. The black body is an extremely useful idealisation, and knowing where it stops working is part of knowing how to use it.

## Stars have lines {#righe}

A star is not a black body. Its light arises in layers of gas at different temperatures: the light that comes out arrives from the deeper layers at the wavelengths at which the gas is transparent, from higher, cooler layers at the wavelengths at which the atoms absorb. The result is a continuous spectrum crossed by dark lines. In stars like the planet’s there is also a jump: below 365 nanometres hydrogen atoms in the second energy level are ionised and absorb strongly, and the ultraviolet flux of type A stars falls abruptly, even by a factor of two or more. A temperature obtained from the ratio between two colours, the colour temperature, therefore changes according to the filters used, and may differ by hundreds of kelvin from the effective temperature, the one that gives the total power with the Stefan-Boltzmann law. The log of the first expedition chose filters away from the lines and from the jump for this very reason.

The disc of a star, moreover, is unevenly lit. The edge looks darker than the centre, because by looking at a slant one sees higher, cooler layers; the Sun seen in a projection clearly shows this limb darkening.

## Emissivity that changes colour {#emissivita}

The simplest model treats real bodies as grey bodies, with the same emissivity at all wavelengths. Many materials do not behave like this. Snow reflects almost all visible light and is almost black in the thermal infrared. Carbon dioxide ice, as the spiders of Ulda show, is transparent to the light of the star and opaque to infrared. Polished metals reflect almost everything in both regions.

The expedition’s solar collector exploits this very difference. Its surface is a selective coating: it absorbs more than ninety per cent of the light of the star, which falls in the visible and in the near infrared, and has an emissivity of a few hundredths in the thermal infrared, at around ten micrometres, where the hot collector would radiate. It absorbs like a black body and radiates like a mirror, and reaches much higher temperatures than a plate painted black. A model that used a single emissivity for the collector would get its temperature wrong by tens of degrees.

## When the planet is wrong {#pianeta}

The equilibrium temperature of a planet too rests on fragile hypotheses. The first is that heat is spread over the whole surface. A planet that always turns the same face to its star, like many planets close to red dwarfs, radiates above all from the lit side: if the heat stays on that half, the temperature of the day side is calculated with a factor of two instead of four in the formula, and for the planet it would be about {{t2|0}} kelvin, against the 216 of the calculation with the heat well spread. The second hypothesis is that the albedo is known and constant, while it changes with the seasons, with the ice and with the clouds. The third is that the planet has no internal heat, while Jupiter, for example, radiates about one and a half times, almost twice, the energy it absorbs from the Sun, because it is still contracting and cooling from its formation.

The fourth hypothesis concerns the atmosphere, which can warm and can also cool. The greenhouse effect warms the surface; a high haze that absorbs the light of the star and re-emits it towards space, without its reaching the ground, cools it. On Titan, the moon of Saturn, a haze of organic compounds produces a cooling of this type, called the anti-greenhouse effect, which partly compensates for its greenhouse effect.

## Lights without a temperature {#luci}

The light-emitting diode lamp bears the label “4000 K”, but the diode is barely lukewarm, a very long way from four thousand kelvin. The label indicates a correlated colour temperature, that is the temperature of the black body whose colour most resembles that of the lamp. The spectrum of the diode is made of a narrow peak in the blue, emitted by the semiconductor, and of a broad band in the yellow, emitted by a fluorescent material that absorbs part of the blue. It is not a black-body spectrum, and Wien’s law applied to its peak would give a number without meaning.

The same holds for all sources far from thermal equilibrium, such as lasers, discharge lamps, auroras and neon signs. Their light arises from atoms or charges excited selectively, and their spectra have lines and bands that say how they were excited, more than how hot they are. The laws of Planck, of Wien and of Stefan and Boltzmann hold for radiation in equilibrium with the matter that emits it.

## Very small and very close objects {#piccoli}

The black-body model also assumes that objects are much larger than the wavelength of the radiation. A grain of interstellar dust, a fraction of a micrometre wide, radiates badly at wavelengths longer than itself, and its emissivity falls with wavelength; astronomers take this into account when they measure the temperature of the cold dust of galaxies. At the opposite extreme, two surfaces a few tens of nanometres apart, much less than the thermal wavelength, can exchange by radiation much more heat than the Stefan-Boltzmann law predicts, thanks to waves that stay confined near the surfaces. Measurements in recent decades have confirmed it.

## Summary {#riassunto}

The black body is an ideal model with precise limits. Stars have lines, jumps such as that of hydrogen below 365 nm in A stars and edges darker than the centre, and the colour temperature may differ from the effective temperature. Many materials have an emissivity that changes with wavelength: snow, carbon dioxide ice and the selective coatings of solar collectors, which absorb like black bodies and radiate like mirrors. The equilibrium temperature of planets depends on the distribution of heat, on the albedo, on internal heat and on the atmosphere, which can warm or cool. Sources out of equilibrium, such as light-emitting diodes and lasers, have no true temperature, and their colour temperature is only a label. Small grains and extremely close surfaces escape the Stefan-Boltzmann law.

## Check questions {#controllo}

::: esercizio The factor of two [base]
By how much does the equilibrium temperature grow if the factor of two is used in the formula instead of the factor of four?
>>> soluzione
By a factor $2^{1/4} \approx 1.19$, that is about 19 per cent.
:::

::: esercizio The selective collector [medio]
A collector with an absorption of 0.95 for the light of the star and an emissivity of 0.05 in the infrared receives 1000 W/m² and loses heat only by radiating from its exposed face, towards negligible surroundings. What temperature does it reach? And a black plate with absorption and emissivity 0.95?
>>> soluzione
For the collector $0.95 \times 1000 = 0.05\sigma T^4$, $T = (19{,}000/5.67 \times 10^{-8})^{1/4} \approx 760$ K. For the black plate $T = (1000/5.67 \times 10^{-8})^{1/4} \approx 364$ K. In practice losses by conduction and convection bring the first temperature down a great deal.
:::

::: esercizio The heat of Jupiter [avanzato]
Jupiter has an equilibrium temperature of about 110 K, and radiates about 1.7 times the power it absorbs. What is its effective temperature?
>>> soluzione
The power radiated grows as $T^4$, so $T_{\text{eff}} = 110 \times 1.7^{1/4} \approx 110 \times 1.14 \approx 125$ K.
:::

::: esercizio Earth’s day side [medio]
If Earth always turned the same face to the Sun and the heat stayed on the lit side, what mean temperature would that side have, with an albedo of 0.30?
>>> soluzione
With the factor of two, $T = [1361 \times 0.70/(2 \times 5.67 \times 10^{-8})]^{1/4} \approx 303$ K, against the 255 K of the calculation with the heat spread out.
:::
