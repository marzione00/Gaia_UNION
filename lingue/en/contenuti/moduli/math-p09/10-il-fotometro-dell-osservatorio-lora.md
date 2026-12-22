---
id: m10
titolo: The photometer of the Lora observatory
sottotitolo: The instrument that measures the light of a variable star, read through frequencies; the periodogram obtained from the discrete transform, the amplitude of a variation from the coefficients, the resolution fixed by the duration of the observations, the highest frequency fixed by the rate, and the phantom peaks produced by nights interrupted by the day
tipo: strumento
livello: applica
minuti: 40
luogo: sito:osservatorio
concetti: discrete Fourier transform; sampling and aliasing; convolution and product of polynomials; reconstruction and Parseval's identity; fast Fourier transform
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, paragraphs “Quattro campioni, quattro frequenze”, “Moltiplicare polinomi attraverso le frequenze”, “Misure regolari e frequenze indistinguibili” and “Dal blocco di dati a un segnale continuo”; the photometer, the star and the measurements are invented
---
## An observatory under the rubble {#osservatorio}

The Lora observatory was built by the first expedition and left when the colony {{colonia}} had an observatory of its own. From here the planet’s year, 201 Earth days, and its distance from the star, 0.67 astronomical units, were measured. The dome has collapsed and the main telescope has been taken to the colony, but Ariberto Scalise, the colony’s astronomer, has mounted on the ruins a small telescope with a photometer, an instrument that measures precisely the quantity of light that arrives from a star. He uses it to follow a variable star, whose luminosity changes by a few per cent with a period of a few hours. Gelsomina Rapisarda brings the class here during the planet’s long night, which lasts almost twenty-four hours.

## The instrument {#fotometro}

The photometer measures the light of the star every two minutes and compares it with that of a nearby constant star, to eliminate the variations due to the atmosphere. A whole night produces about 720 measurements. Ariberto shows the graph: the luminosity oscillates around the mean value with an amplitude of about 2 per cent, and the measurements are scattered around the oscillation by a noise of about 0.5 per cent. Olindo Ceccarelli asks how the period can be measured precisely, when the noise hides the details of the single oscillations.

## The periodogram {#periodogramma}

Ariberto calculates, with the fast algorithm, the discrete transform of the measurements, after subtracting the mean. For every coefficient he plots the square of the modulus as a function of the frequency: the graph is called a periodogram. With $N$ measurements $\Delta t$ apart and a duration $T=N\Delta t$, the coefficient of index $k$ corresponds to the frequency $k/T$. In the periodogram of the night a sharp peak appears at about 0.2 cycles per hour, that is a period of about 5 hours, and the rest is a low, irregular background produced by the noise.

Gelsomina explains why the peak emerges. The noise, which changes at random from one measurement to another, distributes its energy over all the coefficients, while the oscillation concentrates it in two conjugate coefficients. By Parseval’s identity the total energy is conserved, and the same energy, gathered in a few coefficients instead of scattered over hundreds, stands out from the background. The amplitude of the oscillation is obtained from the modulus of the coefficient, $2|X_k|/N$: Ariberto obtains 2.0 per cent.

## How finely frequencies are distinguished {#risoluzione}

With a single night of 24 hours the coefficients are $1/24$ of a cycle per hour apart, about 0.042. The peak at 0.2 cycles per hour is as wide as this distance, and the period is known only with an uncertainty of a few tenths of an hour. Olindo proposes observing for longer. Ariberto confirms: the ability to separate two neighbouring frequencies is fixed by the overall duration of the observations. A star with two oscillations, one at 0.200 and one at 0.210 cycles per hour, would require at least a hundred hours of data to show two distinct peaks, because the difference is a hundredth of a cycle per hour.

The rate of the measurements fixes instead the highest frequency that the instrument can see correctly. With one measurement every two minutes, that is thirty an hour, frequencies up to fifteen cycles per hour are represented faithfully; a faster variation would appear disguised as a slower one. For Ariberto’s star the rate is more than sufficient.

## The phantom peaks {#finestra}

To measure the period more precisely Ariberto joins three nights of observation. Between one night and the next there is the day, almost twenty-four hours in which the star cannot be observed. In the periodogram of the three nights the main peak is narrower, but at its sides minor peaks appear, about 0.021 cycles per hour away from the main one. Olindo asks whether the star has other oscillations.

Gelsomina explains that the minor peaks are produced by the interruptions. The data observed are the signal of the star multiplied by a function that is 1 during the nights and 0 during the days, the window function. The convolution theorem, read in the opposite direction, says that the product in time becomes a convolution in the frequencies: the periodogram observed is the spectrum of the star convolved with the spectrum of the window. The window is repeated every day of the planet, that is every 47.8 hours, and its spectrum has peaks at multiples of $1/47.8\approx0.021$ cycles per hour. Every true peak of the star is therefore accompanied by copies shifted by this quantity. Astronomers on Earth know the same problem well, with copies at a distance of one cycle per Earth day.

Ariberto shows the remedy. We calculate the spectrum of the window, which depends only on the times of the observations and is independent of the star, and we recognise the copies by their position and their relative height. A more effective remedy is to observe the star from two distant places on the planet, so that the night of one covers the day of the other: the window becomes almost continuous and the copies almost disappear.

## The precision of the period {#precisione}

With the three nights, which cover about 120 hours from the beginning of the first to the end of the third, the width of the main peak is about $1/120$ of a cycle per hour. Ariberto explains that the centre of the peak can be located with a precision better than its width, all the more so the more the peak stands out from the background. The period measured is $4.98$ hours, with an uncertainty of about two hundredths of an hour. Olindo works out that, if the period were wrong by two hundredths of an hour, after a hundred oscillations the prediction of the next maximum would be wrong by two hours: to predict in the long term long observations are needed.

## What remains {#bilancio}

The photometer shows how the discrete transform finds a periodic signal hidden in noise. The oscillation concentrates its energy in a few coefficients, and the periodogram makes it visible; the duration of the observations fixes the resolution in frequency, the rate the highest frequency, and the interruptions of the observations produce copies of the peaks that the convolution theorem explains and allows us to recognise.

## Check questions {#controllo}

::: esercizio The amplitude from a coefficient [base]
With 720 measurements, the coefficient of the star’s frequency has modulus 7.2, in per cent of the luminosity. What is the amplitude of the oscillation?
>>> soluzione
$2\cdot7.2/720=0.02$, that is 2 per cent.
:::

::: esercizio The minimum rate [base]
What rate is needed, at least, to see correctly a variation with a period of 10 minutes?
>>> soluzione
The frequency is 6 cycles per hour, so more than 12 measurements an hour are needed, that is an interval of less than 5 minutes between two measurements.
:::

::: esercizio The phantom peaks of an Earth day [medio]
On a planet with a day of 24 hours, at what distance from the main peak do the copies due to the alternation of the nights appear?
>>> soluzione
At multiples of $1/24\approx0.042$ cycles per hour, that is of one cycle per day.
:::
