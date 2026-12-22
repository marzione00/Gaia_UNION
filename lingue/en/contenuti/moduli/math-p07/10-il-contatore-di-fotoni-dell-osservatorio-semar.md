---
id: m10
titolo: The photon counter of the Semar observatory
sottotitolo: An instrument that counts the single photons of a faint star, read with probability; the counts as sums of many independent trials, the standard deviation equal to the square root of the mean, the gain in adding many exposures, the background of the sky that adds noise and the decision about a sudden increase in light
tipo: strumento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: variance and independence; law of large numbers; central limit theorem; Chebyshev's inequality
fonti: Matematica di base, course book, advanced topic P07 “Probabilità, informazione e fenomeni collettivi”, paragraphs “Valore atteso e varianza come medie del modello”, “Una disuguaglianza che controlla le frequenze” and “La curva normale emerge dopo un cambio di scala”; the instrument, the star and the counts are invented
---
## A collapsed dome {#osservatorio}

The Semar observatory was built by the first expedition and left when the colony {{colonia}} had an observatory of its own. From here the planet’s year, 1296 Earth days, and its distance from the star, 2.64 astronomical units, were measured; Zelinda Rocchetti checks with Kepler’s third law that the two measurements indicate a star of about one and a half times the mass of the Sun, consistent with its yellowish white colour. The dome has collapsed and the main telescope has been taken to the colony, but on a pillar there is still a small telescope with a photon counter, which Feliciano Zambelli has put back into operation for the exercises. Speranza Cavalcanti brings the class here during the night, which with a day of {{dayH|1}} hours leaves many hours of observation.

## How the instrument works {#strumento}

The counter does not form an image. Behind the telescope a sensor records every photon that strikes it with a small electrical pulse, and a circuit counts the pulses in set intervals of time. Feliciano points the instrument at a faint star, and the display shows numbers that change every second: 9, 12, 7, 10, 14, 8. Zelinda asks why the star, which shines steadily, gives such irregular counts.

Speranza explains that photons arrive independently of one another. Divide a second into a thousand very short intervals: in each the sensor receives a photon with a small probability $p$, and almost never two. The count of a second is then the sum of a thousand independent trials, with mean $1000p$ and variance $1000p(1-p)$. With small $p$ the variance is practically equal to the mean. If the mean count is 10, the standard deviation is about $\sqrt{10}\approx3.2$, and oscillations between 7 and 13 are normal. It is a property of light, and no perfect instrument could eliminate it.

## The noise of the square root {#radice}

A long series of measurements shows that, in the direction of the star, the counter records on average 10 photons per second; pointed at a nearby stretch of sky, without visible stars, it records 6. The difference, 4 photons per second, is the contribution of the star; the 6 background photons come from the diffuse light of the sky and from the spontaneous pulses of the sensor.

In an exposure of $t$ seconds the count on the star has mean $10t$ and standard deviation $\sqrt{10t}$. The signal of the star grows like $t$, the noise like $\sqrt t$, and their ratio grows like $\sqrt t$. With one second the signal, 4 photons, is just larger than the noise, about 3.2. For a ratio of 10 about a minute of exposure is needed, for a ratio of 100 almost two hours. Zelinda recognises the law of large numbers: the frequency of the photons per second settles, while the total number of photons oscillates more and more in absolute value.

## Adding many exposures {#somma}

Feliciano prefers short exposures, because a passing dust cloud or a vibration then spoils only a few seconds. He then adds a hundred exposures of one second. The exposures are independent, so the means are added, 1000 photons, and the variances are added too, $100\cdot10=1000$, with a standard deviation of about 32. The result is identical to that of a single exposure of a hundred seconds. Speranza points out that the sum of the standard deviations, 320, would be wrong: the oscillations of the single exposures partly compensate one another, and independence is precisely what allows the variances to be added.

For exposures that were not independent, for example if the sensor heated up and counted more for several seconds in a row, the variance of the sum would contain positive covariance terms, and a hundred exposures would give less precision than the simple calculation promises.

## The background of the sky {#fondo}

The contribution of the star is obtained by subtracting the background, and the background too has to be measured. If Feliciano devotes a hundred seconds to the star and another hundred to the nearby sky, the difference has mean $1000-600=400$ photons and variance $1000+600=1600$, because the variances of independent measurements are added even when the measurements are subtracted. The standard deviation is 40, and the ratio of signal to noise is 10. Zelinda observes that measuring the background for the same time as the star costs precision: with a background known exactly, the same hundred seconds would give a ratio of about 12.6. Speranza suggests a compromise used by astronomers: measuring the background for a long time, once for the whole night, and reusing it for many short exposures.

## A sudden increase {#lampo}

In the middle of the night an exposure of ten seconds records 135 photons, against the 100 expected. Is it an increase in the light of the star or a random oscillation? The standard deviation expected is 10, and the excess is 3.5 standard deviations. Chebyshev’s inequality guarantees that a deviation of at least 3.5 standard deviations, in either of the two directions, has a probability of at most $1/3.5^2\approx0.08$. With a hundred photons expected the normal curve describes the count well, and the probability of such a large excess falls to about two in ten thousand.

Feliciano recalls, however, that in one night thousands of exposures are recorded. Out of five thousand exposures, about one excess of that size is expected by pure chance. Speranza proposes a rule: consider an increase real only if it is repeated in the following exposures. The next three exposures give 98, 104 and 101 photons, and the class files the event as a fluctuation.

## What remains {#bilancio}

The photon counter makes visible almost all the concepts of the first part of the path. Every count is a sum of many independent trials, with variance close to the mean; adding independent exposures adds means and variances; the ratio of signal to noise grows like the square root of the time; Chebyshev’s inequality and the normal curve estimate how surprising a count is, and the number of exposures decides how many surprises should be expected.

## Check questions {#controllo}

::: esercizio The standard deviation of a count [base]
In an exposure 400 photons are expected. What is the standard deviation of the count? What fraction of the mean does it represent?
>>> soluzione
$\sqrt{400}=20$, that is 5 per cent of the mean.
:::

::: esercizio How long for a ratio of 20 [base]
With 10 photons per second from the direction of the star, 4 of them from the star, and a background known exactly, how long must the exposure last for a signal-to-noise ratio of 20?
>>> soluzione
We need $4t/\sqrt{10t}=20$, that is $\sqrt t=5\sqrt{10}$ and $t=250$ seconds.
:::

::: esercizio The background measured for longer [medio]
Feliciano measures the star for 100 seconds and the background for 900 seconds, then brings the background back to 100 seconds by dividing by 9. What signal-to-noise ratio does he obtain?
>>> soluzione
The background measured has variance 5400; divided by 9, the variance becomes $5400/81\approx66.7$. The difference has variance $1000+66.7\approx1067$, standard deviation about 32.7, and ratio $400/32.7\approx12.2$.
:::
