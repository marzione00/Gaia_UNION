---
id: m06
titolo: Misprints, noise and target practice
sottotitolo: Three analogies for mutations, and where they break
tipo: analogia
livello: base
minuti: 35
luogo: raro:arco
concetti: mutation; mutation rate; Poisson distribution; advantageous mutation; error threshold
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §12.3; Book of the galaxy, chapter “Mutations and the error threshold”, section “Images and analogies”
c-gr: g/9.81
---

The rock arch south of {{colonia}} was carved by the passage of micrometeorites over millions of years, one strike at a time, and Camillo Garofani uses it as the image of a cumulative effect produced by single and rare events.

## Misprints {#refusi}

**What the analogy gives.** A text copied many times accumulates misprints, and the number grows with the length of the text and with the number of copyings.

| Typographical element | Biological quantity |
|---|---|
| misprint | substitution |
| letter skipped | deletion |
| letter doubled | insertion |
| line skipped | deletion of a long stretch |
| proofreader | repair systems |
| illegible text | non-functional genome |

The analogy also renders well the difference between harmless misprints and misprints that change the sense, that is, between synonymous and missense mutations.

**Where it breaks.** A text has a reader who interprets and corrects mentally, while a cell carries out the sequence to the letter. The analogy also suggests that a meaning exists independently of the text, while for a protein the sequence is all there is.

## The noise in a transmission {#rumore}

**What the analogy gives.** A signal transmitted along a noisy channel degrades, and information theory supplies the concept of channel capacity, that is, of how much information can be transmitted with a given probability of error.

| Element of the transmission | Biological quantity |
|---|---|
| channel | copying |
| noise | mutation rate |
| correcting code | repair systems |
| channel capacity | error threshold |
| retransmission | selection of the correct copies |

The fourth row is the strong point of the analogy, because the error threshold is literally a limit of capacity.

**Where it breaks.** In a transmission the message exists intact at the source, and in a biological population it does not: every copy is the original of those that follow, so the degradation accumulates instead of repeating itself identically at every transmission.

Garofani corrects the image by asking the class to imagine a chain of repeaters, each of which retransmits the signal it has received without access to the original.

## Target practice {#bersaglio}

**What the analogy gives.** Shots fired at random at a target rarely hit the centre, and the distribution of the shots per unit of area follows the same law that governs mutations along a genome.

| Element of the shooting | Biological quantity |
|---|---|
| shot | mutational event |
| area of the target | length of the genome |
| centre of the target | critical position |
| number of shots in a sector | Poisson distribution |
| lucky shot | advantageous mutation |

The image renders well the random character with respect to function: the shot falls where it falls, and its usefulness depends on the target instead of on the intention of the shooter.

**Where it breaks.** A target is uniform and a genome is not: there are hot spots where the probability of mutation is a hundred times greater, and regions where a mutation is always lethal.

| Region of the genome | Probability of mutation | Probability that it is harmful |
|---|---|---|
| essential gene | average | high |
| redundant gene | average | low |
| repeated sequence | high | variable |
| non-coding region | average | low |

The table shows that the two columns are independent, and the analogy of the target confuses them because the centre of a target is at once hard to hit and important.

## The three compared {#confronto}

| Analogy | Explains well | Hides |
|---|---|---|
| misprints | types of error and correction | the reader who interprets |
| noise | the threshold as a limit of capacity | the original that is lost |
| target practice | randomness and distribution | the unevenness of the genome |

None of the three renders advantageous mutations satisfactorily, because all three start from the idea of a correct message that degrades.

For those Garofani uses a different image: a recipe badly copied that by chance produces a better dish, and he points out that the wrong recipe becomes the right one only if somebody tastes it and decides to keep it, that is, only in the presence of selection.

## Which image for which difficulty {#quando}

Garofani chooses the analogy according to the mistake he wants to correct, and the criterion is noted in the lesson notebook of the internal course of {{colonia}}.

| Student’s difficulty | Image to use |
|---|---|
| believes that mutations answer a need | target practice |
| believes that every mutation is harmful | the wrong recipe |
| believes that errors cancel out | accumulated misprints |
| believes that an absolute limit of accuracy exists | noise and channel capacity |
| believes that the genome is uniform | none, the analogies make things worse |

The last row is a contraindication: all three of the main images present a homogeneous support, so none helps in understanding hot spots, and for those Garofani uses the data directly.

| Image | When to introduce it |
|---|---|
| misprints | first lesson |
| target practice | second lesson, with the statistics |
| noise | fourth lesson, with the threshold |
| the wrong recipe | fifth lesson, with selection |

The order corresponds to that of the course, and the notebook reports that the analogy of noise works only after the students have seen the formula of the threshold, because before that it sounds like a generic metaphor.

Garofani closes the cycle by withdrawing the images and asking for a description without analogies, and he considers the concept acquired when a student manages to explain the error threshold speaking only of rate, length and selective advantage.

## Questions {#esercizi}

::: esercizio The chain of repeaters [base]
Why does the analogy of noise require a chain of repeaters instead of a single transmission?
>>> soluzione
Because in biological copying every copy becomes the original of the next, so the errors accumulate. In a single transmission the starting message remains available and the noise repeats itself identically at every sending.
:::

::: esercizio The uneven target [medio]
Why does the analogy of the target confuse two distinct properties?
>>> soluzione
Because in the target the centre is at once hard to hit and important, while in a genome the probability of being hit and the seriousness of the effect are independent: a hot spot in a non-coding region is hit often and without consequences.
:::

::: esercizio The image of the recipe [medio]
What does the image of the recipe add with respect to the other three?
>>> soluzione
The possibility that an error improves the result, and the need for selection if that improvement is to be kept. The other three start from a correct message that degrades and leave no room for a useful error.
:::
