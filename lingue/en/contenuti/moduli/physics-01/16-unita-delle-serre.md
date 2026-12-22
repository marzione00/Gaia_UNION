---
id: m16
titolo: The units of the greenhouses
sottotitolo: Light counted in moles, nitrogen that changes its number, a power law for metabolism: the measurements of chemistry and biology seen by a metrologist
tipo: ponte
livello: applica
minuti: 30
luogo: sito:serre
concetti: physical quantities and units of measurement; International System and defining constants; dimensional analysis; unit conversion; power laws and logarithmic graphs
fonti: Book of the galaxy, chapter “Measurements, units and uncertainty”; BIPM, The International System of Units (SI Brochure), 9th edition, 2019; M. Kleiber, Body size and metabolism, Hilgardia 6 (1932); World Health Organization, international standards for insulin; the dialogue in the greenhouses is invented
c-fw: flux*1361
c-fp: fw*0.19
c-np: fp*4.8
c-dl: np*(2/3.14159)*(dayH/2)*3600/1e6
c-lp: 2898000/teff
c-kl: 70*pow(70,0.75)
c-kw: kl*4184/86400
---
## A sheet hanging on the door {#foglio}

In the inhabited greenhouses of {{pianeta}}, where a team of agronomists works, a laminated sheet hangs on the door of the growing room. It lists the values to be checked every morning: light on the leaves in micromoles per square metre per second, nitrogen in the nutrient solution in milligrams per litre, carbon dioxide in the air in parts per million, temperature of the water in degrees Celsius. Nora Lindqvist, called to calibrate the sensors, reads it twice and asks to speak to whoever wrote it. For her every line of the sheet hides a question of metrology: what is being counted, in which unit, and with respect to which reference.

This module follows her visit. The life sciences and chemistry use units that seem strange to a physicist, and sometimes really are; each has its logic, however, and the logic is always the same as that of dimensional analysis.

## Light counted in moles {#luce}

The first line concerns light. A physicist would measure the intensity of the light in watts per square metre, that is in energy arriving on a surface in every second. Agronomists use instead the photosynthetic photon flux density, in micromoles of photons per square metre per second. The reason is biological. In photosynthesis every photon absorbed, provided that its wavelength lies between about 400 and 700 nanometres, excites a single molecule of pigment, and the excess energy of blue photons is dispersed as heat. For the plant what counts is how many photons arrive, far more than how much energy they carry.

The mole comes in here as a unit of counting. Since 2019 the International System has defined it by fixing the exact value of the Avogadro constant, $N_A = 6.022{,}140\,76 \times 10^{23}\ \mathrm{mol^{-1}}$: a mole of photons is that number of photons, exactly. The conversion between the two units requires the energy of the single photon, $E = hc/\lambda$. For red light at 660 nanometres a photon carries about $3.01 \times 10^{-19}$ joules, and a micromole of photons about 0.181 joules; a watt of red light therefore corresponds to about 5.5 micromoles of photons per second. For blue light at 450 nanometres the same watt corresponds to about 3.8 micromoles per second, because every blue photon carries more energy. The same number of watts feeds a plant differently according to the colour of the light.

On {{pianeta}} the question is a concrete one. The colony’s star, of spectral type {{stella}}, is a red dwarf with a surface temperature of about {{teff|0}} kelvin, and Wien’s law places the peak of its emission around {{lp|0}} nanometres, beyond the visible red. At the upper limit of the Earth’s atmosphere about 1361 watts per square metre arrive; at the surface of {{pianeta}}, which has no air, about {{fw|0}} arrive when the star is at the zenith. Approximating the star by a black body, only about a fifth of this power falls in the photosynthetic band, against a little more than a third for a black body at the temperature of the Sun. The calculation gives about {{fp|0}} watts per square metre useful to plants, equal to about {{np|0}} micromoles of photons per square metre per second.

The agronomists add up this quantity over the whole day and obtain the daily light integral, in moles per square metre per day. With a day of {{dayH|1}} hours and the star rising and setting with a roughly sinusoidal course, the mean value over the span of daylight is about two thirds of the maximum, and the daily total is about {{dl|1}} moles per square metre. Leaf crops like lettuce grow well with a dozen moles or a little more a day; tomatoes ask for more. This is why in the greenhouses the lamps stay on even by day, and why their consumption is measured in watts while their effect is measured in moles.

## Nitrogen that changes its number {#azoto}

The second line says: “nitrogen 150 mg/L”. Nora asks at once: nitrogen counted as an element, or as the nitrate ion? The difference is large. Nitrate, $\mathrm{NO_3^-}$, has a molar mass of about 62.0 grams per mole, and the nitrogen it contains weighs 14.0 of them. A hundred and fifty milligrams of nitrogen per litre therefore correspond to about 10.7 millimoles per litre, and to about 664 milligrams of nitrate per litre. Two agronomists who talk of “150” and mean two different things get the dose wrong by a factor greater than four.

The solution adopted by the team is the same that metrology imposes in every field: writing the entity counted beside the number. The corrected sheet reads “nitrogen (as N) 150 mg/L, equal to 10.7 mmol/L”. The second value, in amount of substance, has an advantage: it can be compared directly with chemical reactions, which take place between molecules and ions counted one by one, independently of their mass.

The line on carbon dioxide, “1000 ppm”, contains another ambiguity. A part per million is a pure number, and a pure number does not say which parts are meant. In dilute liquids a mass fraction is usually meant, and since a litre of water weighs about a kilogram, a milligram per litre is about one part per million. In gases a mole fraction, that is a volume fraction, is meant instead: a thousand molecules of carbon dioxide in every million molecules of air. By mass, the same mixture would contain about 1500 parts per million of carbon dioxide, because that molecule is heavier than the average of the air. The notation ppm is accepted by the BIPM but stays outside the International System, and those who write with care prefer fractions with explicit units, like µmol/mol for gases and mg/kg for solutions.

## A logarithm wants a pure number {#ph}

The fourth line concerns the acidity of the solution, with the pH between 5.5 and 6.5. The pH is defined as the decimal logarithm, with the sign changed, of the activity of the hydrogen ions. A physicist used to dimensional analysis notices a difficulty at once: the logarithm of a quantity with dimensions has no meaning, because its value would change with a change of units. The logarithm of 0.001 moles per litre and that of 1 mole per cubic metre, which are the same concentration, would give different results.

Chemistry resolves the difficulty by dividing the concentration by a reference concentration, usually one mole per litre. The argument of the logarithm becomes a pure number, and the pH is defined without ambiguity. The same happens for the decibels of sound, for the magnitudes of stars, for the Richter scale of earthquakes: every logarithmic scale hides a reference value, and knowing it is indispensable for comparing two measurements.

## A power law for metabolism {#kleiber}

While Nora calibrates the oxygen sensor, an agronomist tells her about the law she uses to calculate the food of the colony’s animals. In 1932 the Swiss physiologist Max Kleiber, working in California, compared the resting energy consumption of animals of very different masses and found that basal metabolism grows roughly like the mass raised to the power three quarters. In modern form the law is written $B \approx 70\, M^{3/4}$, with $B$ in kilocalories per day and $M$ in kilograms.

For a human being of 70 kilograms the formula gives about {{kl|0}} kilocalories a day, that is about {{kw|0}} watts: a power similar to that of an incandescent light bulb. On a graph with both axes on a logarithmic scale, Kleiber’s data lie on a straight line of slope 0.75, which goes from rats to oxen.

Nora observes that the coefficient 70 hides a strange unit. For the equation to be homogeneous, the coefficient must have the dimensions of an energy per day divided by a mass raised to three quarters: kilocalories per day per kilogram to the three quarters. When the unit of mass is changed from kilograms to grams, the coefficient changes by a factor $1000^{3/4}$, about 178. This is a general rule of empirical power laws: the exponent is a pure number and does not depend on the units; the coefficient does depend on the units, and whoever copies it without its units copies a number without meaning.

## Units defined by an effect {#ui}

The last line of the sheet concerns the colony’s clinic, which grows some medicinal plants in the greenhouse and keeps medicines that arrived from the Earth. Some medicines are dosed in international units, units that do not belong to the International System. An international unit is defined by the biological effect of a quantity of substance compared with a reference standard kept by the World Health Organization. For human insulin one unit corresponds to about 0.0347 milligrams; for vitamin D one microgram corresponds to 40 units. The conversion factor changes from substance to substance, and for this reason the two quantities cannot be converted with a general rule.

These units exist because, when they were introduced, the purity of the substances was not guaranteed and the mass of a preparation did not say how much of it was active. A reference standard of the effect was more reliable. It is the same reasoning that led to a cylinder of platinum and iridium being kept for more than a century as the definition of the kilogram: when a quantity cannot be traced back to a constant of nature, it is traced back to an object kept with care.

## Check questions {#controllo}

::: esercizio Nitrogen and nitrate [base]
A solution contains 200 mg/L of nitrogen, counted as N. Work out the concentration in millimoles per litre and the concentration of nitrate in milligrams per litre, using the molar masses 14.0 g/mol for nitrogen and 62.0 g/mol for nitrate.
>>> soluzione
$200/14.0 \approx 14.3$ mmol/L. Every millimole of nitrogen corresponds to one millimole of nitrate, so the mass of nitrate is $14.3 \times 62.0 \approx 886$ mg/L.
:::

::: esercizio A cat and a man [medio]
With Kleiber’s law, what is the ratio between the basal metabolism of a 4 kg cat and that of a 70 kg man? And the ratio between the metabolisms per kilogram of body mass?
>>> soluzione
$(4/70)^{3/4} \approx 0.117$: the cat consumes about an eighth of the energy of the man. Per kilogram the ratio is $(4/70)^{-1/4} \approx 2.04$: every kilogram of cat consumes about twice as much as a kilogram of man.
:::
