---
id: m14
titolo: The buffer inside the titration
sottotitolo: The bridge between the chemistry of buffers and the analytical method
tipo: ponte
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: acid-base titration; titration curve; equivalence point; half-equivalence point; buffer capacity; indicator
fonti: D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapters 13 and 14; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 17-4; R. G. Bates, Determination of pH: Theory and Practice, 2nd edition, Wiley, 1973, chapter 4; Book of the galaxy, chapter “Buffer solutions”, section “Acid–base titrations”
---

## Two faces of the same curve {#due}

The titration curve of a weak acid describes two things together, and anyone who looks at it seeking only one of the two gets half of the information from it.

For the analyst the curve serves to find the equivalence point, that is, the volume at which the acid is exactly neutralised, from which the unknown concentration is obtained. The interesting stretch is the jump, and all the rest is background.

For the chemist the curve serves to read the pKa, at the half-equivalence point, and the buffer capacity, from the slope of the flat stretch. The interesting stretch is the flat one, and the jump is the end of the story.

The buffer register gives the table that matches the two readings.

| Point of the curve | For the analyst | For the chemist |
|---|---|---|
| beginning | pH of the weak acid | $K_a$ from the concentration and the pH |
| first flat stretch | background | buffered region |
| half-equivalence | half of the volume | $\mathrm{p}K_a$ read directly |
| last flat stretch | approach to the jump | falling capacity |
| jump | the result | exhaustion of the buffer |
| equivalence | volume to be read | pH of the conjugate base |
| beyond | check | excess of strong base |

## Why the jump is steep {#ripido}

The slope of the curve is the inverse of the buffer capacity, and this links the two modules in one line.

$$\frac{\mathrm{d\,pH}}{\mathrm{d}n} = \frac{1}{\beta} .$$

Where the capacity is greatest, that is, at the pKa, the curve is flattest; where the capacity collapses, that is, when one of the two species runs out, the curve is steepest.

The jump at the equivalence point therefore corresponds to the minimum of the buffer capacity along the titration. The minimum is not zero, because water itself has a capacity, and this is why the jump has a finite height instead of being vertical.

The height of the jump depends on three factors, and knowing them is what distinguishes a titration that works from one that cannot be read.

The strength of the acid: a weaker acid gives a lower jump, because the pH at the equivalence point is more basic and that before equivalence is higher.

The concentration: on dilution, the jump gets shorter, because the pH beyond equivalence falls and the buffered stretch stays where it is.

The presence of other equilibria, which add capacity and flatten the curve.

## When the titration cannot be read {#nonlegge}

The practical rule that the laboratory applies is that an acid–base titration is readable when the jump exceeds two units of pH.

For a monoprotic acid, the condition translates into a product of constant and concentration above about $10^{-8}$. An acid with $K_a = 10^{-9}$, such as boric acid, remains unreadable in water at ordinary concentrations, because the jump is too low.

The solutions are three, and all are used in the laboratory of {{colonia}}.

The first is to change solvent. In a solvent more basic than water weak acids appear stronger, and in a more acidic one it is weak bases that appear stronger: titration in glacial acetic acid makes it possible to titrate bases that in water are unreadable.

The second is to add a reagent that complexes one of the products, shifting the equilibrium. For boric acid one adds mannitol, which forms a complex with the borate and makes the acid much stronger: the apparent pKa falls from 9.24 to about 5.2, and the titration becomes sharp.

The third is to use a different method, for example a potentiometric one with a selective electrode, or a spectrophotometric one if one of the species absorbs.

## The half-equivalence point as an instrument {#semi}

Reading the pKa at half-equivalence is the simplest method for determining a dissociation constant, and deserves some caution.

The value read is the apparent pKa at the ionic strength of the titration, which grows during the titration itself because the salt is formed. The correction to zero ionic strength requires repeating the determination at three or four ionic strengths and extrapolating.

The half-equivalence volume has to be calculated from the equivalence volume determined in the same titration, instead of being estimated. An error of one per cent in the equivalence volume produces an error of about 0.01 units in the pKa read.

For polyprotic acids with constants close together, the reading at half-equivalence is falsified by the overlap between successive dissociations, and requires a numerical treatment of the whole curve.

Pietro Sandri uses this method for the buffers synthesised in the laboratory, because the pKa of a new compound is not tabulated and because the determination takes half an hour.

## What the bridge teaches {#insegna}

The conclusion of the module is that buffer and titration are the same phenomenon looked at from two sides.

A buffer is a solution stopped halfway through a titration. A titration is a buffer that is taken from the beginning to the end of its stock.

The consequence for teaching, which Linnea exploits, is that anyone who has understood one of the two understands the other with little effort, and that the quickest way of understanding a buffer is to draw the titration curve of its pair.

## Titrations that are not acid–base {#altre}

The bridge extends further, because the structure of the titration curve is repeated in all titrations, and recognising it saves learning the same thing four times.

**Precipitation titrations**, in which one adds a reagent that precipitates the analyte. The quantity that runs along the curve is the logarithm of the concentration of the ion, and the jump corresponds to the exhaustion of the analyte. The role of the buffer is played by the simultaneous presence of the solid and of the ion in solution.

**Complexometric titrations**, in which one adds a ligand that complexes the metal. The curve is the logarithm of the concentration of the free metal, and the flat region corresponds to the simultaneous presence of free and complexed metal.

**Redox titrations**, in which one adds an oxidising or a reducing agent. The quantity is the potential, and the flat region corresponds to the simultaneous presence of the oxidised form and of the reduced one: it is a redox buffer, and its capacity is defined in the same way.

In all four cases, the structure is the same. A pair of interconvertible species keeps a logarithmic quantity constant as long as both are present, and the quantity jumps when one runs out.

The register gives the table of correspondences, which Linnea has the students complete as an end-of-chapter exercise.

| Titration | Quantity | Pair | Equation |
|---|---|---|---|
| acid–base | pH | acid and conjugate base | Henderson–Hasselbalch |
| precipitation | $p$ of the ion | solid and ion | solubility product |
| complexometric | $p$ of the metal | free metal and complex | formation constant |
| redox | potential | oxidised and reduced form | Nernst |

The last column shows that the four equations have the same form: a constant plus the logarithm of a ratio. The Nernst equation, in particular, is the exact analogue of the Henderson–Hasselbalch one, with the standard potential in place of the pKa.

## Why the parallel is useful {#utile}

The parallel serves for three things, and the register lists them.

It makes it possible to predict the shape of a curve one has never seen, knowing which species are present.

It makes it possible to transfer the rules: the half-equivalence point gives the pKa in acid–base and the standard potential in redox, for the same reason.

It makes it possible to recognise buffers where one does not expect to find them. A redox buffer, that is, a solution with both forms of a redox pair, maintains the potential as an acid–base buffer maintains the pH, and is useful in the same cases: when a process requires a stable potential.

The planet devoted to oxidation-reduction reactions takes up the analogy from the other end, starting from the potential and arriving at the same structure.

## Questions {#esercizi}

::: esercizio Slope and capacity [base]
What is the relation between the slope of the titration curve and the buffer capacity?
>>> soluzione
They are the inverse of each other: where the capacity is greatest the curve is flattest, where the capacity collapses the curve is steepest.
:::

::: esercizio The missing jump [medio]
Why is boric acid not titrated in water at ordinary concentrations?
>>> soluzione
Because its constant is about $10^{-9}$, and the product of constant and concentration stays below $10^{-8}$: the jump at the equivalence point is less than two units of pH and the end point cannot be read.
:::

::: esercizio Mannitol [avanzato]
Why does adding mannitol make boric acid titratable?
>>> soluzione
Because it forms a complex with the borate, that is, with the conjugate base, taking it away from the equilibrium. The removal of the product shifts the dissociation, and the acid behaves as if it were much stronger: the apparent pKa falls from 9.24 to about 5.2.
:::

::: esercizio Buffer and titration [medio]
In what sense is a buffer a titration stopped halfway?
>>> soluzione
In the sense that the composition of a buffer is the one obtained at a certain point along a titration, and that the pH and the capacity of the buffer correspond to the value and to the slope of the curve at that point.
:::
