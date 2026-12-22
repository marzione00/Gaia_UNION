---
id: m18
titolo: Problems
sottotitolo: Fifteen problems on three levels, from a transform of four samples to a fast calculation counted out, by way of sums of roots, a frequency in disguise, a Bragg angle, a patch that widens, a filter, a product of polynomials, two phasors, a bar that cools, a numerical step, two bars compared, three centres in a cell, an autocorrelation and a heat wave in the ground
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: roots of unity and orthogonality; discrete Fourier transform; reconstruction and Parseval's identity; translations, phases and filters; fast Fourier transform; convolution and product of polynomials; phasors, interference and beats; sampling and aliasing; random walk and diffusion; decay of the modes in the heat equation; explicit scheme and stability condition; Bragg's law; structure factor and phase problem
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, problems AV-P09.01 and AV-P09.03; original problems written for this planet
---
## The data {#dati}

Some problems take up situations met in the colony {{colonia}} and at the nearby sites: the readings of a thermometer, the vibrations of a machine in a mine, diffusion in the beds of the greenhouses, the gypsum crystals, the temperatures of the ground. The others are abstract problems. The discrete transform is $X_k=\sum_jx_je^{-2\pi ikj/N}$, without a factor in front, and the inverse carries the factor $1/N$. The wavelengths of the X-rays are in nanometres, the diffusivities in square metres per second.

## How to check a result {#verifica}

A transform is checked with Parseval’s identity and, for real data, with the symmetry of the conjugate coefficients; the coefficient $X_0$ must be the sum of the samples. A frequency in disguise is checked by verifying that it differs from the true one by a multiple of the sampling frequency. A Bragg angle is checked by recalling that the instrument measures $2\theta$, and that $n\lambda$ cannot exceed $2d$. A solution of the heat equation is checked by substituting it into the equation and into the boundary conditions. A product of polynomials obtained with circular convolution is checked by expanding the product by hand.

The problems of the basic level ask you to use a single definition or formula. The intermediate level combines two steps, for example a transform and a filter. The advanced level asks you to compare different situations, to choose the model and to discuss what happens as the data vary. Gelsomina Rapisarda’s advice is always to work out a small case by hand, with four samples, before trusting a result from the computer.

## Basic level {#base}

::: esercizio A transform of four samples [base]
Work out the discrete transform of $x=(2,0,-2,0)$ and check Parseval’s identity.
>>> soluzione
$X_0=0$, $X_1=2+(-2)(-1)=4$, $X_2=2-2=0$, $X_3=4$. The energy of the samples is 8; that of the coefficients is $(16+16)/4=8$.
:::

::: esercizio Sums of eighth roots [base]
Work out $\sum_{j=0}^7e^{2\pi imj/8}$ for $m=3$ and for $m=16$.
>>> soluzione
For $m=3$ the number 8 does not divide 3 and the sum is zero. For $m=16$ every term is 1 and the sum is 8.
:::

::: esercizio A frequency in disguise [base]
A vibration at 70 cycles per second is sampled 50 times a second. At what frequency between 0 and 25 does it appear?
>>> soluzione
$70-50=20$ cycles per second, already between 0 and 25.
:::

::: esercizio A Bragg angle [base]
With X-rays of wavelength 0.154 nanometres and planes 0.250 nanometres apart, at what angle $2\theta$ does the first order appear?
>>> soluzione
$\sin\theta=0.154/0.500=0.308$, so $\theta\approx17.9$ degrees and $2\theta\approx35.9$ degrees.
:::

::: esercizio A patch after a thousand seconds [base]
A substance concentrated at one point diffuses with $D=10^{-9}$. What standard deviation does the distribution have after 1000 seconds?
>>> soluzione
The variance is $2Dt=2\cdot10^{-6}$ square metres, and the standard deviation about $1.4$ millimetres.
:::

## Intermediate level {#medio}

::: esercizio A filter recognised by its frequencies [medio]
For periodic sequences of length 4, let $y_j=(x_{j-1}+2x_j+x_{j+1})/4$. Find the factor that multiplies every coefficient and apply the filter to $x=(1,0,-1,0)$. Check Parseval for the result.
>>> soluzione
The two shifts multiply $X_k$ by $e^{\mp2\pi ik/4}$, and the factor is $(2+2\cos(\pi k/2))/4=\cos^2(\pi k/4)$, with values $1,\frac12,0,\frac12$. Since $X=(0,2,0,2)$, we have $Y=(0,1,0,1)$ and $y=(\frac12,0,-\frac12,0)$. The energy of the samples is $\frac12$, that of the coefficients $2/4=\frac12$.
:::

::: esercizio A product of polynomials [medio]
Work out the product of $1+x+x^2$ and $2-x$ with a circular convolution of length 4, and check the result by expanding.
>>> soluzione
The sequences are $(1,1,1,0)$ and $(2,-1,0,0)$. The convolution gives $c_0=2$, $c_1=-1+2=1$, $c_2=-1+2=1$, $c_3=-1$, that is $2+x+x^2-x^3$. Expanding: $2-x+2x-x^2+2x^2-x^3=2+x+x^2-x^3$. The length 4 is enough, because the product has degree 3.
:::

::: esercizio Two phasors [medio]
Write $2\cos t+2\cos(t+2\pi/3)$ as a single oscillation.
>>> soluzione
The square of the amplitude is $4+4+8\cos(2\pi/3)=4$, so the amplitude is 2. The phase is the mean of the two, $\pi/3$, because the phasors have the same modulus: the sum is $2\cos(t+\pi/3)$.
:::

::: esercizio A bar that cools [medio]
A bar 0.20 metres long, with diffusivity $10^{-5}$ and its ends at a fixed temperature, has an initial profile proportional to $\sin(\pi x/L)$. After how long is the amplitude reduced to $1/e$ of the initial one? And for the mode $\sin(2\pi x/L)$?
>>> soluzione
The characteristic time of the first mode is $L^2/(\alpha\pi^2)=0.04/(10^{-5}\cdot9.87)\approx405$ seconds. The second mode decays four times as fast, in about 101 seconds.
:::

::: esercizio The largest step [medio]
With $D=2\cdot10^{-5}$ and a grid of spacing 2 millimetres, which maximum time step makes the explicit scheme stable? What happens to the alternating component with a step of 0.15 seconds?
>>> soluzione
We need $\Delta t\le(2\cdot10^{-3})^2/(2\cdot2\cdot10^{-5})=0.1$ seconds. With 0.15 seconds $r=0.75$, and the alternating component is multiplied by $1-3=-2$ at every step.
:::

## Advanced level {#avanzato}

::: esercizio An insulated bar and a cooled bar [avanzato]
For $u_t=D\,u_{xx}$ on $[0,L]$, compare the datum $u_0=5+2\cos(\pi x/L)$ with insulated ends and the datum $v_0=2\sin(\pi x/L)$ with ends kept at zero. Write the solutions and their limits for long times.
>>> soluzione
The derivative of the cosine vanishes at the ends, so $u=5+2e^{-D\pi^2t/L^2}\cos(\pi x/L)$ satisfies the conditions of insulation and tends to 5, conserving the integral $5L$. The sine vanishes at the ends, and $v=2e^{-D\pi^2t/L^2}\sin(\pi x/L)$ tends to zero, losing quantity through the boundaries. The non-constant mode decays at the same rate in the two cases; the overall behaviour depends on the boundary conditions.
:::

::: esercizio Three centres in a cell [avanzato]
A cell of length $a$ contains three equal centres at the positions $0$, $a/3$ and $2a/3$. Work out the structure factor $F_h$ at the frequencies $2\pi h/a$ and say which reflections are extinguished.
>>> soluzione
$F_h=f\,(1+e^{-2\pi ih/3}+e^{-4\pi ih/3})$, a sum of cube roots of unity. It is $3f$ when 3 divides $h$, and zero otherwise: we observe only the reflections with $h$ a multiple of 3, as for a lattice of spacing $a/3$.
:::

::: esercizio An autocorrelation [avanzato]
On the circular grid of four sites, for $\rho=(3,1,0,0)$, work out the transform, the intensities and the autocorrelation $P_m=\sum_j\rho_j\rho_{j+m}$. Check that the inverse transform of the intensities gives back $P$.
>>> soluzione
$F=(4,\,3-i,\,2,\,3+i)$ and the intensities are $(16,10,4,10)$. The autocorrelation is $P=(10,3,0,3)$. The inverse of the intensities gives $P_0=(16+10+4+10)/4=10$ and $P_1=(16+10i-4-10i)/4=3$, as expected; the translated density $(0,3,1,0)$ would have the same intensities.
:::

::: esercizio A heat wave in the ground [avanzato]
A ground with diffusivity $2\cdot10^{-7}$ is subject to a surface oscillation with a period of 24 hours. Work out the penetration depth, the ratio between the amplitude at 20 centimetres and that at the surface, and the delay of the maximum at that depth.
>>> soluzione
$\delta=\sqrt{\alpha P/\pi}=\sqrt{2\cdot10^{-7}\cdot86{,}400/3.14}\approx0.074$ metres. The ratio of the amplitudes is $e^{-0.20/0.074}\approx0.067$. The delay is $0.20/0.074\approx2.7$ radians, that is about $2.7/(2\pi)\cdot24\approx10.3$ hours.
:::

::: esercizio A fast calculation counted out [avanzato]
For $N=1024$, how many levels does the fast transform have, and how many multiplications by the phase factors are needed in all, with one multiplication for every pair of outputs combined? Compare with the multiplications of the direct calculation.
>>> soluzione
The levels are $\log_21024=10$; at every level 512 pairs are combined, with one multiplication each, for a total of 5120. The direct calculation requires $1024^2\approx1.05\cdot10^6$ multiplications, about two hundred times as many.
:::
