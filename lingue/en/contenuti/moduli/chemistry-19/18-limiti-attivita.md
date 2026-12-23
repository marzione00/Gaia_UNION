---
id: m18
titolo: Where the constant stops being constant
sottotitolo: Activity, concentrated solutions and other limits of the model
tipo: limiti
livello: approfondisci
minuti: 45
luogo: minore:affioramento
concetti: activity; standard state; equilibrium constant; heterogeneous equilibrium; solubility product; equilibrium condition
fonti: P. Debye, E. Hückel, Zur Theorie der Elektrolyte, Physikalische Zeitschrift 24 (1923) 185-206; K. S. Pitzer, Activity Coefficients in Electrolyte Solutions, 2nd edition, CRC Press, 1991, chapter 3; W. Stumm, J. J. Morgan, Aquatic Chemistry, 3rd edition, Wiley, 1996, chapter 3; Book of the galaxy, chapter “Chemical equilibrium”, section “Common mistakes”
---

## The first limit: concentrated solutions {#concentrate}

The law of mass action written with concentrations works in dilute solutions and departs from the data as the concentrations grow. The phenomenon is general and has a precise cause.

The ions in solution attract and repel each other at a distance, and each surrounds itself with a cloud of ions of opposite charge. The cloud screens the charge, and the ion behaves as if it were present in a smaller quantity than the actual one. The quantity that describes the actual behaviour is the activity, linked to the concentration by the activity coefficient:

$$a_i = \gamma_i\,\frac{c_i}{c^\circ} .$$

In very dilute solutions $\gamma$ tends to one, and the constant written with concentrations coincides with the thermodynamic one. At an ionic strength of 0.1 molar the coefficients of monovalent ions are about 0.78 and those of divalent ions about 0.36, with departures of the apparent constant by a factor of two or three.

The ionic strength is calculated as

$$I = \frac{1}{2}\sum_i c_i z_i^2 ,$$

where $z_i$ is the charge of each ion, and for the waters of the springs it is between 0.04 and 0.11 molar, that is, in the region where the corrections count.

## The second limit: apparent constants {#apparenti}

In practice the complete correction is laborious, and a shortcut is used: the constant is measured under the working conditions and used under those conditions, and it is called an apparent or conditional constant.

The shortcut works on three conditions, and the register lists them.

The ionic strength must stay within twenty per cent of that at which the constant was measured, because the coefficients depend on it.

The ionic composition must be similar, because the extended Debye-Hückel law depends on the size of the ions as well as on their charge, and a water rich in sulfates behaves differently from one rich in chlorides at the same ionic strength.

The temperature must be that of the measurement, or the dependence on temperature must be known.

Outside these conditions an apparent constant has to be measured again, and this is the reason why the expedition determined the constant of carbonic acid in the local waters instead of using the tabulated one.

## The third limit: impure solids {#solidi}

The unit activity of solids holds for pure solids, and the travertine of the terraces is not one of them.

The deposit contains magnesium in place of calcium, in a fraction varying between two and nine per cent, and a mixed carbonate is a solid solution. Its activity, with respect to pure calcite, is less than one, and the apparent solubility product is altered as a result.

The effect can be measured: samples of travertine with nine per cent magnesium showed a solubility twenty per cent higher than that of pure calcite. For the sums on the terraces the correction is of the same order as the other uncertainties, and for the sums on scale in the pipes it can be left out, because there the solid that precipitates is almost pure.

A second case concerns the crystalline form. Calcium carbonate exists as calcite and as aragonite, with solubility products that differ by a factor of 1.5. A deposit of aragonite and one of calcite in equilibrium with the same water give different concentrations, and the aragonite slowly turns into calcite, which is the stable form. A system with two solid forms present is therefore not at equilibrium, even if it looks still.

## The fourth limit: coupled equilibria {#accoppiati}

A real system contains many equilibria that share the same species, and dealing with them one at a time gives wrong results.

The waters of the springs contain at least six: the two dissociations of carbonic acid, the self-ionisation of water, the dissolution of calcite, the formation of ion pairs between calcium and hydrogencarbonate, and the exchange with the carbon dioxide of the air.

Solving the system requires imposing all the equilibrium conditions together with the mass balances and the condition of electroneutrality, and one arrives at a system of non-linear equations that is solved numerically. Tomás Enquist uses a program that the expedition has written, and the register carries a warning: the program returns a solution even when one of the constants is wrong, and the only check is the comparison with an independent measurement.

## The fifth limit: what equilibrium does not say {#tace}

The most important limit is the one that the module on the bridge with kinetics has already stated, and it is worth repeating it among the limits.

A favourable equilibrium constant says that the transformation is possible, without saying that it takes place in a useful time. The supersaturated waters of the terraces are the example: the quotient exceeds the constant seven times over, and the system stays in that state for as long as the water takes to run down the steps.

The practical conclusion is that an equilibrium calculation sets a limit, and the question of how close the real system comes to it requires a measurement or a kinetic calculation. The equilibrium register carries on its cover the sentence that Núria chose: the constant says what is permitted, and permitted does not mean done.

## Questions {#esercizi}

::: esercizio Ionic strength [medio]
Calculate the ionic strength of a solution 0.020 molar in calcium chloride.
>>> soluzione
The calcium is 0.020 molar with charge 2, the chloride 0.040 molar with charge 1. $I = \frac{1}{2}(0.020 \times 4 + 0.040 \times 1) = 0.060$ molar.
:::

::: esercizio The apparent constant transferred [medio]
Why can an apparent constant measured in one water not be used in another with twice the ionic strength?
>>> soluzione
Because the activity coefficients depend on the ionic strength, and the apparent constant incorporates them. When the ionic strength changes the coefficients change, and so does the value of the apparent constant.
:::

::: esercizio Calcite and aragonite [avanzato]
A deposit contains both calcite and aragonite. Why can the system not be at equilibrium?
>>> soluzione
Because the two forms have different solubility products, so they cannot both be in equilibrium with the same solution. The aragonite, less stable, slowly turns into calcite, and until then the system is only apparently still.
:::

::: esercizio The program that always answers [avanzato]
What precaution does the use of a program that solves systems of coupled equilibria require?
>>> soluzione
Comparison with at least one independent measurement, because the program supplies a solution consistent with the constants it has been given, even when one of them is wrong.
:::
