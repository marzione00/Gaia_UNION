---
id: m09
titolo: Where the link between cold and salt comes from
sottotitolo: Demonstration of the water activity at equilibrium with the ice
tipo: dimostrazione
livello: approfondisci
minuti: 55
luogo: raro:cristalli
concetti: water activity; eutectic point; brine; water-activity limit; psychrophile
fonti: P. W. Atkins, J. de Paula, Physical Chemistry, 10th ed., chapter 5; J. P. Harrison et al., The limits for life under multiple extremes, Trends in Microbiology, 2013; Book of the galaxy, chapter “Extremophiles”, section “Available water”
c-gr: g/9.81
---

The cavity of gypsum crystals open in the ice of the eastern serac offers walls to write on, and the derivation that follows was obtained there during a coring.

## The starting point {#partenza}

| Condition | Content |
|---|---|
| ice and solution in contact | at equilibrium |
| chemical potential of the water | equal in the two phases |
| consequence | the activity of the solution depends on the temperature alone |

The third row is the result to be demonstrated, and it is less obvious than it seems: the composition of the solution does not appear, whatever salt it contains.

| Quantity | Symbol |
|---|---|
| chemical potential of the water in the ice | $\mu_\text{ice}$ |
| chemical potential of pure liquid water | $\mu^\circ$ |
| water activity in the solution | $a_w$ |

At equilibrium it holds that

$$\mu^\circ+RT\ln a_w=\mu_\text{ice}$$

from which

$$\ln a_w=\frac{\mu_\text{ice}-\mu^\circ}{RT}$$

## The passage to the temperature {#temperatura}

| Passage | Content |
|---|---|
| difference of the potentials | equal to the opposite of the free energy of fusion |
| free energy of fusion | it vanishes at $T_0=273.15$ kelvins |
| dependence on the temperature | described by the equation of Gibbs and Helmholtz |

The second row supplies the boundary condition: at zero degrees the ice is in equilibrium with pure water, so the activity is worth one.

Assuming the enthalpy of fusion constant one obtains

$$\ln a_w=-\frac{\Delta H_\text{fus}}{R}\left(\frac1T-\frac1{T_0}\right)$$

| Element | Value |
|---|---|
| enthalpy of fusion of the ice | 6,008 joules per mole |
| gas constant | 8.314 joules per mole and kelvin |
| ratio between the two | 722.6 kelvins |

The third row is the coefficient that appears in the formula, and with it the calculation reduces to a subtraction of reciprocals.

## The values {#valori}

| Temperature | $1/T-1/T_0$ | $\ln a_w$ | $a_w$ |
|---|---|---|---|
| −5 degrees | 6.83×10⁻⁵ | −0.0494 | 0.952 |
| −15 | 2.09×10⁻⁴ | −0.1531 | 0.858 |
| −20 | 2.89×10⁻⁴ | −0.2090 | 0.811 |
| −30 | 4.55×10⁻⁴ | −0.3290 | 0.722 |
| −40 | 6.28×10⁻⁴ | −0.4538 | 0.635 |
| −50 | 8.20×10⁻⁴ | −0.5927 | 0.553 |

The second-to-last row corresponds almost to the mean temperature of {{pianeta}}, and the last falls below the documented limit of growth.

| Quantity derived | Value |
|---|---|
| temperature at which $a_w=0.605$ | −43.6 degrees |
| temperature at which $a_w=0.755$ | −26.2 degrees |
| temperature at which $a_w=0.800$ | −21.2 degrees |

The third row coincides with the eutectic point of sodium chloride, and the coincidence has a precise reason. At the eutectic the saturated solution is in equilibrium with the ice, so its activity has to satisfy the same relation.

## What the formula implies {#implica}

| Implication | Content |
|---|---|
| the activity does not depend on the salt chosen | if the solution is in equilibrium with the ice |
| the salt determines up to which temperature it stays liquid | through the eutectic point |
| the two biological limits are linked | temperature and activity correspond to each other |

The first row is the result that surprises whoever meets it for the first time: two brines with different salts, both at minus thirty degrees and in contact with the ice, have the same water activity.

| Brine at −30 degrees | Salt | Activity |
|---|---|---|
| in equilibrium with ice | calcium chloride | 0.722 |
| in equilibrium with ice | magnesium perchlorate | 0.722 |
| with no ice, more concentrated | calcium chloride | lower |

The third row is the exception: a brine that is not in equilibrium with the ice can be more concentrated, and the formula then supplies only an upper limit for the activity.

## The hypotheses {#ipotesi}

| Assumption | Effect if it fails |
|---|---|
| enthalpy of fusion constant | growing error at low temperatures |
| equilibrium reached | out of equilibrium the activity can be lower |
| pure ice | with included salts the relation changes little |

The first row introduces an error that at minus fifty degrees reaches a few thousandths on the activity, negligible with respect to the precision of the field measurements.

Mirabella records in the notebook of the limits that this formula is the most used instrument of the programme: a single measurement of temperature replaces a complete chemical analysis, provided that the brine touches the ice.

## The use in the field {#campo}

| Procedure | Steps |
|---|---|
| measurement of the temperature of the brine | immersion probe |
| check of the contact with the ice | visual inspection of the core |
| calculation of the activity | from the formula |
| comparison with the biological limits | table of the strains |

The second step is the one that decides whether the formula is applicable, and the notebook of the limits prescribes recording it explicitly instead of taking it for granted.

| Core | Temperature | Contact with ice | Activity |
|---|---|---|---|
| C-14 | −19.2 degrees | yes | 0.819 |
| C-15 | −26.8 degrees | yes | 0.750 |
| C-16 | −31.4 degrees | absent, isolated brine | below 0.709 |
| C-17 | −38.0 degrees | yes | 0.652 |

The third row reports an upper limit instead of a value, as the formula requires for the isolated brines, and its direct measurement with the hygrometer gave 0.38.

| Comparison between formula and measurement | Cores in contact | Isolated cores |
|---|---|---|
| mean departure | 0.004 | 0.21 |
| number of cores | 23 | 6 |

The second row shows the difference between the two cases: where the contact exists the formula replaces the measurement, and where it is missing it supplies only an end value, very far from the real one.

## What the formula does not say {#nondice}

| Question | Answer of the formula |
|---|---|
| which activity a brine in contact with the ice has | it gives it exactly |
| which salt it contains | no information |
| how much liquid is present | no information |
| up to which temperature it will stay liquid | none, it depends on the eutectic |

The fourth row is the limitation that counts in the field: the formula says how much water is available at a given temperature, and the eutectic point of the salt present says up to when that temperature admits liquid.

| Combination of the two pieces of information | Outcome |
|---|---|
| temperature above the eutectic | liquid present, activity from the formula |
| temperature at the eutectic | last liquid, minimum activity reachable |
| temperature below the eutectic | no liquid |

The second row identifies the limiting case that interests the programme: at that temperature the brine has the lowest activity compatible with the presence of liquid, and the value depends on the salt only through the temperature of the eutectic.

## Questions {#esercizi}

::: esercizio The salt that does not appear [base]
Why does the composition of the brine not enter the formula?
>>> soluzione
Because at equilibrium with the ice the chemical potential of the water is fixed by the ice itself: the activity that results depends on the temperature alone, whatever solute produces that depression of the freezing point.
:::

::: esercizio The coincidence of the eutectic [medio]
Why does the temperature that gives an activity of 0.80 coincide with the eutectic of sodium chloride?
>>> soluzione
Because at the eutectic the saturated solution coexists with the ice: it therefore has to satisfy the same relation, and the value of 0.801 calculated at minus 21.1 degrees corresponds to the known activity of the saturated solution of sodium chloride.
:::

::: esercizio The upper limit [avanzato]
Why does the formula give only an upper limit for a brine with no ice?
>>> soluzione
Because the equilibrium with the ice fixes the maximum dilution compatible with that temperature: a more concentrated brine stays liquid at the same temperature with no ice forming, and its activity is lower than the one calculated. The formula says how much water would be available if the ice were present, so it supplies the most favourable case.
:::
