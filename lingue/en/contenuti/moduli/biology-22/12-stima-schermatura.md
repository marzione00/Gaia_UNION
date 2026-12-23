---
id: m12
titolo: How much shielding the greenhouses need
sottotitolo: Estimate from the local flux and from the requirement of the crops
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: stellar flux; albedo; radiative balance; equilibrium temperature
fonti: notebook of the zone of {{colonia}}, balances of the greenhouses; H. Lambers et al., Plant Physiological Ecology, 3rd ed., chapter 2; Book of the galaxy, chapter “The habitable zone”, section “The equilibrium temperature”
c-gr: g/9.81
c-fluxp: 100*flux
---

The fragment of meteorite set at the entrance of greenhouse one marks the point of reference of the irradiance, and the estimate that follows starts from the measurements gathered there.

## The starting data {#dati}

| Quantity | Value |
|---|---|
| flux at midday outside | 3,010 watts per square metre |
| fraction useful to the photosynthesis | 0.40 |
| photosynthetically useful flux | 1,204 watts per square metre |
| corresponding photon flux density | 5,350 micromoles per square metre per second |
| irradiance of saturation of the crops | 1,800 micromoles |

The last row is the value beyond which the additional light increases the load with no increase of the yield, and the ratio with the preceding row is worth 2.97.

| Quantity | Value |
|---|---|
| fraction to be screened in order to stay at the saturation | 0.66 |
| fraction to be screened in order to stay at twenty per cent above the saturation | 0.60 |
| screening installed | 0.62 |

The last row falls between the two preceding ones, and the notebook of the zone records that the margin of twenty per cent serves to cover the days with dust in suspension.

## The thermal balance {#termico}

| Term | Value per square metre of greenhouse |
|---|---|
| incident flux at midday | 3,010 watts |
| transmitted by the screening | 1,144 |
| reflected by the covering | 206 |
| absorbed by the crops and by the ground | 938 |
| dissipated by evaporation | 412 |
| to be disposed of with the system of cooling | 526 |

The last row is the load that sizes the installation, and with 640 square metres of greenhouses it is worth 337 kilowatts at the peak.

| Comparison | Value |
|---|---|
| load at the peak | 337 kilowatts |
| mean load over the local day | 142 |
| installed power of the cooling | 380 |
| margin | 1.13 |

The last row is the margin that the programme considers the minimum acceptable, and the notebook of the zone records that a less thorough screening would cancel it.

## The hypotheses {#ipotesi}

| Assumption | Uncertainty |
|---|---|
| photosynthetically useful fraction of the flux | 8 per cent |
| conversion into micromoles | 5 per cent |
| irradiance of saturation of the crops | 15 per cent |
| fraction dissipated by evaporation | 20 per cent |

The third row has the greatest effect on the screening required, because it enters directly into the ratio that determines it.

| Irradiance of saturation | Screening required |
|---|---|
| 1,530 micromoles | 0.71 |
| 1,800 | 0.66 |
| 2,070 | 0.61 |

The three rows cover the interval of uncertainty and give screenings between 0.61 and 0.71, and the installed value of 0.62 is at the lower limit: the programme chose it in order to leave a margin on the overcast days.

## The comparison with the Earth {#terra}

| Quantity | {{pianeta}} | Earth |
|---|---|---|
| flux at midday | 3,010 watts per square metre | 1,000 |
| photon flux density | 5,350 micromoles | 2,000 |
| ratio with the saturation | 2.97 | 1.11 |
| screening necessary | 0.62 | none |

The last row describes the most evident practical difference between the two cases, and the notebook of the zone traces it back to the flux of {{fluxp|0}} per cent of the terrestrial one.

| Consequence | Content |
|---|---|
| the screening is permanent | yes, on all the greenhouses |
| the cooling is the greatest energetic load of the colony | yes, 38 per cent of the consumption |
| the flux in excess is usable | yes, with photovoltaic panels on the screening |

The last row describes the choice adopted: the screening of the greenhouses is constituted of photovoltaic panels, which take light away from the crops and supply the energy of the cooling.

Obiora records in the notebook of the zone that this solution closes the balance: the flux that makes the planet uninhabitable feeds the installation that makes the greenhouses habitable.

## The energy balance of the colony {#bilancio}

| Item | Mean power | Fraction |
|---|---|---|
| cooling of the greenhouses | 142 kilowatts | 38 per cent |
| life support and pressurisation | 94 | 25 |
| lighting and instruments | 61 | 16 |
| workshop and drilling | 45 | 12 |
| reserve | 34 | 9 |

The first row is the greatest item, and the notebook of the zone records that on a cold planet it would be replaced by the heating with a similar order of magnitude.

| Source | Installed power | Mean production |
|---|---|---|
| panels on the screening of the greenhouses | 240 kilowatts | 98 |
| panels on the roof of the settlement | 620 | 254 |
| radioisotope generator | 32 | 32 |
| overall | 892 | 384 |

The last row passes the mean consumption of 376 kilowatts by little only because the radioisotope generator works continuously, and the programme reserves it for the life support.

## What the estimate decides {#decide}

| Decision | Quantity used |
|---|---|
| fraction of screening | ratio between photon flux and saturation |
| surface of the panels | the same surface as the screening |
| power of the cooling | load at the peak with a margin |
| programming of the harvests | mean seasonal flux |

The second row describes the choice that unites the two functions, and the notebook of the zone records that the panels are to be sized on the light to be taken away instead of on the energy to be produced.

| Configuration | Surface | Energy produced | Light taken away |
|---|---|---|---|
| screening at 62 per cent, all in panels | 640 square metres | 98 mean kilowatts | correct |
| screening at 62 per cent, half net and half panels | 640 | 49 | correct |
| panels beyond the screening necessary | 900 | 138 | excessive, yield in decline |

The last row is the configuration that the programme has excluded, because increasing the panels beyond the screening required would take useful light away from the crops.

## Questions {#esercizi}

::: esercizio The screening required [base]
Which fraction of the flux is to be screened in order to stay at the saturation of the crops?
>>> soluzione
Sixty-six per cent: the external photon flux density is worth 5,350 micromoles against the 1,800 of the saturation, that is, 2.97 times.
:::

::: esercizio The load of cooling [medio]
Why is the cooling the greatest energetic load of the colony?
>>> soluzione
Because the greenhouses have to dispose of 526 watts per square metre at the peak over 640 square metres, that is, 337 kilowatts, and the difference between the internal temperature required by the crops and the forty-eight mean degrees outside prevents the passive exchange.
:::

::: esercizio The screening that produces energy [avanzato]
Why is the screening made of photovoltaic panels?
>>> soluzione
Because the light to be taken away and the energy to be supplied are two faces of the same balance. The crops receive 2.97 times the light that they know how to use, so sixty-two per cent is to be intercepted in any case. Intercepting it with a net would disperse it as heat above the greenhouse; intercepting it with panels converts twenty per cent of it into electricity, and that electricity feeds the cooling that the remaining flux makes necessary. The same surface therefore resolves two problems, and the programme records it as the reason why the net consumption of the greenhouses stays sustainable.
:::
