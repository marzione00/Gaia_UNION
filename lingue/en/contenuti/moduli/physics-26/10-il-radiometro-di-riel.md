---
id: m10
titolo: The Riel radiometer
sottotitolo: Instrument described on the roof of the Riel weather station, where a pyranometer with two glass domes and a thermopile measures the watts per square metre that arrive from the star and from the sky, to understand how light becomes an electric voltage, why the sensor must respond like the cosine of the angle, how direct and diffuse light are separated and how an instrument is calibrated by comparing light with a current
tipo: strumento
livello: applica
minuti: 35
luogo: sito:stazione
concetti: intensity and Poynting vector; solar constant and flux of the planets; windows of the atmosphere; inverse-square law
fonti: Book of the galaxy, chapter “Electromagnetic waves and light pressure”, paragraphs “The energy carried and the intensity” and “The inverse square and the solar constant”
c-wm: flux*1361
c-sv: flux*1361*0.87*0.010
c-tr: 100*0.87
---
## The roof of the station {#tetto}

The Riel weather station stands on a headland a few kilometres from {{colonia}}, and on its flat roof Joaquín Paredes keeps a row of instruments: an anemometer, a rain gauge, a humidity sensor and, mounted on a horizontal arm, three radiometers. The most important is the pyranometer, a white metal disc with two small glass domes at its centre, one inside the other, under which a matt black surface can be glimpsed. Benedetta Ruggeri asks how a black disc can measure light. Joaquín answers that it measures how much it heats up.

## From light to heat {#calore}

The black surface absorbs almost all the radiation that strikes it, from the near ultraviolet to the infrared, and heats up. Beneath it there is a thermopile, a row of dozens of thermocouples connected in series: junctions between two different metals, alternating between the underside of the black surface and the massive body of the instrument, which stays at the temperature of the air. Each pair of junctions at different temperatures produces a small voltage, by the Seebeck effect, and the series adds up the voltages of all the pairs.

At equilibrium, the power absorbed by the black surface is equal to the power that it gives up to the body of the instrument through the thermopile, and the difference in temperature is proportional to the flux absorbed. The output voltage is therefore proportional to the flux, with a typical sensitivity of about ten microvolts for each watt per square metre. At noon, with about {{tr|0}}% of the light at the edge of the atmosphere reaching the ground, the Riel instrument gives about {{sv|1}} millivolts. The response time is a few seconds: the sensor has to heat up or cool down before the reading settles.

## The two domes {#cupole}

The glass domes protect the black surface from the wind, which would cool it irregularly, and from rain. There are two of them, one inside the other, to reduce the exchange of heat between the surface and the sky: the outer dome cools at night and heats up by day, and the inner one acts as a screen.

Glass has a limit, though: it lets through radiation between about 300 nanometres and about three micrometres, and absorbs the rest. For the light of a star like the Sun this interval contains almost all the energy. For the planet’s star, hotter and richer in ultraviolet, a share of the flux that cannot be neglected falls below 300 nanometres, and beside the pyranometer the station has a second radiometer with a quartz window and a filter, devoted to ultraviolet. In the same way the heat emitted by the sky and by the ground, in the far infrared, is measured with another instrument, a pyrgeometer, which has a silicon window opaque to visible light.

## The cosine response {#coseno}

A flat surface receives from the star a flux proportional to the cosine of the angle between the rays and the vertical. A good pyranometer must respond in exactly this way, with a sensitivity at every angle of elevation equal to that of an ideal disc. It is the hardest characteristic to obtain: when the star is low, the rays strike the surface at a grazing angle, some of them are reflected, and the reading falls more than the cosine does. This is why the black surface is flat and matt, and the white rim of the instrument is flush with it, so that no shadow covers it.

## Direct and diffuse {#diretta}

The pyranometer measures the global light, which arrives from the whole sky: the direct light from the disc of the star and the diffuse light from the air and the clouds. On the station’s arm there is a second, identical pyranometer, with a small black disc mounted on a rod that a little motor always keeps between the sensor and the star. The small disc blocks out only the disc of the star, and the instrument measures the diffuse light alone. The difference between the two readings, divided by the cosine of the zenith angle of the star, gives the direct light on a surface perpendicular to the rays.

Joaquín shows Benedetta the log of a clear day. At noon the diffuse light is only a twentieth of the global light, because the thin air of the planet scatters little; on Earth, at sea level, it is about a tenth. On overcast days the direct light disappears and the diffuse becomes everything.

## Calibration {#taratura}

The number that turns millivolts into watts per square metre has to be measured. The station does it every year by comparing the pyranometer with a reference instrument, a cavity radiometer. This instrument has an aperture of known area that lets direct light into a blackened cavity, from which almost no light can escape. The cavity heats up, and a control circuit then heats it electrically, in the dark, to the same temperature. The electrical power needed, measured with a voltmeter and an ammeter, is equal to the light power that was entering through the aperture. The cavity radiometer compares light with a current, and its measurement rests only on electrical quantities and on the area of the aperture: it is an absolute instrument. Instruments of this type, carried on satellites, have measured the flux of the Sun outside Earth’s atmosphere, about 1361 watts per square metre, with an uncertainty of a few tenths of a per cent.

## The eclipse in the log {#eclissi}

During the last eclipse the planet’s moon covered almost the whole star for a few minutes. The log of the pyranometer shows the global light falling, stopping at a minimum value and rising again, a few seconds behind the observatory’s photometer, which responds in thousandths of a second. The delay is the time that the black surface takes to cool down and to heat up.

## The log at the service of the colony {#servizio}

The data of the pyranometer are useful to more people than the meteorologists. Every evening the station sends the energy control centre of {{colonia}} the global light gathered during the day, and the centre compares it with the power produced by the fields of panels. The ratio between the two is the efficiency of the panels, which should stay almost constant. When it falls by a few per cent in a few days, the cause is almost always dust carried by the wind, and the cleaning teams set off. When it falls slowly over months, the panels are ageing.

The log also helps in understanding the climate. In a year of the planet, which lasts more than five Earth years, the flux outside the atmosphere changes only with the distance from the star along the orbit; the global light at the ground changes instead with the seasons, with the height of the star and with the clouds. By separating the two effects, Joaquín works out how much light the atmosphere holds back or returns to space, one of the terms of the planet’s energy balance.

## Summary {#riassunto}

A pyranometer measures the flux of radiation with a black surface that heats up and a thermopile that turns the difference in temperature into a voltage, of about ten microvolts per W/m². The two glass domes protect the sensor and let through radiation between about 300 nm and 3 µm; ultraviolet and far infrared require instruments with quartz and silicon windows. The sensor must respond like the cosine of the angle of incidence. A small disc that blocks out the star separates the diffuse light from the direct. Calibration is done with a cavity radiometer, which compares light with an electrical power.

## Check questions {#controllo}

::: esercizio The morning reading [base]
With a sensitivity of 10 µV per W/m², what flux corresponds to a reading of 4.2 mV?
>>> soluzione
$4200/10 = 420$ W/m².
:::

::: esercizio The low star [medio]
The direct light perpendicular to the rays is 820 W/m² and the star is 60° from the zenith. How much direct light does a horizontal pyranometer receive?
>>> soluzione
$820 \times \cos 60° = 410$ W/m².
:::

::: esercizio Direct from the difference [medio]
The global light is 700 W/m², the diffuse 50 W/m², and the star is 30° from the zenith. What is the direct light on a surface perpendicular to the rays?
>>> soluzione
$(700 - 50)/\cos 30° = 650/0.866 \approx 751$ W/m².
:::

::: esercizio The cavity radiometer [avanzato]
An aperture of 0.50 cm² lets in direct light. To bring the cavity back to the same temperature in the dark 0.0680 W are needed. What is the flux?
>>> soluzione
$0.0680/(0.50 \times 10^{-4}) = 1360$ W/m².
:::
