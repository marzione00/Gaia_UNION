---
id: m09
titolo: The drops of the cave
sottotitolo: A quick laboratory with a funnel, a metal basin and a stopwatch for measuring the acceleration of gravity by counting drops
tipo: laboratorio
livello: base
minuti: 30
luogo: minore:grotta
concetti: free fall and gravitational acceleration; position law of accelerated motion; uniformly accelerated motion; inclined plane and the odd-number rule; parabolic position-time graph
fonti: Book of the galaxy, chapter “Uniformly accelerated motion”, paragraphs “Vertical motion and free fall” and “Case studies and experimental activities”; the method of drops is a classic of school laboratories; the times are invented
c-tm: (30.4+30.8+30.5)/3
c-tg: tm/50
c-gm: 2*1.50/tg^2
---
## The question {#domanda}

In the second cave along the stream, water filters from the ceiling and drips with a regular rhythm into a pool. The sound of the drops, in the half-light, marks time like a metronome. Bruno Ferraz takes the school’s science group there with an idea: using drops of water to measure the planet’s acceleration of gravity, without cameras or sensors. The ceiling of the cave is too irregular for an accurate measurement, and the group builds a small apparatus that reproduces the phenomenon in controlled conditions.

## The principle {#principio}

A drop that detaches itself from rest and falls through a height $h$ takes a time $t = \sqrt{2h/g}$, if air resistance is negligible. The trick is to adjust the dripping so that every drop detaches itself exactly at the instant at which the previous one touches the bottom. In that case the interval between two successive drops is precisely the time of fall. Counting many drops over a long time makes it possible to measure the interval with great precision, because the error of the stopwatch is divided by the number of drops. From the time of fall the acceleration is obtained:

$$ g = \frac{2h}{t^2} . $$

## Material and procedure {#procedura}

A funnel with a screw tap, a stand, a metal basin, a tape measure and a stopwatch are needed.

1. The funnel is fixed to the stand, so that its tip is exactly 1.50 m above the bottom of the basin, measured with the tape from the tip to the metal.
2. The funnel is filled and the tap opened until a slow, regular dripping is obtained.
3. The tap is adjusted, watching the tip of the funnel and listening to the basin, until every drop detaches itself at the very instant at which the tinkle of the previous one is heard. The adjustment requires a few minutes of patience.
4. The stopwatch is started on a tinkle, counting zero, and stopped at the fiftieth tinkle.
5. The test is repeated three times, without touching the tap.

The metal basin is important: the arrival of the drop is heard as a sharp sound. Sound travels the metre and a half to the ear in a few thousandths of a second, a negligible delay.

## The results {#risultati}

The three measurements give 30.4 s, 30.8 s and 30.5 s for fifty drops. The mean is about {{tm|2}} s, and the interval between two drops, that is the time of fall, is about {{tg|3}} s. With $h = 1.50$ m the acceleration turns out to be

$$ g = \frac{2 \times 1.50}{{{tg|3}}^2}\ \mathrm{m/s^2} \approx {{gm|2}}\ \mathrm{m/s^2} , $$

in good agreement with the value in the planet’s record, {{g|3}} m/s².

## The uncertainties {#incertezze}

The dispersion of the three measurements, about two tenths of a second in thirty, comes above all from the imperfect adjustment of the tap and from the reflexes of the person pressing the stopwatch. Divided by fifty drops, it becomes an uncertainty of a few thousandths of a second on the time of fall, less than one per cent. Since $g$ depends on the square of the time, the relative uncertainty on $g$ is twice that on the time, about one per cent.

The height matters less: an error of two millimetres in a metre and a half weighs a little more than a tenth of a per cent. Two systematic effects, instead, do weigh. The first is the adjustment: if every drop detaches itself a little after the arrival of the previous one, the interval measured is longer than the time of fall, and $g$ turns out to be underestimated. The second is the air, which brakes the drops: for drops of a few millimetres over a metre and a half the effect is small, but it too makes the time a little longer. Both effects push $g$ towards lower values, and the group notes that the measurement is probably a lower limit.

## A second height {#seconda}

A single measurement compares the result with the model at only one point. The group therefore repeats the experiment with the funnel lowered to 0.80 m and then raised to 2.00 m, adjusting the tap each time until the drops follow one another at the right rhythm. The times of fall, obtained by counting fifty drops, turn out to be about 0.447 s and 0.706 s.

The model predicts that the height is proportional to the square of the time, $h = \tfrac12 g t^2$. When the three heights are plotted as a function of the squares of the times, the three points lie almost exactly on a straight line through the origin, with a slope of about 4.01 m/s², half the acceleration of gravity. The graph confirms two things together: the equation of motion of the fall and the value of $g$. If the air braked the drops noticeably, the highest point, at two metres, would lie below the line, because the drops would have had more time to feel the resistance; within the uncertainties, instead, it lies on the line.

The group also notices a practical advantage of greater heights. For the same error on the time, a longer time of fall gives a smaller relative error, and so a more precise measurement of $g$. The limit comes from the height of the cave and from air resistance, which over long falls ceases to be negligible.

## A variant with more drops in flight {#variante}

One of the pupils proposes a variant. The tap is opened a little more, so that a third of the time of fall passes between one drop and the next: at every instant there are then three drops in flight. When one touches the bottom, the other two are at distances from the tip that are to each other as 1 and 4, that is as the squares of 1 and 2, while the one arriving has travelled 9 units. The distances between the tip and the first drop, between the first and the second, between the second and the bottom are as 1, 3, 5: the rule of odd numbers, visible in a single instant. The group photographs it with a flash: the drops, in its light, look like pearls suspended at growing distances.

## Check questions {#controllo}

::: esercizio The Earth with drops [base]
With the same height of 1.50 m, how many drops would be counted in 30 s on Earth, where $g = 9.81$ m/s²?
>>> soluzione
The time of fall is $\sqrt{2 \times 1.50/9.81} \approx 0.553$ s, and in 30 s about 54 drops would be counted.
:::

::: esercizio An error on the height [medio]
If the true height were 1.48 m instead of 1.50 m, by how much would the value of $g$ calculated with the same time change? Is it a random or a systematic error?
>>> soluzione
$g$ is proportional to the height, and would turn out to be overestimated by about 1.35 per cent, because 1.50 would be used instead of 1.48. The error is systematic: it is repeated identically in all the measurements.
:::

::: esercizio The graph of the three heights [medio]
With the three measurements of the module, 0.80 m in 0.447 s, 1.50 m in 0.611 s and 2.00 m in 0.706 s, work out for each the ratio $h/t^2$. What do we expect, and what do we obtain?
>>> soluzione
We obtain about 4.00; 4.02; 4.01 m/s². The model predicts a constant value, equal to $g/2$: the three ratios are equal within the uncertainty, and give $g \approx 8.0$ m/s².
:::
