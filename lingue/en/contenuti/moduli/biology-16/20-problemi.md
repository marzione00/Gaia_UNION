---
id: m20
titolo: Problems
sottotitolo: Exercises on decay, isochrons, carbon isotopes and criteria of biogenicity
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: radioactive decay; half-life; decay constant; parent nuclide; daughter nuclide; radiometric dating; isochron; closed system; zircon; isotope ratio; isotopic fractionation; delta carbon-13; abiotic process; biogenicity criterion; geological context
fonti: G. Faure, T. M. Mensing, Isotopes: Principles and Applications, 3rd ed., exercises of chapters 4-5; J. R. Morris et al., Biology: How Life Works, 2nd ed., §22.6; Book of the galaxy, chapter “The first traces of life and geological time”, section “Exercises”
c-gr: g/9.81
c-dayh: dayH
---

The wreck of the descent module, preserved two kilometres from {{colonia}}, houses the station at which the programme has the end-of-chapter exercises carried out.

## The reference data {#dati}

| System | Half-life |
|---|---|
| carbon-14 | 5,730 years |
| uranium-thorium, thorium-230 | 75,400 years |
| potassium-40 | 1.25 Ga |
| uranium-235 | 0.704 Ga |
| uranium-238 | 4.47 Ga |
| rubidium-87 | 49.6 Ga |

The first row and the last differ by seven orders of magnitude, and the choice of the system depends entirely on the interval to be measured.

| Formula | Expression |
|---|---|
| decay | $P(t)=P_0\mathrm e^{-\lambda t}$ |
| halving | $t_{1/2}=\ln 2/\lambda$ |
| age from a ratio | $t=(t_{1/2}/\ln 2)\ln(1+D/P)$ |
| age from a slope | $t=(t_{1/2}/\ln 2)\ln(1+m)$ |
| isotopic departure | $\delta^{13}\mathrm C=(R/R_\text{st}-1)\cdot 1000$ |

The last row uses as a standard $R_\text{st}=0.011113$, the same value adopted by the notebook of the ages.

## The tables of the exercises {#tabelle}

| Sample | System | Ratio of daughter to parent |
|---|---|---|
| A, flow | potassium-argon | 0.082 |
| B, zircon | uranium-238 and lead-206 | 0.72 |
| C, zircon, same grain | uranium-235 and lead-207 | 0.72 |
| D, crust | uranium-thorium | 0.65 |

Rows B and C concern the same crystal measured with the two uranium systems, and the comparison between the ages derived from them is the object of one of the exercises.

| Mineral | Rubidium to strontium-86 | Strontium-87 to strontium-86 |
|---|---|---|
| M1 | 0.15 | 0.70412 |
| M2 | 0.90 | 0.71552 |
| M3 | 1.75 | 0.72844 |
| M4 | 2.60 | 0.74136 |

The four points define an isochron, and the exercises ask for the slope, the age and the initial ratio to be derived from it.

| Carbonaceous sample | Isotopic ratio measured |
|---|---|
| E, graphite in a fracture | 0.010801 |
| F, carbon of the greenhouses | 0.010805 |
| G, carbonate of the bank | 0.011100 |

Samples E and F are the object of the exercise on the criteria, because the closeness of their composition is the datum to be interpreted.

## Warnings {#avvertenze}

| Warning | Content |
|---|---|
| significant figures | three for the ages, one decimal for the departures |
| unit of the ages | terrestrial years, as in the notebook |
| ages beyond ten halvings | to be declared as a lower limit |
| every age requires the event dated | to be named in the answer |

The last row is the rule that the programme applies in the exercises as well, because the habit of naming the event is acquired through repetition.

| Final check on every result | Question |
|---|---|
| order of magnitude | the value is compatible with the system used |
| stratigraphic consistency | the order of the ages respects the succession |
| limits of the method | the sample falls within the interval of use |

The third row is the check that the exercises make fail most often, because an age calculated correctly with an unsuited system looks like a valid result.

## How an answer is presented {#risposta}

| Element required | Content |
|---|---|
| value with unit | age in terrestrial years, with three figures |
| event dated | the phenomenon to which the age refers |
| check of consistency | compatibility with the interval of the system |
| uncertainty, where derivable | from the propagation of the data supplied |

The second row is the element that the programme considers part of the answer: a number with no event stays incomplete, and in the exercises it counts as a partial answer.

| Recurring error in the exercises | Frequency out of 64 attempts |
|---|---|
| event dated omitted | 38 |
| system out of its interval used all the same | 21 |
| confusion between upper limit and age | 17 |
| excessive significant figures | 29 |

The first row is the most frequent, and the notebook attributes it to the habit, acquired elsewhere, of considering the dating a result of the laboratory instead of a claim about the history of the rock.

## Problems {#esercizi}

::: esercizio Age of a flow [base]
Calculate the age of sample A.
>>> soluzione
$t=(1.25/\ln 2)\ln(1.082)=1.803\cdot 0.0788=0.142$ Ga, that is, 142 million years; the event dated is the cooling of the flow.
:::

::: esercizio The two uranium systems [medio]
Calculate the ages of samples B and C and comment.
>>> soluzione
For B: $(4.47/\ln 2)\ln(1.72)=3.50$ Ga. For C: $(0.704/\ln 2)\ln(1.72)=0.551$ Ga. The two ages are discordant, so the crystal has lost lead.
:::

::: esercizio The crust with uranium and thorium [medio]
Calculate the age of sample D.
>>> soluzione
$t=(75{,}400/\ln 2)\ln(1.65)=108{,}800\cdot 0.5008=54{,}500$ years; the event dated is the precipitation of the carbonate.
:::

::: esercizio Slope of the isochron [medio]
Derive the slope from the minerals M1 and M4.
>>> soluzione
$m=(0.74136-0.70412)/(2.60-0.15)=0.03724/2.45=0.015200$.
:::

::: esercizio Age from the isochron [medio]
Calculate the age corresponding to that slope.
>>> soluzione
$t=(49.6/\ln 2)\ln(1.0152)=71.55\cdot 0.015086=1.08$ Ga; the event dated is the crystallisation of the rock.
:::

::: esercizio The initial ratio [base]
Derive the initial ratio of the strontium from the isochron.
>>> soluzione
Extrapolating to zero abscissa: $0.70412-0.015200\cdot 0.15=0.70184$.
:::

::: esercizio Check of the alignment [medio]
Check that M2 lies on the line defined by M1 and M4.
>>> soluzione
The line gives $0.70184+0.015200\cdot 0.90=0.71552$, which coincides with the value measured.
:::

::: esercizio Isotopic departure [base]
Calculate $\delta^{13}\mathrm C$ for sample E.
>>> soluzione
$(0.010801/0.011113-1)\cdot 1000=-28.1$ ‰.
:::

::: esercizio Graphite and greenhouses [avanzato]
Compare samples E and F and state the conclusion.
>>> soluzione
F gives $-27.7$ ‰ against the $-28.1$ ‰ of E: the two values coincide within the typical uncertainty of 0.3 ‰, so the graphite in the fracture is compatible with a contamination from the material of the greenhouses, all the more since it lies along a route of entry.
:::

::: esercizio The carbonate of the bank [base]
Calculate $\delta^{13}\mathrm C$ for sample G and comment.
>>> soluzione
$(0.011100/0.011113-1)\cdot 1000=-1.2$ ‰, a value typical of an inorganic carbonate.
:::

::: esercizio Unsuited system [medio]
A sample of 240,000 years is dated with carbon-14. What is obtained?
>>> soluzione
An apparent age close to the limit of the method, around 45,000 years, because the residual parent is below the threshold of measurement and the result reflects the instrumental background.
:::

::: esercizio Ten halvings [medio]
After how many years does carbon-14 fall to a thousandth of the initial value?
>>> soluzione
About ten halvings are needed, that is, $10\cdot 5730=57{,}300$ years, beyond the practical limit of the method.
:::

::: esercizio Stratigraphic consistency [avanzato]
A flow dated at 180 Ma covers a sandstone whose zircons give 2.9 Ga. Is there a contradiction?
>>> soluzione
No. The zircons date the magma they come from instead of the deposition of the sandstone, so their age supplies an upper limit: the sandstone can have been deposited at any moment between 2.9 Ga and 180 Ma.
:::

::: esercizio Judging a trace [avanzato]
A laminated structure contains carbon at $-26$ ‰ along through-going fractures. What do you conclude?
>>> soluzione
That the syngenicity remains to be established. The position along fractures that reach the surface supplies a route of entry later than the formation of the rock, and the isotopic value is compatible both with ancient organic matter and with recent contamination. The trace is to be set aside until a similar one is found in intact material.
:::
