---
id: m17
titolo: The order of a reaction, determined twice
sottotitolo: The laboratory report of a class from {{colonia}}, written in the old laboratory of the abandoned mine of {{pianeta}}: the same reaction studied with the method of initial rates and with the method of graphs, two roads that have to give the same order, and the comparison between the constants that come out
tipo: relazione
livello: applica
minuti: 50
luogo: sito:miniera-abbandonata
concetti: method of initial rates; recognising the order from graphs; first-order reactions; rate constant; measuring velocity; rate law
fonti: A. I. Vogel, Vogel’s Textbook of Quantitative Chemical Analysis, 6th edition, Prentice Hall, 2000, chapter 15; D. C. Harris, Quantitative Chemical Analysis, 9th edition, Freeman, 2015, chapter 4; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17B; Book of the galaxy, chapter “Reaction rate”, section “Recognising the order from the data”
---
## Aim {#scopo}

The old laboratory of the abandoned mine of {{pianeta}} still has its benches, a fume hood and a spare spectrophotometer, and Rasmus Thorvald’s class uses it for long measurements. Today’s aim is to determine the order and the rate constant of the decomposition of a dye under basic conditions, with two independent methods, and to compare the results.

The dye absorbs at 610 nanometres, and the reaction bleaches it. The absorbance is proportional to the concentration, and therefore serves as a direct measure.

## Apparatus {#apparato}

A spectrophotometer with a cell thermostatted at 25.0 degrees; one-centimetre cuvettes; $2.00 \times 10^{-4}$ molar stock solution of dye; 0.100, 0.200 and 0.400 molar sodium hydroxide; a stopwatch; calibrated pipettes. The thermostatted cell is indispensable, because one degree of difference changes the constant by several per cent.

## First method: initial rates {#iniziali}

Equal volumes of dye and base are mixed in the cuvette, and the absorbance is recorded every five seconds for the first minute. The initial rate is obtained from the slope of the first points.

| Trial | $[\mathrm{dye}]_0$ | $[\mathrm{OH^-}]_0$ | $v_0$ (absorbance units per second) |
|---|---|---|---|
| 1 | $1.00 \times 10^{-4}$ | 0.0500 | $1.79 \times 10^{-3}$ |
| 2 | $0.50 \times 10^{-4}$ | 0.0500 | $0.88 \times 10^{-3}$ |
| 3 | $1.00 \times 10^{-4}$ | 0.100 | $3.52 \times 10^{-3}$ |
| 4 | $1.00 \times 10^{-4}$ | 0.200 | $6.95 \times 10^{-3}$ |

The comparison between the first and second trials gives the order with respect to the dye: halving the concentration halves the rate, so the order is one. The comparison between the first, the third and the fourth gives the order with respect to the hydroxide ions: doubling the base doubles the rate, so this order is one as well. The rate law is

$$v = k\,[\mathrm{dye}][\mathrm{OH^-}] ,$$

of overall order two.

## Second method: graphs {#grafici}

The second part follows a single trial to the end, with the base in large excess, 0.100 molar against $1.00 \times 10^{-4}$ of dye: under these conditions the concentration of the base stays practically constant, and the law is reduced to that of pseudo-first order.

| Time (s) | Absorbance | $\ln A$ |
|---|---|---|
| 0 | 0.550 | −0.598 |
| 60 | 0.374 | −0.983 |
| 120 | 0.254 | −1.370 |
| 180 | 0.173 | −1.755 |
| 240 | 0.118 | −2.137 |
| 300 | 0.080 | −2.526 |

The graph of the logarithm against time is a straight line: the logarithm falls by 0.385 every sixty seconds, and the pseudo-first-order constant is

$$k' = \frac{0.385}{60} = 6.4 \times 10^{-3}\ \text{per second}.$$

## The comparison {#confronto}

The two methods have to agree. From the pseudo-first-order constant one obtains the true one by dividing by the concentration of the base:

$$k = \frac{k'}{[\mathrm{OH^-}]} = \frac{6.4 \times 10^{-3}}{0.100} = 6.4 \times 10^{-2}\ \text{litres per mole per second}.$$

From the first method, using the first trial and the initial absorbance of 0.550 to convert the rate into units of concentration, one obtains $v_0 = 3.25 \times 10^{-7}$ moles per litre per second and therefore a constant of $6.5 \times 10^{-2}$ litres per mole per second. The two values agree to within two per cent.

## Why do it twice {#due}

The class discusses the point of the double determination. The method of initial rates is immune to the effect of the products and gives the orders with respect to all the reactants, but it needs many trials and measures a slope on a few points, where the error is larger. The method of graphs uses a single trial, exploits all the points and gives a precise constant, but it gives the order with respect to one species only and can be falsified by a product that slows the reaction.

The two methods, used together, cover each other’s defects, and it is the reason why serious reports give both.

## Sources of error {#errori}

Temperature is the first: with a typical activation energy, one degree changes the constant by about eight per cent, and the thermostatted cell is worth more than any care over the concentrations. The second is the dead time between the mixing and the first reading, which for this reaction is four or five seconds: it shifts the origin of time and lowers the initial absorbance a little, without changing the slope. The third is the calibration of the volume of the pipettes, which enters the concentrations directly. The fourth is the linearity of the instrument at high absorbances: the last useful point is the one that falls below 0.10, and beyond it one works in the noise.

## Conclusions {#conclusioni}

The reaction is first-order with respect to the dye and first-order with respect to the hydroxide ions, with overall order two and a constant of $6.4 \times 10^{-2}$ litres per mole per second at 25.0 degrees. The two methods agree to within two per cent.

The report closes with the sentence that Rasmus has everyone write: an order determined with a single method is a hypothesis, an order confirmed by two different methods is a measurement.

## One more check: the trial with the product {#prodotto}

Before closing, the class carries out the check suggested by the second module. The trial with 0.100 molar base is repeated, adding from the beginning a quantity of the bleached product equal to what would form halfway through the reaction.

The initial rate measured is $3.48 \times 10^{-3}$ absorbance units per second, against the $3.52 \times 10^{-3}$ of the trial without product: the difference is one per cent, within the error of the measurement. The product, therefore, leaves the rate unchanged, and the rate law obtained holds for the whole reaction instead of for the first instants alone.

The check also explains why the two methods gave the same result. If the product had slowed the reaction, the method of graphs would have given a smaller constant than the method of initial rates, and the discrepancy would have grown with the length of the trial. The agreement within two per cent is therefore, in turn, indirect proof that no product interferes.

Rasmus points out to the class the structure of the reasoning: two methods that agree confirm the law; if they had disagreed, the direction of the discrepancy would have indicated the cause. A disagreement, in the laboratory, is as informative as an agreement.

## Questions {#esercizi}

::: esercizio The constant at another concentration [medio]
With 0.200 molar base, what pseudo-first-order constant is expected, and what half-life?
>>> soluzione
$k' = 6.4 \times 10^{-2} \times 0.200 = 1.28 \times 10^{-2}$ per second; $t_{1/2} = 0.693/1.28 \times 10^{-2} \approx 54$ seconds.
:::

::: esercizio Dead time [medio]
If the first reading takes place five seconds after the mixing, does the error concern the slope or the intercept?
>>> soluzione
The intercept: the slope, that is, the constant, stays correct, while the absorbance read at time zero has already fallen a little.
:::
