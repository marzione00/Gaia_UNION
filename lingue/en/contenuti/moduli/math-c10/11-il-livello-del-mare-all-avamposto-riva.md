---
id: m11
titolo: The sea level at the Riva outpost
sottotitolo: [sottotitolo] At the outpost that studies the atolls, a dialogue on eleven readings of the tide staff: the storm surge that shifts the mean and leaves the median where it was, the standard deviation that becomes five times as large because of a single value, the readings taken only on calm days, the seasons of a year almost three Earth years long and a benchmark that may be sinking
tipo: dialogo
livello: approfondisci
minuti: 35
luogo: sito:avamposto
concetti: mean, median and mode; variance and standard deviation; frequency distributions and histograms; conclusions proportionate to the data
fonti: [fonti] Matematica di base, course book, chapter “Combinatoria, probabilità e statistica”, paragraphs “Raccolta e rappresentazione dei dati”, “Centro e dispersione” and “Scegliere una conclusione proporzionata ai dati”; the readings of the staff are invented and the dialogue is invented
---
## The scene {#scena}

The Excubitorium Riva stands 2.3 km from the base of {{colonia}}, on the edge of the lagoon. Eleven researchers study there the growth of the atolls, the sea level and the endemic species Pteriluria anularis. The automatic tide gauge broke down at the start of the season, and for some weeks the level was read by hand on a graduated staff fixed to the reef. Fiorenza Malatesta has brought the notebook of the readings to the common room, where Leopoldo Cicognani and Ippolito Gualandi are waiting to discuss them with her.

## The dialogue {#dialogo}

**Fiorenza.** Here are the eleven readings of the high tide, in centimetres above the reference mark: 182, 175, 190, 178, 185, 181, 187, 179, 183, 176 and 260. The last is from the day of the storm surge. The council of the colony is asking me for a single number for the level of the high tide.

**Ippolito.** The mean is easy: the sum is 2076, and divided by eleven it gives about 188.7 centimetres.

**Leopoldo.** Look at the readings one by one. How many exceed 188.7?

**Ippolito.** Two: 190 and 260. The other nine are below.

**Leopoldo.** Then the mean is a poor description of the typical high tide of these weeks. The storm surge, on its own, has shifted it by seven centimetres. Put the values in order and take the central one.

**Ippolito.** In order: 175, 176, 178, 179, 181, 182, 183, 185, 187, 190, 260. The sixth is 182.

**Fiorenza.** And if I took away the storm surge, the median of the ten remaining readings would be the mean of 181 and 182, that is 181.5. It moves by half a centimetre, while the mean falls from 188.7 to 181.6.

**Leopoldo.** It is the property that distinguishes the two measures. The mean uses the value of every reading, and an extreme value drags it along; the median uses only the order, and an extreme value counts as much as any other value that lies above it.

**Ippolito.** So should the storm surge be deleted?

**Fiorenza.** Absolutely not. It is a true measurement, and for whoever builds the sea walls of the outpost it is the most important of all. It should be reported separately, with its date and cause. The typical number and the extreme value answer different questions.

**Leopoldo.** The same holds for the spread. Without the storm surge the standard deviation of the ten readings is about 4.6 centimetres: the high tides of these weeks oscillate by a few centimetres around 181. With the storm surge it rises to about 23 centimetres, five times as much, because the deviation of 71 centimetres, squared, weighs more than all the others together.

**Ippolito.** A histogram would show it at once: ten readings gathered between 175 and 190, then a gap, then an isolated bar at 260.

**Fiorenza.** There is a more serious problem. We took the readings from the boat, and in heavy seas the boat stayed in harbour. Of the thirty days of those weeks we read eleven, almost all of them calm. I took the reading of 260 from the reef, on foot, because that day I was already on the atoll.

**Leopoldo.** Then the sample is chosen by the weather. The days of strong wind, which push the water against the coast and raise the level, are almost absent. The mean of the days read tends to lie below that of all the days, and the storm surge appears by a lucky chance.

**Ippolito.** The council also wants to know whether the sea is rising. In the archive of the first expedition there are ten readings on the same staff, from eighteen years ago: mean 172 centimetres, standard deviation about 5. Today we are at 181.6. That makes nine and a half centimetres in eighteen years.

**Fiorenza.** The difference is large compared with the oscillations of a few centimetres in each group, and that is a good sign. But the readings of the first expedition were taken in another season. The planet’s year lasts {{year|0}} Earth days, and between the season of the land winds and that of the sea winds the mean level changes by several centimetres. Comparing two different seasons mixes the change over eighteen years with that of a few months.

**Leopoldo.** And there is the staff itself. It measures the sea in relation to the reef. If the atoll is slowly sinking, the sea seems to rise even when it stays still.

**Fiorenza.** It is possible. On Earth atolls rest on extinct volcanoes that slowly subside, and the growth of the corals makes up for the sinking; here the basement is different, and its movement is still to be measured. Without an independent measurement of the height of the reference mark, the reading of the staff mixes the two movements.

**Ippolito.** Then what do we write to the council?

**Leopoldo.** We write what the data support. In these weeks the typical high tide, read on calm days, was about 182 centimetres, with oscillations of about five; one storm surge reached 260. Compared with eighteen years ago the level read on the staff is higher by about nine centimetres, but the season was different and the height of the staff may have changed, so the difference indicates a possible relative rise, still to be verified.

**Fiorenza.** And we ask for two things: to repair the tide gauge, which takes a reading every hour in any weather, and to let it work for at least a whole year of the planet before speaking of a trend. Then a positioning receiver on the reference mark, to know whether it moves.

**Ippolito.** It seems to me a longer answer than a single number.

**Leopoldo.** It is as long as it needs to be. A single number, without its spread and without saying how it was collected, would invite the council to conclusions that the data do not authorise.

## What remains {#bilancio}

The mean responds to every value, and an extreme value shifts it; the median depends only on the order, and resists. The standard deviation squares the deviations, and a single distant value can multiply it. An extreme value correctly measured should be kept and reported separately. A sample chosen by the weather, by convenience or by the season represents the whole set of days badly. To compare two periods we need comparable conditions and an instrument that stays still. The conclusion states what the data show, with what uncertainty and what is needed to know more.

## Check questions {#controllo}

::: esercizio [blocco] The mode and the mean without extremes [avanzato]
Work out the mean of the eleven readings after removing the highest and the lowest value. Compare it with the mean and with the median.
>>> soluzione
Removing 175 and 260 leaves nine readings with sum $2076-175-260=1641$: mean $1641/9\approx182.3$ centimetres. It is close to the median, 182, and far from the mean of all the readings, 188.7. The eleven readings are all different, and the mode has no meaning.
:::

::: esercizio [blocco] The deviation of the storm surge [avanzato]
Check that the squared deviation of the storm surge from the mean of the eleven readings exceeds the sum of the squared deviations of the other ten.
>>> soluzione
The deviation is $260-188.7\approx71.3$, its square about 5080. For the other ten readings the sum of the squares of the deviations from their mean 181.6 is 208.4; with respect to 188.7 we add $10\cdot7.13^2\approx508$, for a total of about 717. The square of the storm surge is about seven times this sum.
:::

::: esercizio [blocco] A credible difference [avanzato]
Suppose that the two series of readings, that of eighteen years ago and today’s, were taken in the same season and with the staff fixed. How many times does the difference between the means, 9.6 centimetres, exceed the standard deviation of each group? Is it enough to speak of a trend?
>>> soluzione
About twice the standard deviation of the single groups, 4.6 and 5 centimetres; the uncertainty of a mean of ten readings is about $5/\sqrt{10}\approx1.6$ centimetres, that of the difference between two means about $\sqrt{1.45^2+1.58^2}\approx2.1$ centimetres, and the observed difference is more than four times as large. It indicates a real change between the two periods. Only two periods, however, make it hard to tell a constant trend from a long oscillation, and intermediate readings are needed.
:::
