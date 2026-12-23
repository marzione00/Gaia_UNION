---
id: m08
titolo: The pipe that sank the barge
sottotitolo: The wreck of a tank barge, whose lid was torn off by a tall, thin filling pipe, becomes the study of an error in reasoning about pressure, the hydrostatic paradox, and of the errors that resemble it
tipo: errore
livello: base
minuti: 30
luogo: sito:relitto
concetti: Stevin's law; pressure; Pascal's principle; communicating vessels; absolute and gauge pressure
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraphs “Pressure as a quantity”, “Stevin’s law” and “Pascal and hydraulic machines”; the story of the barge is invented
c-pc: 1000*g*8/1e5
c-fc: 1000*g*8*18/1e6
c-mc: 1000*g*8*18/g/1000
c-mw: 1000*pi*0.025^2*8
c-pw: 1000*g*0.3/1e5
c-fw: 1000*g*0.3*18/1000
---
## The wreck {#relitto}

In the shallows to the east of {{colonia}}, visible at low tide, lies the hull of a tank barge, rusty and covered with algae. It was a floating steel tank, twelve metres long, with a rectangular reservoir closed by a flat lid six metres by three, used in the first years of the colony to carry fresh water from the mouth of the river to the boats anchored in the roadstead. Haruto Mori knows it well, because he recovered the engines from it, and one day he takes Jonah Petrakis there to tell him how it sank.

## What happened {#accadde}

To fill the barge faster, its captain had a thin vertical pipe fitted to the lid, five centimetres in diameter, which climbed to the rim of the cistern on the quay, eight metres higher up. The reservoir was filled from below, through a valve, and the pipe served to let the air out and to show when the barge was full. One day the valve was left open for longer than intended. The reservoir filled up to the lid, and the water began to climb in the pipe, until it reached the top, at the level of the cistern on the quay. A few seconds later, with a sharp crack, the lid came away from its welds along one side and lifted; the water came out, the sea came in, and the barge settled on the bottom.

## The captain’s reasoning {#ragionamento}

In the logbook, which Haruto recovered, the captain had written down a prediction before fitting the pipe. The pipe, when full, contained little water: a cylinder five centimetres in diameter and eight metres tall has a volume of about sixteen litres, and a weight of a little more than a hundred newtons. The captain had concluded that the full pipe would add a negligible load to the lid, the weight of a bucket of water.

## The error {#errore}

The captain had reasoned about the weight of the water in the pipe. But the water of the reservoir presses on the lid with a pressure, and pressure, by Stevin’s law, depends only on the difference in height between the lid and the free surface of the water, which was now at the top of the pipe. The quantity of water in the pipe makes no difference: a thin pipe and a lake eight metres deep produce, eight metres lower down, the same pressure.

Beneath the lid, then, the water was pressing with a gauge pressure of

$$\Delta p = \rho g h = 1000 \times {{g|2}} \times 8 \approx {{pc|2}}\ \text{bar},$$

and by Pascal’s principle this pressure acted on the whole inner surface of the lid, eighteen square metres. The upward force was about

$$F = \Delta p \, A \approx {{fc|2}}\ \text{MN},$$

equal to the weight, on the planet, of about {{mc|0}} tonnes. The welds of the lid, light because the lid only had to bear the sailors walking on it, gave way.

The phenomenon has a name, the hydrostatic paradox: a small quantity of liquid, arranged in a tall column, can exert on a wide surface a force much greater than its own weight. A tradition attributes to Blaise Pascal, around the middle of the seventeenth century, a spectacular demonstration of the same effect: a long, thin tube inserted into a barrel full of water, which a few glassfuls would have been enough to fill, splitting the barrel. Historians doubt that the experiment was carried out in just this way, but the physics is correct.

## Where the paradox lies {#paradosso}

Jonah objects that the energy must come from somewhere: how can a bucket of water lift tens of tonnes? Haruto answers him with the hydraulic machine. The pipe and the reservoir form a Pascal press, with a tiny piston, the section of the pipe, and an enormous piston, the lid. To raise the lid by one millimetre, the water in the pipe would have to go down by a stretch equal to the ratio between the two areas, about nine thousand times greater, that is by nine metres, more than the height of the pipe. The force is large, the displacement tiny, and the energy available is that of the bucket of water going down. It is enough, however, to tear a weld, which gives way after a displacement of a fraction of a millimetre.

If the pipe had been thirty centimetres tall, the pressure on the lid would have been just {{pw|2}} bar, with a force of about {{fw|0}} kilonewtons, which the welds would probably have borne.

## Errors of the same family {#famiglia}

Haruto tells Jonah of other errors from the same root, which he has met in his work.

Thinking that a dam has to be stronger if the lake behind it is larger. The force on the dam depends on the depth of the water against it and on the width of the dam; the extent of the lake makes no difference. A lake of a hundred kilometres and a pond of the same depth push on the same dam with the same force.

Believing that the pressure of water pushes only downwards, like weight. A porthole in the vertical wall of a tank receives a horizontal push, and a lid above the water, like that of the barge, an upward push.

Thinking that a diver, in a flooded cave that opens into a narrow shaft, is safe from high pressures because there is little water above. Pressure depends on the difference in height up to the free surface, through whatever path the liquid takes.

In all these cases the error is the same: confusing pressure, which depends on depth, with the weight of the liquid, which depends on quantity.

## Check questions {#controllo}

::: esercizio The funnel-shaped cistern [base]
Two cisterns have the same bottom of one square metre and are full of water up to the same height of two metres; one is a cylinder, the other widens upwards like a funnel. On which bottom does the water push harder?
>>> soluzione
The force on the bottom is the same, $\rho g h A$, because pressure and area are equal. The weight of the water contained is greater in the cistern that widens: the difference is supported by the sloping walls.
:::

::: esercizio The wider pipe [medio]
If the captain had used a pipe ten centimetres in diameter, still eight metres tall, would the force on the lid have changed?
>>> soluzione
Practically not: the pressure depends only on the height, and the force on the lid is the same, about {{fc|2}} MN. The only change, a very small one, is in the area of the lid on which the water presses, reduced by the hole of the pipe.
:::
