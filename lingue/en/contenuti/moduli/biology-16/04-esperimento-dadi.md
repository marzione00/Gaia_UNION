---
id: m04
titolo: Decay with dice
sottotitolo: Experiment with six hundred dice to measure a half-life
tipo: esperimento
livello: base
minuti: 45
luogo: sito:serre
concetti: radioactive decay; half-life; decay constant; parent nuclide; daughter nuclide
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §22.6; Book of the galaxy, chapter “The first traces of life and geological time”, section “An experiment: decay with dice”
c-gr: g/9.81
---

The greenhouses of {{colonia}} house the long table on which Celestina Siniscalchi has the experiment with the dice carried out before introducing any formula.

## Material and procedure {#procedura}

| Element | Quantity |
|---|---|
| six-sided dice | 600 |
| collection trays | 2 |
| table for the counts | 1 |
| semi-logarithmic paper | 1 sheet |

Every die represents a parent nucleus and every throw an interval of fixed time; the dice that show the chosen face have decayed and pass into the second tray as daughter nuclei.

| Step | Operation |
|---|---|
| 1 | throw all the dice of the first tray |
| 2 | remove those that show the chosen face |
| 3 | count them and add them to the second tray |
| 4 | note how many are left |
| 5 | repeat until fewer than twenty are left |

The second step realises the fundamental property of decay: every die has the same probability of coming up at every throw, independently of how many throws it has already got through.

## The results expected {#attesi}

| Throws | Parent remaining expected | Daughter accumulated |
|---|---|---|
| 0 | 600 | 0 |
| 1 | 500 | 100 |
| 2 | 417 | 183 |
| 3 | 347 | 253 |
| 4 | 289 | 311 |
| 6 | 201 | 399 |
| 8 | 140 | 460 |
| 10 | 97 | 503 |
| 15 | 39 | 561 |

The fifth row contains the moment at which parent and daughter become equal, so the half-life falls a little before four throws.

| Quantity | Theoretical value |
|---|---|
| probability of decay per throw | 1/6 |
| fraction remaining per throw | 5/6 |
| half-life | $\ln 2/\ln(6/5)=3.80$ throws |

The third row is the result that the experiment has to find again, and the formula shows that the half-life is derived from the probability per throw instead of from the number of dice.

## The results observed {#osservati}

| Throws | First session | Second session | Third session |
|---|---|---|---|
| 1 | 494 | 512 | 503 |
| 2 | 409 | 428 | 419 |
| 3 | 338 | 357 | 346 |
| 4 | 284 | 297 | 291 |
| 6 | 195 | 208 | 203 |
| 8 | 138 | 144 | 139 |
| 10 | 94 | 101 | 95 |

The three columns agree within three per cent with the values expected, and the departure grows in relative proportion when the dice remaining decrease, as the statistics of counts requires.

| Quantity derived from the sessions | Value |
|---|---|
| half-life, first session | 3.75 throws |
| second | 3.88 throws |
| third | 3.79 throws |
| mean | 3.81 throws |

The fourth row coincides with the theoretical value within 0.3 per cent, and the notebook of the ages reports the experiment as a check of the method instead of as a demonstration.

## What the experiment shows {#mostra}

| Property | How it appears in the experiment |
|---|---|
| independence from the history of the nucleus | the dice do not remember the previous throws |
| exponential course | a straight line on semi-logarithmic paper |
| constant half-life | every 3.8 throws the half remaining halves |
| unpredictability of the single event | nobody knows which die will come up |
| regularity of the whole | the total count follows the curve |

The last two rows are the pair on which Siniscalchi insists: the single die is unpredictable and the whole is predictable, and radiometric dating rests entirely on the second property.

| Variant | Modification | Effect |
|---|---|---|
| two faces instead of one | probability 1/3 per throw | half-life at 1.7 throws |
| twenty-sided dice | probability 1/20 | half-life at 13.5 throws |
| a thousand dice | a greater number | reduced relative departures |

The last row illustrates the reason why the spectrometers measure large quantities of atoms: with a million billion atoms the statistical departure falls below a millionth and the uncertainty depends entirely on the preparation of the sample.

## From the graph to the half-life {#grafico}

The count of the remainders is plotted on semi-logarithmic paper, where an exponential decay becomes a straight line.

| Operation on the graph | Result |
|---|---|
| plotting the remainders on a logarithmic scale | the points line up |
| measuring the slope of the line | it supplies $-\lambda$ |
| reading the throw at which the remainders halve | it supplies $t_{1/2}$ |
| checking the alignment | it checks the assumption of a constant probability |

The fourth row is the part of the exercise that Siniscalchi considers most instructive: if the probability per throw changed, the points would curve, and the curvature would be visible before any calculation.

| Variant with a variable probability | Effect on the graph |
|---|---|
| removing two faces from the fifth throw onwards | a broken line |
| adding new dice at every throw | a curve that flattens |
| removing the dice at random in a fixed number | a straight line on a linear scale instead of a logarithmic one |

The third row produces a linear decay, useful for showing that the exponential form follows from the proportionality between decays and nuclei present instead of from the fact that something decreases.

| Count of the daughter nuclei | Course |
|---|---|
| growth complementary to the remainders | yes |
| sum of parent plus daughter | constant, equal to 600 |
| ratio of daughter to parent | grows without limit |

The last row corresponds to the quantity used in the datings, and on the graph it grows ever more steeply, which explains why the method loses precision when the parent remaining becomes small.

## The follow-up in the classroom {#seguito}

After the experiment Siniscalchi has the calculation repeated with the numbers of a real system, because the passage from arbitrary units to years is the point at which many stop.

| Quantity of the experiment | Counterpart in carbon-14 |
|---|---|
| one throw | 5,730 years divided by 3.80, that is, about 1,500 years |
| probability per throw, 1/6 | probability of decay in 1,500 years |
| 600 dice | about $3\times10^{10}$ atoms in one gram of ancient carbon |
| count of the remainders | measurement of the activity or of the atoms |

The third row explains why in reality the curves are smooth: with ten billion nuclei the relative fluctuations fall below a hundred-thousandth, and the experimental curve coincides with the theoretical one within the thickness of the line.

## Questions {#esercizi}

::: esercizio The die with no memory [base]
Why does a die that has got through ten throws have the same probability of coming up as one at the first throw?
>>> soluzione
Because the probability depends only on the number of faces and stays independent of the previous throws; it is the same property for which the probability of decay of a nucleus is independent of its age.
:::

::: esercizio Halving with two faces [medio]
Calculate the half-life if the dice that show two faces out of six are removed.
>>> soluzione
The fraction remaining per throw is 4/6, so $t_{1/2}=\ln 2/\ln(3/2)=1.71$ throws.
:::

::: esercizio Departures and numbers [avanzato]
Why does the relative departure from the values expected grow when the dice remaining decrease?
>>> soluzione
Because the number of decays per throw fluctuates as the root of the number expected: out of 600 dice one expects 100 with a typical departure of nine, equal to nine per cent of that count, while out of 40 dice one expects 6.7 with a departure of 2.4, equal to thirty-five per cent. The absolute uncertainty decreases and the relative one increases.
:::
