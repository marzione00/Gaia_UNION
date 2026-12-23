---
id: m08
titolo: The salty notebooks of the Arra outpost
sottotitolo: Six mistakes found in the notebooks of an abandoned outpost, each with its correction; a diffraction angle that was not halved, a product of polynomials that wraps around on itself, an extremely slow tide that did not exist, a patch that widens too quickly, a factor forgotten in Parseval’s identity and a simulation that explodes
tipo: errore
livello: base
minuti: 35
luogo: sito:abbandonato
concetti: Bragg's law; convolution and product of polynomials; sampling and aliasing; random walk and diffusion; reconstruction and Parseval's identity; explicit scheme and stability condition
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”, paragraphs “La stessa energia in coordinate diverse”, “Moltiplicare polinomi attraverso le frequenze”, “Misure regolari e frequenze indistinguibili”, “Un cammino casuale e il passaggio al continuo”, “Conservare la quantità mentre diminuiscono i contrasti” and “Dalla differenza di cammino alla legge di Bragg”; the notebooks and the mistakes are invented
---
## Instruments covered with salt {#avamposto}

The Arra outpost was abandoned after a swarm of meteoroids had pierced two of its modules: the planet’s thin air slows small bodies little, and repairing the modules would have cost more than building a new outpost. The instruments have stayed in their places, covered by the dust of the nearby salt flat, which the wind lays down in a white layer. Gelsomina Rapisarda obtains permission from the colony {{colonia}} to recover the researchers’ notebooks, and Arduino Tamburrini accompanies the class to check the instruments. In the notebooks there are diffraction measurements, calculations with frequencies and simulations of the diffusion of salt. Gelsomina proposes looking for the mistakes, understanding where they come from and correcting them.

## First mistake: the wrong angle {#bragg}

One notebook reports the diffraction of the salt crystals of the salt flat, with X-rays of wavelength 0.154 nanometres. The first strong peak appears on the instrument at 31.7 degrees, and the researcher wrote $2d\sin(31.7^\circ)=0.154$, obtaining $d\approx0.147$ nanometres. Gelsomina recognises the most common mistake in diffraction: the instrument measures the angle between the incident ray and the scattered one, which is $2\theta$, while Bragg’s law uses the angle $\theta$ between the ray and the planes. With $\theta=15.85$ degrees we obtain $d=0.154/(2\sin15.85^\circ)\approx0.282$ nanometres, the distance between the planes of table salt that mineralogy handbooks give. The correction is to halve the angle before applying the formula.

## Second mistake: a product that wraps around {#avvolgimento}

Another notebook multiplies two polynomials of degree three with the discrete Fourier transform, using sequences of four coefficients. The result has only four coefficients, and those of low degree are too large. Gelsomina explains that the transform calculates the circular convolution: with four positions, the coefficients of degree 4, 5 and 6 of the product fall back onto those of degree 0, 1 and 2. The product of two polynomials of degree three has degree 6 and seven coefficients, so sequences of at least seven positions are needed, completed with zeros; it is best to use eight, a power of two, to exploit the fast algorithm.

## Third mistake: an extremely slow tide {#aliasing}

A researcher measured the level of the brine beneath the crust of the salt flat once every ten hours, and in the data of a few weeks found a regular oscillation with a period of about 90 hours. In the notebook it was called the “slow tide”, with the proposal that it was produced by a combination of the motions of the two moons. Arduino checks the instrument and finds that the brine oscillates, through the effect of one of the moons, with a period close to nine hours. Gelsomina does the sum: an oscillation of frequency $1/9$ of a cycle per hour, sampled at $1/10$ of a sample per hour, is indistinguishable from an oscillation of frequency $1/9-1/10=1/90$, that is with a period of 90 hours. The slow tide was a disguise. To see an oscillation of nine hours more than two measurements every nine hours are needed, that is at least one measurement every four and a half hours.

## Fourth mistake: a patch that is too fast {#diffusione}

One notebook studies a patch of dye injected into the brine. After ten minutes the patch has a standard deviation of 2 millimetres, and the researcher predicts that it will arrive at 6 millimetres after thirty minutes, reasoning in proportion. The later measurements show that after thirty minutes the patch is only about 3.5 millimetres wide. Gelsomina recalls the law of diffusion: what grows in proportion to the time is the variance, $2Dt$, and the width grows like the square root of the time. With three times the time, the standard deviation is multiplied by $\sqrt3\approx1.7$, and goes from 2 to about 3.5 millimetres. To arrive at 6 millimetres nine times the initial time is needed, ninety minutes.

## Fifth mistake: a forgotten factor {#parseval}

To check a program that calculated transforms, a researcher had compared the energy of the samples with the sum of the squares of the coefficients, always finding a value $N$ times as large, and had concluded that the program was wrong. Gelsomina shows that the program was correct. With the convention used in the path, without the factor $1/N$ in the definition, Parseval’s identity is $\sum|x_j|^2=\frac1N\sum|X_k|^2$: the factor $N$ is to be expected from the normalisation. Other programs distribute the factor differently, putting $1/N$ in the transform or $1/\sqrt N$ in both directions. Before comparing two calculations we have to know which convention each one uses.

## Sixth mistake: a simulation that explodes {#schema}

The last notebook contains a simulation of the diffusion of salt in the brine, with the explicit scheme on a grid with a spacing of one millimetre. The researcher, to shorten the calculation, had doubled the time step, and the simulation had produced negative concentrations and oscillations growing from one point of the grid to the next. In the notebook the error is attributed to a fault in the computer. Gelsomina recalculates the ratio $r=D\Delta t/(\Delta x)^2$: with the original step it was 0.4, with the doubled one 0.8, above the stability limit $\frac12$. The alternating component of the grid was multiplied by $1-4\cdot0.8=-2.2$ at every step. The computer had carried out exactly the operations requested; the error lay in the method.

## Where the errors come from {#origine}

Olindo Ceccarelli divides the mistakes into two groups. The first, the fifth and the second come from conventions: an angle measured in one way and used in another, a normalisation factor, a circular convolution mistaken for the ordinary one. The third, the fourth and the sixth come from scales that were ignored: the sampling frequency with respect to the frequencies of the signal, the square root of the time in diffusion, the ratio between the time step and the square of the space step. Gelsomina adds that in every case a simple check would have revealed the mistake: a measurement compared with a known value, a small case worked out by hand, a sampling frequency compared with the phenomenon. Arduino proposes copying these checks onto a sheet to be kept beside the colony’s instruments: before every measurement, the highest frequency expected and the rate chosen; before every calculation, the convention of the transform and the minimum length of the sequences; before every simulation, the value of $r$. Olindo observes that almost all the mistakes in the notebooks would have been stopped at the first line.

## Check questions {#controllo}

::: esercizio The second peak of salt [base]
With the correct distance of 0.282 nanometres and a wavelength of 0.154 nanometres, at what angle $2\theta$ does the second order appear?
>>> soluzione
$\sin\theta=2\cdot0.154/(2\cdot0.282)\approx0.546$, so $\theta\approx33.1$ degrees and $2\theta\approx66.2$ degrees.
:::

::: esercizio A frequency in disguise [base]
An oscillation with a period of 6 hours is measured once every 5 hours. What period does it seem to have?
>>> soluzione
The apparent frequency is $1/5-1/6=1/30$ of a cycle per hour: the oscillation seems to have a period of 30 hours.
:::

::: esercizio The largest step [medio]
If with the original time step $r$ was 0.4, by what maximum factor could the step be lengthened while staying stable?
>>> soluzione
We need $r\le\frac12$, so the step could be lengthened at most by a factor $0.5/0.4=1.25$.
:::
