---
id: m12
titolo: The probes in the ground of the Raora station
sottotitolo: Five days of temperatures recorded at the surface and at two depths, analysed with the discrete transform; the amplitude and the phase of the day’s oscillation at each depth, the diffusivity of the ground obtained in two independent ways, the comparison between the estimates and the choice of a duration that contains a whole number of days
tipo: dati
livello: applica
minuti: 40
luogo: sito:stazione
concetti: discrete Fourier transform; decay of the modes in the heat equation; translations, phases and filters; Fick's law and conservation balance
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, paragraphs “Quattro campioni, quattro frequenze”, “La stessa energia in coordinate diverse”, “Il flusso di materia e il flusso di calore” and “Ogni frequenza possiede un proprio tempo di decadimento”; the recordings are invented
---
## A station in the desert {#stazione}

The Raora weather station works alone, on a plain of compact sand a few kilometres from the colony {{colonia}}. It records a mean temperature at the ground of {{Tc|0}} degrees and a pressure of {{pBar|2}} bar; the thin atmosphere produces a weak greenhouse effect, of only three degrees. Once a month a technician of the colony downloads its data. Arduino Tamburrini has installed there three temperature probes, at the surface, at 10 and at 20 centimetres of depth, which record about one reading every hour, 48 readings for each of the planet’s days. Gelsomina Rapisarda brings the class to the station with the data of five days, 240 readings per probe.

## The recordings {#dati}

The graph of the three series shows the same trend with evident differences. The surface temperature rises and falls every day by almost fifty degrees; at 10 centimetres the range is much smaller and the maximum arrives later; at 20 centimetres the range is barely visible and the maximum arrives about one Earth day after that of the surface. On top of the daily trend irregular variations can be seen, due to days more or less clear and to the wind. Olindo Ceccarelli asks how the three series can be compared precisely, given that none is a perfect sinusoid.

## The oscillation of the day {#dft}

Gelsomina proposes extracting from every series only the oscillation of one turn a day. Arduino calculates, with the fast algorithm, the discrete transform of the 240 readings of each probe. Since the recording contains exactly five days, the oscillation of the day completes five turns in the block and ends up entirely in the coefficient of index 5, with its conjugate of index 235. The modulus of the coefficient, multiplied by $2/240$, gives the amplitude; its angle gives the phase.

| probe | amplitude, degrees | delay of the maximum with respect to the surface, hours |
|---|---|---|
| surface | 24.1 | 0 |
| 10 centimetres | 5.2 | 11.5 |
| 20 centimetres | 1.15 | 23.6 |

The delay is obtained from the difference between the angles of the coefficients, divided by a whole turn and multiplied by the length of the day, 47.8 hours. The irregular variations of the sky end up in other coefficients and disturb the estimate little, because the coefficients are perpendicular to one another.

Olindo asks why Arduino insisted on exactly five days. Gelsomina explains that with a number of days that is not whole the block, repeated periodically, would have a jump between the end and the beginning, and the energy of the day’s oscillation would be scattered over the neighbouring coefficients, distorting amplitude and phase.

## The model {#modello}

For a homogeneous ground, with diffusivity $\alpha$, a surface oscillation of period $P$ propagates downwards according to
$$T(z,t)=\overline T+A\,e^{-z/\delta}\cos\Big(\frac{2\pi t}P-\frac z\delta\Big),\qquad\delta=\sqrt{\frac{\alpha P}\pi}.$$
Every depth $\delta$ reduces the amplitude by a factor $e$ and delays the maximum by one radian of phase, that is by $P/(2\pi)$, about 7.6 hours. The model offers two independent ways of obtaining $\delta$: from the ratio between the amplitudes and from the delay between the maxima.

## Two estimates of the same quantity {#stime}

From the ratio between the amplitudes at the surface and at 10 centimetres, $24.1/5.2\approx4.63$, we obtain $10/\delta=\ln4.63\approx1.53$, that is $\delta\approx6.5$ centimetres. Between 10 and 20 centimetres the ratio is $5.2/1.15\approx4.52$, and $\delta\approx6.6$ centimetres. From the delay: 11.5 hours correspond to a phase of $2\pi\cdot11.5/47.8\approx1.51$ radians, so $\delta\approx10/1.51\approx6.6$ centimetres; the delay of 23.6 hours at 20 centimetres gives about 6.4 centimetres.

The four estimates lie between 6.4 and 6.6 centimetres. With $\delta\approx6.55$ centimetres and $P\approx1.72\cdot10^5$ seconds, the diffusivity is
$$\alpha=\frac{\pi\delta^2}P\approx\frac{3.14\cdot0.0655^2}{1.72\cdot10^5}\approx7.8\cdot10^{-8}\ \text{square metres per second}.$$
Gelsomina stresses the value of the comparison: two methods that use different information, the amplitude and the phase, give the same result within a few per cent, and this agreement is the best confirmation that the model of a homogeneous ground describes the first twenty centimetres well. If the two estimates had been very different, the ground would probably have layers with different properties.

Olindo asks how reliable the estimated amplitudes are. Arduino proposes a check: take the first four days, divide them into two blocks of two days each, so that every block still contains a whole number of days, and repeat the calculation on each. The amplitudes at 10 centimetres turn out to be 5.1 and 5.3 degrees, the delays 11.3 and 11.8 hours. The difference gives an idea of the uncertainty due to the irregular variations of the sky, a few per cent, compatible with the spread between the estimates of the diffusivity.

## The other coefficients {#armoniche}

Olindo observes that the surface heats up quickly and cools down slowly: the trend is not a sinusoid, and in the transform the coefficient of index 10 also appears, the oscillation of two turns a day, with an amplitude of about 6 degrees at the surface. Gelsomina proposes predicting its amplitude at 10 centimetres. With half the period the penetration depth is reduced by a factor $\sqrt2$, to about 4.6 centimetres, and the amplitude at 10 centimetres should be $6\,e^{-10/4.6}\approx0.7$ degrees. The coefficient measured gives 0.7 degrees. The faster oscillations die down first, as predicted by the heat equation, and at 20 centimetres the temperature is almost a pure sinusoid.

## The year and the mean {#media}

Arduino adds an observation about the coefficients of index zero, the means of the three series: they are 53.4, 53.6 and 53.7 degrees. The mean temperature grows slightly with depth. Gelsomina proposes two explanations compatible with the conservation balance: a small flow of heat from below upwards, or a residue of the previous season, which was hotter, that the oscillation of the year carries downwards with a delay of weeks. To distinguish them recordings of a whole year of the planet, 201 Earth days, and a deeper probe are needed.

## What remains {#bilancio}

The station’s probes show how the discrete transform turns three irregular series into a few quantities that can be compared: the amplitude and the phase of the day’s oscillation at every depth. The diffusion model links these quantities to the diffusivity of the ground by two independent ways, and the agreement between the estimates validates the model. A duration that contains a whole number of days avoids scattering the energy over the neighbouring coefficients.

## Check questions {#controllo}

::: esercizio The amplitude from a coefficient [base]
With 240 readings, the coefficient of index 5 of the surface probe has modulus 2892. What amplitude results from it?
>>> soluzione
$2\cdot2892/240=24.1$ degrees.
:::

::: esercizio The delay at 15 centimetres [base]
With $\delta=6.55$ centimetres and a day of 47.8 hours, what delay of the maximum is expected at 15 centimetres?
>>> soluzione
The phase is $15/6.55\approx2.29$ radians, which correspond to $2.29/(2\pi)\cdot47.8\approx17.4$ hours.
:::

::: esercizio A wrong duration [medio]
If Arduino had used 4.5 days of data, in which coefficient would the oscillation of the day have fallen? What would have happened?
>>> soluzione
The oscillation would have completed 4.5 turns in the block, halfway between the coefficients of index 4 and 5. Its energy would have been distributed over both and over the neighbouring coefficients, and neither the modulus nor the angle of a single coefficient would have given the correct amplitude and phase.
:::
