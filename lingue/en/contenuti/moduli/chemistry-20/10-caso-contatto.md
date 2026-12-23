---
id: m10
titolo: The contact plant
sottotitolo: Four catalyst beds, three coolings and one removal
tipo: caso
livello: applica
minuti: 50
luogo: sito:miniera
concetti: contact process; trade-off between yield and speed; exothermic reaction; continuous removal of the product; catalyst; change of total pressure
fonti: W. Müller, H. Schlichting, Sulphuric Acid and Sulphur Trioxide, in Ullmann’s Encyclopedia of Industrial Chemistry, Wiley-VCH, 2012; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 15-7; M. W. Chase, NIST-JANAF Thermochemical Tables, 4th edition, 1998, entries “SO2” and “SO3”; Book of the galaxy, chapter “Disturbing the equilibrium”, section “Sulfur trioxide and sulfuric acid”
c-patm: pBar
---

## Why sulfuric acid {#perche}

Sulfuric acid is the reagent that the station consumes most: it is needed for extracting the metals from the mine, for preparing the fertilisers for the greenhouses, for treating the water and for producing the steel with which the pressure reactors are built.

The raw material is free. The atmosphere of {{pianeta}} contains plenty of sulfur dioxide, and Sunniva Krogh’s plant extracts it by absorption instead of burning sulfur as a terrestrial plant does. The first stage of the industrial chain, on this planet, is therefore already done.

The difficult step is the second:

$$2\,\mathrm{SO_2} + \mathrm{O_2} \rightleftharpoons 2\,\mathrm{SO_3}, \qquad \Delta H^\circ = -197.8 \ \text{kJ/mol} .$$

The reaction is strongly exothermic and reduces the number of moles of gas, so it would like low temperatures and high pressures. It is the textbook case of the compromise in the module on temperature.

## The problem in numbers {#numeri}

The equilibrium constant of the reaction, written for convenience in the form with half a mole of oxygen,

$$\mathrm{SO_2} + \tfrac{1}{2}\mathrm{O_2} \rightleftharpoons \mathrm{SO_3} ,$$

falls rapidly with temperature.

| T (°C) | $K_p$ (bar^−1/2) | Conversion at 1 bar | Conversion at {{patm|1}} bar |
|---|---|---|---|
| 400 | 397 | 99.0 % | 99.8 % |
| 450 | 129 | 97.0 % | 99.5 % |
| 500 | 48.1 | 92.6 % | 98.8 % |
| 550 | 20.4 | 84.4 % | 97.2 % |
| 600 | 9.53 | 72.5 % | 94.2 % |

The conversions are calculated for a mixture with ten per cent sulfur dioxide and eleven per cent oxygen, which is the composition at the inlet of the plant.

The right-hand column is the planet’s advantage. At {{patm|1}} bars of ambient pressure, used without any compression, the equilibrium conversion at six hundred degrees goes from 72.5 to 94.2 per cent, because the reaction reduces the number of moles of gas.

Kinetics goes in the opposite direction. The catalyst in use, vanadium pentoxide on a silica support, has an ignition temperature of about 410 degrees: below that value the molten mass that makes up the active phase solidifies and the activity collapses. Above 620 degrees the support degrades and the vanadium migrates.

The operating window is therefore between 410 and 620 degrees, and it is narrow.

## The heat released {#calore}

The decisive constraint, on this plant, is heat instead of equilibrium.

The mixture contains ten per cent sulfur dioxide, and complete conversion releases 98.9 kilojoules per mole of trioxide formed, that is, 9.89 kilojoules per mole of mixture. With an average heat capacity of 36 joules per mole per kelvin, complete conversion would raise the temperature by 275 degrees.

Starting from 420 degrees, the bed would therefore reach 695 degrees at complete conversion, and the catalyst gives way at 620. The first bed has to be stopped earlier.

On a terrestrial plant at one bar the problem does not arise, because equilibrium itself stops the reaction at around seventy per cent, that is, at around 610 degrees. Here, at {{patm|1}} bars, equilibrium would allow eighty-eight per cent, and the bed would overheat before getting there.

The solution adopted is the injection of cold gas halfway along the first bed, which dilutes and cools at once, stopping the conversion at sixty-nine per cent with an outlet at 610 degrees.

## The sequence of beds {#stadi}

| Stage | T in (°C) | T out (°C) | Cumulative conversion | What stops the stage |
|---|---|---|---|---|
| bed 1 | 420 | 610 | 69.1 % | maximum temperature of the catalyst |
| bed 2 | 440 | 520 | 98.3 % | equilibrium |
| bed 3 | 435 | 439 | 99.6 % | equilibrium |
| absorption | 180 | 180 | unchanged | trioxide removed |
| bed 4 | 425 | 425 | 99.999 % | equilibrium |

Between one bed and the next the gas passes through an exchanger and is cooled. The composition stays the same, and the equilibrium constant grows: the quotient becomes much smaller than the constant, and the reaction starts again.

The rise in temperature in each bed falls, because the reaction still to be done is less and less and with it the heat released. In the third bed the rise is four degrees.

## The double absorption {#assorbimento}

At the outlet of the third bed the gas still contains 380 parts per million of sulfur dioxide, which on an industrial flow is a considerable quantity of emissions.

The solution is the removal of the product, that is, the planet’s principle applied in the most direct way. Between the third and the fourth bed the gas is cooled to 180 degrees and passes through a tower where the trioxide is absorbed in concentrated sulfuric acid, which holds it by forming oleum.

With the product taken away, the quotient collapses to zero, and the fourth bed starts again from a system very far from equilibrium. The fraction of the residual sulfur dioxide converted in the fourth bed is 99.7 per cent, and the gas that leaves the plant contains about one part per million of it.

Sunniva points out that the gain from the intermediate absorption, from 99.6 to 99.999 per cent, seems trifling as conversion and divides the emissions by three hundred and fifty. When the number of interest is the part that remains instead of the part converted, the comparison has to be made on that.

## What changes on this planet {#cambia}

Three differences from a terrestrial plant, and the notebook gives them beside the diagram.

The raw material is extracted from the air instead of being obtained by burning sulfur, which eliminates the combustion furnace and its consumption. The extraction costs energy for the blower, much less than the furnace.

The cooling between the stages is the sore point. A terrestrial plant uses the heat recovered to produce steam and sells it; here the heat has to be got rid of into an atmosphere at {{Tc|1}} degrees, and the plant has three air-cooling towers that take up more space than the reactors.

The ambient pressure shifts the equilibrium and shifts the bottleneck too. At {{patm|1}} bars the equilibrium conversion is everywhere higher than at one bar, and the first bed stops being limited by equilibrium and becomes limited by the maximum temperature of the catalyst. The plant gains two beds out of four with respect to the terrestrial scheme, and in exchange has to inject cold gas into the first.

## The balance {#bilancio}

The plant produces fourteen tonnes of acid per day with a consumption of 310 kilowatt-hours per tonne, thirty-two per cent of which goes on cooling. The equivalent terrestrial plant consumes 90 kilowatt-hours per tonne and exports steam.

The comparison is unfavourable and the station’s balance remains positive, because transporting one tonne of sulfuric acid from the nearest planet costs the equivalent of 4,200 kilowatt-hours.

The notebook closes with Sunniva’s note: the contact process is the same everywhere, and the reasons why it pays to run it in one place instead of another lie outside chemistry.

## Questions {#esercizi}

::: esercizio The compromise [base]
Why would the oxidation of sulfur dioxide like low temperatures, and why does the plant work at over 400 degrees?
>>> soluzione
Because the reaction is exothermic, so the constant grows as the temperature is lowered; the plant works hot because the vanadium catalyst is deactivated below 410 degrees.
:::

::: esercizio The cooling between the stages [medio]
What does the cooling between one bed and the next change, given that the composition stays the same?
>>> soluzione
It changes the equilibrium constant, which grows as the temperature is lowered. The quotient stays the same, so it becomes much smaller than the constant and the reaction starts again.
:::

::: esercizio The intermediate absorption [avanzato]
Why does removing the trioxide between the third and the fourth bed take the final conversion to five nines?
>>> soluzione
Because it reduces the numerator of the quotient, taking it far below the constant. The fourth bed therefore works on a system far from equilibrium, and converts a high fraction of the residual sulfur dioxide.
:::

::: esercizio The residue instead of the yield [medio]
Why is the step from 99.6 to 99.999 per cent conversion important, if the yield grows by less than half a point?
>>> soluzione
Because the unconverted residue goes from 380 to about one part per million, that is, it is divided by three hundred and fifty. When the number that counts is the emission, the comparison has to be made on the fraction that remains instead of on the one converted.
:::
