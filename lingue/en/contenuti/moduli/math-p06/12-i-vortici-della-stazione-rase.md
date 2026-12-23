---
id: m12
titolo: The vortices of the Rase station
sottotitolo: Data on a year of pressure drops recorded by the barometer of a weather station at the passage of dust vortices; the cumulative count for thresholds that double, the line on logarithmic axes and its exponent, the comparison with an exponential model, the rare events predicted by the law and the limits of extrapolation
tipo: dati
livello: applica
minuti: 45
luogo: sito:stazione
concetti: power laws and logarithmic scales; fractals and similarity dimension
fonti: Matematica di base, course book, advanced topic P06 “Geometrie, trasformazioni e simmetrie”, paragraphs “Una retta che compare cambiando scala” and “Una dimensione che segue il rapporto di scala”; the station’s recordings are invented
---
## A barometer among the dunes {#stazione}

The Rase weather station is automatic, and the technicians of the colony {{colonia}} visit it once a month. It records a mean temperature at ground level of 30 degrees below zero and a pressure of 0.17 bar, that is about 17,000 pascals; the greenhouse effect of the air raises the temperature by 32 degrees with respect to what the planet would have without an atmosphere. On summer afternoons the dark ground heats up, and dust vortices rise on the dunes, columns of air that spin on themselves. When a vortex passes over the station, the barometer records a short drop in pressure, of a few pascals, because at the centre of the vortex the pressure is lower.

Telesforo Guidotti, the technician who looks after the station, wants to know how often the strongest vortices arrive, which can tear off the panels. He brings a local year of recordings to Domitilla Ciampolini’s class.

## The measurements {#misure}

Telesforo has counted the vortices whose pressure drop reaches each of seven thresholds, each twice the previous one. Every vortex with a drop of 10 pascals, for example, is counted in the columns of 1, 2, 4 and 8 pascals.

| threshold of the drop (Pa) | 1 | 2 | 4 | 8 | 16 | 32 | 64 |
|---|---|---|---|---|---|---|---|
| vortices with a drop at least equal to the threshold | 812 | 380 | 171 | 82 | 37 | 18 | 6 |

Gisella Frassinelli divides every count by the next: 2.14, then 2.22, 2.09, 2.22 and 2.06, and finally 3.0 between the last two columns. When the threshold doubles, the number of vortices is divided each time by a little more than two. Domitilla observes that a constant ratio at every doubling is the sign of a power law. Gisella also tries to count the vortices band by band, by difference between neighbouring columns: 432 between 1 and 2 pascals, 209 between 2 and 4, 89 between 4 and 8, 45 between 8 and 16, 19 between 16 and 32, 12 between 32 and 64. These numbers too are divided by about two at every doubling, and Domitilla explains why: if the cumulative count is a power of the threshold, the difference between two thresholds in a fixed ratio is the same power multiplied by a constant.

## A line on logarithmic axes {#retta}

If the number of vortices with a drop of at least $x$ follows the law $N(x)=Cx^{-\alpha}$, the logarithm of both sides gives
$$\log_2N=\log_2C-\alpha\log_2x,$$
and the points with coordinates $\log_2x$ and $\log_2N$ lie on a line of slope $-\alpha$. The slopes between successive thresholds are about $-1.10$, $-1.15$, $-1.06$, $-1.15$ and $-1.04$, and the class works out the line that passes closest to the first six points with the method of least squares: slope $-1.10$ and $C\approx807$. The law $N(x)\approx807\,x^{-1.1}$ predicts 376 vortices above 2 pascals, 175 above 4, 81 above 8, 38 above 16, 18 above 32: deviations of a few vortices from the counts.

Gisella wonders whether an exponential law, $N=Ae^{-kx}$, which becomes a line when only the vertical axis is logarithmic, would not have been just as good. The class works out the natural logarithm of the counts: 6.70, 5.94, 5.14, 4.41, 3.61, 2.89. Between 1 and 2 pascals the logarithm falls by 0.76 in a single pascal, between 16 and 32 pascals it falls by 0.72 in sixteen pascals. With an exponential law the falls per pascal would all be equal. The data choose the power law: to every multiplication of the threshold there corresponds a division of the count, and the same division holds at every scale.

## No privileged scale {#scala}

Domitilla points out what the law found says. If $N(x)=Cx^{-\alpha}$, then $N(2x)=2^{-\alpha}N(x)$ for every $x$: doubling the threshold multiplies the count by $2^{-1.1}\approx0.47$, whether we start from one pascal or from thirty. The law contains no typical size, and a graph of vortices between 1 and 8 pascals, enlarged, looks the same as one between 8 and 64. Telesforo finds a practical meaning in this property: to estimate how many vortices exceed any threshold, it is enough to know the count at one threshold and the exponent, without knowing what the typical vortex is, because in this law there is no typical vortex at all. It is the same symmetry of scale as in self-similar figures, in which an enlarged part resembles the whole. An exponential law, on the contrary, has a scale of its own, the value $1/k$, beyond which events quickly become extremely rare.

## The last column and rare events {#rari}

The seventh column departs from the rule. The law predicts about eight vortices above 64 pascals, and Telesforo counted six. Gisella proposes correcting the exponent. Domitilla asks her to think about how reliable a count of six events is. For rare and independent events, the typical deviation of a count $n$ is about $\sqrt n$, so six vortices might be, in another year, four or eight. The difference between six and eight lies within this margin, and the column does not contradict the law; it says only that the largest events are too few to measure the exponent.

Telesforo wants a prediction for the vortices that tear off panels, those with a drop of at least 500 pascals. The law gives $807\cdot512^{-1.1}\approx0.85$: almost one vortex a year. Domitilla gives a warning. The exponent was measured between 1 and 32 pascals, and the prediction uses it sixteen times beyond the last reliable threshold. The strength of a vortex has a limit, because it depends on the heat of the ground and on the thickness of the layer of heated air, and the law must break off somewhere. Any two points always define a power law that passes through them, and the fact that many points lie on a line says only that the law holds in the interval observed. Telesforo decides to strengthen the panels and to go on counting: in a few years the counts of the high thresholds will be large enough to say whether the law continues.

## What remains {#bilancio}

The cumulative counts of the vortices, for thresholds that double, are divided each time by the same factor, and on logarithmic axes they lie on a line of slope about $-1.1$: a power law, without a privileged scale, like self-similar figures. The comparison with an exponential model is made by looking at which pair of axes straightens the data. Small counts have large uncertainties, and extrapolation beyond the interval observed is a hypothesis to be verified.

## Check questions {#controllo}

::: esercizio An exponent from two columns [base]
Use the columns of 1 and of 32 pascals to estimate the exponent $\alpha$.
>>> soluzione
$\alpha\approx\ln(812/18)/\ln32\approx3.81/3.47\approx1.10$.
:::

::: esercizio An intermediate threshold [base]
With the law $N(x)=807\,x^{-1.1}$, how many vortices are expected with a drop of at least 10 pascals?
>>> soluzione
$10^{-1.1}\approx0.079$, so about $807\cdot0.079\approx64$ vortices.
:::

::: esercizio Another station [medio]
A second station counts 600 vortices above 1 pascal and 75 above 8 pascals. What exponent do the two data suggest? Are they enough to state that the law is a power law?
>>> soluzione
$\alpha=\ln(600/75)/\ln8=1$: when the threshold is multiplied by eight, the count is divided by eight. Two points always define a power law; to verify it other thresholds are needed, which show the same ratio at every doubling.
:::
