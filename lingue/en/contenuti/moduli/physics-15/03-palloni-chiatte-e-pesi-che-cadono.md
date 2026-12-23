---
id: m03
titolo: Balloons, barges and falling weights
sottotitolo: A field chapter at the outpost on the thermal lake, reached every week by a cargo airship, on floating in gases, on the stability of a floating body, with the centre of gravity, the centre of buoyancy and the metacentre, and on the effective weight that decides the velocity with which a body sinks
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:avamposto
concetti: aerostats; floating in gases; effective weight; terminal velocity of an immersed body; centre of gravity and centre of buoyancy; stability of floating; metacentre
fonti: Book of the galaxy, chapter “Buoyancy and Archimedes”, paragraphs “Buoyant force and effective weight”, “Balloons and air” and “Stability of a floating body”; P. Bouguer, Traité du navire (Paris, 1746), on the metacentre
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-rhe: pPa*0.004/(8.314*T)
c-rh2: pPa*0.002/(8.314*T)
c-lhe: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)-pPa*0.004/(8.314*T)
c-lh2: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)-pPa*0.002/(8.314*T)
c-lha: pPa*(co2*0.044+(1-co2)*0.028)/8.314*(1/T-1/393.15)
c-vhe: 5000/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)-pPa*0.004/(8.314*T))
c-ve: 5000/(1.225-0.169)
c-bm: 6^2/(12*1)
c-ml: 11340*pi/6*0.02^3
c-we: (11340*pi/6*0.02^3-968*pi/6*0.02^3)*g
c-vt: sqrt(2*(11340*pi/6*0.02^3-968*pi/6*0.02^3)*g/(0.47*968*pi*0.01^2))
c-vte: sqrt(2*(11340*pi/6*0.02^3-1000*pi/6*0.02^3)*9.81/(0.47*1000*pi*0.01^2))
---
## The Thursday airship {#dirigibile}

The outpost on the thermal lake is a group of blocks on piles on the shore of a lake of hot water, two days’ walk from {{colonia}} across a lava plateau. No road reaches it: every Thursday a cargo airship brings the supplies there, and carries back the samples of minerals that the outpost extracts from the bottom of the lake with a barge. Amara Diallo, who commands the airship, agrees to take Tamar Ben-David with her, on condition that during the flight she does the calculations for the buoyant force.

## Flying in hot air {#volare}

A balloon flies for the same reason for which a piece of wood floats: the volume of the balloon displaces a weight of air greater than the weight of the balloon. The buoyant force of the air on a volume $V$ is $\rho_\text{air} V g$; the weight of the gas that fills it is $\rho_\text{gas} V g$. The load that the gas can lift, envelope included, is the difference:

$$m_\text{max} = (\rho_\text{air} - \rho_\text{gas})\,V.$$

Gravity cancels again, and the load depends only on the difference in density between the air and the gas. On the planet the air is hot and thin, with a density of about {{ra|3}} kg/m³. Amara’s airship is inflated with helium, which at the same pressure and temperature has a density of about {{rhe|3}} kg/m³. Every cubic metre of helium therefore lifts about {{lhe|3}} kg. With hydrogen, density {{rh2|3}} kg/m³, it would lift {{lh2|3}} kg, only a little more.

On Earth, at sea level, a cubic metre of helium lifts more than one kilogram. On the planet the light air reduces the lifting capacity of every cubic metre by almost forty per cent, and to lift five tonnes of load and structure the airship needs about {{vhe|0}} cubic metres of helium, against the {{ve|0}} that would be enough on Earth.

Hot-air balloons are still less suited to the planet. A hot-air balloon flies by heating the air inside it: hot air, at the same pressure, is less dense than cold air. But on the planet the outside air is already at {{Tc|0}} degrees. Heating the inside to 120 degrees, the most that the fabric can bear, the difference in density is just {{lha|3}} kg per cubic metre, about a fifth of what is obtained on Earth with the same inside temperature and cool outside air. A hot-air balloon on the planet would have to be five times larger than one on Earth to carry the same load.

## The flying height {#quota}

A balloon rises as long as the buoyant force exceeds the weight, and the buoyant force decreases on the way up, because the air becomes thinner. A sounding balloon with an elastic envelope goes on swelling as it rises, because the outside pressure decreases, until the envelope bursts; an airship with a rigid envelope, like Amara’s, reaches an equilibrium height where the buoyant force, now reduced, equals the weight. To come down, Amara compresses part of the helium into tanks, reducing the volume of the gas and so the buoyant force; to go up, she releases it or drops water ballast.

## The barge on the lake {#chiatta}

At the outpost, Tamar boards the barge that dredges the bottom of the lake. It is a flat, wide hull, twelve metres long and six wide, with a crane on the deck. The head of the outpost explains to her that the barge would float with twice the load as well, and that its problem is stability: with the crane lifting a heavy load to one side, the barge could capsize.

A floating body is subject to two forces: the weight, applied at the centre of gravity $G$, and the buoyant force, applied at the centre of buoyancy $B$, the centroid of the displaced volume of water. At equilibrium the two forces are equal, opposite and on the same vertical line. For a completely immersed body, such as a submarine, the equilibrium is stable if the centre of gravity is below the centre of buoyancy: when the body is tilted, the two forces form a couple that rights it.

For a body floating at the surface the situation is more interesting. When the barge tilts, the shape of the immersed part changes: one side sinks, the other rises, and the centre of buoyancy shifts towards the immersed side. The new vertical line of the buoyant force crosses the axis of symmetry of the barge at a point, the metacentre $M$. If the metacentre is above the centre of gravity, the couple formed by weight and buoyant force rights the barge; if it is below, it overturns it. The distance between $G$ and $M$, the metacentric height, measures the stability.

For small tilts, the distance between the centre of buoyancy and the metacentre is $BM = I/V$, where $I$ is the second moment of area of the waterline section about the longitudinal axis and $V$ the immersed volume. For a box-shaped hull of width $b$ immersed for a stretch $d$, the calculation gives $BM = b^2/(12d)$: for the barge, 6 metres wide and immersed by one metre, about {{bm|1}} metres. A wide hull is very stable, because the width enters squared. The metacentre was introduced in the middle of the eighteenth century by the French hydrographer Pierre Bouguer in his treatise on ships, and calculating it is still today the first thing done for a new hull.

The crane raises the centre of gravity: a load lifted at the end of the arm acts, as far as stability is concerned, as if it were at the pulley block from which it hangs, and a swinging load shifts the centre of gravity sideways. For this reason the head of the outpost forbids lifting loads with the arm extended when the lake is rough.

Naval history knows many examples of ships that were too tall. The most famous is the Swedish galleon Vasa, launched with two decks of heavy guns: on 10 August 1628, as it had just come out into the harbour of Stockholm for its maiden voyage, a gust of wind tilted it, the water came in through the open gun ports and the ship sank after a few minutes of sailing. Its centre of gravity was too high, and its metacentric height too small. The wreck was recovered in 1961 and is today on display in a museum in Stockholm.

## The weight that sinks {#affonda}

The last lesson of the day concerns the sounding lead of the barge, a lead weight tied to a graduated line, used to measure the depth of the lake. Tamar wonders with what velocity it goes down. A body sinking in a fluid is pushed down by its weight, up by the buoyant force and by the resistance of the fluid, which grows with the velocity. The difference between weight and buoyant force is the effective weight,

$$W_\text{eff} = (m - \rho_f V)\,g,$$

and the body accelerates until the resistance equals it. From that moment it goes down at constant velocity, the terminal velocity. For a sphere that is large and fast enough, for which the resistance grows with the square of the velocity, the terminal velocity is

$$v_t = \sqrt{\frac{2\,W_\text{eff}}{C_D\,\rho_f\,A}},$$

where $A$ is the cross-section of the sphere and $C_D$, about 0.47, its drag coefficient. For a lead sphere 2 centimetres in diameter, with a mass of about {{ml|3}} kg, the effective weight in the water of the lake is about {{we|2}} N, and the terminal velocity about {{vt|1}} m/s. On Earth, in cold water, the same sphere would go down at about {{vte|1}} m/s: the planet’s greater gravity speeds up the fall, and hot water, being less dense, slows it a little less.

## Going up and down in water {#zavorra}

On the barge there is also a small underwater robot, which the outpost uses to inspect the bottom of the lake. To go down and come back up without consuming energy in its propellers, the robot does what the airship does in the air: it changes its own mean density. It has an elastic bag, on its outside, which a pump fills with oil taken from a rigid tank inside: when the outer bag is emptied, the volume of the robot decreases, the buoyant force falls and the robot sinks; when it swells, the robot rises again. Submarines use ballast tanks that are filled with water or emptied with compressed air; fish, a bladder full of gas.

Tamar recognises the same principle in a toy that she built at school: the Cartesian diver, a small phial turned upside down with an air bubble in it, which floats in a bottle full of water. When the bottle is squeezed, the pressure grows throughout the water, the bubble is compressed, the phial displaces less water and sinks; when the grip is released, the bubble expands and the phial rises again. The toy was described in the middle of the seventeenth century, in the same years in which Pascal was studying the pressure of the air, and it is an experiment in which Archimedes’ buoyant force and Pascal’s principle work together.

## Summary {#riassunto}

A balloon flies if the weight of the air that it displaces exceeds its own weight, and the load that it can lift depends on the difference between the density of the air and that of the gas, independently of gravity. On the planet the hot, light air reduces the lifting capacity of gas balloons and makes hot-air balloons almost useless. A floating body is stable if the metacentre is above the centre of gravity; the distance between the centre of buoyancy and the metacentre grows with the square of the width of the hull, and a high centre of gravity makes even a wide hull unstable. A sinking body reaches a terminal velocity that depends on the effective weight, the difference between weight and buoyant force, and on the resistance of the fluid.

## Check questions {#controllo}

::: esercizio The school balloon [base]
On the planet, how much load can a 10-litre helium balloon lift, envelope included?
>>> soluzione
$m = (\rho_\text{air} - \rho_\text{He})V \approx {{lhe|3}} \times 0.010 \approx 6.5$ grams.
:::

::: esercizio The narrower barge [medio]
If the barge were 3 metres wide instead of 6, with the same draught, what would be the distance between the centre of buoyancy and the metacentre?
>>> soluzione
$BM = b^2/(12d) = 9/12 = 0.75$ m, a quarter of the value for the wide barge: stability falls with the square of the width.
:::

::: esercizio The sphere that rises [avanzato]
A plastic sphere with a density of 500 kg/m³ is released at the bottom of the lake. In which direction does the effective weight act, and what happens?
>>> soluzione
The effective weight $(m - \rho_f V)g$ is negative, that is directed upwards, because the sphere is less dense than water: the sphere rises, accelerates up to a terminal velocity and goes on up to the surface, where it floats.
:::
