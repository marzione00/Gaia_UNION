---
id: m01
titolo: The weight of a fluid
sottotitolo: A field chapter on pressure, from the sand rackets of the harbour to Stevin’s law, with the pressure that grows on going down beneath the bar, the difference between absolute and gauge pressure and the communicating vessels that bring water to all the houses of the colony
tipo: capitolo
livello: base
minuti: 55
luogo: colonia
concetti: pressure; Stevin's law; absolute and gauge pressure; communicating vessels; atmospheric pressure; manometers and barometers
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraphs “Pressure as a quantity”, “Stevin’s law” and “Manometers and barometers”; S. Stevin, De Beghinselen des Waterwichts (Leiden, 1586)
c-pr: round(70*g/(2*0.25*0.60)/100)*100
c-pc: 70*g/0.002/1000
c-p10: 1020*g*10/1000
c-ab: (pPa+1020*g*10)/1e5
c-hd: pPa/(1020*g)
c-pt: 1020*9.81*10/1000
c-fw: round(1020*g*6*0.25/100)*100
c-fe: 1020*g*1*0.5e-4
c-pt3: (pPa+1020*g*30)/1e5
c-ht: 1000*g*12/1000
c-hp: 1000*g*20/1e5
---
## A walk on the bar {#barra}

The basin of {{colonia}} is closed towards the sea by a sandbar a few kilometres long, which the tides of the star, small on a planet without moons, barely cover and uncover. When Jonah Petrakis walks on it for the first time, with the respirator on his face and work boots on his feet, he sinks into the wet sand up to his ankles at every step. Haruto Mori, the harbour’s diver, who is with him, wears instead on his feet two wide rackets of woven wicker, and walks almost on the surface.

The difference between the two arises from the surface over which the weight is spread, since Haruto weighs more than Jonah. The same body that sinks with boots stays on top of the sand with the rackets, because sand gives way when the force that it receives on each square centimetre exceeds a certain limit, and the rackets divide the same force over a much larger surface.

It is the first observation from which the study of fluids begins. To describe how one body presses on another a quantity different from force is needed: the force per unit area, which is called [pressure](unit:physics-14#g-pressione).

## Pressure {#pressione}

If a force $F$ acts perpendicularly on a surface of area $A$ and is uniformly distributed, the pressure is

$$p = \frac{F}{A}.$$

In the International System pressure is measured in pascals, one newton per square metre. The pascal is a small unit: a sheet of paper resting on a table presses with about one pascal. For this reason its multiples are often used, the kilopascal and the bar, which is a hundred thousand pascals and is almost equal to the pressure of the air on Earth at sea level. In medicine and in meteorology older units survive, the millimetre of mercury and the atmosphere, linked to the instruments with which pressure was measured for the first time.

Jonah does the calculation for himself. With his rucksack he has a mass of 70 kg, and on the planet, where gravity is {{g|2}} m/s², his weight is about 610 newtons. On a single boot, with a sole of 25 by 12 centimetres, while he takes a step, he presses on the sand with about 20 kilopascals; standing still on two feet, the two soles share the weight equally. With Haruto’s rackets, 25 centimetres wide and 60 long, standing on both of them, he would press with about {{pr|0}} pascals, two kilopascals. With the studs of a pair of running shoes, which touch the sand over about twenty square centimetres in all, the pressure would rise to about {{pc|0}} kilopascals, and the studs would sink up to the sole.

Pressure explains why a sharp knife cuts and a blunt one crushes, why nails have a point and heavy lorries many wheels, why a needle goes through the skin with a very small force. In all these cases what counts is the ratio between force and surface.

A common error is to confuse pressure and force. The same force can produce very different pressures, and the same pressure can produce very different forces: the pressure of the air on a postage stamp and on a sail is the same, but the total force on the sail is thousands of times greater.

## Pressure in a fluid {#fluido}

In a solid, force is transmitted in a precise direction: Jonah’s weight pushes the sole downwards, and the sole the sand beneath it. In a fluid, a liquid or a gas, things go differently. A fluid at rest cannot bear forces that tend to make one layer slide over another, and so it presses on every surface with a force perpendicular to the surface itself, whatever its orientation. At a point of a fluid at rest the pressure has a single value, the same in all directions.

Haruto explains it with an image from his trade. When he goes down beneath the bar, the water presses on his chest, on his back, on his helmet and on the soles of his feet, from all sides, with the same intensity at each depth. If pressure pressed only from above, like the weight of a sack, a diver would be crushed towards the bottom; instead the water surrounds him and squeezes him.

## Stevin’s law {#stevino}

The deeper we go, the more the pressure grows. To understand by how much, it is useful to imagine a vertical column of water, of cross-section $A$ and height $h$, going from the surface down to a certain depth. The water of the column is still, and so the forces acting on it balance. Downwards there act the weight of the column and the force of the air on its upper face, $p_0 A$; upwards there acts the force of the water below on its lower face, $pA$. The sideways forces cancel in pairs. The weight of the column is $\rho A h g$, where $\rho$ is the density of the water. From the equilibrium:

$$pA = p_0 A + \rho g h A \quad\Rightarrow\quad p = p_0 + \rho g h.$$

It is [Stevin’s law](unit:physics-14#g-stevino), from the name of the Flemish engineer Simon Stevin, who derived it in a treatise on the equilibrium of liquids published in Leiden in 1586. The pressure at a depth $h$ is equal to the pressure at the surface plus the weight of a column of fluid of height $h$ with a base of one square metre.

The water of the harbour, which is brackish, has a density of about 1020 kg/m³. At a depth of ten metres the pressure of the water, by itself, is

$$\rho g h = 1020 \times {{g|2}} \times 10 \approx {{p10|1}}\ \text{kPa}.$$

On Earth, with a greater gravity, the same column of brackish water would press with about {{pt|0}} kPa; on the planet, at the same depth, the pressure grows more slowly, in the same proportion in which gravity is lower.

For Haruto, the important number is another: at what depth does the water add a pressure equal to that of the air? The answer is obtained by dividing the atmospheric pressure, {{pBar|2}} bar, by $\rho g$, and it is about {{hd|1}} metres. Every {{hd|1}} metres of descent, then, the pressure grows by one local atmosphere. At thirty metres, the greatest depth at which Haruto works with compressed air, the total pressure is about {{pt3|1}} bar.

Stevin’s law contains two surprises. The first: pressure depends only on the depth and on the density of the fluid, and the shape of the container makes no difference. In a lake, in a narrow well or in a funnel-shaped tank, ten metres below the surface the pressure is the same. The second: the total quantity of fluid is missing from the formula. A thin tube twenty metres tall, full of water, presses on its bottom with the same pressure as a lake twenty metres deep, about {{hp|2}} bar over that of the air.

## Absolute pressure and relative pressure {#relativa}

The pressure $p$ of Stevin’s law is the absolute pressure, measured starting from the vacuum. Many instruments, however, measure only the difference between the pressure of a fluid and that of the surrounding air: it is the gauge pressure, $p - p_\text{atm}$. The tyre gauge of the harbour, when it shows “two bar”, says that inside the tyre the pressure is two bar higher than outside; the absolute pressure, on the planet, is about {{pBar|1}} bar more.

The distinction counts in many situations. The forces on a wall depend on the difference in pressure between its two faces, and so on the gauge pressure: an underwater window of the harbour laboratory, at a depth of six metres, half a metre wide and half a metre tall, receives from the water a net force of about {{fw|0}} newtons, because on the other side there is air at atmospheric pressure, which is subtracted. The behaviour of gases, instead, depends on the absolute pressure: the air bubbles that Haruto breathes out at about {{hd|1}} metres, where the absolute pressure is twice that of the air, double in volume on rising to the surface, because the absolute pressure is halved.

The diver’s body feels the difference too. The eardrum separates the ear canal, full of water at the outside pressure, from the middle ear, full of air at the pressure with which Haruto dived. At a depth of just one metre the difference in pressure pushes on the eardrum, which measures about half a square centimetre, with a force of about {{fe|2}} newtons, enough to be uncomfortable. For this reason divers equalise, blowing with the nose closed to push air into the middle ear through a channel that connects it to the throat, and so restore the balance.

## Communicating vessels {#vasi}

From Stevin’s law follows a property that the colony uses every day. If two open containers, connected at the bottom by a tube, contain the same liquid at rest, the liquid settles at the same height in both, whatever their shape. If the heights were different, the pressure at the bottom of the fuller container would be greater, and the liquid would flow towards the other until the pressures were equal, and so the levels.

It is the principle of the colony’s aqueduct. The water of the river, once filtered, is pumped into a cistern on the hill above the harbour, and from there it runs down by gravity through the pipes that reach the houses. At every closed tap the water presses with a gauge pressure equal to $\rho g$ times the difference in height between the tap and the surface of the water in the cistern. Lieke Vermeulen, the harbour’s hydraulic engineer, calculated the height of the cistern so that in the highest houses the gauge pressure is at least one bar, enough for a shower, and so that in those near the harbour it does not exceed five bar, beyond which the seals of the taps would give way. With the planet’s gravity, every metre of difference in height adds about 0.087 bar.

The same principle explains the water level, a transparent tube full of water that the colony’s builders use to carry the same height from one wall to another, round corners as well; and it explains why artesian wells gush by themselves, when the layer of permeable rock that feeds them comes to the surface higher up, in the hills.

## The pressure of the air {#aria}

Air is a fluid too, and for air as well the idea of Stevin’s law holds: the pressure that the air exerts at the ground is the weight of the column of air above every square metre. On the planet this pressure is about {{pBar|2}} bar. Stevin’s law in its simple form does not apply to the whole height of the atmosphere, because air is compressible and becomes thinner and thinner on the way up; for differences in height of some tens of metres, however, the density of the air stays almost constant, and the difference in pressure is calculated as for a liquid.

The planet’s air is denser than the Earth’s, because it is made largely of carbon dioxide, a gas heavier than nitrogen and oxygen. A cubic metre of air weighs here almost one and a half times as much as a cubic metre of air on Earth, and the pressure of the air decreases a little faster on the way up. It is a difference that Jonah will measure with his water barometers, which on the planet are about twelve and a half metres tall: a column of water of that height weighs as much as the whole column of air above it.

## Summary {#riassunto}

Pressure is the force per unit area, measured in pascals. In a fluid at rest the pressure at a point is the same in all directions and acts perpendicularly on every surface. On going down in a liquid, the pressure grows according to Stevin’s law, $p = p_0 + \rho g h$, in proportion to the depth, to the density and to gravity, and independently of the shape of the container. Absolute pressure is measured from the vacuum, gauge pressure from atmospheric pressure. Communicating vessels bring a liquid to the same height, and gravity-fed aqueducts are based on this principle. The air presses on the ground with the weight of the column above it.

## Check questions {#controllo}

::: esercizio The pressure of a step [base]
A person of 60 kg rests half of their weight on a heel 1 cm² in area. What pressure do they exert on the floor, with the planet’s gravity?
>>> soluzione
The force is $30 \times {{g|2}} \approx 260$ N, and the pressure $260/10^{-4} = 2.6 \times 10^6$ Pa, about twenty-six bar.
:::

::: esercizio Ten metres below the bar [base]
Work out the absolute pressure at a depth of ten metres in the water of the harbour.
>>> soluzione
$p = p_0 + \rho g h \approx {{pBar|2}} + {{p10|1}}/100$ bar, that is about {{ab|2}} bar.
:::

::: esercizio The tube and the lake [medio]
A vertical tube one centimetre in diameter and a deep lake both have water 12 metres above a certain point. In which of the two is the pressure at that point greater?
>>> soluzione
In neither: pressure depends only on the depth and on the density, and is the same, about {{ht|0}} kPa over that of the air.
:::

::: esercizio The rising bubble [medio]
An air bubble breathed out at a depth of 25 metres rises to the surface. How many times does its volume increase, at constant temperature?
>>> soluzione
The volume is inversely proportional to the absolute pressure. At 25 m the pressure is about {{pBar|2}} bar plus $1020 \times {{g|2}} \times 25$ Pa, about three times that at the surface: the volume becomes about three times as great.
:::
