---
id: m07
titolo: The nitrogen added to the reactor
sottotitolo: A mistake about the nitrogen feed, with its cost and its correction
tipo: errore
livello: applica
minuti: 40
luogo: sito:faro
concetti: inert gas at constant volume; inert gas at constant pressure; change of total pressure; Le Chatelier's principle; reaction quotient
fonti: M. Appl, Ammonia, Wiley-VCH, 1999, chapter 3; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 15-6; O. Levenspiel, Chemical Reaction Engineering, 3rd edition, Wiley, 1999, chapter 5; Book of the galaxy, chapter “Disturbing the equilibrium”, section “What leaves the equilibrium where it is”
---

## The episode {#episodio}

The disturbance notebook reports the episode on page twenty-two, with Mateo Arrieta’s signature and a date in the station’s fifth year.

The ammonia reactor works at a hundred and twenty bars, with a mixture of nitrogen and hydrogen in a ratio of one to three. A technician proposed increasing the yield by raising the total pressure to a hundred and fifty bars, without modifying the compressor, by feeding in extra nitrogen.

The reasoning was this: the reaction reduces the number of moles of gas, so an increase in pressure shifts it towards the ammonia; besides, nitrogen is a reactant, so adding it also pushes towards the products. Two effects in agreement.

The proposal was accepted, and the yield fell by nine per cent.

## What was wrong {#sbagliato}

The first mistake is the effect of the pressure. When the total pressure is increased by feeding in one of the reactants, the increase is not equivalent to a compression. Compressing reduces all the molar volumes together; feeding in nitrogen increases its partial pressure and leaves the others unchanged, if the volume is fixed.

The quotient, written in partial pressures, is

$$Q = \frac{p_{\mathrm{NH_3}}^2}{p_{\mathrm{N_2}}\,p_{\mathrm{H_2}}^3} .$$

When nitrogen is added at constant volume, the denominator grows, the quotient falls below the constant, and the system shifts towards the ammonia. In a closed vessel the reasoning holds; the station’s reactor is another matter.

## Where the problem lay {#problema}

The plant’s reactor works continuously instead of at closed volume. The gas goes in, crosses the catalyst bed and comes out, and the quantity that determines the yield is the composition at the outlet per unit of gas treated.

When extra nitrogen is fed in, the total flow increases and the contact time in the bed decreases in proportion. The gas passes faster, comes less close to equilibrium, and the fraction of ammonia at the outlet falls even if the equilibrium composition were better.

There is more, and the quantitative sum shows it. At a fixed total pressure, enriching the mixture in nitrogen also worsens the equilibrium: with the nitrogen-to-hydrogen ratio taken from 1 to 3 up to 1.45 to 3, the fraction of ammonia at equilibrium falls from 20.0 to 19.2 per cent.

The reason is that the denominator of the quotient contains the product $p_{\mathrm{N_2}} p_{\mathrm{H_2}}^3$, and when the sum of the partial pressures is fixed that product is greatest when the pressures are in the ratio of the coefficients, that is, one to three. Every departure from that ratio reduces the denominator and with it the equilibrium pressure of ammonia.

The contact time, meanwhile, falls by ten per cent, because the molar flow has grown. The two effects added together explain the loss of nine per cent recorded on the plant.

## The general form of the mistake {#forma}

The notebook states the mistake in one line: applying Le Chatelier’s principle to a continuous reactor as if it were a closed vessel.

In a closed vessel, the system has all the time it needs to reach the new equilibrium, and the principle gives the right answer. In a continuous reactor, the composition at the outlet depends both on equilibrium and on contact time, and a disturbance that improves the first may worsen the second.

The distinction holds for three disturbances in particular.

The addition of a reactant, which increases the flow and reduces the contact time.

The addition of an inert gas, which does the same without even the benefit on the equilibrium.

The increase in temperature, which for an exothermic reaction worsens the equilibrium and improves the kinetics, with an optimum in between.

## The correction {#correzione}

Mateo redid the calculation in the correct form, with the model of the reactor instead of with equilibrium alone.

The best ratio between nitrogen and hydrogen, for the station’s plant, turned out to be 1 to 3.05, that is, practically the stoichiometric one. The result has an explanation: the stoichiometric mixture maximises the product of the partial pressures in the denominator of the quotient, and so gives the highest equilibrium fraction of ammonia at a fixed total pressure.

The reactor was brought back to the stoichiometric ratio, and the yield returned to its previous value. The proposal of going up to a hundred and fifty bars was taken up two years later, with a new compressor, and that time it worked, because compression increases the pressure without increasing the molar flow.

## What is recorded today {#oggi}

The episode led to a change in the procedure. Every proposal to change the conditions of the reactor must report three numbers: the equilibrium fraction before and after, the contact time before and after, and the actual fraction expected at the outlet calculated with the kinetic model.

Mateo points out to new technicians that the first number is the one calculated in five minutes and the third is the one that counts, and that the only reason for calculating the first is that a worse equilibrium makes the rest of the work useless.

## Questions {#esercizi}

::: esercizio The closed reactor and the continuous one [base]
Why does Le Chatelier’s principle give the right answer in a closed vessel and may get it wrong in a continuous reactor?
>>> soluzione
Because in a closed vessel the system reaches the new equilibrium, while in a continuous reactor the composition at the outlet depends also on the contact time, which the disturbance may reduce.
:::

::: esercizio The stoichiometric ratio [medio]
Why does the stoichiometric mixture maximise the fraction of ammonia at equilibrium at a fixed total pressure?
>>> soluzione
Because it maximises the product $p_{\mathrm{N_2}} p_{\mathrm{H_2}}^3$ in the denominator of the quotient, when the sum of the partial pressures is fixed, and so maximises the pressure of ammonia that satisfies the equilibrium condition.
:::

::: esercizio The three numbers [medio]
Which three numbers does the procedure require today for every proposed change, and why is the first alone not enough?
>>> soluzione
Equilibrium fraction before and after, contact time before and after, actual fraction expected at the outlet. The first alone ignores the fact that the disturbance may reduce the contact time, worsening the real yield.
:::

::: esercizio The true compression [avanzato]
Why did going up to a hundred and fifty bars with a new compressor work, while feeding in nitrogen failed?
>>> soluzione
Because compression increases the pressure without increasing the molar flow, so it improves the equilibrium without shortening the contact time. Feeding in nitrogen increased the flow and shortened the contact.
:::
