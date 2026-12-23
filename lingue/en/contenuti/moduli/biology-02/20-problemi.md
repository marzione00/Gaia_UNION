---
id: m20
titolo: Problems on scale and surface
sottotitolo: Fourteen exercises of calculation and reasoning
tipo: problemi
livello: applica
minuti: 60
luogo: sito:relitto
concetti: surface-to-volume ratio; diffusion; Fick's law; Krogh's critical radius; orders of magnitude; minimum size of a cell; resolving power; optical microscopy; giant cells; size limit
fonti: S. Vogel, Life in Moving Fluids, 2nd edition, Princeton University Press, 1994, chapter 5; A. Krogh, The Number and Distribution of Capillaries in Muscles, Journal of Physiology 52 (1919) 409-415; R. Milo, R. Phillips, Cell Biology by the Numbers, Garland Science, 2015, chapters 1 and 2; E. Abbe, Beiträge zur Theorie des Mikroskops, Archiv für mikroskopische Anatomie 9 (1873) 413-468; National Research Council, Size Limits of Very Small Microorganisms, National Academies Press, 1999; Book of the galaxy, chapter “Cells, scale and surface”, section “Exercises”
c-gr: g/9.81
c-fluxp: 100*flux
---

## The data that recur {#dati}

| Quantity | Value |
|---|---|
| atmospheric pressure of {{pianeta}} | {{pBar|3}} bar |
| mean temperature | {{Tc|1}} °C |
| gravity | {{g|2}} m/s², that is, {{gr|3}} times the terrestrial one |
| light received | {{fluxp|0}}% of the terrestrial value |

Constants for use: diffusion coefficient of oxygen in water $2.1\times10^{-9}$ m²/s; of an average protein $2.1\times10^{-11}$ m²/s; concentration of oxygen in equilibrium with terrestrial air 0.20 mol/m³; Planck constant $6.626\times10^{-34}$ J·s; mass of the electron $9.11\times10^{-31}$ kg.

## How a solution is presented {#presentazione}

The register of scales asks for the starting datum with its units, the relation used and the result with three significant figures, plus a check of the order of magnitude when the result is a large number.

## Problems {#esercizi}

::: esercizio The ratio for a sphere [base]
Calculate the ratio of surface to volume for spheres of radius 0.5, 5 and 50 micrometres.
>>> soluzione
The ratio is $3/r$, so 6.0, 0.60 and 0.060 per micrometre. It falls in inverse proportion to the radius.
:::

::: esercizio The cube and the sphere [medio]
For the same volume, which has the greater surface, a cube or a sphere, and by how much?
>>> soluzione
The cube. For unit volume the sphere has surface $(36\pi)^{1/3} = 4.836$, the cube 6.000. The cube therefore has 24 per cent more surface.
:::

::: esercizio The diffusion time [base]
How long does oxygen take to diffuse over 10 micrometres?
>>> soluzione
$t = r^2/(6D) = (10^{-5})^2/(6 \times 2.1\times10^{-9}) = 10^{-10}/1.26\times10^{-8} = 7.9$ milliseconds.
:::

::: esercizio The protein and the oxygen [medio]
How long does a protein take to cover the same distance, and why is the difference what it is?
>>> soluzione
$t = 10^{-10}/(6 \times 2.1\times10^{-11}) = 0.79$ seconds, a hundred times as much, because the diffusion coefficient is a hundred times smaller. The time is inversely proportional to $D$.
:::

::: esercizio The critical radius [avanzato]
Calculate the critical radius for a sediment that consumes $2.5\times10^{-3}$ mol/(m³·s).
>>> soluzione
$R_c = \sqrt{6 \times 2.1\times10^{-9} \times 0.20/2.5\times10^{-3}} = \sqrt{1.008\times10^{-6}} = 1.00\times10^{-3}$ metres, that is, one millimetre.
:::

::: esercizio The active shell [avanzato]
A spherical cell 400 μm in diameter has an active shell 3 μm thick. What fraction of the volume is active, and what is the surface-to-volume ratio of the active part?
>>> soluzione
The total volume is $\frac{4}{3}\pi (200)^3 = 3.35\times10^{7}$ μm³; that of the shell $4\pi (200)^2 \times 3 = 1.51\times10^{6}$ μm³, that is, 4.5 per cent. The ratio for the active part is $1/h = 0.33$ per micrometre, like a sphere 9 micrometres in radius.
:::

::: esercizio Resolving power [medio]
What is the resolution of an objective with a numerical aperture of 0.90 in blue light at 450 nm?
>>> soluzione
$d = \lambda/(2\,\mathrm{AN}) = 450/1.80 = 250$ nanometres.
:::

::: esercizio Empty magnification [medio]
A microscope has an objective with a numerical aperture of 0.40 and declares 1,500 magnifications. Is the value useful?
>>> soluzione
The maximum useful magnification is about a thousand times the numerical aperture, that is, 400. The 1,500 declared therefore produce an image almost four times larger than necessary, large and blurred.
:::

::: esercizio The number of cells [medio]
A reactor of 9,000 litres works at 2.2 g/L with cells of dry mass $3.0\times10^{-12}$ g. How many cells does it contain?
>>> soluzione
The biomass is $9000 \times 2.2 = 1.98\times10^{4}$ grams, so the number is $1.98\times10^{4}/3.0\times10^{-12} = 6.6\times10^{15}$ cells.
:::

::: esercizio The total surface [avanzato]
The same cells are spheres 3.2 μm in diameter. What is their overall surface?
>>> soluzione
Each has a surface of $4\pi (1.6)^2 = 32.2$ μm², that is, $3.22\times10^{-11}$ m². The total is $6.6\times10^{15} \times 3.22\times10^{-11} = 2.1\times10^{5}$ square metres, that is, twenty-one hectares in nine cubic metres.
:::

::: esercizio The minimum size [avanzato]
A cell contains components for $4.0\times10^{6}$ nm³, and an equal volume of water. What is its minimum diameter?
>>> soluzione
The total volume is $8.0\times10^{6}$ nm³. The radius is $(3 \times 8.0\times10^{6}/4\pi)^{1/3} = (1.91\times10^{6})^{1/3} = 124$ nm, so the diameter is 248 nanometres, to which are added 16 nanometres of membrane.
:::

::: esercizio The filter [medio]
Why does a 0.45-micrometre filter let some bacteria through?
>>> soluzione
Because there are bacteria of 0.2-0.3 micrometres, with reduced genomes. The threshold of 0.45 was chosen on the common bacteria, which measure from one to five micrometres.
:::

::: esercizio Countercurrent exchange [avanzato]
Why does a countercurrent gill take up more oxygen than one in parallel flow?
>>> soluzione
Because the difference in concentration between water and blood stays almost constant along the whole path, instead of becoming zero. The outgoing blood can therefore have a higher concentration than the outgoing water.
:::

::: esercizio Multicellularity [medio]
Why build an organism with many small cells instead of one large one?
>>> soluzione
Because every small cell keeps a high surface-to-volume ratio and short diffusion times, so the whole can be large and compact. The price is the coordination between the cells.
:::
