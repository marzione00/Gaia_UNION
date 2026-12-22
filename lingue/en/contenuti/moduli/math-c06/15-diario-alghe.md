---
id: m15
titolo: The week of the algae
sottotitolo: [sottotitolo] From the logbook of the first expedition, days 12–28
tipo: diario
livello: applica
minuti: 20
luogo: sito:abbandonato, sito:avamposto
concetti: doubling time; exponential equations; semi-logarithmic graphs; growth factor and percentage rate; natural logarithm
fonti: [fonti] Matematica di base, course book; the diary and the crew are invented
c-N1: 5
c-N2: 8.4
c-td: 2*ln(2)/ln(N2/N1)
c-q: (N2/N1)^(1/2)
c-target: 200
c-tt: ln(target/N1)/ln(q)
c-m17: N1*q^5
c-m17b: 0.52*m17
c-m22: m17b*q^5
c-tn: ln(target/m22)/ln(q)
c-dn: 22+tn
c-q25: 1.19
c-t25: ln(2)/ln(q25)
---
## [tit] Day 12 {#g12}

The outpost is finally pressurised and the internal temperature is stable. Today we opened the test tube of algae that arrived with the shuttle and poured its contents into the test tank: {{N1}} grams, weighed with the precision scale. The programme is to reach two hundred grams, the quantity needed to start the first tank of the large greenhouse. Nadia wants to know when we shall be able to do it, so as to organise the transfer. I told her that we shall know after two days of measurements.

## [tit] Day 14 {#g14}

Weighing of the algae after two days: {{N2|1}} grams. In two days the mass has been multiplied by {{N2|1}}/{{N1}}, that is by about 1.68. If the factor stays constant, the daily factor is the square root of 1.68, about {{q|2}}. The doubling time is obtained from the relation $q^{t} = 2$ with the two-day factor:

$$t_d = 2\,\frac{\ln 2}{\ln({{N2|1}}/{{N1}})} \approx {{td|1}} \text{ days}.$$

To reach two hundred grams we need a factor of 40 with respect to the start, that is about five and a third doublings. The prediction is about {{tt|0}} days from the beginning. Nadia has marked day 26 on the calendar.

Paolo, who does not trust predictions, pointed out that two measurements are few for knowing whether the growth is really exponential. He is right. We have decided to weigh every day and to plot the values on a graph with a logarithmic vertical axis: if the points line up, the prediction holds.

## [tit] Day 16 {#g16}

The points of days 12, 13, 14, 15 and 16 lie almost on a straight line on the semi-logarithmic graph. The slope is the one predicted. Paolo noticed something, however: on the graph with the normal axis, which we had drawn first, the points seemed to “accelerate”, and someone had proposed reducing the light so as not to let the algae grow too much. On the semi-logarithmic graph we see that the pace is constant: the growth seems to accelerate only because the quantity added every day grows with the mass. We have left the light as it was.

## [tit] Day 17 {#g17}

A problem. A greyish foam has appeared in the tank: a bacterium brought by one of us, probably. The biologist took a sample. If the bacterium doubles every hour, like many bacteria in favourable conditions, in one day it can multiply by more than sixteen million. We treated the tank and filtered the water; we lost part of the algae, which now weigh a little more than half of yesterday.

Nadia’s calculation: losing half the mass is equivalent to going back by one doubling time, about {{td|1}} days. The transfer slips by that much. No tragedy, but a lesson about cleanliness.

## [tit] Day 18 {#g18}

The growth has started again at the same pace. We have updated the prediction and Nadia has moved the mark on the calendar. For those who will come after us I note three rules that we have learned this week.

1. Two measurements are enough for a first estimate of the doubling time, but many measurements are needed to know whether the exponential model holds.
2. The graph with the logarithmic axis shows whether the pace of growth is constant; the one with the normal axis is deceptive.
3. A loss of half the mass costs one doubling time, whatever the mass: in exponential growth, accidents are measured in doublings lost.

## [tit] Day 22 {#g22}

Check weighing: {{m22|1}} grams. After the contamination the algae weighed {{m17b|1}} grams, and in five days the mass has been multiplied by about {{q|2}} to the fifth power, as before the accident. I have redone the prediction starting from today: to go from {{m22|1}} to two hundred grams we need

$$t = \frac{\ln(200/{{m22|1}})}{\ln {{q|2}}} \approx {{tn|1}} \text{ days},$$

so the transfer would fall around day {{dn|0}}. The difference from the first prediction is about two and a half days, a little less than one doubling time, because after the contamination a little more than half of the algae was left: the rule of day 18 worked. Nadia remarked that we could have arrived at the same number without logarithms, by adding one doubling time to the old date. I replied that it is true, and that this is precisely the convenience of the exponential model: an accident that halves the mass shifts the whole curve by a fixed interval.

## [tit] Day 25 {#g25}

The ratio between the weighings of two consecutive days has fallen to {{q25|2}}. Until yesterday it was stable around {{q|2}}. With a factor of {{q25|2}} a day the doubling time would rise to {{t25|1}} days. Paolo looked at the tank against the light: the water has become such a dark green that the algae at the bottom receive little light. The algae at the surface shade the others, and the growth slows down because the resource now lacking is light.

We have divided the culture into two test tanks, each with half of the mass. The next day the ratio went back close to the initial value. On the semi-logarithmic graph the slowdown is easy to see: the last points lie below the line, and the distance from the line grows every day. On the graph with the normal axis the same slowdown was almost invisible.

## [tit] Day 28 {#g28}

The two tanks together exceed two hundred grams. The transfer to the large greenhouse took place this morning, one day earlier than the prediction of day 22, because dividing the tanks has made up part of the time lost. I add a fourth rule to the three of day 18.

4. When the ratio between successive measurements begins to fall, the growth has met a limit. Before correcting the model it is best to look for the resource that is lacking: light, nutrients, space. Removing the limit makes the growth exponential again; ignoring it makes every later prediction wrong.

## [tit] Comment for the student {#commento}

The diary is invented, but every episode corresponds to an idea in the modules of this planet. The calculation of the doubling time from two measurements uses the logarithm of the ratio; the prediction solves an exponential equation; the semi-logarithmic graph tells growth at a constant pace from growth that really accelerates; the bacterial contamination shows how rapid a growth with a short doubling time can be. The third rule of the diary is the most general: in exponential growth losing a fraction of the quantity is equivalent to losing a fixed time, independent of the quantity. The last pages add the point at which the exponential model stops holding: the culture that is too dense shades itself, the ratio between successive measurements falls and the growth takes the logistic form studied in the register of the abandoned greenhouse.

## [tit] Check question {#controllo}

::: esercizio [blocco] A third lost [medio]
If the contamination had destroyed a third of the algae instead of half, how much time would it have cost?
>>> soluzione
Two thirds of the mass are left: to recover it we need the time in which the mass is multiplied by $3/2$, that is $t_d\,\ln 1.5/\ln 2 \approx 0.58\,t_d$, a little more than half a doubling time.
:::

::: esercizio [blocco] The prediction of day 22 [medio]
On day 22 the algae weigh {{m22|1}} grams and the daily factor is {{q|2}}. Work out the day of the transfer at two hundred grams and compare it with the prediction made on day 14. Why is the difference close to one doubling time?
>>> soluzione
It takes $\ln(200/{{m22|1}})/\ln {{q|2}} \approx {{tn|1}}$ days, so the transfer falls around day {{dn|0}}, against the day 26 predicted at the beginning. Halving the quantity in exponential growth is equivalent to going back by one doubling time, about {{td|1}} days, whatever the mass at that moment; the contamination left a little more than half of the algae, and the delay is accordingly a little smaller.
:::

::: esercizio [blocco] The falling ratio [base]
On day 25 the daily factor goes from {{q|2}} to {{q25|2}}. By how much does the doubling time lengthen? What does the change suggest?
>>> soluzione
The doubling time goes from about {{td|1}} to $\ln 2/\ln {{q25|2}} \approx {{t25|1}}$ days. A falling factor indicates that a resource is beginning to run short: in this case the light, because the culture has become too dense.
:::
