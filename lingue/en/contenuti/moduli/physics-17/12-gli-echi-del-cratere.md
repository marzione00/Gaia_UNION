---
id: m12
titolo: The echoes of the crater
sottotitolo: The times of the echoes produced by small bangs in front of the wall of a crater, taken at five distances in one afternoon and one night, analysed to obtain the speed of sound, to verify that it grows with the square root of the temperature and to derive from the measurement the ratio of the specific heats of the planet’s air
tipo: dati
livello: applica
minuti: 40
luogo: raro:cratere
concetti: speed of sound; reflection; wavelength, frequency and speed; mechanical wave
fonti: Book of the galaxy, chapter “Waves and superposition”, paragraph “Sound: speed, intensity, resonance and Doppler”; the measurements are invented, built for the exercise from the planet’s data
c-cd: sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
c-cn: sqrt(1.35*8.314*(T-20.5)/(co2*0.044+(1-co2)*0.028))
c-rc: (sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))/sqrt(1.35*8.314*(T-20.5)/(co2*0.044+(1-co2)*0.028)))^2
c-rt: T/(T-20.5)
c-tn: T-20.5
c-gm: 400/1.538*400/1.538*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-dd: 2*600/sqrt(1.35*8.314*T/(co2*0.044+(1-co2)*0.028))
---
## The crater {#cratere}

The impact crater to the south of {{colonia}} has a high, smooth inner wall, an almost vertical scarp of rock that rises above the flat floor. Davi Brandão takes there the kit with which Freya Halvorsen measures the speed of sound: a blank-firing pistol, a microphone on his helmet connected to a recorder, a laser rangefinder and a thermometer. The method is the oldest there is: producing a short sound in front of the wall and timing the echo.

Davi stands facing the wall, at a distance measured with the rangefinder, fires a shot, and the recorder captures two pulses: the bang and, after an interval, the echo reflected by the rock. In the thin air the echo is faint, but the sensitive microphone picks it out. Davi repeats the measurement at five distances, in the afternoon, and then again at night, when the crater floor has cooled by about twenty degrees.

## The tables {#tabelle}

In the afternoon the temperature of the air is {{Tc|1}} degrees; at night, about {{tn|0}} kelvins, about twenty degrees less.

| distance from the wall (m) | delay of the echo, afternoon (s) | delay of the echo, night (s) |
|---:|---:|---:|
| 40 | 0.309 | 0.321 |
| 80 | 0.614 | 0.645 |
| 120 | 0.924 | 0.965 |
| 160 | 1.229 | 1.289 |
| 200 | 1.538 | 1.610 |

## The first reading {#prima}

The delay grows in proportion to the distance, as expected: the sound travels there and back, twice the distance, at constant speed. The ratio between the delay and the distance is almost the same at all the distances, with small differences due to the difficulty of recognising the beginning of the echo, a frayed, faint pulse. At night the delays are all longer by a few per cent: sound, in cold air, is slower.

## The speed {#velocita}

Davi plots on a graph the delay as a function of twice the distance. The five points of each series lie on a straight line through the origin, and the inverse of the slope is the speed of sound. For the afternoon the speed is about {{cd|0}} m/s, for the night about {{cn|0}} m/s. Davi checks that the line really does pass through the origin: if it did not, there would be a constant delay, for example a response time of the recorder, which the graph would make it possible to measure and to remove.

## The law of temperature {#temperatura}

Theory predicts that the speed of sound grows with the square root of the absolute temperature, $c = \sqrt{\gamma RT/M}$. The ratio between the squares of the two speeds measured is about {{rc|3}}; the ratio between the two absolute temperatures is about {{rt|3}}. The two numbers coincide within the uncertainty: the speed of sound really does grow with the square root of the temperature, and the composition of the air, on the crater floor, is the same by day and by night.

## What the speed says about the air {#aria}

From the speed Davi can derive a piece of information about the air. The formula, turned round, gives the ratio of the specific heats:

$$\gamma = \frac{c^2 M}{R T}.$$

With the molar mass of the planet’s air, about 38.4 grams per mole, which the station measures from the chemical composition, and with the speed of the afternoon, Davi obtains $\gamma \approx {{gm|2}}$. It is a value in between that of nitrogen, about 1.40, and that of carbon dioxide at low temperatures, about 1.33: just what is expected of a mixture that is two thirds carbon dioxide. The molecule of carbon dioxide, linear and made of three atoms, can store energy in its vibrations, and a gas that absorbs more heat in warming up has a smaller $\gamma$.

## The echo of the far wall {#lontana}

In the recordings Davi finds a second pulse, much fainter and much later than the first: an echo that does not come from the near wall. The crater is about eight hundred metres wide, and from the position at two hundred metres the opposite wall is about six hundred metres away. An echo from that wall must come back after about {{dd|1}} seconds, and the second pulse arrives precisely then. It is extremely faint, because the sound has travelled more than a kilometre in the thin air, which has absorbed it and spread it over a larger and larger surface, and because the far wall is more irregular.

Freya points out to him that the two echoes, in a smaller crater, might have been confused, and that the recordings repeated at different distances serve precisely to tell them apart: the echo of the near wall moves with the distance in one direction, that of the far wall in the opposite direction. Between two parallel walls, close together and smooth, a single shot can produce a series of closely spaced echoes, bouncing back and forth, a phenomenon that architects call flutter echo and that they try to avoid in concert halls.

## The sources of error {#errori}

Freya reminds Davi of the limits of the measurements. The echo arrives frayed, because the crater wall has irregularities of a few decimetres, and its beginning is identified with an uncertainty of a few milliseconds. At small distances this error weighs more: for the distance of 40 metres, two milliseconds of uncertainty on a delay of three hundred are almost one per cent. The wind, if it blows perpendicularly to the wall, speeds the sound up on the way out and slows it down on the way back, and the effect cancels almost completely; but an oblique wind lengthens the path. The temperature of the air changes from one point to another: near the ground, at night, the air is colder than a few metres up. For all these reasons Davi attributes to the speed an uncertainty of about half a per cent, and to $\gamma$ of about one per cent.

## Check questions {#controllo}

::: esercizio The most distant echo [base]
With the speed of the afternoon, after how long would the echo of a wall 500 metres away come back?
>>> soluzione
The sound travels 1000 m: about $1000/{{cd|0}} \approx 3.8$ s.
:::

::: esercizio The coldest night [medio]
If at night the temperature dropped to 190 K, what speed of sound would be measured, with the same composition?
>>> soluzione
The speed scales with the square root of the temperature: ${{cd|0}} \times \sqrt{190/{{T|1}}}$, about 236 m/s.
:::

::: esercizio Two echoes that cross [avanzato]
Davi moves 40 metres towards the near wall. How do the delays of the two echoes change?
>>> soluzione
The echo of the near wall arrives earlier, by $2 \times 40/{{cd|0}} \approx 0.31$ s; that of the far wall arrives later, by the same interval, because the far wall is now 40 metres farther away.
:::
