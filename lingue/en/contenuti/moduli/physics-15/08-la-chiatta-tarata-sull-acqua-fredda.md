---
id: m08
titolo: The barge calibrated on cold water
sottotitolo: The wreck of a barge that sank in the thermal lake, designed with the density of cold water and loaded to the limit, becomes the study of an error about floating, the density of the fluid treated as a constant, and of the errors that resemble it
tipo: errore
livello: base
minuti: 30
luogo: sito:relitto
concetti: floating; immersed fraction; relative density; Archimedes' buoyant force; displaced volume
fonti: Book of the galaxy, chapter “Buoyancy and Archimedes”, paragraphs “Buoyant force and effective weight” and “Floating: the immersed fraction”; the story of the barge is invented
c-v1: 29000/1000
c-v2: 29000/968
c-v3: 29000/958
c-fb: 30-29000/1000
c-fc: 30-29000/968
c-mx: round(30*968*0.95/100)*100
c-vh: 8000/7850
c-we: (8000-968*8000/7850)/1000
c-vb: (8000-968*8000/7850)/968
---
## The wreck {#relitto}

On the shallow bottom of an inlet of the thermal lake, some hours from {{colonia}}, lies a service barge, with its sheet-metal hull covered in white mineral deposits. It was a square floating platform, used in the first years of the colony to carry pipes and tools between the shores of the lake. Amara Diallo, who was in charge of it at the time, takes Tamar Ben-David there and tells her why it sank.

## What happened {#accadde}

The barge had been designed on another planet, by a shipyard that built platforms for cold rivers. Its hull, up to the edge of the deck, had a volume of 30 cubic metres, and the load table, stuck up in the cabin, gave a maximum total mass of 29 tonnes, hull, load and people included. For months the barge worked without problems, with light loads.

One afternoon in the hot season, the team loaded the barge up to the limit of the table, with a coil of steel pipes for the new water intake. The barge set off lower in the water than usual, with its deck a few centimetres from the surface. Halfway across it went through the area in which an underwater spring discharges still hotter water into the lake. The edge of the deck dropped below the surface of the water, the waves washed over it, and in a few minutes the barge settled on the bottom. Nobody was hurt: the team climbed into the dinghy that the barge was towing and reached the shore.

## The shipyard’s reasoning {#ragionamento}

The shipyard had done a correct calculation, for its rivers. In cold water, at 1000 kg/m³, a barge of 29 tonnes displaces {{v1|1}} cubic metres, and leaves a margin of one cubic metre of hull above the water: enough to float with the deck a few centimetres from the surface, with a little swell as well. The load table had been written with that density, and nobody, at the colony, had ever recalculated it.

## The error {#errore}

Archimedes’ buoyant force is the weight of the displaced fluid, and the weight of a cubic metre of water depends on its density, which changes with the temperature. The water of the lake, at the planet’s average temperature, has a density of about 968 kg/m³; near the hot spring it drops to about 958. To bear 29 tonnes, the barge had to displace

$$V = \frac{m}{\rho} = \frac{29{,}000}{968} \approx {{v2|2}}\ \text{m}^3$$

in the water of the lake, and about {{v3|2}} cubic metres near the spring. The margin of one cubic metre, foreseen by the table, had been reduced to about {{fc|2}} cubic metres in the water of the lake, that is to a film of a few millimetres above the surface of the water for a hull of that area; near the spring it had become negative. The barge, loaded according to the rules, was asking hot water for a buoyant force that that water could not give.

The error is subtle because the difference in density is small, three per cent. But for a floating body loaded to the limit the safety margin is also a few percentage points, and a small variation in the density of the fluid is enough to use it up. After the accident the colony rewrote the table with the density of the lake water, and with a margin of five per cent: today the barges of the lake carry at most about {{mx|0}} kg, hull included, for a hull of thirty cubic metres.

## The recovery {#recupero}

The colony decided to recover the barge, and the calculation for the recovery was a second exercise in floating. The empty hull, of sheet steel, had a mass of about 8 tonnes; the steel, at 7850 kg/m³, occupied a volume of about {{vh|2}} cubic metres. Under water, then, the hull weighed as much as a mass of about {{we|1}} tonnes: the rest of its weight was supported by the buoyant force on the steel itself. The load of pipes was recovered separately.

To lift the hull, the colony’s divers tied to it lifting bags, envelopes of rubberised fabric that are filled with air under water. Every cubic metre of air in a bag displaces a cubic metre of water, and provides a buoyant force equal to the weight of about 968 kg; the weight of the air and of the fabric is negligible. About {{vb|1}} cubic metres of air were therefore needed to make the hull neutral, and a few more cubic metres for it to rise. Amara recalls that the divers inflated the bags slowly and one at a time, because a bag that comes away from the bottom rises faster and faster: on the way up, the pressure of the water falls, the air in the bag expands and the buoyant force grows. The equilibrium of a lifting bag, like that of a diver, is unstable, and a recovery has to be controlled with valves that let out the excess air.

## The forgotten lines {#linee}

Tamar recalls the load lines of ships on Earth, which carry different marks for salt water and for fresh water, for winter and for summer, for the northern seas and for tropical ones. Their history is precisely that of an error like this one: ships loaded in a sea port, in salty, dense water, that entered a freshwater estuary and sank lower than expected. A single line painted on the hull is sufficient only if all waters have the same density.

## Errors of the same family {#famiglia}

Amara lists for Tamar other errors from the same root, which she has seen made in many years of floating bodies and airships.

Thinking that an airship that flies well in the morning will fly in the same way in the afternoon. The hot afternoon air is less dense, and the buoyant force on an envelope of fixed volume decreases: an airship loaded to the limit at dawn may not manage to take off at midday.

Believing that a heavier body receives a greater buoyant force. The buoyant force depends on the immersed volume and on the density of the fluid, and the weight of the body makes no difference: a stone and a balloon of the same volume, both completely immersed, receive the same buoyant force.

Thinking that the buoyant force acts only on bodies that float. A sinking stone receives it too, and this is why under water it seems lighter.

In all these cases the error comes from a habit: considering the buoyant force a property of the body, while it is a property of the fluid that the body displaces.

## Check questions {#controllo}

::: esercizio The barge in salt water [base]
What volume would the same barge of 29 tonnes have to displace in a salty water of density 1100 kg/m³? Would it float higher or lower than in cold water?
>>> soluzione
$V = 29{,}000/1100 \approx 26.4$ m³: the barge would float higher, with about 3.6 m³ of hull above the water.
:::

::: esercizio The afternoon airship [medio]
An airship has an envelope of 8000 m³. If the density of the air drops by 3 per cent between dawn and the afternoon, by how much is the load that it can lift reduced, with the planet’s air at about 0.76 kg/m³ at dawn?
>>> soluzione
The buoyant force is reduced by 3 per cent of the total, that is by $0.03 \times 0.76 \times 8000 \approx 180$ kg of load: a large quantity compared with the margin of an airship loaded to the limit.
:::
