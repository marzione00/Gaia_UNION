---
id: m09
titolo: The hydrogen threshold, derived
sottotitolo: From the fourth power to the minimum concentration, step by step
tipo: dimostrazione
livello: approfondisci
minuti: 50
luogo: raro:cristalli
concetti: methanogenesis; Gibbs energy under non-standard conditions; Henry's law; minimum energy threshold; syntrophy
fonti: B. Schink, Microbiology and Molecular Biology Reviews 61, 262 (1997); T. M. Hoehler et al., Geochimica et Cosmochimica Acta 62, 1745 (1998); Book of the galaxy, chapter “Hydrothermal vents and early metabolism”, section “Methanogenesis away from standard conditions”
c-gr: g/9.81
---

The deposit of gypsum crystals on the coast east of {{colonia}} is the place where Gunnar Eliasson works through the demonstration, because those crystals formed by evaporation of brines and make it possible to speak of extreme concentrations.

The derivation leads from the reaction to the threshold, and deserves to be followed in full.

## The starting point {#partenza}

The reaction is

$$\mathrm{CO_2} + 4\,\mathrm{H_2} \longrightarrow \mathrm{CH_4} + 2\,\mathrm{H_2O} ,$$

with a standard Gibbs energy of minus 130.6 kilojoules per mole at twenty-five degrees.

The actual energy is obtained by adding the term of the quotient:

$$\Delta G = \Delta G^\circ + RT \ln \frac{p_{\mathrm{CH_4}}}{p_{\mathrm{CO_2}} \, p_{\mathrm{H_2}}^4} .$$

## The passage to decimal logarithms {#logaritmi}

It is best to separate the contributions, because the dependence on hydrogen is the one of interest.

$$\ln \frac{p_{\mathrm{CH_4}}}{p_{\mathrm{CO_2}} \, p_{\mathrm{H_2}}^4} = \ln\frac{p_{\mathrm{CH_4}}}{p_{\mathrm{CO_2}}} - 4 \ln p_{\mathrm{H_2}}$$

Passing to decimal logarithms, with $\ln x = \ln 10 \cdot \log_{10} x$:

$$\Delta G = \Delta G^\circ + RT\ln 10 \, \log_{10}\frac{p_{\mathrm{CH_4}}}{p_{\mathrm{CO_2}}} - 4 RT \ln 10 \, \log_{10} p_{\mathrm{H_2}}$$

At twenty-five degrees the factor $RT \ln 10$ is

$$8.314\times10^{-3} \times 298.15 \times 2.3026 = 5.708 \ \text{kJ/mol} ,$$

and four times that value is 22.83 kilojoules per mole.

Every factor of ten less in hydrogen therefore shifts the energy by 22.83 kilojoules per mole towards less negative values.

## The threshold {#soglia}

Setting the pressures of methane and carbon dioxide equal, and requiring the energy to reach the usable threshold $\Delta G_{\min}$:

$$\Delta G_{\min} = \Delta G^\circ - 22.83 \, \log_{10} p_{\mathrm{H_2}}$$

$$\log_{10} p_{\mathrm{H_2}} = \frac{\Delta G^\circ - \Delta G_{\min}}{22.83}$$

With the threshold of minus twenty kilojoules per mole:

$$\log_{10} p_{\mathrm{H_2}} = \frac{-130.6 + 20}{22.83} = -4.844 ,$$

that is, $1.43\times10^{-5}$ bar.

The dissolved concentration follows from Henry’s law, with 0.78 millimoles per litre per bar:

$$c = 0.78\times10^{-3} \times 1.43\times10^{-5} = 1.1\times10^{-8} \ \text{mol/L} ,$$

that is, eleven nanomoles per litre.

The value coincides with the one measured in terrestrial sediments where methanogenesis prevails, and this coincidence is the result that the demonstration is meant to obtain.

## The table of the thresholds {#tabella}

The same calculation applies to the other anaerobic metabolisms, with their standard energies.

| Metabolism | ΔG° (kJ/mol) | Coefficient of H₂ | H₂ threshold (nmol/L) |
|---|---|---|---|
| nitrate reduction | −600 | 4 | negligible, below 10⁻¹⁵ |
| ferric iron reduction | −228 | 2 | negligible, below 10⁻⁸ |
| sulfate reduction | −152 | 4 | 1.3 |
| methanogenesis | −131 | 4 | 11 |
| acetogenesis | −95 | 4 | 405 |

The order of the right-hand column reproduces exactly the order of succession of the metabolisms in sediments, from the surface downwards: the nitrate reducers consume the hydrogen first, then those of iron, then those of sulfate, finally the methanogens, and the acetogens only where the others are missing.

The succession depends on thermodynamics instead of on competition for space or for nutrients, because thermodynamics decides which organism manages to work at the lowest concentration.

## Why the fourth power counts {#quarta}

The stoichiometric coefficient of hydrogen appears as a factor in front of the logarithmic term, so it decides the slope of the dependence.

| Coefficient | Shift per factor of ten in H₂ |
|---|---|
| 1 | 5.7 kJ/mol |
| 2 | 11.4 kJ/mol |
| 4 | 22.8 kJ/mol |
| 8 | 45.7 kJ/mol |

A metabolism that consumes more hydrogen per reaction is therefore more sensitive to its scarcity, and this explains why ferric iron reduction, which consumes two, has a lower threshold than sulfate reduction, which consumes four, in spite of an intermediate standard energy.

Eliasson closes the demonstration with this point, because it is the one that distinguishes those who have followed the calculation from those who have memorised the order of the metabolisms.

## Questions {#esercizi}

::: esercizio The threshold at ten kilojoules [base]
What hydrogen pressure corresponds to a threshold of ten kilojoules per mole instead of twenty?
>>> soluzione
$\log_{10} p = (-130.6 + 10)/22.83 = -5.28$, that is, $5.2\times10^{-6}$ bar, corresponding to about four nanomoles per litre.
:::

::: esercizio The order in the sediments [medio]
Why do sulfate reducers exclude methanogens, and these acetogens?
>>> soluzione
Because each group has a hydrogen threshold lower than the next, so it stays active where the other stops and keeps the concentration below the level that the other requires. The order depends on thermodynamics instead of on competition for space or nutrients.
:::

::: esercizio The weight of the coefficient [avanzato]
Verify that ferric iron reduction has a lower threshold than sulfate reduction in spite of an intermediate standard energy, and explain why.
>>> soluzione
For iron, with a coefficient of two, the factor is 11.4 kilojoules per mole and the threshold follows from $\log_{10} p = (-228 + 20)/11.4 = -18.2$, a value so low as to be irrelevant: the reduction stays favourable at any realistic concentration.
:::
