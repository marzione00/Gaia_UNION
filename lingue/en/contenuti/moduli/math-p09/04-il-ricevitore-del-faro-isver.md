---
id: m04
titolo: The receiver of the Isver lighthouse
sottotitolo: An analogy between the calculation of a Fourier coefficient and a radio receiver that listens to a single station; the signal multiplied by a reference oscillation and added over time, the other frequencies that cancel, the listening time that fixes the ability to separate neighbouring stations, and the points at which the image stops holding
tipo: analogia
livello: base
minuti: 35
luogo: sito:faro
concetti: discrete Fourier transform; roots of unity and orthogonality; phasors, interference and beats; sampling and aliasing
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, paragraphs “Somme che si cancellano per simmetria”, “Quattro campioni, quattro frequenze” and “Fasi che si accordano e traiettorie che ruotano”; the receiver and the frequencies are invented
---
## A collapsed lighthouse {#faro}

The Isver lighthouse guided the ships of the first expedition towards the place where the colony {{colonia}} would arise. It collapsed when the colony switched on a beacon of its own, and nobody has repaired it since. Radio waves travel at the speed of light, and from the lighthouse to the base, 600 metres away, they take about two millionths of a second. Arduino Tamburrini, the communications technician, brings Gelsomina Rapisarda’s class here with an old receiver recovered from the rubble and connects it to a portable aerial. The signals of the colony’s beacon, of the outposts’ radios, of the weather station and of the rovers pass through the air together. Olindo Ceccarelli asks how the receiver manages to hear a single signal among all the others.

## Multiplying and adding {#ricevitore}

Arduino explains the principle, in a simplified version. The receiver produces inside itself a reference oscillation, at the frequency of the station that one wants to hear. It multiplies the signal of the aerial by this oscillation and adds the products for a certain time. If the signal has a component at the same frequency, the products always have the same sign and the sum grows in proportion to the time. The components at the other frequencies give products that change sign regularly, and their sum oscillates around zero without growing.

Gelsomina recognises in the receiver the calculation of a coefficient of the discrete Fourier transform,
$$X_k=\sum_jx_j\,e^{-2\pi ikj/N}.$$
The samples $x_j$ are the signal of the aerial; the factors $e^{-2\pi ikj/N}$ are the reference oscillation, written with complex numbers; the sum is the accumulation of the products. The cancellation of the other stations is the relation of the roots of unity: the sum $\sum_je^{2\pi imj/N}$ is zero when $N$ does not divide $m$, that is when the frequency of the signal and that of the reference differ by a whole number of turns, other than a multiple of $N$, in the block of samples.

## Why the reference is complex {#fase}

Olindo asks why complex numbers are needed, if the radio uses real signals. Arduino answers with an experiment. If the reference is a cosine and the station transmits a sine of the same frequency, the products are positive for a quarter of a turn and negative for the following quarter, and the sum stays close to zero: the receiver would lose the station merely because of a phase difference. This is why receivers use two references, a cosine and a sine a quarter of a turn apart, and combine the two sums. Gelsomina translates: the two sums are the real part and the imaginary part of the complex coefficient. The modulus of the coefficient says how strong the station is, whatever its phase; the angle gives the phase. Arduino says that the same principle is used in physics laboratories to extract extremely weak signals buried in noise: the instrument, called a lock-in amplifier, multiplies the signal by two references out of phase at the known frequency of the experiment and averages the products for many seconds. The noise, which contains all frequencies, cancels in the mean; the signal, which has precisely the frequency of the reference, accumulates.

## The listening time {#tempo}

Arduino tunes the receiver between two neighbouring stations, one at 100 and one at 101 units of frequency. With a short listening time the receiver hears both, mixed together; with a long listening time it manages to separate them. Gelsomina links the phenomenon to beats: the product of the signal at 101 and the reference at 100 contains a slow oscillation, with the difference of the frequencies, which completes a whole turn only after a time equal to the inverse of that difference. Before that time the sum of the products has had no chance to balance out, and the neighbouring station interferes.

In the discrete transform the same rule is read in the grid of the frequencies. With $N$ samples taken in a time $T$, the frequencies represented are $1/T$ apart: to distinguish two frequencies that differ by a certain amount we have to record for a time at least equal to its inverse. Olindo does the sum: to separate stations a thousandth of a unit apart, a thousand units of listening time are needed.

## Stations in disguise {#travestimento}

Finally Arduino shows a defect of the digital receiver, which samples the signal at regular intervals before processing it. If the samples are taken at a frequency $f_s$, a station at frequency $f$ and one at frequency $f+f_s$ produce exactly the same samples. Without a filter that eliminates in advance the frequencies that are too high, a transmission far away in the spectrum may appear in the receiver as if it were close to the station sought. Gelsomina finds the rule of the coefficients again: in the discrete transform the frequencies $k$ and $k+N$ have the same factors on all the samples, and are indistinguishable.

## Where the image gives way {#limiti}

Gelsomina lists the differences between the receiver and the transform. The first concerns duration. The receiver listens to a continuous signal, and its sum slides along in time, gradually forgetting the past; the transform uses a finite block of samples and treats it as a period that repeats. If the block does not contain a whole number of oscillations, the join between the end and the beginning creates a jump, and the energy of a single frequency is scattered over many coefficients.

The second concerns the number of stations. The receiver calculates a single coefficient at a time, that of the station to which it is tuned. The transform calculates them all together, and the fast algorithm exploits their relations to do so at a much lower cost than that of $N$ separate receivers. The third concerns negative frequencies. For the receiver a station has a single frequency; for the transform a real signal always takes up two conjugate coefficients, at opposite frequencies, because a cosine is the mean of two rotations in contrary directions.

## What remains {#bilancio}

The receiver makes the meaning of a Fourier coefficient concrete: multiplying the signal by a reference oscillation and adding, letting the other frequencies cancel. The image explains why two references out of phase are needed, that is a complex number, why the listening time fixes the ability to separate neighbouring frequencies and why sampling may disguise one frequency as another. The differences, the finite block that repeats, the simultaneous calculation of all the frequencies and the negative frequencies, show what belongs to the transform alone.

## Check questions {#controllo}

::: esercizio The time to separate two stations [base]
Two stations transmit at 1000 and at 1002 cycles per second. For how long, at least, do we have to listen to separate them?
>>> soluzione
The difference is 2 cycles per second, so a time of at least $1/2$ a second is needed.
:::

::: esercizio A reference out of phase [base]
With four samples of the sine, $(0,1,0,-1)$, work out the sum of the products with the reference cosine $(1,0,-1,0)$ and with the reference sine $(0,1,0,-1)$.
>>> soluzione
With the cosine the sum is $0+0+0+0=0$; with the sine it is $0+1+0+1=2$. A single cosine reference would have lost the signal.
:::

::: esercizio A station in disguise [medio]
A receiver samples at 8000 samples per second. Which frequency between 0 and 4000 cycles per second produces the same samples as a transmission at 9000 cycles per second?
>>> soluzione
$9000-8000=1000$ cycles per second: the two frequencies differ by a multiple of the sampling frequency and give the same samples.
:::
