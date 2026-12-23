---
id: m07
titolo: Possible does not mean fast
sottotitolo: The mistake that the colony paid for with an idle reactor
tipo: errore
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: Gibbs energy; activation energy; catalyst; Arrhenius law; exergonic reaction
fonti: P. Atkins, J. de Paula, Physical Chemistry, 11th ed., chs. 3, 17; J. R. Morris et al., Biology: How Life Works, 2nd ed., §6.3-6.4; Book of the galaxy, chapter “Energy, enzymes and catalysis”, section “Catalysts”
c-gr: g/9.81
---

The abandoned plant north of {{colonia}} was meant to produce methanol from the carbon dioxide of the atmosphere and the hydrogen of electrolysis.

It was built, filled and switched on, and it stayed inert. The notebook of barriers keeps the story as the colony’s textbook case on the difference between the two questions.

## The calculation that convinced everyone {#calcolo}

The project was based on a correct calculation.

The reaction between carbon dioxide and hydrogen that produces liquid methanol and water has a standard Gibbs energy of minus 9.0 kilojoules per mole at twenty-five degrees, so it is exergonic.

$$\mathrm{CO_2} + 3\,\mathrm{H_2} \longrightarrow \mathrm{CH_3OH} + \mathrm{H_2O}$$

The corresponding equilibrium constant is

$$K = e^{9000/(8.314 \times 298)} = 38 ,$$

and with the partial pressures planned in the reactor the yield at equilibrium came to sixty-two per cent.

The calculation was right, and the reactor produced no measurable methanol in six months.

## What was missing {#mancava}

The second question was missing.

The reaction has a very high activation energy, because it requires breaking the double bond between carbon and oxygen and transferring six hydrogen atoms.

Without a catalyst the barrier exceeds two hundred kilojoules per mole, and the rate at room temperature is unimaginably low.

| Temperature | Boltzmann factor for Ea = 200 kJ/mol |
|---|---|
| 25 °C | 8.7×10⁻³⁶ |
| 100 °C | 9.8×10⁻²⁹ |
| 250 °C | 1.1×10⁻²⁰ |
| 400 °C | 3.0×10⁻¹⁶ |

Even at four hundred degrees, without a catalyst, the fraction of collisions with enough energy stays at three parts in ten million billion.

Industrial plants use catalysts based on copper, zinc and aluminium, which lower the barrier to about seventy kilojoules per mole, and work at two hundred and fifty degrees and fifty bars.

The colony’s reactor had been filled with a bed of alumina, which is the support of the catalyst instead of the catalyst.

## The diagnosis {#diagnosi}

The investigation lasted two months and proceeded by exclusion.

| Hypothesis | Check | Outcome |
|---|---|---|
| impure reactants | analysis of the incoming gases | excluded, purity of 99.8% |
| leaks from the reactor | pressure tightness test | excluded |
| insufficient temperature | reading of the thermocouples | design temperature confirmed |
| unfavourable equilibrium | recalculation with the real pressures | expected yield of 58%, confirmed as favourable |
| missing catalyst | analysis of the bed | confirmed: alumina alone |

The last row closed the case.

The mistake had been made in the design phase, when the list of materials read “catalytic alumina” and nobody had asked which metal was deposited on it.

The notebook notes that the adjective had done the damage: a support is called catalytic because it is meant to carry a catalyst, instead of for an activity of its own.

## The general mistake {#generale}

The local case is an example of a mistake that the literature calls the confusion between thermodynamics and kinetics, and that appears in many forms.

| Form of the mistake | Example |
|---|---|
| deducing the rate from the sign of the Gibbs energy | “the reaction is spontaneous, so it will happen” |
| deducing the equilibrium from the rate | “the reaction is fast, so the yield will be high” |
| attributing to a catalyst a shift of the equilibrium | “the catalyst increases the yield” |
| attributing to temperature the kinetic effect alone | forgetting that the constant changes with temperature |

The third row deserves a comment, because it also appears in popular texts.

A catalyst does increase the yield in a real plant, and it does so for an indirect reason: it makes it possible to work at a lower temperature, where the equilibrium constant is more favourable. The effect therefore passes through the temperature, instead of being an effect of the catalyst on the equilibrium.

The fourth row is the symmetrical mistake, and the case of ammonia is its classic example: heating accelerates and worsens the yield together.

## What the colony has changed {#cambiato}

After the episode the colony adopted three rules for plant projects.

**First rule.** Every reaction in the project carries two numbers, the Gibbs energy under the operating conditions and the activation energy with the planned catalyst.

**Second rule.** Every catalyst is identified by its active phase, with the metal and its percentage loading, instead of by its support.

**Third rule.** Every new plant is tested on a laboratory scale, with a fifty-millilitre reactor, before construction.

The third rule costs a few weeks and has already avoided two similar mistakes, one on a methanation reactor and one on the fertiliser plant.

Today {{colonia}} produces its methanol in a new reactor with a catalyst based on copper and zinc, at two hundred and forty degrees and forty bars, with a yield per pass of nineteen per cent and a recycle that brings the overall conversion to ninety-three.

## Questions {#esercizi}

::: esercizio The two questions [base]
Which two numbers does the colony’s first rule require for every reaction in a project?
>>> soluzione
The Gibbs energy under the operating conditions, which says whether the reaction can happen and how far, and the activation energy with the planned catalyst, which says how fast.
:::

::: esercizio The catalyst and the yield [medio]
In what sense does a catalyst increase the yield of a plant, if it does not shift the equilibrium?
>>> soluzione
It makes it possible to run the reaction at a lower temperature, where the equilibrium constant is more favourable for an exothermic reaction. The increase in yield therefore passes through the operating temperature instead of through a direct effect on the equilibrium.
:::

::: esercizio The laboratory test [avanzato]
The third rule prescribes a test on a reduced scale. Which quantities must be measured for the test to be informative, and which effects cannot be seen on that scale?
>>> soluzione
One must measure the conversion per pass as a function of temperature and pressure, the selectivity towards the desired product, the rate of deactivation of the catalyst over time and the dependence of the conversion on the flow rate, which supplies the necessary contact time.
:::
