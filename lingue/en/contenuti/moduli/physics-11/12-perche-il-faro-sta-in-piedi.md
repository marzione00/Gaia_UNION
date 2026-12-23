---
id: m12
titolo: Why the lighthouse stands
sottotitolo: A dialogue at the top of an abandoned lighthouse between the structural engineer of the colony and a student, about tall, thin towers, about the wind, about the weight that keeps them still and about a rule of the ancient masons that concerns the middle third of the base
tipo: dialogo
livello: applica
minuti: 30
luogo: sito:faro
concetti: stability and toppling; centroid; equilibrium conditions of the rigid body; constraint reactions; torque of a force; arm and line of action
fonti: Book of the galaxy, chapter “Torques, levers and equilibrium”, paragraph “Centre of gravity and stability”; J. Heyman, The Stone Skeleton: Structural Engineering of Masonry Architecture (Cambridge University Press, 1995), on the middle-third rule; the dialogue is invented, and the dimensions of the lighthouse are rounded
c-q: 0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*45^2
c-fv: 0.7*q*100/1000
c-mv: fv*11/1000
c-wt: 900000*g/1000
c-ec: mv*1000/wt
c-me: (0.7*0.5*1.225*45^2*100/1000*11/1000)/(900*9.81/1000)
---
## The scene {#scena}

The lighthouse on the rocky point to the west of {{colonia}} was built by the first settlers with the basalt blocks of the cliff and put out when the harbour was equipped with radio beacons. It is a tower in the shape of a truncated cone twenty-five metres high, six wide at the base and three at the top, with a spiral staircase inside. Marta Kovač climbs it with Kofi Asante for an inspection: the colony wants to turn the lantern into a station for observing storms, and Marta has to decide whether the tower is up to it.

## The dialogue {#dialogo}

**Kofi.** From up here you can really feel the wind. A tower so tall and so narrow, how does it manage not to fall in a storm?

**Marta.** Let’s try the calculation, as for the pylon of the station. The wind pushes on the tower, and the push has a torque with respect to the base that tries to topple it. The weight of the tower has an opposite torque. Do you remember the numbers for the design wind?

**Kofi.** Forty-five metres per second, with the air of the planet: a dynamic pressure of about {{q|0}} pascals.

**Marta.** The tower presents to the wind an outline of about a hundred square metres, because it is twenty-five metres high and four wide on average. For a rounded cylinder the shape coefficient is lower than for a pylon, let’s say 0.7. The total push is about {{fv|0}} kilonewtons.

**Kofi.** Applied at half the height?

**Marta.** A little lower down, because the tower is wider at the base: the centre of the outline is at about eleven metres. The torque of the wind is about {{mv|1}} meganewton metres. Now the weight. The walls are of solid basalt, a metre and a half thick at the base, and the tower has a mass of about nine hundred tonnes: a weight of about {{wt|0}} kilonewtons.

**Kofi.** The lever arm of the weight is half the base, three metres. The stabilising torque exceeds that of the wind many times over. The tower is safe.

**Marta.** Against toppling, yes, with an enormous margin. But for a stone tower there is a stricter condition, which the ancient masons already knew. Stone and mortar resist compression extremely well and tension hardly at all. If the tower begins to tilt, even before it topples, the windward side of the base lifts, the joint between the blocks opens, and the tower cracks.

**Kofi.** When does that happen?

**Marta.** Think of the resultant of the forces on the base: the vertical weight plus the horizontal push of the wind. Without wind it passes through the centre of the base, and the base is compressed uniformly. With the wind its line shifts to leeward. As long as the resultant crosses the base in its central part, the whole base stays compressed, more on one side and less on the other. If it leaves that zone, a part of the base goes into tension.

**Kofi.** And how large is that central zone?

**Marta.** For a rectangular base, it is the middle third: the resultant must fall no more than a sixth of the width from the centre. Builders call it the middle-third rule. For a solid circular base the zone is a little smaller, a circle with a radius of an eighth of the diameter; for a ring of wall, like the base of this tower, it is a little larger. Six metres divided by eight makes seventy-five centimetres.

**Kofi.** And by how much does the resultant shift with the wind?

**Marta.** The shift is the ratio between the torque of the wind and the weight: about {{ec|2}} metres. A little more than twenty centimetres, well inside the central zone. The whole base stays compressed, even in the design storm. Whoever built the lighthouse made use of the weight of the stone to keep it standing.

**Kofi.** On Earth would the same lighthouse have an even greater margin?

**Marta.** Yes: less dense air, so a smaller torque of the wind, and higher gravity, so more weight. The shift of the resultant would be about {{me|2}} metres. Here, as always, the planet plays against us twice. But for a massive tower the margin stays ample.

**Kofi.** Then what worries you?

**Marta.** The part at the top. The lantern, of steel and glass, weighs little and catches a lot of wind: for it the ratio between the torque of the wind and the weight is much worse than that of the tower. Look at the bolts that fix it to the crown: two are broken. The lantern will have to be anchored with guys, or replaced with a lower structure.

**Kofi.** And if the colony wanted to raise the tower by another five metres, to see further?

**Marta.** The torque of the wind would grow faster than the weight, because exposed area would be added exactly where the lever arm is longest, and the new blocks, higher up, would weigh on the base without widening it. The shift of the resultant would increase. Before raising a tower you do the calculation again, and you often discover that it is best to widen the base.

## What remains of the dialogue {#resta}

In Kofi’s notebook the inspection is summed up in three observations. Against toppling, a massive tower is protected by its weight, and the margin is measured by comparing the torque of the wind with that of the weight with respect to the edge of the base. For a stone structure, which does not resist tension, the stricter condition is that the resultant of weight and wind should cross the base in its central zone, the middle third for a rectangular base. The light, exposed parts, like a lantern, are the most vulnerable, because their weight is small compared with the push that they receive.

## The masons’ rule {#muratori}

The middle-third rule was formulated in the nineteenth century, but the builders of towers, arches and walls had been applying it in practical form since long before: their proportions, handed down from workshop to workshop, kept the resultants well inside the bases. The lighthouse of the colony, with a base almost a quarter as wide as its height, respects proportions similar to those of stone lighthouses on Earth. Marta observes that it is a lucky case: the first settlers built it by copying a design from Earth, without correcting it for the denser air, and the margin of the tower was enough to cover the difference.

## Check questions {#controllo}

::: esercizio The middle third [base]
A stone wall has a base 1.2 m wide. How far from the centre can the resultant of the forces on the base shift without a part of the base going into tension?
>>> soluzione
By a sixth of the width, that is 20 cm, on one side or on the other.
:::

::: esercizio The wall in the wind [medio]
A stone wall 3 m high, 1.2 m wide at the base, with a weight of 50 kN per metre of length, receives from the wind a push of 4 kN per metre, applied at half its height. Does the resultant stay in the middle third?
>>> soluzione
The torque of the wind is $4 \times 1.5 = 6$ kN·m per metre; the shift of the resultant is $6/50 = 0.12$ m, less than the 20 cm of the middle third. The whole base stays compressed.
:::
