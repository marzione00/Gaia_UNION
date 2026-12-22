---
id: m05
titolo: The alarms of the Duli station
sottotitolo: [sottotitolo] Laboratory in the automatic weather station, where the rules of the alarms are translated into inequalities, tried on the measurements of one day, and we discover how much an included or excluded end point matters; a quadratic inequality, rewritten with the absolute value, decides when to heat the batteries
tipo: laboratorio
livello: applica
minuti: 40
luogo: sito:stazione
concetti: intervals, intersection and union; absolute-value inequalities; absolute value as distance; quadratic inequalities; systems of inequalities; linear inequalities
fonti: [fonti] Matematica di base, course book, chapter “Inequalities”, paragraphs “From the condition to the real line”, “The absolute value measures a distance” and “Quadratics: factors, vertex and discriminant”; the measurements are invented, consistent with the mean values recorded by the station
---
## [tit] The alarm program {#programma}

The Statio tempestatum Duli works on its own and is visited by the technicians of {{colonia}} once a month. It records a mean ground temperature of {{Tc|0}} degrees and a pressure of {{pBar|3}} bar, that is about 3.3 kilopascals; the greenhouse effect of the atmosphere raises the temperature by 13 degrees above the radiative equilibrium value, about $-60$. The station’s computer sends an alarm to the colony when the measurements leave the limits expected.

Sveva Chiaramonti and Galeazzo Malaspina go along on the December visit. The technician has a task for them: the alarm program has to be rewritten, and before it is loaded it must be tried on the measurements of one day. The laboratory consists of three steps: translating the rules into inequalities, applying them to the table of measurements, discussing the cases at the boundary.

## [tit] The measurements {#misure}

The table gives the measurements of a typical day, every two hours: the temperature $T$ in degrees and the pressure $p$ in kilopascals.

| hour | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 | 22 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| $T$ (°C) | −58 | −57 | −55 | −50 | −44 | −39 | −36 | −37 | −41 | −47 | −52 | −56 |
| $p$ (kPa) | 3.31 | 3.30 | 3.29 | 3.27 | 3.26 | 3.24 | 3.25 | 3.28 | 3.32 | 3.34 | 3.36 | 3.33 |

The mean of the temperatures is about $-47.7$ degrees and that of the pressures about 3.30 kilopascals, in agreement with the mean values of the station.

## [tit] First step: translating the rules {#regole}

The old program contained three rules, written in plain words by the first technician. Galeazzo translates them.

**Rule A, intense cold.** “Alarm if the temperature falls below $-55$ degrees.” The translation is $T<-55$. The text says “below”, and Galeazzo chooses the strict inequality; but he notes that the choice has to be confirmed, because someone might have meant $T\le-55$.

**Rule B, anomalous pressure.** “Alarm if the pressure moves more than 0.05 kilopascals away from the reference value of 3.30.” The translation is a distance: $|p-3.30|>0.05$, that is $p<3.25$ or $p>3.35$. The set of the alarms is the union of two half-lines; that of the regular values is the interval $[3.25;3.35]$.

**Rule C, general alarm.** “General alarm if rule A or rule B goes off.” It is a union of conditions: it is enough for one of the two to be true. The technician adds a fourth rule, absent from the old program, a “serious alarm” when A and B go off together, that is the intersection.

## [tit] Second step: trying the rules {#prova}

Galeazzo goes through the table. Rule A, with the strict inequality, goes off at 0, at 2 and at 22 hours, when the temperature is $-58$, $-57$ and $-56$: three times. At 4 the temperature is exactly $-55$, and with the strict inequality the alarm stays off. Rule B goes off at 10, with 3.24 kilopascals, and at 20, with 3.36: twice. At 12 the pressure is exactly 3.25, at the boundary, and the alarm stays off.

The general alarm goes off in the hours in which at least one of the two rules holds: at 0, 2, 10, 20 and 22, five times. The serious alarm, which requires both, always stays off, because in the hours of intense cold the pressure was regular, and in the two hours of anomalous pressure the temperature was above $-55$ degrees. Galeazzo draws the hours on two rows, one for A and one for B, and two rows below for the union and for the intersection, as in the figures of the course.

## [tit] Third step: the cases at the boundary {#confine}

The technician asks for the test to be repeated with the non-strict inequalities, $T\le-55$ and $|p-3.30|\ge0.05$. Rule A now goes off at 4 as well, four times; rule B at 12 too, three times; the general alarm seven times. Two measurements out of twelve change outcome depending on the choice between $<$ and $\le$.

Galeazzo remarks that the problem comes from the resolution of the instruments: the thermometer reads whole numbers, the barometer hundredths, and a value that falls exactly on the boundary is frequent. With continuous measurements the probability of falling right on the boundary would be negligible; with rounded measurements it is not. The technician decides to use the non-strict inequalities, which are more prudent, because one alarm too many costs less than one alarm missed, and notes the choice in the station’s manual. Mathematics leaves the decision to the technician and makes visible that the choice exists and how many times it matters.

## [tit] An alarm that waits {#persistenza}

The technician describes a problem with the old program: a single anomalous value, due to a disturbance in the sensor, set off the alarm and sent a team from the colony for nothing. Galeazzo suggests a more patient rule: the cold alarm goes off only if the condition $T\le-55$ holds in two consecutive measurements. The new rule is the intersection of two conditions at two different instants. In the day’s table the consecutive pairs that satisfy it are those at 0 and 2 and at 2 and 4; the measurements at 22 and at 0 of the next day would have to be checked with the following log. The alarm goes off twice instead of four times. The price of patience is a delay of two hours in the warning, and the technician judges it acceptable for the cold, but not for the pressure, where a loss of air must be reported at once.

## [tit] The batteries in the cold {#batterie}

The program also controls the battery heater. The manufacturer provides a simple model of the usable capacity, as a percentage, as a function of the temperature: $C(T)=100-0.02\,(T+20)^2$, greatest at $-20$ degrees and decreasing both towards the cold and towards the heat. The station must switch the heater on when the capacity falls below 80%. Galeazzo writes the condition for working without the heater:
$$100-0.02\,(T+20)^2\ge80,\qquad\text{that is}\qquad(T+20)^2\le1000.$$
It is a quadratic inequality, but its form suggests a shortcut: a square is at most 1000 when its base lies between $-\sqrt{1000}$ and $\sqrt{1000}$, that is $|T+20|\le\sqrt{1000}\approx31.6$. The condition is a distance: the temperature must be within 31.6 degrees of $-20$, that is between about $-51.6$ and $11.6$ degrees.

In the day of the table there are five temperatures below $-51.6$, at 0, 2, 4, 20 and 22: in those hours the heater has to work. The upper limit, 11.6 degrees, is out of reach on this planet and stays in the program all the same: a well-written rule describes the whole interval, including the part that seems useless today.

## What remains {#bilancio}

The rules of an alarm are inequalities, and their combinations are unions and intersections of sets. A distance from a reference value is written with the absolute value. Trying the rules on real data shows how much the end points matter: with instruments that round, values on the boundary are frequent, and the choice between a strict and a non-strict inequality has to be made and written down. A quadratic inequality of the form $(x-c)^2\le r^2$ is read as a distance, $|x-c|\le r$. The new program is loaded before evening, with the non-strict inequalities and a comment for the next technician.

## Check questions {#controllo}

::: esercizio [blocco] A new rule [medio]
Translate into an inequality the rule “alarm if the temperature moves more than 12 degrees away from $-47$” and count how many measurements in the table satisfy it.
>>> soluzione
The rule is $|T+47|>12$, that is $T<-59$ or $T>-35$. No measurement in the table is below $-59$ or above $-35$: the coldest is $-58$ and the warmest $-36$. The rule never goes off on that day.
:::

::: esercizio [blocco] Union and intersection [medio]
With the strict inequalities, in which hours does “A and not B” hold? And “B and not A”?
>>> soluzione
A holds at 0, 2 and 22, and in those hours B is false: “A and not B” holds at 0, 2 and 22. B holds at 10 and at 20, and in those hours A is false: “B and not A” holds at 10 and at 20. The union of the two lists gives the five hours of the general alarm, because the intersection of A and B is empty.
:::

::: esercizio [blocco] The capacity of the batteries [medio]
With the model $C(T)=100-0.02\,(T+20)^2$, for which temperatures is the capacity at least 90%?
>>> soluzione
We need $(T+20)^2\le500$, that is $|T+20|\le\sqrt{500}\approx22.4$, so $-42.4\le T\le2.4$ approximately. The interval is narrower than the one for 80%, as it must be for a more demanding requirement.
:::
