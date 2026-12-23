---
id: m18
titolo: The limits of the geometric model
sottotitolo: Where the surface-to-volume ratio stops explaining
tipo: limiti
livello: approfondisci
minuti: 45
luogo: raro:masso
concetti: surface-to-volume ratio; diffusion; Krogh's critical radius; size limit; giant cells
fonti: E. M. Purcell, Life at Low Reynolds Number, American Journal of Physics 45 (1977) 3-11; S. Vogel, Life in Moving Fluids, 2nd edition, Princeton University Press, 1994, chapter 5; H. C. Berg, Random Walks in Biology, Princeton University Press, 1993, chapters 1, 2 and 6; R. Milo, R. Phillips, Cell Biology by the Numbers, Garland Science, 2015, chapters 1 and 2; Book of the galaxy, chapter “Cells, scale and surface”, section “The model of the laboratory”
---

## What the model explains well {#bene}

The model of the chapter explains three facts precisely: why cells lie in a narrow interval of sizes, why large cells have peculiar shapes, and why organisms beyond a millimetre have transport systems.

The explanations are quantitative and verified, and the critical radius calculated corresponds to the sizes observed to within a factor of two or three.

This module lists the cases in which the model goes wrong, and each of them teaches something.

## First limit: the consumption is not uniform {#uniforme}

The calculation of the critical radius presupposes that the consumption is distributed uniformly in the volume.

In real cells the consumption is concentrated. The mitochondria take up between five and twenty per cent of the volume of a eukaryotic cell and carry out almost all the respiration; in prokaryotes the consumption happens on the membrane.

The concentration of the consumption changes the geometry of the problem. If the consumption happens on the membrane, the supply does not have to cross the cell, and the limit disappears for that particular reaction.

The consequence is that the critical radius calculated is a conservative estimate for some functions and irrelevant for others.

## Second limit: the mixing {#mescolamento}

The model presupposes that transport happens by diffusion alone.

In real cells the cytoplasm moves, through cytoplasmic streaming, through the movement of molecular motors along the cytoskeleton, and through the simple stirring due to division.

Active transport along microtubules proceeds at one micrometre per second, while the diffusion of a protein covers one micrometre in eight milliseconds: at that scale diffusion wins.

The comparison evens out at around a hundred micrometres: diffusion takes eighty seconds, active transport a hundred. At a millimetre diffusion takes two hours and active transport seventeen minutes.

The distance at which it is worth changing to active transport is therefore around a hundred micrometres, and corresponds to the size of the largest cells that do without it.

## Third limit: the Reynolds number {#reynolds}

The model treats the medium as still, and for a cell this is almost always true for a reason that Edward Purcell explained in a lecture in 1976.

The Reynolds number compares the forces of inertia with the viscous ones:

$$\mathrm{Re} = \frac{\rho v L}{\mu} .$$

For a bacterium of one micrometre moving at thirty micrometres per second in water, it is $3\times10^{-5}$.

At such low Reynolds numbers inertia is absent: a bacterium that stops swimming comes to rest in 0.6 microseconds, after having covered 0.1 angstroms.

The consequence for our model is that a cell remains unable to mix the fluid around itself by moving to and fro, because at those scales such movement takes the fluid back to where it was. The supply stays diffusive, whatever the cell does.

The result strengthens the model instead of weakening it, and shows that its validity has a precise physical reason.

## Fourth limit: the thresholds are not sharp {#soglie}

The critical radius is defined as the size at which the concentration at the centre becomes zero.

A cell, however, stops working well before the concentration arrives at zero, because enzymes have a half-saturation concentration below which they slow down.

For cytochrome c oxidase, the terminal enzyme of respiration, the half-saturation constant for oxygen is about $10^{-7}$ moles per litre, that is, 0.05 per cent of the concentration in equilibrium with air.

The value is very low, so in this case the threshold is almost nil and the critical radius calculated is a good approximation.

For other substrates the constant is much higher, and the practical limit arrives earlier.

## Fifth limit: time {#tempo}

The model describes a steady state, and many biological situations are transient.

A cell that responds to a signal has to do so in useful time, and the diffusion time to cross it can be the constraint instead of the steady-state concentration.

The extreme case is that of neurons. An axon a metre long does not carry signals by diffusion, which would take years, and uses an electrical mechanism that covers that distance in ten milliseconds.

The solution does not increase the surface-to-volume ratio and changes the way of transmitting, which is a category of solutions that the geometric model does not contemplate.

## What remains of the model {#resta}

The register of scales closes with an assessment.

The geometric model correctly explains the order of magnitude of cell sizes and the strategies of giant cells. It goes wrong on precise predictions, for the five reasons listed, and it almost always goes wrong in the same direction: it predicts limits more stringent than the real ones, because it leaves out the mechanisms that biology has evolved to get round them.

Yusuf Demir states the rule the department uses: the model says where the problem is, and biology says how it has been solved.

## The boulder {#masso}

The module is held near the boulder of the plain, which Nikolai uses for a final observation.

The boulder is covered with mineral crusts that form a layer a few millimetres thick, and their thickness is uniform over the whole surface, including the parts facing downwards.

The uniformity rules out deposition by gravity and points to a process that happens at the contact between rock and atmosphere, limited by the transport through the layer already formed.

The thickness grows with the square root of the time, like the front in the gelatine cubes, and the same mathematics describes a mineral crust and a cell that is being supplied.

## Questions {#esercizi}

::: esercizio The consumption on the membrane [medio]
Why does the limit on size disappear for reactions that happen on the membrane?
>>> soluzione
Because the substrate arrives from outside and reacts at once, without crossing the cell. The critical radius concerns the reactions that happen in the volume.
:::

::: esercizio The break-even distance [avanzato]
At what distance is it worth changing from diffusion to active transport, with the $D$ of a protein and a speed of one micrometre per second?
>>> soluzione
At about a hundred micrometres: diffusion takes eighty seconds, active transport a hundred. Below that distance diffusion is quicker, above it active transport is, because the diffusion time grows with the square.
:::

::: esercizio The Reynolds number [avanzato]
Why can a bacterium not mix the fluid around itself?
>>> soluzione
Because at Reynolds numbers of the order of $10^{-5}$ inertia is absent and the motion is reversible: a movement to and fro takes the fluid back to where it was. The supply therefore stays diffusive.
:::

::: esercizio The direction of the error [medio]
In which direction does the geometric model go wrong, and why?
>>> soluzione
It predicts limits more stringent than the real ones, because it leaves out the mechanisms evolved to get round them: concentrated consumption, active transport, peculiar shapes, low enzyme thresholds.
:::
