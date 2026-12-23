---
id: m01
titolo: The thermometer on the roof of the control centre
sottotitolo: An introductory chapter on the frequencies of a sequence of samples, starting from eight temperature readings in a very long day; the roots of unity and their sums, the orthogonality of oscillations, the discrete Fourier transform with its inverse, Parseval’s identity, the effect of a translation and of a mean on the coefficients
tipo: capitolo
livello: base
minuti: 50
luogo: colonia
concetti: roots of unity and orthogonality; discrete Fourier transform; reconstruction and Parseval's identity; translations, phases and filters
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, paragraphs “Somme che si cancellano per simmetria”, “Quattro campioni, quattro frequenze” and “La stessa energia in coordinate diverse”; the thermometer readings are invented
---
## Eight readings in a day {#letture}

On the roof of the control centre of the colony {{colonia}} a thermometer records the temperature of the air. The planet’s day lasts almost 48 hours, and Arduino Tamburrini, the technician who looks after the measuring instruments, has set the recorder to save eight readings a day, one about every six hours. Gelsomina Rapisarda takes the class onto the roof and shows the readings of one day, in degrees, starting from noon:
$$76;\ 67.1;\ 50;\ 38.9;\ 36;\ 38.9;\ 50;\ 67.1.$$
The temperature falls from the heat of noon to the cold of night and rises again. In so long a day the ground stays in the sun for almost twenty-four hours in a row, and at night it has time to give up a large part of the heat accumulated: the range between the maximum and the minimum is more than forty degrees, much more than in a desert on Earth. The thin air, which holds little heat, accentuates the contrast. Olindo Ceccarelli, a student, observes that the values are symmetrical about the midnight reading and asks whether they can be described with a few oscillations, instead of with eight separate numbers. Gelsomina proposes treating the eight readings as the coordinates of a vector in a space with eight dimensions, and changing coordinates.

## Roots that balance one another {#radici}

The new system of coordinates is built with complex numbers. Let $\zeta=e^{2\pi i/N}$ be the number of modulus 1 that forms an angle of one $N$-th of a turn with the real axis. Its powers $1,\zeta,\dots,\zeta^{N-1}$ are the $N$-th roots of unity, arranged like the vertices of a regular polygon. Their sum is zero: by the formula for the geometric sum,
$$1+\zeta+\dots+\zeta^{N-1}=\frac{1-\zeta^N}{1-\zeta}=0,$$
because $\zeta^N=1$ and $\zeta\ne1$. With $N=4$ the roots are $1$, $i$, $-1$, $-i$, and they balance in pairs.

Gelsomina generalises: for an integer $m$,
$$\sum_{j=0}^{N-1}e^{2\pi imj/N}=\begin{cases}N&\text{if }N\text{ divides }m,\\0&\text{otherwise}.\end{cases}$$
If $N$ divides $m$ every term is 1; otherwise the ratio of the progression is different from 1, and the sum vanishes. Olindo tries with $N=4$: the fourth powers of $1$, $i$, $-1$, $-i$ are all 1, and the sum is 4; the squares are $1$, $-1$, $1$, $-1$, and the sum is zero.

Orthogonality follows from this relation. Let $u_k$ be the sequence $u_k(j)=e^{2\pi ikj/N}$, an oscillation that completes $k$ turns in $N$ samples. The product of $u_k$ with the conjugate of $u_h$, summed over the samples, is $\sum_je^{2\pi i(k-h)j/N}$: it is $N$ when $k=h$ and zero in the other cases, for $k$ and $h$ between 0 and $N-1$. The $N$ oscillations are therefore $N$ perpendicular directions in the space of sequences of $N$ numbers, and every sequence can be decomposed along them.

## The discrete Fourier transform {#dft}

The component of a sequence $x_0,\dots,x_{N-1}$ along the oscillation of $k$ turns is measured with the coefficient
$$X_k=\sum_{j=0}^{N-1}x_j\,e^{-2\pi ikj/N},\qquad k=0,\dots,N-1.$$
The sequence of the coefficients is called the discrete Fourier transform. The minus sign in the exponent and the absence of the factor $1/N$ are conventions, which the path always keeps. The complex factors rotate the contributions of the samples: those that oscillate with $k$ turns line up and add, those with other frequencies cancel.

Gelsomina begins with a small case, four samples $x=(1,0,-1,0)$. The coefficient $X_0$ is the sum of the data, zero. For $k=1$ the factors are $1$, $-i$, $-1$, $i$, and $X_1=1\cdot1+(-1)(-1)=2$. For $k=2$ the factors are $1$, $-1$, $1$, $-1$, and $X_2=0$. Finally $X_3=2$. The two non-zero coefficients correspond to two opposite rotations which, added together, form a cosine: in a block of four samples the frequency 3 coincides with the frequency $-1$.

## The frequencies of the day {#giornata}

Arduino calculates the transform of the eight temperatures with the colony’s computer. The coefficient $X_0$ is 424, the sum of the readings: divided by 8 it gives the mean temperature of the day, 53 degrees. The coefficients $X_1$ and $X_7$ are both 80, the coefficients $X_2$ and $X_6$ are both 12, and all the others are zero, apart from the rounding of the readings. Gelsomina interprets the result: the pair $X_1$, $X_7$ describes an oscillation of one turn a day with amplitude $2\cdot80/8=20$ degrees, the pair $X_2$, $X_6$ an oscillation of two turns a day with amplitude $2\cdot12/8=3$ degrees. The readings are therefore
$$x_j=53+20\cos\frac{2\pi j}8+3\cos\frac{4\pi j}8.$$

Olindo notes that the coefficients come in equal pairs. Gelsomina explains the reason: when the data are real, taking the conjugate of the definition we find that $X_{N-k}$ is the conjugate of $X_k$. The coefficient $X_0$ is real, and so is $X_{N/2}$ when $N$ is even; the others form conjugate pairs, because a cosine is the mean of two exponentials that rotate in opposite directions. A cosine always takes up two opposite frequencies.

## Returning to the samples {#inversa}

The coefficients contain all the information of the samples, which are reconstructed with
$$x_j=\frac1N\sum_{k=0}^{N-1}X_k\,e^{2\pi ikj/N}.$$
To prove it we substitute the definition of the coefficients and exchange the two finite sums: the sum over the frequencies is $N$ when the two indices of the samples coincide and zero otherwise, by the relation of the roots of unity, and exactly $x_j$ is left. For $x=(1,0,-1,0)$ the formula gives back $\cos(\pi j/2)$. Gelsomina warns that infinitely many other curves pass through the same four points: the transform decomposes the samples and is silent about what happens between one sample and the next.

Olindo asks which is the fastest oscillation that eight readings a day can describe. Gelsomina shows that the frequency of four turns a day corresponds to readings that change sign at every sample, and that a frequency of seven turns a day produces at the eight reading times the same values as a frequency of one turn, travelled backwards. With eight samples, frequencies that differ by eight turns a day are indistinguishable. A rapid change in temperature, such as the passage of a dust cloud that lasts an hour, therefore escapes the recorder altogether, or appears disguised as a slow oscillation. Arduino adds that for this reason the recorder also keeps one reading a minute, which is used when the details are needed.

## The same energy in different coordinates {#parseval}

The sum of the squares of the moduli of the samples is called the energy of the sequence, by analogy with the applications in which the square of an amplitude is proportional to a physical energy. With the normalisation chosen Parseval’s identity holds,
$$\sum_{j=0}^{N-1}|x_j|^2=\frac1N\sum_{k=0}^{N-1}|X_k|^2.$$
For $x=(1,0,-1,0)$ the energy is 2, and the sum of the squares of the coefficients, $4+4=8$, divided by 4 gives 2 again. For the temperatures of the day the sum of the squares of the coefficients is $424^2+2\cdot80^2+2\cdot12^2=192{,}864$, which divided by 8 gives 24,108, the sum of the squares of the temperatures given by the model; with the readings rounded to a tenth we obtain 24,103, and the small difference comes from the rounding. Gelsomina points out that almost all the energy is in the coefficient $X_0$, that is in the mean: to study the oscillations it is best to subtract the mean first, and then the remaining energy, $2\cdot80^2+2\cdot12^2$ divided by 8, that is 1636, is divided between the oscillation of one turn, with 1600, and that of two turns, with 36.

Arduino uses the identity to compress the data. If only the largest coefficients are kept and the others are set to zero, the energy of the error made is exactly $1/N$ times the sum of the squares of the coefficients eliminated. Eliminating the pair $X_2$, $X_6$, the error has energy $2\cdot144/8=36$, that is a typical deviation of about 2 degrees per reading. Whole pairs, however, must be eliminated: if only one of the two conjugate coefficients is removed, the reconstructed sequence becomes complex.

## Translations and means {#filtri}

Olindo asks what happens if the recorder begins the day six hours later. The samples are the same, shifted by one place in a circular way: $y_j=x_{j-1}$. Substituting in the definition we find $Y_k=e^{-2\pi ik/N}X_k$. The shift changes the phases of the coefficients and keeps their moduli, and so the energy too. Two signals shifted in time have the same moduli of the frequencies: to reconstruct the samples the phases are needed as well.

The following day the maximum arrives six hours after noon, and the readings become $67.1;\ 76;\ 67.1;\ 50;\ 38.9;\ 36;\ 38.9;\ 50$. The coefficient $X_1$ still has modulus 80, but its angle has gone from zero to $-45$ degrees, that is to minus an eighth of a turn. In this way Arduino reads the time of the maximum without looking at the readings one by one: the angle of the coefficient of one turn a day, divided by a whole turn and multiplied by the length of the day, gives the delay of the maximum, here about six hours.

Finally Gelsomina considers the mean of two consecutive readings, $y_j=(x_j+x_{j-1})/2$, which Arduino uses to smooth the noise. From the shift rule it follows that
$$Y_k=e^{-\pi ik/N}\cos\frac{\pi k}N\,X_k.$$
Every frequency is multiplied by a factor of its own. The constant component is left unchanged; with eight samples, the oscillation of one turn a day is reduced to about 92 per cent, that of two turns to about 71 per cent, and that of four turns, which alternates signs from one reading to the next, disappears altogether. A mean is a filter, and the transform says which frequencies it attenuates.

## Check questions {#controllo}

::: esercizio The sum of the sixth roots [base]
Work out the sum $\sum_{j=0}^5e^{2\pi imj/6}$ for $m=3$ and for $m=12$.
>>> soluzione
For $m=3$ every term is $(-1)^j$, and the six terms balance: the sum is zero. For $m=12$ the number 6 divides 12, every term is 1 and the sum is 6.
:::

::: esercizio A transform of four samples [base]
Work out the discrete Fourier transform of $x=(1,1,1,1)$ and of $x=(1,-1,1,-1)$.
>>> soluzione
For $(1,1,1,1)$: $X_0=4$ and the other coefficients are zero. For $(1,-1,1,-1)$: the factors of $k=2$ are $1,-1,1,-1$, so $X_2=4$ and the others are zero.
:::

::: esercizio Parseval on an example [medio]
For $x=(2,0,0,0)$, work out the transform and check Parseval’s identity.
>>> soluzione
Every coefficient is $2$, because only the first sample is different from zero. The energy of the samples is 4; the sum of the squares of the coefficients is 16, which divided by 4 gives 4.
:::

::: esercizio The mean on four samples [medio]
Apply the mean $y_j=(x_j+x_{j-1})/2$, with circular indices, to the block $(2,0,0,2)$, and check that the sum of the samples does not change.
>>> soluzione
$y_0=(2+2)/2=2$, $y_1=(0+2)/2=1$, $y_2=0$, $y_3=(2+0)/2=1$: the block becomes $(2,1,0,1)$. The sum is still 4, because the coefficient $X_0$ does not change.
:::
