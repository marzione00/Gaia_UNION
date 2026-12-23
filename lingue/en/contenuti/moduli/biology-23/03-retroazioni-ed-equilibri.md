---
id: m03
titolo: Feedbacks, climate sensitivity and multiple equilibria
sottotitolo: Why a planet in the habitable zone can stay frozen
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: base
concetti: ice and albedo feedback; water-vapour feedback; climate sensitivity; multiple equilibria; albedo; equilibrium temperature; carbonate-silicate cycle; habitable zone
fonti: J. F. Kasting, D. P. Whitmire, R. T. Reynolds, Habitable zones around main sequence stars, Icarus, 1993; notebook of the climate of {{colonia}}; Book of the galaxy, chapter “Atmospheres, greenhouse effect and climate”, section “Feedbacks and climate sensitivity”
c-gr: g/9.81
c-albp: 100*albedo
c-fluxp: 100*flux
---

The second base, on the southern edge of the plain, houses the bench of calculation where the programme constructs the balances with several equilibria described in this module.

## What a feedback is {#retroazione}

| Type | Effect of an initial heating | Outcome |
|---|---|---|
| positive | it produces a further heating | it amplifies |
| negative | it produces a cooling | it attenuates |
| null | no effect | the heating stays the initial one |

The first row describes the mechanism that keeps {{pianeta}} where it is, because it works in reverse as well: an initial cooling produces more of it.

| Feedback | Sign | Present on {{pianeta}} |
|---|---|---|
| ice and albedo | positive | yes, dominant |
| water vapour | positive | no, the atmosphere is too cold |
| clouds | uncertain | no, no cloud |
| black-body emission | negative | yes, always |
| cycle of the carbonates and of the silicates | negative | no, it requires liquid water |

The fourth row is the only negative feedback active on {{pianeta}}, and on its own it stabilises the climate without bringing it back above the point of fusion.

## The feedback of the ice {#ghiaccio}

| Step | Content |
|---|---|
| 1 | a cooling extends the cover of ice |
| 2 | the ice reflects more than the rock and the water |
| 3 | the albedo grows and the planet absorbs less |
| 4 | the temperature descends further |

The third step is the one that makes the feedback positive, and its extent depends on the difference of albedo between the covered surfaces and the uncovered ones.

| Surface | Albedo |
|---|---|
| free ocean | 0.06 |
| dark rock | 0.10 |
| pale rock and dust | 0.30 |
| sea ice | 0.60 |
| fresh snow | 0.85 |

The difference between the first row and the fourth is worth a factor of ten, and the notebook of the climate indicates it as the reason why the feedback of the ice is the strongest among those known.

## The multiple equilibria {#equilibri}

| State | Albedo | Equilibrium temperature | Surface temperature |
|---|---|---|---|
| frozen, present | {{albp|0}} per cent | {{Teq|2}} kelvins | {{T|2}} kelvins |
| partly frozen | 0.38 | 236.6 | 245.3 |
| free of ice | 0.22 | 250.6 | 259.8 |
| free with a dense atmosphere | 0.22 | 250.6 | over 290 |

The first three rows describe three states compatible with the same flux, and the notebook of the climate records that the first and the third alone are stable: the intermediate state moves towards the one or the other at the slightest departure.

| State | Stable | Why |
|---|---|---|
| frozen | yes | a heating melts little ice and the albedo changes little |
| partly frozen | no | every departure is amplified |
| free of ice | yes | a cooling forms little ice at the high latitudes |

The second row describes an unstable equilibrium, and its existence is what separates the two stable states: in order to pass from the one to the other it has to be crossed.

## What would be needed in order to leave it {#uscirne}

| Intervention | Quantity required | Assessment |
|---|---|---|
| to increase the carbon dioxide | optical depth from 0.207 to 2.0 | atmosphere of about 1.4 bar |
| to reduce the albedo | from 0.56 to 0.22 | dark cover on half of the surface |
| to increase the flux | by 117 per cent | no mechanism |
| to combine the first two | optical depth 0.73 with an albedo of 0.29 | atmosphere of about 0.19 bar |

The last row is the least unrealistic option, and the notebook of the climate records that it requires the atmospheric mass to be multiplied by twelve all the same.

| Quantity | Present | Required for the point of fusion |
|---|---|---|
| atmospheric mass per unit of area | 134 kilograms per square metre | about 12,500, with the albedo unchanged |
| optical depth | 0.207 | 2.0 |
| albedo | {{albp|0}} per cent | unchanged in this hypothesis |

The first row shows a factor of ninety-three, and the programme has checked that the carbon stored in the rocks of the planet would barely suffice to produce a third of it.

## The thermostat that is missing {#termostato}

| Element of the cycle of the carbonates and of the silicates | It requires |
|---|---|
| alteration of the silicates by the water and the carbon dioxide | liquid water |
| deposition of the carbonates in the sea | oceans |
| return of the carbon dioxide from the volcanoes | active tectonics |
| negative feedback on the climate | all three |

The first row is the condition that {{pianeta}} does not satisfy, and its absence explains why the local climate lacks the thermostat that on the Earth regulates the carbon dioxide over geological times.

| Consequence | Content |
|---|---|
| the carbon dioxide emitted by the volcanoes accumulates | yes, no active sink |
| the accumulation could leave the frozen state | in principle |
| the rate of emission measured | too low |
| time necessary at the present rate | over four billion years |

The last row exceeds the stay of {{stella}} on the main sequence, equal to 1.53 billion years, and Brattvåg records in the notebook of the climate that the planet will stay frozen as long as its star exists.

::: figura libro-carbonati
{"w":760,"h":280,"items":[{"t":"poly","pts":[[280,20],[480,20],[480,68],[280,68]],"close":true,"c":"force2","w":1.8},{"t":"text","p":[380,40],"s":"atmosphere","c":"force2","size":12},{"t":"text","p":[380,57],"s":"carbon dioxide","c":"muted","size":10},{"t":"poly","pts":[[540,120],[730,120],[730,168],[540,168]],"close":true,"c":"force3","w":1.8},{"t":"text","p":[635,140],"s":"ocean","c":"force3","size":12},{"t":"text","p":[635,157],"s":"bicarbonate and calcium","c":"muted","size":10},{"t":"poly","pts":[[280,215],[480,215],[480,263],[280,263]],"close":true,"c":"force","w":1.8},{"t":"text","p":[380,235],"s":"sediments","c":"force","size":12},{"t":"text","p":[380,252],"s":"carbonates on the sea floor","c":"muted","size":10},{"t":"poly","pts":[[20,120],[210,120],[210,168],[20,168]],"close":true,"c":"force4","w":1.8},{"t":"text","p":[115,140],"s":"mantle","c":"force4","size":12},{"t":"text","p":[115,157],"s":"subducted carbon","c":"muted","size":10},{"t":"arrow","p":[480,50,600,118],"c":"force3","w":2,"head":8},{"t":"text","p":[585,70],"s":"rain and weathering","c":"ax","size":10,"a":"start"},{"t":"text","p":[585,84],"s":"of the silicates","c":"ax","size":10,"a":"start"},{"t":"arrow","p":[600,170,480,232],"c":"force","w":2,"head":8},{"t":"text","p":[585,216],"s":"calcareous organisms","c":"ax","size":10,"a":"start"},{"t":"arrow","p":[280,240,150,170],"c":"force4","w":2,"head":8},{"t":"text","p":[170,232],"s":"subduction","c":"ax","size":10,"a":"end"},{"t":"arrow","p":[150,118,280,50],"c":"force2","w":2,"head":8},{"t":"text","p":[170,72],"s":"volcanoes","c":"ax","size":10,"a":"end"}]}
---
The carbonate-silicate cycle. The weathering of silicate rocks removes carbon dioxide from the atmosphere and carries it into the oceans; carbonates are deposited on the sea floor, are dragged into the mantle by subduction and return carbon dioxide through volcanoes.
:::

## The climate sensitivity {#sensibilita}

| Definition | Content |
|---|---|
| climate sensitivity | variation of temperature for a doubling of the carbon dioxide |
| value with no feedbacks | from the radiative effect alone |
| value with feedbacks | multiplied by the factor of amplification |
| factor of amplification | ratio between the two |

The fourth row is the quantity that distinguishes the planets, and on {{pianeta}} it is worth a little over one because the only positive feedback available, that of the ice, acts only if the ice begins to melt.

| Quantity | {{pianeta}} | Earth |
|---|---|---|
| sensitivity with no feedbacks | 3.1 degrees | 1.2 |
| factor of amplification | 1.1 | from 2 to 4 |
| sensitivity with feedbacks | 3.4 degrees | from 2.4 to 4.8 |

The first row exceeds the terrestrial one because the optical depth of departure is smaller, so a doubling produces a greater relative effect; the second row brings it back below, because the feedbacks are missing.

| Feedback | Contribution on {{pianeta}} | On the Earth |
|---|---|---|
| water vapour | null, atmosphere too cold | about half of the amplification |
| ice and albedo | small, the ice does not melt | appreciable |
| clouds | null | uncertain, the greatest contribution to the uncertainty |

The last row is the principal source of uncertainty in the terrestrial climatic models, and on {{pianeta}} it disappears: the notebook of the climate records that this is the reason why the local sensitivity is known better than the terrestrial one.

## How the planet arrived there {#arrivato}

| Hypothesis | Content | Check |
|---|---|---|
| it has always been frozen | no epoch with liquid water | contradicted by the deposits |
| it lost a denser atmosphere | passage to the frozen state | compatible |
| it was frozen by an external event | impact or eruption | no evidence |
| it oscillates between the two states | long cycles | no evidence |

The second row is the hypothesis that the programme considers most probable, and the discovery described in the module on the deposits supports it.

| Quantity | Value required in the past | Present |
|---|---|---|
| atmospheric pressure | at least 0.2 bar | {{pBar|4}} |
| albedo | below 0.30 | {{albedo|2}} |
| surface temperature | above 273 kelvins | {{T|2}} |

The first row requires thirteen times the present atmosphere, and the notebook of the climate records that a loss of this extent on a planet of {{MRel|2}} terrestrial masses requires a prolonged process instead of a single event.

| Mechanism of loss | Effectiveness on {{pianeta}} |
|---|---|
| thermal escape | low, velocity of escape {{vesc|2}} kilometres per second |
| erosion from the stellar wind | high, no magnetic field |
| impacts of large bodies | episodic |
| sequestration in the carbonates | null once frozen |

The second row is the mechanism that the programme considers dominant, because {{stella}} emits an intense wind and the planet has no magnetosphere.

## What the planet teaches about the habitable zone {#insegna}

| Statement | True |
|---|---|
| a planet inside the habitable zone has liquid water | no, {{pianeta}} refutes it |
| a planet inside the zone can have it | yes |
| the position determines the climate | no, it depends on the state in which it is as well |
| the climate is a function of the flux | no, it is one among several solutions |

The last row is the formulation that the notebook of the climate prefers, because it brings out the multiplicity of the equilibria instead of the position alone.

| Quantity | {{pianeta}} | An identical planet in the state free of ice |
|---|---|---|
| flux | {{S|0}} watts per square metre | the same |
| orbit | {{a|3}} astronomical units | the same |
| albedo | {{albedo|2}} | 0.22 |
| surface temperature | {{T|2}} kelvins | 259.8 |
| liquid water | absent | possible at the low latitudes |

The first two rows are identical and the other three are not, and Brattvåg records that no observation from outside the system would distinguish the two cases without measuring the albedo.

## The diagram of the two balances {#diagramma}

| Curve | What it ties | Course |
|---|---|---|
| radiative balance | temperature to the albedo | decreasing, more albedo gives less temperature |
| cover of ice | albedo to the temperature | decreasing, more temperature gives less albedo |
| solutions | intersections of the two curves | three |

The third row is the geometrical result of the chapter, and the notebook of the climate records that the number of intersections depends on the steepness of the second curve.

| Steepness of the curve of the albedo | Number of solutions |
|---|---|
| low, albedo little sensitive to the temperature | one |
| intermediate | one |
| high, albedo very sensitive | three |

The third row is the case of {{pianeta}}, and the steepness measured is worth 0.0094 in albedo per kelvin in the equatorial band.

| Band | Variation of the albedo per kelvin | Contribution to the overall steepness |
|---|---|---|
| from 0 to 20 degrees | 0.0094 | 0.0032 |
| 20 to 45 | 0.0061 | 0.0023 |
| 45 to 70 | 0.0028 | 0.0007 |
| beyond 70 | 0.0009 | 0.0000 |

The sum of the last column is worth 0.0062, and the notebook of the climate records that the threshold for having three solutions, calculated from the model, is at 0.0041: the planet passes it by one and a half times.

## What the steepness measures {#ripidita}

| Quantity | Definition | Local value |
|---|---|---|
| steepness of the curve of the albedo | variation of the albedo per kelvin | 0.0062 |
| threshold for three solutions | from the model with bands | 0.0041 |
| ratio | not applicable | 1.51 |
| consequence | the planet has three solutions | two stable and one unstable |

The third row is the margin with which the planet satisfies the condition, and the notebook of the climate records that a value below the threshold would make the temperature a function of the flux as in the preceding chapter.

| Factor that increases the steepness | Present on {{pianeta}} |
|---|---|
| great difference of albedo between ice and substrate | yes, from 0.10 to 0.71 |
| cover that changes rapidly with the temperature | yes, the ice is close to the point of fusion at the low latitudes |
| absence of clouds, which would attenuate the contrast | yes |
| weak meridional transport, which does not even out the bands | yes |

The four rows are all satisfied, and the notebook of the climate records that {{pianeta}} unites the conditions that make the feedback of the ice stronger than it is on the Earth.

## Questions {#esercizi}

::: esercizio The dominant feedback [base]
Which feedback keeps {{pianeta}} in the frozen state?
>>> soluzione
That of the ice and of the albedo: the ice reflects sixty per cent of the radiation against the ten of the rock, so every cooling extends its cover and produces more of it.
:::

::: esercizio The unstable state [medio]
Why is the partly frozen state not stable?
>>> soluzione
Because at an intermediate cover every variation of temperature modifies the albedo a great deal: a heating uncovers dark surface and produces more of it, a cooling extends the ice and produces more of it. The state therefore moves towards one of the two extremes.
:::

::: esercizio The thermostat that is missing [avanzato]
Why does the absence of liquid water prevent the climate from regulating itself?
>>> soluzione
Because the cycle of the carbonates and of the silicates, which on the Earth regulates the carbon dioxide over geological times, requires liquid water in all its links. The alteration of the silicates happens by reaction with water and dissolved carbon dioxide; the transport and the deposition of the carbonates require oceans; the volcanic return alone does without it. On a frozen planet the carbon dioxide emitted by the volcanoes accumulates with no sink, and this would in principle allow the frozen state to be left. The rate of emission measured on {{pianeta}} would require over four billion years, though, in order to accumulate the atmosphere of a bar and a half that is necessary, that is, more than {{stella}} will stay on the main sequence.
:::
