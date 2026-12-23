---
id: m12
titolo: When the mean misleads
sottotitolo: The rule of the square root of N, the hypotheses on which it rests and five situations in which it gives way
tipo: limiti
livello: approfondisci
minuti: 40
luogo: sito:sonda
concetti: mean, standard deviation and uncertainty of the mean; random errors and systematic errors; resolution, sensitivity and calibration; compatibility between measurements; time and frequency
fonti: Student (W. S. Gosset), The probable error of a mean, Biometrika 6 (1908) 1-25; D. W. Allan, Statistics of atomic frequency standards, Proceedings of the IEEE 54 (1966) 221-230; JCGM 100:2008, Guide to the expression of uncertainty in measurement (GUM), annex G on the coverage factor; Book of the galaxy, chapter “Measurements, units and uncertainty”
c-res: 0.1
c-ures: res/sqrt(12)
c-tn: 1.20
c-sk: 4.30
c-k2: 2
c-rk: sk/k2
---
## The model {#modello}

The probe that fell to the south of the colony recorded the temperature of the ground for years, one reading a minute. Ivo Marchetti wants to use those data to know the mean temperature of the ground at that point, with extremely high precision. He reasons like this: every reading has an uncertainty of half a degree, but the readings are millions, and the uncertainty of the mean is the uncertainty of one reading divided by the square root of their number. With a million readings he should obtain the mean temperature to the thousandth of a degree.

The reasoning applies a correct rule, that of the second chapter: the uncertainty of the mean of $N$ measurements is $s/\sqrt{N}$. The rule, however, rests on precise hypotheses. The measurements must be independent, that is the errors of one must say nothing about the errors of the others; they must come from the same distribution, with the same true value; the errors must be random, without a common systematic part. The module examines five situations in which one of these hypotheses falls, and with it the rule.

## First case: a true value that changes {#cambia}

The temperature of the ground under the probe varies with day and night, which on the planet last in all about {{dayH|1}} hours, and with the seasons, even if the axis is little inclined. The readings are measurements of different values, instead of repeated measurements of the same value. Their standard deviation describes above all the real variation of the temperature, and dividing it by the square root of a million has no meaning.

It makes sense to ask for the mean temperature over a precise interval, for example a year of the planet. But then the question becomes how to sample well a signal that varies: readings that cover uniformly all the hours of the day and all the periods of the year. A gap in the data of a few weeks, during the coldest season, would shift the mean more than any instrumental uncertainty.

## Second case: correlated errors {#correlati}

The probe’s sensor does not err independently from one minute to the next. Like many electronic thermometers, it drifts slowly: today it reads a tenth of a degree too much, in a month two tenths, in a year who knows. Readings close in time have almost equal errors. Taking the mean of a thousand consecutive readings does not reduce the drift at all, because all thousand share it.

For atomic clocks, in which the same question is crucial, the physicist David Allan proposed in 1966 a way of describing it: we compare the means over intervals of increasing duration and observe how their dispersion changes. As long as random noise dominates, the dispersion decreases as the interval is lengthened, as the rule predicts; when slow drifts begin to weigh, it stops decreasing and then grows. There is therefore an optimal averaging time, beyond which accumulating data makes the result worse.

## Third case: a common systematic error {#sistematico}

Every reading of the probe carries with it the error of its initial calibration. If the thermometer was calibrated with a reference wrong by three tenths of a degree, all the readings are wrong by three tenths, and the mean of a million readings is equally so. It is the case of the stopwatch that runs fast and of Ivo’s caliper in the previous modules, but in a more insidious form: with millions of data the statistical uncertainty becomes tiny, and the systematic error, unchanged, dominates the whole budget. The more data are collected, the more important it is to know the calibration.

## Fourth case: few measurements {#poche}

At the opposite extreme, with few measurements the rule underestimates the uncertainty. With three measurements the standard deviation calculated is itself very uncertain: it might turn out small by chance. The chemist William Gosset, who worked in the Guinness brewery in Dublin and analysed few samples at a time, studied the problem and published in 1908, under the pseudonym Student, the distribution that today bears that name. To obtain an interval that contains the true value with a probability of 95%, with many measurements it is enough to multiply the uncertainty of the mean by about {{k2}}; with three measurements it has to be multiplied by about {{sk|2}}, more than twice as much.

The international guide to the expression of uncertainty takes account of this effect with the concept of degrees of freedom. In the practice of Nora’s laboratory the rule is simple: with fewer than five measurements the factor of Student’s distribution is used, or else the measurement is repeated.

## Fifth case: the instrument that always reads the same number {#risoluzione}

Emeka measures the thickness of a sheet ten times with a caliper that reads the tenth of a millimetre, and obtains 1.2 millimetres ten times. The standard deviation is zero. The uncertainty of the mean would be zero, and the sheet would be known with perfect precision. It is obviously false: the instrument is not sensitive enough to show the small variations, and the thickness may be any value between 1.15 and 1.25 millimetres.

When the resolution dominates, the statistics of the readings are blind. The uncertainty has to be estimated from the resolution itself, with the rule of the second chapter: the width of the interval divided by the square root of 12, that is about {{ures|2}} millimetres. Repeating the measurement with the same instrument is of no use; a more sensitive instrument is needed.

## What remains of the rule {#resta}

The rule of the square root of $N$ remains a powerful tool, provided that its hypotheses are checked before it is used. There are four questions to ask. Do the measurements all concern the same value? Are their errors independent, or do they share drifts and calibrations? Are the measurements numerous enough to estimate the dispersion well? Is the instrument sensitive enough to show the dispersion? If one answer is negative, the mean has to be treated with other methods, and the uncertainty has to be estimated with more imagination and more caution.

Ivo, in the end, gave up the thousandth of a degree. He compared the probe’s thermometer with a reference thermometer taken to the spot, estimated the drift over the years from the checks recorded in the probe’s log, and calculated the mean annual temperature of the ground with an uncertainty of about three tenths of a degree. It is a less spectacular number, and a much truer one.

## Check questions {#controllo}

::: esercizio The averaging time [medio]
Explain why, in the presence of a slow drift of the instrument, accumulating data for a longer and longer time may make the estimate of a constant quantity worse.
>>> soluzione
Over short times the mean reduces the random noise. Over long times the drift progressively shifts the readings, and the mean includes values further and further from the starting one: the systematic error due to the drift grows with the interval and ends up exceeding the statistical gain.
:::

::: esercizio Three measurements [medio]
Three measurements give a mean of 4.52 s with standard deviation 0.06 s. Work out the uncertainty of the mean and an interval at 95% with Student’s factor for two degrees of freedom, about 4.30.
>>> soluzione
$u = 0.06/\sqrt{3} \approx 0.035$ s. The interval at 95% is $4.52 \pm 4.30 \times 0.035 \approx 4.52 \pm 0.15$ s, much wider than the interval $\pm 0.07$ s that the factor 2 would give.
:::

::: esercizio The zero deviation [base]
Why do ten identical readings of a caliper that reads tenths of a millimetre not allow us to say that the uncertainty of the measurement is zero?
>>> soluzione
Because the caliper is blind to variations smaller than a tenth, and the true thickness may be anywhere in an interval of a tenth. The uncertainty has to be estimated from the resolution, about 0.03 mm, regardless of how many times the reading is repeated.
:::
