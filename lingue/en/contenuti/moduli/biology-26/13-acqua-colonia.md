---
id: m13
titolo: The water of {{colonia}}
sottotitolo: Recycling, extracting, importing: a case of design with the energy as a constraint
tipo: caso
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: ice in cold traps; sublimation; vapour pressure and boiling; clays, sulfates and carbonates
fonti: NASA, Water recovery milestone on the International Space Station (2023), recovery of 98% of the water; molar masses and specific heats from standard tables; the consumptions of the colony are declared hypotheses
c-np: 80
c-uso: 25
c-rec: 0.95
c-dom: np*uso
c-perd: dom*(1-rec)
c-ser: 400*4
c-pser: ser*0.02
c-tot: perd+pser
c-ann: tot*year/1000
c-fg: 36.03/172.17
c-mg: tot/fg
c-eice: (5*0.8*183+1*2.1*183+334+4.18*20)/1000
c-egy: (4.78*1.09*130+2900)/1000
c-pw: tot*eice*1000/86400
---
## The problem {#problema}

{{colonia}} counts {{np}} inhabitants and lives in a sealed habitat. Every drop of water that the colonists drink, use in order to wash or give to the plants of the greenhouses is collected, purified and reused. The recycling, however, always leaves some loss. Mara Okafor, responsible for the water installation, has to present to the Council a plan for the water of the next ten years: how much of it is lost, from where to replace it, with what cost in energy.

## How much water is lost {#bilancio}

The point of departure is the experience of the International Space Station. In 2023 NASA announced that the system of life support of the station recovers 98% of the water, thanks to an installation that distils the urine under vacuum and to a processor that extracts the water from the residual brine as well. The water of the vapour emitted with the breath and the sweat is condensed by the dehumidifiers and returns into the cycle.

A colony is different from a station. The colonists use more water: showers, washing machines, kitchen. Mara assumes a domestic consumption of {{uso}} litres per person a day, that is, {{dom|0}} litres for the whole colony, and a recovery of {{rec|2}}, lower than the one of the station because the installation is larger, has more piping and loses water at every opening of the airlocks. The domestic loss is worth about {{perd|0}} litres a day.

The greenhouses transpire far more water: about {{ser|0}} litres a day for four hundred square metres of crops. Almost all of it is recovered by the dehumidifiers of the greenhouses; with a loss of 2%, another {{pser|0}} litres are missing. The colony therefore has to replace about {{tot|0}} litres of water a day, that is, about {{ann|0}} tonnes in a year of the planet.

## Three possible sources {#fonti}

**The ice of the polar crater.** The drilling of the first crew found ice mixed with the dust, about 20% by mass, in a deposit estimated at millions of tonnes. For every kilogram of water about five kilograms of soil have to be excavated and heated, taken from about 90 kelvins to the temperature of fusion, the ice melted and the water heated. The sum gives about {{eice|1}} megajoules per kilogram of water, to which the transport is added: the crater is at almost two thousand kilometres, and a convoy of supply consumes energy and time at every journey.

**The gypsum of the basin of the crystals.** Gypsum is sulphate of calcium with two molecules of water, which constitute about {{fg|2}} of its mass. Heated above a hundred degrees in a closed furnace, the gypsum releases the water as vapour, which condenses and is collected. In order to obtain {{tot|0}} litres a day about {{mg|0}} kilograms of gypsum are needed. The cost in energy is higher, about {{egy|1}} megajoules per kilogram of water, because the bonds between the water and the crystal have to be broken and the water made to evaporate; part of that energy is recovered by condensing the vapour. The basin is however an hour’s walk from the colony.

**The clays of the mine.** The smectites retain water between their layers and give it up at temperatures similar to those of the gypsum. They contain however far less water, a few per cent by mass, and would require far greater quantities of rock to be heated.

There is also a fourth route, the importation from the Earth, which Mara discards at once: every kilogram brought from another stellar system costs, in energy and in time, enormously more than the water extracted on the spot.

## The criteria {#criteri}

Mara compares the three sources with four criteria.

| Criterion | Polar ice | Gypsum of the basin | Clays of the mine |
|---|---|---|---|
| Energy per kg of water, transport excluded | about {{eice|1}} MJ | about {{egy|1}} MJ | higher, for the little water contained |
| Distance from the colony | almost 2000 km | an hour’s walk | in the active mine |
| Purity of the water | high, with little dust | high after condensation | medium, with dissolved salts |
| Impact on places to be protected | the deposit is a scientific archive | the basin is a rare place | negligible |

The power necessary in order to melt the ice of the daily requirement, averaged over the day, is about {{pw|1}} kilowatts, a little more than the one of a domestic electric oven. The principal constraint is therefore the logistics, together with the protection of the places, rather than the energy.

## The proposal {#proposta}

Mara proposes to the Council a plan in three parts. The first is to improve the recycling, because every percentage point of domestic recovery more reduces the requirement by about a sixth: a new processor of the brine, similar to the one of the space station, would take the domestic recovery from 95 to 97%. The second is to extract the daily water from the gypsum at the margins of the basin, leaving intact the central part with the largest crystals, which the Council has declared a protected place. The third is to use the polar ice as a strategic reserve, with one convoy a year, without touching the deep layers that preserve the history of the water of the planet.

## Questions for discussion {#discussione}

1. Why is an improvement of the recycling from 95 to 97% worth more than a new well?
2. Is it right to sacrifice a part of the basin of the crystals for the water of the colony? Who should decide?
3. If the population doubled, which of the three sources would become the most advantageous?

## Check questions {#controllo}

::: esercizio The value of the recycling [base]
With a domestic consumption of {{dom|0}} litres a day, how much water is saved every day by taking the recovery from 95 to 97%?
>>> soluzione
The loss passes from 5 to 3% of {{dom|0}} litres, that is, from about {{perd|0}} to about 60 litres: about 40 litres a day are saved, almost a third of the total requirement of replacement.
:::

::: esercizio How much gypsum [medio]
Verify that the gypsum contains about 21% of water by mass, knowing that its formula is $\mathrm{CaSO_4 \cdot 2H_2O}$ and that the molar masses are 136.14 g/mol for the sulphate of calcium and 18.02 g/mol for the water.
>>> soluzione
The molar mass of the gypsum is $136.14 + 2 \times 18.02 = 172.18$ g/mol; the water constitutes $36.04/172.18 \approx 0.209$ of it, that is, about 21%.
:::
