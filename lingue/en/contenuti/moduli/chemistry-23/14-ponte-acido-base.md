---
id: m14
titolo: Nernst and Henderson-Hasselbalch
sottotitolo: The bridge between the potential and the pH
tipo: ponte
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: Nernst equation; standard reduction potential; electromotive force; redox titration; oxidant; reductant
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 6C; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapters 9 and 16; M. Pourbaix, Atlas of Electrochemical Equilibria in Aqueous Solutions, NACE, 1974; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 17-2 and 20-5; Book of the galaxy, chapter “Oxidation, reduction and electrochemistry”, section “The Nernst equation”
---

## Two equations, one form {#forma}

The previous planet established the equation that gives the pH of a buffer:

$$\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} .$$

This planet has established the equation that gives the potential of a redox couple:

$$E = E^\circ - \frac{0.0592}{n}\log\frac{[\text{rid}]}{[\text{oss}]} .$$

The two have the same structure: a constant characteristic of the pair, plus the logarithm of the ratio between the two forms, with a coefficient.

The correspondence is point by point, and the electrode notebook gives it in a table.

| Acid–base | Redox |
|---|---|
| proton exchanged | electron exchanged |
| acid | oxidised form |
| conjugate base | reduced form |
| $\mathrm{p}K_a$ | $E^\circ$ |
| pH | potential |
| buffer | redox couple in both forms |
| buffer capacity | redox capacity |
| acid–base titration | redox titration |
| half-equivalence point, where $\mathrm{pH} = \mathrm{p}K_a$ | half-equivalence point, where $E = E^\circ$ |
| acid–base indicator | redox indicator |

## The redox buffer {#tampone}

The most useful correspondence is that of the buffer.

A solution containing both forms of a redox couple maintains its potential when an oxidising or a reducing agent is added to it, exactly as an acid–base buffer maintains the pH. The reason is the same: what is added converts one form into the other instead of remaining free.

The redox capacity is defined in the same way, as the quantity of oxidising agent needed to raise the potential by a certain amount, and is greatest where the two forms are equimolar, that is, at the standard potential.

The practical use is the same. When a process requires a stable potential, a redox couple is added in both forms. The leaching bath of the mine of {{colonia}} contains iron(III) and iron(II) together, in a ratio of nine to one, and their task is to keep the potential of the bath at around plus 0.83 volts, which is the value at which the sulfides are oxidised without the gold of the slimes passing into solution.

## The redox titration {#titolazione}

The correspondence extends to titrations, and the structure of the curve is the same.

When a solution of iron(II) ions is titrated with permanganate, the potential follows a curve with three regions. Before equivalence, the solution contains both forms of iron, so it is a redox buffer and the potential is governed by that couple. At the half-equivalence point, the two forms are equimolar and the potential equals the standard potential of the iron couple, that is, plus 0.77 volts. At the equivalence point the potential jumps, because the iron(II) runs out. Afterwards, the potential is governed by the manganese couple.

The height of the jump depends on the difference between the standard potentials of the two couples, as the height of the jump in an acid–base titration depends on the strength of the acid. For iron with permanganate, the difference is $1.51 - 0.77 = 0.74$ volts, and the jump is sharp.

The potential at the equivalence point is calculated with a weighted average of the two standard potentials, with the weights given by the numbers of electrons:

$$E_{\text{eq}} = \frac{n_1 E^\circ_1 + n_2 E^\circ_2}{n_1 + n_2} .$$

For iron with permanganate in acidic conditions: $(1 \times 0.77 + 5 \times 1.51)/6 = 1.39$ volts. The formula holds when the reaction does not involve hydrogen ions asymmetrically; otherwise a more complete treatment is needed.

## Redox indicators {#indicatori}

The analogy covers indicators too.

An acid–base indicator is a weak acid whose two forms have different colours, and it changes in the range $\mathrm{p}K_a \pm 1$.

A redox indicator is a redox couple whose two forms have different colours, and it changes in the range $E^\circ \pm 0.0592/n$. For a two-electron indicator the range is about six hundredths of a volt, very narrow.

Diphenylamine sulfonate, with a standard potential of plus 0.85 volts, is the indicator that the laboratory uses for titrations with dichromate: the solution goes from green to violet, and the potential of the indicator falls within the jump of the curve.

## Where the analogy breaks {#rompe}

Three differences deserve to be noted, because the analogy taken too literally deceives.

The first concerns speed. Acid–base reactions are almost always extremely fast, because they consist in the transfer of a proton; redox reactions can be extremely slow, because they require the reorganisation of the bonds around the atoms that change state. A redox buffer may take hours to reach equilibrium, and an acid–base buffer microseconds.

The second concerns the number of electrons. The proton is a single one, while redox reactions exchange from one to six electrons, and the number appears in the denominator of the coefficient: the potential of a six-electron couple is six times less sensitive to the concentrations than that of a one-electron couple.

The third concerns the electrode. The pH is measured with a selective electrode, which responds only to hydrogen ions; the redox potential is measured with an inert electrode, which responds to all the couples present. A redox potential measured in a complex solution is a mixed value, hard to attribute, and the module on the limits deals with it.

## Questions {#esercizi}

::: esercizio The correspondence [base]
Which redox quantity corresponds to the pKa, and which to the pH?
>>> soluzione
The standard potential corresponds to the pKa, because it is the characteristic value of the couple; the potential corresponds to the pH, because it is the quantity that the solution takes on.
:::

::: esercizio The redox buffer [medio]
Why does a leaching bath contain iron(III) and iron(II) together?
>>> soluzione
To buffer the potential: the presence of both forms means that the addition of oxidising or reducing agents converts one form into the other instead of shifting the potential, keeping it at the value wanted.
:::

::: esercizio The potential at equivalence [avanzato]
Calculate the potential at the equivalence point for the titration of the iron(II) ion with cerium(IV), with standard potentials of 0.77 and 1.44 volts, both with one electron.
>>> soluzione
$E_{\text{eq}} = (1 \times 0.77 + 1 \times 1.44)/2 = 1.105$ volts, that is, the simple average, because the two numbers of electrons coincide.
:::

::: esercizio The decisive difference [avanzato]
What is the most important difference between an acid–base buffer and a redox one?
>>> soluzione
The speed of reaching equilibrium. Acid–base reactions transfer a proton and are extremely fast; redox ones require the reorganisation of the bonds and can be extremely slow, so a redox buffer may take hours to respond to a disturbance.
:::
