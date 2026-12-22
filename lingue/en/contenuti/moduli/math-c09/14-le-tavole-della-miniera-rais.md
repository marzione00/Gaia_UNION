---
id: m14
titolo: The tables of the Rais mine
sottotitolo: [sottotitolo] Among the idle machines of an abandoned coastal mine, the tide tables that were wrong show the limits of trigonometry as a tool for measurement and prediction: sinusoids that add up and beat, triangles on the curved surface of a planet, measurements near ninety degrees and triangles that are too thin
tipo: limiti
livello: approfondisci
minuti: 35
luogo: sito:miniera-abbandonata
concetti: sinusoids, amplitude, period and phase; addition formulas; right-angled triangle; tangent; law of sines
fonti: [fonti] Matematica di base, course book, chapter “Trigonometria”, paragraphs “Dai triangoli ai valori notevoli”, “Triangoli qualunque: area, seni e coseni”, “Le identità come conseguenze delle rotazioni” and “Dal cerchio al tempo: costruire una sinusoide”; the tide data are invented
c-exc: 433000/(R*R)*180/3.14159265
---
## [tit] The idle machines {#miniera}

The Fodina Rais was abandoned six years ago, when the vein of ore in the coastal sea floor ran out. Taking the ore into orbit required reaching the planet’s escape velocity, about {{vesc|1}} km/s, and the cost had by then exceeded the value of the load. The tanks, the containers and the idle machines remain, and in one container the archive of the mine.

Corrado Pallavicini found there the tide tables used by the miners, and a register of breakdowns: twice, in a few years, the tide had submerged the rovers on the sea floor at a time when the tables gave it as low. Ottavia Lanzoni takes the class to understand what had gone wrong, and the search becomes a review of the limits of the tools studied.

## [tit] First limit: sinusoids that add up {#battimenti}

The Rais tables used a single sinusoid, the tide due to the moon, with a period of about 17.4 hours and an amplitude of 1.5 metres. Corrado recalls that the star raises a tide too, a weaker one, with a period equal to half of the planet’s day, about {{dayH|1}}/2 hours, that is a little less than 17 hours. Suppose that its amplitude is half a metre.

The two sinusoids have close but different periods. When their maxima coincide, the amplitudes add up, and the swing about the mean level reaches 2 metres; when a maximum coincides with a minimum, they subtract, and the swing falls to 1 metre. The passage from one case to the other is slow: the two waves get slightly out of step at each cycle, and come back in phase after an interval $T_b$ such that
$$\frac1{T_b}=\frac1{16.93}-\frac1{17.4}\approx0.0016\ \text{per hour},$$
that is about 625 hours, twenty-six Earth days. On Earth the same phenomenon produces the spring tides and the neap tides, about two weeks apart.

The addition formulas explain the sum. With angular frequencies $\omega_1$ and $\omega_2$ and the same amplitude, $\cos(\omega_1t)+\cos(\omega_2t)=2\cos\big(\tfrac{\omega_1-\omega_2}2t\big)\cos\big(\tfrac{\omega_1+\omega_2}2t\big)$: a rapid oscillation with an amplitude that varies slowly. A single sinusoid, however well fitted to the data of one week, remains incapable of describing this modulation, and predicts it badly precisely on the days when the two tides add up. The Rais tables were wrong by half a metre on the days of the spring tides, and the rovers ended up under water.

## [tit] Second limit: triangles on a sphere {#sfera}

The maps of the mine were built with plane triangles, and they worked. Ottavia asks up to what scale. On the surface of a sphere the sides of a triangle are arcs of great circles, and the sum of the angles exceeds $180°$: the excess, in radians, is equal to the area of the triangle divided by the square of the radius. For an equilateral triangle with sides of a thousand kilometres, area about 433,000 square kilometres, the excess is about {{exc|2}} degrees; for a triangle with sides of one kilometre it is less than a hundred-millionth of a radian, entirely negligible.

For the colony’s surveys, which cover a few kilometres, plane trigonometry is enough. For navigation from one continent to another spherical trigonometry is needed, with formulas of its own, which navigators and astronomers have used for centuries.

## [tit] Third limit: near ninety degrees {#novanta}

In the register of the mine Nicolò Fabbriani finds a doubtful measurement of the height of a crane, made from 5 metres away: angle of elevation $80°$, height $5\tan80°\approx28.4$ metres. Corrado repeats it from 30 metres and finds $43.6°$, that is $30\tan43.6°\approx28.6$ metres. The two results agree, but with an error of one degree the first would become $5\tan81°\approx31.6$ metres, the second $30\tan44.6°\approx29.6$. Near $90°$ the tangent grows without limit, and a small error in the angle produces a large error in the height. The practical rule is to measure from a distance comparable with the height, where the angle is around 45 degrees.

## [tit] Fourth limit: triangles that are too thin {#sottili}

Another page gives the position of a buoy obtained with a base of 10 metres and two angles of $88°$ and $89°$: the angle at the buoy is $3°$. The sine rule gives the distance, $10\sin89°/\sin3°\approx191$ metres, but the result is fragile. If the angle at the buoy were $2.5°$, because of an error of half a degree in one of the measurements, the distance would become about 229 metres. When an angle is very small its sine changes a great deal in proportion, and the errors are amplified. A well-conditioned triangle has angles that are not too small, and the base has to be chosen long enough.

## [tit] The new tables {#nuove}

Corrado prepares the new tables with two components: $h(t)=2+1.5\cos\big(\omega_1(t-t_1)\big)+0.5\cos\big(\omega_2(t-t_2)\big)$, with the angular frequencies of the two periods and the phases obtained from the recordings of the tide gauge. The working windows are now found with a calculator, because the equation $h(t)=1$ mixes two different periods and does not reduce to a single trigonometric function; Corrado calculates them hour by hour and refines the instants with the bisection method. On the days of the spring tides the low tide falls to 0 metres and the windows widen; on the days of the neap tides the tide falls to just 1 metre, and the windows shrink to almost nothing. The Paca mine has received the new tables, and the head of the mine has moved the maintenance of the rovers to precisely those days.

## [tit] Fifth limit: rays that bend {#rifrazione}

The last limit concerns light itself. The trigonometry of surveys assumes that rays travel in a straight line, from the object to the eye or to the theodolite. In the planet’s dense air, {{pBar|2}} bar at the surface, rays that graze the ground bend, because the density of the air changes with height, and a distant object appears a little higher than where it is. Over a few hundred metres the effect is negligible; over many kilometres, and with angles close to the horizon, it shifts the angles by a few minutes, and surveyors correct it with special tables. Corrado tells how the Rais registers mention a distant buoy that, on cold mornings, seemed to be raised above the sea: a mirage, due to a layer of colder air close to the water.

## What remains {#bilancio}

Trigonometry is a precise tool within its limits. A single sinusoid describes a phenomenon with a single period, and two sinusoids with close periods produce beats that neither of the two predicts on its own. Plane trigonometry holds over small distances, and on a planetary scale spherical triangles are needed. Measurements near ninety degrees and triangles with a small angle amplify errors. Tables with two components predict the spring tides and the neap tides as well. Corrado recalculates the Rais tables with two components, and hands them over to the Fodina Paca, which works on the same sea floor.

## Check questions {#controllo}

::: esercizio [blocco] The swing on the extreme days [avanzato]
With a lunar component of amplitude 1.5 metres and a stellar one of 0.5, between what values does the maximum swing about the mean level vary?
>>> soluzione
Between $1.5-0.5=1$ metre, when the two components are in opposition, and $1.5+0.5=2$ metres, when they are in phase.
:::

::: esercizio [blocco] A beat [avanzato]
Two oscillations have periods of 10 and 11 hours. How often do they come back in phase?
>>> soluzione
$1/T_b=1/10-1/11=1/110$, so $T_b=110$ hours.
:::

::: esercizio [blocco] The most sensitive distance [avanzato]
From a base of 20 metres, the angles towards a distant point are $85°$ and $90°$. Work out the distance from the second vertex with the sine rule, and then with the angle of $84.5°$ instead of $85°$.
>>> soluzione
With $85°$ the angle at the point is $5°$: distance $20\sin85°/\sin5°\approx228.6$ metres. With $84.5°$ the angle at the point is $5.5°$: $20\sin84.5°/\sin5.5°\approx207.7$ metres. Half a degree changes the result by about 9%.
:::

::: esercizio [blocco] A crane from far away [avanzato]
From 30 metres, with an error of half a degree in the angle of elevation of $43.6°$, how much does the calculated height change? Compare it with the effect of the same error from 5 metres and $80°$.
>>> soluzione
From 30 metres: $30\tan44.1°-30\tan43.6°\approx29.07-28.57\approx0.5$ metres. From 5 metres: $5\tan80.5°-5\tan80°\approx29.9-28.4\approx1.5$ metres, three times as much.
:::
