---
id: m12
titolo: The light of the Solsol greenhouses
sottotitolo: [sottotitolo] Eight measurements of the hours of light in the course of the year, collected in the colony’s greenhouses, reconstruct a sinusoid; mean level, amplitude and phase are read from the data, the deviations check the model, and an inequality says for how many days the greenhouses do without lamps
tipo: dati
livello: applica
minuti: 35
luogo: sito:serre
concetti: sinusoids, amplitude, period and phase; trigonometric inequalities; inverse trigonometric functions; selecting solutions in an interval
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “Dal cerchio al tempo: costruire una sinusoide” and “Disequazioni goniometriche”; the sensor data are invented, rounded to the tenth of an hour
c-dd: year/8
c-om: 2*3.14159265/year
c-d1: 0.4115*year/(2*3.14159265)
c-d2: (3.14159265-0.4115)*year/(2*3.14159265)
c-nd: (3.14159265+0.823)*year/(2*3.14159265)
---
## [tit] The greenhouses and the seasons {#serre}

In the Domus vitreae Solsol five growers produce part of the food of {{colonia}}. The star, a yellow dwarf, gives the greenhouses {{flux|2}} times the light that the Earth receives from the Sun, and a year of the planet lasts {{year|0}} Earth days: the greenhouses follow seasons of their own. The most demanding crops require at least 18 hours of light in each day of the planet, which lasts about {{dayH|1}} hours, and when the natural light is not enough the growers switch on the lamps. Ottavia Lanzoni takes the class to the greenhouses to answer a question from the growers: for how many days of the year are the lamps needed?

## The data {#dati}

The greenhouse sensor records the length of daylight on each day of the planet. Nicolò Fabbriani extracts from last year’s register eight values, at intervals of about {{dd|0}} Earth days, starting from the spring equinox:

| day $d$ | 0 | 75 | 151 | 226 | 302 | 377 | 452 | 528 |
|---|---|---|---|---|---|---|---|---|
| hours of light | 16.9 | 18.8 | 19.6 | 18.7 | 17.0 | 15.1 | 14.3 | 15.1 |

The values rise, reach a maximum, fall to a minimum and rise again: a periodic pattern, with a period equal to the year. Ottavia proposes describing it with a sinusoid,
$$L(d)=D+A\sin\big(\omega\,(d-d_0)\big),\qquad\omega=\frac{2\pi}{{{year|0}}}\approx{{om|4}}\ \text{radians per day}.$$

## [tit] Mean level, amplitude, phase {#parametri}

The mean level $D$ is the mean of the values of a whole year: the sum of the eight data is 135.5, and the mean about 16.94 hours. Nicolò notes that it is about half of the planet’s day: on average, over the year, the star stays above the horizon for half of the time.

The amplitude $A$ is half of the range between the maximum and the minimum: $(19.6-14.3)/2=2.65$ hours.

The phase is obtained from the instant when the curve passes through the mean level while rising. At the equinox, $d=0$, the light is 16.9 hours, practically the mean level, and in the following days it grows: we can take $d_0=0$. The model is
$$L(d)=16.94+2.65\sin(\omega d).$$
The maximum falls at a quarter of the period, around day 151, and the minimum at three quarters, around day 452, as in the data.

## [tit] The deviations {#scarti}

The class checks the model on the other points. For $d=75$ the angle $\omega d$ is about $44.8°$, the sine about 0.705, and the model predicts $16.94+1.87=18.81$ hours, against 18.8 measured. For $d=226$, about $135°$, the model again predicts 18.81, against 18.7; for $d=377$ and $d=528$ it predicts about 15.07, against 15.1 in both cases. The deviations, between $-0.11$ and $+0.03$ hours, are of the order of the rounding of the data, and the sinusoid describes the light of the year well.

Ottavia explains why the sinusoid works. The length of daylight depends on the latitude of the greenhouses and on the declination of the star, the angle that indicates above which parallel the star culminates. With the planet’s axis tilted by about 19 degrees and an almost circular orbit, the declination almost follows a sinusoid in the course of the year, and at moderate latitudes the length of daylight varies almost in proportion to the declination. The exact relation is more complicated, and near the poles the sinusoid would stop working: in certain periods the star would never set, and the length of daylight would stay fixed at the whole day.

## [tit] The days without lamps {#disequazione}

The lamps are superfluous when the natural light lasts at least 18 hours:
$$16.94+2.65\sin(\omega d)\ge18\quad\Longleftrightarrow\quad\sin(\omega d)\ge0.40.$$
On the unit circle they are the points with ordinate at least 0.40, the arc at the top between $\arcsin0.40\approx0.4115$ radians and its supplement, $\pi-0.4115\approx2.730$. Going back to days, we divide by $\omega$:
$$\frac{0.4115}\omega\le d\le\frac{2.730}\omega,$$
that is from about day {{d1|0}} to about day {{d2|0}}. For the rest of the year, about {{nd|0}} days out of {{year|0}}, the lamps are needed.

Nicolò repeats the argument for a second crop, which requires at least 15 hours: the inequality becomes $\sin(\omega d)\ge-0.73$, and the excluded days form only the arc at the bottom, around the minimum. The class discovers that the same sinusoid answers for all the thresholds: only the horizontal line with which the circle is cut changes.

## [tit] How much the light changes every day {#variazione}

A grower asks in which season the light changes fastest from one day to the next. Nicolò looks at the graph: around the maximum and the minimum the curve is almost flat, around the equinoxes it is steeper. From day 0 to day 1 the model gives a variation of $2.65\sin(\omega)\approx2.65\cdot0.0104\approx0.028$ hours, almost one minute and forty seconds; from day 151 to day 152, near the maximum, the variation is a few ten-thousandths of an hour, about one second. The gradient of a sinusoid is greatest where the curve crosses the mean level and zero at the extremes, like the speed of the shadow of a turning cup. For the growers it means that the calendar of the lamps has to be followed with more attention in the weeks around the equinoxes.

## [tit] A model that predicts {#previsione}

The growers ask for next year’s calendar. The model is periodic, and it is enough to add {{year|0}} days to each date: the lamps can be switched off around day {{d1|0}} after the next equinox, and will have to be switched on again around day {{d2|0}}. Ottavia warns that the prediction holds as long as the greenhouses stay as they are: a new building that cast a shadow, or a more opaque sheet, would lower the available light and shift the dates. The model describes the light that reaches the greenhouse, and it has to be checked again every time the greenhouse changes.

## [tit] The calendar of the crops {#calendario}

The planet’s long year also changes the growers’ work. A crop of tomatoes requires about 120 days from sowing to harvest, and the window without lamps, from day {{d1|0}} to day {{d2|0}}, lasts about 222 days: it is enough for one complete cycle with a wide margin, and for a second cycle only with the lamps in the last weeks. The growers decide to sow the first cycle at the opening of the window and the second right after the harvest, accepting that the lamps will be switched on for the last two or three weeks. The model of the light thus becomes a tool for planning as well as for description.

## What the data say {#bilancio}

Periodic data are described with a sinusoid: the mean level is the mean over one period, the amplitude half of the range, the phase the instant when the curve passes through the mean level while rising. The deviations between the data and the model check it, and theory explains why it works and where it would stop doing so. The light changes fastest around the equinoxes, where the sinusoid crosses the mean level. An inequality on the sinusoid is solved on the circle and carried back to time by dividing by the angular frequency. The greenhouses of Solsol now have a calendar of the lamps, obtained from eight measurements and one function.

## Check questions {#controllo}

::: esercizio [blocco] The value on day 100 [medio]
With the model, how many hours of light does day 100 after the equinox have?
>>> soluzione
$\omega\cdot100\approx1.042$ radians, about $59.7°$, with sine about 0.863: $L\approx16.94+2.29\approx19.2$ hours.
:::

::: esercizio [blocco] The minimum [medio]
On which day does the minimum of the light fall, and what is its value?
>>> soluzione
The sine is $-1$ when $\omega d=3\pi/2$, that is at three quarters of the year, around day 452. The minimum is $16.94-2.65\approx14.3$ hours.
:::

::: esercizio [blocco] A lower threshold [medio]
For how many days of the year does the light exceed 16.94 hours?
>>> soluzione
$\sin(\omega d)>0$ for $0<\omega d<\pi$, that is for half of the year: about 302 days, between the spring equinox and the autumn one.
:::

::: esercizio [blocco] The variation at the equinoxes [medio]
By how many hours does the light change between day 0 and day 10, according to the model?
>>> soluzione
$2.65\sin(10\,\omega)\approx2.65\sin(0.104)\approx2.65\cdot0.104\approx0.28$ hours, about 17 minutes.
:::
