---
id: m14
titolo: How long it takes to settle again
sottotitolo: The bridge between the disturbance and the response time
tipo: ponte
livello: approfondisci
minuti: 40
luogo: raro:inselberg
concetti: disturbance of an equilibrium; trade-off between yield and speed; catalyst; operating conditions; reaction quotient
fonti: K. J. Laidler, Chemical Kinetics, 3rd edition, Harper and Row, 1987, chapter 1; O. Levenspiel, Chemical Reaction Engineering, 3rd edition, Wiley, 1999, chapter 5; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 17D; Book of the galaxy, chapter “Disturbing the equilibrium”, section “Le Chatelier’s principle”
---

## The question that the principle leaves open {#aperta}

The principle says where the system will go after a disturbance, and is silent about when. For a plant the when is often the more important question, because it determines for how long the plant produces off specification after every change.

The module gathers what can be said about the readjustment time, and the thread is the same as on the previous planet: the constant says where, kinetics when, and the two are independent except for one constraint.

## The relaxation time {#rilassamento}

For a small disturbance, the deviation from equilibrium decays exponentially, with a time constant that depends on the rate constants in the two directions and on the composition.

For the simple reaction $\mathrm{A} \rightleftharpoons \mathrm{B}$ it is

$$\tau = \frac{1}{k_d + k_i} ,$$

and for reactions of higher order the formula also contains the equilibrium concentrations. For $\mathrm{A} + \mathrm{B} \rightleftharpoons \mathrm{C}$, for example,

$$\tau = \frac{1}{k_d([\mathrm{A}]_e + [\mathrm{B}]_e) + k_i} .$$

The point to hold on to is that the response time depends on the sum of the contributions of the two directions, so it is always shorter than the time that the forward reaction alone would take. A system close to equilibrium responds faster than one would obtain by extrapolating the initial rate of a reaction started from zero.

## Why a catalyst shortens the transient {#catalizzatore}

A catalyst multiplies both rate constants by the same factor, so it divides the relaxation time by that factor without touching the final composition.

The effect is the one that the contact plant exploits: between one bed and the next the gas is cooled, that is, disturbed, and the reaction has to readjust in the space of a few metres of catalyst bed. Without a catalyst the readjustment would require kilometres of pipe.

The notebook gives the sum for the first bed. With the vanadium catalyst, the contact time needed to bring the gas to within one percentage point of equilibrium is 0.9 seconds at 500 degrees. Without a catalyst, at the same temperature, the reaction in the homogeneous phase would take about four years.

## Fast disturbances and slow ones {#veloci}

Disturbances are classified according to the ratio between the time over which they are imposed and the relaxation time of the system, and the classification decides which description to use.

If the disturbance is slow compared with the relaxation, the system stays at equilibrium during the whole change, passing through a succession of equilibrium states. It is the case of a reactor whose temperature is taken from 400 to 500 degrees in an hour, with a relaxation time of one second.

If the disturbance is fast, the system finds itself out of equilibrium and returns to it afterwards. It is the case of the compression in the syringe experiment, where the compression lasts two seconds and the readjustment, slowed by the heat that the gas has to give up to the bath, thirty.

If the two times are comparable, the description requires integrating the kinetic equations, and neither thermodynamics nor kinetics alone is enough. It is the situation of a plant during a start-up or a shutdown, and it is the reason why those manoeuvres have procedures of their own.

## The case of the continuous reactor {#continuo}

For a reactor crossed by a stream, the time that counts is the contact time, that is, the time that an element of fluid spends in the reaction zone.

The ratio between contact time and relaxation time determines how close the gas at the outlet comes to equilibrium. A ratio of five takes it ninety-nine per cent of the way to equilibrium, a ratio of one sixty-three per cent, a ratio of 0.2 eighteen.

The module on the nitrogen added to the reactor shows what happens when a disturbance changes that ratio. When the flow is increased, the contact time falls, the ratio gets worse and the outlet moves away from equilibrium, even when the equilibrium itself has improved.

Ingrid points out that this is the reason why in industrial reactors one speaks of conversion achieved instead of conversion at equilibrium, and why two plants with the same chemistry and different contact times produce different yields.

## A practical criterion {#criterio}

The notebook sums up in three lines how to deal with a disturbance on a plant.

The direction is predicted with the principle, in five seconds, to know whether it is worth going on.

The new equilibrium composition is calculated, in five minutes, to know how much is gained at most.

The readjustment time is estimated and compared with the contact time, to know how much of that maximum will really be obtained.

The third step is the one that distinguishes a school calculation from a plant calculation, and in the cases told on this planet it is the one that was skipped.

## Why transients cost {#costano}

The station measures the cost of transients, and the number is instructive.

Every time a plant changes its working conditions, the product that comes out during the readjustment is off specification and has to be recycled or downgraded. The ammonia plant records on average fourteen changes of conditions per month, each with a transient of forty minutes, for a total of nine hours a month of off-specification production.

The sum in matter gives 3.0 tonnes a month of recycled ammonia, that is, one point three per cent of the production. Recycling costs energy, so the one point three per cent in matter becomes almost one per cent of the total consumption.

There are two directions in which to reduce it. The first is to reduce the number of changes, by grouping them: the plant today collects the requests for change and carries them out in a single weekly manoeuvre, where before it carried them out as they came. The second is to shorten the transient, which depends on the contact time and on the volume of the circuits, hence on the design.

Ingrid notes in the notebook that the transient is the cost that design calculations always neglect, because in the calculations the plant works in steady conditions and in reality it gets there only now and then.

## A transient calculated {#conto}

The typical calculation serves to know how long the plant stays off specification, and is done in three steps.

One estimates the relaxation time of the reaction under the working conditions, from the rate constants or from the contact time needed to reach equilibrium.

One estimates the turnover time of the volumes, that is, the ratio between the volume of the circuit and the volumetric flow. For the ammonia plant, with a recycle circuit of twelve cubic metres and a flow of four cubic metres per minute, it is three minutes.

One takes the longer of the two and multiplies it by four or five, because the transient is considered over when the deviation has fallen below two per cent, that is, after four time constants.

For the ammonia plant the relaxation time of the reaction is a few seconds, and the turnover of the volumes three minutes: the transient is governed by the volumes, and lasts about twelve minutes for the reactor alone. The forty minutes recorded also include the refrigeration circuit and the condensation column, which have greater inertias.

The general result is that in large plants the transient is almost always governed by the volumes instead of by the chemistry, and this is why test reactors settle in seconds and plants in hours.

## Questions {#esercizi}

::: esercizio Sum instead of ratio [base]
Why does the relaxation time depend on the sum of the rate constants?
>>> soluzione
Because when the system is displaced from equilibrium both reactions contribute to bringing it back, and their effects are added. The ratio of the same constants gives instead the equilibrium constant.
:::

::: esercizio Slow or fast [medio]
How does one decide whether a disturbance should be treated as slow or as fast?
>>> soluzione
By comparing the time over which it is imposed with the relaxation time of the system: if it is much longer the system stays at equilibrium during the whole change, if it is much shorter the system finds itself out of equilibrium and returns to it afterwards.
:::

::: esercizio The contact time [avanzato]
A reactor has a ratio between contact time and relaxation time equal to 1. How much of the way to equilibrium does the gas cover?
>>> soluzione
Sixty-three per cent, that is, $1 - e^{-1}$, because the deviation from equilibrium decays exponentially with that time constant.
:::

::: esercizio The three steps [medio]
What are the three steps for dealing with a disturbance on a plant, and which is skipped most often?
>>> soluzione
Predicting the direction with the principle, calculating the new equilibrium composition, estimating the readjustment time and comparing it with the contact time. The third is the one that is skipped.
:::
