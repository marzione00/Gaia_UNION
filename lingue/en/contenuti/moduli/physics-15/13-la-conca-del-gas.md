---
id: m13
titolo: The hollow of the gas
sottotitolo: A case study at the abandoned outpost at the bottom of a hollow, where on a windless night the carbon dioxide of a fumarole ran down the slope and filled the low buildings, with a comparison with a disaster on Earth and the rules that the colony adopted afterwards
tipo: caso
livello: applica
minuti: 40
luogo: sito:abbandonato
concetti: floating in gases; Archimedes' buoyant force; relative density; effective weight; floating
fonti: Book of the galaxy, chapter “Buoyancy and Archimedes”, paragraphs “Buoyant force and effective weight” and “Balloons and air”; G. W. Kling and others, “The 1986 Lake Nyos Gas Disaster in Cameroon, West Africa”, Science 236 (1987); the case of the outpost is invented
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-rc: pPa*0.044/(8.314*T)
c-gp: g*(pPa*0.044/(8.314*T)-pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))/(pPa*0.044/(8.314*T))
c-vg: sqrt(g*(pPa*0.044/(8.314*T)-pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))/(pPa*0.044/(8.314*T))*2)/2
c-vv: round(pi*100^2*3/1000)*1000
c-mv: pi*100^2*3*pPa*0.044/(8.314*T)/1000
---
## The case {#caso}

The Rimo outpost stands at the bottom of a hollow about two hundred metres wide, at the foot of the side of a volcano, half a day from {{colonia}}. It was built in the founding years, before the colony adopted the rule of the piles, and its buildings, a greenhouse, a store and two living blocks, rest directly on the ground, and the air intakes of the ventilation system are one metre from the ground. Today the outpost is abandoned. Amara Diallo lands there with the airship, with Tamar Ben-David, and shows her the register of the last night.

## What happened {#accadde}

The night was calm, without a breath of wind. On the slope above the hollow, a fumarole that usually emitted steam and little carbon dioxide increased its activity, as sometimes happens before a small eruption. The gas, denser than air, instead of dispersing upwards slid down the slope, following the gullies like an invisible stream, and collected in the hollow.

Shortly after midnight the sensors of the store recorded an increase in carbon dioxide in the outside air, and an hour later the sensors of the living blocks sounded the alarm: the air intakes, close to the ground, were drawing in gas. The six technicians of the outpost put on their respirators, went out, climbed the opposite slope of the hollow and called {{colonia}}. Nobody suffered serious harm; one technician, who had stopped to recover the instruments in the store, where the gas was most concentrated, was treated for a severe headache. In the morning, with the first wind, the gas dispersed. The colony decided to close the outpost and to adopt, for all buildings, the rule of the piles.

## Why the gas flows {#scorre}

Carbon dioxide, with a molar mass of 44 grams per mole, is heavier than the planet’s air, which has about 29. At the same pressure and temperature, its density is about {{rc|2}} kg/m³, against the {{ra|2}} of the air. A portion of carbon dioxide immersed in the air receives a buoyant force, the weight of the air that it displaces, smaller than its weight: it sinks, like a stone in water. On a calm night, the gas emitted by a fumarole therefore behaves like a liquid poured onto the slope: it goes down, follows the valleys, collects in the depressions.

The motion of a layer of heavy gas flowing along the ground beneath a lighter fluid is called a gravity current, and its velocity is estimated with the difference in density. The effective weight per unit mass of the gas immersed in the air is

$$g' = g\,\frac{\rho_\text{CO}_2 - \rho_\text{air}}{\rho_\text{CO}_2} \approx {{gp|1}}\ \text{m/s}^2,$$

a reduced gravity, and the front of a layer two metres tall advances at a velocity of the order of $\tfrac12\sqrt{g' h}$, about {{vg|1}} m/s: the pace of a person walking briskly. A thicker cloud of gas, on a steep slope, goes down faster.

To fill the hollow of Rimo to a height of three metres about {{vv|0}} cubic metres of gas are needed, about {{mv|0}} tonnes of carbon dioxide: a quantity that an active fumarole can emit in a few hours.

## A disaster on Earth {#nyos}

The case of Rimo has a much more serious precedent on Earth. On the night of 21 August 1986, in Cameroon, Lake Nyos, a volcanic lake more than two hundred metres deep, suddenly released a large quantity of carbon dioxide that had accumulated, dissolved, in its deep layers. The cloud of gas spilled over the rim of the crater and went down into the surrounding valleys, reaching villages kilometres away. About 1700 people died and thousands of head of cattle, almost all of them in their sleep. Two years earlier a similar, smaller event had occurred in another lake of the same region, Lake Monoun.

The study of the disaster showed that the gas, denser than air, had followed the valleys like a lava flow, and that the victims were above all in the low areas; those who lived higher up, on the slopes, had been saved. Since the 2000s vertical pipes have been installed in the lake that bring the deep water to the surface and allow it to release the gas little by little, before it accumulates again to the critical point.

## Measuring the layer {#strato}

The register of Rimo also contains the measurements of the sensors, and Tamar uses them to reconstruct the shape of the layer of gas. The store had three sensors, at 0.5, 1.5 and 3 metres from the ground. At two in the morning the lowest sensor showed a concentration of carbon dioxide of almost forty per cent, the middle one of fifteen, the highest a little more than the normal value for the air. The layer of heavy gas was a couple of metres thick, with a blurred boundary: the lower part rich in gas, the upper part mixed with air.

The blurred boundary tells a second story. In perfectly still air, the heavy gas would stay separate from the air above, and would mix only by molecular diffusion, which is extremely slow. But even on the calmest nights the air moves a little, and small vortices stir the layer at its boundary. In the morning, when the sun heats the ground and the wind rises, turbulence grows, mixes the gas with an ever greater quantity of air and dilutes it until it is harmless. Unlike a lake of water, which evaporates, the layer disperses by mixing, and its negative buoyancy, which kept it low down, is reduced as the gas is diluted in the air.

## The colony’s rules {#regole}

After the night of Rimo, the colony wrote a set of regulations. Tamar reads it with Amara, and recognises in every article a consequence of the physics of buoyancy in gases.

Buildings stand on piles a few metres tall, above the thickness that a layer of gas reaches on the calmest nights. The air intakes of the ventilation are high up, on the roof, where the heavy gas arrives last. No inhabited building is put up at the bottom of a hollow or in a gully below a fumarole. Cellars, underpasses and maintenance pits, where the gas accumulates first, have carbon dioxide sensors and forced ventilation. And the settlers learn, from the very first day, that in case of alarm they must go up, never down: the heavy gas is low down, like water.

Amara adds a practical detail from her trade. The airship avoids landing in a hollow during the hours of the night, because a balloon that descends into a layer of heavy gas receives a greater buoyant force, since it displaces a denser fluid, and the pilot who does not expect it ends up floating on the invisible lake, a few metres higher than intended.

## Check questions {#controllo}

::: esercizio The balloon in the hollow [base]
A balloon full of air, thrown into the hollow full of carbon dioxide, stops in mid-air. Why?
>>> soluzione
Because it floats on the surface of the layer of gas: the air of the balloon, lighter than carbon dioxide, receives from the layer a buoyant force greater than its own weight, and the balloon stops where the weight equals the buoyant force, at the boundary between the heavy gas and the air.
:::

::: esercizio Going up or going down [medio]
Why, in case of a carbon dioxide alarm, does the colony’s rule say to go up? Would the same rule hold for a leak of a gas lighter than air, such as hydrogen?
>>> soluzione
Carbon dioxide, denser than air, collects low down, and by going up we leave the layer. A gas lighter than air rises and collects beneath ceilings and high up: for hydrogen the rule would have to be reversed: it would be necessary to go down, and the sensors would have to be placed beneath the ceilings.
:::
