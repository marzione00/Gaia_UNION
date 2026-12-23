---
id: m03
titolo: Quotient, calculations and Gibbs energy
sottotitolo: Predicting the direction, calculating the composition, linking the constant to thermodynamics
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: reaction quotient; table of quantities; small-term approximation; standard Gibbs energy of reaction; degree of advancement; equilibrium yield; equilibrium constant
fonti: R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 15-4 and 15-5; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 6A and 6B; J. W. Gibbs, On the Equilibrium of Heterogeneous Substances, Transactions of the Connecticut Academy 3 (1876-1878) 108-248 and 343-524; Book of the galaxy, chapter “Chemical equilibrium”, sections “The reaction quotient”, “Equilibrium calculations” and “Gibbs energy and equilibrium”
---

## Which way it will go {#verso}

The constant says where the reaction stops, and one question comes first: given any mixture, will the reaction proceed towards the products or towards the reactants?

The answer is obtained by calculating the same combination as in the constant, with the concentrations of the moment instead of those at equilibrium. The quantity that results is called the **reaction quotient** and is indicated by $Q$:

$$Q = \frac{[\mathrm{C}]^c\,[\mathrm{D}]^d}{[\mathrm{A}]^a\,[\mathrm{B}]^b} \quad \text{(instantaneous concentrations)} .$$

The comparison between $Q$ and $K$ gives the direction. If $Q$ is smaller than $K$ there are too many reactants compared with equilibrium, and the reaction proceeds towards the products. If $Q$ is greater than $K$ there are too many products, and the reaction proceeds backwards. If $Q$ equals $K$ the system is already at equilibrium.

Núria uses the comparison before every charge. In one trial she found herself with a residue of the previous batch in the reactor: 0.40 molar in ester, 0.30 in water, and a charge was added that brought the acid to 0.20 and the alcohol to 0.25 molar. The quotient was $(0.40 \times 0.30)/(0.20 \times 0.25) = 2.4$, against a constant of 4.1: the mixture still had some way to go towards the products, and the reactor was started without being emptied.

::: figura libro-quoziente
{"w":660,"h":290,"items":[{"t":"arrow","p":[60,120,620,120],"c":"ax","w":1.6,"head":9},{"t":"text","p":[620,146],"s":"Q","c":"ax","size":14,"a":"end"},{"t":"line","p":[110,114,110,126],"c":"ax","w":1.4},{"t":"text","p":[110,146],"s":"10⁻⁴","c":"muted","size":12},{"t":"line","p":[220,114,220,126],"c":"ax","w":1.4},{"t":"text","p":[220,146],"s":"10⁻²","c":"muted","size":12},{"t":"line","p":[330,114,330,126],"c":"ax","w":1.4},{"t":"text","p":[330,146],"s":"1","c":"muted","size":12},{"t":"line","p":[440,114,440,126],"c":"ax","w":1.4},{"t":"text","p":[440,146],"s":"10²","c":"muted","size":12},{"t":"line","p":[550,114,550,126],"c":"ax","w":1.4},{"t":"text","p":[550,146],"s":"10⁴","c":"muted","size":12},{"t":"line","p":[385,80,385,160],"c":"force3","w":2.4},{"t":"text","p":[385,70],"s":"K","c":"force3","size":15},{"t":"arrow","p":[365,200,235,200],"c":"force2","w":2.2,"head":9},{"t":"text","p":[295,190],"s":"Q < K","c":"force2","size":13},{"t":"text","p":[295,226],"s":"the reaction proceeds","c":"ax","size":12},{"t":"text","p":[295,244],"s":"towards the products","c":"ax","size":12},{"t":"arrow","p":[405,200,535,200],"c":"force4","w":2.2,"head":9},{"t":"text","p":[475,190],"s":"Q > K","c":"force4","size":13},{"t":"text","p":[475,226],"s":"the reaction proceeds","c":"ax","size":12},{"t":"text","p":[475,244],"s":"towards the reactants","c":"ax","size":12},{"t":"text","p":[385,276],"s":"Q = K: equilibrium, no net change","c":"force3","size":12}]}
---
The reaction quotient $Q$ on a logarithmic scale, compared with the constant $K$. To the left of $K$ the reaction forms products, to the right it consumes them; in both cases $Q$ moves towards $K$.
:::

## The table of amounts {#tabella}

The calculation of the composition at equilibrium is organised with a three-row table, which the register calls the table of amounts and the manuals indicate with the abbreviation ICE, from initial, change and equilibrium.

Consider the acetate reaction with an initial charge of 1.00 molar acid and 1.00 alcohol, with constant 4.1.

| | acid | alcohol | ester | water |
|---|---|---|---|---|
| initial | 1.00 | 1.00 | 0 | 0 |
| change | $-x$ | $-x$ | $+x$ | $+x$ |
| equilibrium | $1.00-x$ | $1.00-x$ | $x$ | $x$ |

The row of the change follows the stoichiometric coefficients, with a minus sign for what is consumed. Substituting into the constant:

$$4.1 = \frac{x^2}{(1.00-x)^2} .$$

The equation is a perfect square on both sides, and it is best to take the root: $\sqrt{4.1} = 2.025 = x/(1-x)$, from which $x = 2.025/3.025 = 0.669$. At equilibrium 0.331 molar of acid and of alcohol remain, and 0.669 molar of ester and of water have formed, in agreement with Núria’s first measurement.

## When the equation does not simplify {#quadratica}

The square root works only when the coefficients are symmetrical. In the general case one arrives at an equation of second degree, or higher, and solves it.

Consider the dissolution of carbon dioxide in the irrigation water of the greenhouses, with the first dissociation of carbonic acid:

$$\mathrm{CO_2(aq)} + \mathrm{H_2O} \rightleftharpoons \mathrm{H^+} + \mathrm{HCO_3^-}, \qquad K = 4.3\times10^{-7} .$$

With an initial concentration of dissolved carbon dioxide of 0.020 molar, the table gives $K = x^2/(0.020-x)$, that is, $x^2 + 4.3\times10^{-7}x - 8.6\times10^{-9} = 0$, whose positive solution is $9.25\times10^{-5}$.

Here the **small-term approximation** comes in. Since $x$ turns out much smaller than 0.020, $x$ can be neglected in the denominator and one can write $x = \sqrt{K \times 0.020} = \sqrt{8.6\times10^{-9}} = 9.27\times10^{-5}$, with an error of two per thousand.

The approximation has to be justified, and the rule that the register adopts is five per cent: if $x$ turns out smaller than five per cent of the initial concentration, the approximation is accepted; otherwise the complete equation is solved. The check is made afterwards, by substituting the value found, because before the calculation one does not know what it will be.

## The constant and Gibbs energy {#gibbs}

The link between equilibrium and the thermodynamics of the thermochemistry planet is a single equation:

$$\Delta G^\circ = -RT\ln K .$$

The standard Gibbs energy of reaction, which is calculated from the tables of the energies of formation, determines the equilibrium constant, and conversely a measured constant gives the Gibbs energy.

Three cases are worth fixing. If $\Delta G^\circ$ is negative, the logarithm is positive and $K$ is greater than one: at equilibrium the products prevail. If it is positive, $K$ is less than one and the reactants prevail. If it is zero, $K$ is exactly one.

The scale is steep. At 298 kelvins, $RT$ is 2.48 kilojoules per mole, so a difference of 5.7 kilojoules per mole corresponds to a factor of ten in the constant. A reaction with $\Delta G^\circ$ of minus 40 kilojoules per mole has a constant of $10^7$, and one with plus 40 a constant of $10^{-7}$.

Núria points out the practical consequence to the students: between a useful reaction and a useless one there are often a few tens of kilojoules per mole, that is, the equivalent of a weak bond, and this explains why designing a synthesis is precision work.

::: figura libro-logk
{"w":660,"h":300,"items":[{"t":"line","p":[66,150,620,150],"c":"ax","w":1.4},{"t":"arrow","p":[330,282,330,20],"c":"ax","w":1.6,"head":9},{"t":"text","p":[338,28],"s":"log₁₀ K","c":"ax","size":12,"a":"start"},{"t":"text","p":[618,138],"s":"ΔG° (kJ/mol)","c":"ax","size":12,"a":"end"},{"t":"line","p":[66,146,66,154],"c":"ax","w":1.2},{"t":"text","p":[66,170],"s":"−60","c":"muted","size":11},{"t":"line","p":[154,146,154,154],"c":"ax","w":1.2},{"t":"text","p":[154,170],"s":"−40","c":"muted","size":11},{"t":"line","p":[242,146,242,154],"c":"ax","w":1.2},{"t":"text","p":[242,170],"s":"−20","c":"muted","size":11},{"t":"line","p":[418,146,418,154],"c":"ax","w":1.2},{"t":"text","p":[418,170],"s":"20","c":"muted","size":11},{"t":"line","p":[506,146,506,154],"c":"ax","w":1.2},{"t":"text","p":[506,170],"s":"40","c":"muted","size":11},{"t":"line","p":[594,146,594,154],"c":"ax","w":1.2},{"t":"text","p":[594,170],"s":"60","c":"muted","size":11},{"t":"line","p":[326,215,334,215],"c":"ax","w":1.2},{"t":"text","p":[320,219],"s":"−10","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,182.5,334,182.5],"c":"ax","w":1.2},{"t":"text","p":[320,186.5],"s":"−5","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,117.5,334,117.5],"c":"ax","w":1.2},{"t":"text","p":[320,121.5],"s":"5","c":"muted","size":11,"a":"end"},{"t":"line","p":[326,85,334,85],"c":"ax","w":1.2},{"t":"text","p":[320,89],"s":"10","c":"muted","size":11,"a":"end"},{"t":"plot","o":[330,150],"sx":4.4,"sy":6.5,"pts":[[-60,10.5115452],[60,-10.5115452]],"c":"force2","w":2.6},{"t":"text","p":[164,98.4],"s":"products favoured","c":"force3","size":12,"a":"start"},{"t":"text","p":[462,229.9],"s":"reactants favoured","c":"force4","size":12,"a":"start"},{"t":"text","p":[79.2,189],"s":"every 5.71 kJ/mol: a factor of 10 in K","c":"muted","size":11,"a":"start"}]}
---
Decimal logarithm of the equilibrium constant as a function of the standard Gibbs energy of reaction, at $25\,^\circ\mathrm C$. The line has slope $-1/(RT\ln10)$: a negative standard Gibbs energy corresponds to $K>1$, a positive one to $K<1$.
:::

## From the constant to the yield {#resa}

The last step translates the constant into what matters to a plant, that is, the fraction of reactant converted.

For a reaction $\mathrm{A} \rightleftharpoons \mathrm{B}$ with constant $K$, starting from pure A, the conversion at equilibrium is $K/(1+K)$. A constant of 1 gives fifty per cent, one of 10 ninety-one, one of 100 ninety-nine.

The relation shows why large constants stop making a difference. Going from 10 to 100 gains eight points of conversion; going from 100 to 1000 gains one. In the region of small constants, on the other hand, every factor counts: from 0.01 to 0.1 the conversion goes from one to nine per cent.

For reactions with different stoichiometries the formula changes, and the method remains the table of amounts. The register gives a ready-made table for the three cases most frequent in the plants of {{colonia}}, and Nadia has the students reconstruct it as an end-of-chapter exercise.

## The case in which the extent is large {#grande}

The small-term approximation covers the cases in which the constant is much smaller than the initial concentration. There is a symmetrical case, in which the constant is very large, and it deserves the same attention because the trick is similar with a twist.

Consider $\mathrm{A} + \mathrm{B} \rightleftharpoons \mathrm{C}$ with $K = 2.5\times10^{6}$ and a charge of 0.10 molar in A and in B. The table gives

$$2.5\times10^{6} = \frac{x}{(0.10-x)^2} ,$$

and trying to neglect $x$ in the denominator produces an absurd result, because $x$ is almost 0.10.

The correct method consists in reasoning the other way round: the reaction is supposed complete, bringing A and B to zero and C to 0.10 molar, and then one calculates how much the reaction goes back. Let $y$ be the quantity that returns; at equilibrium C is at $0.10-y$, A and B at $y$ each. Substituting,

$$2.5\times10^{6} = \frac{0.10-y}{y^2} \approx \frac{0.10}{y^2} ,$$

from which $y = \sqrt{0.10/2.5\times10^{6}} = 2.0\times10^{-4}$ molar. The approximation is checked as before: $y$ is 0.2 per cent of 0.10, so it is legitimate.

The general rule is to start from the composition closest to the equilibrium one, and to treat the deviation as a small term. With large constants one starts from the products, with small constants from the reactants.

## The three checks on the result {#controlli}

Every equilibrium calculation closes with three checks, which the register prescribes and which the students learn to carry out by heart.

All the final concentrations must be positive. A negative concentration points to a sign error in the extent or to the choice of the wrong root in the equation of second degree.

The quotient calculated with the final concentrations must reproduce the constant. It is the most effective check, it costs one division, and it uncovers almost all algebraic errors.

The material balance must add up. For each element, the total quantity at equilibrium must equal the quantity charged; in practice it is enough to verify it on one species, because the table of amounts guarantees it by construction when it is written properly.

Nadia adds a fourth check, of common sense: the result must be plausible. A conversion of ninety-nine per cent with a constant of 0.5 is impossible, and recognising it before redoing the sum saves time.

## A calculation worked out in full {#svolto}

It is worth following a complete case, with all the steps and the checks, because no description of the method replaces having seen it applied.

The problem is the one that Rohan Mistry put to Núria. A tank in the greenhouses contains 500 litres of water in equilibrium with the air of the greenhouse, which has a partial pressure of carbon dioxide of $6.3\times10^{-4}$ bars. How much inorganic carbon does the tank contain, at pH 7.5?

**Reactions.** The dissolution follows Henry’s law, $\mathrm{CO_2(g)} \rightleftharpoons \mathrm{CO_2(aq)}$, with a constant of 0.034 moles per litre per bar at twenty degrees. The first dissociation is $\mathrm{CO_2(aq)} + \mathrm{H_2O} \rightleftharpoons \mathrm{H^+} + \mathrm{HCO_3^-}$, with $K_1 = 4.3\times10^{-7}$.

**First species.** The dissolved carbon dioxide is $0.034 \times 6.3\times10^{-4} = 2.14\times10^{-5}$ molar.

**Second species.** The ratio between hydrogencarbonate and dissolved carbon dioxide is $K_1/[\mathrm{H^+}]$, that is, $4.3\times10^{-7}/3.16\times10^{-8} = 13.6$. The hydrogencarbonate is therefore $2.14\times10^{-5} \times 13.6 = 2.91\times10^{-4}$ molar.

**Third species.** The carbonate is obtained from the second dissociation, with $K_2 = 4.7\times10^{-11}$: it is $[\mathrm{HCO_3^-}] K_2/[\mathrm{H^+}] = 2.91\times10^{-4} \times 4.7\times10^{-11}/3.16\times10^{-8} = 4.3\times10^{-7}$ molar, that is, 0.14 per cent of the total, negligible.

**Total.** The inorganic carbon is $2.14\times10^{-5} + 2.91\times10^{-4} = 3.12\times10^{-4}$ molar, that is, 0.156 moles in the 500 litres, equal to 6.9 grams of carbon dioxide equivalent.

**Checks.** All the concentrations are positive. The quotient of the first dissociation, recalculated, gives $3.16\times10^{-8} \times 2.91\times10^{-4}/2.14\times10^{-5} = 4.3\times10^{-7}$, that is, the constant. The result is plausible: a few grams of gas in half a tonne of water, in agreement with the order of magnitude in the module on the greenhouses.

## Questions {#esercizi}

::: esercizio The direction of the reaction [base]
For a reaction with $K = 50$, a mixture has $Q = 120$. In which direction does it proceed?
>>> soluzione
Towards the reactants, because $Q$ is greater than $K$: there are too many products compared with the equilibrium composition.
:::

::: esercizio The table of amounts [medio]
2.00 molar of A and 2.00 of B are charged in the reaction $\mathrm{A} + \mathrm{B} \rightleftharpoons \mathrm{C} + \mathrm{D}$, with $K = 9.0$. How much C is formed?
>>> soluzione
$9.0 = x^2/(2.00-x)^2$, from which $3.0 = x/(2.00-x)$ and $x = 1.50$ molar. At equilibrium 0.50 molar of A and of B remain.
:::

::: esercizio The approximation justified [medio]
With $K = 1.8\times10^{-5}$ and an initial concentration of 0.10 molar, is the small-term approximation acceptable?
>>> soluzione
$x = \sqrt{1.8\times10^{-6}} = 1.34\times10^{-3}$, that is, 1.3 per cent of 0.10: below five per cent, so the approximation is accepted.
:::

::: esercizio From Gibbs to the constant [avanzato]
A reaction has $\Delta G^\circ = +18.0$ kilojoules per mole at 298 kelvins. What is $K$, and what conversion does it give starting from the pure reactant in a one-to-one reaction?
>>> soluzione
$\ln K = -18{,}000/(8.314 \times 298) = -7.27$, so $K = 7.0\times10^{-4}$. The conversion is $K/(1+K) = 7.0\times10^{-4}$, that is, 0.07 per cent: the reaction is practically at a standstill.
:::
