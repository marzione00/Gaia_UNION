---
id: m09
titolo: Where the capacity formula comes from
sottotitolo: Van Slyke’s derivation and its maximum
tipo: dimostrazione
livello: approfondisci
minuti: 45
luogo: raro:cristalli
concetti: buffer capacity; Henderson-Hasselbalch equation; acid dissociation constant; conjugate pair; pKa
fonti: D. D. Van Slyke, On the Measurement of Buffer Values, Journal of Biological Chemistry 52 (1922) 525-570; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapter 9; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 17-3; Book of the galaxy, chapter “Buffer solutions”, section “Buffer capacity”
---

## What we want to prove {#scopo}

The formula of the buffer capacity,

$$\beta = 2.303\,C\,\frac{K_a[\mathrm{H^+}]}{(K_a + [\mathrm{H^+}])^2} ,$$

appears in manuals without a derivation, and the derivation is short and makes it clear where the two facts that the chapter uses come from: the maximum at the pKa and the value $0.576\,C$.

## The starting point {#partenza}

Consider a solution containing a conjugate pair, with total concentration $C = [\mathrm{HA}] + [\mathrm{A^-}]$, to which a quantity $n$ of strong base per litre is added.

The charge balance, neglecting the ions of water as a first approximation, says that the ions of the strong cation added must be balanced by the conjugate base formed, so

$$n = [\mathrm{A^-}] - [\mathrm{A^-}]_0 ,$$

that is, every mole of base added converts one mole of acid into conjugate base.

The fraction of the pair that is in the basic form is obtained from the dissociation constant:

$$[\mathrm{A^-}] = C\,\frac{K_a}{K_a + [\mathrm{H^+}]} .$$

## The derivation {#derivazione}

The capacity is the derivative of $n$ with respect to the pH:

$$\beta = \frac{\mathrm{d}n}{\mathrm{d\,pH}} = \frac{\mathrm{d}[\mathrm{A^-}]}{\mathrm{d\,pH}} .$$

It is best to go through the concentration of hydrogen ions. Since $\mathrm{pH} = -\log[\mathrm{H^+}]$, one has

$$\frac{\mathrm{d\,pH}}{\mathrm{d}[\mathrm{H^+}]} = -\frac{1}{2.303\,[\mathrm{H^+}]} ,$$

where 2.303 is the natural logarithm of ten, which appears every time one passes from decimal logarithms to natural ones.

Differentiating the expression of the conjugate base with respect to the concentration of hydrogen ions:

$$\frac{\mathrm{d}[\mathrm{A^-}]}{\mathrm{d}[\mathrm{H^+}]} = -\frac{C\,K_a}{(K_a + [\mathrm{H^+}])^2} .$$

Multiplying by the inverse derivative of the pH, the two minus signs cancel:

$$\beta = \frac{C\,K_a}{(K_a + [\mathrm{H^+}])^2} \times 2.303\,[\mathrm{H^+}] = 2.303\,C\,\frac{K_a[\mathrm{H^+}]}{(K_a + [\mathrm{H^+}])^2} .$$

## The maximum {#massimo}

To find where the capacity is greatest one differentiates with respect to the concentration of hydrogen ions and sets the result to zero.

It is best to simplify the notation by setting $h = [\mathrm{H^+}]$ and noting that the function to be maximised is $h/(K_a+h)^2$, because the rest is constant.

$$\frac{\mathrm{d}}{\mathrm{d}h}\frac{h}{(K_a+h)^2} = \frac{(K_a+h)^2 - h\cdot 2(K_a+h)}{(K_a+h)^4} = \frac{K_a - h}{(K_a+h)^3} .$$

The derivative vanishes for $h = K_a$, that is, for pH equal to pKa, and is positive before and negative after, so that is a maximum.

Substituting $h = K_a$ into the formula:

$$\beta_{\max} = 2.303\,C\,\frac{K_a^2}{(2K_a)^2} = \frac{2.303\,C}{4} = 0.5758\,C .$$

The value explains the practical rule: the maximum capacity is a little less than six tenths of the total concentration of the pair.

## The form with the ratio {#rapporto}

The formula can be rewritten in a way that shows better how it depends on the ratio between the two species.

Setting $r = [\mathrm{A^-}]/[\mathrm{HA}] = K_a/h$, with a few steps one obtains

$$\beta = 2.303\,C\,\frac{r}{(1+r)^2} ,$$

which has its maximum for $r = 1$ and is a quarter of the coefficient, as before.

The form shows that the capacity depends only on the ratio, that is, on the distance from the pKa, while the absolute value of the pH stays out of it. An acetate buffer at pH 4.74 and a borate buffer at pH 9.24 have the same capacity for the same total concentration, although they work four and a half units of pH apart.

## The contribution of water {#acqua}

The derivation has neglected the ions of water, and the neglect is legitimate in the central region of pH and falls at the extremes.

The complete formula includes two additional terms:

$$\beta = 2.303\left(\frac{C\,K_a h}{(K_a+h)^2} + h + \frac{K_w}{h}\right) .$$

The term $h$ counts at acidic pH, where the free hydrogen ions are abundant and absorb base by themselves; the term $K_w/h$ counts at basic pH, for the symmetrical reason.

At pH 2 the complete term $2.303\,h$ is 0.023 moles per litre per unit of pH, that is, more than a 0.010 molar buffer gives at its own pKa. A dilute strong acid, at low pH, is itself a buffer. The same holds for a dilute strong base at high pH, and this is why titration curves have flat stretches at the ends too.

Pietro Sandri points out that there is a single practical consequence: to buffer below pH 2 or above pH 12 a strong acid or base is enough, and no conjugate pair is needed.

## The capacity of a mixture of pairs {#miscela}

The derivation extends to solutions that contain several pairs, and the result is simple and useful.

Since the capacity is a derivative, and the derivative of a sum is the sum of the derivatives, the capacity of a mixture is the sum of the capacities of the single pairs:

$$\beta_{\text{tot}} = 2.303\left(\sum_i \frac{C_i K_i h}{(K_i + h)^2} + h + \frac{K_w}{h}\right) .$$

The formula explains how the universal buffer described in the module on preparation works: adding pairs with pKa values spread out one obtains an almost uniform capacity over a wide range.

The formula also explains a fact that the module on the data of the circuit shows: the capacity measured on a real water is the sum of the contributions of all the pairs present, including those that nobody put in on purpose. Attributing it entirely to the buffer added overestimates that buffer.

The case of point D of the circuit, at pH 9.4, is the example. The measured capacity is 0.00083, and the calculation shows that the contribution of the first carbonate pair is 0.00001 and that of the second 0.00082: the capacity observed comes almost entirely from the pair that at that pH is coming into operation, instead of from the one that one would expect.

## A numerical check {#verifica}

The formula is verified on the data of the experiment, and the comparison is the exercise that Linnea assigns.

The 0.100 molar acetate buffer, at its pKa, has a calculated capacity of $0.576 \times 0.100 = 0.0576$ moles per litre per unit of pH.

The experimental measurement, obtained from the addition of 1.00 millimole to fifty millilitres with a change in pH of 0.37 units, gives 0.054.

The discrepancy of seven per cent has two causes, which the students have to distinguish. The first is that the measurement is an average over a finite stretch, where the average capacity is smaller than the maximum. The second is the ionic strength, which in the 0.100 molar buffer is 0.050 molar and slightly reduces the effective value.

The contribution of the two causes is separated by repeating the measurement with additions ten times smaller: the residual discrepancy is then the one due to the ionic strength. This year’s class found 0.0565 with additions of 0.10 millimoles, that is, a residual discrepancy of two per cent.

## Questions {#esercizi}

::: esercizio Il 2.303 [base]
Where does the factor 2.303 in the formula come from?
>>> soluzione
From the passage between decimal and natural logarithms: the derivative of the pH with respect to the concentration of hydrogen ions contains $1/(\ln 10 \cdot [\mathrm{H^+}])$, and $\ln 10 = 2.303$.
:::

::: esercizio The maximum [medio]
Show that the capacity is greatest when the two species are equimolar.
>>> soluzione
Differentiating $h/(K_a+h)^2$ one obtains $(K_a-h)/(K_a+h)^3$, which vanishes for $h = K_a$. At that concentration the ratio between conjugate base and acid is one, that is, the two species are equimolar.
:::

::: esercizio The same capacity at different pH values [medio]
Why do an acetate buffer at pH 4.74 and a borate one at pH 9.24 have the same capacity, for the same concentration?
>>> soluzione
Because the capacity depends on the ratio between the two species, that is, on the distance from the pKa, instead of on the pH in itself. Both work at their own pKa, so both at the maximum.
:::

::: esercizio The strong acid as a buffer [avanzato]
Why does a dilute strong acid at pH 2 have an appreciable buffer capacity?
>>> soluzione
Because the term $2.303\,h$ of the complete formula is 0.023 moles per litre per unit of pH at pH 2. The free hydrogen ions, abundant at that pH, absorb the base added without any need for a conjugate pair.
:::
