---
id: m15
titolo: The accumulators of the wreck
sottotitolo: The chronicle of a recovery and of what it taught
tipo: cronaca
livello: applica
minuti: 40
luogo: sito:relitto
concetti: accumulator; galvanic cell; electromotive force; Nernst equation; corrosion; anode
fonti: R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 20-6; A. J. Bard, L. R. Faulkner, Electrochemical Methods, 2nd edition, Wiley, 2001, chapter 1; D. A. Jones, Principles and Prevention of Corrosion, 2nd edition, Prentice Hall, 1996, chapter 9; Book of the galaxy, chapter “Oxidation, reduction and electrochemistry”, section “Batteries, accumulators and fuel cells”
---

## The wreck {#relitto}

Twenty-two kilometres south of the colony lies the wreck of a surface transport, which crashed in the second year during a dust storm. The crew were recovered; the vehicle stayed where it was.

The wreck contains six lithium accumulator modules, of 48 volts and 220 ampere hours each, for a total of 63 kilowatt hours of nominal capacity. In the ninth year, with the colony short of accumulators, Chiara Vitale organised the recovery.

The electrode notebook devotes five pages to the operation, and Chiara has anyone who enters her department read them.

## The initial condition {#stato}

The modules had stayed for seven years at air temperatures between minus ten and plus thirty degrees, with no maintenance charge.

The measurements of open-circuit voltage, made on the spot, gave this picture.

| Module | Open-circuit voltage (V) | Cells below 2.0 V | Condition |
|---|---|---|---|
| 1 | 44.8 | 0 | recoverable |
| 2 | 41.2 | 2 | partial |
| 3 | 9.6 | 11 | lost |
| 4 | 45.1 | 0 | recoverable |
| 5 | 38.4 | 4 | partial |
| 6 | 0.0 | all | lost |

A 48 volt module contains thirteen cells in series, and the nominal voltage of a lithium cell is 3.7 volts. A cell that has fallen below 2.0 volts is considered lost, because at that point the copper collector of the anode begins to oxidise and the dissolved copper is deposited on the cathode, short-circuiting the cell.

## What had happened {#successo}

The diagnosis, made by dismantling module 3, concerns self-discharge and its consequence.

Every cell has a self-discharge, that is, a slow parasitic reaction that discharges it even without a load, of the order of two per cent a month at room temperature. In seven years, that is, eighty-four months, a cell discharges completely.

The problem is not the discharge in itself, which would be reversible. The problem is that a lithium cell discharged below 2.0 volts undergoes an irreversible reaction: the copper of the anode collector, which at normal potential is protected, is oxidised and passes into solution.

The sum confirms it. The copper collector stands at the potential of the anode, about 0.1 volts with respect to lithium when the cell is charged, and rises as the cell discharges. When the cell voltage falls below 2.0 volts, it can reach the 3.4 volts at which the copper(II)-copper couple becomes active, and the copper dissolves.

The dissolved copper migrates towards the cathode and is deposited there, forming filaments that pierce the separator. The cell becomes an internal short circuit, and the module with it.

## Why some modules survived {#salvati}

The difference between the recoverable modules and the lost ones was explained by their position.

Modules 1 and 4 were in the rear bay, which had stayed under the dust and therefore at a steadier and colder temperature. Self-discharge depends on temperature with the Arrhenius law of the planet of temperature, and some ten degrees less halve it.

Modules 3 and 6 were in the front bay, exposed to the sun during the hours of light, where the surface of the metal reached fifty degrees. Their self-discharge was three or four times greater.

Chiara gives the calculation: with an activation energy of 50 kilojoules per mole, typical of self-discharge reactions, ten degrees more multiply the rate by 2, and thirty degrees by 7.

## The recovery {#recupero}

Modules 1 and 4 were brought back to the colony and put through a recovery procedure in four phases.

**Slow recharging**, at a twentieth of the nominal current, to bring the cells above 3.0 volts without stressing them.

**Equalisation**, that is, recharging the flattest cells individually to bring them all to the same state.

**Measuring the capacity**, with a complete cycle of discharge and recharge at a known current.

**Measuring the internal resistance**, with a current pulse, which is the most sensitive indicator of ageing.

| Module | Nominal capacity (Ah) | Measured capacity (Ah) | Internal resistance |
|---|---|---|---|
| 1 | 220 | 161 | 2.1 times the nominal one |
| 4 | 220 | 174 | 1.8 times the nominal one |

The two modules have kept 73 and 79 per cent of their capacity, and have about twice the original internal resistance. They were put into service as storage for the lighting of the corridors, where the current required is low and the internal resistance counts little.

## From the lost modules {#perduti}

Modules 2, 3, 5 and 6 were dismantled to recover the materials.

The lithium of the cells is present in a modest quantity, about 900 grams per module, and recovering it requires a process that the colony does not have. It has been stored to await one.

The copper of the collectors, 4.2 kilograms per module, went to the electrolytic plant and was refined together with the rest.

The aluminium of the cathode collectors and of the structures, 6.8 kilograms per module, was recovered as metal and remelted.

The cobalt and nickel of the cathode oxides, 7.5 kilograms per module, are the most valuable material, and recovering them requires an acid leaching that the plant carries out in small batches.

Chiara notes that the recovery of the four lost modules yielded more useful material than the recovery of the two working ones, and that the lesson for the future concerns maintenance: a quarterly maintenance charge would have saved all six.

## What changed {#cambio}

Two permanent changes followed the operation.

The first is the maintenance charge on all the colony’s reserve accumulators, with a recorded quarterly cycle.

The second concerns storage: reserve accumulators are kept cold, in the underground store at minus ten degrees, instead of in the stores at room temperature. The maintenance cycle was consequently taken to six months, because at that temperature self-discharge is at least seven times smaller.

The notebook gives Chiara’s note: a flat accumulator can be recharged, one left flat for too long cannot, and the difference between the two cases is a maintenance procedure that costs half a day a year.

## Questions {#esercizi}

::: esercizio The 2 volt threshold [base]
Why is a lithium cell that has fallen below 2.0 volts considered lost?
>>> soluzione
Because at that point the copper collector of the anode is oxidised and passes into solution; the copper is then deposited on the cathode, forming filaments that pierce the separator and short-circuit the cell. The reaction is irreversible.
:::

::: esercizio The effect of temperature [medio]
Why did the modules in the rear bay survive?
>>> soluzione
Because they were under the dust, at a lower and steadier temperature. Self-discharge follows the Arrhenius equation, so some ten degrees less halve it and thirty degrees less divide it by seven.
:::

::: esercizio Internal resistance [medio]
Why is internal resistance the most sensitive indicator of ageing?
>>> soluzione
Because it grows with the degradation of the interfaces and of the contacts long before the capacity falls noticeably, and because it determines the maximum current deliverable, which is the practical limit of many applications.
:::

::: esercizio The balance of the recovery [avanzato]
Why did the four lost modules yield more useful material than the two recovered ones?
>>> soluzione
Because the value of the metals they contain, copper, aluminium, cobalt and nickel, exceeds the residual value of two modules with seventy-odd per cent of the capacity and twice the internal resistance. Recovering the material was therefore more profitable than putting the modules back into service.
:::
