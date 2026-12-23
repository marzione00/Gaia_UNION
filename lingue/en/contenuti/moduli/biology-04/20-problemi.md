---
id: m20
titolo: Problems on the molecules of space
sottotitolo: Fourteen exercises of calculation and reasoning
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: cosmic abundances; rotational spectroscopy; spectral lines; molecular transitions; low-temperature chemistry; ion-molecule reactions; molecular cloud; dust grains; carbonaceous chondrites; census of interstellar molecules
fonti: C. H. Townes, A. L. Schawlow, Microwave Spectroscopy, McGraw-Hill, 1955, chapters 1 and 4; A. G. G. M. Tielens, The Physics and Chemistry of the Interstellar Medium, Cambridge University Press, 2005, chapters 1 and 4; M. Asplund et al., The Chemical Composition of the Sun, Annual Review of Astronomy and Astrophysics 47 (2009) 481-522; B. A. McGuire, 2021 Census of Interstellar Molecules, Astrophysical Journal Supplement 259 (2022) 30; C. F. Chyba, C. Sagan, Endogenous Production, Exogenous Delivery and Impact-Shock Synthesis of Organic Molecules, Nature 355 (1992) 125-132; J. D. Kraus, Radio Astronomy, 2nd edition, Cygnus-Quasar Books, 1986, chapters 3 and 6; Book of the galaxy, chapter “Elements and molecules of life in space”, section “Exercises”
c-gr: g/9.81
c-co2p: 100*co2
c-fluxp: 100*flux
c-Lstarp: 100*Lstar
---

## The data that recur {#dati}

| Quantity | Value |
|---|---|
| radius of {{pianeta}} | {{R|0}} km |
| gravity | {{g|2}} m/s², that is, {{gr|3}} times the terrestrial one |
| escape velocity | {{vesc|1}} km/s |
| distance from the star | {{a|4}} AU |
| luminosity of the star | {{Lstarp|2}}% of the solar one |
| light received | {{fluxp|0}}% of the terrestrial value |
| atmospheric pressure | {{pBar|3}} bar |

Constants for use: Planck constant $6.626\times10^{-34}$ J·s; Boltzmann constant $1.381\times10^{-23}$ J/K; speed of light $3.00\times10^{8}$ m/s; atomic mass unit $1.661\times10^{-27}$ kg.

## How a solution is presented {#presentazione}

The notebook of lines asks for the starting datum with its units, the relation used, the result with three significant figures, and an order-of-magnitude check when the number is very large or very small.

## Problems {#esercizi}

::: esercizio The moment of inertia [medio]
Calculate the moment of inertia of carbon monoxide, with a bond length of 0.1128 nm and masses of 12.0 and 16.0 units.
>>> soluzione
The reduced mass is $\mu = 12 \times 16/28 = 6.857$ units, that is, $1.139\times10^{-26}$ kg. So $I = \mu r^2 = 1.139\times10^{-26} \times (1.128\times10^{-10})^2 = 1.449\times10^{-46}$ kg·m².
:::

::: esercizio The frequency of the first line [avanzato]
From the moment of inertia above, calculate the frequency of the transition $J=1 \to 0$.
>>> soluzione
$\nu = h/(4\pi^2 I) = 6.626\times10^{-34}/(4\pi^2 \times 1.449\times10^{-46}) = 1.158\times10^{11}$ Hz, that is, 115.8 GHz, against the 115.271 observed.
:::

::: esercizio The next lines [base]
At what frequencies do the transitions $J=2\to1$ and $J=3\to2$ of carbon monoxide fall?
>>> soluzione
At whole multiples of the first: 230.5 and 345.8 gigahertz, because $\nu_{J\to J-1} = 2cBJ$ is proportional to $J$.
:::

::: esercizio The abundance ratio [medio]
In a cloud the abundance of methanol is $3.1\times10^{-6}$ relative to molecular hydrogen. How many methanol molecules are there in a cubic centimetre at $10^{4}$ hydrogen molecules per cm³?
>>> soluzione
$3.1\times10^{-6} \times 10^{4} = 3.1\times10^{-2}$ molecules per cubic centimetre, that is, one every 32 cubic centimetres.
:::

::: esercizio The barrier at ten kelvin [avanzato]
Calculate the Boltzmann factor for a barrier of 5 kJ/mol at 10 K and at 300 K.
>>> soluzione
At 10 K: $e^{-5000/(8.314 \times 10)} = e^{-60.1} = 7.9\times10^{-27}$. At 300 K: $e^{-2.00} = 0.135$. The ratio is twenty-five orders of magnitude.
:::

::: esercizio The most populated level [avanzato]
For a molecule with $B = 0.5$ cm⁻¹, which rotational level is most populated at 30 K?
>>> soluzione
$J_{\max} = \sqrt{k_BT/(2hcB)} - 1/2 = \sqrt{1.381\times10^{-23} \times 30/(2 \times 6.626\times10^{-34} \times 3\times10^{10} \times 0.5)} - 0.5 = \sqrt{20.8} - 0.5 = 4.1$, so level 4.
:::

::: esercizio The angular resolution [medio]
What is the beam width of a 12 m antenna at 230 GHz?
>>> soluzione
$\lambda = c/\nu = 1.30$ mm, so $\theta = 1.22\lambda/D = 1.22 \times 1.30\times10^{-3}/12 = 1.32\times10^{-4}$ radians, that is, 27 seconds of arc.
:::

::: esercizio The integration time [avanzato]
With $T_{\text{sys}} = 90$ K and channels of 50 kHz, how much time is needed to reach a noise of 3 mK?
>>> soluzione
$t = (T_{\text{sys}}/\Delta T)^2/B = (90/0.003)^2/5\times10^{4} = 9.0\times10^{8}/5\times10^{4} = 1.8\times10^{4}$ seconds, that is, 5.0 hours.
:::

::: esercizio The surface efficiency [avanzato]
An antenna has σ = 0.20 mm. At what wavelength does the efficiency fall to half of the ideal one?
>>> soluzione
From $e^{-(4\pi\sigma/\lambda)^2} = 0.5$ it follows that $(4\pi\sigma/\lambda)^2 = 0.693$, that is, $4\pi\sigma/\lambda = 0.833$ and $\lambda = 4\pi \times 0.20/0.833 = 3.02$ mm.
:::

::: esercizio The delivery of dust [medio]
With a delivery of $3\times10^{3}$ t/year of organic carbon over a surface of $7.6\times10^{8}$ km², how much arrives per square metre in a million years?
>>> soluzione
$3\times10^{9}$ g/year over $7.6\times10^{14}$ m² give $3.9\times10^{-6}$ g per square metre a year, that is, 3.9 grams per square metre in a million years.
:::

::: esercizio The amino acids of a chondrite [medio]
A carbonaceous chondrite of 41 kg contains amino acids at 30 ppm. How many grams is that?
>>> soluzione
$41{,}000 \times 30\times10^{-6} = 1.23$ grams.
:::

::: esercizio Gravitational amplification [avanzato]
Calculate the amplification factor of the cross-section for this planet, with a velocity at infinity of 15 km/s.
>>> soluzione
$f = 1 + v_{\text{esc}}^2/v_\infty^2 = 1 + {{vesc|1}}^2/15^2 = 1 + 186/225 = 1.83$.
:::

::: esercizio The saturated line [avanzato]
The ratio between the intensities of the lines of carbon monoxide with carbon-12 and with carbon-13 is 8, against an abundance ratio of 70. What does it mean?
>>> soluzione
That the line of the abundant species is optically thick, that is, it absorbs its own emission and saturates. The abundance has to be obtained from the line of the rare isotope, multiplied by the isotopic ratio.
:::

::: esercizio The identification [medio]
A spectrum shows two lines compatible with a new species, with widths of 180 and 320 kHz. Does the identification hold?
>>> soluzione
No. Lines of the same molecule in the same region must have the same width, because they reflect the dispersion of velocities of the gas. Widths that differ by almost a factor of two indicate different origins.
:::
