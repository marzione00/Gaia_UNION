---
id: m05
titolo: The delay of the geyser
sottotitolo: A quick laboratory at the ruined lighthouse, with a stopwatch, a cold geyser and two very different uniform motions
tipo: laboratorio
livello: base
minuti: 30
luogo: sito:faro
concetti: uniform motions of sound and light; uniform rectilinear motion; average velocity; units of speed and conversions; relative motion on the line
fonti: Book of the galaxy, chapter “Uniform straight-line motion”, paragraph “Uniform straight-line motion”; the measurements of the speed of sound carried out in 1822 for the Bureau des longitudes between Villejuif and Montlhéry; the times are invented
c-cs: sqrt(1.34*8.314*T/0.04025)
c-tm: (6.8+7.1+6.9+7.3+7.0)/5
c-dd: cs*tm
c-cm: 1790/tm
c-tl: 1790/299792458
c-cw: cm-4
---
## The question {#domanda}

The ruined lighthouse stands on a hill that overlooks the valley of the cold geysers. Every half hour or so, one of the geysers throws into the air a column of gas and ice crystals, with a dull boom. From up there the pupils of the school see the column rise and, a few seconds later, hear the boom. The question of the laboratory is simple: how far is the geyser from the lighthouse? And, conversely, if the distance is known from the map, how fast does sound travel in the planet’s air?

## The principle {#principio}

Light and sound leave the geyser together and both travel in a straight line and at constant speed, that is with uniform motion. Light arrives in a negligible time: over a few kilometres it takes a few millionths of a second. Sound arrives much later. The delay $\Delta t$ between seeing the column and hearing the boom is therefore the time that sound takes to travel the distance $d$, and

$$ d = c_s\,\Delta t , $$

where $c_s$ is the speed of sound. In the cold air of the planet, made up of about three quarters carbon dioxide and for the rest of nitrogen, the theory of gases predicts a speed of sound of about {{cs|0}} metres per second at the mean temperature of {{T|0}} kelvin. On Earth, in air at 20 degrees, sound travels at about 343 metres per second; in the Earth’s air at the temperature of {{pianeta}} it would travel at about 305. The main difference comes from the composition: molecules of carbon dioxide are heavier than those of the Earth’s air, and sound travels more slowly through them.

## Material and procedure {#procedura}

A stopwatch for each pupil, a notebook and the topographic map of the valley are needed.

1. The pupils line up on the terrace of the lighthouse, facing the valley, with their stopwatches at zero.
2. Each starts the stopwatch on seeing the column of the geyser leave the ground, and stops it on hearing the boom.
3. Everyone’s times are noted; the test is repeated with five successive eruptions.
4. The distance between the lighthouse and the mouth of the geyser is looked up on the map.

The method uses the reflexes of the person measuring twice, at the start and at the stop. The reaction time, a few tenths of a second, appears in both gestures and is partly compensated, because the stopwatch starts and stops with a similar delay. Partly it remains: reacting to an unexpected visual stimulus and to an expected sound stimulus requires different times.

## The results {#risultati}

The class means for the five eruptions were 6.8; 7.1; 6.9; 7.3 and 7.0 seconds. The overall mean is about {{tm|2}} s, with a dispersion of about two tenths of a second. With the speed predicted by the theory the distance turns out to be about {{dd|0}} metres.

The colony’s topographic map gives a distance of 1790 metres between the lighthouse and the mouth of the geyser. Turning the calculation round, the speed of sound measured by the class is $1790/{{tm|2}} \approx {{cm|0}}$ m/s, in good agreement with the prediction. Light, to travel the same distance, takes about {{tl}} seconds, six millionths of a second: neglecting it is entirely justified.

## The wind {#vento}

On the day of the experiment a breeze of about 4 m/s was blowing from the valley towards the lighthouse. Sound travels in the air, and air that moves carries it along. With respect to the ground, the velocity of sound travelling in the direction of the wind is the sum of the speed of sound in the air and the speed of the wind: it is a relative motion on a straight line, like that of the trains on the mine track. With a following breeze sound arrives a little earlier, and the speed measured with respect to the ground is a little greater than that in still air, about 4 m/s more. Corrected for the wind, the class’s measurement gives about {{cw|0}} m/s for the speed of sound in still air.

To eliminate the effect of the wind the measurement can be repeated in the opposite direction: a second group, beside the geyser, listens to a sound signal produced at the lighthouse. The mean of the two speeds measured, one with the wind behind and one with the wind against, largely cancels the effect of the wind. This was the method that the French physicists used in 1822, firing cannon shots alternately from two heights near Paris, Villejuif and Montlhéry, and timing the delay from one to the other.

## A second measurement: the echo {#eco}

Behind the lighthouse, to the north, the hill ends in a vertical rock face. One pupil proposes using it for a second measurement, which requires a single observer. He strikes two wooden boards together and listens for the echo: the sound goes as far as the rock face, is reflected and comes back. The delay of the echo corresponds to twice the distance between the observer and the rock face, and $d = c_s\,\Delta t/2$.

The delay, measured several times with the stopwatch, is about 1.3 seconds, and the rock face turns out to be about 165 metres away. With such a short interval, however, the reaction times weigh much more. The class then adopts an old trick: they strike the boards in rhythm, looking for the cadence at which each new stroke coincides with the echo of the previous one. When the coincidence is perfect, the interval between two strokes is equal to the delay of the echo, and timing twenty strokes reduces the effect of the reflexes twenty times. The measurement improves, and the distance of the rock face, compared with the map, gives a second estimate of the speed of sound, independent of the first.

The comparison of the two estimates is instructive. With the geyser sound crosses the valley, which is warmer near the mouths of the geysers; with the echo it travels through colder air, along the slope. A difference of a few metres per second between the two speeds is therefore expected, and it is the trace of the different temperature of the air along the two paths.

## The limits {#limiti}

The method works because the distance is large. With a delay of seven seconds, an error of two tenths of a second weighs about three per cent. With a geyser a hundred metres away the delay would be about four tenths of a second, comparable with the reaction times, and the measurement would become unreliable. Moreover the speed of sound depends on the temperature of the air, which over the valley changes by tens of degrees between day and night and between the ground and higher levels: the sound that arrives from the geyser crosses air at different temperatures, and the speed measured is an average along the path.

## Check questions {#controllo}

::: esercizio A more distant geyser [base]
Another geyser produces a boom that arrives 11.5 s after the column. How far away is it, with a speed of sound of {{cs|0}} m/s?
>>> soluzione
$d = {{cs|0}} \times 11.5$ m, that is about 2.9 km.
:::

::: esercizio Contrary wind [medio]
If the breeze of 4 m/s blew from the lighthouse towards the geyser, what delay would the class measure for the same geyser at 1790 m, with a speed of sound in still air of {{cw|0}} m/s?
>>> soluzione
With respect to the ground sound would travel at about ${{cw|0}} - 4$ m/s, and the delay would be $1790/({{cw|0}} - 4)$, about two tenths of a second more than the delay measured with the wind behind it.
:::
