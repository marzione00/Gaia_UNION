---
id: m14
titolo: The same geometry in heat exchangers
sottotitolo: How engineering solves the problem that limits cells
tipo: ponte
livello: approfondisci
minuti: 50
luogo: raro:inselberg
concetti: surface-to-volume ratio; shapes that increase the surface; diffusion; size limit
fonti: S. Vogel, Life in Moving Fluids, 2nd edition, Princeton University Press, 1994, chapters 5 and 13; G. B. West, J. H. Brown, B. J. Enquist, A General Model for the Origin of Allometric Scaling Laws, Science 276 (1997) 122-126; M. Kleiber, Body Size and Metabolism, Hilgardia 6 (1932) 315-353; N. A. Campbell, J. B. Reece, Biology, 12th edition, Pearson, 2021, chapters 6, 7 and 40; Book of the galaxy, chapter “Cells, scale and surface”, section “Shapes that increase the surface”
---

## The same problem in two disciplines {#stesso}

A heat exchanger has to transfer energy between two fluids through a wall. The power transferred is proportional to the contact surface; the bulk and the cost are proportional to the volume.

A cell has to exchange substances with the environment through its membrane. The flow is proportional to the surface; the consumption is proportional to the volume.

The two problems have the same mathematical structure, and the solutions correspond one by one.

| Problem | Engineering’s solution | Biology’s solution |
|---|---|---|
| little surface per volume | thin, numerous tubes | small, numerous cells |
| insufficient surface | fins on the wall | microvilli, cristae, thylakoids |
| slow internal transport | pumps and fans | circulation, cytoplasmic streaming |
| capillary distribution | branched network | vascular system, tracheae |
| countercurrent exchange | countercurrent exchanger | fish gills, rete mirabile |

The last row deserves attention, because the solution is subtle and identical in the two fields.

## Countercurrent exchange {#controcorrente}

If two fluids flow in the same direction, the difference in temperature between them falls along the path and tends to zero: the exchange stops when they have evened out, and neither can go past the other.

If they flow in opposite directions, the difference stays almost constant along the whole path, and the cold fluid can leave hotter than the hot fluid leaves.

The efficiency of a countercurrent exchanger reaches ninety per cent, against barely fifty for one in parallel flow.

The same geometry appears in the gills of fish, where the blood flows in the opposite direction to the water and takes up to eighty per cent of the oxygen available; in the legs of water birds, where the hot arterial blood warms the returning venous blood, limiting the losses; and in the kidney, where the mechanism concentrates the urine.

Neither field copied from the other: the solution is imposed by the problem.

## Fins and microvilli {#alette}

The second row of the table can be quantified.

A fin increases the exchange surface of a wall, and the gain depends on the ratio of height to spacing. Fins ten millimetres high, one thick and spaced three apart multiply the surface by 7.7.

A microvillus is a cylindrical protrusion of the membrane, about one micrometre long and 0.1 wide. The absorbing surface of the human small intestine, thanks to folds, villi and microvilli, is multiplied in the classic estimate by about six hundred compared with that of a smooth tube.

| Structure | Gain in surface |
|---|---|
| circular folds of the intestine | ×3 |
| villi | ×10 |
| microvilli | ×20 |
| total | ×600 |

The factor of six hundred would take the absorbing surface from about half a square metre to three hundred; recent measurements, with lower factors at every level, stop at some thirty. In both cases an intestine a few metres long is enough.

## The common limit {#limite}

Both fields meet the same limit, and for the same reason.

Increasing the surface means adding structure, and structure takes up space, costs material and obstructs the flow.

In fins, adding beyond a certain point does not pay, because the tip of the fin comes to the temperature of the fluid and stops exchanging. The efficiency of a fin falls with its length, according to a hyperbolic tangent function.

In microvilli, the limit is the space between one and the next: if they are too dense, the fluid between them stays still and the substance has to arrive there by diffusion, which is slow. The still layer is called the unstirred layer and, in the intestine, is from thirty to a hundred micrometres thick.

The conclusion, in both fields, is that there is an optimal density of structure, beyond which adding surface makes things worse.

## Kleiber’s law as the general case {#kleiber}

The widest link concerns the metabolism of organisms.

Max Kleiber, in 1932, measured the consumption of animals of different sizes and found that it scales with the mass raised to 0.75, instead of to 0.67 as the geometry of surfaces would suggest.

The value 0.67 would be expected if the consumption were limited by the loss of heat through the skin, which scales with the surface.

The value 0.75 was explained in 1997 by West, Brown and Enquist with a model of a distribution network: a branched network that fills a volume in an optimal way, with a terminal unit of fixed size, produces exactly that exponent.

The terminal unit of fixed size is the capillary, which has almost the same diameter in the mouse and in the elephant, because it has to let red blood cells through one at a time and supply a cylinder of tissue that Krogh’s critical radius limits.

The bridge is therefore complete: the radius of tissue served by a capillary, which the module on the proof has calculated, contributes to fixing the exponent of a law that concerns all animals.

## What the colony draws from it {#ricava}

Saoirse Doyle’s department applies these relations to the design of the reactors, with three rules.

**The surface is increased as long as transport reaches it.** Beyond that, one adds structures that stay inactive.

**Countercurrent is used where two flows exchange something.** In the reactors it concerns the recovery of heat between the outgoing liquid and the incoming one, which recovers seventy-eight per cent of the thermal energy.

**Branched networks are sized starting from the terminal unit.** In the case of the reactors, the terminal unit is the bubble of gas, whose spacing is fixed by the critical radius for the diffusion of oxygen in the culture.

## Questions {#esercizi}

::: esercizio Parallel flow and countercurrent [medio]
Why does a countercurrent exchanger perform better than one in parallel flow?
>>> soluzione
Because the difference in temperature between the two fluids stays almost constant along the whole path, instead of tending to zero. The cold fluid can therefore leave hotter than the hot fluid leaves.
:::

::: esercizio The factor of six hundred [medio]
How does the intestine multiply its own absorbing surface by six hundred, in the classic estimate?
>>> soluzione
With three levels of structure: the circular folds give a factor of three, the villi ten, the microvilli twenty. The product is six hundred, and would take the surface from half a square metre to three hundred; recent measurements give some thirty.
:::

::: esercizio The unstirred layer [avanzato]
Why do microvilli that are too dense worsen absorption?
>>> soluzione
Because the fluid between them stays still, and the substances have to cross it by diffusion instead of by convection. The unstirred layer adds a resistance to transport that cancels the gain in surface.
:::

::: esercizio The two exponents [avanzato]
Why does consumption scale with the mass raised to 0.75 instead of to 0.67?
>>> soluzione
Because 0.67 would correspond to a limit imposed by the outer surface, while 0.75 emerges from a model of a branched distribution network that fills the volume, with a terminal unit of fixed size, that is, the capillary.
:::
