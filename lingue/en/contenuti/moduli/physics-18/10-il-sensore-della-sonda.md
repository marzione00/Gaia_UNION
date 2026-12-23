---
id: m10
titolo: The sensor of the probe
sottotitolo: Instrument studied on the meteorological arm of a crashed probe, from Galileo’s thermoscope to the sealed thermometers of the Accademia del Cimento, from the scales of Fahrenheit and of Celsius to the platinum resistance thermometer, as far as the practical question of how to measure the temperature of extremely thin air under the light of a star
tipo: strumento
livello: applica
minuti: 35
luogo: sito:sonda
concetti: temperature scales; temperature and the zeroth law; thermal expansion; mean free path; kinetic theory of pressure
fonti: Book of the galaxy, chapter “Ideal gases”, paragraph “Temperature and the zeroth law”; J. C. Maxwell, “On the viscosity or internal friction of air and other gases”, Philosophical Transactions of the Royal Society 156 (1866)
c-sf: flux*1361
c-hb: 2*0.011/0.001
c-db: 0.5*flux*1361/(4*2*0.011/0.001)
c-hw: 0.5*0.011/25e-6
c-dw: 0.5*flux*1361/(pi*0.5*0.011/25e-6)
---
## The arm of the probe {#sonda}

The Bolis Toto is an automatic lander that arrived on the planet before the settlers, to study its air and its ground. Its parachute opened badly, and the probe came to rest tilted in a hollow of ice, where it worked for a few months before going silent. Its meteorological arm, a thin rod one metre tall, is still standing. Mateo Iturriaga takes Oluwaseun Adeyemi there to show him the temperature sensors: three extremely thin wires, stretched between two supports at different heights.

Oluwaseun was expecting a thermometer with a bulb and a little column. So Mateo tells him how the thermometer came to be a wire, and why a thin wire is the right choice for the air of this planet.

## From the thermoscope to the sealed thermometer {#storia}

The first instrument for comparing hot and cold was Galileo Galilei’s thermoscope, built towards the end of the sixteenth century: a glass bulb with a long neck dipped into a vessel of water. When the bulb was warmed, the air inside expanded and the water in the neck went down; when it was cooled, it rose. The thermoscope was sensitive, but it was also affected by atmospheric pressure, because the neck was open: it was in part a barometer. The physician Santorio Santorio, a professor in Padua, added a scale to it to measure his patients’ fever.

In the middle of the seventeenth century, in Florence, Grand Duke Ferdinando II de’ Medici and the scholars of the Accademia del Cimento built thermometers sealed in the flame, with coloured spirit of wine in a sealed bulb and tube. The sealed thermometer was insensitive to the pressure of the air and measured only the expansion of the liquid: it was the first thermometer in the modern sense. An agreement on the fixed points was still missing, and every maker used his own scale.

## The scales {#scale}

In 1714 Daniel Gabriel Fahrenheit, an instrument maker active in Holland, built reliable, repeatable mercury thermometers, and a decade later he described his scale. Mercury expands in a very regular way and stays liquid over a wide range of temperatures; the Fahrenheit scale, with melting ice at 32 degrees and the human body around the 96 of its original calibration, is still in use in the United States.

In 1742 the Swedish astronomer Anders Celsius proposed a centigrade scale with a hundred degrees between melting ice and boiling water, but he set it the other way round: zero for boiling water, a hundred for ice. Shortly after his death the scale was turned upside down into the form that we use today. In the nineteenth century William Thomson, Lord Kelvin, introduced the [absolute scale](unit:physics-18#s-6-3), with degrees equal to Celsius degrees and its zero at absolute zero.

## Platinum {#platino}

In the nineteenth century it was discovered that the electrical resistance of metals grows with temperature in a regular way. In 1871 the German industrialist William Siemens proposed using a platinum wire as a thermometer, and around 1887 the English physicist Hugh Longbourne Callendar turned it into a precision instrument. Platinum is stable, resists corrosion and can be purified well; a platinum resistance thermometer, today, measures temperature with an uncertainty of a few thousandths of a degree, and is the reference instrument of the international scale between the temperatures of liquid hydrogen and the melting point of silver.

The wires of the Bolis Toto are thermocouples: two wires of different metals welded at a point, where a small electric voltage arises that depends on the temperature of the weld. A thermocouple of thin wire has a tiny mass, and follows the variations of the air within a few instants. The probes sent to Mars, from the Viking landers onwards, have used thermocouples of this type.

## The problem of light {#luce}

Mateo comes to the point. A thermometer measures its own temperature, and we hope that it is equal to that of the air around it. This happens if the sensor exchanges heat with the air much better than with anything else. Under the light of the star, which on the planet brings about {{sf|0}} watts per square metre, the sensor absorbs energy and warms up above the air; the air, by taking heat from it through conduction, brings it back towards its own value. The error that remains depends on the comparison between the energy absorbed and the capacity of the air to carry it away.

Here kinetic theory comes in. Heat passes from the sensor to the air through molecular collisions, and the thermal conductivity of a gas, according to a result of Maxwell’s, is independent of the pressure as long as the mean free path stays small compared with the sensor: a lower pressure brings fewer molecules, but each one travels farther before giving up its energy, and the two effects compensate each other. Maxwell proved this for viscosity, a closely related quantity, and verified it experimentally in 1866, against the expectations of many contemporaries.

For a small sensor, therefore, the planet’s thin air carries heat away almost as well as dense air. For a large sensor the situation is different: the transport is dominated by the convective motions of the air, which in a rarefied gas are much weaker. The practical consequence is that on the planet it is best to use tiny sensors.

## Two sensors compared {#confronto}

Mateo makes an estimate with two sensors, supposing that they absorb half of the light that strikes them. The first is a little ball one millimetre in diameter. For such a small sphere, heat passes to the air above all by conduction, with an exchange coefficient of about {{hb|0}} W/(m²·K), derived from the thermal conductivity of cold carbon dioxide, about 0.011 W/(m·K). A sphere intercepts light with a cross-section equal to a quarter of its surface, and in the sun the error is about {{db|1}} degrees.

The second is a wire 25 micrometres in diameter. For such a thin wire, the exchange coefficient grows in inverse proportion to the diameter, and reaches about {{hw|0}} W/(m²·K). A cylinder intercepts light with a cross-section equal to $1/\pi$ of its surface, and the error drops to about {{dw|1}} degrees. The thin wire is about eight times more precise than the little ball, and it is the reason why the probe’s thermocouples are wires.

The mean free path, in the planet’s air, is about one micrometre: small enough, compared with the wire, for conduction to work as in ordinary air. An even thinner wire would begin to feel the discrete nature of the gas, and the exchange of heat would decrease.

## Summary {#riassunto}

Galileo’s thermoscope measured the expansion of air and was affected by pressure; the sealed thermometers of the Accademia del Cimento were free of this. Fahrenheit built repeatable mercury thermometers, and Celsius proposed a centigrade scale, later turned upside down. Kelvin introduced the absolute scale. The platinum resistance thermometer, proposed by Siemens and perfected by Callendar, is today the reference instrument, while thermocouples of thin wire serve for rapid measurements. Under the light of a star a sensor warms up above the air; the conductivity of a gas is independent of the pressure, and tiny sensors stay precise even in thin air.

## Check questions {#controllo}

::: esercizio The thermoscope as a barometer [base]
Why did Galileo’s thermoscope give different readings on different days even at the same temperature?
>>> soluzione
The neck of the bulb was open onto the water of the vessel, and the level depended also on the atmospheric pressure, which changes with the weather.
:::

::: esercizio The larger ball [medio]
If the little ball had a diameter of 2 millimetres instead of 1, how would the error due to light change, in the regime of conduction?
>>> soluzione
The exchange coefficient is inversely proportional to the diameter, and is halved; the energy absorbed per unit of surface stays the same. The error doubles.
:::

::: esercizio The night [medio]
At night the sensor radiates towards the cold sky more than it receives. Will its reading be higher or lower than the temperature of the air?
>>> soluzione
Lower: the sensor loses energy by radiation and the air has to resupply it, and at equilibrium its temperature stays a little below that of the air.
:::
