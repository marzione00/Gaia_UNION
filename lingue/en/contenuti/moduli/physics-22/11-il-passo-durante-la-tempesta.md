---
id: m11
titolo: The step during the storm
sottotitolo: A dialogue at the entrance to the mine between the technician who protects against discharges and the student, who wonders why during a thunderstorm it is wise to keep one’s feet together, and discovers with him the equipotential surfaces in the ground around the point struck by lightning, step voltage and the reason why a bird perched on a wire comes to no harm
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:miniera
concetti: equipotential surfaces; field as the gradient of the potential; potential and potential difference; potential of point charges; conductors in equilibrium and the power of points
fonti: Book of the galaxy, chapter “Electric potential and energy”, paragraphs “From the potential to the field” and “Work of the field and potential energy”; the dialogue is invented
---
## The scene {#scena}

At the entrance to the mine, where the trolley rails come out of the tunnel and run towards the container depots, a yellow sign shows a crouching figure with its feet together. Rodrigo Albornoz is fixing it to a post when Elisa Lombardi arrives in the colony’s rover. Outside, above the horizon of the plain, the first black towers of a storm are rising, and the miners who work in the open have just been ordered back into the hulls.

## The dialogue {#dialogo}

**Elisa.** What does that sign mean? If a bolt of lightning falls on me, feet together or apart makes little difference.

**Rodrigo.** For anyone struck directly, you are right. The sign is about people who are near the point struck, and there are many more of them. When lightning falls on the ground, its current spreads through the soil in all directions from the point of impact, like the water of a spring filtering into the sand.

**Elisa.** And someone a few metres away?

**Rodrigo.** Think of the ground as a conductor, a poor one but enormous. The current that crosses a conductor needs an electric field, and an electric field means that the potential changes from one point to another. At the point of impact the potential of the ground rises to extremely high values; moving away it falls, until it comes back to zero far off.

**Elisa.** Like the potential around a charge, which falls with distance.

**Rodrigo.** With the same form. If the soil is uniform, the current spreads over larger and larger hemispheres centred on the point of impact, and those hemispheres are equipotential surfaces. The potential at a distance $r$ is

$$V(r) = \frac{\rho I}{2\pi r},$$

where $I$ is the current and $\rho$ the resistivity of the ground, the quantity that says how much the ground opposes the current. It falls as $1/r$, like the potential of a point charge.

**Elisa.** But if the potential of the ground rises all together around me, I rise with it. Between my feet and my head there is no difference.

**Rodrigo.** Between one foot and the other, though, there is. Your feet rest on two different equipotential surfaces, at a distance equal to the length of your step. The potential difference between them is called step voltage, and it depends on how dense the equipotential surfaces are, that is on the strength of the field in the ground. Near the point of impact they are extremely dense.

**Elisa.** How dense?

**Rodrigo.** Let us do a sum. A bolt with thirty thousand amperes, damp ground with a resistivity of a hundred ohm metres, and you standing twenty metres away with your feet eighty centimetres apart. The potential difference between one foot and the other is

$$\Delta V = \frac{\rho I}{2\pi}\left(\frac{1}{20} - \frac{1}{20.8}\right) \approx 900\ \text{V}.$$

At ten metres it would be over three thousand volts, at forty a little more than two hundred. For a few tens of microseconds the current goes up one foot, crosses the legs and comes down the other.

**Elisa.** And if I keep my feet together, I put them on the same equipotential surface.

**Rodrigo.** Almost. The distance between the feet becomes a few centimetres, and the voltage falls in the same proportion. This is why the sign shows a crouching figure, low, with its feet together: low so as not to become the highest point of the plain itself, with its feet together to reduce the step voltage. Large animals, with their front and hind legs far apart, are the most exposed: on Earth whole herds are sometimes found killed by a single bolt of lightning that fell near them.

**Elisa.** Here the ground is dry basalt. Is that better or worse?

**Rodrigo.** Worse. Dry rock has a resistivity of thousands of ohm metres, and more, and the step voltage grows in proportion. The current then looks for the best conductors: the trolley rails, for example, which carry the potential of the point struck for hundreds of metres. Touching a rail during a storm means standing between the potential of the rail and that of the ground under your feet. That is touch voltage, the sister of step voltage.

**Elisa.** Is that why the rails are connected to those copper stakes every so often?

**Rodrigo.** Yes. By connecting the rails to the ground at many points, we keep them at the same potential as the ground around them. And in front of the entrances to the hulls we have buried a copper mesh under the gravel: a conducting surface that makes the area where people walk equipotential.

**Elisa.** One thing is still not very clear to me. Birds perch on high-voltage wires and come to no harm. There the voltage is tens of thousands of volts.

**Rodrigo.** Relative to the ground. The two feet of the bird are on the same wire, a few centimetres from each other, and the wire is an excellent conductor: along a few centimetres its potential changes by a fraction of a volt. The bird is all at the same potential as the wire, whether it is high or low, and no current passes through it. If it spread its wings until it touched a second wire, or a pylon connected to earth, it would connect two different potentials.

**Elisa.** So the bird on the wire and I with my feet together are doing the same thing.

**Rodrigo.** Exactly: you put yourselves on a single equipotential surface. The danger always comes from a potential difference between two points of the body.

## What remains {#bilancio}

The current of a lightning bolt that enters the ground spreads over equipotential surfaces that surround the point of impact, and the potential falls with distance like that of a point charge. Step voltage is the potential difference between the two feet, and it is large where the equipotential surfaces are dense, near the impact and on poorly conducting ground. Keeping the feet together reduces it; earthing long conductors and burying copper mesh makes the areas where people walk equipotential. A bird on a wire comes to no harm because its whole body is at the same potential.

## Check questions {#controllo}

::: esercizio Feet together [base]
Twenty metres from the point of impact, in the conditions of the dialogue, what step voltage would there be with the feet 10 cm apart instead of 80?
>>> soluzione
The voltage is roughly proportional to the distance between the feet: $900 \cdot 10/80 \approx 110$ V.
:::

::: esercizio Dry rock [base]
How does the step voltage change if the resistivity of the ground goes from 100 to 2000 ohm metres, for the same current and distance?
>>> soluzione
It grows in proportion to the resistivity, by a factor of twenty: from about 900 V to about 18,000 V.
:::

::: esercizio The cow and the man [medio]
Why is an animal with its legs 1.5 m apart more exposed than a person with feet 0.5 m apart, at the same distance from the impact?
>>> soluzione
Step voltage is roughly proportional to the distance between the points of support: for the animal it is three times as large, and what is more the current passes through the trunk, close to the heart.
:::
