---
id: m09
titolo: From Fourier's heat to the Braggs' crystals
sottotitolo: How the ideas of this planet entered science: Euler’s formula, Fourier’s theory of heat and his series, the phenomenon seen by Wilbraham and by Gibbs, Gauss’s fast calculation rediscovered by Cooley and Tukey, Fick’s law, X-rays from Röntgen’s discovery to the Braggs, the phase problem and the sampling theorem
tipo: scoperta
livello: base
minuti: 35
luogo: sito:spedizione
concetti: complex exponential and harmonic oscillator; Fourier series and Gibbs phenomenon; fast Fourier transform; Fick's law and conservation balance; Bragg's law; structure factor and phase problem; sampling and aliasing
fonti: Matematica di base, course book, advanced topic P09 “Onde, frequenze e ricostruzione”; M. T. Heideman, D. H. Johnson and C. S. Burrus, “Gauss and the history of the fast Fourier transform”, Archive for History of Exact Sciences 34 (1985); J. W. Cooley and J. W. Tukey, “An algorithm for the machine calculation of complex Fourier series”, Mathematics of Computation 19 (1965); H. Wilbraham, “On a certain periodic function”, Cambridge and Dublin Mathematical Journal 3 (1848); E. Hewitt and R. E. Hewitt, “The Gibbs-Wilbraham phenomenon: an episode in Fourier analysis”, Archive for History of Exact Sciences 21 (1979)
---
## Twelve people and a site to be chosen {#campo}

Nineteen years ago twelve people lived for some months in this camp, to choose the place where the colony {{colonia}} would arise. They measured the soil, the water and the radiation, and recorded the temperature at every hour of the very long day; of their modules the shells remain, bent and covered with dust. Gelsomina Rapisarda brings the class here to tell how the ideas of the path entered science. Olindo Ceccarelli asks to begin with heat, because the expedition’s first measurements concerned precisely temperature.

## Heat and its series {#fourier}

In 1748 Leonhard Euler published, in the “Introductio in analysin infinitorum”, the formula that links the exponential of an imaginary number to the cosine and the sine. Half a century later Joseph Fourier, who had been prefect of the Isère under Napoleon, was studying the propagation of heat in solids. In 1807 he presented to the Institut de France a memoir in which he claimed that any function, even with jumps, can be written as a sum of sines and cosines. Lagrange and other academicians doubted that a sum of smooth functions could represent a discontinuous function, and the memoir was not published. Fourier gathered his ideas in 1822 in the “Théorie analytique de la chaleur”, where the heat equation and trigonometric series appeared together: every component dies down with a time of its own, as in the beds of the Pamar greenhouses. The first rigorous proof of the convergence of the series, for sufficiently regular functions, arrived in 1829 with Peter Gustav Lejeune Dirichlet.

## The oscillations near a jump {#gibbs}

In 1898 the physicist Albert Michelson built with Samuel Stratton a machine capable of adding many terms of a Fourier series and of drawing its graph. In a series of letters to the journal “Nature”, between the end of 1898 and the spring of 1899, Michelson, the mathematician Augustus Love and the physicist Josiah Willard Gibbs discussed what happens to the partial sums of the series of a square wave near the jumps. Gibbs made it clear that the partial sums overshoot the jump by about 9 per cent of its height, and that the overshoot remains even when terms are added, concentrating in a narrower and narrower region. The phenomenon bears his name, but it had been described as early as 1848 by Henry Wilbraham, a young Cambridge mathematician whose article was almost ignored for more than sixty years.

## A fast calculation forgotten {#fft}

Around 1805, even before Fourier’s work, Carl Friedrich Gauss was trying to reconstruct the orbits of the asteroids Pallas and Juno from a limited number of observations, and to interpolate the data with trigonometric sums he used a procedure that divided the calculation into smaller subproblems. The manuscript was published only in 1866, in his collected works, in Latin and without an analysis of the saving in operations, and it passed unnoticed. In 1942 Gordon Danielson and Cornelius Lanczos published a version of it for the calculations of X-ray crystallography. In 1965 James Cooley and John Tukey described the algorithm in a general form for electronic computers, and the fast Fourier transform became in a few years one of the most widely used tools of scientific calculation. Only in the 1980s did three engineers, Michael Heideman, Don Johnson and Sidney Burrus, reconstruct Gauss’s contribution.

## The diffusion of matter {#fick}

In 1855 the German physiologist Adolf Fick, studying the passage of salts through membranes, proposed that the flux of a dissolved substance was proportional to the gradient of its concentration, by analogy with Fourier’s law for heat. His laws still describe diffusion in liquids and in solids today, and Fick himself checked them with experiments on salt solutions in glass tubes. The molecular explanation arrived fifty years later, when diffusion was linked to the disordered motion of particles, that is to the random walk.

## Rays that reveal crystals {#bragg}

In 1895 Wilhelm Röntgen discovered in Würzburg an invisible radiation capable of passing through bodies, which he called X-rays. For years it was not clear whether they were waves or particles. In 1912 Max von Laue proposed that a crystal, with its atoms arranged at distances of a few tenths of a nanometre, could diffract X-rays as a grating diffracts light, and Walter Friedrich and Paul Knipping observed the diffraction spots on a photographic plate. The following year William Lawrence Bragg, then little more than twenty years old, and his father William Henry Bragg interpreted the spots with the law that bears their name and determined the structure of table salt. Father and son together received the Nobel prize in physics in 1915; the son was twenty-five.

The phase problem accompanied crystallography throughout the century. In 1934 Arthur Lindo Patterson showed that from the intensities alone we obtain the autocorrelation of the density, that is the distances between the atoms. In the 1950s Herbert Hauptman and Jerome Karle developed methods that deduce the phases from the relations between the intensities, exploiting the positivity of the density and the presence of discrete atoms; for these methods they received the Nobel prize in chemistry in 1985.

## How often to measure {#campionamento}

The sampling theorem, according to which a signal that contains only frequencies below a threshold is determined by its samples taken at more than twice that frequency, has a history with many protagonists. It is found in a work by the mathematician Edmund Whittaker of 1915, in Harry Nyquist’s research on telegraphs of 1928, in an article by the Soviet engineer Vladimir Kotelnikov of 1933 and in 1949 in an article by Claude Shannon, who made it known to communications engineers.

## What remains {#bilancio}

Gelsomina points out that the ideas of the path were born in different fields: heat, the astronomy of asteroids, the physiology of membranes, X-rays, telegraphs. Olindo observes that the same calculation, a sum of products with oscillations, appears in all these problems, and that Gauss’s fast calculation was forgotten for more than a century because the machines capable of exploiting it were missing.

## Check questions {#controllo}

::: esercizio The Gibbs overshoot [base]
The partial sums of the series of a square wave that jumps from $-1$ to $1$ overshoot the jump by about 9 per cent of its height. What maximum value do they reach?
>>> soluzione
The jump is 2 high, and 9 per cent is about 0.18: the partial sums arrive at about 1.18.
:::

::: esercizio The saving of the fast calculation [base]
For $N=1024$ samples, compare the number of operations of the direct calculation, of the order of $N^2$, with that of the fast calculation, of the order of $N\log_2N$.
>>> soluzione
$N^2\approx1.05\cdot10^6$ and $N\log_2N=1024\cdot10\approx1.02\cdot10^4$: the fast calculation requires about a hundred times fewer operations.
:::

::: esercizio The distance in salt [medio]
The Braggs found in table salt planes about 0.282 nanometres apart. With X-rays of wavelength 0.154 nanometres, at what angle $\theta$ does the first order appear?
>>> soluzione
$\sin\theta=0.154/(2\cdot0.282)\approx0.273$, so $\theta\approx15.8$ degrees.
:::
