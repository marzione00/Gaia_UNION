---
id: m04
titolo: Measuring the day with a shadow
sottotitolo: The design of a measurement of the length of the day to one part in a hundred thousand, from the uncertainty budget to the choice of the method
tipo: progetto
livello: approfondisci
minuti: 45
luogo: sito:osservatorio
concetti: time and frequency; random errors and systematic errors; propagation of uncertainties; relative uncertainty; resolution, sensitivity and calibration
fonti: JCGM 100:2008, Guide to the expression of uncertainty in measurement (GUM); Book of the galaxy, chapter “Measurements, units and uncertainty”; U.S. Naval Observatory and HM Nautical Almanac Office, Explanatory supplement to the Astronomical Almanac, chapters on solar time and on sidereal time
c-psid: 1/(1/dayH+1/(year*24))
c-dd: (dayH-psid)*60
c-ang: 2*Rstar*696000/(a*1.496e8)*57.2958
c-sw: ang/360*dayH*3600
c-ut1: 30
c-n1: 1
c-n20: 20
c-up1: sqrt(2)*ut1/n1
c-up20: sqrt(2)*ut1/n20
c-rel20: up20/(dayH*3600)
c-ut2: 2
c-up2: sqrt(2)*ut2/n20
c-rel2: up2/(dayH*3600)
---
## The question {#domanda}

The calendar of {{colonia}} is based on a length of the day of {{dayH|2}} hours, obtained from the first observations of the planet. To synchronise the work shifts it was enough. Now the observatory wants to compare the rotation of the planet with that predicted by the models of its internal structure, and a much greater precision is needed: the length of the day with a relative uncertainty of one part in a hundred thousand, that is of about one second. The observatory group prepares the design of the measurement. The module follows its phases: defining what is measured, choosing the method, building the uncertainty budget, deciding how many observations are needed.

## First phase: which day {#quale}

The word “day” indicates two different quantities. The solar day is the interval between two successive passages of the star across the meridian, that is between two noons; it is the day of the work shifts and of the shadows. The sidereal day is the time taken by the planet to complete one turn with respect to the distant stars, and it is the quantity of interest to the models of the rotation.

The two days differ because, while the planet rotates, it also moves along its orbit. After a complete turn with respect to the stars, the planet has to rotate a little further for its star to return to the meridian. For a planet that rotates in the same direction as it orbits, the frequencies are subtracted:

$$\frac{1}{P_\text{sid}} = \frac{1}{P_\text{sol}} + \frac{1}{P_\text{year}} .$$

With a solar day of {{dayH|2}} hours and a year of {{year|1}} Earth days, the sidereal day lasts about {{psid|3}} hours, about {{dd|0}} minutes less than the solar day. The design therefore has to decide which of the two to measure; the choice falls on the sidereal day, which is obtained by observing a distant star instead of the planet’s own star.

## Second phase: the method {#metodo}

The group compares two methods. The first is the oldest: a gnomon, a vertical rod planted in the ground, whose shadow marks noon when it is shortest. The second is a small fixed telescope, pointed southwards, that records the instant at which a distant star crosses the central wire of its field.

The gnomon has a defect of principle. The planet’s star, a nearby red dwarf, has an apparent diameter of about {{ang|2}} degrees, larger than that of the Sun seen from the Earth. The shadow of the rod therefore has a blurred edge, the penumbra, and its passage over a mark on the ground lasts about {{sw|0}} seconds. Even with a good method of reading, the instant of noon stays uncertain by some tens of seconds; the group estimates 30 seconds. A distant star, by contrast, appears as a point, and its passage over the wire of the telescope is timed with an uncertainty of a couple of seconds by eye and much less with an electronic sensor.

## Third phase: the uncertainty budget {#bilancio}

The length of the day is the difference between two instants of passage. If each instant has an uncertainty $u_t$ and the two measurements are independent, the difference has an uncertainty $\sqrt{2}\,u_t$, because the uncertainties combine in quadrature. With the gnomon and a single day the uncertainty of the duration is about {{up1|0}} seconds: a relative uncertainty of about five ten-thousandths, fifty times worse than the target.

The remedy is to measure a long interval. If two passages separated by $N$ days are timed, the difference of the two instants still has an uncertainty of $\sqrt{2}\,u_t$, but it has to be divided by $N$ to obtain the length of one day:

$$u(P) = \frac{\sqrt{2}\,u_t}{N} .$$

With the gnomon and twenty days the uncertainty falls to about {{up20|1}} seconds, a relative uncertainty of about ${{rel20}}$. With the telescope, with $u_t = 2$ seconds and the same interval, it falls to about {{up2|2}} seconds, a relative uncertainty of about ${{rel2}}$, much better than the target.

The budget also has systematic items. The clock that marks the instants has to be compared with the colony’s atomic clock: a clock that runs fast by a thousandth would give a day longer by a thousandth, and no repetition would discover it. The telescope must stay still for all the twenty days, because a shift of it would change the instant of the passage. Finally, during the interval, there must be no mistake in counting the days: a day lost or counted twice would shift the result by a twentieth.

## Fourth phase: checks and final choice {#verifiche}

A good design also provides for how the result will be checked. The group decides to observe three different stars instead of one: the three measurements must give the same sidereal day within the uncertainties, and a difference would indicate a mistake in the pointing or in the identification of the stars. It also decides to obtain, from the same data, the solar day with the gnomon as well: the relation between the two durations, written in the first phase, becomes an independent check of the length of the year.

There remains an effect that the simple formula neglects. If the orbit is a little elliptical or the axis is inclined, the solar day changes slightly in the course of the year, and the gnomon shows a noon that runs ahead and behind with respect to a uniform clock. On Earth this difference, called the equation of time, reaches about a quarter of an hour. The axis of {{pianeta}} is inclined by a few degrees and the orbit is almost circular, so the effect is small, but for a solar day measured to the second it should be calculated. The sidereal day, measured with the distant stars, stays immune from this effect.

The design approved therefore provides for the fixed telescope, three stars, twenty days of observations and a daily comparison of the clock with the atomic reference. The uncertainty predicted is about a tenth of a second, ten times better than the target: a margin that the group considers prudent, because uncertainty budgets drawn up before the measurement tend to forget something.

## Check questions {#controllo}

::: esercizio How many days with the gnomon [medio]
With the gnomon, $u_t = 30$ s, how many days of interval would be needed to reach an uncertainty of one second on the length of the day?
>>> soluzione
We require $\sqrt{2} \times 30/N \leq 1$, that is $N \geq 42.4$: at least 43 days are needed, about a third of the planet’s year.
:::

::: esercizio The sidereal day [base]
Explain why the sidereal day of a planet that rotates in the same direction as its orbit is shorter than the solar day.
>>> soluzione
During a complete turn with respect to the stars the planet advances along its orbit, and the direction of its star changes. To bring the star back to the meridian the planet has to rotate a little further, so the solar day lasts more than one turn with respect to the stars.
:::

::: esercizio The clock that runs fast [avanzato]
The clock used to time the passages runs fast by 5 parts per million. What error does it produce on the length of the day? Why does it not appear in the term $\sqrt{2}\,u_t/N$?
>>> soluzione
Every interval measured turns out longer by 5 parts per million, that is by about 0.45 s in a day of {{dayH|2}} hours. It is a systematic error: it acts in the same way on all the measurements and the division by $N$ leaves it unchanged in relative terms. It is discovered and corrected only by comparing the clock with the atomic reference.
:::
