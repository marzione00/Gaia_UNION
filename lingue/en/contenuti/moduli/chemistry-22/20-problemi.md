---
id: m20
titolo: Problems of the planet
sottotitolo: Eighteen exercises on buffers, capacity and titrations
tipo: problemi
livello: applica
minuti: 70
luogo: sito:relitto
concetti: Henderson-Hasselbalch equation; buffer capacity; buffering range; preparing a buffer; addition of a strong acid; acid-base titration; equivalence point; half-equivalence point; polyprotic acid
fonti: R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 17-1 to 17-4; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapters 9 and 14; D. D. Van Slyke, On the Measurement of Buffer Values, Journal of Biological Chemistry 52 (1922) 525-570; R. G. Bates, Determination of pH: Theory and Practice, 2nd edition, Wiley, 1973, chapter 4; Book of the galaxy, chapter “Buffer solutions”, section “Exercises”
---

## How to use these problems {#uso}

The first six ask you to apply the Henderson–Hasselbalch equation, the next seven concern capacity and sizing, the last five titrations and real cases.

## The data that recur {#dati}

| Pair | $K_a$ | pKa |
|---|---|---|
| formic acid and formate | $1.8\times10^{-4}$ | 3.75 |
| acetic acid and acetate | $1.8\times10^{-5}$ | 4.74 |
| carbonic acid, first | $4.5\times10^{-7}$ | 6.35 |
| dihydrogenphosphate and hydrogenphosphate | $6.3\times10^{-8}$ | 7.20 |
| ammonium and ammonia | $5.6\times10^{-10}$ | 9.25 |
| boric acid and borate | $5.8\times10^{-10}$ | 9.24 |
| hydrogencarbonate and carbonate | $4.7\times10^{-11}$ | 10.33 |

The ionic product of water is $1.0\times10^{-14}$ at 25 degrees. The maximum capacity of a pair is $0.576$ times its total concentration.

## How a solution is presented {#presentare}

The buffer register asks that every calculation deposited contain four elements, and the same structure holds for the problems that follow.

The conjugate pair, written with both species, and its pKa.

The check that the pH required falls within one unit of the pKa.

The calculation of the ratio or of the capacity, with the equation written out in full before substituting.

The check: positive concentrations, ratio between a tenth and ten, capacity compared with the load expected.

## Questions {#esercizi}

::: esercizio The pH of a buffer [base]
A buffer contains 0.20 molar acetic acid and 0.30 molar sodium acetate. What is the pH?
>>> soluzione
$\mathrm{pH} = 4.74 + \log(0.30/0.20) = 4.74 + 0.18 = 4.92$.
:::

::: esercizio The ratio required [base]
What ratio between acetate and acetic acid is needed for a buffer at pH 5.20?
>>> soluzione
$[\mathrm{A^-}]/[\mathrm{HA}] = 10^{5.20-4.74} = 10^{0.46} = 2.88$.
:::

::: esercizio The right pair [base]
A buffer has to be prepared at pH 9.3. Which pair in the table is best?
>>> soluzione
Ammonium and ammonia, with pKa 9.25, or boric acid and borate, with pKa 9.24. Both have their pKa less than a tenth away from the pH wanted.
:::

::: esercizio Dilution [base]
A buffer at pH 7.20 is diluted twenty times. What is the pH after the dilution?
>>> soluzione
It remains 7.20, because dilution divides both concentrations by the same factor and leaves the ratio unchanged. The invariance holds as long as the concentrations stay above the millimolar level.
:::

::: esercizio The maximum capacity [base]
What is the maximum capacity of a 0.15 molar buffer, and at what pH is it reached?
>>> soluzione
$0.576 \times 0.15 = 0.086$ moles per litre per unit of pH, at the pKa of the acid.
:::

::: esercizio The unbalanced buffer [base]
A phosphate buffer is prepared at pH 9.0. Why is it a bad idea?
>>> soluzione
Because the pKa is 7.20, so pH 9.0 is 1.8 units away: the ratio between the two species is 63, the capacity has fallen to about six per cent of the maximum and the acid reservoir is almost empty.
:::

::: esercizio The addition of acid [medio]
To one litre of buffer with 0.10 moles of acetic acid and 0.10 of acetate, 0.020 moles of hydrochloric acid are added. What is the final pH?
>>> soluzione
The acid converts 0.020 moles of acetate into acid: 0.080 of acetate and 0.120 of acid remain. $\mathrm{pH} = 4.74 + \log(0.080/0.120) = 4.74 - 0.18 = 4.56$.
:::

::: esercizio The addition of base [medio]
To the same buffer, 0.030 moles of sodium hydroxide are added instead. What is the final pH?
>>> soluzione
The base converts 0.030 moles of acid into acetate: 0.070 of acid and 0.130 of acetate remain. $\mathrm{pH} = 4.74 + \log(0.130/0.070) = 4.74 + 0.27 = 5.01$.
:::

::: esercizio The sizing [medio]
A circuit receives 0.0040 moles per litre per day of acid, and the drift permitted between two weekly checks is 0.30 units of pH. What total concentration is needed?
>>> soluzione
The weekly acid is 0.028 moles per litre, the capacity required $0.028/0.30 = 0.093$, and the concentration $0.093/0.576 = 0.16$ molar.
:::

::: esercizio The capacity away from the pKa [medio]
A 0.10 molar buffer works 0.8 units away from its pKa. What is its capacity?
>>> soluzione
With $r = 10^{-0.8} = 0.158$, the relative capacity is $4r/(1+r)^2 = 0.472$. The capacity is therefore $0.472 \times 0.576 \times 0.10 = 0.027$ moles per litre per unit of pH.
:::

::: esercizio How much acid before giving way [medio]
One litre of buffer contains 0.050 moles of acid and 0.050 of conjugate base. How many moles of strong acid can it absorb before the pH falls below the pKa minus one?
>>> soluzione
At the pKa minus one the ratio is 0.1, that is, 0.0091 moles of base and 0.0909 of acid. The acid absorbed is $0.050 - 0.0091 = 0.041$ moles.
:::

::: esercizio Preparation by weighing [medio]
How many grams of anhydrous sodium acetate, molar mass 82.03, are needed for one litre of 0.10 molar (total) buffer at pH 5.00, together with acetic acid?
>>> soluzione
The ratio is $10^{5.00-4.74} = 1.82$. The acetate is $0.10 \times 1.82/2.82 = 0.0645$ moles, that is, 5.29 grams; the acetic acid 0.0355 moles.
:::

::: esercizio The circuit that becomes depleted [medio]
A carbonate buffer at 5.0 millimoles per litre and pH 6.35 loses sixty per cent of its acid component through ventilation. What is the residual capacity?
>>> soluzione
After the loss there remain 2.5 millimoles per litre of hydrogencarbonate and 1.0 of carbonic acid: the ratio goes from 1 to 2.5, that is, the pH rises to 6.75 and the pair works 0.40 units from its pKa. The relative capacity is $4 \times 0.398/(1.398)^2 = 0.815$ and the total concentration has fallen to 3.5 millimoles per litre, so the capacity is 0.0016 moles per litre per unit of pH against the initial 0.0029.
:::

::: esercizio The titration curve [avanzato]
50.0 millilitres of 0.100 molar formic acid are titrated with 0.100 molar hydroxide. Calculate the pH at the beginning, at half-equivalence, at equivalence.
>>> soluzione
At the beginning, $[\mathrm{H^+}] = \sqrt{1.8\times10^{-4} \times 0.100} = 4.24\times10^{-3}$, that is, pH 2.37. At half-equivalence the pH is 3.75. At equivalence the formate is 0.0500 molar, with $K_b = 5.6\times10^{-11}$: $[\mathrm{OH^-}] = 1.67\times10^{-6}$, that is, pH 8.22.
:::

::: esercizio The indicator [avanzato]
For the previous titration, which indicator is chosen between methyl orange, which changes between 3.1 and 4.4, and phenolphthalein, which changes between 8.2 and 10.0?
>>> soluzione
Phenolphthalein, because the equivalence point falls at pH 8.22, within its transition range. Methyl orange would change in the buffered region, long before equivalence.
:::

::: esercizio The pKa from the titration [avanzato]
In a titration the equivalence volume turns out to be 24.80 millilitres and the pH read at 12.40 millilitres is 4.68. What is the pKa, and which correction has to be considered?
>>> soluzione
The apparent pKa is 4.68, because at half the equivalence volume the two species are equimolar. The correction for ionic strength has to be considered, which at this point of the titration is determined by the salt formed.
:::

::: esercizio The buffer of blood [avanzato]
Blood is buffered by the hydrogencarbonate system, with an apparent pKa of 6.10 in physiological conditions, and has pH 7.40. What ratio between hydrogencarbonate and dissolved carbon dioxide does this correspond to, and why does the buffer work in spite of the distance from the pKa?
>>> soluzione
The ratio is $10^{7.40-6.10} = 20$, that is, twenty to one, well outside the conventional range. The system works because it is open: the lungs regulate the carbon dioxide and the kidneys the hydrogencarbonate, so both reservoirs are continually rebuilt instead of running out.
:::

::: esercizio The complete sizing [avanzato]
A 500-litre tank at pH 6.8 receives 0.0025 moles per litre per day of acid, tolerates a drift of 0.25 units and contains 1.0 millimoles per litre of calcium. Choose the pair, the concentration and the interval between checks, justifying each choice.
>>> soluzione
The phosphate pair, with pKa 7.20, is 0.4 units from the pH wanted. With weekly checks the acid is 0.0175 moles per litre and the capacity required 0.070, which at 0.4 units from the pKa requires a concentration of $0.070/(0.576 \times 0.815) = 0.149$ molar. At that concentration the phosphate would precipitate with the calcium, and even with checks every two days, which reduce it to 0.043 molar, the quotient stays almost fifty times the solubility product of dicalcium phosphate. An organic buffer that leaves calcium in solution is therefore chosen, with a pKa close to 6.8: with checks every two days 0.035 molar is enough.
:::
