---
id: m14
titolo: The clocks in the rocks
sottotitolo: How nuclear physics dates the system
tipo: ponte
livello: approfondisci
minuti: 50
luogo: raro:fossili
concetti: radiometric dating; protoplanetary disc; accretion; differentiation; classification of meteorites
fonti: C. T. Patterson, Age of Meteorites and the Earth, Geochimica et Cosmochimica Acta 10 (1956) 230-237; T. Kleine et al., Hf-W Chronology of the Accretion and Early Evolution of Asteroids, Geochimica et Cosmochimica Acta 73 (2009) 5150-5188; G. B. Dalrymple, The Age of the Earth, Stanford University Press, 1991, chapters 3 and 4; G. Faure, T. M. Mensing, Isotopes: Principles and Applications, 3rd edition, Wiley, 2005, chapters 10 and 16; Book of the galaxy, chapter “Meteorites, comets and asteroid samples”, section “The birth of the solar system”
---

## The principle {#principio}

A radioactive nuclide decays with a law that does not depend on temperature, pressure or chemical state.

The number of nuclei remaining after a time $t$ is

$$N = N_0 e^{-\lambda t} ,$$

with $\lambda$ the decay constant, linked to the half-life by $t_{1/2} = \ln 2/\lambda$.

The decay product accumulates, so the ratio of product to parent grows over time in a predictable way:

$$\frac{D}{N} = e^{\lambda t} - 1 , \qquad t = \frac{1}{\lambda}\ln\left(1 + \frac{D}{N}\right) .$$

Measuring the age therefore comes down to measuring two concentrations.

## The problem of the initial product {#iniziale}

The relation above assumes that at the beginning the product was absent, and this is almost never true.

The remedy is the isochron, which eliminates the problem without knowing it.

One measures several samples of the same rock, with different parent-to-product ratios, and uses a stable isotope of the product as a reference.

The equation becomes

$$\frac{D}{D_{\text{stable}}} = \left(\frac{D}{D_{\text{stable}}}\right)_0 + \frac{N}{D_{\text{stable}}}\left(e^{\lambda t} - 1\right) ,$$

that is, the equation of a straight line.

The points of the samples line up, the slope gives the age and the intercept gives the initial ratio.

The isochron is at once a measurement and a check: if the points do not line up, the system has not stayed closed and the dating does not hold.

## The clocks available {#orologi}

| System | Half-life | Useful interval | What it dates |
|---|---|---|---|
| carbon-14 | 5,730 years | up to 50,000 years | recent organic material |
| uranium-238 to lead-206 | 4.47 billion | over 1 million years | ancient rocks, meteorites |
| uranium-235 to lead-207 | 0.704 billion | over 1 million | as above, in parallel |
| rubidium-strontium | 48.8 billion | over 10 million | crustal rocks |
| potassium-argon | 1.25 billion | over 100,000 years | volcanic rocks |
| aluminium-26 to magnesium-26 | 0.717 million | first million years of the system | chondrules, refractory inclusions |
| hafnium-tungsten | 8.9 million | first tens of millions | differentiation of the bodies |

The last two rows are the ones that interest cosmochemistry.

Nuclides with half-lives of millions of years are extinct, that is, they no longer exist, and their original presence is deduced from the excess of the product.

They are therefore useless for absolute dating and precious for measuring brief intervals at the beginnings of the system.

## The chronology of the system {#cronologia}

By combining the clocks one obtains a sequence of events with a precision of a few hundred thousand years.

| Event | Time from the beginning |
|---|---|
| condensation of the refractory inclusions | 0, by definition |
| formation of the first chondrules | 0.5-1 million years |
| accretion of the first bodies | within 1 million |
| differentiation of the metallic bodies | 1-3 million |
| formation of most chondrules | 1-3 million |
| accretion of the parent bodies of the chondrites | 2-4 million |
| aqueous alteration in the carbonaceous ones | 3-6 million |
| end of the gaseous nebula | 3-5 million |

Two observations, which Bruno Esposito stresses.

**The differentiated bodies are older than the primitive bodies.** It seems a paradox and has a simple explanation. A body that forms earlier contains more aluminium-26, so it heats up more and melts. Bodies formed late had lost the source of heat and stayed cold.

**Everything happens in a few million years.** Building the bodies of a planetary system takes about a thousandth of its later history.

## The fossil deposit {#fossili}

Casimir Nowak takes the classes to the deposit of fossil stromatolites at the edge of the basin, where the method is applied in a different context.

The layers of the deposit have been dated with the potassium-argon method on interbedded volcanic ash levels, and the result gives an age of 1.84 billion years for the base and 1.79 for the top.

The thickness is 280 metres, so the deposition rate is

$$v = \frac{280}{5\times10^{7}} = 5.6\times10^{-6} \ \text{m/year} ,$$

that is, 5.6 micrometres a year.

The value is comparable with that of terrestrial stromatolites, which over the long term grow between one and a hundred micrometres a year.

The link with the chapter is that the same nuclear physics dates a meteorite of four and a half billion years and a sedimentary layer of two, with different methods chosen according to the interval.

## The common limit {#limite}

All the methods share one assumption: the system must have stayed closed, that is, it must not have lost or gained parent or product.

A later heating can drive out a gaseous product, such as argon, resetting the clock.

The reset is a defect when one is looking for the formation age, and a resource when one is looking for the date of a heating: dating a meteorite with potassium-argon gives the date of the last significant shock instead of that of its formation.

The two clocks together, therefore, give two pieces of information instead of one.

## Questions {#esercizi}

::: esercizio The isochron [avanzato]
Why does the isochron method eliminate the problem of the initial product?
>>> soluzione
Because by measuring several samples with different ratios one obtains a straight line: the slope gives the age and the intercept gives the initial ratio, which therefore need not be known in advance.
:::

::: esercizio Extinct nuclides [medio]
Why is aluminium-26 useful although it no longer exists?
>>> soluzione
Because its decay product, magnesium-26, remains in excess where aluminium was abundant. The excess measures how much of it was present at formation, and so how early the body formed.
:::

::: esercizio The paradox of the differentiated bodies [avanzato]
Why are melted bodies older than primitive ones?
>>> soluzione
Because the heat came from the decay of aluminium-26, which has a half-life of 717,000 years. A body formed early contained enough of it to melt; one formed three million years later had about an eighteenth of it and stayed cold.
:::

::: esercizio The two clocks [medio]
Why does dating a meteorite with two different methods give two pieces of information?
>>> soluzione
Because the uranium-lead system withstands heating and gives the formation age, while potassium-argon loses argon when the rock heats up, so it gives the date of the last significant thermal event.
:::
