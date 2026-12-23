---
id: m01
titolo: The water that cannot stay
sottotitolo: Vapour pressure, phase diagram and triple point on a planet with no air
tipo: capitolo
livello: base
minuti: 40
luogo: colonia
concetti: phase diagram of water; triple point; vapour pressure and boiling; sublimation; liquid water and habitability
fonti: M. H. Hecht et al., Detection of perchlorate and the soluble chemistry of martian soil at the Phoenix lander site, Science 325 (2009) 64-67; W. Wagner, A. Pruß, The IAPWS formulation 1995 for the thermodynamic properties of ordinary water substance, Journal of Physical and Chemical Reference Data 31 (2002) 387-535; D. M. Murphy, T. Koop, Review of the vapour pressures of ice and supercooled water for atmospheric applications, Quarterly Journal of the Royal Meteorological Society 131 (2005) 1539-1565; Book of the galaxy, chapter “Mars: water and past habitability”
c-pv: 10^(8.07131-1730.63/(233.426+Tc))*133.322
c-pv20: 10^(8.07131-1730.63/(233.426+20))*133.322
c-pv37: 10^(8.07131-1730.63/(233.426+37))*133.322
c-cw: 4.18*Tc
c-lf: 334
c-lv: 2450
c-xe: 100*(cw+lf)/(lv+cw+lf)
c-xf: 100-xe
c-pi210: exp(9.550426-5723.265/210+3.53068*ln(210)-0.00728332*210)
---
## A glass in the airlock {#bicchiere}

On the first day of training at {{colonia}}, Mara Okafor, the engineer responsible for the water, takes the new arrivals in front of the service airlock. On the floor of the chamber there is a glass full of water, heated to {{Tc|0}} °C, the temperature of the surface of the planet. Mara closes the inner hatch and starts the pumps that take the chamber to vacuum, as happens before every exit. Through the porthole the colonists see the water begin to boil violently when the pressure falls below a few thousand pascals. After a minute the boiling slows, and a white crust forms on the surface. When the pumps stop, a block of ice remains in the glass which, in the following minutes, slowly shrinks with no water left behind.

In the same sequence the water has boiled, frozen and the ice has passed directly to vapour. Everything happened with no freezers, merely by removing the air. In order to understand why, and why on the surface of the planet liquid water is impossible, an instrument of physics is needed, the phase diagram.

## The vapour pressure {#vapore}

In a closed vessel, above a liquid, vapour forms. Some molecules of the surface have energy sufficient to escape the bonds with their neighbours and pass into the gas; some molecules of the gas strike the surface and stay there. At equilibrium the two fluxes balance, and the pressure of the vapour assumes a value that depends on the temperature alone. This pressure is called the saturated vapour pressure, or simply the vapour pressure.

The vapour pressure of water grows rapidly with the temperature, because at higher temperatures a greater fraction of molecules has the energy necessary in order to escape.

| Temperature | Vapour pressure of water |
|---|---|
| 0 °C | about 611 Pa |
| 20 °C | about {{pv20|0}} Pa |
| 37 °C, temperature of the human body | about {{pv37|0}} Pa |
| {{Tc|0}} °C, surface of {{pianeta}} | about {{pv}} Pa |
| 100 °C | about 101,300 Pa |

A liquid boils when its vapour pressure equals the external pressure. At that moment bubbles of vapour can form inside the liquid as well, because the vapour in the bubbles has enough pressure to resist the one of the liquid that surrounds it. At sea level on the Earth the pressure is about 101,300 pascals, and water boils at 100 degrees. High in the mountains, where the pressure is lower, it boils at lower temperatures: on the summit of Everest, at about a third of the pressure of sea level, it boils around 70 degrees.

In the airlock the external pressure fell to almost zero. When on the way down it passed the value of about {{pv}} pascals, the water of the glass, which was at {{Tc|0}} °C, began to boil.

## Why the water freezes by boiling {#congelamento}

In order to pass from liquid to vapour every kilogram of water absorbs a large quantity of energy, the latent heat of evaporation, about {{lv}} kilojoules. In the airlock nobody supplies this energy from the outside: the molecules that evaporate take it from the rest of the liquid, which cools. The cooling continues until the water reaches zero degrees and begins to freeze.

A balance of the energy says which fraction evaporates and which freezes. In order to take a kilogram of water from {{Tc|0}} to zero degrees about {{cw|0}} kilojoules have to be removed, and in order to freeze it another {{lf}}. If a fraction $x$ of the water evaporates, the energy that it absorbs has to equal the one given up by the part that freezes:

$$x \cdot L_\mathrm{v} = (1 - x)\,(c\,\Delta T + L_\mathrm{f}) \qquad \Rightarrow \qquad x = \frac{c\,\Delta T + L_\mathrm{f}}{L_\mathrm{v} + c\,\Delta T + L_\mathrm{f}} .$$

With the values of water it is obtained that about {{xe|0}}% of the mass evaporates and the remaining {{xf|0}}% freezes. The calculation is approximate, because the latent heat changes a little with the temperature and part of the evaporation continues during the freezing; the result does however explain the observation. The same phenomenon has been observed on spacecraft: water discharged into the vacuum forms a cloud of minuscule crystals of ice.

## The phase diagram {#diagramma}

The behaviour of water at different pressures and temperatures is summed up in a graph with the temperature on the horizontal axis and the pressure on the vertical one, discussed in the paragraph [Mars today](unit:biology-26#oggi) of the book. The plane is divided into three regions, in which the water is solid, liquid or gaseous. The lines that separate the regions indicate the conditions in which two phases coexist: the curve of fusion between ice and liquid, the curve of evaporation between liquid and vapour, the curve of sublimation between ice and vapour.

The three curves meet at one point, the triple point, at which ice, liquid water and vapour coexist in equilibrium. For water the triple point is found at 273.16 kelvins, that is, 0.01 degrees, and at a pressure of 611.657 pascals. Below that pressure the region of the liquid disappears: the ice, on warming, passes directly to vapour, that is, it sublimates. At the other extremity the curve of evaporation ends at the critical point, at about 374 degrees and 22 million pascals, beyond which liquid and vapour are no longer distinguished.

The triple point of water is so reproducible that until 2019 it served to define the kelvin, the unit of temperature in the International System. Today the kelvin is defined by fixing the value of the constant of Boltzmann, and the triple point stays one of the most precise references for calibrating thermometers.

## The triple point in a cell of glass {#cella}

In the laboratory of metrology of the colony, where the thermometers of the greenhouses and of the probes are calibrated, there is an object that the technicians treat with particular care: a triple-point cell. It is a closed cylinder of glass, which contains the purest water and its vapour, with no air. In order to use it the interior is cooled with a finger of dry ice or with a cold liquid, until a sleeve of ice forms around the central well; then the source of cold is removed and a thin layer of ice is left to melt near the glass of the well. From that moment ice, water and vapour coexist in the cell, and the temperature stays fixed at 273.16 kelvins for weeks, with an uncertainty of ten-thousandths of a degree.

The cell works because at the triple point pressure and temperature are both fixed by the nature of water. A thermometer inserted in the central well reads the same temperature in every laboratory of the world, provided the water is pure and of the isotopic composition of reference. This last specification counts: heavy water has a different triple point, and the international norms fix the isotopic composition of the water to be used, just as the geochemists fix a water of reference in order to measure the ratio between deuterium and hydrogen that is discussed in the modules on the loss of the atmosphere.

## The surface of {{pianeta}} on the diagram {#superficie}

On the phase diagram the surface of {{pianeta}} is found at a precise point: temperature of about {{Tc|0}} degrees, pressure practically null. It is well inside the region of the vapour, far from the region of the liquid. Any water exposed at the surface evaporates, if it is liquid, or sublimates, if it is ice. The ice can resist only where the temperature is so low that its vapour pressure becomes extremely small, as happens on the floor of the polar craters that never see the light of the star, a subject discussed in the module on the project of research of the ice.

Mars is found in an intermediate situation and for this reason a more interesting one. Its mean pressure, about 600 pascals, is close to the one of the triple point. In the deepest depressions it exceeds the value of the triple point and the ice could melt just above zero. The Martian air, however, is so dry that liquid water would evaporate in a short time: at 210 kelvins, the mean temperature of Mars, the vapour pressure of the ice is about {{pi210|1}} pascals, and the vapour present in the atmosphere is even less. On Mars pure water can be liquid only for brief periods and in particular places; the very salty solutions, the brines, resist longer, because the salts lower the temperature of freezing and the vapour pressure.

::: figura libro-fasi
{"w":760,"h":300,"items":[{"t":"rect","p":[80,107.8,261,32.5],"c":"muted","r":0},{"t":"axes","o":[80,250],"x":[640,"temperature, K"],"y":[235,"pressure, Pa"],"sx":1.8,"sy":28,"xt":[[0,"150"],[50,"200"],[100,"250"],[150,"300"],[200,"350"],[250,"400"]],"yt":[[0,"0.01"],[2,"1"],[4,"100"],[6,"10⁴"],[8,"10⁶"]]},{"t":"plot","o":[80,250],"sx":1.8,"sy":28,"pts":[[33.5,0.0140338],[34,0.0534328],[34.5,0.092621],[35,0.1316001],[35.5,0.1703716],[36,0.2089373],[36.5,0.2472988],[37,0.2854577],[37.5,0.3234156],[38,0.3611741],[38.5,0.3987346],[39,0.4360988],[39.5,0.4732682],[40,0.5102443],[40.5,0.5470286],[41,0.5836226],[41.5,0.6200276],[42,0.6562453],[42.5,0.692277],[43,0.7281241],[43.5,0.763788],[44,0.7992702],[44.5,0.8345719],[45,0.8696947],[45.5,0.9046397],[46,0.9394084],[46.5,0.974002],[47,1.0084219],[47.5,1.0426694],[48,1.0767457],[48.5,1.1106522],[49,1.14439],[49.5,1.1779604],[50,1.2113647],[50.5,1.2446041],[51,1.2776797],[51.5,1.3105928],[52,1.3433445],[52.5,1.3759361],[53,1.4083687],[53.5,1.4406433],[54,1.4727613],[54.5,1.5047237],[55,1.5365315],[55.5,1.568186],[56,1.5996882],[56.5,1.6310392],[57,1.6622401],[57.5,1.693292],[58,1.7241958],[58.5,1.7549526],[59,1.7855635],[59.5,1.8160295],[60,1.8463516],[60.5,1.8765309],[61,1.9065682],[61.5,1.9364646],[62,1.9662211],[62.5,1.9958386],[63,2.0253181],[63.5,2.0546606],[64,2.0838669],[64.5,2.1129381],[65,2.141875],[65.5,2.1706786],[66,2.1993497],[66.5,2.2278893],[67,2.2562982],[67.5,2.2845774],[68,2.3127277],[68.5,2.3407499],[69,2.368645],[69.5,2.3964138],[70,2.4240571],[70.5,2.4515758],[71,2.4789706],[71.5,2.5062425],[72,2.5333922],[72.5,2.5604205],[73,2.5873283],[73.5,2.6141163],[74,2.6407853],[74.5,2.6673361],[75,2.6937694],[75.5,2.720086],[76,2.7462868],[76.5,2.7723723],[77,2.7983435],[77.5,2.8242009],[78,2.8499454],[78.5,2.8755777],[79,2.9010984],[79.5,2.9265083],[80,2.9518082],[80.5,2.9769987],[81,3.0020804],[81.5,3.0270542],[82,3.0519206],[82.5,3.0766804],[83,3.1013342],[83.5,3.1258827],[84,3.1503266],[84.5,3.1746664],[85,3.1989029],[85.5,3.2230367],[86,3.2470685],[86.5,3.2709988],[87,3.2948283],[87.5,3.3185576],[88,3.3421873],[88.5,3.3657181],[89,3.3891506],[89.5,3.4124853],[90,3.4357228],[90.5,3.4588638],[91,3.4819088],[91.5,3.5048585],[92,3.5277133],[92.5,3.5504739],[93,3.5731408],[93.5,3.5957146],[94,3.6181959],[94.5,3.6405852],[95,3.662883],[95.5,3.68509],[96,3.7072065],[96.5,3.7292333],[97,3.7511708],[97.5,3.7730195],[98,3.7947801],[98.5,3.8164528],[99,3.8380384],[99.5,3.8595374],[100,3.8809501],[100.5,3.9022772],[101,3.923519],[101.5,3.9446763],[102,3.9657493],[102.5,3.9867386],[103,4.0076447],[103.5,4.0284681],[104,4.0492093],[104.5,4.0698686],[105,4.0904467],[105.5,4.1109438],[106,4.1313607],[106.5,4.1516975],[107,4.171955],[107.5,4.1921333],[108,4.2122332],[108.5,4.2322549],[109,4.2521989],[109.5,4.2720656],[110,4.2918556],[110.5,4.3115692],[111,4.3312068],[111.5,4.3507689],[112,4.3702559],[112.5,4.3896682],[113,4.4090062],[113.5,4.4282704],[114,4.4474611],[114.5,4.4665788],[115,4.4856238],[115.5,4.5045966],[116,4.5234975],[116.5,4.542327],[117,4.5610855],[117.5,4.5797732],[118,4.5983907],[118.5,4.6169383],[119,4.6354164],[119.5,4.6538253],[120,4.6721654],[120.5,4.6904372],[121,4.7086409],[121.5,4.7267769],[122,4.7448457],[122.5,4.7628475],[123,4.7807827],[123.16,4.786508]],"c":"force3","w":2.4},{"t":"plot","o":[80,250],"sx":1.8,"sy":28,"pts":[[123.16,4.786508],[124,4.8129199],[125,4.8441265],[126,4.8750791],[127,4.9057806],[128,4.9362338],[129,4.9664413],[130,4.9964061],[131,5.0261308],[132,5.0556179],[133,5.0848703],[134,5.1138903],[135,5.1426807],[136,5.1712438],[137,5.1995823],[138,5.2276984],[139,5.2555947],[140,5.2832734],[141,5.3107371],[142,5.3379879],[143,5.3650282],[144,5.3918602],[145,5.4184861],[146,5.4449081],[147,5.4711284],[148,5.4971492],[149,5.5229725],[150,5.5486004],[151,5.574035],[152,5.5992782],[153,5.6243322],[154,5.6491988],[155,5.6738801],[156,5.6983778],[157,5.7226941],[158,5.7468306],[159,5.7707893],[160,5.7945719],[161,5.8181804],[162,5.8416164],[163,5.8648818],[164,5.8879782],[165,5.9109074],[166,5.9336711],[167,5.9562709],[168,5.9787085],[169,6.0009855],[170,6.0231036],[171,6.0450643],[172,6.0668691],[173,6.0885197],[174,6.1100176],[175,6.1313643],[176,6.1525612],[177,6.1736099],[178,6.1945118],[179,6.2152684],[180,6.2358811],[181,6.2563512],[182,6.2766802],[183,6.2968695],[184,6.3169204],[185,6.3368342],[186,6.3566123],[187,6.3762559],[188,6.3957665],[189,6.4151452],[190,6.4343933],[191,6.4535121],[192,6.4725027],[193,6.4913665],[194,6.5101046],[195,6.5287182],[196,6.5472085],[197,6.5655767],[198,6.5838238],[199,6.6019511],[200,6.6199597],[201,6.6378506],[202,6.655625],[203,6.673284],[204,6.6908286],[205,6.7082599],[206,6.7255789],[207,6.7427867],[208,6.7598844],[209,6.7768728],[210,6.7937531],[211,6.8105262],[212,6.8271931],[213,6.8437547],[214,6.8602121],[215,6.8765661],[216,6.8928178],[217,6.908968],[218,6.9250177],[219,6.9409677],[220,6.956819],[221,6.9725724],[222,6.9882288],[223,7.0037892],[224,7.0192543],[225,7.034625],[226,7.0499022],[227,7.0650866],[228,7.0801791],[229,7.0951805],[230,7.1100917],[231,7.1249133],[232,7.1396463],[233,7.1542913],[234,7.1688492],[235,7.1833206],[236,7.1977065],[237,7.2120074],[238,7.2262242],[239,7.2403576],[240,7.2544083],[241,7.268377],[242,7.2822644],[243,7.2960713],[244,7.3097983],[245,7.323446],[246,7.3370153],[247,7.3505067],[248,7.3639209],[249,7.3772587],[250,7.3905205]],"c":"force4","w":2.4},{"t":"plot","o":[80,250],"sx":1.8,"sy":28,"pts":[[123.16,4.786508],[123.16,8]],"c":"ax","w":2},{"t":"circle","p":[301.7,116,5],"c":"force"},{"t":"text","p":[309.7,132],"s":"triple point","c":"force","size":10,"a":"start"},{"t":"circle","p":[188,116,5],"c":"force2"},{"t":"text","p":[188,102],"s":"Mars, average values","c":"force2","size":10},{"t":"circle","p":[328.4,53.8,5],"c":"force4"},{"t":"text","p":[336.4,57.8],"s":"Earth","c":"force4","size":10,"a":"start"},{"t":"text","p":[161,65.2],"s":"ice","c":"ax","size":12},{"t":"text","p":[350,34.4],"s":"liquid water","c":"ax","size":12},{"t":"text","p":[431,177.2],"s":"vapour","c":"ax","size":12},{"t":"text","p":[83.6,162.6],"s":"conditions of Mars","c":"force2","size":10,"a":"start"}]}
---
Phase diagram of water, with the pressure on a logarithmic scale. The curves separate ice, liquid water and vapour; they meet at the triple point, at $273.16$ K and $611.657$ Pa. The band indicates the conditions of the surface of Mars, with an average pressure close to that of the triple point; the point indicates the Earth.
:::

## The brines of Mars {#salamoie}

On the Earth sea water freezes at about two degrees below zero, because the dissolved salts hinder the formation of the lattice of the ice. More effective salts lower the temperature of freezing a great deal more. In 2008 the probe Phoenix, landed in the northern polar plains of Mars, found perchlorates in the soil, salts of perchloric acid that absorb water avidly and form solutions that stay liquid down to about seventy degrees below zero. The same substances lower the vapour pressure of the water and slow the evaporation.

The brines of perchlorates are therefore the best candidate for liquid water on the surface of Mars today, in thin films and for a few hours in the favourable seasons. They are however difficult environments for life: very cold, with very little water available and with ions that, at high concentrations, damage the biological molecules. The module on the habitability introduces the quantity that measures this availability, the activity of the water. On {{pianeta}}, with no atmosphere, even the brines cannot stay liquid at the surface, because their vapour pressure, however reduced, stays far greater than the external pressure, which is null.

## What it means for life {#vita}

The life that we know needs liquid water. The chemical reactions of the cells happen in aqueous solution, the membranes organise themselves thanks to the water, the molecules move through it. On a planet where liquid water is impossible at the surface, as {{pianeta}} is today, a life similar to the terrestrial one can exist only elsewhere, in the depths or in protected niches. The question then becomes historical and geographical: was there liquid water in the past, when the atmosphere was denser? Do places exist today, under the surface, where the pressure and the temperature permit liquid water?

The petrified forest a few hours from the colony already gives an answer to the first question. Trees grow only with liquid water and with an atmosphere, and those trunks became stone in an environment in which water flowed and transported dissolved minerals. The planet, in a distant past, was found in a different region of its phase diagram.

::: sintesi What to take away
- The vapour pressure of a liquid depends on the temperature alone; the liquid boils when it equals the external pressure.
- In the vacuum water boils at any temperature and cools by evaporating until it freezes.
- The triple point of water, 273.16 K and 611.657 Pa, is the minimum pressure at which water can be liquid.
- The surface of {{pianeta}} is found in the region of the vapour; the one of Mars near the triple point.
- With no liquid water the life that is known is impossible, and the questions about the habitability become questions about the past and about the subsurface.
:::

## Check questions {#controllo}

::: esercizio The glass in the mountains [base]
Why does pasta cook more slowly high in the mountains? Use the concept of vapour pressure.
>>> soluzione
The external pressure is lower, so the water boils when its vapour pressure reaches that lower value, that is, at a temperature below 100 °C. The pasta cooks in less hot water and the processes of cooking are slower.
:::

::: esercizio Which phase [base]
In which phase is water at 250 K and 100 Pa? And at 280 K and 1000 Pa? Reason with the triple point.
>>> soluzione
At 100 Pa, below the triple point, water can be only ice or vapour; at 250 K the vapour pressure of the ice is about 76 Pa, lower than 100 Pa, so the ice is stable. At 280 K and 1000 Pa the pressure exceeds the one of the triple point and the vapour pressure of the liquid at 280 K is about 990 Pa: the liquid water is just stable, at the limit of evaporation.
:::

::: esercizio The fraction that freezes [medio]
Repeat the balance of the energy for a glass of water at 20 °C taken into the vacuum. Does a greater or a smaller fraction evaporate than at {{Tc|0}} °C?
>>> soluzione
With $c\,\Delta T = 4.18 \times 20 \approx 84$ kJ/kg, $x = (84 + 334)/(2450 + 84 + 334) \approx 0.146$: about 15% evaporates, less than at {{Tc|0}} °C, because there is less heat to remove before the freezing.
:::
