---
id: m12
titolo: The calendar of the Toto station
sottotitolo: Data from eight years of measurements of the length of the year in local days, collected by the weather station; the mean and its uncertainty, the continued fraction of the fractional part obtained with Euclid’s algorithm, the convergents as rules for short years and the choice of the rule that the data really support
tipo: dati
livello: applica
minuti: 45
luogo: sito:stazione
concetti: continued fractions and convergents; Euclidean division and Euclid's algorithm
fonti: Matematica di base, course book, advanced topic P05 “Radici, campi e nuovi sistemi numerici”, paragraph “Una frazione che contiene la propria coda”; the station’s measurements are invented, consistent with the length of the planet’s year and day
---
## How many days in a year {#anno}

The Toto weather station is automatic, and the technicians of the colony {{colonia}} visit it once a month. As well as the mean temperature at ground level, 7 degrees, and the pressure, 0.71 bar, it records every day the height of the star at noon. Vittorino Sgarbossa, who looks after the station, uses those data for a problem that the colony has been putting off for years: a local calendar. The greenhouses follow the planet’s seasons, and the growers would like to know, years in advance, on which day of the calendar every equinox will fall.

The planet’s day lasts about 21.5 hours and the year about 423 Earth days, so a year contains a little less than 472 local days. The calendar must have a whole number of days in every year, and as on Earth a rule is needed that alternates years of different length. To choose it we have to know the fractional part of the length of the year, and to know with what precision it is known.

## The measurements {#misure}

From the yearly curve of the height of the star at noon Vittorino obtains, for each of the last eight years, the instant of the spring equinox, with an uncertainty of a few tens of minutes. The difference between two successive equinoxes is the length of the year. Here are the lengths measured, in local days.

| year | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| length (local days) | 471.906 | 471.884 | 471.899 | 471.891 | 471.902 | 471.887 | 471.896 | 471.895 |

The values oscillate by about a hundredth of a day, that is by a quarter of an hour, around a central value. Ermelinda Saporiti’s class, invited to the station, checks first of all that the lengths are consistent with the planet’s data: 471.9 days of 21.51 hours make about 422.9 Earth days, in agreement with the known length of the year.

## The mean and its uncertainty {#incertezza}

The mean of the eight lengths is 471.895 days. The deviations from the mean go from $-0.011$ to $+0.011$, and the standard deviation, calculated with divisor 7, is about 0.0074 days. For the mean the uncertainty is smaller, because the errors of the single measurements partly compensate one another: the standard error of the mean is the standard deviation divided by the square root of the number of measurements, $0.0074/\sqrt8\approx0.0026$ days. With a margin of two standard errors, the true length of the year lies in all probability between 471.890 and 471.900 days.

Kesiro observes that the mean has three decimal places, but that only the first two are certain. Vittorino confirms: the third place is indicative, and any calendar rule that depended on the fourth place would rest on the noise of the measurements.

## A continued fraction from data {#frazione}

The fractional part of the mean is $0.895=179/200$. To find the simple fractions that approximate it, Ermelinda applies Euclid’s algorithm to the numerator and the denominator:
$$200=1\cdot179+21,\quad 179=8\cdot21+11,\quad 21=1\cdot11+10,\quad 11=1\cdot10+1,\quad 10=10\cdot1.$$
The successive quotients, 1, 8, 1, 1 and 10, are the terms of the continued fraction
$$0.895=\cfrac{1}{1+\cfrac{1}{8+\cfrac{1}{1+\cfrac{1}{1+\cfrac{1}{10}}}}}.$$
Every division of Euclid’s algorithm detaches a term: the quotient is the integer part, and the remainder becomes the denominator of the next step. Stopping at deeper and deeper levels we obtain the convergents
$$\frac11,\qquad \frac89\approx0.889,\qquad \frac9{10}=0.900,\qquad \frac{17}{19}\approx0.8947,\qquad \frac{179}{200}=0.895.$$
As for the square root of two, the convergents alternate above and below the value, and come closer and closer.

## Which rules the data support {#regole}

Every convergent is a calendar rule. The fraction $p/q$ means: in a cycle of $q$ years, $p$ years have 472 days and the other $q-p$ have 471, with a mean length of $471+p/q$ days. The class examines the rules one by one.

With $1/1$ all the years have 472 days, and the calendar falls behind the seasons by about a tenth of a day a year: after ten years the equinox falls one day earlier than expected. With $8/9$ the mean is 471.889, below the plausible interval. With $9/10$, one short year in every ten, the mean is 471.900, right on the upper edge of the interval. With $17/19$, two short years in every nineteen, the mean is 471.8947, at the centre of the interval, less than three ten-thousandths of a day from the mean measured. With $179/200$ the rule reproduces the mean exactly, and requires a cycle of two hundred years with twenty-one short years.

Vittorino points out that the last rule is an illusion of precision. Its difference from $17/19$ is about three ten-thousandths of a day a year, ten times less than the standard error of the mean. The measurements cannot tell the two rules apart, and the simpler one is preferable. Among the fractions with a small denominator, $17/19$ is the first that falls inside the plausible interval, and it is also a convergent: each convergent is the fraction closest to the value among all those with a denominator no larger than its own.

Kesiro asks how quickly the nineteen-year rule will move away from the true seasons. If the true length were exactly the mean measured, the deviation of about 0.00026 days a year would accumulate one day in a little less than four thousand years. If the true length were at the edge of the interval, the deviation would be about 0.005 days a year, and one day would accumulate in about two hundred years. Vittorino concludes that the rule can be corrected in a few generations’ time, when more years of measurements have narrowed the interval.

## A comparison with the Earth {#terra}

Ermelinda recalls the history of the Earth’s calendar. The year of the seasons lasts about 365.2422 days. The Julian calendar used one leap year in every four, with a mean of 365.25 days, which accumulates one day of delay in about 128 years. The Gregorian calendar removes three leap years in every four hundred years, with a mean of $365+97/400=365.2425$ days, and accumulates one day in about three thousand years. Both rules are simple fractions close to the fractional part of the length of the year, chosen also for being easy to remember: four hundred years are a convenient multiple in the calendar of the centuries. The colony has an advantage over the Earth of that time: it can choose the rule by looking at the convergents, and knowing with what uncertainty it measures the year.

## What remains {#bilancio}

Euclid’s algorithm, applied to the fractional part of a measurement, produces its continued fraction, and the convergents become more and more accurate calendar rules. The uncertainty of the measurement decides up to which convergent it makes sense to go: rules that distinguish values closer than the standard error follow the noise. For the planet’s year the data support the rule of two short years in every nineteen.

## Check questions {#controllo}

::: esercizio The mean and the standard error [base]
With the eight lengths of the table, check that the sum of the deviations from the mean is zero and work out the standard error starting from a standard deviation of 0.0074 days.
>>> soluzione
The deviations are $0.011$; $-0.011$; $0.004$; $-0.004$; $0.007$; $-0.008$; $0.001$; $0$, with sum zero. The standard error is $0.0074/\sqrt8\approx0.0026$ days.
:::

::: esercizio A continued fraction with Euclid [medio]
Work out with Euclid’s algorithm the continued fraction of $0.2422=1211/5000$ and its first convergents. Which correspond to the Julian and Gregorian calendars?
>>> soluzione
$5000=4\cdot1211+156$, $1211=7\cdot156+119$, $156=1\cdot119+37$, $119=3\cdot37+8$, and so on: the terms begin with 4, 7, 1, 3. The convergents are $1/4$, $7/29$, $8/33$, $31/128$. The first is the Julian rule; the Gregorian rule $97/400$ is a nearby fraction, chosen for its convenience, which does not appear among the convergents.
:::

::: esercizio A rule with nine years [medio]
With the rule $8/9$, what is the mean length of the year? By how much would the equinox move in a local century, if the true length were 471.895 days?
>>> soluzione
The mean is $471+8/9\approx471.8889$. The deviation is about $0.0061$ days a year, and in a hundred years the equinox moves by about 0.6 days.
:::
