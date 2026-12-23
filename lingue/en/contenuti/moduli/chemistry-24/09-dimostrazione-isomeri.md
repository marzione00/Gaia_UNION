---
id: m09
titolo: How isomers are counted
sottotitolo: The systematic method, the recursive formula and Pólya’s theorem
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:ragni
concetti: structural isomerism; carbon chain; alkane; empirical formula of a compound; alkyl group
fonti: A. Cayley, On the Mathematical Theory of Isomers, Philosophical Magazine 47 (1874) 444-446; G. Pólya, Kombinatorische Anzahlbestimmungen für Gruppen, Graphen und chemische Verbindungen, Acta Mathematica 68 (1937) 145-254; T. W. G. Solomons, C. B. Fryhle, S. A. Snyder, Organic Chemistry, 12th edition, Wiley, 2016, chapter 4; IUPAC, Compendium of Chemical Terminology (Gold Book), entry “constitutional isomerism”; Book of the galaxy, chapter “Organic chemistry and carbon skeletons”, section “Structural isomerism”
---

## The problem {#problema}

How many structural isomers has an alkane with $n$ carbon atoms? The question looks like elementary combinatorics and turns out to be one of the hardest problems of mathematics applied to chemistry.

The difficulty lies in the duplicates. Building all the structures is easy; recognising that two apparently different structures are the same molecule requires a criterion, and the criterion requires knowing when two trees are isomorphic.

## The systematic method {#sistematico}

For small values of $n$ the count is made by hand, with the procedure that the module on the experiment introduced.

One lists the possible lengths of the main chain, from $n$ down to the minimum compatible. For each length, one places the remaining groups in all the non-equivalent positions.

For $\mathrm{C_6H_{14}}$ the count gives this.

| Main chain | Substituents | Name | Number |
|---|---|---|---|
| 6 atoms | none | hexane | 1 |
| 5 atoms | one methyl | 2-methylpentane, 3-methylpentane | 2 |
| 4 atoms | two methyls | 2,2-dimethylbutane, 2,3-dimethylbutane | 2 |
| 4 atoms | one ethyl | would be 2-ethylbutane, that is, 3-methylpentane | 0 |

The last row is the one that teaches the method. An ethyl on a chain of four atoms produces a structure that really has a main chain of five, so it has to be named as a methylpentane and turns out to be a duplicate.

The rule that the skeleton notebook draws from it is that a substituent cannot be longer than the part of the main chain beyond its branching point, because otherwise the main chain had been badly chosen.

## The limit of the method by hand {#limite}

The method works up to eight or nine carbon atoms and becomes impracticable beyond, because the number of cases to examine grows faster than the number of isomers.

For $n = 10$ the isomers are seventy-five, and the candidate structures to be examined are several hundred. For $n = 15$ the isomers are 4,347, and no enumeration by hand is reliable.

The problem attracted the attention of mathematicians for precisely this reason. Arthur Cayley published in 1874 the first attempt at a general formula, as part of his theory of trees. His counts contained mistakes for twelve and thirteen carbon atoms, discovered a few years later.

## The recursive formula {#ricorsiva}

The approach that works goes through alkyl groups instead of through whole molecules.

Let $A_n$ be the number of distinct alkyl groups with $n$ carbon atoms, that is, the number of ways of building a fragment $\mathrm{C}_n\mathrm{H}_{2n+1}$ with one point of attachment. The first values are 1, 1, 2, 4, 8, 17, 39, 89.

An alkyl group with $n$ atoms consists of a carbon of attachment bonded to three smaller alkyl groups, or to hydrogens in their place, whose sizes add up to $n-1$. The count requires counting unordered triples, that is, treating the permutations of the three groups as identical.

The relation that derives from this is written with a generating function:

$$A(x) = 1 + \frac{x}{6}\left[A(x)^3 + 3A(x)A(x^2) + 2A(x^3)\right] ,$$

where the three terms correspond to the three types of permutation: the one that leaves the groups where they are, those that exchange two of them, and those that rotate all three, with coefficients that compensate for the multiple counting.

The formula is due to George Pólya, who in 1937 obtained it as a particular case of his enumeration theorem, one of the fundamental results of combinatorics.

## From the group to the molecule {#molecola}

Once the numbers of alkyl groups are known, counting the alkanes requires one last step.

An alkane is obtained by joining two alkyl groups with a bond, or by arranging four groups around a central carbon. The count has to be made without counting the same molecule twice, and Pólya’s theorem supplies the formula.

The result for the first twenty terms is this.

| $n$ | Alkanes | $n$ | Alkanes |
|---|---|---|---|
| 1 | 1 | 11 | 159 |
| 2 | 1 | 12 | 355 |
| 3 | 1 | 13 | 802 |
| 4 | 2 | 14 | 1 858 |
| 5 | 3 | 15 | 4 347 |
| 6 | 5 | 16 | 10,359 |
| 7 | 9 | 17 | 24,894 |
| 8 | 18 | 18 | 60,523 |
| 9 | 35 | 19 | 148,284 |
| 10 | 75 | 20 | 366,319 |

The growth is asymptotically exponential, with a factor of about 2.8 for every atom added.

## What the count is for {#serve}

The legitimate question is what is the use of knowing that the alkanes with twenty atoms are 366,319.

The skeleton notebook answers with three uses.

The first is the completeness check: when a mixture is separated and the isomers present are identified, the theoretical number says how many there could be, and the difference measures the selectivity of the synthesis.

The second is estimating the analytical complexity: a method that has to distinguish all the isomers of a formula must have a resolving power suited to their number.

The third is designing the synthesis: a reaction that could produce many isomers and produces few of them is a selective reaction, and the ratio of the two numbers quantifies the selectivity.

Signe Dahlberg adds that the count serves above all to understand why fractions exist: beyond ten carbon atoms no separation into pure compounds is practicable, and the whole hydrocarbon industry works on mixtures.

## The stereoisomers, which the count leaves out {#stereo}

The count of structural isomers leaves out stereoisomers, and it is worth saying how many it would add.

A structural isomer with one or more stereogenic centres exists in several stereoisomeric forms. For $n$ independent stereogenic centres, the forms are $2^n$.

For alkanes, stereogenic centres appear from seven carbon atoms onwards: 3-methylhexane has one, so it exists as two enantiomers.

| Atoms | Structural isomers | With stereoisomers |
|---|---|---|
| 7 | 9 | 11 |
| 8 | 18 | 24 |
| 9 | 35 | 55 |
| 10 | 75 | 136 |

The difference grows quickly, and for compounds with functional groups it grows much more, because functional groups easily create stereogenic centres.

The skeleton notebook gives the observation that Nadira Haddad considers decisive for the laboratory: a gas chromatograph with an ordinary column does not separate enantiomers, so all the counts that the laboratory makes on chromatograms concern structural isomers. Separating enantiomers requires a chiral column, which the colony does not have.

## Why the problem is difficult {#difficile}

It is worth explaining why counting isomers required Pólya instead of an elementary formula.

The problem comes down to counting unlabelled trees with maximum degree four, that is, the acyclic connected graphs in which no vertex has more than four neighbours and in which the vertices cannot be told apart.

The difficulty lies in the last point. Counting labelled trees is easy and is done with Cayley’s formula; counting unlabelled ones requires taking account of the symmetries, and the number of symmetries depends on the shape of the tree.

Pólya’s theorem solves exactly this problem: it supplies a general method for counting distinct configurations under the action of a group of symmetries, and the count of isomers is the case that motivated it.

The result has had a fortune that goes beyond chemistry: the same theorem counts graphs, necklaces of beads, chessboard configurations and many other things, and organic chemistry was the problem on which it was born.

## Questions {#esercizi}

::: esercizio The hidden duplicate [medio]
Why is 2-ethylbutane not a new isomer?
>>> soluzione
Because its main chain is really of five atoms, counting through the ethyl. The compound is 3-methylpentane, already counted.
:::

::: esercizio The alkyl groups [medio]
Why are there four alkyl groups with four carbon atoms and only two alkanes?
>>> soluzione
Because an alkyl group has a point of attachment, and the same molecule gives different groups depending on where the hydrogen is taken away. From butane one obtains butyl and sec-butyl, from isobutane isobutyl and tert-butyl.
:::

::: esercizio The growth [avanzato]
From the data in the table, estimate the growth factor of the number of isomers for every atom added, between 15 and 20 atoms.
>>> soluzione
$(366{,}319/4347)^{1/5} = 84.3^{1/5} = 2.43$. The factor grows slowly towards its asymptotic value, which is about 2.8.
:::

::: esercizio The use of the count [medio]
What is the use, in a plant, of knowing the theoretical number of isomers?
>>> soluzione
Measuring the selectivity of a synthesis, by comparing the isomers actually produced with the possible ones, and sizing the resolving power required of the analytical method.
:::
