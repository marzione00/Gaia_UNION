---
id: m02
titolo: The equilibrium constant
sottotitolo: The law of mass action, the expression of the constant, Kc and Kp
tipo: capitolo
livello: applica
minuti: 55
luogo: base
concetti: law of mass action; equilibrium constant; concentration constant; pressure constant; combined constant; standard state; heterogeneous equilibrium
fonti: C. M. Guldberg, P. Waage, Über die chemische Affinität, Journal für praktische Chemie 19 (1879) 69-114; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 15-2 and 15-3; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 6B; Book of the galaxy, chapter “Chemical equilibrium”, sections “The law of mass action”, “Writing the constant” and “Constants in pressure”
c-pco2: pBar*co2
---

## Four charges, one ratio {#rapporto}

Núria Bastida repeated the synthesis of the acetate with four different charges, measuring the final composition each time. The results seemed unrelated until she calculated, for each trial, the ratio between the product of the concentrations of the products and that of the concentrations of the reactants.

| Trial | [acid] | [alcohol] | [ester] | [water] | Ratio |
|---|---|---|---|---|---|
| 1 | 0.33 | 0.33 | 0.67 | 0.67 | 4.1 |
| 2 | 0.15 | 0.85 | 0.85 | 0.15 | 1.0 |
| 3 | 0.22 | 0.46 | 0.78 | 0.54 | 4.2 |
| 4 | 0.10 | 1.25 | 0.90 | 0.45 | 3.2 |

Trial 2 and trial 4 gave values that disagreed. The reason was discovered by rereading the notebook, which showed that in those two charges the starting water had been measured badly. Once the measurements had been redone, all four trials gave a ratio between 4.0 and 4.2.

The ratio is constant. The composition at equilibrium changes from one charge to another, and the combination of concentrations that appears in that ratio stays the same.

## The law of mass action {#legge}

The result can be generalised. For a reaction

$$a\,\mathrm{A} + b\,\mathrm{B} \rightleftharpoons c\,\mathrm{C} + d\,\mathrm{D}$$

the combination that stays constant at equilibrium is

$$K_c = \frac{[\mathrm{C}]^c\,[\mathrm{D}]^d}{[\mathrm{A}]^a\,[\mathrm{B}]^b} ,$$

where the square brackets indicate the molar concentrations at equilibrium and the exponents are the stoichiometric coefficients. The quantity $K_c$ is called the **equilibrium constant** in concentration, and depends only on the reaction and on the temperature.

The statement takes the name of **law of mass action**. Three warnings accompany the formula, and the register gives them in bold.

The products go in the numerator and the reactants in the denominator, according to the direction in which the reaction is written. Reversing the direction means inverting the constant.

The exponents are the coefficients of the balanced equation as it has been written, and they change if the equation is multiplied by a factor.

The concentrations are those at equilibrium instead of the initial ones, and the calculation therefore requires knowing the final composition or working it out.

## Why the constant is dimensionless {#adimensionale}

In the table of the first section the ratio is 4.1 without units, and the reason requires a clarification that the students find pedantic until they get an exercise wrong.

In the rigorous form, the place of the concentrations is taken by the **activities**, that is, the concentrations divided by that of the standard state, which for a solute is one mole per litre. The ratio between a concentration and the standard one is a pure number, and the constant that results is dimensionless.

In practice the concentrations are written in moles per litre and the division is omitted, because dividing by one does not change the number. When the coefficients in the numerator and in the denominator balance each other, the omission is harmless; when they remain unbalanced, it leaves a trace, because an equilibrium constant written “in molar” has a numerical value that depends on the unit chosen. When reporting a constant it is therefore best to state the reference unit used for the concentrations, that is, the mole per litre, and then treat it as a pure number.

## Constants combine {#combinano}

The constant of a reaction can be obtained from those of related reactions, and this saves many measurements. Three rules are enough.

Reversing a reaction inverts the constant: if $K$ is 4.1 in the forward direction, it is $1/4.1 = 0.24$ in the reverse direction.

Multiplying the coefficients of a reaction by a number $n$ raises the constant to the power $n$: doubling the coefficients squares the constant.

Adding two reactions multiplies the constants. This rule is the most useful, because it makes it possible to build the constant of a complicated reaction from those of simple tabulated steps.

Tomás Enquist uses it for the springs. The dissolution of limestone in carbonated water,

$$\mathrm{CaCO_3(s)} + \mathrm{CO_2(aq)} + \mathrm{H_2O} \rightleftharpoons \mathrm{Ca^{2+}} + 2\,\mathrm{HCO_3^-} ,$$

is obtained by adding the dissolution of the carbonate and the first and second dissociation of carbonic acid, suitably combined. The resulting constant, at 25 degrees, is about $3.0\times10^{-5}$, and the value is the hinge of all the sums on the travertine terraces.

## From concentration to pressure {#kp}

For reactions between gases it is best to express the constant with partial pressures instead of concentrations:

$$K_p = \frac{p_\mathrm{C}^c\,p_\mathrm{D}^d}{p_\mathrm{A}^a\,p_\mathrm{B}^b} ,$$

where the pressures are divided by that of the standard state, one bar. The two constants are linked by the equation of state of gases:

$$K_p = K_c\,(RT)^{\Delta n} ,$$

with $\Delta n$ equal to the difference between the moles of gas of the products and those of the reactants, and $R$ expressed consistently with the units chosen.

When $\Delta n$ is zero the two constants coincide, as in the formation of hydrogen iodide from hydrogen and iodine. When the number of moles of gas changes, the two differ, and confusing a constant in pressure with one in concentration produces errors of several orders of magnitude.

Rohan Mistry almost always works in pressure, because in the greenhouses the quantities measured are the partial pressures of carbon dioxide and of water vapour. The air of {{pianeta}}, with {{pco2|3}} bars of carbon dioxide, makes the reference value high compared with the terrestrial one, and all the sums on the greenhouses start from there.

## Heterogeneous equilibria {#eterogenei}

When pure solids or liquids appear in the reaction, their activities are one by definition, because their standard state is the pure substance itself. They are therefore left out of the constant.

The decomposition of calcium carbonate,

$$\mathrm{CaCO_3(s)} \rightleftharpoons \mathrm{CaO(s)} + \mathrm{CO_2(g)} ,$$

has as its constant the pressure of the carbon dioxide alone: $K_p = p_{\mathrm{CO_2}}$. The fact has a consequence that surprises: the quantity of limestone in the kiln does not affect the pressure reached at equilibrium. A gram and a tonne give the same pressure, provided that a little is left.

The reason is that the activity of a pure solid depends on its nature, whatever its quantity. Doubling the limestone doubles the surface, hence the rate, and doubles the reverse rate too; the tie stays where it was.

The lime kiln at {{colonia}} works on this principle. For the limestone to decompose, the pressure of carbon dioxide in the kiln has to stay below the value of $K_p$ at the working temperature, and with the planet’s air already containing {{pco2|3}} bars of it the ventilation of the kiln is a serious problem.

## The units of the constant in practice {#unita}

The section on dimensionless constants leaves a question open, and it is worth closing it with a working rule, because it is the source of half of the students’ mistakes.

In the literature constants are found reported in three ways. Some are pure numbers, and they are those calculated with activities relative to stated standard states. Others carry a unit, for example molar or bars raised to a power, and they are those calculated with concentrations or pressures without dividing by the standard state. Others again state nothing, and require the convention to be deduced from the context.

The rule that the register adopts is this: the constant is always reported as a pure number, and beside it the reference unit is stated, that is, the mole per litre for solutes and the bar for gases. Whoever receives the figure can then reconstruct the calculation without ambiguity.

The case that generates most confusion concerns the passage from bars to atmospheres. A constant in pressure with $\Delta n = 2$ changes by a factor $1.013^2 = 1.026$ in passing from one reference to the other, that is, by two point six per cent, which is often within the experimental error and sometimes is not. For $\Delta n = -4$, the factor becomes 0.949, that is, five per cent.

Nadia assigns a simple exercise as a check: report the same measured value in the two conventions and say from what value of $\Delta n$ the difference exceeds five per cent. The answer is four, and the check takes three lines of calculation.

## What changes the constant and what does not {#cosa}

The list that follows sums up the module and anticipates the next planet.

The constant is changed by the temperature, the direction in which the reaction is written, the coefficients chosen to balance it, the convention on the standard state.

The constant is left unchanged by the quantities charged into the vessel, the presence of a catalyst, the volume of the vessel, the quantity of pure solid or liquid present, the addition of an inert gas at constant volume.

The second list is the one that the students find counterintuitive, because many of those quantities change the composition at equilibrium. Changing the quantities charged, for example, shifts the final composition and leaves constant the ratio that the constant expresses: it is exactly the content of the table with which this module opened.

## An exercise in combination {#combinazione}

The most frequent use of the rules of combination is building a constant that nobody has measured directly, and it is worth working one out in full.

Tomás Enquist wants the constant of the reaction

$$\mathrm{CaCO_3(s)} + \mathrm{CO_2(aq)} + \mathrm{H_2O} \rightleftharpoons \mathrm{Ca^{2+}} + 2\,\mathrm{HCO_3^-} ,$$

which governs the terraces. The tabulated constants are three.

The dissolution of calcite, $\mathrm{CaCO_3(s)} \rightleftharpoons \mathrm{Ca^{2+}} + \mathrm{CO_3^{2-}}$, with $K_{ps} = 3.3\times10^{-9}$.

The first dissociation of carbonic acid, $\mathrm{CO_2(aq)} + \mathrm{H_2O} \rightleftharpoons \mathrm{H^+} + \mathrm{HCO_3^-}$, with $K_1 = 4.3\times10^{-7}$.

The second dissociation, $\mathrm{HCO_3^-} \rightleftharpoons \mathrm{H^+} + \mathrm{CO_3^{2-}}$, with $K_2 = 4.7\times10^{-11}$.

The reaction wanted is obtained by adding the first, the second and the reverse of the third. The check is made on the species: the hydrogen ion appears as a product in the second and as a reactant in the reversed third, so it cancels; the carbonate appears as a product in the first and as a reactant in the reversed third, and it cancels too.

The resulting constant is

$$K = \frac{K_{ps} K_1}{K_2} = \frac{3.3\times10^{-9} \times 4.3\times10^{-7}}{4.7\times10^{-11}} = 3.0\times10^{-5} ,$$

in agreement with the value given above.

The procedure deserves two remarks. The first is that the species to be cancelled indicate which reactions to combine: one starts from the reaction wanted and looks for the steps that eliminate the unwanted species. The second is that the uncertainties are compounded together with the constants, so a constant combined from three values at five per cent carries an uncertainty that can reach fifteen.

## Questions {#esercizi}

::: esercizio Writing the constant [base]
Write the expression of $K_c$ for the reaction $2\,\mathrm{SO_2} + \mathrm{O_2} \rightleftharpoons 2\,\mathrm{SO_3}$.
>>> soluzione
$K_c = [\mathrm{SO_3}]^2 / ([\mathrm{SO_2}]^2[\mathrm{O_2}])$, with the concentrations at equilibrium expressed in moles per litre.
:::

::: esercizio Reversing and doubling [medio]
If the constant for $\mathrm{A} \rightleftharpoons \mathrm{B}$ is 25, what is it for $2\,\mathrm{B} \rightleftharpoons 2\,\mathrm{A}$?
>>> soluzione
Reversing gives $1/25 = 0.04$; doubling the coefficients squares it: $0.04^2 = 1.6\times10^{-3}$.
:::

::: esercizio The solid that does not appear [medio]
In the decomposition of limestone, why does doubling the quantity of solid leave the equilibrium pressure unchanged?
>>> soluzione
Because the activity of a pure solid is one whatever the quantity. Doubling the solid doubles both the rate of decomposition and that of recombination, and the tie stays at the same pressure.
:::

::: esercizio Da Kc a Kp [avanzato]
For $\mathrm{N_2} + 3\,\mathrm{H_2} \rightleftharpoons 2\,\mathrm{NH_3}$ at 700 kelvins one measures $K_c = 0.025$ with the concentrations in moles per litre. What is $K_p$ in bars?
>>> soluzione
$\Delta n = 2 - 4 = -2$, so $K_p = K_c (RT)^{-2}$ with $R = 0.08314$ litre bars per mole per kelvin. $RT = 58.2$, so $K_p = 0.025/58.2^2 = 7.4\times10^{-6}$.
:::
