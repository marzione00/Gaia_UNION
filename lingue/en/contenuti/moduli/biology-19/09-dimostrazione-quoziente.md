---
id: m09
titolo: Where the correction for the quotient comes from
sottotitolo: Demonstration of the dependence of the free energy on the concentrations
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:camini
concetti: free energy; reaction quotient; minimum energy threshold; chemosynthesis; redox couple
fonti: P. W. Atkins, J. de Paula, Physical Chemistry, 10th ed., chapter 6; B. Schink, Energetics of syntrophic cooperation, 1997; Book of the galaxy, chapter “Respiration, fermentation and chemosynthesis”, section “How much energy is enough to live”
c-gr: g/9.81
---

The main chimney of the northern field has a service platform on which the programme works during the samplings, and the derivation that follows was written there.

## The starting point {#partenza}

| Quantity | Definition |
|---|---|
| chemical potential of a species | free energy per mole in those conditions |
| standard state | conventional reference, unit activity |
| activity | effective concentration or pressure, dimensionless |

The third row introduces the quantity that appears in the formula, and for dilute solutions it coincides with the concentration expressed in moles per litre.

For a species in a dilute solution it holds that

$$\mu=\mu^\circ+RT\ln a$$

| Element | Meaning |
|---|---|
| $\mu^\circ$ | chemical potential in the standard state |
| $RT$ | 2.66 kilojoules per mole at 320 kelvins |
| $\ln a$ | logarithm of the activity |

The second row supplies the factor of scale of the correction: every factor of ten in the activity shifts the potential by 6.1 kilojoules per mole.

## From the species to the reaction {#reazione}

For a generic reaction, the free energy is the sum of the potentials of the products minus that of the reagents, each multiplied by its own coefficient.

| Passage | Result |
|---|---|
| sum of the standard terms | $\Delta G^{\circ}$ |
| sum of the logarithmic terms | $RT\ln Q$ |
| total | $\Delta G=\Delta G^{\circ}+RT\ln Q$ |

The second row defines the quotient of reaction as the product of the activities of the products divided by that of the reagents, each raised to its own stoichiometric coefficient.

| Reaction | Quotient |
|---|---|
| $\mathrm{A}+\mathrm{B}\to\mathrm{C}$ | $a_\mathrm C/(a_\mathrm A a_\mathrm B)$ |
| $\mathrm{A}+4\,\mathrm{B}\to\mathrm{C}+2\,\mathrm{D}$ | $a_\mathrm C a_\mathrm D^2/(a_\mathrm A a_\mathrm B^4)$ |

The second row shows the effect of the coefficients: a reagent with a coefficient of four appears raised to the fourth power, so its scarcity weighs four times more.

## The case of the methanogenesis {#metanogenesi}

The reaction is

$$\mathrm{CO_2}+4\,\mathrm{H_2}\longrightarrow\mathrm{CH_4}+2\,\mathrm{H_2O}$$

and the quotient, with the water at unit activity, is worth

$$Q=\frac{p_\mathrm{CH_4}}{p_\mathrm{CO_2}\,p_\mathrm{H_2}^4}$$

| Quantity | Value in the chimneys |
|---|---|
| pressure of methane | 0.1 bars |
| pressure of carbon dioxide | 0.1 bars |
| pressure of hydrogen | 10⁻⁴ bars |
| quotient | 10¹⁶ |

The last row follows from the three preceding ones: the ratio between methane and carbon dioxide is worth one, and the hydrogen raised to the fourth power contributes 10⁻¹⁶ to the denominator.

| Step | Value |
|---|---|
| natural logarithm of the quotient | 36.8 |
| correction at 320 kelvins | +98 kilojoules per mole |
| standard energy | −131 |
| energy available | −33 |

The last row is the result, and the register of the yields records that a quarter of the standard value survives the correction.

## The weight of the coefficients {#coefficienti}

| Variation | Effect on the quotient | Effect on the energy |
|---|---|---|
| hydrogen multiplied by ten | divided by 10⁴ | −24.5 kilojoules per mole |
| methane multiplied by ten | multiplied by 10 | +6.1 |
| carbon dioxide multiplied by ten | divided by 10 | −6.1 |

The first row shows why the hydrogen is the quantity to be measured with the greatest care: its coefficient of four amplifies every variation, and an error of a factor of two on its pressure shifts the energy by seven kilojoules per mole.

| Pressure of hydrogen | Energy available |
|---|---|
| 10⁻³ bars | −57 kilojoules per mole |
| 10⁻⁴ bars | −33 |
| 10⁻⁵ bars | −8 |
| 10⁻⁶ bars | +16, reaction unfavourable |

The third row falls below the threshold and the fourth inverts the sign, so the hydrogen determines on its own whether the metabolism is possible.

## What the formula requires {#richiede}

| Assumption | Effect if it fails |
|---|---|
| dilute solutions, activity equal to the concentration | growing error with the ionic strength |
| uniform temperature | in the chimneys it varies by sixty degrees |
| local equilibrium of the dissolved gases | in the rapid flows it is not reached |

The second row is the principal limitation in the application to the chimneys: the temperature changes along the conduit, so the energy available is to be calculated for each stretch instead of once alone.

| Stretch of the conduit | Temperature | Energy available |
|---|---|---|
| outlet | 138 degrees | −29 kilojoules per mole |
| at ten metres | 94 degrees | −32 |
| at fifty metres | 61 degrees | −34 |

The three rows differ little, because the corrective term grows with the temperature while the standard energy becomes less negative, and the two effects compensate in part.

Valbuena records in the register of the yields that this compensation is a piece of luck of the case and not a rule, and that the programme calculates the energy for every stretch all the same instead of trusting a single value.

## The use in the field {#campo}

| Step of the procedure | Instrument |
|---|---|
| sampling of the fluid under pressure | bottle that closes at depth |
| measurement of the dissolved gases | gas chromatograph of the outpost |
| measurement of the temperature | immersion probe |
| calculation of the quotient | spreadsheet of the register |

The first step is the most delicate, because a depressurisation releases the dissolved gases and falsifies every later measurement: the programme lost nine samples in the first two seasons for this reason.

| Quantity | Value before the correction | After |
|---|---|---|
| hydrogen measured on a depressurised sample | 0.4 millimoles per litre | 2.8 |
| energy calculated | −18 kilojoules per mole | −33 |

The second row shows the effect of the error: a badly taken sample leads to the conclusion that the metabolism is at the limit of the threshold instead of amply above it.

## The case of a reaction in solution {#soluzione}

| Reaction | Quotient |
|---|---|
| sulphate with hydrogen | $a_\mathrm{H_2S}/(a_\mathrm{SO_4}\,p_\mathrm{H_2}^4)$ |

The form is analogous to that of the methanogenesis, with the sulphate in solution in place of the gaseous carbon dioxide, and the hydrogen appears again raised to the fourth power.

| Quantity in the fluids | Value |
|---|---|
| sulphate | 4.2 millimoles per litre |
| hydrogen sulphide | 5.1 millimoles per litre |
| hydrogen | 10⁻⁴ bars |
| quotient | 1.2×10¹⁶ |

The last row is similar to that of the methanogenesis, and the reason is that the dominant term is the same: the hydrogen to the fourth power.

| Step | Value |
|---|---|
| standard energy | −147 kilojoules per mole |
| correction | +98 |
| energy available | −49 |

The last row is to be divided by the eight electrons of the reaction, giving six kilojoules per electron, and the register of the yields reports both values because the threshold applies to the complete reaction instead of to the single electron.

## Questions {#esercizi}

::: esercizio The scale factor [base]
By how much does the free energy shift for every factor of ten in the activity of a reagent with a unit coefficient?
>>> soluzione
By 6.1 kilojoules per mole at 320 kelvins, equal to $RT\ln 10$ with $RT$ equal to 2.66 kilojoules per mole.
:::

::: esercizio The weight of the hydrogen [medio]
Why is the hydrogen to be measured with more care than the other species?
>>> soluzione
Because it appears with a coefficient of four: every factor of ten in its pressure shifts the quotient by four orders of magnitude and the energy by 24.5 kilojoules per mole, while the other species, with a unit coefficient, shift it by 6.1.
:::

::: esercizio The compensation [avanzato]
Why does the energy available vary little between the outlet and the fifty metres?
>>> soluzione
Because two opposite effects compensate. As the temperature rises the corrective term $RT\ln Q$ grows in absolute value, reducing the margin, while the standard free energy of the methanogenesis becomes less negative as the temperature falls. In the stretch considered the two courses almost cancel each other, and the near constancy observed is a numerical coincidence instead of a general property.
:::
