---
id: m14
titolo: The membranes of the plant
sottotitolo: The same physics, used the other way round
tipo: ponte
livello: approfondisci
minuti: 50
luogo: sito:avamposto
concetti: osmosis; osmotic pressure; membrane permeability; concentration gradient; bilayer
fonti: M. Elimelech, W. A. Phillip, The Future of Seawater Desalination, Science 333 (2011) 712-717; P. Atkins, J. de Paula, Physical Chemistry, 11th edition, Oxford University Press, 2018, chapter 5; B. Alberts et al., Molecular Biology of the Cell, 7th edition, Norton, 2022, chapters 10 and 11; Book of the galaxy, chapter “Membranes and protocells”, section “Osmosis and osmotic pressure”
---

## The same phenomenon in two directions {#direzioni}

A cell uses osmosis by undergoing it: water enters or leaves according to the gradient, and the cell defends itself by regulating its own internal concentration.

A desalination plant uses osmosis by reversing it: it applies a pressure greater than the osmotic one and forces the water to cross the membrane in the direction opposite to the spontaneous one.

The physics is the same, and the comparison between the two cases makes both of them clearer.

| Aspect | Cell | Plant |
|---|---|---|
| membrane | lipid bilayer, 4 nm | composite polymer, 100 nm active |
| permeability to water | 5×10⁻³ cm/s | 3×10⁻⁴ cm/s |
| gradient | undergone | imposed |
| direction of the flow | spontaneous | opposite to the spontaneous one |
| energy | none, for the water | 0.7-4 kWh/m³ |
| defence against the gradient | wall or internal regulation | support structure |

## Why an artificial membrane is less permeable {#meno}

The row of the permeability is surprising: the biological membrane, four nanometres thick, lets water through faster than the artificial one, a hundred thick.

The explanation lies in the thickness and in the mechanism.

In the biological membrane water crosses by dissolving and diffusing in the bilayer, and the distance is four nanometres. Many cells, moreover, have aquaporins, that is, protein channels that take the permeability to $5\times10^{-2}$ centimetres per second.

In the artificial membrane the active layer is a cross-linked polymer of a hundred nanometres, twenty-five times thicker, on a porous support that adds resistance.

The comparison explains why modern plants try to imitate aquaporins, and why the experimental membranes that incorporate them reach permeabilities ten times greater.

## The sum for the colony’s plant {#conto}

The plant of {{colonia}} treats the water of the springs, which contains 4.2 grams per litre of salts.

| Quantity | Value |
|---|---|
| salinity of the feed | 4.2 g/L |
| osmotic pressure of the feed | 3.1 bar |
| recovery | 60% |
| salinity of the concentrate | 10.5 g/L |
| osmotic pressure of the concentrate | 7.8 bar |
| working pressure | 14 bar |
| permeate flow rate | 3.2 m³/h |
| specific consumption | 0.72 kWh/m³ |

The row of the concentrate is the one that determines the working pressure. As the water crosses the membrane, the residue becomes concentrated, so the osmotic pressure to be overcome grows along the module.

With a recovery of sixty per cent, the salinity of the concentrate is $4.2/(1-0.60) = 10.5$ grams per litre, and the osmotic pressure rises to 7.8 bars.

The working pressure has to exceed the latter, with a margin for the flow rate, and the 14 bars chosen give a useful difference of 6.2 bars at the outlet.

## The limit of recovery {#recupero}

Increasing the recovery reduces the waste and increases the pressure required.

| Recovery | Salinity of the concentrate (g/L) | Osmotic pressure (bar) | Minimum pressure (bar) |
|---|---|---|---|
| 40 % | 7.0 | 5.2 | 7 |
| 60 % | 10.5 | 7.8 | 10 |
| 75 % | 16.8 | 12.4 | 15 |
| 85 % | 28.0 | 20.7 | 24 |
| 90 % | 42.0 | 31.0 | 35 |

The practical limit arrives before the thermodynamic one, for two reasons.

**Precipitation.** The less soluble salts, here calcium carbonate and sulfate, precipitate on the membrane beyond a certain concentration, forming a crust. The plant measures the solubility product of calcium carbonate at every recovery, and the limit turns out to be seventy per cent.

**Concentration polarisation.** Close to the surface of the membrane the concentration is greater than in the rest of the flow, because the salts accumulate where the water leaves. The phenomenon increases the effective osmotic pressure by a factor that depends on the speed of the flow.

The plant therefore works at sixty per cent, below the limit of precipitation, and the fraction discarded goes back to the springs.

## The link with protocells {#protocellule}

The module closes with an observation that Marisol Ocampo considers the reason for the bridge.

A reverse osmosis plant and a cell solve the same problem in opposite ways.

The plant has a selective membrane and pays energy to move the water against the gradient.

A cell has a selective membrane and lets the water move according to the gradient, regulating instead its own internal concentration with pumps that move the solutes.

Moving the solutes is worthwhile because the solutes are much less numerous: in a 0.3 molar solution the water molecules are 185 times more numerous than the particles of solute.

The cell’s choice therefore suits dilute solutions, and engineering follows it where it can, by moving the salts through charged membranes instead of the water.

## Questions {#esercizi}

::: esercizio The reversed permeability [medio]
Why does a biological membrane, much thinner, let water through faster than an artificial one?
>>> soluzione
Because the artificial active layer is a hundred nanometres thick against the four of the bilayer, and because many cells have aquaporins, protein channels that increase the permeability still further.
:::

::: esercizio The salinity of the concentrate [medio]
Calculate the salinity of the concentrate with a feed at 4.2 g/L and a recovery of 75%.
>>> soluzione
$4.2/(1-0.75) = 16.8$ grams per litre, four times that of the feed.
:::

::: esercizio The limit of precipitation [avanzato]
Why does the practical limit of recovery arrive before the thermodynamic one?
>>> soluzione
Because the poorly soluble salts precipitate on the membrane forming a crust, and because concentration polarisation increases the effective concentration at the surface beyond that of the flow.
:::

::: esercizio The cell’s strategy [avanzato]
Why is it worth moving the solutes instead of the water?
>>> soluzione
Because in a physiological solution the water molecules are about a hundred and eighty-five times more numerous than the particles of solute. Regulating the internal concentration therefore requires moving far fewer particles.
:::
