---
id: m03
titolo: Calculating a heat nobody has measured
sottotitolo: Hess’s law and its three applications at the outpost on {{pianeta}}: adding reactions to obtain a third one, calculating an enthalpy of reaction from standard enthalpies of formation, estimating it from bond energies, and the comparison between the heating values of the fuels the colony can produce
tipo: capitolo
livello: approfondisci
minuti: 70
luogo: sito:avamposto
concetti: Hess's law; standard enthalpies of formation; bond enthalpies; calorific value of fuels; enthalpy and enthalpy change; enthalpy of phase changes
fonti: G. H. Hess, Thermochemische Untersuchungen, Annalen der Physik und Chemie 50 (1840) 385-404; M. W. Chase, NIST-JANAF Thermochemical Tables, 4th edition, 1998; J. D. Cox, D. D. Wagman, V. A. Medvedev, CODATA Key Values for Thermodynamics, Hemisphere, 1989; Book of the galaxy, chapter “Thermochemistry and calorimetry”, sections “Hess’s law”, “Standard enthalpies of formation” and “Bond enthalpies”
---
## The outpost’s problem {#problema}

The outpost that guards the deposit east of {{colonia}} burns carbon monoxide in a catalytic stove, because the monoxide is the by-product of a process at the plant and costs less than methane. Eleni Vasilakis, who decides on the fuels, wants to know how much energy is released by the formation of the monoxide from carbon, because she needs that number for the overall balance of the process. The trouble is that that reaction escapes direct measurement. Burning carbon in little oxygen always gives a mixture of monoxide and dioxide, and no calorimeter can separate the two contributions.

Kiran Mehta replies that the number can be calculated, and that the road was opened in 1840 by a Russian chemist named Germain Henri Hess.

## Hess’s law {#hess}

Studying the heats of neutralisation and dilution, Hess observed that the overall heat of a transformation is the same whether it takes place in a single step or in several successive steps. In modern language:

> the change in enthalpy of a reaction is the sum of the changes in enthalpy of the steps into which it can be broken down, whatever the path chosen.

The law follows from a property already seen: enthalpy is a state function, and its change depends only on the initial state and the final one. Hess established it experimentally about ten years before the first law was formulated in a general way, and it is an example of a law discovered by measurement before theory.

There are three practical consequences. An equation can be reversed, changing the sign of its enthalpy. It can be multiplied by a number, multiplying the enthalpy by the same number. Two equations can be added, adding the enthalpies.

## First application: adding reactions {#sommare}

Eleni’s problem is solved with two measurements that the calorimeter can make. The complete combustion of carbon gives

$$\mathrm{C(s) + O_2 \longrightarrow CO_2} \qquad \Delta H = -393.5\ \text{kJ mol}^{-1} ,$$

and the combustion of the monoxide, which burns cleanly in oxygen, gives

$$\mathrm{CO + \tfrac{1}{2}\,O_2 \longrightarrow CO_2} \qquad \Delta H = -283.0\ \text{kJ mol}^{-1} .$$

The reaction sought, $\mathrm{C(s) + \tfrac{1}{2}O_2 \rightarrow CO}$, is obtained by adding the first to the reverse of the second:

$$\Delta H = -393.5 - (-283.0) = -110.5\ \text{kJ mol}^{-1} .$$

The number that no calorimeter could give comes out of a subtraction. Eleni immediately draws the practical consequence from it: burning carbon as far as the monoxide releases only about a quarter of the energy of complete combustion, and the monoxide keeps the remaining three quarters. As a fuel it is worth little per kilogram, because it is a heavy molecule already partly oxidised, and the outpost’s stove makes sense only because that gas would otherwise be waste.

## Second application: enthalpies of formation {#formazione}

Adding reactions case by case is laborious, and chemists have found a way to do it once and for all. The **standard enthalpy of formation** $\Delta H^\circ_{\mathrm{f}}$ of a compound is the change in enthalpy of the reaction that forms it, in the standard state, starting from the elements in their most stable states. By definition, the enthalpy of formation of an element in its most stable state is zero.

From these quantities the enthalpy of any reaction is obtained with a single formula:

$$\Delta H^\circ = \sum \Delta H^\circ_{\mathrm{f}}(\text{products}) - \sum \Delta H^\circ_{\mathrm{f}}(\text{reactants}) ,$$

each multiplied by its own coefficient. It is Hess’s law applied to an imaginary path that passes through the elements: the reactants are broken down into their elements, and with those elements the products are built.

| Substance | $\Delta H^\circ_{\mathrm{f}}$ (kJ mol⁻¹) |
|---|---|
| $\mathrm{CO_2}$ gas | −393.5 |
| $\mathrm{H_2O}$ liquid | −285.8 |
| $\mathrm{H_2O}$ gas | −241.8 |
| $\mathrm{CO}$ gas | −110.5 |
| $\mathrm{CH_4}$ gas | −74.6 |
| $\mathrm{C_2H_2}$ gas | +227.4 |
| $\mathrm{C_2H_5OH}$ liquid | −277.6 |
| $\mathrm{CaO}$ solid | −635.1 |
| $\mathrm{CaCO_3}$ solid | −1207.6 |
| $\mathrm{Fe_2O_3}$ solid | −824.2 |

Kiran applies the formula to the combustion of methane. The products are one mole of carbon dioxide and two of liquid water, the reactants one mole of methane and two of oxygen, which counts zero:

$$\Delta H^\circ = [-393.5 + 2(-285.8)] - (-74.6) = -890.5\ \text{kJ mol}^{-1} ,$$

the value used in the first module. Then he applies it to the decomposition of limestone, which the colony uses to produce lime:

$$\mathrm{CaCO_3 \rightarrow CaO + CO_2} \qquad \Delta H^\circ = -635.1 - 393.5 + 1207.6 = +179.0\ \text{kJ mol}^{-1} ,$$

strongly endothermic, as the consumption of the lime kiln confirms.

The students notice the positive sign for acetylene, which is one of the few substances with an enthalpy of formation greater than zero: forming it from the elements takes energy, and that energy stays stored in the molecule, which gives it back when it burns.

::: figura libro-formazione
{"w":640,"h":290,"items":[{"t":"arrow","p":[40,270,40,25],"c":"muted","w":1.4,"head":7},{"t":"text","p":[46,30],"s":"H","c":"muted","size":13,"a":"start"},{"t":"line","p":[80,60,330,60],"c":"ax","w":2.6},{"t":"text","p":[338,65],"s":"C(graphite) + 2 H₂(g) + 2 O₂(g)   (H = 0)","c":"ax","size":12,"a":"start"},{"t":"line","p":[80,76.4582,250,76.4582],"c":"ax","w":2.6},{"t":"text","p":[258,81.4582],"s":"CH₄(g) + 2 O₂(g)","c":"ax","size":12,"a":"start"},{"t":"line","p":[80,272.322,330,272.322],"c":"ax","w":2.6},{"t":"text","p":[338,277.322],"s":"CO₂(g) + 2 H₂O(l)","c":"ax","size":12,"a":"start"},{"t":"arrow","p":[200,63,200,73.4582],"c":"force2","w":2,"head":6},{"t":"text","p":[188,72],"s":"−74.8","c":"force2","size":11,"a":"end"},{"t":"arrow","p":[300,64,300,268.322],"c":"force3","w":2.4,"head":9},{"t":"text","p":[308,206.2],"s":"−393.5 + 2(−285.8) = −965.1","c":"force3","size":12,"a":"start"},{"t":"arrow","p":[140,80.4582,140,268.322],"c":"force4","w":2.4,"head":9},{"t":"text","p":[148,174.4],"s":"ΔH° = −890.3 kJ","c":"force4","size":13,"a":"start"}]}
---
Calculating the enthalpy of combustion of methane by going through the elements. The zero level is that of the elements in their reference forms; methane lies $74.8\un{kJ}$ lower, the products $965.1\un{kJ}$ lower. The difference is the enthalpy of reaction.
:::

## The state matters {#stato}

The table lists water twice, liquid and gaseous, with a difference of 44 kilojoules per mole: it is the enthalpy of vaporisation. The distinction produces the two heating values of fuels. The higher heating value counts the water produced as liquid, that is, it includes the heat recovered by condensing the vapour; the lower one counts it as vapour, because in ordinary boilers the vapour leaves by the flue. For methane the two values differ by ten per cent, and confusing one with the other is the most frequent mistake in sums on fuels.

In the boilers of {{colonia}} the vapour is condensed on purpose, because the recovered water re-enters the cycle of the electrolyser together with its heat: the boiler is, at the same time, a source of energy and a source of water.

## Third application: bond energies {#legami}

When enthalpies of formation are missing, as for a newly synthesised compound, an estimate remains. Breaking a bond takes energy, forming one releases it, and for every type of bond there is a tabulated average value, obtained from many different molecules. The enthalpy of reaction is then estimated as

$$\Delta H \approx \sum E(\text{bonds broken}) - \sum E(\text{bonds formed}) .$$

Kiran at once warns that this is an estimate: bond energies are averages, and the value of a carbon–hydrogen bond changes by a few tens of kilojoules according to the molecule that contains it. Applied to the combustion of methane, the estimate gives a result that departs by a few tens of kilojoules from the exact value, because it uses averages and neglects the states of aggregation. It serves to understand why a reaction is exothermic, more than to calculate by how much.

The general rule drawn from it is useful: a reaction is exothermic when the bonds that form are overall stronger than those that break. Combustions release a lot of energy because the bonds of carbon dioxide and water are among the strongest in the chemistry of carbon.

::: figura libro-legami
{"w":640,"h":295,"items":[{"t":"arrow","p":[40,280,40,15],"c":"muted","w":1.4,"head":7},{"t":"text","p":[46,22],"s":"H","c":"muted","size":13,"a":"start"},{"t":"line","p":[80,55.3,380,55.3],"c":"ax","w":2.6},{"t":"text","p":[388,60.3],"s":"C(g) + 4 H(g) + 4 O(g)","c":"ax","size":12,"a":"start"},{"t":"line","p":[80,220.3,220,220.3],"c":"ax","w":2.6},{"t":"text","p":[228,225.3],"s":"CH₄ + 2 O₂","c":"ax","size":12,"a":"start"},{"t":"line","p":[240,270,380,270],"c":"ax","w":2.6},{"t":"text","p":[388,275],"s":"CO₂ + 2 H₂O(g)","c":"ax","size":12,"a":"start"},{"t":"arrow","p":[120,216.3,120,59.3],"c":"force2","w":2.4,"head":9},{"t":"text","p":[112,137.8],"s":"+2660","c":"force2","size":12,"a":"end"},{"t":"text","p":[112,153.8],"s":"bonds broken","c":"muted","size":11,"a":"end"},{"t":"arrow","p":[330,59.3,330,266],"c":"force4","w":2.4,"head":9},{"t":"text","p":[338,162.7],"s":"−3463","c":"force4","size":12,"a":"start"},{"t":"text","p":[338,178.7],"s":"bonds formed","c":"muted","size":11,"a":"start"},{"t":"arrow","p":[200,224.3,200,266],"c":"force3","w":2,"head":7},{"t":"text","p":[208,263.1],"s":"−802","c":"force3","size":12,"a":"start"}]}
---
The combustion of methane broken down into two imaginary steps: the breaking of all the bonds of the reactants, down to the gaseous atoms, and the formation of the bonds of the products. The values in kilojoules refer to the reaction with water in the vapour state.
:::

## The colony’s fuels {#combustibili}

Eleni tabulates the candidates, with the heating value calculated from the enthalpies of formation and referred to mass, which is what matters when a fuel has to be transported.

| Fuel | $\Delta H$ of combustion (kJ mol⁻¹) | Per gram (kJ) |
|---|---|---|
| hydrogen, liquid water | −285.8 | 141.8 |
| methane | −890.5 | 55.5 |
| ethanol | −1366.8 | 29.7 |
| acetylene | −1300.2 | 49.9 |
| carbon monoxide | −283.0 | 10.1 |

Hydrogen wins by mass by a factor of two and a half, and loses by volume, because at equal pressure it takes up much more space and needs heavy tanks: the sum per unit of mass, in real applications, must always be accompanied by the one per unit of volume of the full tank. Methane is the compromise that the colony has chosen, because it is produced from the carbon dioxide of the air and liquefies without excessive difficulty. Ethanol yields less per gram because it already contains an oxygen atom, that is, it is partially oxidised, and it is the same reason why carbon monoxide stands at the bottom of the table.

## An imaginary path {#cammino}

Tiago asks why the formula with the enthalpies of formation works, given that no reaction really passes through the free elements. Kiran draws on the board the diagram used to explain it: at the bottom the reactants, at the top the separate elements, at the bottom right the products. From the reactants to the elements the change in enthalpy is the opposite of the sum of their enthalpies of formation; from the elements to the products it is the sum of the enthalpies of formation of the products. The sum of the two stretches gives the direct stretch from the reactants to the products.

The path through the elements is imaginary, and this takes nothing away from the result, because enthalpy is a state function and its change depends only on the end points. It is the same reason why the difference in height between two points can be calculated by adding the climbs along any route that joins them, even a route nobody has ever taken. The analogy of the path, in the module on the cave, returns precisely to this.

The students try the diagram on the reaction of the lime kiln and find the 179 kilojoules again. Kiran points out a detail worth fixing in the mind: in the formula the enthalpies have to be multiplied by the coefficients, and forgetting the two in front of the water in the combustion of methane leads to an error of 286 kilojoules, that is, a third of the value.

## What is worth remembering {#ricordare}

Hess’s law makes it possible to calculate the enthalpy of a reaction by combining known reactions, and standard enthalpies of formation are the tabulation that turns that calculation into a subtraction. Bond energies give an estimate when the tables are silent. The physical state of the products changes the result, and in fuels produces the distinction between higher and lower heating value. A fuel already partially oxidised yields less per gram: the table of heating values is, read the other way round, a measure of how much oxygen each molecule still has to take.

## Questions {#esercizi}

::: esercizio Hess’s law [avanzato]
From the enthalpies of combustion of carbon ($-393.5$) and hydrogen ($-285.8$) and from that of methane ($-890.5$), obtain the enthalpy of formation of methane.
>>> soluzione
$\Delta H^\circ_{\mathrm{f}} = -393.5 + 2(-285.8) - (-890.5) = -74.6$ kilojoules per mole.
:::

::: esercizio The outpost’s lime [avanzato]
How much energy is needed to decompose a tonne of limestone, with $\Delta H = +179.0$ kilojoules per mole?
>>> soluzione
A tonne is $10^6/100.09 = 9991$ moles: it takes $1.79 \times 10^6$ kilojoules, that is, 1.79 gigajoules, about 497 kilowatt-hours.
:::

::: esercizio Fuel by volume [avanzato]
Hydrogen releases 141.8 megajoules per kilogram and methane 55.5. Compare them per unit of volume, knowing that in a cylinder at two hundred bars and at the temperature of {{pianeta}} there are about 16 kilograms of hydrogen and 128 of methane per cubic metre. Which fuel is better if the constraint is the volume of the tank?
>>> soluzione
Hydrogen gives $16 \times 141.8 \approx 2270$ megajoules per cubic metre, methane $128 \times 55.5 \approx 7100$: by volume methane yields more than three times as much, while by mass hydrogen yields two and a half times as much.
:::
