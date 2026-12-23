---
id: m06
titolo: The flooded mine
sottotitolo: Order-of-magnitude estimates after the flood of the river, which has filled the galleries of a mine with water: how much water there is, why a pump at the surface is not enough, what pressure a submersible pump has to overcome, how much energy and how much time are needed to empty everything and how hard the water pushes on the watertight door
tipo: stima
livello: applica
minuti: 40
luogo: sito:miniera
concetti: Stevin's law; absolute and gauge pressure; manometers and barometers; atmospheric pressure; viscosity; limits of the ideal fluid
fonti: Book of the galaxy, chapter “Fluids and pressure”, paragraphs “Stevin’s law” and “Manometers and barometers”; the dimensions of the mine are invented, chosen for the exercise
c-hs: (pPa-3000)/(1000*g)
c-pp: 1000*g*60/1e5
c-en: 1000*20000*g*45/3.6e9
c-ee: 1000*20000*g*45/3.6e9/0.6
c-tt: 1000*20000*g*45/3.6e9/0.6*1000/60
c-ef: 1000*20000*9.81*45/3.6e9/0.6
c-fp: 1000*g*48*4/1e6
c-mt: 1000*g*48*4/g/1000
---
## After the flood {#piena}

After three days of rain on the hills, the river burst its banks upstream of the mine, to the north of {{colonia}}, and the water entered the main shaft, filling the deepest galleries. Nobody was hurt: the teams had been called back to the surface when the level of the river began to rise. But the mine is at a standstill, and the director asks Lieke Vermeulen how long it will take to empty it.

Lieke answers that before ordering the pumps she wants to make a few estimates with Jonah Petrakis, who follows her as an apprentice. For now orders of magnitude are enough, which say whether the job requires hours, days or months.

## How much water {#quanta}

The mine has a vertical shaft 60 metres deep, from which three levels of galleries start, at 20, 40 and 60 metres. From the maps, Lieke estimates the volume of the flooded galleries at about 20,000 cubic metres: kilometres of tunnels three metres wide and two and a half tall, plus the working chambers. In the shaft the water has risen to about ten metres from the entrance, and has flooded all three levels. In all, about twenty million litres, twenty million kilograms.

## The pump that is not enough {#aspirazione}

Jonah proposes the simplest solution: a large pump at the surface, with a pipe that goes down to the bottom of the shaft. Lieke asks him to calculate from what depth a pump of this kind can draw up water.

A suction pump, in spite of its name, does no more than lower the pressure in the pipe, and the pressure of the air on the surface of the water pushes the water up the pipe. Even with a perfect vacuum in the pipe, the water rises until its column weighs as much as the column of air, that is up to the height of a water barometer. We must then take into account that at low pressure water boils even at room temperature, and its vapour pressure, about 3 kilopascals at the temperature of the mine, has to be subtracted. The theoretical limit is therefore about

$$h_\text{max} = \frac{p_\text{atm} - p_\text{vap}}{\rho g} \approx {{hs|1}}\ \text{m},$$

more than would be obtained on Earth, but much less than the 60 metres of the shaft. In practice, with the losses in the pipe and the vapour bubbles that form in the pump, suction pumps work well only up to seven or eight metres.

The solution is the opposite: a submersible pump, lowered to the bottom of the shaft, which pushes the water upwards. A pump that pushes does not have the limit of atmospheric pressure, because it can produce all the pressure that is needed.

## The pressure of the submersible pump {#pressione}

How much pressure is needed? The delivery pipe, full of water from the bottom to the surface, contains a column of 60 metres, and at the base the pump has to overcome its gauge pressure:

$$\Delta p = \rho g H = 1000 \times {{g|2}} \times 60 \approx {{pp|1}}\ \text{bar}.$$

To this static pressure are added the losses due to friction in the pipe, which depend on the velocity of the water and so on the flow rate: for a pipe of 15 centimetres and a flow rate of some tens of litres per second, the losses in a pipe of 60 metres are a few tenths of a bar. Lieke chooses pumps able to supply six bar, with a margin.

## The energy {#energia}

To empty the mine twenty million kilograms of water have to be raised, each from a different depth: the water at the bottom from 60 metres, that of the upper level from 20. Lieke estimates an average difference in height of about 45 metres, because most of the flooded galleries are in the deepest levels. The potential energy to be supplied is

$$E = mgh \approx 2 \times 10^7 \times {{g|2}} \times 45\ \text{J},$$

about {{en|2}} megawatt-hours. Submersible pumps, with their motors, have an efficiency of about sixty per cent: the rest of the energy goes into friction in the water, in the pipe and in the motor. The electrical energy needed rises to about {{ee|1}} megawatt-hours.

The colony’s biomass power station can give the pumps 60 kilowatts for as long as is needed. The time to empty the mine is therefore about

$$t = \frac{E_\text{el}}{P} \approx {{tt|0}}\ \text{h},$$

a little more than two and a half days of continuous pumping. The answer to the director is “days”: the job requires two pumps, a team working in shifts and the time to dry the galleries afterwards. On Earth, with the same mine, about {{ef|1}} megawatt-hours would have been needed: the planet’s weaker gravity saves about a ninth of the energy.

## The watertight door {#porta}

There is one last problem. At the level of 60 metres, a watertight door separates the flooded galleries from the explosives store, which has stayed dry. The level of the water in the shaft is about 48 metres above the centre of the door. The door, two metres tall and two wide, has an area of four square metres, and the difference in pressure between its faces is $\rho g h$, with $h$ of 48 metres. The total force is

$$F = \rho g h A = 1000 \times {{g|2}} \times 48 \times 4 \approx {{fp|2}}\ \text{MN},$$

the force with which a load of about {{mt|0}} tonnes would press. The hinges and the bolts have to hold it, and the door is to be opened only when the water on the other side has been pumped away: a man with his bare hands would have the strength to move a load of a few tens of kilos.

## The uncertainties {#incertezze}

Jonah’s estimates have large uncertainties. The volume of the flooded galleries is known to within twenty per cent, because some chambers were dug after the last map. The efficiency of the pumps depends on the flow rate. The water of the river carries mud, which settles in the galleries and clogs the filters; the pumps will have to stop for cleaning. And the rocks of the mine, soaked through, will go on letting water seep in for weeks. But the order of magnitude is solid: a few megawatt-hours, a few days of pumping, a few bar of pressure, a few meganewtons on the door. It is these numbers that decide how to organise the work.

## Check questions {#controllo}

::: esercizio The pump halfway down the shaft [base]
Another team proposes placing the suction pump halfway down the shaft, at a depth of 30 metres, to draw from the bottom. Would it work?
>>> soluzione
No: the pump would be drawing from 30 metres lower down, well beyond the limit of about {{hs|0}} metres. A second pump would be needed, or a submersible pump at the bottom.
:::

::: esercizio The flow rate of the pumps [medio]
With a useful power of 36 kW (60 per cent of 60 kW), how many litres per second can be raised by 45 metres?
>>> soluzione
$Q = P/(\rho g h) = 36{,}000/(1000 \times {{g|2}} \times 45) \approx 0.092$ m³/s, about 92 litres per second.
:::
