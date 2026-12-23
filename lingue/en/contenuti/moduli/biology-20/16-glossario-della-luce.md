---
id: m16
titolo: Glossary of light and photosynthesis
sottotitolo: The words of the notebook of the light, with the local values
tipo: glossario
livello: base
minuti: 35
luogo: minore:attrezzatura
concetti: photon; photosynthetically active radiation; pigment; carotenoid; compensation point; light saturation; photoinhibition; red edge; vegetation index
fonti: notebook of the light of {{colonia}}; H. Lambers et al., Plant Physiological Ecology, 3rd ed.; Book of the galaxy, chapter “Photosynthesis and the light of other stars”, section “Glossary”
c-gr: g/9.81
---

The store of the equipment of the greenhouses keeps the instruments cited in these entries, and the glossary reports for each one the value measured on {{pianeta}}.

## The quantities of the light {#grandezze}

| Term | Definition | Local value |
|---|---|---|
| irradiance | luminous energy per unit of surface and of time | 771 watts per square metre on average |
| photon flux density | photons per unit of surface and of time | 3,400 micromoles per square metre per second at midday |
| photosynthetically active radiation | the fraction between 400 and 700 nanometres | 42 per cent of the total irradiance |
| reflectance | fraction of the light sent back by a surface | 0.676 for the planet as a whole |

The second row contains the unit that the programme uses for the crops, because the photosynthesis counts photons instead of joules, and two photons of different energy produce the same photochemical effect.

| Term | Definition |
|---|---|
| photon | quantum of radiation, of energy equal to $hc/\lambda$ |
| micromole of photons | 6.022×10¹⁷ photons |
| spectrum of emission | distribution of the intensity with the wavelength |
| effective temperature | temperature of the equivalent black body, {{teff|0}} kelvins for {{stella}} |

The last row fixes the maximum of emission at 442 nanometres, so in the blue, and this is the principal difference with the Sun.

## The pigments {#pigmenti}

| Term | Definition | Absorption |
|---|---|---|
| chlorophyll a | pigment of the centre of reaction | 430 and 662 nanometres |
| chlorophyll b | accessory pigment | 453 and 642 |
| carotenoid | accessory and protective pigment | from 400 to 500 |
| phycobilin | pigment of red algae and cyanobacteria | from 500 to 650 |

The third row comprises the pigments that the crops of {{colonia}} produce in excess of the corresponding terrestrial ones, because they carry out the dissipation of the energy absorbed in excess.

| Term | Definition |
|---|---|
| antenna complex | set of pigments that gathers the light for a centre of reaction |
| centre of reaction | seat of the separation of charge |
| green window | interval of weak absorption between the maxima of the chlorophyll |
| regulated thermal dissipation | conversion into heat of the energy in excess |

The last row describes the mechanism that the acclimated plants strengthen, and the notebook of the light records that in the greenhouses it gets to dispose of forty per cent of the energy absorbed.

## The parameters of the curve {#parametri}

| Term | Definition | Value in the local crops |
|---|---|---|
| maximum assimilation | asymptotic value of the curve | 20 micromoles of carbon dioxide |
| constant of half saturation | irradiance that gives half of the maximum assimilation | 200 micromoles |
| respiration in the dark | consumption in the absence of light | 2 micromoles |
| point of compensation | irradiance at which the net assimilation goes to zero | 22 micromoles |
| irradiance of saturation | value beyond which the increase is negligible | 1,800 micromoles |

The fifth row is the quantity that determines the screening, because beyond that value the additional light increases the load with no increase of the yield.

| Derived quantity | Expression | Value |
|---|---|---|
| assimilation at 3,400 micromoles | $A_{max} I/(K+I)-R_d$ | 16.9 |
| assimilation at 2,000 | the same | 16.2 |
| gain between the two | difference | 0.7, equal to 4 per cent |

The last row justifies the net at twenty per cent: the light taken away costs less than four per cent of assimilation and reduces the photoinhibition.

## The biosignatures {#biosegnature}

| Term | Definition | Local value |
|---|---|---|
| red edge | jump of reflectance between 680 and 750 nanometres | present in the crops |
| vegetation index | ratio between difference and sum of two bands | 0.85 in the greenhouses |
| spectrum of action | assimilation as a function of the wavelength | measured with filters |
| biosignature | spectral characteristic attributable to life | the edge, with caution |

The last row carries the caution that the programme repeats: some minerals produce similar steps, so the edge is to be accompanied by other clues before being attributed to the photosynthesis.

| Comparison | Biological edge | Mineral step |
|---|---|---|
| amplitude of the jump | from 0.04 to 0.50 | usually below 0.15 |
| width of the passage | 40 nanometres | over 100 |
| seasonal variation | yes | no |

The last row is the most robust criterion, and the notebook of the light records that it requires observations repeated over time instead of a single spectrum.

## The instruments of the store {#strumenti}

| Instrument | Quantity measured | Uncertainty |
|---|---|---|
| quantum photodiode | photon flux density between 400 and 700 nanometres | 5 per cent |
| spectroradiometer | spectrum between 300 and 1,100 nanometres | 4 per cent |
| chamber of gas exchange | net assimilation | 8 per cent |
| extractor for pigments | chlorophyll and carotenoids per unit of surface | 10 per cent |
| transmissometer | transmittance of the nets | 2 per cent |

The third row has the greatest uncertainty among the routine measurements, and the notebook of the light records that it is also the measurement on which all the parameters of the curve depend.

| Derived quantity | Instruments necessary | Resulting uncertainty |
|---|---|---|
| point of compensation | chamber and photodiode | 12 per cent |
| apparent quantum yield | chamber and photodiode | 10 per cent |
| ratio between carotenoids and chlorophyll | extractor | 14 per cent |

The last row carries the widest uncertainty, because it arises from the ratio between two measurements affected by the same error of ten per cent, and the programme reduces it by repeating the extraction on three samples.

## Questions {#esercizi}

::: esercizio Photons instead of joules [base]
Why does the programme measure the light in micromoles of photons?
>>> soluzione
Because the photosynthesis counts photons: every photon absorbed above the threshold produces a separation of charge, independently of its energy, so the number of photons describes the effect better than the total energy.
:::

::: esercizio Saturation and screening [medio]
Why does the net at twenty per cent cost little in terms of assimilation?
>>> soluzione
Because the crops work beyond the irradiance of saturation: passing from 3,400 to 2,000 micromoles the assimilation descends from 16.9 to 16.2, that is, by four per cent, while the load to be dissipated falls by forty.
:::

::: esercizio Edge and step [avanzato]
Why is the seasonal variation the most robust criterion for distinguishing a biological edge?
>>> soluzione
Because the amplitude and the width of the passage can be imitated by minerals with steep bands of absorption, while the variation over time requires the reflecting surface to change extent or state. A mineral stays where it is; a photosynthetic cover grows, matures and regresses, so its edge varies in amplitude with the season. The criterion requires a series of observations, though, and a single spectrum does not allow it.
:::
