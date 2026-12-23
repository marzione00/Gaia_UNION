---
id: m17
titolo: Field report on the Blue Spring
sottotitolo: A scientific writing assignment with real data and a marking grid
tipo: relazione
livello: approfondisci
minuti: 90
luogo: sito:avamposto
concetti: neutrality; temperature dependence of the ionic product; pH and pOH; carbonate equilibria and precipitation of limestone; measuring pH with the glass electrode; Henry's law
fonti: IUPAC, Measurement of pH. Definition, standards, and procedures, Pure and Applied Chemistry 74 (2002) 2169-2200; A. V. Bandura, S. N. Lvov, Journal of Physical and Chemical Reference Data 35 (2006) 15-30; the data of the spring are invented, built on the model of the neutral-chloride waters of Yellowstone
c-pk92: 12.417+(92-90)*(12.252-12.417)/10
c-pn92: pk92/2
c-poh: pk92-7.9
c-rat: round(10^(7.9-poh)/100)*100
---
## The brief {#consegna}

The inhabited outpost nearest to the colony houses the field laboratory, where the technicians write the reports that end up in the archive of {{colonia}}. Hana Rautio entrusts the students with a field report on the Blue Spring, one of the springs of the geyser family described in the register of the springs. The report has to answer a precise question: *is the water of the Blue Spring acidic, neutral or basic at the temperature at which it comes out, and why does its pH change when it is taken to the laboratory?*

The report is from 800 to 1200 words long, plus tables and graphs, and is written for a reader who knows basic chemistry but took no part in the sampling.

## The data {#dati}

The data were collected by a team from the laboratory on a windless morning.

| Quantity | Value | Notes |
|---|---|---|
| Temperature at the mouth | 92 °C | resistance thermometer, uncertainty 0.5 °C |
| pH at the mouth | 7.9 | glass electrode with automatic temperature compensation, calibrated with two buffers at 25 °C |
| pH in the laboratory, closed vial, at 25 °C | 8.4 | measured after cooling, with the vial just opened |
| pH in the laboratory, vial open for an hour, at 25 °C | 8.9 | the vial stayed open to the filtered air of the laboratory |
| Alkalinity | 1.8 mmol/L | titration with hydrochloric acid to pH 4.5 |
| Chloride | 520 mg/L | laboratory analysis |
| Sulfate | 45 mg/L | laboratory analysis |
| Silica | 310 mg/L | as $\mathrm{SiO_2}$; in solution it is silicic acid, a weak acid |

The ionic product of water is $10^{-12.42}$ at 90 °C and $10^{-12.25}$ at 100 °C; for 92 °C one can interpolate linearly.

## The structure required {#struttura}

1. **Title**, informative: it says what was measured and where.
2. **Summary** of five lines at most, with the question, the method and the main answer.
3. **Introduction**: why the question is interesting; the definition of neutrality; the link between ionic product and temperature, with a reference to the section [Water ionising by itself](unit:chemistry-21#kw) of the book.
4. **Methods**: how the samples were collected and stored, which instruments were used and how they were calibrated. The reader has to be able to repeat the measurement.
5. **Results**: the data in a table, with the units and the uncertainties, and the main calculations. Results are kept separate from interpretations.
6. **Discussion**: the answer to the question, the comparison between the three pH measurements, the causes of the differences, the limits of the measurement.
7. **Conclusions** in a few lines, with any proposals for future measurements.
8. **Sources** consulted, in the format used by the colony’s archive.

## Indications for writing {#scrittura}

A scientific report is judged by its precision before its style. A few rules help.

Every pH value has to be accompanied by the temperature at which it was measured. The sentence “the water has a pH of 7.9 and is therefore basic” is incomplete; the sentence “at 92 °C the water has a pH of 7.9, while neutrality at that temperature corresponds to pH {{pn92|2}}; the water is therefore basic” contains all the information needed.

The significant figures have to match the precision of the measurement. A field pH meter gives the pH to one or two decimal places; writing 7.8941 suggests a precision that the instrument does not have.

Methods are told in the past tense and impersonally or in the first person plural, provided that the choice stays consistent: “the sample was collected” or “we collected the sample”. Interpretations are distinguished from facts with verbs such as “suggests”, “is compatible with”, “indicates”.

The discussion has to consider alternative explanations. For the difference between the pH at the mouth and that in the laboratory there are at least two possible causes, the change in temperature and the loss of carbon dioxide, and the data make it possible to separate them in part: the comparison between closed vial and open vial isolates the effect of the gas.

## The marking grid {#griglia}

| Criterion | What is observed | Marks |
|---|---|---|
| Answer to the question | The report says clearly whether the water is acidic, neutral or basic at the mouth, with the correct comparison with neutrality at 92 °C | 4 |
| Use of the data | All the relevant data appear in a table with units and uncertainties; the calculations can be verified | 3 |
| Interpretation of the pH differences | The two causes are distinguished and discussed with the data of the two vials | 4 |
| Methods | An outside reader could repeat the sampling and the measurement | 3 |
| Limits and proposals | At least two limits of the measurement and one concrete proposal are given | 2 |
| Clarity and structure | The sections follow the structure required; facts and interpretations are kept separate | 2 |
| Sources | The sources are relevant and cited consistently | 2 |

The maximum score is 20. A satisfactory report obtains at least 12, and must in any case answer the question correctly.

## The mistakes that the grid penalises {#errori}

The reports of previous years contain recurring mistakes, which Hana lists for the students.

- Comparing the pH measured at 92 °C with the value 7, instead of with neutrality at that temperature.
- Attributing the whole difference between field and laboratory to temperature, without using the figure from the open vial.
- Reporting the automatic temperature compensation as if it corrected the pH of the sample, while it corrects only the response of the electrode.
- Mixing measurements and interpretations in the results section.
- Quoting values of the ionic product without giving their source.

## Check questions {#controllo}

::: esercizio The right comparison [medio]
Calculate the neutral pH at 92 °C with the interpolation suggested and the ratio between hydroxide ion and hydronium ion in the water of the Blue Spring at the mouth.
>>> soluzione
$\mathrm{p}K_\mathrm{w}$ at 92 °C is about ${{pk92|2}}$, so the neutral pH is about {{pn92|2}}. With a pH of 7.9 the pOH is about {{poh|2}}, and the ratio $[\mathrm{OH^-}]/[\mathrm{H_3O^+}] = 10^{7.9 - {{poh|2}}}$ is about {{rat|0}}: the water is clearly basic.
:::

::: esercizio Separating the two causes [avanzato]
Use the three pH measurements to write two sentences of the discussion: one on the effect of cooling with the vial closed, one on the effect of the loss of gas with the vial open.
>>> soluzione
One possible wording: “On cooling with the vial closed, without exchanges of gas, the pH went from 7.9 to 8.4, a change due to the variation with temperature of the ionic product and of the constants of the dissolved weak acids, carbonic acid and above all silicic acid, abundant in this water. When the vial was left open for an hour the pH rose further to 8.9: the water lost carbon dioxide, the acid of the pair with hydrogencarbonate, as happens on the travertine terraces.”
:::
