---
id: m17
titolo: Report on the measurement of a standard potential
sottotitolo: How a potential is determined and how it is reported
tipo: relazione
livello: approfondisci
minuti: 45
luogo: sito:spedizione
concetti: standard reduction potential; electromotive force; Nernst equation; standard hydrogen electrode; overpotential
fonti: A. J. Bard, R. Parsons, J. Jordan, Standard Potentials in Aqueous Solution, Marcel Dekker, 1985; A. J. Bard, L. R. Faulkner, Electrochemical Methods, 2nd edition, Wiley, 2001, chapters 1 and 2; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapter 22; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 6C; Book of the galaxy, chapter “Oxidation, reduction and electrochemistry”, section “Standard reduction potentials”
---

## Aim {#scopo}

The standard potential is determined for the couple formed by the local manganese ore and the manganese(II) ion, because the ore of the mine of {{colonia}} contains a mixed oxide phase that the tables do not report.

Beatrix Keller’s department needs the value to decide whether the manganese can be separated electrolytically together with the zinc or requires a circuit of its own.

The report is the one deposited in the electrode notebook, and Tove Lindqvist uses it in class as an example of a determination carried out on a system that is not tabulated.

## Method {#metodo}

A cell is built with the electrode under study and a silver and silver chloride reference electrode in saturated potassium chloride, of known potential equal to plus 0.197 volts with respect to the standard hydrogen electrode at 25 degrees.

The electrode under study is a disc of the compacted and sintered ore, with a platinum contact, mounted in resin with an exposed area of 0.50 square centimetres.

The measurements are made at five concentrations of the manganese(II) ion, between 0.0010 and 0.50 molar, in 0.50 molar sodium sulfate as supporting electrolyte, at pH 2.0 and at 25.0 degrees, under a flow of nitrogen.

The voltage is read with a voltmeter with an impedance above 100 gigaohms, after thirty minutes of settling.

## Data {#dati}

| $[\mathrm{Mn^{2+}}]$ (M) | $\log[\mathrm{Mn^{2+}}]$ | Measured voltage (V) | $E$ vs SHE (V) |
|---|---|---|---|
| 0.0010 | −3.00 | 1.018 | 1.215 |
| 0.0050 | −2.30 | 0.997 | 1.194 |
| 0.0200 | −1.70 | 0.980 | 1.177 |
| 0.100 | −1.00 | 0.959 | 1.156 |
| 0.500 | −0.30 | 0.938 | 1.135 |

The column referred to the standard hydrogen electrode is obtained by adding 0.197 volts to the measured voltage, because the electrode under study turned out positive with respect to the reference.

Every value is the average of three measurements on three different discs, with a standard deviation of 0.004 volts.

## Analysis {#elaborazione}

The half-reaction expected, for a manganese(IV) oxide, is

$$\mathrm{MnO_2(s)} + 4\,\mathrm{H^+} + 2\,\mathrm{e^-} \rightleftharpoons \mathrm{Mn^{2+}} + 2\,\mathrm{H_2O} ,$$

with two electrons exchanged, so the Nernst equation predicts

$$E = E^\circ - \frac{0.0592}{2}\log\frac{[\mathrm{Mn^{2+}}]}{[\mathrm{H^+}]^4} .$$

At constant pH the term of the hydrogen ions is a constant, and the dependence on the concentration of manganese has a slope of minus 0.0296 volts per decade.

The regression of the data gives a slope of minus 0.0296 volts per decade, with a coefficient of determination of 0.9999. The agreement with the theoretical value is exact to the third figure, and confirms that the half-reaction involves two electrons and that the system is at equilibrium.

The intercept, extrapolated to $\log[\mathrm{Mn^{2+}}] = 0$, is 1.126 volts. Correcting for the pH term, which at pH 2.0 is $(0.0592/2) \times 4 \times 2.0 = 0.237$ volts, one obtains

$$E^\circ = 1.126 + 0.237 = 1.363 \ \text{V} .$$

## Comparison {#confronto}

The tabulated value for pure manganese dioxide, in the form of pyrolusite, is plus 1.224 volts.

The measured value, 1.363 volts, is greater by 0.139 volts, and the discrepancy requires an explanation because it is more than thirty times the experimental uncertainty.

The report considers three hypotheses.

The first is the composition. The local ore is a mixed oxide, with ten per cent of iron and four of aluminium in substitution, and a mixed oxide has an activity different from that of the pure oxide. An activity below one shifts the potential towards less positive values, that is, in the direction opposite to the one observed.

The second is the crystalline form. Manganese dioxide exists in at least six forms, with potentials that differ by up to 0.2 volts: the tabulated pyrolusite is the beta form, and the local ore, according to diffractometry, is mainly in the gamma form.

The third is the non-ideality of the electrolyte, which at an ionic strength of 1.5 molar is considerable, and which the report estimates at 0.02 volts.

The second hypothesis is the most plausible, and the check proposed consists in repeating the measurement on a synthetic sample of the gamma form, pure, which the laboratory can prepare in two weeks.

## The operational conclusion {#operativa}

Whatever the cause of the discrepancy, the value measured is the one that the department has to use, because it describes the ore that the plant treats.

A potential of plus 1.363 volts places the couple above oxygen, which stands at plus 1.23: the manganese dioxide of the local ore is a stronger oxidising agent than oxygen, and on paper it could dissolve in acid by oxidising the water and releasing oxygen.

In practice that reaction is so slow that the oxide stays as it is, and the consequence for the plant is that manganese cannot be leached in acid without a reducing agent. The leaching requires the addition of iron(II) sulfate, which reduces the manganese to manganese(II), and the procedure was modified accordingly.

Beatrix notes in the notebook that the potential by itself would have deceived: anyone stopping at thermodynamics would have designed a leaching without a reducing agent, and would have discovered the problem after the first batch.

## Questions {#esercizi}

::: esercizio The slope as a check [medio]
Why does the slope of minus 0.0296 volts per decade confirm the mechanism?
>>> soluzione
Because it corresponds to $0.0592/n$ with $n = 2$, that is, to the number of electrons of the hypothesised half-reaction. A different slope would indicate a different number of electrons or a system out of equilibrium.
:::

::: esercizio The pH correction [avanzato]
Why does the intercept have to be corrected for the pH term, and by how much at pH 2.0?
>>> soluzione
Because the half-reaction involves four hydrogen ions, which appear in the quotient. The correction is $(0.0592/2) \times 4 \times \mathrm{pH} = 0.237$ volts at pH 2.0.
:::

::: esercizio The three hypotheses [avanzato]
Which three causes does the report consider for a discrepancy of 0.139 volts from the tabulated value, and which check distinguishes them?
>>> soluzione
The composition of the mixed oxide, which acts in the opposite direction, the crystalline form and the non-ideality of the electrolyte. The check proposed is the measurement on a pure synthetic sample of the crystalline form observed, which isolates the contribution of the form.
:::

::: esercizio The operational consequence [medio]
What does a potential of plus 1.363 volts imply for the leaching of the ore?
>>> soluzione
That the oxide is a stronger oxidising agent than oxygen: thermodynamics would allow it to dissolve by oxidising the water, and the slowness of the reaction prevents it. The leaching requires a reducing agent, for example iron(II) sulfate, to bring the manganese to its soluble manganese(II) state.
:::
