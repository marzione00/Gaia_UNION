---
id: m12
titolo: How much atmosphere a red-dwarf planet loses
sottotitolo: Estimate from the hydrodynamic escape and from the erosion
tipo: stima
livello: applica
minuti: 40
luogo: minore:meteorite
concetti: atmospheric loss; hydrodynamic escape; ultraviolet radiation; planetary magnetic field; pre-main-sequence phase
fonti: register of the dwarfs of {{colonia}}, estimates of loss; I. Ribas et al., The habitability of Proxima Centauri b, Astronomy and Astrophysics, 2016; Book of the galaxy, chapter “Habitability around red dwarfs”, section “With or without an atmosphere”
c-gr: g/9.81
---

The fragment of ferrous meteorite that marks the entrance of the field of telescopes carries the formula of the hydrodynamic escape engraved on it, and the estimate that follows applies it to the planets counted.

## The formula {#formula}

| Element | Content |
|---|---|
| mechanism | the extreme ultraviolet heats the high atmosphere, which expands and escapes |
| quantity that controls it | extreme ultraviolet flux |
| upper limit of the loss | all the energy absorbed goes into work against the gravity |
| expression | $\dot M=\eta\pi F R^3/(GM)$ |

The fourth row is the form that the programme uses, where $\eta$ is the efficiency with which the energy absorbed becomes escape, $F$ the extreme ultraviolet flux and $R$ and $M$ the radius and the mass of the planet.

| Quantity | Value for a terrestrial planet |
|---|---|
| efficiency | 0.1 |
| extreme ultraviolet flux at the Earth | 0.0046 watts per square metre |
| radius | 6.37×10⁶ metres |
| mass | 5.97×10²⁴ kilograms |

The four rows together give a loss of reference, and the following section calculates it.

## The calculation {#conto}

| Step | Operation | Result |
|---|---|---|
| numerator | efficiency times pi, times flux, times radius cubed | 3.74×10¹⁷ |
| denominator | gravitational constant times mass | 3.98×10¹⁴ |
| loss for the Earth today | ratio | 9.4×10² kilograms per second |
| in a billion years | multiplied by the time | 3.0×10¹⁹ kilograms |

The last row is to be compared with the mass of the terrestrial atmosphere, equal to 5.15×10¹⁸ kilograms, which the loss calculated exceeds by about six times.

| Observation | Content |
|---|---|
| the Earth preserves its own atmosphere | correct |
| the calculation gives an upper limit | yes, the real efficiency is smaller |
| the terrestrial magnetic field deflects the wind | yes |
| the terrestrial atmosphere is heavy | the nitrogen and the oxygen escape little |

The fourth row is the most important correction, because the hydrodynamic escape effectively drags away the light gases alone.

## The application to the planets of red dwarfs {#applicazione}

| Quantity | Planet in the habitable zone of a red dwarf |
|---|---|
| extreme ultraviolet flux, with respect to the Earth | 30 times |
| during the pre-main sequence | up to 300 times |
| present loss, with an efficiency of 0.1 | 2.8×10⁴ kilograms per second |
| loss during the pre-main sequence | 2.8×10⁵ |

The last row, maintained for three hundred million years, would give an overall loss of 2.7×10²¹ kilograms, that is, five hundred times the mass of the terrestrial atmosphere.

| Quantity | Value |
|---|---|
| mass of a terrestrial ocean | 1.4×10²¹ kilograms |
| loss calculated during the pre-main sequence | 2.7×10²¹ |
| ratio | 1.9 |
| interpretation | up to two oceans lost, with an efficiency of 0.1 |

The last row is an upper limit, and the register of the dwarfs records that realistic efficiencies, between 0.01 and 0.1, give from a fifth to two oceans.

## The hypotheses {#ipotesi}

| Assumption | Uncertainty |
|---|---|
| efficiency of the escape | an order of magnitude |
| ultraviolet flux during the pre-main sequence | a factor of three |
| duration of the pre-main sequence | a factor of two |
| composition of the initial atmosphere | unknown |

The first row dominates the result, and the programme considers it irreducible with no direct measurement on a planet in that phase.

| Efficiency | Oceans lost during the pre-main sequence |
|---|---|
| 0.01 | 0.19 |
| 0.03 | 0.57 |
| 0.10 | 1.9 |

The three rows cover the plausible interval, and Adeyemi records in the register of the dwarfs that the outcome changes qualitatively from one end to the other: with the maximum value a planet with a single oceanic mass stays dry, with the minimum it preserves four fifths of it.

## The comparison with the planets counted {#censiti}

| Planet | Extreme ultraviolet flux, with respect to the Earth | Loss calculated with an efficiency of 0.1 |
|---|---|---|
| the innermost of TRAPPIST-1 | over 100 | 9.4×10⁴ kilograms per second |
| the planet e of TRAPPIST-1 | about 35 | 3.3×10⁴ |
| Proxima b | about 30 | 2.8×10⁴ |
| a planet of an M1 star | about 8 | 7.5×10³ |

The last row is the only case in which the loss calculated stays below a tenth of the one of the first ones, and the register of the dwarfs records that one of the two atmospheres detected belongs precisely to a planet of a star of this class.

| Quantity | Planets of M0 and M1 stars | Of stars from M5 to M8 |
|---|---|---|
| loss calculated | 7.5×10³ kilograms per second | 9.4×10⁴ |
| ratio | 1 | 12.5 |
| atmospheres detected | 1 out of 3 | 0 out of 3 |

The last row is coherent with the first two, and the register records that three cases per class do not suffice in order to declare the correlation.

## What the upper limit means {#limite}

| Statement | Validity |
|---|---|
| the loss calculated is the effective value | wrong, it is a limit |
| the effective loss is lower or equal | correct |
| an atmosphere that survives the limit always survives | correct |
| an atmosphere that does not survive the limit is excluded | wrong |

The third row is the way in which the programme uses the calculation, because an upper limit allows the favourable cases to be declared safe instead of excluding the unfavourable ones.

| Planet | Loss at the limit in a billion years | Mass of the atmosphere detected | Outcome |
|---|---|---|---|
| the first with an atmosphere | 2.4×10²⁰ kilograms | about 6×10¹⁸ | survival not explained by the limit |
| the second with an atmosphere | 6.3×10²⁰ | about 4×10¹⁸ | the same |

The two rows show that the limit exceeds the mass detected by one or two orders of magnitude, and the register of the dwarfs records that the effective efficiency has therefore to be far smaller than a tenth or else the atmosphere has re-formed.

## Questions {#esercizi}

::: esercizio The loss of reference [base]
Calculate the loss by hydrodynamic escape of the Earth with an efficiency of 0.1.
>>> soluzione
$\dot M=0.1\cdot\pi\cdot0.0046\cdot(6.37\times10^{6})^3/(6.67\times10^{-11}\cdot5.97\times10^{24})=9.4\times10^{2}$ kilograms per second.
:::

::: esercizio Why the Earth is not emptied [medio]
Why does the calculation give a loss six times the terrestrial atmosphere in a billion years?
>>> soluzione
Because it is an upper limit: it assumes that a tenth of the ultraviolet energy absorbed goes entirely into work against the gravity and that the atmosphere is dragged away as a whole. In reality the efficiency is far smaller, the magnetic field deflects part of the wind and the heavy gases such as the nitrogen are not dragged.
:::

::: esercizio The water balance [avanzato]
Why does the efficiency of the escape decide the outcome of the sum?
>>> soluzione
Because the loss is compared with the water available, typically one oceanic mass for a rocky planet of terrestrial dimensions. With an efficiency of 0.1 the pre-main sequence of a small red dwarf removes 1.9 oceans and the planet stays dry; with an efficiency of 0.01 it removes 0.19 of them and preserves four fifths. An order of magnitude of uncertainty therefore produces two opposite conclusions, and for this reason the programme considers the measurement of the atmospheres more informative than the calculation.
:::
