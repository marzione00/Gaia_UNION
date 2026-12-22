---
id: m12
titolo: The thermometer of the Elsol station
sottotitolo: The readings of a thermometer that approaches the temperature of the air, analysed as the orbit of a contraction; the factor estimated from the ratios between successive differences, the limit predicted before the instrument settles, the a posteriori estimate of the error, Aitken’s extrapolation and the noise that limits its use
tipo: dati
livello: applica
minuti: 40
luogo: sito:stazione
concetti: contractions and error estimates; orbits and fixed points; numerical cancellation; conditioning
fonti: Matematica di base, course book, advanced topic P08 “Iterazioni, stabilità e precisione numerica”, paragraphs “Orbite, punti fissi e costruzione a ragnatela”, “Un intero intervallo che si contrae” and “La cancellazione fra numeri quasi uguali”; the readings of the thermometer are invented
---
## A station visited once a month {#stazione}

The Elsol weather station works alone, on a headland a few kilometres from the colony {{colonia}}. It records a mean temperature at the ground of {{Tc|0}} degrees and a pressure of {{pBar|2}} bar; the atmosphere rich in carbon dioxide produces a greenhouse effect that raises the temperature by about 56 degrees with respect to that of radiative equilibrium, which would be 37 degrees below zero. Once a month Ludovina Cannavò, a technician of the colony, checks its sensors. On this visit she has to replace the main thermometer, and brings with her the new one, kept until that moment in the heated module of the rover.

As soon as it is installed, the thermometer reads 31 degrees, the temperature of the module, and begins to cool towards that of the air. Ludovina records one reading a minute. Benvenuta Lazzarotto, who is accompanying the class, proposes using the readings to estimate the temperature of the air before the instrument settles.

## The readings {#letture}

Here are the first thirteen readings, in degrees, with the differences between one reading and the next:

| minute | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| reading | 31.00 | 28.53 | 26.58 | 24.99 | 23.74 | 22.73 | 21.92 |
| difference | | −2.47 | −1.95 | −1.59 | −1.25 | −1.01 | −0.81 |

| minute | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|
| reading | 21.28 | 20.75 | 20.35 | 20.01 | 19.75 | 19.54 |
| difference | −0.64 | −0.53 | −0.40 | −0.34 | −0.26 | −0.21 |

The readings are rounded to a hundredth of a degree, and the thermometer has a noise of about a hundredth.

## A model in steps of one minute {#modello}

A thermometer that exchanges heat with the air loses, in every interval of time, a fixed fraction of the difference between its own temperature and that of the air. In steps of one minute the model is
$$T_{n+1}=T_a+q\,(T_n-T_a),$$
where $T_a$ is the temperature of the air and $q$ a number between 0 and 1 that depends on the instrument and on the wind. It is a contraction with factor $q$, and its fixed point is $T_a$. Benvenuta points out a consequence: the differences between successive readings satisfy $d_{n+1}=q\,d_n$, so their ratio should be constant and equal to $q$, without any need to know $T_a$.

Soravi, a student who comes from the {{villaggio}}, works out the ratios between consecutive differences: 0.79, 0.82, 0.79, 0.81, 0.80, 0.79, 0.83, 0.75, 0.85, 0.76, 0.81. The first ones are close to 0.8 and regular, the last ones oscillate more. Benvenuta explains the reason: the last differences are of a few tenths of a degree, and a noise of one hundredth on each reading weighs more on their ratio. It is the cancellation of the chapter on precision: a small difference between two almost equal readings amplifies the errors of the readings. To estimate $q$ it is best to use all the differences together, for example dividing the sum of the last eleven by the sum of the first eleven: we obtain about 0.80.

## Predicting the fixed point {#previsione}

With $q$ known, the model allows $T_a$ to be obtained from any two consecutive readings. From the relation $T_{n+1}-qT_n=(1-q)T_a$ we obtain
$$T_a=\frac{T_{n+1}-q\,T_n}{1-q}.$$
With the readings of minutes 11 and 12 and $q=0.80$ we have $T_a=(19.54-0.8\cdot19.75)/0.2=18.70$ degrees. Ludovina confirms the result an hour later: the thermometer settles between 18.69 and 18.71.

Benvenuta asks how much the prediction depends on $q$. With $q=0.79$ we obtain 18.75, with $q=0.81$ about 18.64. An error of one hundredth on $q$ moves the prediction by about five hundredths of a degree, because the formula divides by $1-q$, which is only 0.2. The closer $q$ is to 1, that is the slower the instrument, the more sensitive the prediction becomes to the estimate of the factor.

## The a posteriori estimate {#posteriori}

Soravi proposes a check that is independent of the final value: the a posteriori estimate of contractions,
$$|T_n-T_a|\le\frac q{1-q}|T_n-T_{n-1}|.$$
With $q=0.8$ the factor is 4. At minute 12 the difference is 0.21 degrees, and the estimate guarantees that the reading 19.54 is at most 0.84 degrees away from the temperature of the air. The true distance is precisely 0.84: for an exactly geometric sequence the a posteriori estimate is an equality. Ludovina observes that with this estimate we know, minute by minute, how long to wait: for an error of less than a tenth of a degree a difference between successive readings of less than 0.025 degrees is needed, which with the factor 0.8 arrives after about twenty-two minutes.

## Aitken’s extrapolation {#aitken}

Romualdo Pezzimenti, connected from the central hall, suggests a method that does not require $q$ to be estimated separately. From three consecutive readings $x_0$, $x_1$, $x_2$ of a geometric sequence the limit is obtained with Aitken’s formula,
$$T_a\approx x_2-\frac{(x_2-x_1)^2}{(x_2-x_1)-(x_1-x_0)}.$$
With the readings of minutes 2, 3 and 4 we obtain about 19.14; with those of minutes 5, 6 and 7 about 18.87; with those of minutes 8, 9 and 10 about 18.08; with those of minutes 10, 11 and 12 about 18.66.

Soravi notes that the results jump irregularly. Benvenuta points to the denominator: it is the difference between two differences, and towards the end it is a few hundredths, of the same order as the noise. A second difference of almost equal numbers is even more exposed to cancellation than a first difference. Aitken’s formula is exact for a geometric sequence without noise, and becomes unreliable when the noise weighs on the second differences. The method that uses all the readings to estimate $q$, and then two readings for the limit, is more robust.

Ludovina adds a practical observation on the moment at which to stop. After about twenty-five minutes the differences between successive readings fall to one hundredth, of the same order as the noise of the thermometer, and the a posteriori estimate loses its meaning: a difference due to the noise, multiplied by 4, would give a false guarantee. From that moment on it is best to take the mean of many readings, which reduces the noise, instead of comparing two consecutive readings.

## What remains {#bilancio}

The readings of the thermometer are the orbit of a contraction, and the data allow its factor and its fixed point to be estimated before the orbit reaches it. The factor is read in the ratios between successive differences, the fixed point is obtained from two readings, the a posteriori estimate shows how far there is to go, and the noise of the measurements limits the methods that divide by small differences. The closer the factor is to 1, the more sensitive the prediction is and the longer we have to wait.

## Check questions {#controllo}

::: esercizio The fixed point from two readings [base]
With $q=0.8$, obtain the temperature of the air from the readings of minutes 9 and 10.
>>> soluzione
$T_a=(20.01-0.8\cdot20.35)/0.2=(20.01-16.28)/0.2=18.65$ degrees.
:::

::: esercizio A slower instrument [base]
For a thermometer with $q=0.95$, what factor appears in the a posteriori estimate? What does it mean for the waiting time?
>>> soluzione
$q/(1-q)=19$: a difference of one hundredth between two readings guarantees only an error of less than 0.19 degrees, and we have to wait much longer.
:::

::: esercizio Aitken without noise [medio]
Apply Aitken’s formula to the exact readings 30, 26 and 22.8 of a geometric sequence.
>>> soluzione
The differences are $-4$ and $-3.2$, the second difference $0.8$. The limit is $22.8-\frac{3.2^2}{0.8}=22.8-12.8=10$.
:::

::: esercizio The factor from two differences [base]
Estimate the factor $q$ from the differences of minutes 4 and 5, $-1.25$ and $-1.01$. What air temperature is obtained with this value from the readings of minutes 11 and 12?
>>> soluzione
$q\approx1.01/1.25\approx0.808$. With $q=0.808$ we obtain $T_a=(19.54-0.808\cdot19.75)/0.192\approx18.66$ degrees, four hundredths below the estimate with $q=0.8$.
:::
