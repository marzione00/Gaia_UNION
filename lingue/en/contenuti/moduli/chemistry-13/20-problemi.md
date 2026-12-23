---
id: m20
titolo: Problems
sottotitolo: Seventeen problems on three levels, from the expressions of the solubility product to molar solubilities, from the precipitation criterion to the common ion, from the separation of bromide and chloride to Mohr’s titration, from ammonia complexes to the acidity that dissolves fluorides, with the numbers of {{pianeta}}
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: solubility product; molar solubility; comparison of solubilities; common-ion effect; reaction quotient and precipitation; fractional precipitation; solubility and acidity; complex ions; orders of magnitude
fonti: original problems written for this planet; solubility products from D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 85th edition, CRC Press, 2004, section 8; Book of the galaxy, chapter “Solubility and heterogeneous equilibrium”, exercises
---
## The data {#dati}

Solubility products at 25 degrees: silver chloride $1.77\cdot10^{-10}$; silver bromide $5.35\cdot10^{-13}$; silver chromate $1.12\cdot10^{-12}$; barium sulfate $1.08\cdot10^{-10}$; calcium fluoride $3.45\cdot10^{-11}$; lead iodide $9.8\cdot10^{-9}$; magnesium hydroxide $5.61\cdot10^{-12}$; zinc hydroxide $3\cdot10^{-17}$. Formation constant of $\mathrm{[Ag(NH_3)_2]^+}$: $1.6\cdot10^{7}$. Acidity constant of hydrofluoric acid: $6.8\cdot10^{-4}$. Limiting molar conductivity of barium sulfate: 287 siemens centimetres squared per mole. Molar masses in grams per mole: barium sulfate 233.4; lead iodide 461.0; chloride 35.45; calcium hydroxide 74.09.

## How to tackle them {#metodo}

In solubility problems it is best always to begin with the dissolution equation, with its coefficients. The coefficients say how many times each concentration appears in the solubility product and how many ions of each type every unit of dissolved salt releases. Only then does one write the expression and substitute the numbers. For a one-to-one salt in pure water the solubility is the square root of the solubility product; for a one-to-two, the cube root of a quarter of it.

In precipitation problems one has to calculate the concentrations after the mixing, then the quotient, and compare it with the solubility product. In problems with a common ion it is best to neglect the contribution of the salt to the common ion only after checking that it is small. In separation problems one calculates, for each salt, the concentration of reagent at which it begins to precipitate, and compares them.

A last warning concerns orders of magnitude. Solubility products are extremely small numbers, and an error in the exponent changes the result ten times over. It is best to check every result with a comparison: a solubility calculated in the presence of a common ion must be smaller than that in pure water, one in acid larger, if the anion reacts with hydrogen.

In problems with hydroxides, finally, it is best to pass from the pH to the concentration of hydroxide with $[\mathrm{OH^-}] = 10^{-(14 - \mathrm{pH})}$, at 25 degrees, and always to check that the result is not smaller than the hydroxide already present in neutral water.

## Basic level {#base}

::: esercizio The expressions [base]
Write the solubility product of calcium phosphate, $\mathrm{Ca_3(PO_4)_2}$, and of lead chloride, $\mathrm{PbCl_2}$.
>>> soluzione
$[\mathrm{Ca^{2+}}]^3[\mathrm{PO_4^{3-}}]^2$; $[\mathrm{Pb^{2+}}][\mathrm{Cl^-}]^2$.
:::

::: esercizio Barium sulfate [base]
Calculate the solubility of barium sulfate in moles and in milligrams per litre.
>>> soluzione
$s = \sqrt{1.08\cdot10^{-10}} \approx 1.04\cdot10^{-5}$ moles per litre, that is, about 2.4 milligrams per litre.
:::

::: esercizio Lead iodide [base]
Calculate the molar solubility of lead iodide and its solubility in milligrams per litre.
>>> soluzione
$s = \sqrt[3]{9.8\cdot10^{-9}/4} \approx 1.35\cdot10^{-3}$ moles per litre, about 620 milligrams per litre.
:::

::: esercizio From the solubility to the constant [base]
A one-to-two salt has a solubility of $2.0\cdot10^{-4}$ moles per litre. What is its solubility product?
>>> soluzione
$K_{\mathrm{sp}} = 4s^3 = 4 \times (2.0\cdot10^{-4})^3 = 3.2\cdot10^{-11}$.
:::

::: esercizio Does it precipitate? [base]
Mix 50 millilitres of $2.0\cdot10^{-4}$ M barium chloride and 50 millilitres of $2.0\cdot10^{-4}$ M sodium sulfate. Does a precipitate form?
>>> soluzione
After the mixing the concentrations are $1.0\cdot10^{-4}$ M: $Q = 1.0\cdot10^{-8}$, greater than $1.08\cdot10^{-10}$. The barium sulfate precipitates.
:::

## Intermediate level {#medio}

::: esercizio The double common ion [medio]
Calculate the solubility of silver chloride in a 0.050 M solution of calcium chloride.
>>> soluzione
The chloride is 0.100 M: $s = 1.77\cdot10^{-10}/0.100 = 1.77\cdot10^{-9}$ moles per litre.
:::

::: esercizio Fluoride in excess [medio]
Calculate the solubility of calcium fluoride in a 0.020 M solution of sodium fluoride.
>>> soluzione
$s = 3.45\cdot10^{-11}/(0.020)^2 \approx 8.6\cdot10^{-8}$ moles per litre.
:::

::: esercizio Magnesium and hydroxide [medio]
A water contains 0.010 moles per litre of magnesium. At what pH does magnesium hydroxide begin to precipitate?
>>> soluzione
$[\mathrm{OH^-}] = \sqrt{5.61\cdot10^{-12}/0.010} \approx 2.4\cdot10^{-5}$, that is, pH about 9.4.
:::

::: esercizio Bromide and chloride [medio]
A solution contains 0.010 M bromide and 0.010 M chloride. Silver nitrate is added drop by drop. Which salt precipitates first? What fraction of the bromide is left in solution when silver chloride begins?
>>> soluzione
Silver bromide begins at $[\mathrm{Ag^+}] \approx 5.4\cdot10^{-11}$, the chloride at $1.8\cdot10^{-8}$: the bromide precipitates first. At that instant the bromide is $5.35\cdot10^{-13}/1.77\cdot10^{-8} \approx 3.0\cdot10^{-5}$ M, 0.3 per cent of the initial value.
:::

::: esercizio The Mohr method [medio]
A sample of 25.0 millilitres requires 9.8 millilitres of 0.0200 M silver nitrate, with a blank of 0.2 millilitres. How many milligrams of chloride per litre does it contain?
>>> soluzione
$9.6 \times 0.0200 = 0.192$ millimoles in 25.0 millilitres: $7.68\cdot10^{-3}$ moles per litre, about 272 milligrams per litre.
:::

::: esercizio The conductivity [medio]
A saturated solution of barium sulfate conducts 3.05 microsiemens per centimetre, ultrapure water 0.06. Calculate the solubility.
>>> soluzione
$s = 2.99\cdot10^{-6}/287 \times 1000 \approx 1.04\cdot10^{-5}$ moles per litre.
:::

::: esercizio Two silver salts [medio]
Which of silver chloride and silver chromate releases more silver in pure water? By how much?
>>> soluzione
The chloride: $[\mathrm{Ag^+}] = 1.33\cdot10^{-5}$. The chromate: $s = 6.5\cdot10^{-5}$ and $[\mathrm{Ag^+}] = 2s = 1.3\cdot10^{-4}$, about ten times more, even with a solubility product a hundred times smaller.
:::

## Advanced level {#avanzato}

::: esercizio Concentrated ammonia [avanzato]
Calculate the solubility of silver chloride in 2.0 M ammonia, knowing that the overall constant is $K = K_{\mathrm{sp}}K_f \approx 2.8\cdot10^{-3}$.
>>> soluzione
With $s^2/(2.0 - 2s)^2 = K$ one has $s/(2.0 - 2s) \approx 0.053$, from which $s \approx 0.096$ moles per litre.
:::

::: esercizio Zinc [avanzato]
A water contains $1.0\cdot10^{-3}$ moles per litre of zinc. At what pH does the hydroxide begin to precipitate? At what pH is a thousandth of the initial zinc left?
>>> soluzione
Start: $[\mathrm{OH^-}] = \sqrt{3\cdot10^{-17}/10^{-3}} \approx 1.7\cdot10^{-7}$, pH about 7.2. To leave $10^{-6}$ M: $[\mathrm{OH^-}] \approx 5.5\cdot10^{-6}$, pH about 8.7.
:::

::: esercizio Fluoride in acid [avanzato]
Calculate the solubility of calcium fluoride at pH 2, with the formula $s = \sqrt[3]{(K_{\mathrm{sp}}/4)(1 + [\mathrm{H^+}]/K_a)^2}$.
>>> soluzione
The factor is $1 + 0.010/6.8\cdot10^{-4} \approx 15.7$: $s = \sqrt[3]{8.6\cdot10^{-12} \times 247} \approx 1.3\cdot10^{-3}$ moles per litre, more than six times the solubility in pure water.
:::

::: esercizio The lime for a cubic metre [avanzato]
A cubic metre of mine water contains $1.0\cdot10^{-3}$ moles per litre of iron(III) and $1.0\cdot10^{-3}$ moles per litre of free acid. How many grams of calcium hydroxide are needed, in theory, to neutralise the acid and precipitate all the iron?
>>> soluzione
It takes $3 \times 10^{-3} + 10^{-3} = 4.0\cdot10^{-3}$ moles of hydroxide per litre, that is, 4.0 moles per cubic metre, supplied by 2.0 moles of calcium hydroxide: about 148 grams.
:::

::: esercizio The gypsum that evaporates [avanzato]
A water contains 0.020 M calcium and 0.010 M sulfate. Gypsum precipitates when the product of the concentrations exceeds about $2.4\cdot10^{-4}$. Does it precipitate at once? And after twenty per cent of the water has evaporated?
>>> soluzione
The product is $2.0\cdot10^{-4}$: not yet. Once twenty per cent has evaporated, the concentrations grow $1/0.8 = 1.25$ times and the product $1.25^2$: about $3.1\cdot10^{-4}$, and the gypsum precipitates.
:::
