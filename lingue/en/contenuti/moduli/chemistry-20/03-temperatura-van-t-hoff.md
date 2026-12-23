---
id: m03
titolo: Temperature and the van 't Hoff equation
sottotitolo: The only disturbance that changes the constant, and its quantitative form
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: exothermic reaction; endothermic reaction; van 't Hoff equation; standard enthalpy of reaction; equilibrium constant; Le Chatelier's principle; trade-off between yield and speed
fonti: J. H. van ’t Hoff, Études de dynamique chimique, Frederik Muller, Amsterdam, 1884; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, sections 15-6 and 13-5; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 6B; M. W. Chase, NIST-JANAF Thermochemical Tables, 4th edition, 1998; Book of the galaxy, chapter “Disturbing the equilibrium”, sections “Changing the temperature” and “The van ’t Hoff equation”
---

## The disturbance unlike the others {#diversa}

Adding a reactant, compressing, expanding: all these disturbances shift the composition and leave the constant where it was. Temperature is the only one that changes the constant itself.

The difference is one of principle. The other disturbances shift the quotient with respect to a fixed constant, and the system readjusts by coming back to equal it. Temperature shifts the constant, and the system readjusts by chasing a new value.

The disturbance notebook marks the distinction with two separate columns, and Ingrid Solberg points out that this explains why temperature is the only lever that can make possible a reaction that at another temperature is impossible.

## The direction of the shift {#verso}

Le Chatelier’s principle gives the direction in one line. On heating, the system shifts in the direction that absorbs heat, that is, the endothermic one.

For an exothermic reaction, heat appears among the products, so heating shifts towards the reactants and the constant decreases. For an endothermic reaction heat appears among the reactants, heating shifts towards the products and the constant increases.

The image of heat as a reactant or a product works and should be used with caution. Writing

$$\mathrm{N_2} + 3\,\mathrm{H_2} \rightleftharpoons 2\,\mathrm{NH_3} + \text{heat}$$

helps to remember the direction, and treating heat as a chemical species in the equilibrium constant is wrong. The correct justification goes through the van ’t Hoff equation.

## The van ’t Hoff equation {#equazione}

The quantitative form links the constant to the temperature through the enthalpy of reaction:

$$\frac{\mathrm{d}\ln K}{\mathrm{d}T} = \frac{\Delta H^\circ}{RT^2} .$$

Integrating between two temperatures, on the assumption that the enthalpy stays constant over the interval, one obtains the form used in calculations:

$$\ln\frac{K_2}{K_1} = -\frac{\Delta H^\circ}{R}\left(\frac{1}{T_2} - \frac{1}{T_1}\right) .$$

The equation has the same structure as the Arrhenius one from the temperature planet, with the enthalpy of reaction in place of the activation energy, and the resemblance is instructive and misleading at once. It is instructive because the graphs are read in the same way; it is misleading because the two quantities are independent: a reaction may have a high barrier and a small enthalpy.

The sign of the enthalpy decides the direction. With $\Delta H^\circ$ negative, that is, exothermic, an increase in temperature makes the logarithm of the ratio negative, so the constant decreases. With $\Delta H^\circ$ positive, the constant increases.

::: figura libro-vanthoff
{"w":640,"h":306,"items":[{"t":"axes","o":[80,250],"x":[340,""],"y":[215,""],"sx":420,"sy":15.5,"xt":[[0.2,"1.2"],[0.4,"1.4"],[0.6,"1.6"]],"yt":[[0.5,"−14"],[2.5,"−12"],[4.5,"−10"],[6.5,"−8"],[8.5,"−6"]]},{"t":"text","p":[40,28],"s":"ln Kₚ","c":"ax","size":12,"a":"start"},{"t":"text","p":[420,292],"s":"1000/T (1/K)","c":"ax","size":13,"a":"end"},{"t":"plot","o":[80,250],"sx":420,"sy":15.5,"pts":[[0.12,1.1725231],[0.77,9.3776111]],"c":"force3","w":1.6,"dash":true},{"t":"circle","p":[392.8,109.6,5],"c":"force2"},{"t":"text","p":[400.8,125.6],"s":"300 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[283.9,160.3,5],"c":"force2"},{"t":"text","p":[291.9,176.3],"s":"400 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[240.8,180.4,5],"c":"force2"},{"t":"text","p":[248.8,196.4],"s":"450 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[203.2,197.9,5],"c":"force2"},{"t":"text","p":[211.2,213.9],"s":"500 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[170.2,213.3,5],"c":"force2"},{"t":"text","p":[178.2,229.3],"s":"550 °C","c":"ax","size":11,"a":"start"},{"t":"circle","p":[141,226.8,5],"c":"force2"},{"t":"text","p":[149,242.8],"s":"600 °C","c":"ax","size":11,"a":"start"},{"t":"text","p":[440,200],"s":"slope = −ΔH°/R","c":"force3","size":12,"a":"start"},{"t":"text","p":[440,222],"s":"ΔH° ≈ −105 kJ","c":"force3","size":12,"a":"start"}]}
---
Van ’t Hoff plot for the synthesis of ammonia, with the constants measured between $300$ and $600\,^\circ\mathrm C$ (pressures in atmospheres). The points lie almost on a straight line of positive slope, as expected for an exothermic reaction; the slope corresponds to $\Delta H^\circ\simeq-105\un{kJ}$.
:::

## How much the constant changes {#quanto}

The size can be calculated, and it is best to have a few orders of magnitude in mind.

| $\Delta H^\circ$ (kJ/mol) | Factor on $K$ from 300 to 310 K | Factor from 700 to 800 K |
|---|---|---|
| +100 | 3.6 | 8.6 |
| +40 | 1.68 | 2.36 |
| +10 | 1.14 | 1.24 |
| −10 | 0.88 | 0.81 |
| −40 | 0.60 | 0.42 |
| −100 | 0.27 | 0.12 |

The table shows that the effect of temperature on the constant is strong for reactions with large enthalpies and modest for those that are almost athermal. The esterification of the acetate, with an enthalpy of minus 4 kilojoules per mole, changes its constant by about fourteen per cent between twenty and fifty degrees, and this is why the experiment on the previous planet gives almost the same result even at different temperatures.

The synthesis of ammonia, with minus 92 kilojoules per mole, is the opposite case: the constant falls by more than a factor of seven between 700 and 800 kelvins.

## The compromise {#compromesso}

Here arises the central problem of industrial chemistry, and the station faces it twice a day.

For an exothermic reaction, lowering the temperature increases the constant, and so improves the yield at equilibrium. Lowering the temperature reduces the rate, however, according to the Arrhenius equation, and so worsens the time needed to approach that equilibrium.

The two needs are opposed, and the compromise is found in three ways, which the modules on the two industrial processes work out in detail.

The first is the catalyst, which increases the rate without touching the constant, making it possible to work colder in the same time.

The second is pressure, when the stoichiometry allows it, which recovers in yield what the high temperature has taken away.

The third is the reaction in stages with intermediate cooling, used in the contact plant: one works hot to go fast, cools the mixture, makes a second pass over a catalyst at a lower temperature, where the constant is greater.

On {{pianeta}}, with {{Tc|1}} degrees outside, the third way has a particular cost, because cooling requires getting rid of heat into surroundings that are already hot. Sunniva Krogh’s plant spends thirty-two per cent of its energy on cooling, against the seven per cent of an equivalent terrestrial plant.

## The van ’t Hoff plot {#grafico}

Plotting the logarithm of the constant against the reciprocal of the absolute temperature gives a straight line, whose slope is $-\Delta H^\circ/R$.

The graph serves for two things. The first is obtaining the enthalpy of reaction from equilibrium measurements, which is often easier than measuring it with a calorimeter, above all for slow reactions or for equilibria in solution. The second is extrapolating the constant to temperatures where it has not been measured, with the caution that applies to every extrapolation.

A curvature of the graph signals that the enthalpy of reaction changes with temperature, something that happens when the heat capacities of the reactants and of the products differ. The correction is made with Kirchhoff’s law, which the thermochemistry planet introduced, and for intervals of a hundred degrees the curvature is usually negligible.

The notebook carries a warning from Ingrid: a line drawn through only two points shows no curvature by construction, and the check requires at least four temperatures.

## A calculation worked out in full {#svolto}

The typical calculation consists in predicting the constant at a working temperature starting from a value tabulated at another, and it is best to follow it step by step.

The contact plant of {{colonia}} works with a constant known at 400 degrees, equal to 397 bars to the power minus one half, for the reaction written with half a mole of oxygen. The enthalpy of reaction is minus 98.9 kilojoules per mole of trioxide. What is the constant at 500 degrees?

**The temperatures.** 400 degrees are 673.15 kelvins, 500 degrees are 773.15.

**The difference of the reciprocals.** $1/773.15 - 1/673.15 = 1.2934\times10^{-3} - 1.4856\times10^{-3} = -1.922\times10^{-4}$ per kelvin.

**The application.**

$$\ln\frac{K_2}{K_1} = -\frac{\Delta H^\circ}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right) = \frac{98{,}900}{8.314} \times (-1.922\times10^{-4}) \times (-1) \times (-1) .$$

It is best to proceed with caution over the signs. The enthalpy is negative, so $-\Delta H^\circ/R = +11{,}896$ kelvins; multiplied by $-1.922\times10^{-4}$ it gives $-2.286$.

**The result.** $K_2 = 397 \times e^{-2.286} = 397 \times 0.1017 = 40.4$ bars to the power minus one half.

**The check.** The tabulated value at 500 degrees is 48.1, and the calculation gives 40.4: the discrepancy of sixteen per cent is due to the change of the enthalpy of reaction over the interval, which integration at constant enthalpy neglects. For an interval of a hundred degrees on a reaction with a large enthalpy, this is the order of error to be expected.

**The reading.** The result says that a hundred degrees more divide the constant by ten. For the plant it means that every degree gained on the catalyst is worth, in yield, as much as an increase in pressure of about five per cent, and it is the sum that justifies the research programme on low-temperature catalysts.

## The double use of the graph {#doppio}

The van ’t Hoff plot is used in two directions, and it is best to distinguish them because the requirements are different.

**From the data to the enthalpy.** The constants are measured at four or five temperatures, the line is drawn and its slope is obtained. The requirement is that the interval be wide enough to give a well-defined slope, and narrow enough to justify the constant enthalpy. Experience shows that a hundred degrees are the usual compromise.

**From the enthalpy to the constant.** One starts from a tabulated value and from the enthalpy, and extrapolates. The requirement is that the extrapolation stay close to the known point, because the error grows with the distance, as the previous sum showed.

Ingrid Solberg prescribes that beside every extrapolated constant one report the distance from the known point and an estimate of the error. A constant extrapolated by two hundred degrees should be treated as an order of magnitude instead of as a number.

## The station’s four reactions {#quattro}

The table gathers the reactions that the plants of {{colonia}} carry out, with their enthalpy and the direction in which temperature pushes the equilibrium.

| Reaction | $\Delta H^\circ$ (kJ/mol) | On heating |
|---|---|---|
| synthesis of ammonia | −92.2 | worse |
| oxidation of sulfur dioxide | −98.9 | worse |
| decomposition of calcium carbonate | +178.3 | better |
| esterification of the acetate | −4.0 | almost unchanged |

Three of the four are exothermic, and it is the most frequent case among the reactions of industrial interest, because a reaction that releases energy is often also favoured at ordinary temperatures.

The consequence is that the compromise between yield and rate is the rule instead of the exception, and that research on catalysts has as its main aim the lowering of the working temperature.

The fourth row is the useful exception. An almost athermal reaction has a constant that temperature hardly moves, so the temperature is chosen on the kinetics alone, and the design becomes much simpler. The notebook gives the rule: in front of a new reaction, the first thing to look at is the enthalpy, because it decides whether there will be a compromise to manage.

## What changes and what does not {#cosa}

The list sums up the two previous modules and this one.

Temperature changes the equilibrium constant, and with it the composition.

Volume, total pressure, the quantities charged and the removal of the products change the composition while leaving the constant where it is.

The catalyst and the inert gas at constant volume leave both the constant and the equilibrium composition unchanged, and the first changes the time needed to reach it.

The standard state chosen and the direction in which the reaction is written change the numerical value of the constant without changing anything in the system.

Kwame Adjei has the students fill in the same table from memory at the beginning of every test, because it is the working summary of the three modules and because the mistakes in examinations are concentrated in the last two lines.

## Questions {#esercizi}

::: esercizio The direction of heating [base]
The decomposition of calcium carbonate absorbs 178 kilojoules per mole. On heating, does the constant increase or decrease?
>>> soluzione
It increases, because the reaction is endothermic: on heating the system shifts in the direction that absorbs heat, that is, towards the products.
:::

::: esercizio The calculation with van ’t Hoff [medio]
A reaction has $\Delta H^\circ = -58$ kilojoules per mole and $K = 12$ at 300 kelvins. What is it at 350 kelvins?
>>> soluzione
$\ln(K_2/12) = (58{,}000/8.314)(1/350 - 1/300) = 6977 \times (-4.762\times10^{-4}) = -3.32$, so $K_2 = 12 \times 0.0361 = 0.43$.
:::

::: esercizio The constant that hardly moves [medio]
Why can the experiment on esterification be carried out equally well at 30 or at 50 degrees?
>>> soluzione
Because the enthalpy of reaction is only minus 4 kilojoules per mole, so the constant changes by about nine per cent over that interval, little enough to leave the conclusion of the experiment intact.
:::

::: esercizio The compromise [avanzato]
For an exothermic reaction, list the three ways of reconciling yield and rate and say which costs most on this planet.
>>> soluzione
Catalyst, high pressure when the stoichiometry allows it, and stages with intermediate cooling. On this planet cooling is the most expensive, because the heat has to be got rid of into surroundings at eighty-six degrees.
:::
