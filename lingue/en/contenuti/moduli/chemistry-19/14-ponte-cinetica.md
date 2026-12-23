---
id: m14
titolo: Where and when
sottotitolo: The bridge between the rate of reaction and equilibrium
tipo: ponte
livello: approfondisci
minuti: 40
luogo: minore:faro
concetti: forward and reverse rate; dynamic equilibrium; equilibrium constant; standard Gibbs energy of reaction; conversion
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapters 6B and 17D; M. Eigen, Methods for Investigation of Ionic Reactions in Aqueous Solutions, Discussions of the Faraday Society 17 (1954) 194-205; K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapter 1; Book of the galaxy, chapter “Chemical equilibrium”, section “Dynamic equilibrium”
---

## Two independent questions {#due}

The previous planet studied the rate of reaction, this one studies equilibrium, and the link between the two deserves a page of its own because students tend to confuse them.

The two questions are: where the reaction will end up, and how long it takes to get there. The first is answered by the equilibrium constant, the second by the rate constants. The answers are independent, in the sense that knowing one does not determine the other.

The table that follows gathers the four cases, with an example for each.

| | Equilibrium shifted towards the products | Equilibrium shifted only a little |
|---|---|---|
| **Fast** | neutralisation of strong acid and strong base | dissociation of acetic acid |
| **Slow** | oxidation of iron in moist air | esterification without a catalyst |

All four cases exist, and this proves the independence. A reaction with a constant of $10^{30}$ may take centuries, and one with a constant of $10^{-5}$ may reach its modest equilibrium in microseconds.

## The point where they touch {#toccano}

The independence has one exception, and it is the one proved in the module on the kinetic derivation: the equilibrium constant is the ratio between the two rate constants.

$$K = \frac{k_d}{k_i} .$$

The ratio is constrained, the two constants separately are free. Given a value of $K$, there are infinitely many pairs of rate constants that produce it, and each corresponds to a different speed in reaching equilibrium.

From this follows a practical consequence that is worth stating in full: changing the speed of a plant without changing its yield requires acting on both rate constants to the same extent, and it is exactly what a catalyst does. Changing the yield requires changing the ratio, that is, changing the thermodynamics, and this is obtained with temperature or with composition.

## The relaxation time {#rilassamento}

There is a quantity that measures how fast a system returns to equilibrium after a small perturbation, and it is called the relaxation time.

For the simple reaction $\mathrm{A} \rightleftharpoons \mathrm{B}$, a deviation from equilibrium is reabsorbed exponentially, with a time constant

$$\tau = \frac{1}{k_d + k_i} .$$

The sum, instead of the ratio. A system with an equilibrium shifted far towards the products has $k_d$ much greater than $k_i$, so its relaxation time is governed by the forward constant alone.

The relaxation time is the quantity measured in the methods of fast perturbation: the temperature or the pressure of a system at equilibrium is shifted abruptly and the return is timed. From the measured time and the equilibrium constant one obtains both rate constants, even for reactions too fast to be followed by ordinary methods. Manfred Eigen received the Nobel Prize in 1967 for having developed these methods, which have made it possible to measure rates of the order of the nanosecond.

## What each description says and what it leaves out {#dice}

Kinetics says which path the reaction follows, which intermediates appear, how the time depends on temperature and on the presence of a catalyst. It is silent about the end point, which requires knowing the reverse reaction too.

Thermodynamics says where the system will stop, how much energy it will exchange, how the end point depends on temperature. It is silent about the path and the times, and in particular it does not say whether the reaction will take place in an observable time.

The case of diamond is the example that Nadia uses in class. The transformation of diamond into graphite has a negative Gibbs energy at ambient temperature and pressure, so the equilibrium constant favours graphite. The time required, with the barrier that the transformation involves, exceeds the age of the universe by many orders of magnitude. Thermodynamics and kinetics say different things, and both are true.

## A practical criterion {#criterio}

When a transformation is being designed, it is best for the checks to come in this order, and the register gives it at the head of the section on projects.

First one calculates the equilibrium constant, from the thermodynamic tables. If the conversion that can be reached is lower than the one required, the transformation has to be thought out again, and no catalyst puts it right.

Then one estimates the rate, with the kinetic data available or by analogy. If the time required is too long, one looks for a catalyst or raises the temperature, knowing that the second choice changes the equilibrium constant too.

Finally one checks that the choice about the rate has not ruined the yield. Raising the temperature of an exothermic reaction lowers the equilibrium constant, and the next planet works out by how much.

The order matters. Núria has seen three plants designed starting from kinetics, and in two cases the yield at equilibrium made them unusable before the times were even considered.

## A case in which the two descriptions seem to quarrel {#litigare}

It is worth working through a case in which thermodynamics and kinetics seem to give opposite answers, because it shows how the knot is untied.

The oxidation of ammonia can give two products. With excess oxygen, the thermodynamically favoured route leads to molecular nitrogen and water, with a strongly negative Gibbs energy. The route that leads to nitrogen monoxide and water has a less negative Gibbs energy, hence a much smaller equilibrium constant.

In industrial plants, with the platinum catalyst, the product obtained is nitrogen monoxide, that is, the one disfavoured by equilibrium. The contradiction is apparent and is resolved by distinguishing thermodynamic control from kinetic control.

The catalyst selectively speeds up the route towards the oxide, and the contact time in the reactor is extremely short, of the order of a thousandth of a second. In that time the fast route produces its product, while the slow route, the one that would lead to nitrogen, stays behind. The product that leaves the reactor is therefore the kinetic one, and if the gas stayed in contact with the catalyst for long enough it would turn into nitrogen, that is, into the thermodynamic product.

The general principle is that a system gives the kinetic product when it is stopped before equilibrium, and the thermodynamic one when it is left to arrive. The choice between the two is a design choice, and consists in deciding the contact time.

Núria adds the warning that the register gives beside this example. A kinetic product is metastable, that is, it tends to turn over time into the thermodynamic one, and a plant that produces it has to take this into account in storage. Nitrogen monoxide keeps because the subsequent transformation, without a catalyst, is extremely slow; other kinetic products degrade in the warehouse.

## The criterion for telling them apart {#distinguere}

Finding out whether an observed product is the thermodynamic or the kinetic one requires two tests.

The first consists in lengthening the reaction time. If the composition changes, the initial product was the kinetic one; if it stays, the system was at equilibrium.

The second consists in starting from the product. When the observed product is charged under the same conditions, a system at equilibrium returns to the same composition, while a kinetic product turns into something else or stays where it is.

The two tests together distinguish the three cases that are met: equilibrium reached, kinetic product still on its way, kinetic product blocked by a barrier that at that temperature nobody gets over.

## Questions {#esercizi}

::: esercizio The four cases [base]
Give an example of a reaction with an equilibrium shifted far towards the products and an extremely low rate.
>>> soluzione
The oxidation of iron in moist air, or the transformation of diamond into graphite: both have an equilibrium shifted towards the products and a very long reaction time at room temperature.
:::

::: esercizio Ratio and sum [medio]
Why does the equilibrium constant depend on the ratio of the rate constants and the relaxation time on their sum?
>>> soluzione
Because equilibrium is the tie between the two rates, that is, a condition on their ratio; the return to equilibrium takes place instead through the effect of both reactions, which act in the same direction when the system is displaced, and so are added.
:::

::: esercizio The order of the checks [avanzato]
Why is it best to calculate the equilibrium constant before studying the kinetics of a transformation one wants to carry out?
>>> soluzione
Because an insufficient yield at equilibrium makes any work on the rate useless: no catalyst shifts the equilibrium. The thermodynamic check is a filter that costs one calculation and saves months of experimental work.
:::

::: esercizio The relaxation time [avanzato]
A reaction $\mathrm{A} \rightleftharpoons \mathrm{B}$ has $K = 500$ and a relaxation time of 2.0 milliseconds. What are the two rate constants?
>>> soluzione
$k_d + k_i = 1/\tau = 500$ per second, and $k_d/k_i = 500$. So $k_i = 500/501 = 0.998$ and $k_d = 499$ per second.
:::
