---
id: m12
titolo: The mast of the Isse station
sottotitolo: The analysis of the recording of the free oscillations of the mast of a weather station after a gust; the logarithmic decrement, the line of the logarithms of the amplitudes, the damping ratio, the quality factor, the predicted width of the resonance peak and the doubts that the data leave open
tipo: dati
livello: applica
minuti: 40
luogo: sito:stazione
concetti: damping and free response; peak width and quality factor
fonti: Matematica di base, course book, advanced topic P12 “Oscillazioni, molecole e quantizzazione”, paragraphs “Smorzamento e forza periodica” and “La larghezza del massimo”; the recording of the mast is invented
---
## The recording {#registrazione}

The Isse weather station is automatic, and the technicians of the colony {{colonia}} visit it once a month. Its anemometers stand at the top of a steel mast a dozen metres high, and an accelerometer at the top records its vibrations. After an isolated gust the recording shows an oscillation that dies away slowly, with a constant period of 0.417 seconds, that is a frequency of 2.40 hertz. Filiberto Ferrigno, who looks after the colony’s structures, has extracted the displacement of the top at the successive maxima, one every five oscillations, and handed it to the class with a question: how damped is the mast, and how would it respond to a wind that pushed it with a frequency close to its own?

| oscillation | time (s) | amplitude (mm) | natural logarithm of the amplitude |
|---|---|---|---|
| 0 | 0.00 | 30.2 | 3.408 |
| 5 | 2.08 | 20.5 | 3.020 |
| 10 | 4.17 | 14.1 | 2.646 |
| 15 | 6.25 | 9.7 | 2.272 |
| 20 | 8.33 | 6.5 | 1.872 |
| 25 | 10.42 | 4.6 | 1.526 |
| 30 | 12.50 | 3.1 | 1.131 |
| 35 | 14.58 | 1.9 | 0.642 |
| 40 | 16.67 | 1.6 | 0.470 |

The amplitudes are read with a resolution of about a tenth of a millimetre. Filiberto chose one maximum in five to keep the table short; the complete recording contains all the maxima, and the analysis with all the points would give a slightly more precise line, with the same slope within the uncertainty.

## The model and the line {#retta}

For an underdamped oscillator the amplitudes of the maxima decrease along the envelope $e^{-\gamma t}$. Between two consecutive maxima a period $T_d$ passes, and the ratio between the amplitudes is constant:
$$\frac{x_n}{x_{n+1}}=e^{\gamma T_d},\qquad \delta=\ln\frac{x_n}{x_{n+1}}=\gamma T_d.$$
The quantity $\delta$ is called the logarithmic decrement. Taking the logarithm of the amplitudes, $\ln x_n=\ln x_0-\delta n$: the points must lie on a straight line with slope $-\delta$. Rosolino Landolfi plots the fourth column as a function of the number of the oscillation, and the points line up well, with a few deviations in the last ones.

The least-squares line has a slope of about $-0.0755$ and an intercept of 3.398, corresponding to an initial amplitude of 29.9 millimetres. The logarithmic decrement is therefore $\delta\approx0.0755$: at every oscillation the amplitude loses about 7.3 per cent.

## The calculation of the slope {#minimi}

Rosolino wants to know where the number comes from. For a line $y=a+mn$ fitted to points $(n_i,y_i)$ with the method of least squares, the slope is
$$m=\frac{\sum_i(n_i-\bar n)(y_i-\bar y)}{\sum_i(n_i-\bar n)^2},\qquad a=\bar y-m\bar n.$$
Here the numbers of the oscillations go from 0 to 40 in steps of five, with mean 20. The deviations from the mean are multiples of five, and the sum of their squares is $25\,(16+9+4+1+0+1+4+9+16)=1500$. The mean of the logarithms is about 1.887. Since the deviations of $n$ add up to zero, the numerator can also be calculated as $\sum(n_i-20)\,y_i$: the four negative terms give about $-151.3$, the four positive ones about $38.0$, and the total $-113.3$. Dividing by 1500 we obtain the slope $-0.0755$, and the intercept turns out to be $1.887+0.0755\cdot20\approx3.398$.

Clementina points out the choice implicit in the method: adding the squares of the deviations on the logarithms gives the same weight to every point, while the last ones, as we shall see, are the least precise.

## From the decrement to the quality factor {#qualita}

The damping ratio $\zeta=\gamma/\omega_0$ is obtained from the decrement with
$$\zeta=\frac{\delta}{\sqrt{4\pi^2+\delta^2}}\approx\frac{\delta}{2\pi}\approx0.0120.$$
For dampings so small the quality factor is about $1/(2\zeta)$, that is about 42, and the difference between the damped free angular frequency and the natural one is less than one ten-thousandth, invisible in the measurement of the period. The characteristic time of the envelope, $1/\gamma$, is about 5.5 seconds: in that time the amplitude is reduced by a factor $e$, and the mast completes about thirteen oscillations, that is $Q/\pi$.

Clementina Bertolini proposes a comparison with a cruder method, which uses only the first and the last point: $\ln(30.2/1.6)/40\approx0.0734$. The result differs by about three per cent from that of the line. The two-point method is sensitive to the error on the last amplitude, the smallest, while the line uses all the data.

## The resonance predicted {#risonanza}

With the quality factor we can predict the response to a periodic force. A wind that pushed the mast exactly at its own frequency would produce a displacement about 42 times as large as the one that the same force, applied slowly, would produce statically. The resonance peak would have a width of about $2.40/42\approx0.058$ hertz: forces with frequencies more than a few hundredths of a hertz away from 2.40 would be amplified much less. Filiberto adds a piece of practical information: turbulent gusts carry most of their energy at frequencies much lower than that of the mast, so the mast responds mainly with free oscillations like the one recorded.

## Where the damping comes from {#origine}

The mast dissipates energy in several ways. One part is lost in the material, which at every bending turns a small fraction of the elastic energy into heat; one part in the joints and bolts that fix it to the base; one part in the air, which the mast displaces as it moves. The model with a single coefficient $b$ sums up all these effects in one number, and is adequate as long as each of them produces a force roughly proportional to the speed. In a strong wind the contribution of the air may change, and the damping measured on a calm day has to be used with caution on stormy days.

## The doubts that remain {#dubbi}

The last two points deviate from the line in opposite directions, and Rosolino wonders whether the damping changes with the amplitude. Clementina suggests two checks. The first concerns the error. A resolution of a tenth of a millimetre weighs 0.3 per cent on the first amplitude and over 5 per cent on the last but one, and on the logarithms the errors of the small amplitudes become large. The deviations observed, of one or two tenths of a millimetre, are of the same order as the resolution.

The second check divides the data into two halves. The lines of the first five amplitudes and of the last five give slopes of about $-0.076$ and $-0.074$: a difference of three per cent, of the same order as the uncertainty. With these data there is no evidence of a damping that depends on the amplitude. To look for it larger initial amplitudes or a better resolution would be needed. The reasonable conclusion is a lightly damped mast, with a quality factor of around forty, which should be kept away from periodic forces close to 2.4 hertz.

::: esercizio The decrement from two consecutive maxima [base]
Two consecutive maxima of a free oscillation are 12.0 and 11.1 millimetres. Find the logarithmic decrement, the damping ratio and the quality factor.
>>> soluzione
$\delta=\ln(12.0/11.1)\approx0.078$, $\zeta\approx0.078/(2\pi)\approx0.0124$, $Q\approx1/(2\zeta)\approx40$.
:::

::: esercizio How many oscillations [base]
An oscillator has $\delta=0.05$. After how many oscillations is the amplitude reduced to a tenth?
>>> soluzione
$n=\ln10/0.05\approx46$ oscillations.
:::

::: esercizio The time of the envelope [medio]
For the mast, with $\delta\approx0.0755$ and a period of 0.417 seconds, work out $\gamma$ and the time after which the amplitude is a hundredth of the initial one.
>>> soluzione
$\gamma=\delta/T_d\approx0.181$ per second; $t=\ln100/\gamma\approx25$ seconds, about sixty oscillations.
:::
