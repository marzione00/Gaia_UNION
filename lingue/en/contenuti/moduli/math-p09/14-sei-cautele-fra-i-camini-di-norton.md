---
id: m14
titolo: Six cautions among the Norton chimneys
sottotitolo: Six situations in which frequencies promise more than they can keep; the oscillations that remain near a jump, a finite block that scatters energy, a sampling that no calculation can correct, the phases that intensities lose, a diffusion that arrives everywhere in an instant and a medium that mixes frequencies
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:camini
concetti: Fourier series and Gibbs phenomenon; sampling and aliasing; structure factor and phase problem; Gaussian kernel and continuous convolution; Fick's law and conservation balance; decay of the modes in the heat equation
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, paragraphs “Dal blocco di dati a un segnale continuo”, “Misure regolari e frequenze indistinguibili”, “Il flusso di materia e il flusso di calore”, “Conservare la quantità mentre diminuiscono i contrasti” and “La cella elementare, le estinzioni e le fasi mancanti”; the measurements at the chimneys are invented
---
## Gusts among the pinnacles {#camini}

The Norton chimneys are ten pinnacles of soft rock, up to 18 metres high, each protected by a cap of harder rock. Where the cap holds the column stays standing; where it falls, the column wears away quickly and becomes a cone of debris. The sand-laden wind digs mostly at the base, where the grains bounce most often. Arduino Tamburrini has mounted a fast anemometer among the pinnacles, and its recordings are irregular: sudden gusts, sharp drops, vortices that pass by. Gelsomina Rapisarda brings the class of the colony {{colonia}} here for the last examination of the tools of the path. In which situations are frequencies not enough, or deceptive?

## First caution: a jump cannot be summed up {#gibbs}

The speed of the wind, when a gust arrives from behind a pinnacle, rises almost suddenly. Olindo Ceccarelli tries to describe the jump with a sum of a few oscillations, and near the jump the sum oscillates, exceeding the final value. When terms are added the oscillations close in towards the jump, but their highest peak remains: for a square wave the partial sums overshoot the jump by about 9 per cent of its height, whatever the number of terms. It is the Gibbs phenomenon.

Gelsomina distinguishes two statements. For a piecewise regular function, at every fixed point the series converges, to the mean of the two limits at the jumps; but the convergence is not uniform, and the graph of the partial sums does not come close to the graph of the function near a jump. Those who use a few frequencies to represent signals with jumps, such as the compressed telemetry of a probe or an image with sharp outlines, should expect halos and oscillations near the edges.

## Second caution: a block that repeats {#finestra}

The discrete transform treats the block of samples as a period that repeats. When a periodic gust, produced by the regular shedding of vortices behind a pinnacle, completes in the block a number of oscillations that leaves a remainder, the repetition creates a jump between the end and the beginning, and the energy of that single frequency is scattered over many coefficients. The peak widens and a background appears that corresponds to no phenomenon.

Arduino shows the partial remedy: multiplying the block by a window that falls gently to zero at the edges, eliminating the jump. The price is a slightly wider peak: the window reduces the scattering far from the peak and worsens the ability to separate very close frequencies. No window improves both things, because the resolution stays fixed by the duration of the block.

## Third caution: a measurement that no calculation corrects {#aliasing}

The sampling theorem guarantees the exact reconstruction of a signal from its samples if the signal contains no frequencies above a threshold and the samples are taken at more than twice that frequency. Gelsomina stresses the two conditions. The first never holds in the strict sense for a signal that begins and ends, like a real recording: a signal of limited duration always contains, in small measure, arbitrarily high frequencies. The second depends on a choice made before the measurement.

The gusts among the pinnacles contain turbulence on every scale, up to frequencies of hundreds of cycles per second. An anemometer sampled ten times a second, without a filter, brings back that turbulence disguised between zero and five cycles per second, and no later calculation can distinguish it from the true slow variations. The filter has to be placed before the sampling; afterwards, the information is confused for ever.

## Fourth caution: the lost phases {#fasi}

Many instruments measure only the intensity of the frequencies, that is the square of the modulus of the coefficients. The diffractometer of the gypsum crystals is an example, and a human ear too is not very sensitive to phases. Gelsomina recalls that two translated signals have the same intensities, and that the inverse of the intensities gives back only the autocorrelation, the distances between the contributions. There are even different structures, which no translation or reflection carries onto one another, with exactly the same set of distances and so the same intensities.

Gelsomina shows an example with six points on a line, at the positions 0, 1, 2, 6, 8, 11 and at the positions 0, 1, 6, 7, 9, 11. The fifteen distances between the pairs form the same list in both cases, and yet the two arrangements stay different even after being shifted or mirrored. From measurements of the distances alone, or of the intensities alone, the two structures are indistinguishable. More information is needed: chemistry, symmetry, other measurements.

## Fifth caution: a diffusion that is too fast {#velocita}

The Gaussian kernel, which describes a patch that diffuses, is positive everywhere for every positive time. In the model, a drop of dye poured at one point produces in an instant a concentration different from zero even a kilometre away. Gelsomina explains that the concentration at that distance is so small as to have no physical meaning at all, and that the model describes well scales that are large compared with the step of the molecules and times that are long compared with their collisions. Real molecules have a finite speed, and on small scales and short times the random walk describes the phenomenon better than the equation.

Fick’s law, then, has its conditions. In the sand among the pinnacles the wind moves the air in the pores, and transport by the current may far exceed diffusion; if the diffusivity changes from one point to another, the correct term is $(D\,c_x)_x$, which does not reduce to $D\,c_{xx}$. Using the simple equation outside its hypotheses produces times that are wrong even by orders of magnitude.

## Sixth caution: frequencies that mix {#linearita}

Decomposition into frequencies works so well for the heat equation because the equation is linear: the sum of two solutions is a solution, and every frequency evolves on its own account. If the diffusivity depends on the temperature, as happens in many dry soils, the equation is no longer linear, and two oscillations present together generate others, at sum and difference frequencies. The same happens in the turbulent wind among the pinnacles, where large vortices break up into smaller vortices: energy passes from one frequency to another, and the spectrum describes the result without every frequency having an independent history.

## What remains {#bilancio}

The six cautions show what to check before relying on frequencies: whether the signal has jumps, whether the block contains whole periods, whether the sampling was done with a suitable filter, whether the phases were measured, whether the scales are those in which the diffusion model holds, whether the phenomenon is linear. In every case frequencies remain a powerful tool; their limits say where windows, filters, additional information or different models are needed.

## Check questions {#controllo}

::: esercizio The overshoot of a jump [base]
A recording jumps from 2 to 8 metres per second. To what value, roughly, do the Fourier partial sums arrive near the jump?
>>> soluzione
The jump is 6 metres per second; 9 per cent is about 0.54, and the partial sums arrive at about 8.5 metres per second.
:::

::: esercizio An anemometer that is too slow [base]
An anemometer samples 10 times a second without a filter. At what frequency does turbulence at 23 cycles per second appear?
>>> soluzione
$23-20=3$ cycles per second.
:::

::: esercizio The distances of two structures [medio]
The arrangements $\{0,1,4,6\}$ and $\{0,2,5,6\}$ have the same distances between pairs. Why are they not an example of indistinguishable structures in the sense of the text?
>>> soluzione
The distances are $1,2,3,4,5,6$ in both cases, but the second arrangement is obtained from the first by mirroring it: $6-0=6$, $6-1=5$, $6-4=2$, $6-6=0$. Mirroring and translation leave the intensities unchanged, so this pair shows only an ambiguity already known.
:::
