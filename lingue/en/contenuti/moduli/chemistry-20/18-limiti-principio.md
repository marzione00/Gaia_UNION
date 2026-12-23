---
id: m18
titolo: Where the principle is wrong
sottotitolo: Five cases in which the quick prediction gives the wrong answer
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:lava
concetti: Le Chatelier's principle; disturbance of an equilibrium; inert gas at constant pressure; reaction quotient; operating conditions; selectivity
fonti: J. de Heer, The Principle of Le Chatelier and Braun, Journal of Chemical Education 34 (1957) 375-380; L. Katz, A Systematic Way to Avoid Le Chatelier’s Principle in Chemical Reactions, Journal of Chemical Education 38 (1961) 375-377; H. Le Chatelier, Sur un énoncé général des lois des équilibres chimiques, Comptes rendus de l’Académie des sciences 99 (1884) 786-789; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 6B; Book of the galaxy, chapter “Disturbing the equilibrium”, section “Common mistakes”
---

## Why a module on the limits {#perche}

Le Chatelier’s principle is an empirical rule, and anyone who uses it on the plant has to know where it gives way. The disturbance notebook gathers the cases on a page that new technicians copy by hand, and this module works them out.

The page opens with a note from Ingrid Solberg: all five cases have been met on a plant, far from being theoretical curiosities, and three have caused a loss.

## First case: the quantity not stated {#dichiarata}

The case of the inert gas is the first and the most frequent. Adding argon at constant volume and adding it at constant pressure produce opposite effects, and the statement, taken literally, predicts the same effect in both cases.

The generalisation of the case is this: the statement speaks of “a change” without saying which quantities stay fixed, and the result depends on those.

The same problem appears with temperature. Heating at constant volume and heating at constant pressure produce different effects on an equilibrium with $\Delta n$ different from zero, because the second case also involves an expansion.

The safety rule is to write the quotient before and after, instead of applying the statement in words.

## Second case: the addition that dilutes {#diluisce}

Consider the equilibrium

$$\mathrm{N_2} + 3\,\mathrm{H_2} \rightleftharpoons 2\,\mathrm{NH_3}$$

in a vessel at constant pressure, and let nitrogen be added.

The quick prediction says that adding a reactant shifts towards the products. The sum says something different.

At constant pressure, adding nitrogen increases the volume, and so dilutes the hydrogen and the ammonia. The quotient changes for two reasons that act in opposite directions: the partial pressure of the nitrogen grows, and those of the other two species fall.

The complete sum shows that the direction of the shift depends on the starting composition. If the mole fraction of nitrogen is below one half, the addition shifts towards the products, as predicted; if it is above, the dilution prevails and the system shifts towards the reactants.

The case has been treated in the teaching literature since the nineteen-fifties, and the notebook gives the reference. The general point is that adding a reactant at constant pressure is a double disturbance instead of a simple one.

## Third case: the continuous reactor {#continuo}

The case told in the module on the nitrogen added to the reactor is the third, and one of the most expensive for the station.

In a reactor crossed by a stream, the quantity observed is the composition at the outlet, which depends on equilibrium and on contact time. A disturbance that improves the first and worsens the second may worsen the result.

The principle applies to equilibrium, and the outlet of a real reactor is not at equilibrium. The quick prediction therefore holds for the limit towards which the system tends, and the distance from that limit is a variable that the disturbance changes.

## Fourth case: competing reactions {#concorrenti}

When two reactions compete for the same reactant, the principle applies to each separately, and the result for the product wanted requires combining the two effects.

The episode of the batch that cooled is of this type. Lowering the temperature improved the selectivity, because the side reaction has a higher barrier, and it also shifted the solubility equilibrium of the product, causing the crystallisation.

The generalisation is that in a real system the equilibria are many, and a disturbance touches them all. Predicting the effect on the one of interest and neglecting the others is an approximation that has to be stated.

## Fifth case: the disturbance that is too large {#grande}

The principle has been proved for small disturbances, and for large ones the proof does not extend in an obvious way.

The typical case concerns a disturbance that changes the phase of the system. When a gas is compressed beyond the condensation pressure, one of the species liquefies, and the gas-phase equilibrium is replaced by an equilibrium between phases with a different constant. The prediction of the principle on the gaseous system ceases to hold.

The same happens when a reactant runs out, when a solid is entirely consumed in a heterogeneous equilibrium, or when the temperature exceeds the degradation threshold of a catalyst or of a reactant.

The notebook gives the rule that the station applies: before predicting the effect of a large disturbance one checks that the system remains the same system.

## How to use the principle without going wrong {#usare}

The page closes with four conditions of use.

State what stays constant, always.

Check that the disturbance concerns a single quantity; if it touches two, write the quotient.

Check that the system observed is at equilibrium and stays there after the disturbance, that is, that no phase appears or disappears and that no component runs out.

Compare the readjustment time with the time available, because a correct prediction on a system that has no time to get there is of little use.

Ingrid adds that the four conditions take less than a minute and that the principle, used with them, is rarely wrong. Used without them, it is wrong often enough to fill a page of the notebook.

## What happens when one goes wrong {#sbaglia}

Beside each of the five cases the notebook reports the episode in which it appeared on the plant, and the list serves to give the measure of the consequences.

The first case, the quantity not stated, has appeared three times without damage, because adding an inert gas at constant volume simply produces nothing, and the technician notices it by looking at the analysis.

The second, the addition that dilutes, has appeared once on a test reactor, with the loss of a day of measurements judged inconsistent until the complete sum explained the direction observed.

The third, the continuous reactor, cost nine per cent of the yield for eleven days, that is, the production of one day.

The fourth, competing reactions, cost the phosphate batch, that is, four thousand kilograms of ore and three days of standstill.

The fifth, the disturbance that is too large, appeared in an autoclave trial in which one of the species condensed: the measurements were discarded and the vessel required cleaning.

The total, calculated by Ingrid Solberg over six years, is worth the equivalent of nine days of production, on a plant that works three hundred and sixty of them a year. The notebook observes that the figure is low because the cases have been collected, and that the value of the page lies in its having been written after the first two.

## The principle in its defensible form {#difendibile}

The teaching literature has long discussed how to state the principle so that it is true, and the outcome is instructive.

The rigorous formulation requires specifying which variables are kept constant and which variable is observed, and in that form it becomes a theorem of thermodynamics instead of a mnemonic rule. The theorem states that, at constant entropy or at constant temperature according to the case, the second derivative of the appropriate thermodynamic potential has a definite sign, and from that sign follows the direction of the response.

The rigorous formulation is correct and unusable on the plant, because it requires knowing which potential and which constraints apply before one can answer. The formulation in words is usable and admits the exceptions gathered in this module.

The notebook records the station’s position: the formulation in words is taught together with the four conditions of use, the quotient is used for doubtful cases, and those who want the theorem are referred to thermodynamics. A formulation in words that is correct in every case is out of reach, and looking for it is a waste of time.

## Questions {#esercizi}

::: esercizio The quantity not stated [base]
Why do heating at constant volume and heating at constant pressure produce different effects on an equilibrium with $\Delta n \neq 0$?
>>> soluzione
Because heating at constant pressure also involves an expansion, which is a second disturbance, and its effect on the quotient depends on $\Delta n$. At constant volume only the change in the constant acts.
:::

::: esercizio The addition that dilutes [avanzato]
Why may adding nitrogen at constant pressure shift the reaction $\mathrm{N_2} + 3\,\mathrm{H_2} \rightleftharpoons 2\,\mathrm{NH_3}$ towards the reactants?
>>> soluzione
Because at constant pressure the addition increases the volume and dilutes all the species. If the mole fraction of nitrogen is already above one half, the dilution of the other components prevails over the increase in its partial pressure, and the quotient rises above the constant.
:::

::: esercizio The system that changes [medio]
What must be checked before predicting the effect of a large disturbance?
>>> soluzione
That the system remains the same: no phase that appears or disappears, no reactant exhausted, no catalyst or reactant degraded by the new temperature.
:::

::: esercizio The four conditions [medio]
List the four conditions of use of the principle.
>>> soluzione
State what stays constant; check that the disturbance concerns a single quantity; check that the system is and remains at equilibrium, without changes of phase or exhaustion; compare the readjustment time with the time available.
:::
