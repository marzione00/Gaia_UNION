---
id: m11
titolo: The bench of in vitro selection
sottotitolo: Columns, amplification and sequencing in a twelve-hour cycle
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: test-tube evolution; aptamer; class I ligase; copying accuracy
fonti: C. Tuerk, L. Gold, Science 249, 505 (1990); A. D. Ellington, J. W. Szostak, Nature 346, 818 (1990); D. C. Harris, Quantitative Chemical Analysis, 10th ed., ch. 26
c-gr: g/9.81
---

The analytical outpost of {{colonia}} houses the bench of in vitro selection, a set of ordinary instruments arranged in sequence.

The module describes it by following a complete cycle.

## What is needed {#serve}

| Instrument | Function in the cycle |
|---|---|
| oligonucleotide synthesiser | produces the initial DNA library |
| thermal cycler | amplifies the selected DNA |
| in vitro transcriptase | converts the DNA into RNA |
| affinity column | separates the molecules that bind the target |
| centrifuge | washes and concentrates |
| gel electrophoresis | checks lengths and purity |
| sequencer | reads the selected sequences |

None of these instruments is built for selection, and the bench is the whole that coordinates them.

## The initial library {#libreria}

The library is a mixture of molecules with a random central region, flanked by two fixed regions that serve the amplification.

| Parameter | Value used by the laboratory |
|---|---|
| length of the random region | 60 nucleotides |
| length of the fixed regions | 20 nucleotides each |
| possible sequences in the random region | 4⁶⁰ = 1.3×10³⁶ |
| molecules in the library | 3×10¹⁴ |
| fraction of the space sampled | 2×10⁻²² |

The last row is the number that surprises those who meet the technique for the first time: the library contains a negligible fraction of the possible sequences, and in spite of this the selection works.

The explanation, developed in the module on the estimate, is that the molecules with a given function are relatively frequent in the space: finding the best sequence is unnecessary, it is enough to find one that works.

## The cycle {#ciclo}

| Step | Duration | What happens |
|---|---|---|
| incubation with the target | 60 min | the molecules that bind attach themselves to the column |
| washing | 40 min | the molecules that do not bind are removed |
| elution | 20 min | the bound molecules are detached |
| reverse transcription | 60 min | the RNA is converted into DNA |
| amplification | 90 min | the DNA is multiplied with a few errors |
| transcription | 120 min | the DNA becomes RNA again for the next cycle |
| checks and purification | 330 min | gel and correction if needed |

The sum is about twelve hours, and an experiment of twenty cycles therefore requires ten days of continuous work.

The severity of the washing is the parameter that decides the outcome: mild washings keep many mediocre molecules, severe washings risk losing everything.

| Cycle | Severity of the washing | Molecules recovered |
|---|---|---|
| 1-5 | low | 10⁻³ of the library |
| 6-10 | medium | 10⁻² of the incoming molecules |
| 11-15 | high | 10⁻¹ |
| 16-20 | very high | 0.3 |

The rising trend of the last column is the sign that the selection is working: the surviving molecules bind better and better, so they withstand more and more severe washings.

## Error introduced on purpose {#errore}

The amplification introduces errors, and the laboratory controls their rate.

| Condition of the amplification | Errors per nucleotide per cycle |
|---|---|
| high-fidelity polymerase | 10⁻⁶ |
| standard polymerase | 10⁻⁴ |
| standard polymerase with manganese | 10⁻³ |
| conditions with unbalanced nucleotides | 10⁻² |

Too low a rate prevents new variants from appearing, too high a rate destroys the sequences already selected.

The laboratory uses the second row in the first cycles and the third in the last ones, when it needs to explore around a sequence that is already good.

The criterion is that of the error threshold: with sequences of one hundred nucleotides, a rate of $10^{-3}$ gives a fraction of exact copies of ninety per cent, still safe.

## Sequencing {#sequenziamento}

At the end of the experiment the dominant sequences are read.

| Typical result after 20 cycles | Value |
|---|---|
| different sequences read | 2,400 |
| distinct families | 6-12 |
| frequency of the dominant family | 40-70% |
| nucleotides conserved in the dominant family | 30-45 out of 60 |
| nucleotides that vary without effect | the rest |

The fourth row is the most useful piece of information: the nucleotides conserved in all the active variants show which positions count for the function, and therefore the structure of the active site.

The laboratory has applied this analysis to three aptamers selected locally, and in all three cases the conserved nucleotides form two adjacent hairpins.

The register of the copies notes that this regularity, found independently in three selections, is the most interesting structural result of the programme.

## Checks and artefacts {#controlli}

A selection always produces a result, and establishing that the result is the one sought requires checks.

| Artefact | How it shows itself | Check |
|---|---|---|
| molecules that bind the matrix | rapid enrichment and function absent | negative selection on the empty column |
| contamination from previous selections | known sequences that reappear | sequencing and comparison with the archive |
| preferential amplification | short sequences that dominate | check of the lengths on a gel |
| products of amplification without a template | unexpected bands | amplification of a sample without RNA |
| loss of the library | no product after a few cycles | count of the molecules in every cycle |

The first row is the most frequent artefact, because the affinity column presents both the target and the matrix that supports it, and a molecule that binds the matrix behaves exactly like a successful aptamer.

The remedy is negative selection: before each cycle the library passes over a column without the target, and only what goes through it is kept.

| Cycle | Molecules discarded by the negative selection |
|---|---|
| 1 | 2.1% |
| 5 | 7.4% |
| 10 | 19% |
| 15 | 31% |

The increase shows that without negative selection the molecules that bind the matrix would accumulate until they dominated, because the selection rewards them as it rewards the correct ones.

The third row of the first table describes a more insidious artefact: amplification favours short molecules, so a library loses length in every cycle even without any selection for length.

The laboratory measures the distribution of the lengths after every amplification, and it discards the experiment when the median length drops by more than ten per cent.

The register of the copies reports that in five seasons three selections were cancelled for this reason, and in one case the cancellation came after eighteen cycles, that is, after nine days of work.

## Questions {#esercizi}

::: esercizio The fraction sampled [base]
With 3×10¹⁴ molecules and 1.3×10³⁶ possible sequences, what fraction of the space does the library contain?
>>> soluzione
$3\times10^{14}/1.3\times10^{36} = 2.3\times10^{-22}$, that is, an entirely negligible fraction.
:::

::: esercizio The severity of the washing [medio]
Why does the recovered fraction grow with the cycles although the washing becomes more severe?
>>> soluzione
Because the molecules that survived the previous cycles bind the target better and better, so they withstand harsher conditions. A growing recovered fraction is the sign that the selection is enriching the population instead of decimating it at random.
:::

::: esercizio Choosing the error rate [avanzato]
How is the error rate of the amplification chosen, and what happens if it is too high or too low?
>>> soluzione
It is chosen by weighing two opposite needs. A low rate preserves the sequences already selected and prevents new variants from appearing, so the selection soon reaches a local maximum and stays there. A high rate explores widely and destroys the good sequences, because the fraction of exact copies, equal to the accuracy raised to the length, collapses.
:::
