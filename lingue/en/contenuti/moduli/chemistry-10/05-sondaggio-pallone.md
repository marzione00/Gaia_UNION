---
id: m05
titolo: The morning sounding
sottotitolo: The pressure and temperature measurements of a sounding balloon on {{pianeta}}, from the ground to twenty kilometres, read as a set of data to obtain the scale height of the atmosphere, the average molar mass of the air and the growth of the balloon
tipo: dati
livello: applica
minuti: 40
luogo: sito:sonda
concetti: ideal gas equation of state; density and molar mass of gases; Boyle's law; Charles's law and absolute temperature; orders of magnitude
fonti: J. M. Wallace, P. V. Hobbs, Atmospheric Science: An Introductory Survey, 2nd edition, Academic Press, 2006, chapter 3; World Meteorological Organization, Guide to Instruments and Methods of Observation, WMO-No. 8, 2018 edition, volume I, chapter 12; Book of the galaxy, chapter “Gases and the gaseous state”, sections “The equation of state of ideal gases” and “Density and molar mass”
---
## The data {#dati}

The probe that the weather station of {{pianeta}} keeps in a small hangar on the hill leaves every morning hanging from a balloon. Every second it transmits to the ground the pressure, the temperature and its altitude, measured with a position receiver. From an ordinary day’s sounding Ingibjörg Eiríksdóttir extracts eleven rows, one every two kilometres, and hands them to the trainees with a question: what do these numbers say about the planet’s air?

| Altitude (km) | Pressure (bar) | Temperature (°C) | $\ln(P/\text{bar})$ |
|---|---|---|---|
| 0 | 15.98 | 19.5 | 2.771 |
| 2 | 12.90 | 9.5 | 2.557 |
| 4 | 10.33 | $-0.5$ | 2.335 |
| 6 | 8.20 | $-10.5$ | 2.105 |
| 8 | 6.46 | $-20.5$ | 1.865 |
| 10 | 5.04 | $-30.5$ | 1.616 |
| 12 | 3.88 | $-40.5$ | 1.357 |
| 14 | 2.98 | $-40.5$ | 1.092 |
| 16 | 2.29 | $-40.5$ | 0.827 |
| 18 | 1.75 | $-40.5$ | 0.562 |
| 20 | 1.35 | $-40.5$ | 0.297 |

## First observation: the temperature {#temperatura}

Up to twelve kilometres the temperature falls by five degrees every kilometre, then it stops falling and stays at about $-40$ degrees. The same happens on Earth, where the temperature falls by about six and a half degrees every kilometre up to an altitude of ten to fifteen kilometres, the border between the troposphere, heated from below, and the stratosphere. On {{pianeta}} the border lies at around twelve kilometres.

## Second observation: the pressure {#pressione}

The pressure falls rapidly: it halves in about six and a half kilometres near the ground, and at twenty kilometres it is less than a tenth of that at the surface. The logarithm of the pressure falls almost in a straight line with altitude. It is what the balance between the weight of the air and its pressure predicts, together with the equation of state: in an atmosphere at constant temperature the pressure decreases exponentially,

$$P(z) = P_0\, e^{-z/H}, \qquad H = \frac{RT}{Mg} ,$$

where $H$, the scale height, is the altitude over which the pressure is reduced by a factor of $e$, about 2.72.

## Third observation: two slopes {#pendenze}

Between 14 and 20 kilometres, where the temperature is constant, the logarithm of the pressure falls by 0.795 in six kilometres: a slope of 0.1325 per kilometre, and a scale height of about 7.55 kilometres. Near the ground, where the air is warmer, the slope is smaller and the scale height larger, around 9.3 kilometres: warm air is less dense, and the pressure decreases more slowly with altitude. The data confirm that the scale height is proportional to the absolute temperature.

## The molar mass of the air {#massa}

From the scale height of the isothermal part one obtains the average molar mass of the air. With $T = 232.6$ kelvins, $g = {{g|2}}$ metres per second squared and $H = 7550$ metres,

$$M = \frac{RT}{gH} = \frac{8.314 \times 232.6}{{{g|2}} \times 7550} \approx 0.0285\ \text{kg/mol} ,$$

that is, about 28.5 grams per mole. It is a value close to that of the Earth’s air, 29, and compatible with an air made mostly of nitrogen with a few per cent of carbon dioxide. A balloon, a probe and the equation of state have weighed the molecules of a planet’s air.

## Fourth observation: the density {#densita}

With the molar mass and the equation of state, the table is translated into densities. At the ground the air has a density of about 18.7 kilograms per cubic metre; at twenty kilometres, where the pressure has fallen to 1.35 bars and the temperature to $-40$ degrees, about two kilograms per cubic metre. Even at that altitude, then, the air of {{pianeta}} is denser than the Earth’s air at sea level, which has 1.2. A light aircraft, on this planet, would fly better at twenty kilometres than at ground level on Earth, and a flying animal, in air as dense as this, could glide on wings much smaller than those of a bird on Earth.

## The comparison with the Earth {#terra}

On Earth, at an altitude of twenty kilometres, the pressure is about five hundredths of a bar, and a sounding balloon gets there as wide as a house. On {{pianeta}} the pressure at twenty kilometres is still higher than at sea level on Earth. The two atmospheres have similar scale heights, between seven and nine kilometres, because temperature, molar mass and gravity are similar; the difference lies entirely in the pressure at the ground, sixteen times greater. Every kilometre of ascent reduces the pressure by the same fraction on the two planets, but on {{pianeta}} one starts from much higher up.

## The balloon grows {#pallone}

The gas in the balloon is always at the pressure and, after a while, at the temperature of the air around it. From the ground to twenty kilometres the pressure falls almost twelve times and the absolute temperature from 292.6 to 232.6 kelvins. According to the equation of state the volume of the balloon grows by the ratio of the pressures multiplied by the ratio of the temperatures: $11.8 \times 0.795 \approx 9.4$ times. A balloon that sets out with a diameter of a metre and a half reaches altitude with a diameter of about three metres twenty, because the volume grows as the cube of the diameter. A little higher the overstretched rubber breaks, and the probe comes down on a parachute.

## How a probe works {#sonda}

The balloon carries, hanging from a cord, a polystyrene box as large as a book: it contains a pressure sensor, a fine-wire thermometer, a hygrometer, a satellite position receiver and a small radio that transmits the readings to the station every second. The altitude is obtained from the position, and the wind from the movement of the balloon. On Earth, hundreds of stations launch similar balloons twice a day, at the same time all over the world, at midnight and midday on the Greenwich meridian; the data feed the weather forecasting models. Ingibjörg Eiríksdóttir has adopted the same rule, adapted to the day of {{pianeta}}, which lasts about {{dayH|0}} hours: one launch at dawn and one at sunset. When the balloon bursts, the probe comes down on a small parachute. In the dense air of {{pianeta}} the descent is slow, and sometimes a team manages to recover it, intact, on the beach.

## Questions {#esercizi}

::: esercizio The halfway altitude [medio]
With a scale height of 9.3 kilometres, at what altitude is the pressure half that at the ground, in an isothermal atmosphere?
>>> soluzione
$z = H \ln 2 \approx 9.3 \times 0.693 \approx 6.4$ kilometres, in agreement with the table, where between 6 and 8 kilometres the pressure goes from 8.20 to 6.46 bars.
:::

::: esercizio A different air [medio]
If the air of {{pianeta}} were made mostly of carbon dioxide, with molar mass 44, what scale height would it have in the part at $-40.5$ degrees?
>>> soluzione
$H = RT/(Mg) = 8.314 \times 232.6/(0.044 \times {{g|2}}) \approx 4.9$ kilometres: the pressure would fall much faster with altitude.
:::
