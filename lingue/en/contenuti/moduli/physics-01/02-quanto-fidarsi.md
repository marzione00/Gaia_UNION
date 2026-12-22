---
id: m02
titolo: How far a number can be trusted
sottotitolo: Random and systematic errors, mean, standard deviation and compatibility with ten timed falls
tipo: capitolo
livello: applica
minuti: 45
luogo: sito:stazione
concetti: random errors and systematic errors; resolution, sensitivity and calibration; mean, standard deviation and uncertainty of the mean; compatibility between measurements; significant figures
fonti: JCGM 100:2008, Evaluation of measurement data. Guide to the expression of uncertainty in measurement (GUM); J. R. Taylor, An introduction to error analysis, 2nd edition, University Science Books (1997); Book of the galaxy, chapter “Measurements, units and uncertainty”, paragraph on probability, statistics and measurement uncertainty
c-hh: 5.00
c-tv: sqrt(2*hh/g)
c-sum: 1.12+1.05+1.18+1.09+1.14+1.02+1.11+1.20+1.07+1.10
c-mt: sum/10
c-ss: (1.12-mt)^2+(1.05-mt)^2+(1.18-mt)^2+(1.09-mt)^2+(1.14-mt)^2+(1.02-mt)^2+(1.11-mt)^2+(1.20-mt)^2+(1.07-mt)^2+(1.10-mt)^2
c-sd: sqrt(ss/9)
c-se: sd/sqrt(10)
c-gm: 2*hh/mt^2
c-ug: gm*2*se/mt
c-dg: abs(gm-g)
c-ur: 0.01/sqrt(12)
c-ug2: 2*ug
---
## Ten falls from the roof of the station {#cadute}

On the flat roof of the weather station, five metres above the ground, Ivo Marchetti holds a stone and a stopwatch in his hands. Before some assembly work he wants to check the value of the planet’s gravity that he has read in the data sheets: {{g|3}} metres per second squared. He drops the stone ten times, starting the stopwatch when he opens his hand and stopping it when he sees the stone touch the ground. On the planet there is no air, and no sound can reach him from the point of impact.

The ten durations, in seconds, are: 1.12; 1.05; 1.18; 1.09; 1.14; 1.02; 1.11; 1.20; 1.07; 1.10. None is equal to the others. Which number should be written in the register, and with what confidence?

## Two families of errors {#errori}

Every measurement differs from the value of the quantity because of many causes, which metrologists divide into two families. Random errors change from one measurement to the next in an unpredictable way, now upwards now downwards: in Ivo’s case, the variable delay with which his finger presses the button at the start and at the stop. Systematic errors always act in the same direction and by the same amount in all the measurements of a series: a stopwatch that runs a little faster than it should, a height of the roof measured badly, a habit of Ivo’s of always stopping the time a little late.

The distinction has a practical consequence. Random errors are reduced by repeating the measurement and taking the mean, because those upwards and those downwards tend to compensate one another. Systematic errors stay as they are even after a thousand repetitions: they are discovered only by changing the method or the instrument, or by comparing the instrument with a reference. A measurement can therefore be precise, with data that are little dispersed, and at the same time inaccurate, far from the true value; the analogy of the target, in another module, helps to fix the difference.

## The mean and the dispersion {#media}

The best estimate of the time of fall, in the presence of random errors only, is the arithmetic mean of the measurements:

$$\bar t = \frac{1}{N}\sum_{i=1}^{N} t_i \approx {{mt|3}}\ \mathrm{s}.$$

The dispersion of the data around the mean is measured with the sample standard deviation,

$$s = \sqrt{\frac{1}{N - 1}\sum_{i=1}^{N} (t_i - \bar t)^2} \approx {{sd|3}}\ \mathrm{s},$$

which says how far, typically, a single measurement deviates from the mean. The denominator $N - 1$ instead of $N$ takes account of the fact that the mean has been calculated from the same data, and that the deviations are therefore a little smaller than those from the true value.

The mean is more reliable than a single measurement. Its uncertainty, also called the standard error of the mean, is

$$u(\bar t) = \frac{s}{\sqrt{N}} \approx {{se|3}}\ \mathrm{s}.$$

The root of $N$ in the denominator is an important law: to halve the uncertainty of the mean the number of measurements has to be quadrupled. Ten falls give an uncertainty three times smaller than that of a single fall; a hundred falls would reduce it ten times, but would take Ivo a whole afternoon.

## Writing the result {#scrivere}

The result is written in the form value plus or minus uncertainty, with the unit and with a consistent number of figures. The uncertainty is usually rounded to one or two significant figures, and the value to the same decimal position:

$$t = ({{mt|3}} \pm {{se|3}})\ \mathrm{s}.$$

Writing $t = 1.108000 \pm 0.017563$ s would be wrong, because it would suggest a knowledge of the millionths of a second that Ivo’s stopwatch has never had.

From the mean time gravity is obtained, with $g = 2h/t^2$: about {{gm|2}} metres per second squared. The third chapter of this planet shows how the uncertainty of the time is transmitted to gravity: here it is enough to anticipate that, since the time appears squared, the relative uncertainty of gravity is double that of the time, and is about {{ug|2}} metres per second squared.

## The uncertainty that the instrument brings with it {#risoluzione}

Beside the dispersion of the measurements, which is estimated with statistics, there are uncertainties that are estimated in another way. Ivo’s stopwatch reads hundredths of a second: its resolution, that is the smallest variation it can show, is 0.01 seconds. A value read as 1.12 may correspond to any duration between 1.115 and 1.125. If we suppose that every value of the interval is equally probable, the international guide to the expression of uncertainty assigns to the reading an uncertainty equal to the width of the interval divided by the square root of 12, about {{ur|4}} seconds.

The guide calls the uncertainties estimated with the statistics of repeated measurements Type A, and those estimated in another way Type B: from the resolution, from the calibration certificate, from experience. The two types are combined in the same way in the final budget. In Ivo’s case the uncertainty due to the resolution is about six times smaller than the uncertainty of the mean due to reflexes: combined in quadrature, they change the total by a little more than 1%, and the former can be neglected. With an electronic timer controlled by light gates the situation would be reversed, and the resolution would become the limit.

## Two measurements in agreement {#compatibilita}

The gravity calculated by Ivo, about {{gm|2}}, differs by about {{dg|2}} metres per second squared from the value of the data sheet, {{g|3}}. Did Ivo make a mistake? The right question is another one: is the difference large or small compared with the uncertainty?

Two measurements are called compatible when their difference is smaller than a certain threshold, usually twice the combined uncertainty of the difference. The value of the data sheet comes from much more accurate measurements, and its uncertainty is negligible; the uncertainty of the difference is therefore Ivo’s. Twice that uncertainty is about {{ug2|2}}, more than the difference observed. The two measurements are compatible: the stone, the roof and the stopwatch confirm the data sheet, within the precision that a hand-held stopwatch can give.

The criterion of the factor two has a reason behind it. If random errors follow the bell-shaped distribution described in the paragraph [Probability, statistics and measurement uncertainty](unit:physics-01#s-0-36) of the book, a measurement falls within two uncertainties of the true value about 95 times out of 100. A difference larger than two uncertainties happens by chance less than one time in twenty, and suggests a systematic error or a wrong reference value.

## Repeating and reproducing {#riprodurre}

The international vocabulary of metrology distinguishes two ways of repeating a measurement. Repeatability is the agreement between measurements made in the same conditions: same operator, same instrument, same place, a short time apart, like Ivo’s ten falls. Reproducibility is the agreement between measurements made in different conditions: different operators, different instruments, different places or days. A repeatable measurement may be hardly reproducible, if it depends on a habit of the operator or on a characteristic of the instrument, that is on a systematic error that repetition does not show.

For this reason Nora’s laboratory organises a comparison every so often. Three colonies of the same sector measure the same quantity with their own instruments and their own methods, and compare the results with their respective uncertainties. If the results are compatible, each laboratory gains confidence in its own uncertainty budget; if one deviates, it has to look for the cause. On Earth the great metrology institutes do the same with international comparisons, and it is these comparisons, more than the precision of a single instrument, that make measurements credible.

The laboratory register keeps for every measurement the raw data, the procedure, the instruments with their calibrations and the name of the person who measured. A result without this trace is impossible to check again, and a measurement that cannot be checked again loses a large part of its value. Ivo copied into the register his ten durations too, besides the mean: whoever comes later will be able to redo the calculations with a better method.

::: sintesi What to take away
- Random errors are reduced by taking the mean of many measurements; systematic errors are not.
- The standard deviation describes the dispersion of the single measurements; the uncertainty of the mean is $s/\sqrt{N}$.
- The result is written as value ± uncertainty, with the unit and with consistent figures.
- The resolution of an instrument gives a Type B uncertainty, equal to the interval divided by $\sqrt{12}$ if every value is equally probable.
- Two measurements are compatible if their difference is smaller than about twice the uncertainty of the difference.
:::

## Check questions {#controllo}

::: esercizio How many falls [base]
How many falls should Ivo time to reduce the uncertainty of the mean to a third, if the dispersion of the single measurements stays the same?
>>> soluzione
The uncertainty of the mean scales as $1/\sqrt{N}$: to reduce it three times $N$ has to be multiplied by nine, that is to go from 10 to 90 falls.
:::

::: esercizio A stopwatch that runs fast [medio]
It is discovered that Ivo’s stopwatch, compared with the laboratory’s atomic clock, runs fast by 2%. What type of error is it? Does repeating the falls reduce it? How is it corrected?
>>> soluzione
It is a systematic error: all the durations turn out 2% longer. Repeating the falls reduces only the random errors and leaves this one intact. It is corrected by dividing the times by 1.02 and adding to the budget the uncertainty of the correction, known from the comparison with the reference clock.
:::

::: esercizio The suspicious difference [medio]
A second colonist measures $g = (7.6 \pm 0.1)$ m/s² on the same roof. Is his result compatible with the value of the data sheet? What should be checked?
>>> soluzione
The difference from {{g|3}} is about 0.6 m/s², six times the uncertainty declared: the measurements are incompatible. A systematic error should be looked for, for example the height of the roof, the way of starting and stopping the stopwatch, or an underestimated uncertainty.
:::
