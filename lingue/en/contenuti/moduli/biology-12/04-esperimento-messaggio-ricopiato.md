---
id: m04
titolo: The message copied by hand
sottotitolo: Twenty successive copyings and a statistics of errors
tipo: esperimento
livello: base
minuti: 45
luogo: sito:serre
concetti: mutation; substitution; insertion; deletion; mutation rate; Poisson distribution
fonti: Procedure of the programme, sheet 2; J. R. Morris et al., Biology: How Life Works, 2nd ed., §12.3; Book of the galaxy, chapter “Mutations and the error threshold”, section “An experiment: the copied message”
c-gr: g/9.81
---

The greenhouses of {{colonia}} have the largest room in the trench, and Camillo Garofani runs the first experiment of the year there because it needs twenty people sitting in a row.

The experiment takes an hour and produces a table of real data.

## The procedure {#procedura}

1. The first in the row receives a sheet with forty typed characters, for example a sequence of the letters A, C, G and T.
2. He copies it by hand onto a new sheet, without rereading his own work, and passes only his own copy to the second.
3. Every participant copies the copy received and passes his own to the next.
4. At the twentieth passage the sheet comes back to Garofani, who compares it with the original.
5. The whole thing is repeated with four rows in parallel, all starting from the same sequence.

The second operation contains the rule that makes the experiment meaningful: nobody rereads, so there is no proofreading.

## The results {#risultati}

| Row | Differences from the original after 20 copyings |
|---|---|
| first | 7 |
| second | 4 |
| third | 11 |
| fourth | 6 |

The average is seven differences in forty characters after twenty passages, that is, a rate of

$$\mu = \frac{7}{40 \times 20} = 8.8\times10^{-3}$$

errors per character per copying.

| Type of error | Overall count on the four rows |
|---|---|
| substitution of a letter | 19 |
| omission of a letter | 5 |
| repetition of a letter | 3 |
| exchange of two adjacent letters | 1 |

The first row dominates, as in biological copying, and the two that follow correspond to deletions and insertions.

| Letters involved in the substitutions | Count |
|---|---|
| C written in place of G | 6 |
| G in place of C | 5 |
| A in place of G | 3 |
| T in place of A | 2 |
| other combinations | 3 |

The first two rows gather more than half of the substitutions, because the letters C and G have similar shapes in cursive handwriting, and Garofani points out the analogy with transitions between bases of similar shape.

## The comparison with the expected distribution {#poisson}

With a rate of $8.8\times10^{-3}$ per character, the expected number of errors introduced by a single participant is

$$\lambda = 40 \times 8.8\times10^{-3} = 0.35$$

| Errors introduced by one participant | Participants expected out of 80 | Observed |
|---|---|---|
| 0 | 56 | 58 |
| 1 | 20 | 17 |
| 2 | 3.4 | 4 |
| 3 or more | 0.4 | 1 |

The two columns agree, so the distribution of the errors among the participants is compatible with a Poisson one.

The count requires each copy to be compared with the previous one instead of with the original, an operation that Garofani has the class carry out as part of the experiment.

## The variant with proofreading {#correzione}

The second round adds a rule: every participant rereads his own copy once before passing it on.

| Condition | Differences after 20 copyings, average |
|---|---|
| without rereading | 7.0 |
| with one rereading | 1.8 |
| with two rereadings | 1.2 |
| with rereading by a second reader | 0.4 |

The second row shows a gain of almost four times, the third a marginal gain, the fourth a new leap.

The pattern reproduces that of the three biological checks: rereading one’s own work catches the errors of distraction and lets the systematic ones through, while a second reader catches those as well.

| Analogy | Biological counterpart |
|---|---|
| no rereading | selection of the nucleotide alone |
| rereading by oneself | proofreading |
| rereading by a second person | mismatch repair |

The table is the teaching point of the experiment, and the notebook of the substitutions reports that the third row is the one the students remember best, because the difference between rereading one’s own work and having somebody else reread it is an experience everybody has had.

## The variant with selection {#selezione}

The third round adds a rule that introduces selection, and makes the experiment a model of the error threshold.

**The rule.** Every copy is read aloud by a reader who knows the original sequence. If it contains more than three differences, the sheet is discarded and the participant copies from the previous sheet.

| Condition | Differences after 20 copyings |
|---|---|
| without selection | 7.0 |
| discarded above 5 differences | 4.2 |
| discarded above 3 differences | 2.8 |
| discarded above 1 difference | 1.1 |

The second column settles at the value of the threshold applied instead of growing, because every copy too far from the original is eliminated.

| Severity of the discarding | Sheets discarded out of 80 |
|---|---|
| above 5 | 4 |
| above 3 | 11 |
| above 1 | 38 |

The third row shows the cost: with a strict threshold almost half of the work is thrown away.

The parallel with the formula of the error threshold requires a clarification that Garofani makes explicitly: in the experiment the reader knows the original, while in a biological population nobody knows it and selection acts on the function instead of on the resemblance.

| Element of the experiment | Biological counterpart | Difference |
|---|---|---|
| reader who compares with the original | selection | selection judges the function |
| threshold of differences | error threshold | the second is derived, the first is chosen |
| discarded sheets | eliminated variants | identical |

The second row is the most important point: in the experiment the threshold is an arbitrary rule, while in Eigen’s formula it is a consequence of the rate, the length and the advantage.

## Questions {#esercizi}

::: esercizio The rate measured [base]
With 7 differences in 40 characters after 20 copyings, what rate per character per copying?
>>> soluzione
$7/(40 \times 20) = 8.8\times10^{-3}$ errors per character per copying.
:::

::: esercizio The comparison with the bases [medio]
Why are the substitutions between C and G the most frequent in the experiment?
>>> soluzione
Because the two letters have similar shapes in cursive handwriting, so they are confused more often. It is the analogue of transitions, where bases of similar shape pair badly more easily.
:::

::: esercizio The two rereadings [avanzato]
Why does a second rereading by the same person gain little, while a second reader gains much?
>>> soluzione
Because whoever wrote the copy rereads it expecting to find in it what he meant to write, so he catches the accidental errors and skips those due to a wrong reading of the original, which he reproduces identically at every rereading. A second reader has no such expectation and compares the two sheets as independent objects, so he detects the systematic errors as well.
:::
