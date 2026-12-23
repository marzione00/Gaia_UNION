---
id: m02
titolo: An ocean of air
sottotitolo: A field chapter on atmospheric pressure and on the instruments that measure it, from Torricelli’s barometer almost a metre tall to the U-tube manometer, from the pressure that falls on the way up to Pascal’s principle, which lifts the harbour’s vehicles with a few tens of newtons
tipo: capitolo
livello: applica
minuti: 55
luogo: sito:stazione
concetti: atmospheric pressure; manometers and barometers; Stevin's law; absolute and gauge pressure; Pascal's principle; hydraulic machines
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraphs “Manometers and barometers” and “Pascal and hydraulic machines”; G. Galilei, Discorsi e dimostrazioni matematiche intorno a due nuove scienze (Leiden, 1638), first day; B. Pascal, Traités de l’équilibre des liqueurs et de la pesanteur de la masse de l’air (Paris, 1663)
c-hg: pPa/(13534*g)*1000
c-hw: pPa/(1000*g)
c-ra: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-H: 8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000
c-p1k: pBar*exp(-1/(8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000))
c-p5k: pBar*exp(-5/(8.314*T/((co2*0.044+(1-co2)*0.028)*g)/1000))
c-d30: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*g*30
c-u15: 1000*g*0.15
c-fc: 1400*g
c-f1: 1400*g*4/600
c-st: 180*600/4/100
c-fa: round(pPa/100)*100
---
## The station on the hill {#stazione}

The weather station of {{colonia}} stands on a hill to the west of the harbour, high enough to see disturbances arriving from the sea. It is a building grown like the others from local biomass, with pale walls and a flat roof on which anemometers and weathervanes turn. Inside, in a tall, narrow shaft that runs through two floors, there is an instrument that visitors always look at in amazement: a vertical glass tube, more than twelve metres tall, full of coloured water, with its top closed and its base immersed in a basin. Jonah Petrakis built it with the station’s meteorologist for the school festival, and since then the station has used it as a barometer.

The water in the tube stops at about {{hw|2}} metres above the level of the basin. Above the water there is a small, almost empty space, occupied only by the vapour of the water itself. What holds up that column of water, which weighs hundreds of kilograms, is the planet’s air, which presses on the surface of the basin.

## The weight of the air {#peso}

For centuries it was thought that air had no weight, or that nature had a “horror of the vacuum” that made liquids rise in pumps. The well diggers of Florence knew, however, that their suction pumps could not raise water beyond a certain height, about ten and a half metres, and Galileo Galilei reported the fact in his Discourses of 1638, without managing to explain it completely.

The explanation came a few years later from a pupil of his, Evangelista Torricelli. On his instructions, the young Vincenzo Viviani filled with mercury a glass tube about a metre long, closed at one end, turned it upside down in a small basin of mercury and saw the column descend until it stopped at about 76 centimetres above the basin, leaving an empty space at the top. In a letter of 1644 Torricelli concluded that the column is supported by the pressure of the air on the basin, and that we live, as he wrote, at the bottom of a sea of air. Mercury, almost fourteen times denser than water, rises fourteen times less; the well diggers’ suction pump stops when the column of water that it raises weighs as much as the column of air that pushes it.

[Torricelli’s barometer](unit:physics-14#g-manometri) translates pressure into a height. At equilibrium, the pressure at the base of the column of liquid, due to its weight, is equal to the pressure of the air on the basin:

$$p_\text{atm} = \rho g h.$$

On the planet, with a pressure of {{pBar|3}} bar and a gravity of {{g|2}} m/s², a column of mercury stops at about {{hg|0}} millimetres, almost a metre; a column of water at about {{hw|1}} metres. The lower gravity makes the columns rise higher than on Earth, because the liquid weighs less; the slightly higher pressure adds the rest. For this reason the station’s water barometer is taller than the one that Otto von Guericke built in the seventeenth century on the front of his house in Magdeburg, a column of water of about ten metres.

The station uses the water barometer mainly as a demonstration. For ordinary measurements it uses aneroid barometers, thin metal boxes emptied of air, whose walls are slightly deformed when the outside pressure changes, and an electronic sensor, a silicon membrane that bends under pressure.

## How hard the air presses {#quanto}

The pressure of the air seems a detail until the calculations are done. On every square metre of ground the planet’s air presses with a force of about {{fa|0}} newtons, the weight of more than twelve tonnes. On the palm of a hand, about ten centimetres by ten, it presses with about a thousand newtons. It goes unnoticed because pressure acts from all sides, on the palm and on the back of the hand, outside and inside the body, where the fluids and the gases are at the same pressure.

When the balance is broken, the force can be seen. An empty can, heated with a little water inside until the steam has driven out the air and then suddenly turned upside down in cold water, is crumpled in an instant: the steam condenses, the inside pressure collapses and the outside pressure crushes the walls. The pressurised domes of the colonies on airless planets have to withstand the opposite force, that of the inside air pushing towards the vacuum.

## The pressure that falls on the way up {#quota}

The higher we climb, the less air remains above us, and the pressure decreases. For small differences in height Stevin’s law holds for air too: with a density of about {{ra|2}} kg/m³, climbing thirty metres makes the pressure decrease by about $\rho g h \approx {{d30|0}}$ pascals, less than half a per cent. It is a small variation, but a good barometer measures it; Jonah sees it on going down from the hill of the station to the quay.

For large differences in height, however, the density of the air changes: the air higher up, less compressed, is thinner. If the temperature stays constant, the density is proportional to the pressure, and every climb of a fixed stretch makes the pressure decrease by the same fraction. The result is an exponential trend,

$$p(z) = p_0\, e^{-z/H}, \qquad H = \frac{RT}{Mg},$$

where $M$ is the molar mass of the air and $H$ is called the scale height. On Earth $H$ is about eight kilometres. On the planet, where the air, made largely of carbon dioxide, has a greater molar mass, the scale height is about {{H|1}} km, in spite of the lower gravity. At a height of a thousand metres the pressure is about {{p1k|2}} bar, at five thousand about {{p5k|2}} bar. In reality the temperature decreases on the way up, and the numbers change a little; the order of magnitude remains.

This property makes the barometer an altimeter: hikers and the pilots of the colony’s drones read their height from the pressure. But pressure also changes with the weather, and a barometric altimeter has to be corrected every day with the value measured at a known height, like that of the station.

## Pressure and the weather {#tempo}

The main task of the station is to follow the variations in pressure at sea level, which announce the weather. The air masses arriving from the sea have different weights: an area of high pressure, with air slowly descending from above, usually brings stable, clear weather; an area of low pressure, with air that rises, cools and condenses, brings clouds and rain. The differences are a few tens of hectopascals, a few hundredths of the total pressure, and a rapid decrease, of a few hectopascals in a few hours, is the signal of an approaching disturbance. The harbour’s sailors and the village’s fisherwomen look at the station’s barometer before going out with the boats.

## Manometers {#manometri}

A barometer measures the absolute pressure of the air; a manometer measures the pressure of a fluid in a container, almost always with respect to that of the air. The simplest is a U-tube, partly filled with water: one arm is connected to the container, the other is open. If the pressure in the container exceeds that of the air, the water goes down in the connected arm and up in the open one, and the difference in level $h$ between the two surfaces measures the gauge pressure, $\Delta p = \rho g h$. Lieke Vermeulen uses a U-tube manometer to check the gas pipes of the biomass power station: a difference in level of 15 centimetres of water corresponds to an overpressure of about {{u15|0}} pascals.

For large pressures a U-tube would be too tall, and mechanical manometers are used, such as the Bourdon gauge, a curved, flattened metal tube that tends to straighten when the inside pressure grows, moving a pointer. It is the instrument on the dial of the harbour’s compressors and of the divers’ cylinders.

::: figura libro-manometro
{"w":520,"h":310,"items":[{"t":"rect","p":[30,30,110,70],"c":"muted","s":"gas"},{"t":"poly","pts":[[140,65],[170,65],[170,40]],"c":"ax","w":2},{"t":"rect","p":[150,160,40,95],"c":"force2","r":0},{"t":"rect","p":[290,105,40,150],"c":"force2","r":0},{"t":"rect","p":[150,225,180,40],"c":"force2","r":0},{"t":"poly","pts":[[150,40],[150,265],[160,280],[320,280],[330,265],[330,30]],"c":"ax","w":2.4},{"t":"poly","pts":[[190,40],[190,225],[290,225],[290,30]],"c":"ax","w":2.4},{"t":"arrow","p":[310,8,310,95],"c":"muted","w":1.6,"s":"p","sub":"0","off":[18,-60]},{"t":"line","p":[190,160,420,160],"c":"muted","dash":true,"w":1.2},{"t":"line","p":[330,105,420,105],"c":"muted","dash":true,"w":1.2},{"t":"arrow","p":[405,160,405,108],"c":"accent","w":1.8,"head":8},{"t":"arrow","p":[405,108,405,157],"c":"accent","w":1.8,"head":8},{"t":"text","p":[418,138],"s":"Δh","c":"accent","size":15,"a":"start","i":true},{"t":"text","p":[85,125],"s":"gas pressure","c":"muted","size":12}]}
---
U-tube manometer: the liquid rises in the open branch until the difference in height $\Delta h$ balances the difference between the pressure of the gas and the atmospheric one, $p_\mathrm{gas}-p_0=\rho_\ell g\,\Delta h$.
:::

## Pascal’s principle {#pascal}

Blaise Pascal, who in the same years as Torricelli studied the vacuum and the weight of the air, described a second property of fluids at rest: a variation in pressure applied at a point of an enclosed fluid is transmitted unchanged to every point of the fluid and to the walls of the container. If the piston of a syringe full of water is pushed, the pressure increases by the same amount near the piston, at the needle and in every drop in between. It is [Pascal’s principle](unit:physics-14#g-pascal).

The principle can be understood with Stevin’s law. In a fluid at rest the pressure at a point is the pressure at the surface plus the weight of the column above. If the pressure at the surface increases, it increases by the same amount at all points, because the column has stayed the same.

## Hydraulic machines {#macchine}

Pascal’s principle makes it possible to multiply a force. Two cylinders full of oil are taken, connected by a tube, with two pistons of different areas, $A_1$ small and $A_2$ large. A force $F_1$ on the small piston produces an increase in pressure $F_1/A_1$, which is transmitted to the large piston and exerts on it a force

$$F_2 = F_1 \frac{A_2}{A_1}.$$

It is the hydraulic press, patented in England by Joseph Bramah in 1795, and the principle of car lifts, of car brakes, of jacks and of the arms of cranes. In the harbour, the workshop’s lift raises an off-road vehicle of 1400 kg, which on the planet weighs about {{fc|0}} newtons, with a piston of 600 square centimetres. A hand pump with a piston of 4 square centimetres has to push with about {{f1|0}} newtons, the force with which a shopping bag is lifted.

The hydraulic machine multiplies force, but not energy. Oil is almost incompressible, and the volume that leaves the small cylinder enters the large one: if the large piston rises by a stretch $d_2$, the small one has to go down by $d_1 = d_2 A_2/A_1$. To raise the vehicle by 1.80 metres, the piston of the pump has to travel about {{st|0}} metres in all, divided into more than a thousand strokes of twenty centimetres, and the work done on the pump, $F_1 d_1$, is equal to the work done on the vehicle, $F_2 d_2$. Like the lever, the hydraulic press exchanges force for displacement.

The colony’s brakes show a further advantage of fluids: pressure is transmitted along a flexible tube, round corners as well and to all four wheels together. But a hydraulic brake has an enemy: air. An air bubble in the circuit is compressible, and when the driver presses the pedal the bubble is squashed instead of transmitting the pressure; the pedal sinks and the brake responds badly. For this reason workshops “bleed” brakes, letting the air out of the circuit.

## Summary {#riassunto}

The air presses on the ground with the weight of the column above it, and its pressure supports in Torricelli’s barometer a column of mercury that, on the planet, is almost a metre tall, or a column of water of more than twelve metres. Pressure decreases on the way up, at first according to Stevin’s law and over large differences in height exponentially, with a scale height that depends on the temperature, on the molar mass of the air and on gravity. Variations in pressure at sea level announce the weather. Manometers measure the gauge pressure of fluids. Pascal’s principle states that a variation in pressure is transmitted unchanged throughout the fluid, and hydraulic machines use it to multiply forces, at the expense of displacements.

## Check questions {#controllo}

::: esercizio The oil barometer [base]
How tall would a barometer filled with oil of density 900 kg/m³ be on the planet?
>>> soluzione
$h = p/(\rho g) = {{pBar|3}} \times 10^5/(900 \times {{g|2}})$, about 14 metres.
:::

::: esercizio The suction pump [medio]
Why on the planet can a suction pump placed at the top of a well raise water higher than on Earth? Up to what height, at most?
>>> soluzione
The pump lowers the pressure at the top of the tube, and the air pushes the water from below. At most the water rises until its column weighs as much as the column of air, $h = p/(\rho g) \approx {{hw|1}}$ m; on the planet the limit is higher because water weighs less and the air presses a little more. The real limit is a little lower, because in the low-pressure tube the water begins to boil.
:::

::: esercizio The jack [medio]
A hydraulic jack has pistons of 2 cm² and 100 cm². With what force is it necessary to push to lift 500 kg on the planet, and by how much does the small piston go down if the large one rises by 2 cm?
>>> soluzione
$F_1 = 500 \times {{g|2}} \times 2/100 \approx 87$ N. The small piston goes down by $2 \times 100/2 = 100$ cm.
:::

::: esercizio The scale height [avanzato]
Why is the scale height of the atmosphere on the planet smaller than the Earth’s, although gravity is lower and the average temperature a little higher?
>>> soluzione
$H = RT/(Mg)$. The lower gravity and the higher temperature increase $H$, but the molar mass of the air, two thirds of which is carbon dioxide, is about one and a third times that of the Earth’s air, and this effect prevails.
:::
