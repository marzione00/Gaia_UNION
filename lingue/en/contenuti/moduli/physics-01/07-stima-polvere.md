---
id: m07
titolo: How much dust falls from the sky
sottotitolo: A Fermi estimate of the cosmic dust that reaches the planet, with an uncertainty measured in factors
tipo: stima
livello: applica
minuti: 25
luogo: minore:meteorite
concetti: Fermi estimates; scientific notation and orders of magnitude; relative uncertainty; propagation of uncertainties
fonti: S. G. Love, D. E. Brownlee, A direct measurement of the terrestrial mass accretion rate of cosmic dust, Science 262 (1993) 550-553; E. Fermi, estimation problems set to the students of the University of Chicago, in the tradition collected by H. C. von Baeyer, The Fermi solution (1993); the hypotheses on the planet are declared in the text
c-me: 4e7
c-ae: 5.1e14
c-fe: me/ae
c-ap: 4*3.14159265*(R*1000)^2
c-vi: 15
c-foc: (1+(vesc/vi)^2)/(1+(11.2/vi)^2)
c-mp: fe*ap*foc
c-mt: round(mp/1e6)*1000
c-mk: fe*foc*1e9
c-mg: fe*foc*1e9
c-hg: fe*foc*1e9/1000*100
c-h4: hg*4
---
## The question {#domanda}

Beside a meteorite of iron and nickel that fell near the base, Emeka Obi collects a little dark dust with a magnet. Under the microscope some grains are shiny spherules, drops of metal melted and solidified again: micrometeorites, fragments of asteroids and comets that fall continually on every planet. On {{pianeta}}, which has no atmosphere, they reach the ground without slowing down and without burning. Emeka’s question is simple: how much of this dust falls on the planet in a year?

Nobody has measured it. A Fermi estimate, built with declared hypotheses and rounded numbers, will give at least the order of magnitude, and will also say how uncertain that order of magnitude is.

## The hypotheses {#ipotesi}

1. About 40,000 tonnes of cosmic dust reach the Earth every year, that is about ${{me}}$ kilograms. It is the value measured in 1993 by Stanley Love and Donald Brownlee by counting the microscopic craters on the panels of a satellite; other estimates, with other methods, go from a few thousand to a few hundred thousand tonnes.
2. The planet receives per square metre the same flux of dust as the Earth. It is the weakest hypothesis: the planet’s star is a red dwarf, with a cloud of interplanetary dust about which almost nothing is known.
3. The gravity of the planet attracts a little the dust that passes nearby, an effect called gravitational focusing. It is estimated with a typical speed of the dust far from the planet of {{vi}} kilometres per second.

## The calculation {#calcolo}

The surface of the Earth is about ${{ae}}$ square metres. The flux per square metre is therefore

$$\frac{{{me}}\ \mathrm{kg}}{{{ae}}\ \mathrm{m^2}} \approx {{fe}}\ \mathrm{kg/(m^2 \cdot year)},$$

about eighty micrograms per square metre per year: an invisible grain on every tile, every year.

The surface of {{pianeta}}, with a radius of {{R|0}} kilometres, is about ${{ap}}$ square metres, rather less than that of the Earth. Gravitational focusing increases the effective area by a factor $1 + v_\text{escape}^2/v_\infty^2$; with an escape velocity of {{vesc|1}} kilometres per second the factor is a little smaller than the Earth’s, and the ratio between the two is about {{foc|2}}. The planet therefore receives every year about

$${{fe}} \times {{ap}} \times {{foc|2}} \approx {{mp}}\ \mathrm{kg},$$

that is about {{mt|0}} tonnes. On every square metre of ground about {{mg|0}} micrograms are deposited in a year.

## How uncertain the estimate is {#incertezza}

In a Fermi estimate the uncertainty is expressed in factors, more than in percentages. The starting value for the Earth is uncertain by a factor of two or three, because different measurements give different results. The hypothesis that the flux per square metre is the same as the Earth’s is uncertain by a much larger factor, perhaps ten, because interplanetary dust around a red dwarf may be much more or much less abundant. Gravitational focusing, by contrast, is known to within a few tens of per cent.

When an estimate is a product of factors, their relative uncertainties combine, and in a Fermi estimate it is best to think of them as errors on the logarithm. A factor uncertain by ten dominates all the others: the estimate is about twenty-five thousand tonnes a year, with a plausible interval from a few thousand to a few hundred thousand. To improve it a measurement on the spot would be needed, for example by exposing clean panels for a year and counting the microscopic craters, as Love and Brownlee did with the satellite.

## What the estimate says {#conclusione}

Even with its uncertainty, the estimate answers useful questions. How much dust accumulates in geological times? About {{mg|0}} micrograms per square metre per year become, in a billion years, about {{mk|0}} kilograms per square metre. With a density of loose dust of about a thousand kilograms per cubic metre, that is about {{hg|0}} centimetres in a billion years, and about {{h4|0}} centimetres in four billion. On a planet without wind and without water, which does not stir up the ground, part of this dust stays at the surface, mixed with the fragments produced by the larger impacts.

The estimate also indicates what can be neglected. For the colony’s solar panels, some tens of micrograms per square metre per year are nothing compared with the dust raised by the rovers. The impacts of the larger grains, rare but fast, are a different problem, which requires an estimate of the distribution of sizes, that is of how many grains of each mass arrive.

## Why Fermi estimates work {#perche}

Enrico Fermi was known, among colleagues and students, for the ability to estimate in a few minutes quantities that seemed out of reach. At the University of Chicago he set problems like the number of piano tuners in the city: we start from the number of inhabitants, we estimate how many families own a piano, how often they have it tuned and how many instruments a tuner can look after in a year. None of the numbers is known precisely, and yet the result often falls within a factor of two or three of the true value.

The reason is statistical. If an estimate is the product of many factors, each wrong by excess or by defect independently, the errors tend to compensate one another in part. It is best to reason with logarithms: the logarithm of the product is the sum of the logarithms, and the uncertainty of a sum of independent terms grows like the square root of the number of terms, as in the propagation in quadrature. Five factors, each uncertain by a factor of two, give a product uncertain by about $2^{\sqrt 5}$, that is by a factor close to five. In the worst case, with all the errors in the same direction, the factor would be $2^5 = 32$; that case, however, requires five independent errors all to go the same way, and it happens rarely.

The compensation has two limits. If one factor is much more uncertain than the others, like the flux of dust around a red dwarf, it dominates the result, and precision on the other factors is of little use. If moreover the errors are linked to one another, for example because all the factors were estimated with the same optimism, the compensation disappears. A good Fermi estimate declares its hypotheses also to allow someone else to recognise these cases.

## Check questions {#controllo}

::: esercizio The tile [base]
How many micrograms of cosmic dust fall in a year on a square tile with a side of 30 cm, with the flux estimated for {{pianeta}}?
>>> soluzione
The area is 0.09 m², so about $0.09 \times {{mg|0}} \approx 6$ micrograms a year.
:::

::: esercizio The dominant factor [medio]
If the flux of dust around the planet’s star were ten times that of the solar system, how would the estimate change? Why is it best to concentrate on this factor to improve the result?
>>> soluzione
The estimate would grow ten times, to about 250,000 tonnes a year. It is the most uncertain factor: reducing its uncertainty improves the result more than any refinement of the other factors, which are already known to within a factor of two or less.
:::
