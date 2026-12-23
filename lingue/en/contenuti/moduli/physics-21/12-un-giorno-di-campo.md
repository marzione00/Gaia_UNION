---
id: m12
titolo: A day of field
sottotitolo: Data from the field mill left by the first expedition, which for a whole day of the planet records the electric field of the air, with its regular oscillation and the disturbances of the night of the auroras, and an analysis that obtains from it the charge of the ground, the current that the air lets through and the time in which the planet would discharge if nothing recharged it
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: electric field; conductors in equilibrium and shielding; Gauss's law; flux of the electric field; conductors and insulators
fonti: Book of the galaxy, chapter “Charges and the electric field”, paragraph “Electric charge, force and field”; the data of the recorder are invented
c-em: (118+121+126+131+135+138+137+133+128+122+117+113+111+112+115+117)/16
c-sg: 8.854e-12*(118+121+126+131+135+138+137+133+128+122+117+113+111+112+115+117)/16*1e9
c-j: 1.5e-14*(118+121+126+131+135+138+137+133+128+122+117+113+111+112+115+117)/16*1e12
c-tau: 8.854e-12/1.5e-14/60
c-it: round(1.5e-14*(118+121+126+131+135+138+137+133+128+122+117+113+111+112+115+117)/16*4*pi*(R*1000)^2/10)*10
---
## The expedition’s recorder {#registratore}

At the Castrum primae expeditionis, on a grassy level above the fjord, a field mill installed by the first explorers is still running, powered by a solar panel. It records the electric field of the air every ten minutes, and Dariusz Wrona downloads its data every month. This time he takes Nicola Barbieri with him and entrusts him with the analysis of one whole day of the planet, which lasts {{dayH|1}} hours, chosen because the sky was clear. Here are the hourly means, with hour zero at midnight.

| hour | field (V/m) | hour | field (V/m) |
|---|---|---|---|
| 0 | 118 | 8 | 128 |
| 1 | 121 | 9 | 122 |
| 2 | 126 | 10 | 117 |
| 3 | 131 | 11 | 113 |
| 4 | 135 | 12 | 111 |
| 5 | 138 | 13 | 112 |
| 6 | 137 | 14 | 115 |
| 7 | 133 | 15 | 117 |

The field is always directed downwards. In his notes for the day Dariusz also marked an episode: between hour 1 and hour 2 an aurora lit up the sky, and for about twenty minutes the values recorded every ten minutes swung between 90 and 170 V/m, before becoming regular again. The hourly means in the table smooth out that disturbance.

## The trend {#andamento}

Nicola notices at once that the field oscillates regularly over the day, between a minimum of about 111 V/m and a maximum of about 138 V/m, with a mean of about {{em|0}} V/m. The oscillation is about ten per cent around the mean, and the maximum falls a few hours after local midnight.

Dariusz tells him that on Earth the field of clear air has a similar oscillation, discovered in the 1920s from the measurements of the ship Carnegie, which recorded it on the oceans far from the cities. The surprise was that on Earth the oscillation follows Greenwich time wherever one is, with a maximum around 19:00 universal time: it is the hour at which, on average, most thunderstorms are active over the whole planet, above all on the tropical continents in the afternoon. Thunderstorms are the generators of an electric circuit that embraces the whole Earth.

To know whether here too the oscillation is the same over the whole planet, a second mill far away would be needed. Dariusz has asked for one for the Excubitorium Pamo, at the head of the fjord, but the two sites are too close: one on the other hemisphere would be needed.

## The charge of the ground {#carica}

By Gauss’s law, the field just above a conducting ground gives the surface charge density: $\sigma = \varepsilon_0 E$. With the mean field, the charge of the ground is about {{sg|2}} nanocoulombs per square metre, negative because the field points towards the ground. A tiny quantity for each square metre, as Nicola has already seen at the weather station.

## The current of the air {#corrente}

Air is not a perfect insulator. Cosmic radiation and the natural radioactivity of the rocks tear electrons from the molecules, and the air always contains a few ions, positive and negative, which move in the field. Dariusz’s instrument that measures the conductivity of the air gave, for that day, about $1.5 \times 10^{-14}$ siemens per metre, a value close to that of the air of Earth at ground level.

With a conductivity $\sigma_a$, the air lets a current per square metre $J = \sigma_a E$ flow towards the ground, which with the mean field is about {{j|1}} picoamperes per square metre. Multiplied by the whole surface of the planet, it becomes a current of about {{it|0}} amperes. The positive ions coming down neutralise little by little the negative charge of the ground.

## The planet that would discharge {#scarica}

Nicola wonders how long the charge of the ground would last if nothing recharged it. The charge per square metre is $\varepsilon_0 E$, and the current that neutralises it is $\sigma_a E$. The ratio between the two is a time:

$$\tau = \frac{\varepsilon_0}{\sigma_a} \approx {{tau|0}}\ \text{minutes}.$$

If the charge were not replenished, the field near the ground would fall by a factor of $e$ in ten minutes or so. The calculation for the whole column of air is more complicated, because the conductivity grows with height; but the result is still a matter of minutes, while the field has been observed unchanged for years.

The conclusion is that something keeps recharging the ground. On Earth it is thunderstorms, which move negative charge towards the ground and positive charge upwards. On the colony’s planet thunderstorms are rare, and Dariusz is looking for the generator elsewhere: perhaps the currents of the upper atmosphere linked to the auroras, perhaps the clouds of dust raised by the wind on the plains of the interior. The expedition’s recorder is one of the few clues.

## The field of the auroras {#aurore}

Nicola goes back to the disturbance of the night, the twenty minutes in which the field swung between 90 and 170 V/m. Dariusz explains to him that auroras form high up, at an altitude of a hundred kilometres or so, when charged particles coming from the star, trapped by the planet’s magnetic field, rain down into the upper atmosphere and excite its molecules. During an aurora the upper atmosphere is crossed by strong currents, and its conductivity changes.

The field mill, on the ground, is too far away to see those currents directly; it sees their effects on the circuit that links the upper atmosphere to the ground: if the electrical state of the high layers changes, the field changes in the whole column of air below. On Earth similar effects are observed above all at high latitudes, near the zones of the auroras, and those who study atmospheric electricity separate them carefully from the variations due to thunderstorms.

For Dariusz those twenty minutes are a precious clue. If the auroras modify the field on the ground, perhaps they also help to recharge the planet’s circuit. To check it, many recorded nights of aurora are needed, and a comparison with measurements of the magnetic field, which the station will soon begin to make.

## Summary {#riassunto}

The expedition’s field mill shows that the electric field of clear air is always directed downwards and oscillates by about ten per cent over the day, with strong disturbances during the auroras. By Gauss’s law the field gives the negative charge of the ground, about one nanocoulomb per square metre. The air, weakly conducting because of the ions produced by radiation, lets a current of a few picoamperes per square metre flow towards the ground, which would discharge it in a time of the order of $\varepsilon_0/\sigma_a$, ten minutes or so near the ground. The field persists because a generator recharges it: on Earth it is thunderstorms, on the planet a generator still to be identified.

## Check questions {#controllo}

::: esercizio The charge at the maximum [base]
What is the charge density of the ground at hour 5, when the field is greatest?
>>> soluzione
$\sigma = \varepsilon_0 E = 8.854 \times 10^{-12} \times 138 \approx 1.22$ nC/m².
:::

::: esercizio More conductive air [medio]
If the conductivity of the air doubled, with the same generator supplying the same total current, what would happen to the field near the ground?
>>> soluzione
With a fixed current, $J = \sigma_a E$ requires the field to halve: more conductive air sustains a smaller field.
:::

::: esercizio The mean and the disturbance [medio]
Why is it better to use the hourly means instead of the values every ten minutes to study the daily oscillation?
>>> soluzione
The means smooth out short fluctuations, such as those of the aurora or of gusts of wind, and bring out the slow trend. To study the disturbances, on the other hand, the closely spaced values are just what is needed.
:::
