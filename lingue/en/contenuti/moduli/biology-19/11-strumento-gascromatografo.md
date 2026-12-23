---
id: m11
titolo: The gas chromatograph of the outpost
sottotitolo: How the dissolved gases are measured and what falsifies the result
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: reaction quotient; free energy; chemosynthesis; minimum energy threshold; final electron acceptor
fonti: manual of the instruments of {{colonia}}; T. M. McCollom, E. L. Shock, Geochemical constraints, 1997; Book of the galaxy, chapter “Respiration, fermentation and chemosynthesis”, section “How much energy is enough to live”
c-gr: g/9.81
---

The outpost on the edge of the field of chimneys houses the gas chromatograph, placed there to reduce the time between the sampling and the measurement.

## The principle {#principio}

| Component | Function |
|---|---|
| capillary column | it separates the gases according to their affinity with the stationary phase |
| carrier gas | it takes the sample along the column |
| thermal conductivity detector | it measures the inorganic gases |
| flame ionisation detector | it measures the hydrocarbons |
| integrator | it converts the peaks into concentrations |

The first row performs the separation: every gas crosses the column in a characteristic time, and the time of retention identifies it.

| Gas | Time of retention | Detector |
|---|---|---|
| hydrogen | 1.2 minutes | thermal conductivity |
| nitrogen | 2.1 | thermal conductivity |
| methane | 3.4 | flame ionisation |
| carbon dioxide | 5.8 | thermal conductivity |
| hydrogen sulphide | 7.2 | thermal conductivity |

The first row comes out first because the hydrogen is the lightest gas and the least retained, and its measurement is also the most important for the energetic calculations.

## The extraction of the dissolved gases {#estrazione}

| Step | Operation |
|---|---|
| 1 | sampling in a pressurised bottle, with no head space |
| 2 | transfer into a gas-tight syringe |
| 3 | equilibration with a known volume of inert gas |
| 4 | injection of the head space into the chromatograph |
| 5 | calculation of the original concentration from the constants of solubility |

The fifth step requires the constants of Henry at the temperature of the equilibration, and the register of the yields reports them in an appendix because they vary with the salinity of the fluid.

| Gas | Constant of Henry at 25 degrees | Variation between 0 and 50 degrees |
|---|---|---|
| hydrogen | 7.8×10⁻⁴ moles per litre and bar | factor of 1.3 |
| methane | 1.4×10⁻³ | factor of 2.1 |
| carbon dioxide | 3.4×10⁻² | factor of 3.2 |

The last row shows the strongest dependence on the temperature, and its measurement therefore requires the temperature of equilibration to be known to within one degree.

## What falsifies the measurement {#falsa}

| Problem | Effect | Remedy |
|---|---|---|
| depressurisation of the sample | loss of the poorly soluble gases | bottles that close at depth |
| head space in the bottle | partition of the gases | complete filling |
| contamination from air | spurious nitrogen and oxygen | measurement of the nitrogen as a control |
| drift of the detector | concentrations systematically wrong | standard at every series |

The first row is the problem that caused the loss of nine samples in the first two seasons, and the hydrogen, the least soluble of the gases measured, is the one that escapes first.

| Control with the nitrogen | Interpretation |
|---|---|
| nitrogen conforming to the solubility expected | sample intact |
| nitrogen in excess | contamination from air |
| nitrogen in deficit | loss of gas, sample compromised |

The second row identifies the contamination in a quantitative way: the excess of nitrogen measures the volume of air that has entered, and the correction on the other gases is calculated accordingly.

## Calibration {#taratura}

| Operation | Frequency |
|---|---|
| standard mixture with five gases | at every series |
| blank with carrier gas | at every series |
| check of the times of retention | weekly |
| replacement of the column | at 400 injections |

The first row supplies the factors of response, and the register of the yields records that the standard mixture comes from outside and is not renewed on the spot, with four residual canisters equal to about six hundred series.

Oyola records that the precision of the instrument, equal to two per cent on the hydrogen, is far higher than that with which the temperature of the fluids along the conduit is known, so the uncertainty on the energetic calculation comes from the field instead of from the laboratory.

## The balance of the measurements {#bilancio}

| Quantity | Value |
|---|---|
| samples analysed in four seasons | 214 |
| samples rejected for depressurisation | 9 |
| samples rejected for contamination from air | 14 |
| series with the standard out of tolerance | 3 |

The third row is the commonest cause of rejection, and it derives almost always from the transfer into the syringe, which the protocol now carries out under a flow of inert gas.

| Change to the protocol | Effect |
|---|---|
| transfer under inert gas | rejections for air from 11 to 3 in 100 |
| bottles that close at depth | rejections for depressurisation brought to zero |
| double sampling for every point | it allows a lost sample to be replaced |

The last row is the simplest device and the most effective in a campaign, because a second sampling costs a few minutes while a return to the chimney costs a day of march.

## What the instrument does not measure {#nonmisura}

| Quantity | Measured |
|---|---|
| dissolved gases | yes |
| ions in solution | no, it requires other methods |
| isotopic ratios | no, it requires a spectrometer |
| volatile organic compounds | yes, with the flame detector |
| dissolved phosphorus and nitrogen | no |

The last row is the gap that delayed the discovery of the limit of phosphorus: the programme had the gases available with a precision of two per cent and the nutrients with estimates from the literature, and the first direct measurement arrived only in the third season.

| Method for the nutrients | State |
|---|---|
| colorimetry of the phosphorus | available, in use since the third season |
| colorimetry of the nitrogen | available |
| analysis of the major ions | by titration |

The first row supplied the value of 0.2 micromoles per litre on which the estimate of the biomass rests, and the register of the yields records that that number changed the conclusion of the programme more than any measurement of gas.

## Questions {#esercizi}

::: esercizio The first peak [base]
Why does the hydrogen come out of the column first?
>>> soluzione
Because it is the lightest gas and the least retained by the stationary phase: it crosses the column in the shortest time, equal to 1.2 minutes.
:::

::: esercizio The control with the nitrogen [medio]
How is a contamination from air recognised?
>>> soluzione
From the nitrogen: if its concentration exceeds the one expected from the solubility at the temperature of the sampling, the difference measures the volume of air that has entered and allows the other gases to be corrected.
:::

::: esercizio Where the uncertainty lies [avanzato]
Why does the uncertainty on the energetic calculation come from the field instead of from the laboratory?
>>> soluzione
Because the precision of the instrument on the hydrogen is two per cent, which translates into less than one kilojoule per mole on the energy, while the temperature of the fluids along the conduit is known to within a few degrees and its variation shifts the energy by some kilojoules per mole. The chain of measurement is therefore limited by the survey in the field, and perfecting the instrument would not improve the result.
:::
