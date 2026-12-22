---
id: m12
titolo: The light curve of the Observatorium Marmar
sottotitolo: Data on a partial eclipse recorded minute by minute; the brightness of the star in a table, the speed of the darkening estimated with difference quotients, the minimum, the missing energy calculated with rectangles, trapezia and Simpson’s rule, and what the data leave undetermined between one sample and the next
tipo: dati
livello: applica
minuti: 45
luogo: sito:osservatorio
concetti: Riemann sums and integral; derivative as linear approximation; second derivative and convexity; maxima and minima on a closed interval
fonti: Matematica di base, course book, advanced topic P04 “Limiti, variazione e accumulazione”, paragraphs “La derivata come parte lineare della variazione”, “Dalla pendenza locale a un controllo su un intervallo” and “Rettangoli, sezioni e integrale di Riemann”; the trapezium rule and Simpson’s rule for numerical integration; the light curve is invented
---
## An archive among the ruins {#archivio}

The Observatorium Marmar was built by the first expedition and left when the colony {{colonia}} built its own. From there the length of the year, {{year|0}} Earth days, and the distance of the planet from the star were measured, two quantities that Kepler’s third law links to each other. The dome has collapsed and the telescope has been taken to the colony, but in the observatory’s computer the recordings of many eclipses by the moon have remained. Gilberta Mazzocchi chooses one of them, a partial eclipse that lasted twenty minutes, and brings it to class with Olimpia Sbaraglia, who studies how eclipses cool the ground.

The photometer measured the brightness of the star every minute; the table gives one value every two minutes, as a fraction of the normal brightness. The last row is the fraction of missing light.

| time (min) | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| brightness | 1.00 | 0.92 | 0.78 | 0.62 | 0.48 | 0.40 | 0.48 | 0.62 | 0.78 | 0.92 | 1.00 |
| missing light | 0 | 0.08 | 0.22 | 0.38 | 0.52 | 0.60 | 0.52 | 0.38 | 0.22 | 0.08 | 0 |

The curve is symmetrical: the moon enters in front of the star, covers at most 60% of its light at minute 10, and then leaves.

## How fast it darkens {#rapidita}

Ninfa Bellagamba wants to know at which moment the star darkens fastest. With the data only difference quotients can be calculated. Between minute 0 and minute 2 the brightness falls by 0.08 in two minutes, that is by 0.04 per minute; between 2 and 4 by 0.07 per minute; between 4 and 6 by 0.08; between 6 and 8 by 0.07; between 8 and 10 by 0.04. The darkening is slow at the beginning, when the moon grazes the edge of the star, becomes faster halfway through the entry, and slows down again near the maximum. Ninfa notes that the largest quotient, in absolute value, falls between minute 4 and minute 6, where the disc of the moon advances over the central, wider part of the star’s disc.

Gilberta also has the class work out how these quotients change, an estimate of the second derivative. Up to minute 5 the rate of darkening increases, and the curve of the brightness is concave, curved downwards; afterwards it slows, and the curve becomes convex, curved upwards, until the minimum. The point at which the curvature changes, an inflection point, falls between the fourth and the sixth minute. At minute 10 the difference quotients on the left and on the right have opposite signs, $-0.04$ and $+0.04$ per minute: in between there is a minimum, where the derivative, if it exists, is zero.

## The missing energy {#energia}

Olimpia wants to know how much light was missing in all, to compare it with the cooling measured by the weather station. The missing light is a fraction that varies in time, and the total is its integral between 0 and 20 minutes, which is measured in “minutes of full star”: the number of minutes of normal light that the eclipse took away.

Ninfa first uses rectangles, with the value at the beginning of every two-minute interval. The sum is $2\cdot(0+0.08+0.22+0.38+0.52+0.60+0.52+0.38+0.22+0.08)=6.00$. Then she uses trapezia, with the mean of the values at the ends of every interval; since the curve begins and ends at zero, the result is again 6.00. Finally Gilberta shows Simpson’s rule, which on every pair of intervals replaces the curve with a parabola through three points: with weights 1, 4, 2, 4, …, 4, 1 multiplied by a third of the step, we obtain
$$\frac23\bigl[0+4\,(0.08+0.38+0.60+0.38+0.08)+2\,(0.22+0.52+0.52+0.22)+0\bigr]\approx6.03.$$
The three methods agree within half a percentage point: the eclipse took from the station about six minutes of full star, spread over twenty minutes. Olimpia observes that, for the same missing energy, a shorter and deeper eclipse would cool the plate more, because the cooling is faster when the plate is hotter: the integral says how much energy was missing, and the shape of the curve says how.

Olimpia translates the result into energy. At the top of the atmosphere the light of the star brings almost 9 kW per square metre, and a part of it arrives at the ground; six minutes of full star therefore correspond at most to about 3 megajoules per square metre taken from the ground during the eclipse. It is a small energy compared with that of a whole day, and it explains why the ground, after an eclipse, recovers its earlier temperature in a few minutes. Ninfa observes that an eclipse with the same shape but twice as long would give twice the deficit: the integral grows in proportion to the duration, as it grows in proportion to the height of the curve.

## The step of the samples {#passo}

Gilberta asks the class to repeat the calculations using one sample every four minutes, that is only the values at minutes 0, 4, 8, 12, 16 and 20. Trapezia give $4\cdot(0.22+0.52+0.52+0.22)=5.92$, a little less than before. With longer steps the method loses the details of the curve between one sample and the next. Ninfa asks what the true value is. Gilberta answers that with the data alone nobody can know it with certainty: between two samples the curve could do anything. We can trust the samples because the brightness of a star eclipsed by a moon varies regularly, with a bounded second derivative, and for functions of this type the error of trapezia decreases like the square of the step. Halving the step from four to two minutes, the error should be reduced about four times; the difference between 5.92 and 6.00 suggests that with the two-minute step the error is by now a few hundredths.

## What the data say and what they leave unsaid {#limiti}

Olimpia recalls that the photometer measured with an uncertainty of about one hundredth. Every estimate of the derivative, which divides a difference of two measurements by two minutes, therefore has an uncertainty of about one hundredth per minute: the quotients 0.07 and 0.08 halfway through the entry can barely be told apart. The estimates of the integral, instead, add many measurements, and their errors partly compensate one another: the missing energy is known with more precision than the speed of the darkening. Gilberta concludes with a practical rule: differentiating measured data amplifies noise, integrating them attenuates it.

## What remains {#bilancio}

From a table of values the derivative is estimated with difference quotients, and their changes signal the curvature and the inflection points; a minimum is recognised from the change of sign of the quotients. An accumulation is calculated with sums of rectangles, of trapezia or with Simpson’s rule, and the results agree when the samples are dense enough. Between one sample and the next the data say nothing, and trust in numerical methods rests on hypotheses of regularity of the quantity measured. Differentiating measured data amplifies noise, integrating them attenuates it.

## Check questions {#controllo}

::: esercizio The missing light at the halfway point [base]
With trapezia and the two-minute step, how much light was missing in the first ten minutes of the eclipse?
>>> soluzione
$2\cdot\bigl(\tfrac02+0.08+0.22+0.38+0.52+\tfrac{0.60}2\bigr)=2\cdot1.50=3.00$ minutes of full star, half of the total, as symmetry requires.
:::

::: esercizio A deeper eclipse [base]
In another eclipse the missing light is twice that of the table at every instant. What is the missing energy? And the greatest speed of the darkening?
>>> soluzione
The integral is linear: 12 minutes of full star. The difference quotients double too: the greatest speed becomes 0.16 per minute.
:::

::: esercizio Simpson with step four [medio]
Apply Simpson’s rule to the samples taken every four minutes, if possible. What prevents the calculation?
>>> soluzione
With minutes 0, 4, 8, 12, 16, 20 there are five intervals, an odd number, and Simpson’s rule requires them to be grouped in pairs. An even number of intervals would be needed, for example by using the samples every two minutes.
:::
