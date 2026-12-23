---
id: m10
titolo: The Mova thermal camera
sottotitolo: Instrument described at the Mova outpost, on the edge of the geyser field, where a thermal camera watches day and night over the vents from which the jets of gas and dust come, to understand how a sensor of minute thermometers turns infrared radiation into an image, why its lenses are made of germanium, what emissivity has to do with the temperature read and when a thermal camera is wrong
tipo: strumento
livello: applica
minuti: 35
luogo: sito:avamposto
concetti: thermal radiation and emissivity; Wien's law; Stefan-Boltzmann law; black body
fonti: Book of the galaxy, chapter “Thermal radiation and starlight”, paragraphs “The black body”, “Wien’s law” and “Common mistakes”
c-tc: Tc
---
## The eye on the geyser field {#occhio}

The Mova outpost stands on a spur of rock above a field of ice dotted with dark vents, half a day by rover from {{colonia}}. In spring sudden jets of gas and dust, tens of metres high, come out of those vents, and the outpost watches over them to protect the teams working on the ice. The main instrument is a thermal camera, a box a little larger than a hand mounted on a tripod that can be turned. Elin Gustafsson shows Samuele Vianello the screen: the ice, some twenty degrees below the mean temperature of the planet, which is about {{tc|0}} degrees, is dark blue; the vents of the geysers, where the dark dust warms up in the light of the star, are orange patches.

## An invisible light {#luce}

The thermal camera records the infrared radiation that every body emits according to its temperature. For a body at Earth-like temperatures, around three hundred kelvin, Wien’s law places the maximum of the radiation at around ten micrometres; for the ice of the planet, at a little more than two hundred kelvin, towards fourteen. Ordinary thermal cameras work between eight and fourteen micrometres, a window in which Earth’s atmosphere is fairly transparent and the radiation of bodies at room temperature is intense. It was the astronomer William Herschel who discovered, in 1800, that beyond the red of the Sun’s spectrum there is an invisible light that warms a thermometer: he called it calorific radiation, and today we call it infrared.

## Lenses that are not made of glass {#germanio}

Samuele’s first surprise is the lens. It is grey and opaque like a metal, and through it the eye sees only darkness. Elin explains to him that it is made of germanium, a semimetal that absorbs visible light but is transparent between two and fourteen micrometres. Ordinary glass does the opposite: it lets visible light through and absorbs the thermal infrared beyond about five micrometres, and to the thermal camera a glass lens would be a black plate. For the same reason, a thermal camera pointed at a window sees the glass, with its temperature, while what lies behind stays hidden.

## A grid of thermometers {#sensore}

Behind the lens is the sensor, called a microbolometer: a grid of hundreds of thousands of small suspended membranes, each about ten micrometres wide, coated with a material whose electrical resistance changes with temperature. The infrared radiation gathered by the lens heats each membrane in proportion to the radiation arriving from the corresponding point of the scene. The electronics measure the resistance of each membrane tens of times a second and turn it into an image. The membranes are so light and so well isolated thermally from their support that a difference of a few hundredths of a degree in the temperature of the scene produces a measurable signal. The Mova thermal camera works at room temperature, while the most sensitive sensors, used in astronomy, work instead at temperatures of a few tens of kelvin, so as not to be blinded by their own radiation.

## From radiation to temperature {#temperatura}

The sensor measures radiation, and the temperature has to be derived. To go from one to the other, the program of the thermal camera inverts Planck’s law, integrated over the band between eight and fourteen micrometres, and to do so it needs the emissivity of the surface. A black body emits exactly the radiation predicted; a body with emissivity 0.9 emits ninety per cent of it, and a thermal camera calibrated for a black body would read it as colder than it is. For ice, snow, rocks, skin and almost all paints the emissivity in the thermal infrared is between 0.9 and 0.99, and the error is small. For polished metals, with an emissivity of a few hundredths, the error is enormous: the thermal camera sees above all the radiation reflected from the surroundings, as in a mirror. Elin shows Samuele an aluminium hatch of the station: on the screen it looks extremely cold, because it reflects the sky, although to the touch it is lukewarm.

The temperature that the thermal camera shows, when the emissivity is set to one, is called the brightness temperature: it is the temperature of a black body that would emit the same radiation. It coincides with the true temperature only for a black body.

## The air of the planet {#aria}

On the planet there is a further complication. Carbon dioxide has an intense absorption band centred at around fifteen micrometres, which widens to thirteen. For nearby objects the effect is negligible, but the geysers are two or three kilometres from the outpost, and along that path part of the radiation between thirteen and fourteen micrometres is absorbed and replaced by that emitted by the air, which is colder. The Mova thermal camera therefore has a filter that limits the band to eight to twelve micrometres, and the program corrects the rest with a model of the atmosphere. Without the correction, the vents of the geysers would look a few degrees colder.

## What the thermal camera has seen {#getti}

The Mova logs tell how the jets are born. Weeks before an eruption, the thermal camera sees slightly warmer patches appear under the layer of transparent ice, where the light of the star passes through the ice and warms the dark ground beneath. Then, suddenly, the patch becomes an orange column that rises and widens, and within a few minutes falls back as a fan of dark dust on the ice. The thermal camera, which does not distinguish light from dark, follows the jets at night too, and has made it possible to predict many eruptions hours ahead.

## Summary {#riassunto}

A thermal camera records the infrared radiation emitted by bodies, usually between 8 and 14 µm, where the Wien maximum of bodies at room temperature falls; infrared was discovered by Herschel in 1800. The lenses are made of germanium, transparent in the thermal infrared, because glass absorbs it. The sensor is a grid of microbolometers, suspended membranes whose resistance changes with temperature, sensitive to hundredths of a degree. To go from radiation to temperature the emissivity is needed: with emissivity one the brightness temperature is obtained, which coincides with the true one for a black body; polished metals are deceptive, because they reflect their surroundings. On the planet the carbon dioxide band at around 15 µm requires filters and corrections for distant measurements.

## Check questions {#controllo}

::: esercizio The maximum of the skin [base]
Where does the Wien maximum fall for skin at 307 K?
>>> soluzione
$\lambda_{\max} = 2.898 \times 10^{-3}/307 \approx 9.4$ µm, within the band of the thermal camera.
:::

::: esercizio The wall with the wrong emissivity [medio]
A wall at 290 K with emissivity 0.90 is read by a thermal camera set to emissivity 1, neglecting the reflected radiation. What brightness temperature does it show, using the Stefan-Boltzmann law as an approximation?
>>> soluzione
The radiation emitted is $0.90\sigma \times 290^4$, and the brightness temperature is the one for which $\sigma T_b^4$ is equal to it: $T_b = 290 \times 0.90^{1/4} \approx 290 \times 0.974 \approx 282$ K, eight degrees less.
:::

::: esercizio The polished hatch [avanzato]
An aluminium hatch at 280 K, with emissivity 0.05, reflects the rest of the radiation from a sky equivalent to a black body at 150 K. What brightness temperature does the thermal camera show, again with the Stefan-Boltzmann law?
>>> soluzione
The radiation is $0.05\sigma \times 280^4 + 0.95\sigma \times 150^4 = \sigma(3.07 \times 10^{8} + 4.81 \times 10^{8}) = \sigma \times 7.88 \times 10^{8}$, and $T_b = (7.88 \times 10^{8})^{1/4} \approx 168$ K: the lukewarm hatch looks colder than the ice.
:::

::: esercizio The rover’s battery [medio]
The case of a battery at 280 K has an emissivity of 0.85. What brightness temperature does a thermal camera set to emissivity one show, neglecting the reflected radiation?
>>> soluzione
$T_b = 280 \times 0.85^{1/4} \approx 280 \times 0.960 \approx 269$ K, eleven degrees less than the true temperature.
:::
