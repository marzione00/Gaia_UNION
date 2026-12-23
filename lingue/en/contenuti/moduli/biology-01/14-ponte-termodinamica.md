---
id: m14
titolo: Life and the second law
sottotitolo: How local order is paid for with overall disorder
tipo: ponte
livello: approfondisci
minuti: 50
luogo: raro:cratere
concetti: metabolism; properties of living things; energy sources for life; evolution by natural selection
fonti: E. Schrödinger, What is Life?, Cambridge University Press, 1944, chapters 6 and 7; G. Nicolis, I. Prigogine, Self-Organization in Nonequilibrium Systems, Wiley, 1977, chapters 1 and 4; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 3; N. A. Campbell, J. B. Reece, Biology, 12th edition, Pearson, 2021, chapter 8; Book of the galaxy, chapter “What life is”, section “The properties of living things”
c-fluxp: 100*flux
c-assorb: S*(1-albedo)/4
---

## The classic objection {#obiezione}

The second law of thermodynamics states that the entropy of an isolated system does not decrease.

An organism builds order: it takes simple and scattered molecules and makes complex and organised structures of them. The objection, raised countless times, is that life violates that law.

The objection rests on an oversight, and discovering which oversight it is teaches something both about thermodynamics and about biology.

## The oversight {#svista}

The law speaks of isolated systems, that is, systems that exchange neither matter nor energy with the outside.

An organism is not isolated. It exchanges matter all the time, absorbs energy in a concentrated form and gives it off in a degraded one.

The isolated system to speak of is the organism together with its environment, and for that system the entropy grows, because the increase due to the heat given off exceeds the decrease due to the order built.

## The calculation {#conto}

It is worth doing the sum with numbers, because it shows how wide the margin is.

Consider the synthesis of one gram of protein starting from the amino acids. The order built corresponds to a decrease in entropy that is estimated at about 1.2 joules per kelvin.

The same synthesis costs energy: about 4 molecules of adenosine triphosphate per peptide bond, that is, for one gram of protein with an average molar mass of 110 grams per mole per residue, about 9 millimoles of bonds and 36 millimoles of adenosine triphosphate.

The hydrolysis of adenosine triphosphate releases about 50 kilojoules per mole in cellular conditions, so 1.82 kilojoules in all, given off as heat at 310 kelvins.

The increase in entropy of the surroundings is $1820/310 = 5.9$ joules per kelvin.

The balance is therefore $-1.2 + 5.9 = +4.7$ joules per kelvin, that is, positive, with an increase almost five times the decrease.

Life, in other words, pays for the order it builds at a price far above its value in entropy, and always pays it.

## Where the flow comes from {#flusso}

Order requires a flow of energy, and the flow requires a difference in level.

On the Earth the main difference is that between the incoming solar radiation, concentrated at a temperature of almost six thousand kelvins, and the outgoing infrared radiation, dispersed at about two hundred and fifty kelvins.

The planet receives and gives up the same energy, so the energy balance is nil and the entropy balance is not: the energy arrives in a few high-energy photons and leaves in many low-energy photons, so it leaves with much more entropy.

The difference is what the biosphere consumes.

| Terrestrial quantity | Value |
|---|---|
| solar energy absorbed | 1.22×10¹⁷ W |
| temperature of the source | 5,772 K |
| temperature of emission | 255 K |
| incoming entropy | 2.8×10¹³ W/K |
| outgoing entropy | 6.4×10¹⁴ W/K |
| difference available | 6.1×10¹⁴ W/K |

Terrestrial photosynthesis fixes about 1.2×10¹⁴ watts, that is, a thousandth of the energy absorbed, so it uses a very small fraction of the difference available.

## The case of this planet {#qui}

On {{pianeta}} the difference exists and is smaller.

The star is an orange dwarf with an effective temperature of {{teff|0}} kelvins, and the planet receives {{S|0}} watts per square metre, that is, {{fluxp|0}} per cent of the terrestrial value.

The albedo is {{albedo|2}}, so the energy absorbed per square metre is reduced to $S(1-A)/4 = ${{assorb|1}} watts per square metre on average over the surface.

The corresponding equilibrium temperature is {{Teq|0}} kelvins, and the actual one {{T|0}}, because the greenhouse effect of the carbon dioxide adds {{greenhouse|1}} kelvins.

The difference between {{teff|0}} and {{Teq|0}} kelvins remains wide, so a photosynthetic biosphere would be thermodynamically possible here. What is missing is liquid water at the surface, which is a chemical requirement instead of a thermodynamic one.

## At depth the flow changes source {#profondo}

In the deep environment, the one that the module on the estimate has described, light does not arrive and the difference in temperature is minimal, because the geothermal gradient is fourteen degrees per kilometre.

A heat engine working between 0 and 16 degrees over little more than a kilometre would have a Carnot efficiency of $1 - 273/289 = 0.055$, that is, five per cent, and would in any case need to have a flow of heat to exploit.

The possible source is chemical. When water reacts with the iron-bearing minerals of the deep rocks, in a process called serpentinisation, molecular hydrogen is produced, which is a strong reducing agent.

An organism that combined that hydrogen with an oxidant, for example with dissolved carbon dioxide, would obtain energy without light and without differences in temperature.

The reaction, $4\mathrm{H_2} + \mathrm{CO_2} \rightarrow \mathrm{CH_4} + 2\mathrm{H_2O}$, releases 131 kilojoules per mole in standard conditions, enough for a slow metabolism.

## The bridge with the rest of the book {#ponte}

The link that this module builds holds for all the chapters of biology.

Life is a thermodynamically ordinary phenomenon, which requires a flow of energy and degrades it like any other spontaneous process.

What distinguishes it is the way in which it uses that flow: it employs it to build and maintain an informed structure, which copies itself with variation and is selected.

The second law, therefore, constrains life instead of obstructing it. It says where life can exist, that is, wherever there is a difference that can be exploited, and it says how much it costs.

## Questions {#esercizi}

::: esercizio The oversight [base]
Why does life not violate the second law?
>>> soluzione
Because the law concerns isolated systems, and an organism exchanges matter and energy with its environment. When organism and environment are considered together, the entropy grows.
:::

::: esercizio The margin [avanzato]
Calculate the entropy balance of the synthesis of one gram of protein, with a decrease of 1.2 J/K and a heat given off of 1.82 kJ at 310 K.
>>> soluzione
The surroundings gain $1820/310 = 5.9$ joules per kelvin. The balance is $-1.2+5.9 = +4.7$ joules per kelvin, positive, with an increase almost five times the decrease.
:::

::: esercizio The difference in the radiation [avanzato]
Why does a planet that receives and gives up the same energy have a useful entropy balance all the same?
>>> soluzione
Because the energy arrives in a few high-energy photons, from a source at almost six thousand kelvins, and leaves in many low-energy photons, at about two hundred and fifty kelvins. The entropy carried depends on the temperature, so the outgoing entropy exceeds the incoming one by far.
:::

::: esercizio The deep source [medio]
What source of energy could sustain a metabolism in the deep environment of this planet?
>>> soluzione
The chemical disequilibrium between the hydrogen produced by serpentinisation and an oxidant such as dissolved carbon dioxide. Their reaction releases 131 kilojoules per mole.
:::
