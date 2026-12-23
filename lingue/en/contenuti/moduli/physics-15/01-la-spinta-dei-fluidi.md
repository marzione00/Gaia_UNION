---
id: m01
titolo: The push of fluids
sottotitolo: A field chapter on Archimedes’ buoyant force, from the stone hung from a dynamometer in the colony’s cooling pool to the difference in pressure between the faces of an immersed cube, from apparent weight to the three fates of a body in a fluid, as far as the air, which also pushes, and the volcanic gas that flows into the hollows like water
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: Archimedes' buoyant force; displaced volume; origin of buoyancy from pressure; apparent weight; floating; floating in gases
fonti: Book of the galaxy, chapter “Buoyancy and Archimedes”, paragraphs “Buoyant force and effective weight”, “Where the buoyant force comes from” and “Floating: the immersed fraction”; Archimedes, On Floating Bodies, book one
c-ws: 2*g
c-vs: 2/2700*1e6
c-fs: 968*g*2/2700
c-as: 2*g-968*g*2/2700
c-dp: 968*g*0.1
c-fc: 968*g*0.1*0.01
c-pt: 968*g*1/1000
c-pb: 968*g*1.1/1000
c-wp: 70*g
c-ap: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*0.07*g
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-rc: pPa*0.044/(8.314*T)
c-fe: 968*9.81*2/2700
---
## A stone in the pool {#vasca}

Beneath the platform on piles where {{colonia}} stands there is a large pool of water, as wide as a playing field, which collects the cooling water of the geothermal power station. The water arrives there hot and stays hot, at the temperature of the planet’s air, {{Tc|0}} degrees, a few degrees from boiling: under the pressure of the local air, {{pBar|2}} bar, water boils at about 93 degrees. Tamar Ben-David carries out there her first experiment with the push of fluids, protected by the cooled suit, with a spring dynamometer, a thread and a basalt stone.

Hung from the dynamometer in air, the stone, which has a mass of 2 kg, pulls the spring with its weight, about {{ws|1}} newtons: the planet’s gravity, {{g|2}} m/s², is greater than the Earth’s. Then Tamar slowly lowers the stone into the water. While the stone is going in, the reading of the dynamometer falls; when the stone is completely immersed, the dynamometer shows about {{as|1}} newtons, and the reading stays the same if Tamar lowers it by another metre. The water pushes the stone upwards with a force of about {{fs|1}} newtons.

Tamar writes down three facts. The push appears when the stone enters the water and grows as long as it is going in; once the stone is completely immersed, the push stays the same at any depth; the stone, although it is pushed upwards, sinks all the same, because the push is smaller than its weight.

## Where the buoyant force comes from {#origine}

The buoyant force is a consequence of Stevin’s law: in a fluid the pressure grows with depth. An immersed body receives from the fluid pressure forces over its whole surface, perpendicular to each element of the surface; the forces on the lower part of the body, which is deeper, are stronger than those on the upper part, and their sum has an upward component.

To see it in the simplest case, Tamar imagines a cube of side $a$ immersed with its faces horizontal. On the side faces the pressure forces cancel in pairs: at the same depth, the pressures on opposite faces are equal and the forces opposite. On the upper face, at depth $h$, the water pushes downwards with the force $p(h)\,a^2$; on the lower face, at depth $h + a$, it pushes upwards with the force $p(h + a)\,a^2$. By Stevin’s law, $p(h+a) - p(h) = \rho g a$, and the resultant force, directed upwards, is

$$F_A = \rho g a \cdot a^2 = \rho g V.$$

For a cube of 10 centimetres in the water of the pool, the difference in pressure between the two faces is about {{dp|0}} pascals, and the buoyant force about {{fc|1}} newtons. The pressure on the two faces, at a depth of one metre, is about {{pt|1}} and {{pb|1}} kilopascals above that of the air; only their difference counts, which depends on the side of the cube and on the density of the water, and stays the same at any depth. The reasoning explains the second fact that Tamar wrote down.

The product $\rho V$ is the mass of the water that would occupy the volume of the cube, and $\rho g V$ its weight. We thus arrive at the statement attributed to [Archimedes](unit:physics-15#s-2-7-2): a body immersed in a fluid receives an upward push equal to the weight of the displaced fluid.

::: figura libro-cubo-immerso
{"w":520,"h":330,"items":[{"t":"rect","p":[40,60,440,255],"c":"muted","r":0},{"t":"line","p":[40,60,480,60],"c":"force2","w":2.2},{"t":"text","p":[470,50],"s":"free surface","c":"force2","size":12,"a":"end"},{"t":"rect","p":[200,120,120,120],"c":"body"},{"t":"arrow","p":[260,72,260,117],"c":"force","w":2.4,"s":"F","sub":"1","off":[22,-10]},{"t":"arrow","p":[260,305,260,243],"c":"force","w":3.4,"s":"F","sub":"2","off":[24,30]},{"t":"arrow","p":[150,180,197,180],"c":"muted","w":1.8},{"t":"arrow","p":[370,180,323,180],"c":"muted","w":1.8},{"t":"line","p":[100,120,198,120],"c":"muted","dash":true,"w":1},{"t":"line","p":[60,240,198,240],"c":"muted","dash":true,"w":1},{"t":"arrow","p":[110,62,110,118],"c":"ax","w":1.4,"head":7},{"t":"text","p":[96,96],"s":"h","c":"ax","size":15,"a":"end","i":true},{"t":"arrow","p":[70,62,70,238],"c":"ax","w":1.4,"head":7},{"t":"text","p":[56,160],"s":"h + L","c":"ax","size":14,"a":"end","i":true},{"t":"text","p":[260,186],"s":"L","c":"ax","size":15,"i":true}]}
---
Pressure forces on an immersed cube. The lateral forces cancel; the force $F_2$ on the lower face exceeds the force $F_1$ on the upper face by $\rho_f g L^3$, the weight of the fluid displaced.
:::

## The ghost water {#fantasma}

For a body of any shape the direct calculation of the pressure forces is difficult, but an elegant argument makes the result evident. We imagine taking away the stone and filling its place with water, a portion of water with the same shape as the stone. That portion of water is still, in equilibrium in the midst of the rest: the surrounding water supports it with an upward force exactly equal to its weight. But the surrounding water knows nothing of what is inside the cavity, and presses on the surface of the portion with the same pressures with which it would press on the stone. The buoyant force on the stone is therefore equal to the weight of the water whose place the stone has taken.

The argument shows that the buoyant force depends only on the immersed volume and on the density of the fluid. The material of the body makes no difference: a stone, a block of iron and a bottle of water of the same volume, completely immersed, receive the same push. The shape makes no difference: a flat body and a tapered one of the same volume receive the same push. For the buoyant force, only how much water the body displaces counts.

## Weight and apparent weight {#apparente}

The reading of the dynamometer with the stone immersed is the apparent weight of the stone, the difference between the weight and the buoyant force:

$$P_\text{app} = mg - \rho_f g V.$$

The volume of the stone is obtained from precisely this difference. The buoyant force measured by Tamar, {{fs|1}} newtons, divided by $\rho_f g$, gives a volume of about {{vs|0}} cubic centimetres; the mass, two kilograms, divided by the volume, gives the density of the basalt, about 2700 kg/m³. It is the method of the hydrostatic balance, with which the station’s volcanologist measures the density of every rock that she collects.

Apparent weight is a familiar sensation for anyone who goes into the water: a body in water seems lighter. Tamar notes that the phenomenon has the same relative strength on the planet and on Earth. On Earth the stone would weigh less, and the buoyant force too would be smaller, about {{fe|1}} newtons, because gravity enters both the weight and the buoyant force. The ratio between buoyant force and weight, equal to the ratio between the density of the fluid and that of the body, is independent of gravity.

## Three fates {#sorti}

The comparison between the weight of the body and the buoyant force that it would receive if it were completely immersed decides its fate, and depends only on the comparison between the densities. If the body is denser than the fluid, the greatest buoyant force is smaller than the weight, and the body sinks, like the stone. If it is less dense, the buoyant force exceeds the weight before the body is completely immersed, and the body floats, with a part out of the fluid. If the densities are equal, the body stays suspended wherever it is left, in equilibrium at any depth.

This last case is rare for rigid bodies, but frequent for living beings and for vehicles that adjust their own density: fish with their swim bladder, submarines with their ballast tanks, the station’s sounding balloons. For a body floating at the surface, the immersed part adjusts itself: the body sinks until the weight of the displaced water equals its weight.

The colony’s pool offers a detail that Tamar did not expect. Water at {{Tc|0}} degrees has a density of about 968 kg/m³, more than three per cent less than cold water. A body that would just float on cold water sinks in the hot pool; Tamar’s little boats, calibrated on the water of a cold tap, sit lower in the pool.

## Air pushes too {#aria}

The principle holds for all fluids, and so for air as well. Every body in the air receives a push equal to the weight of the displaced air. For a dense body it is a tiny correction: a person of 70 kg, with a volume of about 70 litres, weighs on the planet about {{wp|0}} newtons, and receives from the air, with a density of just {{ra|2}} kg/m³, a push of about {{ap|2}} newtons, less than a thousandth of the weight. Precision balances, however, take it into account, because the push of the air on a sample and on the reference weights is different if their volumes are different.

For light bodies the push of the air becomes decisive. A balloon inflated with a gas lighter than air rises, because the buoyant force exceeds the weight of the gas and of the envelope; the colony’s sounding balloons and cargo airships fly for the same reason for which a piece of wood floats.

## The gas that flows like water {#gas}

The principle also works the other way round. A gas denser than the surrounding air sinks in the air, like a stone in water, and collects low down. Carbon dioxide, with a molar mass of 44 grams per mole against about 29 for the planet’s air, has at ground temperature a density of about {{rc|2}} kg/m³, one and a half times that of the air. The fumaroles of the volcanoes emit large quantities of it, and on windless nights the gas flows down the slopes and collects in the hollows, like the water of a stream, forming invisible lakes in which an animal or a person without a respirator may suffocate. For this reason the houses of {{colonia}} stand on piles, a few metres above the ground, and the carbon dioxide sensors sound the alarm in cellars and underpasses.

## Summary {#riassunto}

A body immersed in a fluid receives an upward push equal to the weight of the displaced fluid, $F_A = \rho_f g V$. The buoyant force arises from the difference between the pressures on the lower and upper parts of the body, and depends only on the immersed volume and on the density of the fluid, independently of the material, of the shape and of the depth. The apparent weight of an immersed body is the difference between the weight and the buoyant force, and makes it possible to measure the volume and the density of an object. A body sinks, floats or stays suspended according to whether its density is greater than, less than or equal to that of the fluid, and the result does not depend on gravity. The principle holds for gases too: light bodies fly in the air, and dense gases flow and stagnate low down.

## Check questions {#controllo}

::: esercizio The block of iron and the bottle [base]
A block of iron and a bottle full of water have the same volume, one litre, and are completely immersed in the pool. Which receives the greater buoyant force?
>>> soluzione
The same: the buoyant force depends only on the immersed volume and on the density of the fluid, $968 \times {{g|2}} \times 10^{-3} \approx 11.3$ N for both.
:::

::: esercizio The apparent weight [base]
An object of 5 kg with a density of 2500 kg/m³ is hung from a dynamometer and immersed in the colony’s pool. What does the dynamometer show?
>>> soluzione
The volume is 2 litres, the buoyant force $968 \times {{g|2}} \times 0.002 \approx 23$ N, the weight $5 \times {{g|2}} \approx 59$ N: the dynamometer shows about 36 N.
:::

::: esercizio Gravity that cancels out [medio]
Why does a piece of wood float on water with the same immersed fraction on the planet and on Earth, although gravity is different?
>>> soluzione
At equilibrium the weight of the wood, $\rho_\text{wood} V g$, is equal to the buoyant force, $\rho_\text{water} V_\text{in} g$. Gravity appears on both sides and cancels: $V_\text{in}/V = \rho_\text{wood}/\rho_\text{water}$.
:::

::: esercizio The lake of gas [medio]
A hollow fills with carbon dioxide up to one metre from the bottom. Where does a balloon inflated with the planet’s air, dropped from above, come to rest?
>>> soluzione
On the surface of the lake of gas: the balloon, full of air, is less dense than carbon dioxide and floats on it, like a ball on water, if the weight of the envelope is small.
:::
