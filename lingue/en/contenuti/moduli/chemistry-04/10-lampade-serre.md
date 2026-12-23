---
id: m10
titolo: The lamps of the greenhouses
sottotitolo: How many moles of photons a lettuce crop needs in the cloudy months of {{pianeta}}, of which colours, and how much electrical energy they cost
tipo: caso
livello: applica
minuti: 45
luogo: sito:serre
concetti: energy of a mole of photons; photons and Planck's energy; continuous, emission and absorption spectra; orders of magnitude
fonti: A. J. Both, L. D. Albright, R. W. Langhans, R. A. Reiser, B. G. Vinzant, Hydroponic lettuce production influenced by integrated supplemental light levels in a controlled environment agriculture facility, Acta Horticulturae 418 (1997) 45-52; P. Kusuma, P. M. Pattison, B. Bugbee, From physics to fixtures to food: current and potential LED efficacy, Horticulture Research 7 (2020) 56; K. J. McCree, The action spectrum, absorptance and quantum yield of photosynthesis in crop plants, Agricultural Meteorology 9 (1972) 191-216; Book of the galaxy, chapter “Atomic levels and spectra”, section “Light as a stream of photons”
c-co2p: 100*co2
---
## The problem {#problema}

The greenhouses of {{colonia}} produce lettuce, spinach and herbs in hydroponic tanks, under transparent roofs. For a good part of the year the light of the star is enough. In the cloudiest months, however, the greenhouse notebook records on average only eight moles of useful photons per square metre a day, and the plants grow slowly and spindly. The old high-pressure sodium lamps that supplemented the light are at the end of their life, and Andoni Iturbe has to propose to the colony’s council a new installation for a bay of two hundred square metres. The council sets two conditions: a regular harvest all year round and the lowest possible consumption of electrical energy.

## Plants count photons {#fotoni}

The first decision concerns the unit of measurement. For an office lamp one measures the luminous flux in lumens, which weights the light according to the sensitivity of the eye; for a heater, the power in watts. For a plant neither is suitable. In photosynthesis each photon absorbed by the pigments of the leaves lifts an electron to a higher level, starting the chain of reactions that reduces carbon dioxide to sugar. A red photon and a blue photon, once absorbed, produce to a first approximation the same effect, because the excess energy of the blue photon is dispersed as heat before it is used. Keith McCree’s measurements, in 1972, showed that the yield per absorbed photon stays of the same order between 400 and 700 nanometres, with slightly lower values in the blue.

For this reason growers measure light in moles of photons between 400 and 700 nanometres, known as photosynthetically active radiation. The intensity is expressed in micromoles of photons per square metre per second, the daily quantity in moles per square metre per day, called the daily light integral. Research carried out at Cornell University in the 1990s indicates that a hydroponic lettuce reaches the commercial weight of 150 grams in regular times with about 17 moles per square metre a day. Nine moles a day are therefore missing, to be supplied by the lamps.

## How much a photon costs {#costo}

Each photon carries an energy that depends on the colour, and so a mole of photons costs a different energy depending on the wavelength:

$$E_\mathrm{mol} = \frac{N_Ahc}{\lambda} \simeq \frac{0.1196\un{J\,m\,mol^{-1}}}{\lambda}.$$

One micromole of red photons at 660 nanometres carries about 0.181 joules; one of blue photons at 450 nanometres about 0.266 joules. For the same energy emitted, a red lamp supplies 47 per cent more photons than a blue lamp. To this advantage is added the efficiency of the diodes: the best red diodes turn about 81 per cent of the electrical energy into light, blue ones about 93, green ones only 42. Combining the two factors, a red diode supplies about 4.5 micromoles of photons per electrical joule, a blue diode about 3.5, a green diode about 1.9. The old sodium lamps, with their yellow and orange light and much wasted heat, stopped at around 1.7.

## The project {#progetto}

Andoni chooses to run the lamps for twelve hours during the long night of {{pianeta}}: the Cornell trials indicate that lettuce grows in the same way with light by day or by night, provided the daily integral is the same. Nine moles in twelve hours require a flux of

$$\frac{9\cdot10^{6}\un{\mu mol}}{43{,}200\un{s}} \simeq 208\un{\mu mol\,m^{-2}\,s^{-1}}.$$

For two hundred square metres about 41,700 micromoles a second are needed. With a mixture of photons 85 per cent red and 15 per cent blue, and allowing for the losses of the power supplies and the optics, a complete fixture supplies about 3.4 micromoles per joule. The electrical power is therefore about 12 kilowatts, and the energy consumed in a twelve-hour night about 147 kilowatt-hours. With the old sodium lamps, the same light would have taken about 24.5 kilowatts and 294 kilowatt-hours: the new installation halves the consumption.

## Why blue as well {#blu}

A question arises naturally: if red photons cost less, why not use only red diodes? The answer comes from the biology of plants more than from the physics of photons. Leaves have photoreceptor pigments that regulate the shape of the plant, the opening of the stomata and the development of the leaves, and some of them respond mainly to blue. A lettuce grown under red light alone stretches, forms thin, pale leaves and may develop abnormally. A small fraction of blue, between ten and twenty per cent of the photons, is enough to avoid this.

Green has a role too, even though the colour of the leaves suggests that it is rejected. Leaves absorb green light less than red and blue, but they still absorb most of it; and precisely because it is absorbed less, green light penetrates deeper into the canopy and reaches the leaves lower down. There is a practical reason as well: under red and blue light the leaves look greyish purple, and the operators cannot recognise the spots of diseases or nutrient deficiencies. Andoni therefore plans some white-light fixtures, to be switched on during inspections.

## An advantage of the planet {#co2}

The outside air of {{pianeta}} contains about {{co2p|0}}% carbon dioxide, a concentration lethal for people and precious for the greenhouses. With abundant light, the photosynthesis of lettuce is limited by the scarcity of carbon dioxide in the greenhouse air. If the indoor air is enriched to about a thousand parts per million, a value harmless for those who work there, growth speeds up. On Earth carbon dioxide for greenhouses is produced by burning gas or bought in cylinders; at {{colonia}} it is enough to filter and meter a small quantity of outside air. It is one of the rare cases in which the planet’s atmosphere works in the colony’s favour.

## The decision {#decisione}

Andoni’s proposal to the council can be summed up in four points: measure light in moles of photons, choose the colours according to the cost per photon and the needs of the plant, size the installation on the missing daily integral, and check the actual flux every week with a quantum sensor, which counts photons between 400 and 700 nanometres. The case shows how a concept born to explain the lines of atoms, the photon with its energy $h\nu$, becomes a criterion for spending a colony’s energy well.

## Questions {#esercizi}

::: esercizio The cost of green [base]
Calculate the energy of a micromole of green photons at 530 nanometres. Why, in spite of the intermediate energy, do green diodes supply fewer photons per joule than blue ones?
>>> soluzione
$0.1196/(530\cdot10^{-9}) \times 10^{-6} \approx 0.226$ joules. Green diodes convert only 42 per cent of the electrical energy into light, against 93 for blue ones; the low efficiency outweighs the lower cost per photon.
:::

::: esercizio A darker season [medio]
In an exceptionally cloudy month the star supplies only five moles per square metre a day. How long must the night lighting last, with the same flux of 208 micromoles per square metre per second, and how much energy does the bay consume?
>>> soluzione
Twelve moles are missing: $12\cdot10^{6}/208 \approx 57{,}700$ seconds, that is, about 16 hours. At 12.3 kilowatts the energy rises to about 197 kilowatt-hours a night.
:::
