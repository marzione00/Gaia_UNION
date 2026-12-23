---
id: m20
titolo: Problems
sottotitolo: Exercises on trees, corrected distances, rooting and domains
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: phylogenetic tree; node; root; sister group; saturation; Jukes-Cantor model; evolutionary distance; ribosomal RNA; domain; rooting with duplicated genes; horizontal gene transfer; LUCA; molecular clock; branch support
fonti: J. R. Morris et al., Biology: How Life Works, 2nd ed., §22.1-22.5, exercises; Z. Yang, Computational Molecular Evolution, 2006, §1.2; Book of the galaxy, chapter “The universal tree and LUCA”, section “Exercises”
c-gr: g/9.81
c-dayh: dayH
---

The wreck of the descent module, south of the front, serves as a shelter for the station where the programme of {{colonia}} has the end-of-chapter exercises carried out.

## The reference data {#dati}

| Quantity | Value |
|---|---|
| positions of the ribosomal gene | 1,500 |
| residual errors of the sequencer over 1,500 positions | about 3 |
| value of saturation | 0.75 |
| rate of divergence of the gene | 1% per 50 million terrestrial years |
| local year | {{year|1}} terrestrial days |
| local day | {{dayh|1}} hours |

The fourth row holds within a factor of two or three, so the temporal results of the exercises are to be read as orders of magnitude.

| Formula | Expression |
|---|---|
| difference expected | $p=\frac34\left(1-\mathrm e^{-4d/3}\right)$ |
| corrected distance | $d=-\frac34\ln\left(1-\frac{4p}{3}\right)$ |
| expansion for small $d$ | $p\approx d-\frac23 d^2$ |

The third row serves only for very similar sequences, where moreover the correction is negligible, and it appears in the exercises as a check of the calculations.

## The tables of the exercises {#tabelle}

| Pair of sequences | Positions that differ out of 1,500 |
|---|---|
| A-B | 45 |
| A-C | 210 |
| A-D | 525 |
| B-C | 225 |
| B-D | 540 |
| C-D | 510 |

The third row and the fifth concern sequence D, the most distant from all the others, and the exercises use it as a candidate outgroup.

| Group of local samples | Sequences | Bootstrap of the node that defines it |
|---|---|---|
| mats, group one | 412 | 99 |
| mats, group two | 318 | 97 |
| water, group three | 96 | 71 |
| water, group four | 44 | 48 |
| deep branch | 273 | 96 |

The fourth row is the only group of the list that the protocol prescribes collapsing, and the exercises ask for the consequence of this for the statements of the report to be derived.

## Warnings {#avvertenze}

| Warning | Content |
|---|---|
| significant figures | two, as in the register of the branches |
| distances over 0.70 | to be reported with the indication of the uncertainty |
| fractions over 0.75 | the formula does not apply |
| times | to be expressed in local and terrestrial years |

The second row depends on the slope of the formula in that region: a variation of one per cent in the fraction observed produces variations of tens of percentage points in the distance.

| Final check required on every result | Question |
|---|---|
| order of magnitude | is the value plausible |
| sign and monotonicity | greater distances for greater differences |
| limits | does the result respect saturation |

The third row is the check that the exercises make fail most often, because a fraction observed close to three quarters produces very large distances that to a distracted reading look like calculation errors.

## Problems {#esercizi}

::: esercizio Fraction and distance [base]
Calculate the corrected distance for the pair A-B.
>>> soluzione
$p=45/1500=0.030$ and $d=-0.75\ln(1-0.040)=0.031$. The correction is negligible.
:::

::: esercizio The intermediate pair [base]
Calculate the corrected distance for the pair A-C.
>>> soluzione
$p=210/1500=0.140$ and $d=-0.75\ln(1-0.1867)=0.155$, that is, 11 per cent more than the fraction observed.
:::

::: esercizio The distant pair [medio]
Calculate the corrected distance for the pair A-D and comment.
>>> soluzione
$p=525/1500=0.350$ and $d=-0.75\ln(1-0.4667)=0.471$: the substitutions that have happened exceed those observed by 35 per cent.
:::

::: esercizio The outgroup [medio]
Which sequence would you use as an outgroup for the other three, and why?
>>> soluzione
Sequence D, because it is the most distant from all of them: 0.471 from A, and similar distances from B and C. It is the candidate outgroup if one knows by another route that it places outside the group.
:::

::: esercizio Topology from the distances [medio]
Derive the topology of the four sequences with the distance method.
>>> soluzione
The closest pair is A-B. B-C and A-C are similar, so C joins the group A-B. D stays external. The topology is ((A,B),C),D.
:::

::: esercizio The node to be collapsed [base]
Which local group has to be collapsed, and what does that entail?
>>> soluzione
Group four, with bootstrap 48: the report cannot state its existence as a distinct group and has to report the 44 sequences without attributing them to a grouping of their own.
:::

::: esercizio Minimum difference that can be detected [medio]
How many positions that differ are needed to tell two sequences apart, given the residual errors?
>>> soluzione
At least two positions confirmed by repeated reads, because with about three residual errors over 1,500 a single difference falls within the noise of the instrument.
:::

::: esercizio Time for two differences [medio]
How much time is needed for two lines to accumulate two differences in the ribosomal gene?
>>> soluzione
$p=2/1500=0.00133$ and the rate is $2\times10^{-10}$ per position and per terrestrial year, so 6.7 million terrestrial years, equal to about 16 million local years.
:::

::: esercizio Saturation [base]
Why does a fraction observed of 0.78 indicate an error?
>>> soluzione
Because it exceeds the value of saturation of 0.75: two sequences cannot differ in more than three quarters of the positions except through statistical fluctuation, and a value like that indicates an error of alignment or of counting.
:::

::: esercizio Sensitivity of the formula [avanzato]
Calculate the distance for fractions of 0.70 and 0.72 and comment on the difference.
>>> soluzione
For 0.70 one obtains 2.03 and for 0.72 one obtains 2.41: a variation of two percentage points in the fraction produces an increase of 19 per cent in the distance, so in that region the estimate is not very reliable.
:::

::: esercizio Rooting [avanzato]
Explain why the duplicated genes allow the universal tree to be rooted.
>>> soluzione
Because the duplication precedes LUCA: both copies are present in all the domains, so each one works as an outgroup for the other, and the root falls where the external copy joins on.
:::

::: esercizio Informational genes [medio]
Why does the programme use the ribosomal gene instead of a metabolic gene?
>>> soluzione
Because it undergoes horizontal transfer very rarely: its product interacts with many other molecules of the ribosome, so a foreign copy works badly and is eliminated.
:::

::: esercizio Two domains [avanzato]
Which node tells the two-domain hypothesis apart from the three-domain one, and which evidence concerns it?
>>> soluzione
The node that connects the eukaryotes: in the two domains they place inside the Asgard archaea. The most recent evidence is the cultivation of an Asgard strain with protrusions that wrap around the neighbouring cells.
:::

::: esercizio Negative outcome [avanzato]
How is the absence of divergent sequences over 2,544 samples to be formulated?
>>> soluzione
By declaring the number of the samples, the sensitivity of the method in cells per gram, the fraction of known groups that the primers detect and the classes of organisms out of reach, such as those with a different genetic code.
:::
