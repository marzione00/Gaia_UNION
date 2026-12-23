---
id: m07
titolo: The buffer prepared outside its range
sottotitolo: A mistake in choosing the pair, with its cost
tipo: errore
livello: applica
minuti: 40
luogo: sito:serre
concetti: buffering range; pKa; buffer capacity; preparing a buffer; Henderson-Hasselbalch equation
fonti: D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapter 9; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 17-2; R. G. Bates, Determination of pH: Theory and Practice, 2nd edition, Wiley, 1973, chapter 4; Book of the galaxy, chapter “Buffer solutions”, section “Common mistakes”
---

## The episode {#episodio}

The buffer register reports the episode on page eighteen, with Amara Sissoko’s signature and a date in the third year.

A germination tank in the greenhouses required pH 5.0, because the seedlings of that cycle suffered at higher values. The technician on duty prepared a buffer with the phosphate pair, which was the one in use in the rest of the greenhouses, calculating the ratio with the Henderson–Hasselbalch equation.

The calculation was correct. With pKa 7.20 and a desired pH of 5.0, the ratio between hydrogenphosphate and dihydrogenphosphate is $10^{5.0-7.2} = 6.3\times10^{-3}$, that is, one part in a hundred and sixty.

The solution was prepared, the measured pH turned out to be 5.05, and the tank was filled. Three days later the pH was 6.4, and the seedlings were showing the symptoms that people had wanted to avoid.

## What was wrong {#sbagliato}

The mistake lies in the choice of the pair instead of in the calculation.

At pH 5.0, that is, 2.2 units below the pKa, the phosphate system is almost entirely in its acid form: for every 160 parts of dihydrogenphosphate there is one of hydrogenphosphate. One of the two reservoirs, the conjugate base, is practically empty, and the solution stands on the edge of its curve, where every addition of base shifts the ratio a great deal.

The buffer capacity quantifies it. With Van Slyke’s formula, 2.2 units away from the pKa the capacity is two and a half per cent of the maximum. A 0.050 molar phosphate buffer at pH 5.0 has a capacity of 0.00072 moles per litre per unit of pH, against the 0.0288 it would have at pH 7.2.

The roots of the seedlings release organic acids and consume nitrate, and the net balance in the germination tank is basic, at about 0.002 moles per litre per day. A shift of one whole unit of pH was enough to absorb little more than a third of a day of it.

## The measured pH that deceived {#ingannava}

The most instructive aspect of the episode is that the measured pH was right.

The technician had checked the pH with the pH meter and had found 5.05, that is, the value wanted. The measurement confirmed the calculation and said nothing about the capacity.

The register states the lesson in one line. A pH meter measures where the solution stands, while how much it resists moving lies outside its reach. The two quantities are independent, as the data of the circuit show, and the pH meter measures only one of them.

Checking the capacity requires a titration, that is, adding known quantities of base and measuring the shift. The register today prescribes this check for every new buffer, and the procedure takes ten minutes.

## The correction {#correzione}

The correct solution required a pair with a pKa close to 5.0, and the warehouse contained one: acetic acid with acetate, pKa 4.74.

The pair was first set aside for an agronomic reason: acetate is metabolised by the bacteria of the rhizosphere, which consume it and alter the buffer within a week.

The final choice was a pair that the colony did not have in the warehouse and that was synthesised in Pietro Sandri’s laboratory: citric acid with citrate, which has three pKa values at 3.13, 4.76 and 6.40 and so covers a wide range. Citrate too is metabolised, more slowly than acetate, and the germination tank requires monthly top-ups.

| Pair | pKa | Capacity at pH 5.0, for 0.050 M | Problem |
|---|---|---|---|
| phosphate | 7.20 | 0.00072 | insufficient capacity |
| acetate | 4.74 | 0.0264 | metabolised in a week |
| citrate, second pKa | 4.76 | 0.0267 | metabolised in a month |

## The general form of the mistake {#forma}

The mistake has a form that the register states like this: using the pair one has instead of the pair one needs, because the calculation of the ratio works out all the same.

The Henderson–Hasselbalch equation gives a ratio for any pH, without warning when that ratio is absurd. Asking a pair with pKa 7.2 to work at pH 5.0 produces a number, and the number describes a solution that has that pH and no capacity.

The check that intercepts it is the comparison between the pH wanted and the pKa: if the difference exceeds one unit, the pair is wrong and another has to be sought. The check costs one subtraction.

Amara points out to new technicians that the temptation comes from the warehouse: the pair available is there, the right one has to be ordered or synthesised, and the difference between the two is paid for three days later.

## Questions {#esercizi}

::: esercizio The absurd ratio [base]
Why does a ratio of one part in a hundred and sixty make a buffer useless?
>>> soluzione
Because one of the two species of the pair is present in a negligible quantity, so a small addition is enough to change the ratio several times over. The pH is the one wanted and the capacity is almost nil.
:::

::: esercizio The check that is enough [medio]
Which check would have intercepted the mistake, and how much does it cost?
>>> soluzione
The comparison between the pH wanted and the pKa of the pair: a difference greater than one unit shows that the pair is wrong. It costs one subtraction.
:::

::: esercizio pH and capacity [medio]
Why could the pH meter not reveal the problem?
>>> soluzione
Because it measures where the solution stands, while the resistance to moving is another quantity. The capacity is checked with a titration, by adding known quantities of base and measuring the shift in pH.
:::

::: esercizio The final choice [avanzato]
Why was citrate chosen instead of acetate, at equal capacity?
>>> soluzione
Because acetate is metabolised by the bacteria of the rhizosphere in a week, while citrate lasts about a month. The choice depends on the stability of the buffer in the environment where it is used, as well as on the pKa and the capacity.
:::
