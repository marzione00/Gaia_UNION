---
id: m17
titolo: The words of frequencies
sottotitolo: A reasoned glossary of the terms met in the modules of the planet, from the roots of unity to the phase problem, with the meaning of every term, an example taken from the places visited and the most frequent misunderstanding
tipo: glossario
livello: base
minuti: 25
luogo: base
concetti: roots of unity and orthogonality; discrete Fourier transform; reconstruction and Parseval's identity; translations, phases and filters; fast Fourier transform; convolution and product of polynomials; phasors, interference and beats; complex exponential and harmonic oscillator; Fourier series and Gibbs phenomenon; sampling and aliasing; random walk and diffusion; Fick's law and conservation balance; decay of the modes in the heat equation; Gaussian kernel and continuous convolution; explicit scheme and stability condition; Bragg's law; reciprocal lattice and geometric sums; structure factor and phase problem
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, paragraphs from “Somme che si cancellano per simmetria” to “La cella elementare, le estinzioni e le fasi mancanti”
---
Throughout the path Olindo Ceccarelli kept a list of the terms that had given him trouble, noting beside each the example that had cleared it up for him. Gelsomina Rapisarda suggested that he turn the list into thirty entries for the school of the colony {{colonia}}, each with the definition, an example taken from the planet and the misunderstanding to guard against.

## How the entries are ordered {#ordine}

The first group gathers the terms that make of a sequence of samples a vector to be decomposed along oscillations; the second, the operations that are read better in the frequencies; the third, continuous oscillations and series. The fourth group concerns sampling and diffusion, the fifth heat and crystals. The entries of each group rest on those of the groups that precede it, so that reading them in order does not require jumping ahead.

## Oscillations as coordinates {#coordinate}

**Root of unity.** A complex number $\zeta$ with $\zeta^N=1$; the $N$ roots are the vertices of a regular polygon on the unit circle. Their sum is zero, and the sum of their $m$-th powers is $N$ or zero according to whether $N$ divides $m$. The zero sum depends on the balance of the vertices, and also holds for odd $N$, when the roots do not balance in pairs.

**Orthogonality.** The property by which the sequences $e^{2\pi ikj/N}$, with different $k$ between 0 and $N-1$, have zero product when one of the two is conjugated. The oscillations are perpendicular directions in the space of sequences. Without the conjugation the product of two equal oscillations would in general be different from $N$.

**Discrete Fourier transform.** The sequence of the coefficients $X_k=\sum_jx_je^{-2\pi ikj/N}$, which measure the components of a sequence along the oscillations. The eight temperatures of the roof of the control centre give non-zero coefficients only for the mean, for one turn a day and for two turns. The conventions on the sign and on the factor $1/N$ change from one text to another.

**Inversion formula.** The formula $x_j=\frac1N\sum_kX_ke^{2\pi ikj/N}$, which exactly reconstructs the samples from the coefficients. It is an identity between finite sums, valid for every sequence. It reconstructs the samples and is silent about the values of the phenomenon between one sample and the next.

**Parseval’s identity.** The equality between the energy of the samples and that of the coefficients, $\sum|x_j|^2=\frac1N\sum|X_k|^2$ with the convention of the path. It measures the error of a compression: the energy lost is $1/N$ times the sum of the squares of the discarded coefficients. Forgetting the factor $1/N$ makes one believe in a calculation error that is not there.

**Conjugate pair.** The coefficients $X_k$ and $X_{N-k}$ of a real sequence, each the conjugate of the other. A cosine always takes up two opposite frequencies. Discarding only one of the two coefficients makes the reconstructed sequence complex.

## Operations on frequencies {#operazioni}

**Circular translation.** The shift of the samples by $m$ places, with the last ones coming back in at the beginning; it multiplies the coefficient $X_k$ by $e^{-2\pi ikm/N}$. It changes the phases and leaves the moduli unchanged, like the recorder of the Raora station switched on a few hours later. This is why the moduli alone are not enough to reconstruct a sequence.

**Filter.** An operation on the samples that multiplies every frequency by a factor of its own. The mean of two consecutive samples keeps the constant, attenuates the middle frequencies and cancels the alternation. An analogue filter, in front of the recorder, is the only way of eliminating frequencies that are too high before they disguise themselves.

**Fast Fourier transform.** The algorithm that calculates the discrete transform by repeatedly dividing the even samples from the odd ones, with a number of operations proportional to $N\log_2N$ instead of $N^2$. It produces the same coefficients as the direct calculation: only the organisation of the operations changes.

**Circular convolution.** The sequence $c_j=\sum_ra_rb_{(j-r)\bmod N}$, whose transform is the product of the transforms. It allows polynomials to be multiplied with the fast algorithm. The indices that exceed $N-1$ return to the beginning, and mix coefficients of different degree.

**Zero padding.** The addition of zeros to a sequence to lengthen it up to a chosen length. It serves to make circular convolution coincide with the ordinary one, when the length exceeds the sum of the degrees of the polynomials. Lengthening a recording with zeros does not improve the resolution of the frequencies, which depends on the duration of the measurement.

**Periodogram.** The graph of the squares of the moduli of the coefficients as a function of the frequency. In the photometer of the Lora observatory it brings out of the noise the period of almost five hours of a variable star. The secondary peaks may be copies produced by the interruptions of the observations.

## Continuous oscillations {#continue}

**Phasor.** The complex number $Ae^{i\varphi}$ that carries the amplitude and phase of an oscillation $A\cos(\omega t+\varphi)$. Oscillations with the same angular frequency are added by adding the phasors, and the amplitude of the sum depends on the phase difference. Two strong contributions may cancel if they are in opposite phase.

**Beats.** The fast oscillation modulated by a slow factor that results from the sum of two oscillations with nearby frequencies. The slow factor has half the difference as its frequency, and the intensity pulses with the whole difference. It explains why two neighbouring stations are separated only with a sufficiently long listening time.

**Harmonic oscillator.** A system that obeys $x''+\omega^2x=0$, whose solution is a combination of cosine and sine of angular frequency $\omega$. It is the projection of a point that rotates with the exponential $e^{i\omega t}$. The period depends only on $\omega$ and is the same for every amplitude.

**Fourier series.** The representation of a periodic function as an infinite sum of oscillations, with coefficients calculated from an integral. For piecewise regular functions it converges at every point to the mean of the right and left limits. The formula for the coefficients by itself does not guarantee convergence.

**Gibbs phenomenon.** The overshoot by about 9 per cent of the height of a jump by the partial sums of a Fourier series. It closes in towards the jump as terms are added, but does not disappear. It appears as a halo near the outlines of compressed images and in the compressed telemetry of the Moca probe.

**Penetration depth.** The depth $\delta=\sqrt{\alpha P/\pi}$ at which the amplitude of an oscillation of period $P$ is reduced by a factor $e$ in a medium with diffusivity $\alpha$. For the planet’s day, in the ground of the Ossa crater, it is a few centimetres. It grows with the square root of the period: the year penetrates ten times as deep as the day.

## Sampling and diffusion {#campionamento}

**Sampling frequency.** The number of measurements per unit of time. It represents faithfully only the frequencies below half of itself. The ability to separate neighbouring frequencies depends instead on the duration of the recording.

**Aliasing.** The confusion between frequencies that differ by a multiple of the sampling frequency, which give the same samples. In the Vaora mine a defect at 130 cycles per second, sampled at 100, appeared at the frequency of the motor. After the measurement no calculation can separate the confused frequencies.

**Window function.** The function that multiplies a signal to limit it to an interval of observation, or to soften its edges. Its spectrum, convolved with that of the signal, scatters the energy and creates copies of the peaks. A gentle window reduces the scattering far from the peak and widens it.

**Random walk.** The sequence of independent steps to the right or to the left, whose variance grows in proportion to the number of steps. In the limit of small and frequent steps it leads to the diffusion equation. The typical displacement grows like the square root of the time: doubling it requires four times the time.

**Fick’s law.** The relation $J=-D\,c_x$, which links the flux of a substance to the gradient of the concentration. Together with the conservation balance it gives the diffusion equation. It is a law of the material, valid under certain conditions, distinct from conservation.

**Stability condition.** For the explicit scheme of diffusion, the requirement $r=D\Delta t/(\Delta x)^2\le\frac12$, which guarantees that no frequency of the grid is amplified. Reducing the space step forces the time step to be reduced with the square. An unstable simulation is not a fault of the computer.

## Heat and crystals {#cristalli}

**Decay mode.** A solution of the heat equation of the form $e^{-D\kappa^2t}$ for a spatial oscillation of frequency $\kappa$. Doubling the frequency makes the rate of decay four times as large: fine details disappear first, as in the beds of the Pamar greenhouses. The boundary conditions decide which modes are allowed.

**Gaussian kernel.** The function $(4\pi Dt)^{-1/2}e^{-x^2/(4Dt)}$, which describes a quantity concentrated at one point that diffuses along the line. It has area 1, variance $2Dt$ and a height that decreases like $1/\sqrt t$. It is positive everywhere, a property of the model foreign to real molecules, which have finite speed.

**Bragg’s law.** The condition $2d\sin\theta=n\lambda$ for the agreement of the phases of the rays scattered by planes a distance $d$ apart. On the gypsum of the Lervel crystals it gives planes about 0.76 nanometres apart. The angle $\theta$ is measured with respect to the planes; the instrument records $2\theta$.

**Reciprocal lattice.** The set of the vectors $G$ for which $e^{-iG\cdot R}=1$ for every translation $R$ of the lattice. A large real distance corresponds to a small reciprocal distance. The spots of the transform of the ripples of the Lerbe barchans fall on the points of a reciprocal lattice in one dimension.

**Structure factor.** The amplitude scattered by a cell, $F=\sum_sf_se^{-iq\cdot r_s}$, which depends on the positions and on the types of the atoms in the cell. Two equal centres half a cell apart extinguish the odd reflections. An absent reflection may depend on the composition of the cell, as well as on the lattice.

**Phase problem.** The loss of the phase of the coefficients when only the intensities are measured. The inverse of the intensities gives back the autocorrelation, which contains the distances between the contributions and ignores their positions. There are different structures with the same distances, and so the same intensities.

## To check the entries {#verifica}

::: esercizio A missing pair [base]
A real sequence of four samples has coefficients $(0,2,0,2)$. What is obtained by reconstructing after setting only $X_3$ to zero? Which entry explains the result?
>>> soluzione
The reconstruction gives $x_j=\frac14\cdot2\,i^j=\frac12i^j$, that is $(\frac12,\frac i2,-\frac12,-\frac i2)$, a complex sequence. The entry on the conjugate pair: the two coefficients have to be kept or discarded together.
:::

::: esercizio Four times the time [base]
A patch of dye has a standard deviation of 3 millimetres after 20 minutes, starting from a point. After how long will it reach 6 millimetres? Which entry is needed?
>>> soluzione
The entry on the random walk: the variance grows in proportion to the time. To double the standard deviation a time four times as long is needed, 80 minutes.
:::
