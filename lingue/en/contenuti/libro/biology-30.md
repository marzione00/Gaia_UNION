---
unit: biology-30
titolo: Titan, chemistry without water
sottotitolo: A nitrogen atmosphere denser than ours, organic hazes, lakes and rains of methane, and the Dragonfly mission
volume: Biology volume
fonte: Original text; main references A. M. Shaw, Astrochemistry, ch. 10 (§10.1-10.6)
---

## Before you start {#apertura}

On 14 January 2005 the European Huygens probe, which had separated three weeks earlier from the Cassini probe, entered the atmosphere of Titan, the largest moon of Saturn. It descended hanging from a parachute for two hours and twenty-seven minutes through an orange haze, photographing hills furrowed by branching channels, and touched the ground at about $4.5$ metres per second. It went on transmitting for another seventy-two minutes, until Cassini dropped below the horizon. Its images showed a plain strewn with rounded pebbles of water ice, at $-179$ °C, under a rust-coloured sky. It was the first landing on a body of the outer Solar System.

Titan is the only moon with a dense atmosphere, and is the only body, besides the Earth, with stable liquids at its surface: lakes, seas and rivers, though made of methane and ethane. It has clouds, rains, dunes, seasons. The light of the Sun and the charged particles of Saturn’s magnetosphere turn the nitrogen and methane of the atmosphere into ever more complex organic molecules, which form a haze and settle on the ground. Titan is an enormous laboratory of organic chemistry, active for billions of years without liquid water at its surface.

Shaw devotes to Titan the whole final chapter of his book, written while Huygens was descending. This chapter follows the same track with the data collected by Cassini until 2017: the atmosphere and its scale height, photochemistry and hazes, climate and the methane cycle, chemistry at low temperatures, the interior, the possibility of life in a solvent other than water and the Dragonfly mission.

::: obiettivi
- describe the atmosphere of Titan and calculate its scale height;
- explain the photochemistry of methane and nitrogen and the formation of the organic hazes;
- discuss the energy balance of Titan, with greenhouse and anti-greenhouse effects;
- describe the methane cycle, the lakes and the dunes;
- apply the laws of Arrhenius and of van ’t Hoff at low temperatures;
- discuss the state of the interior of Titan and the hypotheses of life in non-aqueous solvents;
- describe the objectives of the Dragonfly mission.
:::

The chapter uses the gases of the chapter [Gases and the gaseous state](unit:chemistry-10), the kinetics of the chapter [Temperature and activation](unit:chemistry-18), the radiative balance of the chapter [Atmospheres, greenhouse effect and climate](unit:biology-23) and the membranes of the chapter [Membranes and protocells](unit:biology-03).

## An atmosphere denser than ours {#atmosfera}

Titan has a radius of $2574.7$ km, larger than Mercury, and a mass of $1.345\cdot10^{23}$ kg, less than half of that of Mercury. The mean density, $1.88$ g/cm$^3$, indicates a body made up of about half rock and half water ice, and the gravity at the surface is $1.352$ m/s$^2$, less than that of the Moon. It orbits Saturn at about $1.22$ million km in a little less than sixteen days, in synchronous rotation. Saturn is about $9.5$ astronomical units from the Sun, and Titan receives about $1\%$ of the light that reaches the Earth.

Huygens measured at the ground a temperature of $93.65$ K and a pressure of $1467$ hPa, one and a half times that of the Earth. The atmosphere is made up of about $95\%$ molecular nitrogen and about $5.7\%$ methane close to the ground, with smaller fractions of hydrogen, argon and hydrocarbons; methane falls to about $1.5\%$ in the stratosphere, where it is destroyed by ultraviolet light. Since gravity is weak, a great deal of gas is needed to produce that pressure: the mass of air above every square metre, $p/g$, is about $108{,}500$ kg, more than ten times that of the Earth, and the total mass of the atmosphere is almost twice that of the Earth’s. The density of the air at the ground, about $5.2$ kg/m$^3$, is more than four times that on the Earth.

::: legge Scale height of an isothermal atmosphere
In hydrostatic equilibrium $\mathrm dp/\mathrm dz=-\rho g$; for an ideal gas of molar mass $M$ at temperature $T$, $\rho=pM/(RT)$. If $T$ and $g$ are constant, the pressure decreases exponentially with altitude:

$$p(z)=p_0\,\mathrm e^{-z/H},\qquad H=\frac{RT}{Mg}.$$

$H$ is the **scale height**: the altitude over which the pressure falls by a factor of $\mathrm e$.
:::

For Titan, with $T=94$ K, $g=1.352$ m/s$^2$ and nitrogen, $M=28$ g/mol, the scale height is about $20.6$ km; for the Earth, with $288$ K, $9.81$ m/s$^2$ and $M=29$ g/mol, about $8.4$ km (figure 1). The cold compresses the atmosphere, while the weak gravity extends it more: the atmosphere of Titan is tall, and the pressure decreases slowly going up. This is why the haze extends for hundreds of kilometres, and the upper layer of the atmosphere is more than a thousand kilometres from the surface.

::: figura pressione
{"w":760,"h":285,"items":[{"t":"axes","o":[80,250],"x":[640,"altitude, km"],"y":[230,"pressure, bar"],"sx":5,"sy":140,"xt":[[0,"0"],[10,"10"],[20,"20"],[30,"30"],[40,"40"],[50,"50"],[60,"60"],[70,"70"],[80,"80"],[90,"90"]],"yt":[[0,"0"],[0.5,"0.5"],[1,"1"],[1.5,"1.5"]]},{"t":"plot","o":[80,250],"sx":5,"sy":140,"pts":[[0,1.467],[1,1.3974873],[2,1.3312683],[3,1.2681871],[4,1.208095],[5,1.1508503],[6,1.0963181],[7,1.0443698],[8,0.9948831],[9,0.9477413],[10,0.9028333],[11,0.8600532],[12,0.8193002],[13,0.7804782],[14,0.7434958],[15,0.7082658],[16,0.6747051],[17,0.6427347],[18,0.6122792],[19,0.5832668],[20,0.5556291],[21,0.529301],[22,0.5042205],[23,0.4803283],[24,0.4575683],[25,0.4358868],[26,0.4152326],[27,0.3955571],[28,0.3768139],[29,0.3589589],[30,0.3419499],[31,0.3257468],[32,0.3103115],[33,0.2956076],[34,0.2816005],[35,0.268257],[36,0.2555459],[37,0.243437],[38,0.2319019],[39,0.2209134],[40,0.2104456],[41,0.2004738],[42,0.1909745],[43,0.1819253],[44,0.1733049],[45,0.165093],[46,0.1572702],[47,0.149818],[48,0.142719],[49,0.1359564],[50,0.1295142],[51,0.1233772],[52,0.1175311],[53,0.111962],[54,0.1066567],[55,0.1016029],[56,0.0967885],[57,0.0922022],[58,0.0878333],[59,0.0836714],[60,0.0797067],[61,0.0759298],[62,0.072332],[63,0.0689046],[64,0.0656396],[65,0.0625293],[66,0.0595664],[67,0.0567439],[68,0.0540551],[69,0.0514937],[70,0.0490537],[71,0.0467294],[72,0.0445151],[73,0.0424058],[74,0.0403964],[75,0.0384823],[76,0.0366588],[77,0.0349218],[78,0.033267],[79,0.0316907],[80,0.0301891],[81,0.0287586],[82,0.0273959],[83,0.0260977],[84,0.0248611],[85,0.0236831],[86,0.0225609],[87,0.0214919],[88,0.0204735],[89,0.0195034],[90,0.0185792]],"c":"force","w":2.6},{"t":"plot","o":[80,250],"sx":5,"sy":140,"pts":[[0,1.013],[1,0.8993065],[2,0.7983733],[3,0.7087683],[4,0.62922],[5,0.5585999],[6,0.4959057],[7,0.440248],[8,0.390837],[9,0.3469716],[10,0.3080294],[11,0.2734579],[12,0.2427665],[13,0.2155197],[14,0.191331],[15,0.1698571],[16,0.1507932],[17,0.133869],[18,0.1188443],[19,0.1055059],[20,0.0936645],[21,0.0831521],[22,0.0738196],[23,0.0655345],[24,0.0581792],[25,0.0516495],[26,0.0458527],[27,0.0407064],[28,0.0361378],[29,0.0320819],[30,0.0284812],[31,0.0252846],[32,0.0224468],[33,0.0199275],[34,0.0176909],[35,0.0157054],[36,0.0139427],[37,0.0123779],[38,0.0109886],[39,0.0097553],[40,0.0086605],[41,0.0076884],[42,0.0068255],[43,0.0060595],[44,0.0053794],[45,0.0047756],[46,0.0042397],[47,0.0037638],[48,0.0033414],[49,0.0029664],[50,0.0026334],[51,0.0023379],[52,0.0020755],[53,0.0018425],[54,0.0016357],[55,0.0014522],[56,0.0012892],[57,0.0011445],[58,0.001016],[59,0.000902],[60,0.0008008],[61,0.0007109],[62,0.0006311],[63,0.0005603],[64,0.0004974],[65,0.0004416],[66,0.000392],[67,0.000348],[68,0.000309],[69,0.0002743],[70,0.0002435],[71,0.0002162],[72,0.0001919],[73,0.0001704],[74,0.0001512],[75,0.0001343],[76,0.0001192],[77,0.0001058],[78,0.0000939],[79,0.0000834],[80,0.000074],[81,0.0000657],[82,0.0000584],[83,0.0000518],[84,0.000046],[85,0.0000408],[86,0.0000362],[87,0.0000322],[88,0.0000286],[89,0.0000254],[90,0.0000225]],"c":"force2","w":2.6},{"t":"text","p":[236,194.1],"s":"Titan, H about 20.6 km","c":"force","size":10,"a":"start"},{"t":"text","p":[158,219.2],"s":"Earth, H about 8.4 km","c":"force2","size":10,"a":"start"}]}
---
Pressure as a function of altitude for an isothermal atmosphere, $p=p_0\mathrm e^{-z/H}$, with the values at the ground and the scale heights of Titan, about $20.6$ km, and of the Earth, about $8.4$ km. The model neglects the variation of temperature with altitude, and is indicative for the first kilometres.
:::

Why does a small moon retain such a dense atmosphere, while Ganymede and Callisto, of similar size, have almost none? The escape velocity of Titan, about $2.6$ km/s, is much greater than the mean velocity of nitrogen molecules at those temperatures, about $290$ m/s, and at $94$ K nitrogen escapes very slowly. The real question concerns the origin. The spectrometer of Huygens found very little primordial argon-36 and a ratio of nitrogen-14 to nitrogen-15 of about $168$, lower than that of the Earth: the nitrogen was not captured as a gas from the nebula, and probably derives from ammonia contained in the ices from which Titan formed, turned into nitrogen by light, by impacts or by internal heat. Shaw already discusses this hypothesis in §10.2.

## Photochemistry and organic hazes {#fotochimica}

In the upper layers of the atmosphere the ultraviolet light of the Sun breaks methane molecules into reactive fragments, the radicals methyl, methylene and methylidyne, together with atoms and molecules of hydrogen. Molecular nitrogen, with its triple bond, is much more resistant: it is broken only by extreme ultraviolet radiation, by the electrons of the magnetosphere of Saturn, in which Titan orbits, and by cosmic rays. The fragments recombine into larger molecules. In this way ethane, acetylene, propane, benzene, hydrogen cyanide, cyanoacetylene, acetonitrile and dozens of other molecules form, already identified by the infrared spectrometer of the Voyager probes and then by Cassini and by radio telescopes on the Earth.

::: legge Two initial reactions
The scheme of the photochemistry of Titan begins with reactions such as

$$\mathrm{CH_4}+h\nu\longrightarrow\mathrm{CH_3}+\mathrm H,$$

$$\mathrm{N}+\mathrm{CH_3}\longrightarrow\mathrm{HCN}+\mathrm{H_2}.$$

The hydrogen produced, which is light, escapes into space; the carbon and nitrogen stay in molecules that are richer and richer in carbon.
:::

The molecules go on growing. In 2007 the spectrometers of Cassini measured, between $950$ and $1200$ km of altitude, positive and negative ions with masses of hundreds and up to thousands of atomic mass units: organic chemistry begins very high up, in the ionised layers, and produces aggregates that descend slowly, forming a haze. The particles of the haze are similar to **tholins**, the name that Carl Sagan and Bishun Khare gave in 1979 to the reddish-brown solids obtained in the laboratory by irradiating mixtures of nitrogen and methane. It is this haze of organic particles, more than the methane clouds, that gives Titan its orange colour and hides its surface from visible light.

The fate of this material is the surface. In billions of years the haze has deposited a layer of solid organic substances, and the ethane produced by photolysis gathers in the lakes. The destruction of methane has an important consequence too: at the present rate the methane of the atmosphere would be consumed in a few tens of millions of years, much less than the age of the Solar System. It must therefore be replenished from the interior, through the ice, or else the present abundance is temporary. Cyanoacetylene and hydrogen cyanide, as we saw in the chapter [Miller-Urey and prebiotic synthesis](unit:biology-07), are among the key molecules of the prebiotic chemistry of the Earth.

## Greenhouse and anti-greenhouse {#bilancio}

Titan receives about $15$ W/m$^2$ of sunlight, and reflects about a quarter of what it receives. The equilibrium temperature of a body with this albedo, as we saw in the chapter [The habitable zone](unit:biology-22), is about $83$ K; the surface measured by Huygens is at almost $94$ K, about ten degrees warmer. The net balance, however, hides two opposite effects, which Christopher McKay, James Pollack and Régis Courtin described in 1991 (figure 2).

::: figura bilancio
{"w":760,"h":285,"items":[{"t":"axes","o":[90,250],"x":[640,""],"y":[215,"temperature, K"],"sx":1,"sy":4,"xt":[],"yt":[[0,"60"],[10,"70"],[20,"80"],[30,"90"],[40,"100"],[50,"110"]]},{"t":"rect","p":[130,158,100,92],"c":"muted","r":3},{"t":"text","p":[180,150],"s":"equilibrium, 83 K","c":"muted","size":10},{"t":"rect","p":[270,74,100,84],"c":"force4","r":3},{"t":"text","p":[320,66],"s":"greenhouse, +21 K","c":"force4","size":10},{"t":"rect","p":[410,74,100,36],"c":"force2","r":3},{"t":"text","p":[460,66],"s":"anti-greenhouse, −9 K","c":"force2","size":10},{"t":"rect","p":[550,114,100,136],"c":"force","r":3},{"t":"text","p":[600,106],"s":"measured, 94 K","c":"force","size":10},{"t":"line","p":[230,158,270,158],"c":"muted","w":1.1,"dash":true},{"t":"line","p":[370,74,410,74],"c":"muted","w":1.1,"dash":true},{"t":"line","p":[510,110,550,110],"c":"muted","w":1.1,"dash":true}]}
---
The balance of the surface temperature of Titan: from the equilibrium temperature of about $83$ K, the greenhouse warming of about $21$ K and the anti-greenhouse cooling of about $9$ K lead to about $95$ K, close to the measured temperature, about $94$ K. The values of the two effects are those calculated by McKay, Pollack and Courtin.
:::

The first is a **greenhouse effect**. The atmosphere is transparent to the little visible light that reaches the ground, while methane, hydrogen and nitrogen, which at that pressure and at those temperatures also absorb through collisions between molecules, trap the infrared radiation emitted by the surface. This effect warms the surface by about $21$ K. The second is an **anti-greenhouse effect**: the organic haze in the stratosphere absorbs part of the sunlight before it reaches the ground and emits it again into space as infrared radiation, cooling the surface by about $9$ K. The sum of the two effects, about $12$ K, explains within the uncertainties the difference between the equilibrium temperature and the measured one. According to some models, a similar haze, in a methane-rich atmosphere, would also have cooled the Earth of the Archaean, before the arrival of the oxygen described in the chapter [Oxygen, endosymbiosis and complex cells](unit:biology-17).

The vertical temperature profile, measured by Huygens during its descent, recalls that of the Earth (figure 3). In the troposphere the temperature decreases going up, to about $70$ K at an altitude of $44$ km; in the stratosphere it rises again, warmed by the absorption of sunlight by the haze and by methane, to about $186$ K at around $250$ km.

::: figura struttura
{"w":760,"h":300,"items":[{"t":"axes","o":[80,260],"x":[640,"temperature, K"],"y":[240,"altitude, km"],"sx":2.8,"sy":0.42,"xt":[[0,"50"],[50,"100"],[100,"150"],[150,"200"]],"yt":[[0,"0"],[100,"100"],[200,"200"],[300,"300"],[400,"400"],[500,"500"]]},{"t":"plot","o":[80,260],"sx":2.8,"sy":0.42,"pts":[[43.65,0],[42.91704,5],[40.81059,10],[37.59627,15],[33.67941,20],[29.55393,25],[25.74005,30],[22.71871,35],[20.87089,40],[20.40672,45],[20.6418,50],[21.21139,55],[22.11217,60],[23.33891,65],[24.88448,70],[26.7399,75],[28.89438,80],[31.33541,85],[34.0488,90],[37.01877,95],[40.22807,100],[43.65805,105],[47.28877,110],[51.09914,115],[55.06701,120],[59.16931,125],[63.38221,130],[67.68123,135],[72.04138,140],[76.43732,145],[80.84351,150],[85.23433,155],[89.58427,160],[93.86805,165],[98.06077,170],[102.13807,175],[106.07625,180],[109.85243,185],[113.44466,190],[116.83206,195],[119.99494,200],[122.91493,205],[125.57506,210],[127.95986,215],[130.05548,220],[131.84973,225],[133.3322,230],[134.49426,235],[135.32916,240],[135.83205,245],[136,250],[135.9636,255],[135.85456,260],[135.67335,265],[135.42074,270],[135.09781,275],[134.70595,280],[134.24684,285],[133.72243,290],[133.13498,295],[132.48701,300],[131.78128,305],[131.02082,310],[130.20888,315],[129.34894,320],[128.44469,325],[127.5,330],[126.51891,335],[125.50562,340],[124.46447,345],[123.39992,350],[122.31654,355],[121.21895,360],[120.11185,365],[119,370],[117.88815,375],[116.78105,380],[115.68346,385],[114.60008,390],[113.53553,395],[112.49438,400],[111.48109,405],[110.5,410],[109.55531,415],[108.65106,420],[107.79112,425],[106.97918,430],[106.21872,435],[105.51299,440],[104.86502,445],[104.27757,450],[103.75316,455],[103.29405,460],[102.90219,465],[102.57926,470],[102.32665,475],[102.14544,480],[102.0364,485],[102,490]],"c":"force","w":2.6},{"t":"line","p":[80,241.5,500,241.5],"c":"muted","w":1.1,"dash":true},{"t":"text","p":[504,245.5],"s":"tropopause, 44 km","c":"muted","size":10,"a":"start"},{"t":"circle","p":[202.2,260,5],"c":"force2"},{"t":"text","p":[212.2,252],"s":"surface, 93.65 K","c":"force2","size":10,"a":"start"},{"t":"circle","p":[137.1,241.5,5],"c":"force2"},{"t":"circle","p":[460.8,155,5],"c":"force2"},{"t":"text","p":[468.8,159],"s":"186 K","c":"force2","size":10,"a":"start"},{"t":"poly","pts":[[85.6,113],[494.4,113],[494.4,218],[85.6,218]],"close":true,"c":"force4","w":1.2,"dash":true},{"t":"text","p":[96.8,121.4],"s":"organic haze, hundreds of km","c":"force4","size":10,"a":"start"},{"t":"text","p":[360,201.2],"s":"stratosphere","c":"muted","size":11},{"t":"text","p":[402,251.6],"s":"troposphere","c":"muted","size":11}]}
---
Temperature profile of the atmosphere of Titan reconstructed from the measurements of Huygens, simplified: troposphere up to the tropopause, at about $44$ km and $70$ K; stratosphere up to about $250$ km and $186$ K; the organic haze extends for hundreds of kilometres. For comparison, the altitude of the tropopause of the Earth is about $12$ km.
:::

::: nota The colour of Titan
The methane clouds of Titan are rare and usually cover a small part of the sky. The orange colour of the disc comes from the haze of organic particles of the stratosphere, which absorbs blue light and scatters red light.
:::

## The methane cycle {#ciclo}

At the temperatures of Titan methane can be a gas, a liquid or a solid, like water on the Earth. There is therefore a methane cycle: evaporation from the lakes and from the ground, transport in the atmosphere, formation of clouds, rain, flow in rivers, collection in lakes and seas (figure 4). Huygens measured at the ground a relative humidity of methane of about $50\%$, and sensed methane being released from the ground warmed by the probe itself: the soil was damp.

::: figura ciclo
{"w":760,"h":300,"items":[{"t":"rect","p":[20,250,720,40],"c":"muted","r":4},{"t":"text","p":[380,276],"s":"surface: water ice covered with organic material","c":"muted","size":10},{"t":"rect","p":[60,236,170,14],"c":"force2","r":4},{"t":"text","p":[145,230],"s":"lakes of methane and ethane","c":"force2","size":10},{"t":"poly","pts":[[500,250],[518,226],[536,250]],"c":"force","w":1.6,"close":true,"fill":true},{"t":"poly","pts":[[536,250],[554,226],[572,250]],"c":"force","w":1.6,"close":true,"fill":true},{"t":"poly","pts":[[572,250],[590,226],[608,250]],"c":"force","w":1.6,"close":true,"fill":true},{"t":"poly","pts":[[608,250],[626,226],[644,250]],"c":"force","w":1.6,"close":true,"fill":true},{"t":"poly","pts":[[644,250],[662,226],[680,250]],"c":"force","w":1.6,"close":true,"fill":true},{"t":"text","p":[590,218],"s":"organic dunes","c":"force","size":10},{"t":"arrow","p":[150,226,190,150],"c":"force2","w":1.8,"head":7},{"t":"text","p":[140,180],"s":"evaporation","c":"force2","size":10,"a":"end"},{"t":"rect","p":[190,110,170,36],"c":"ax","r":18},{"t":"text","p":[275,133],"s":"methane clouds","c":"muted","size":10},{"t":"line","p":[220,150,212,200],"c":"force2","w":1.6,"dash":true},{"t":"line","p":[250,150,242,200],"c":"force2","w":1.6,"dash":true},{"t":"line","p":[280,150,272,200],"c":"force2","w":1.6,"dash":true},{"t":"line","p":[310,150,302,200],"c":"force2","w":1.6,"dash":true},{"t":"text","p":[320,190],"s":"rain","c":"force2","size":10,"a":"start"},{"t":"poly","pts":[[20,20],[740,20],[740,60],[20,60]],"close":true,"c":"force4","w":1.4,"dash":true},{"t":"text","p":[380,45],"s":"upper atmosphere: UV light and charged particles break methane and nitrogen","c":"force4","size":10},{"t":"arrow","p":[420,110,470,64],"c":"force","w":1.8,"head":7},{"t":"text","p":[482,92],"s":"methane rising","c":"force","size":10,"a":"start"},{"t":"arrow","p":[600,64,600,200],"c":"force4","w":1.8,"head":7},{"t":"text","p":[608,120],"s":"haze, ethane,","c":"force4","size":10,"a":"start"},{"t":"text","p":[608,135],"s":"acetylene, HCN","c":"force4","size":10,"a":"start"},{"t":"text","p":[608,150],"s":"which settle","c":"force4","size":10,"a":"start"}]}
---
The methane cycle and the organic chemistry of Titan. Methane evaporates from the lakes and from the ground, condenses into clouds and falls as rain; in the upper layers ultraviolet light and charged particles turn it into ethane, acetylene, hydrogen cyanide and haze particles, which settle on the ground and form the dunes.
:::

In 2006 the radar of Cassini, able to see through the haze, discovered close to the north pole hundreds of dark, smooth lakes. The largest, Kraken Mare, has an extent of about $400{,}000$ km$^2$, more than the Caspian Sea. Ligeia Mare, of about $126{,}000$ km$^2$, has depths that the radar has measured down to about $160$ m, and is made up mostly of methane. Ontario Lacus, the largest lake of the south, contains instead a great deal of ethane, identified in 2008 in its infrared spectrum. The total amount of liquid hydrocarbons at the surface is a few tens of thousands of cubic kilometres (figure 5).

::: figura laghi
{"w":760,"h":270,"items":[{"t":"text","p":[256,44],"s":"Kraken Mare, Titan","c":"ax","size":11,"a":"end"},{"t":"rect","p":[270,32,400,16],"c":"force","r":3},{"t":"text","p":[678,44],"s":"400","c":"force","size":10,"a":"start"},{"t":"text","p":[256,80],"s":"Caspian Sea, Earth","c":"ax","size":11,"a":"end"},{"t":"rect","p":[270,68,371,16],"c":"muted","r":3},{"t":"text","p":[649,80],"s":"371","c":"muted","size":10,"a":"start"},{"t":"text","p":[256,116],"s":"Ligeia Mare, Titan","c":"ax","size":11,"a":"end"},{"t":"rect","p":[270,104,126,16],"c":"force","r":3},{"t":"text","p":[404,116],"s":"126","c":"force","size":10,"a":"start"},{"t":"text","p":[256,152],"s":"Lake Superior, Earth","c":"ax","size":11,"a":"end"},{"t":"rect","p":[270,140,82.1,16],"c":"muted","r":3},{"t":"text","p":[360.1,152],"s":"82.1","c":"muted","size":10,"a":"start"},{"t":"text","p":[256,188],"s":"Ontario Lacus, Titan","c":"ax","size":11,"a":"end"},{"t":"rect","p":[270,176,15,16],"c":"force","r":3},{"t":"text","p":[293,188],"s":"15","c":"force","size":10,"a":"start"},{"t":"line","p":[270,220,670,220],"c":"ax","w":1.2},{"t":"line","p":[270,216,270,224],"c":"ax","w":1.2},{"t":"text","p":[270,238],"s":"0","c":"muted","size":10},{"t":"line","p":[370,216,370,224],"c":"ax","w":1.2},{"t":"text","p":[370,238],"s":"100","c":"muted","size":10},{"t":"line","p":[470,216,470,224],"c":"ax","w":1.2},{"t":"text","p":[470,238],"s":"200","c":"muted","size":10},{"t":"line","p":[570,216,570,224],"c":"ax","w":1.2},{"t":"text","p":[570,238],"s":"300","c":"muted","size":10},{"t":"line","p":[670,216,670,224],"c":"ax","w":1.2},{"t":"text","p":[670,238],"s":"400","c":"muted","size":10},{"t":"text","p":[470,258],"s":"surface, thousands of km²","c":"muted","size":11}]}
---
Surface of the main seas and lakes of Titan compared with the Caspian Sea and with Lake Superior, in thousands of square kilometres.
:::

The lakes are concentrated at the poles because there the colder air and the smaller amount of sunlight reduce evaporation.

The rains are rare and yet intense. In 2010 Cassini observed large storms in the equatorial regions, followed by a darkening of the surface over hundreds of thousands of square kilometres, interpreted as ground wetted by the rain. The valleys and channels photographed by Huygens were carved by these rains, and the rounded pebbles of the landing plain were carried and smoothed by the liquids.

In the equatorial regions, which are drier, there are large fields of linear **dunes**, about a hundred metres high and hundreds of kilometres long, similar to those of the Namib desert. They are made of grains of organic material, probably the haze deposited and reworked by the wind. One of the first tasks of Dragonfly will be to land among these dunes.

## Chemistry in the cold {#freddo}

At $94$ K chemical reactions behave very differently from the way they do at room temperature. Shaw devotes §10.3 to this problem, with two tools: the Arrhenius law for the rate and the van ’t Hoff law for equilibrium.

The rate of a reaction with activation energy $E_a$ grows with temperature according to the Arrhenius law, seen in the chapter [Temperature and activation](unit:chemistry-18). With a pre-exponential factor proportional to $\sqrt T$, as in collision theory, the ratio of the rate constants at two temperatures is

$$\begin{aligned}\frac{k(T_2)}{k(T_1)}&=\sqrt{\frac{T_2}{T_1}}\\&\quad\cdot\exp\!\left[-\frac{E_a}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right)\right].\end{aligned}$$

For $E_a=100$ kJ/mol, a typical value for the breaking or formation of covalent bonds, the ratio of the rate at $92$ K to that at $298$ K is about $3\cdot10^{-40}$: a reaction that at room temperature requires one second would at $92$ K require a time enormously longer than the age of the universe. In the stratosphere, at $170$ K, the ratio rises to about $5\cdot10^{-14}$, still tiny (figure 6).

::: figura arrhenius
{"w":760,"h":290,"items":[{"t":"axes","o":[90,250],"x":[640,"temperature, K"],"y":[230,"k(T)/k(298 K)"],"sx":2,"sy":3.6,"xt":[[0,"50"],[50,"100"],[100,"150"],[150,"200"],[200,"250"],[250,"300"]],"yt":[[0,"10⁻⁶⁰"],[20,"10⁻⁴⁰"],[40,"10⁻²⁰"],[60,"1"]]},{"t":"plot","o":[90,250],"sx":2,"sy":3.6,"pts":[[0,50.9179751],[2,51.3283112],[4,51.7085615],[6,52.0619383],[8,52.3912118],[10,52.6987833],[12,52.9867451],[14,53.2569282],[16,53.5109422],[18,53.7502078],[20,53.9759835],[22,54.1893886],[24,54.3914212],[26,54.5829751],[28,54.7648522],[30,54.9377746],[32,55.1023943],[34,55.259301],[36,55.40903],[38,55.5520679],[40,55.6888582],[42,55.819806],[44,55.9452821],[46,56.0656262],[48,56.1811507],[50,56.2921428],[52,56.3988674],[54,56.5015692],[56,56.6004742],[58,56.6957919],[60,56.7877166],[62,56.8764289],[64,56.9620964],[66,57.0448756],[68,57.1249122],[70,57.2023422],[72,57.2772929],[74,57.3498832],[76,57.4202246],[78,57.4884218],[80,57.5545728],[82,57.6187698],[84,57.6810996],[86,57.7416438],[88,57.8004794],[90,57.857679],[92,57.913311],[94,57.9674401],[96,58.0201276],[98,58.0714313],[100,58.121406],[102,58.1701036],[104,58.2175736],[106,58.2638625],[108,58.3090147],[110,58.3530725],[112,58.396076],[114,58.4380633],[116,58.4790708],[118,58.519133],[120,58.558283],[122,58.5965523],[124,58.6339708],[126,58.6705673],[128,58.7063691],[130,58.7414024],[132,58.7756923],[134,58.8092627],[136,58.8421365],[138,58.8743357],[140,58.9058814],[142,58.9367936],[144,58.9670918],[146,58.9967946],[148,59.0259196],[150,59.0544841],[152,59.0825045],[154,59.1099965],[156,59.1369753],[158,59.1634556],[160,59.1894514],[162,59.2149763],[164,59.2400431],[166,59.2646646],[168,59.2888527],[170,59.3126192],[172,59.3359752],[174,59.3589317],[176,59.3814989],[178,59.4036871],[180,59.425506],[182,59.446965],[184,59.4680732],[186,59.4888393],[188,59.5092719],[190,59.5293791],[192,59.549169],[194,59.5686491],[196,59.587827],[198,59.6067097],[200,59.6253044],[202,59.6436177],[204,59.6616561],[206,59.6794261],[208,59.6969337],[210,59.7141849],[212,59.7311855],[214,59.7479411],[216,59.7644571],[218,59.7807387],[220,59.7967912],[222,59.8126194],[224,59.8282281],[226,59.8436222],[228,59.8588061],[230,59.8737842],[232,59.8885609],[234,59.9031403],[236,59.9175265],[238,59.9317234],[240,59.9457349],[242,59.9595647],[244,59.9732165],[246,59.9866938],[248,60],[250,60.0131385]],"c":"force3","w":2.4},{"t":"text","p":[114,50.3],"s":"Eₐ = 10 kJ/mol","c":"force3","size":10,"a":"start"},{"t":"plot","o":[90,250],"sx":2,"sy":3.6,"pts":[[0,16.1403682],[2,18.157982],[4,20.0264524],[6,21.7617479],[8,23.3776353],[10,24.8860466],[12,26.2973745],[14,27.6207134],[16,28.8640555],[18,30.0344535],[20,31.1381541],[22,32.1807103],[24,33.1670752],[26,34.1016806],[28,34.9885041],[30,35.8311256],[32,36.6327761],[34,37.3963788],[36,38.1245854],[38,38.8198064],[40,39.4842385],[42,40.119887],[44,40.7285872],[46,41.3120211],[48,41.8717337],[50,42.4091465],[52,42.9255694],[54,43.4222117],[56,43.9001917],[58,44.3605445],[60,44.8042304],[62,45.2321408],[64,45.6451049],[66,46.0438945],[68,46.4292293],[70,46.801781],[72,47.1621771],[74,47.511005],[76,47.8488146],[78,48.1761215],[80,48.4934097],[82,48.8011336],[84,49.0997209],[86,49.3895738],[88,49.6710715],[90,49.9445714],[92,50.2104108],[94,50.4689082],[96,50.7203647],[98,50.9650654],[100,51.2032799],[102,51.4352636],[104,51.6612589],[106,51.8814956],[108,52.0961919],[110,52.3055552],[112,52.5097825],[114,52.7090614],[116,52.9035702],[118,53.0934791],[120,53.2789499],[122,53.4601372],[124,53.6371882],[126,53.8102438],[128,53.9794381],[130,54.1448997],[132,54.3067513],[134,54.4651104],[136,54.6200892],[138,54.7717954],[140,54.9203322],[142,55.0657982],[144,55.2082883],[146,55.3478933],[148,55.4847003],[150,55.6187931],[152,55.7502521],[154,55.8791546],[156,56.0055748],[158,56.1295841],[160,56.2512512],[162,56.3706422],[164,56.4878207],[166,56.6028481],[168,56.7157833],[170,56.8266832],[172,56.9356028],[174,57.0425948],[176,57.1477103],[178,57.2509985],[180,57.352507],[182,57.4522816],[184,57.5503667],[186,57.646805],[188,57.741638],[190,57.8349057],[192,57.9266467],[194,58.0168984],[196,58.1056971],[198,58.1930778],[200,58.2790744],[202,58.3637198],[204,58.4470458],[206,58.5290831],[208,58.6098617],[210,58.6894105],[212,58.7677576],[214,58.8449302],[216,58.9209546],[218,58.9958565],[220,59.0696608],[222,59.1423915],[224,59.2140722],[226,59.2847254],[228,59.3543734],[230,59.4230376],[232,59.4907388],[234,59.5574973],[236,59.6233329],[238,59.6882646],[240,59.7523111],[242,59.8154905],[244,59.8778204],[246,59.939318],[248,60],[250,60.0598826]],"c":"force2","w":2.4},{"t":"text","p":[238,95.5],"s":"Eₐ = 50 kJ/mol","c":"force2","size":10,"a":"start"},{"t":"plot","o":[90,250],"sx":2,"sy":3.6,"pts":[[18,0.3897607],[20,2.5908673],[22,4.6698625],[24,6.6366427],[26,8.5000626],[28,10.2680691],[30,11.9478144],[32,13.5457534],[34,15.0677261],[36,16.5190297],[38,17.9044797],[40,19.2284638],[42,20.4949883],[44,21.7077186],[46,22.8700147],[48,23.9849625],[50,25.0554011],[52,26.0839468],[54,27.0730149],[56,28.0248385],[58,28.9414853],[60,29.8248725],[62,30.6767808],[64,31.4988655],[66,32.2926682],[68,33.0596258],[70,33.8010794],[72,34.5182825],[74,35.2124074],[76,35.8845521],[78,36.5357462],[80,37.1669558],[82,37.7790884],[84,38.3729975],[86,38.9494864],[88,39.5093117],[90,40.053187],[92,40.5817855],[94,41.0957432],[96,41.5956612],[98,42.0821081],[100,42.5556222],[102,43.0167135],[104,43.4658655],[106,43.903537],[108,44.3301634],[110,44.7461585],[112,45.1519156],[114,45.547809],[116,45.9341946],[118,46.3114117],[120,46.6797835],[122,47.0396183],[124,47.39121],[126,47.7348393],[128,48.0707744],[130,48.3992713],[132,48.7205751],[134,49.0349199],[136,49.34253],[138,49.6436201],[140,49.9383957],[142,50.227054],[144,50.5097839],[146,50.7867666],[148,51.0581761],[150,51.3241793],[152,51.5849367],[154,51.8406022],[156,52.0913241],[158,52.3372446],[160,52.5785008],[162,52.8152245],[164,53.0475427],[166,53.2755774],[168,53.4994464],[170,53.7192633],[172,53.9351372],[174,54.1471737],[176,54.3554745],[178,54.5601378],[180,54.7612583],[182,54.9589274],[184,55.1532336],[186,55.3442622],[188,55.5320957],[190,55.7168138],[192,55.8984938],[194,56.07721],[196,56.2530348],[198,56.4260379],[200,56.596287],[202,56.7638475],[204,56.9287828],[206,57.0911544],[208,57.2510218],[210,57.4084425],[212,57.5634727],[214,57.7161665],[216,57.8665765],[218,58.0147538],[220,58.1607478],[222,58.3046067],[224,58.4463772],[226,58.5861044],[228,58.7238326],[230,58.8596043],[232,58.9934612],[234,59.1254436],[236,59.2555909],[238,59.383941],[240,59.5105313],[242,59.6353976],[244,59.7585753],[246,59.8800983],[248,60],[250,60.1183127]],"c":"force4","w":2.4},{"t":"text","p":[258,130.2],"s":"Eₐ = 100 kJ/mol","c":"force4","size":10,"a":"start"},{"t":"line","p":[178,250,178,34],"c":"muted","w":1.1,"dash":true},{"t":"text","p":[182,242.8],"s":"surface of Titan","c":"muted","size":10,"a":"start"},{"t":"line","p":[330,250,330,34],"c":"muted","w":1.1,"dash":true},{"t":"text","p":[334,242.8],"s":"stratosphere","c":"muted","size":10,"a":"start"}]}
---
Ratio of the rate constant at a temperature $T$ to that at $298$ K, on a logarithmic scale, for three activation energies, according to the Arrhenius law with a factor $\sqrt T$. The temperature of the surface of Titan and that of its stratosphere are indicated.
:::

Reactions with high barriers are therefore frozen, and the chemistry of Titan proceeds by other routes: reactions between radicals, between ions and molecules, or of radicals with stable molecules, which have almost zero activation energies and stay fast even in the cold, as we saw for interstellar chemistry. The energy to create the radicals is supplied by ultraviolet light, which is plentiful at those altitudes.

::: legge Van ’t Hoff law
The equilibrium constant $K$ of a reaction with enthalpy $\Delta_rH$ depends on the temperature according to $\mathrm d\ln K/\mathrm dT=\Delta_rH/(RT^2)$; if $\Delta_rH$ is constant,

$$\ln\frac{K_2}{K_1}=-\frac{\Delta_rH}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right).$$

For an exothermic reaction, $\Delta_rH<0$, the equilibrium constant grows when the temperature decreases.
:::

Cold therefore has two opposite effects. Thermodynamics favours the products of exothermic reactions, such as the combination of fragments into larger molecules, and the equilibria shift a long way towards them. Kinetics instead makes all reactions with a barrier extremely slow. What forms on Titan therefore depends on which reactions have barrier-free routes, more than on the equilibrium constants.

::: errore A wrong sign
In example 10.1 Shaw applies the van ’t Hoff law to the formation of ozone, $\mathrm O+\mathrm O_2\rightarrow\mathrm O_3$, with $\Delta_rH=-106.47$ kJ/mol and $K=1.05$ at $298$ K, and obtains $K\approx8.85\cdot10^{-39}$ at $98$ K, concluding that in the cold the reaction favours the reactants. The sign is wrong: with a negative enthalpy $\ln K$ grows by about $87.7$ going from $298$ to $98$ K, and $K$ becomes about $1.3\cdot10^{38}$. The value given at $170$ K, $32.41$, is also in reality $\ln K$; the constant is about $1.2\cdot10^{14}$. In the cold the reaction favours the products, and the problem is the rate. The starting point too has to be corrected: from the NIST-JANAF tables we obtain $\Delta_rG\approx-68.6$ kJ/mol, so $K\approx10^{12}$ at $298$ K, and the constants in the cold turn out about a thousand billion times larger still.
:::

## The interior: an ocean or a slush? {#interno}

Shaw reports the models of the time, which predicted under the crust of ice an ocean of water and ammonia up to two hundred kilometres deep. In 2012 Luciano Iess and co-workers measured with Cassini how much Titan is deformed under the tide of Saturn along its slightly elliptical orbit. The Love number $k_2$, the quantity that expresses this deformability, turned out to be about $0.6$, too high for an entirely solid body. For more than ten years the accepted explanation has been a global ocean of water, probably very salty, under a crust of ice fifty to a hundred kilometres thick, and above layers of high-pressure ice that separate it from the rocky core, as on Ganymede.

In December 2025 Flavio Petricca, Baptiste Journaux and co-workers analysed the same data again, considering also the delay of the deformation with respect to the tidal force. They found that Titan reaches its maximum deformation about fifteen hours after the maximum of the force, and that it dissipates much more energy than a body with a global ocean would. According to their model, under the crust there is a thick layer of partly melted high-pressure ice, a sort of slush, in place of an open ocean, with pockets and channels of liquid water that, warmed by friction, might reach about twenty degrees. The total volume of liquid water would still be comparable to that of the Atlantic Ocean.

The question is open, and has consequences for habitability. Relatively warm pockets of water, close to the rocky core and fed by the organic molecules that come down from the surface through the ice, would be more concentrated environments than a dilute ocean, even though smaller and isolated. The measurements of Dragonfly on the surface, including a seismometer and the measurements of the electric field, may help to decide.

## Life in another solvent? {#solventi}

Liquid water is missing at the surface, and Titan offers a different solvent: the methane and ethane of the lakes. Is a life that uses these liquids in place of water possible? The difficulties are serious. Methane and ethane are **nonpolar** molecules: they dissolve hydrocarbons and other nonpolar molecules well, and very little of salts and polar molecules, including those on which the biochemistry of the Earth is based. At $94$ K reactions are slow, and little energy is available. The membranes of life on Earth, formed of lipids that expose their polar heads to water, would not form in a nonpolar solvent; inverted structures would be needed, with the polar parts on the inside. In the chapter [Membranes and protocells](unit:biology-03) we saw that the acrylonitrile membranes proposed in 2015, the azotosomes, would not form spontaneously according to later calculations.

There are advantages too. A nonpolar solvent does not hydrolyse polymers, while in water the bonds of proteins and nucleic acids tend to break; large molecules might therefore last a long time. And chemical energy exists: the atmosphere contains hydrogen, and the surface acetylene and ethane produced by photochemistry, which might react with the hydrogen and release energy.

::: approfondimento A hypothesis to be checked
In 2005 Christopher McKay and Heather Smith proposed that hypothetical organisms in the lakes of Titan might obtain energy from the reaction of acetylene with hydrogen, $\mathrm{C_2H_2}+3\,\mathrm{H_2}\rightarrow2\,\mathrm{CH_4}$, and predicted two observable traces: a decrease in hydrogen close to the ground and a scarcity of acetylene on the surface. In 2010 two analyses of the data of Cassini found a downward flux of hydrogen and an amount of acetylene at the ground smaller than expected. The authors themselves stressed that both results have non-biological explanations, such as chemical reactions on the surface or errors in the models; it is a good example of a testable prediction, and of the reason why a confirmed prediction is not enough to prove life.
:::

## Dragonfly {#dragonfly}

The dense atmosphere and weak gravity of Titan make flight much easier than on the Earth. To keep an object of a certain mass in flight a power is needed that grows with its weight and decreases with the density of the air: on Titan the weight is about seven times smaller and the air more than four times denser, and the power necessary turns out about forty times smaller. From this observation Dragonfly was born, the NASA mission selected in 2019 in the New Frontiers programme: a drone with eight rotors, as large as a car, powered by a radioisotope generator.

The launch is planned between 5 and 25 July 2028 on a Falcon Heavy rocket, and the arrival at Titan in 2034. Dragonfly will land among the dunes of the field called Shangri-La and, in the course of a mission of more than three years, will make flights of a few kilometres each as far as Selk crater, about $80$ km wide. Selk is a target chosen for astrobiology: the impact that formed it melted the ice of the crust, and the liquid water may have stayed in contact with the organic molecules of the surface for hundreds or thousands of years before freezing. It is the experiment in prebiotic chemistry that Titan has carried out on its own, mixing the products of photochemistry with liquid water.

Dragonfly carries a mass spectrometer able to analyse samples taken from the ground with a drill, a gamma-ray and neutron spectrometer to measure the elemental composition under the vehicle, meteorological instruments and a seismometer, and cameras to choose the landing places. It will look for molecules such as amino acids and nucleobases, measure their chirality and the distribution of their masses, and compare the chemistry of the dunes with that of the materials of Selk, which have been in contact with water.

## An experiment: what dissolves what {#esperienza}

The chemistry in a nonpolar solvent such as liquid methane is very different from that in water. Cooking oil and water allow us to see the difference.

::: metodo Water and oil as solvents
**Materials.** Six small transparent cups, water, seed oil, kitchen salt, sugar, paprika or turmeric powder, a teaspoon, washing-up liquid.

**Procedure.** Put water in three cups and oil in the other three. To one pair of cups, one of water and one of oil, add a pinch of salt; to the second pair a pinch of sugar; to the third a pinch of paprika or turmeric. Stir for a minute and leave to stand. Finally, to a glass with half water and half oil, add a drop of washing-up liquid and shake.

**Analysis.** Which substances dissolve in water and which in the oil? Which colour passes into the oil? What does the washing-up liquid do at the interface between oil and water? Which molecules of life on Earth would dissolve in a lake of methane?
:::

Salt and sugar, made of ions and of polar molecules, dissolve in water and stay at the bottom of the oil. The pigments of paprika and turmeric, long and barely polar molecules, colour the oil instead. The washing-up liquid has a polar head and a nonpolar tail, and stabilises droplets of oil in water or of water in oil, like the membranes and micelles of the chapter [Membranes and protocells](unit:biology-03). A lake of methane would dissolve hydrocarbons and nonpolar molecules, and almost nothing of the polar molecules and salts on which the biochemistry of the Earth is based: a life in that solvent would have to use entirely different molecules.

## Common mistakes {#errori}

::: errore Believing that the orange colour comes from the methane clouds
The colour comes from the haze of organic particles of the stratosphere. The methane clouds are rare and usually cover a small part of the sky.
:::

::: errore Thinking that cold prevents all chemistry
Reactions with high barriers are frozen, while those between radicals and between ions and molecules stay fast. The energy of ultraviolet light and of charged particles produces the radicals, and the photochemistry of Titan forms complex organic molecules.
:::

::: errore Confusing equilibrium with rate
For an exothermic reaction the equilibrium constant grows as the temperature decreases, while the reaction can become extremely slow. In the cold thermodynamics often favours the products, and kinetics decides what really forms.
:::

::: errore Taking the ocean of Titan for granted
The measurements of Cassini, interpreted for years as proof of a global ocean, were reinterpreted in 2025 as a layer of partly melted ice with pockets of liquid water. The question is open.
:::

::: errore Believing that a dense atmosphere requires a large planet
Titan has less mass than Mercury and an atmosphere with almost twice the mass of that of the Earth. What counts is the temperature, which makes the escape of the gases slow, and the origin of the gases.
:::

## Summary {#sintesi}

::: sintesi In short
- Titan has a radius of $2574.7$ km, a gravity of $1.352$ m/s$^2$ and a nitrogen atmosphere with about $5.7\%$ methane at the ground, at $93.65$ K and $1467$ hPa.
- The scale height $H=RT/(Mg)$ is about $20.6$ km, against $8.4$ km on the Earth; above every square metre there is more than ten times the mass of air on the Earth.
- The photochemistry of methane and nitrogen produces ethane, acetylene, hydrogen cyanide, benzene and a haze of organic particles, similar to tholins, which gives the orange colour.
- The greenhouse effect warms the surface by about $21$ K, the anti-greenhouse effect of the haze cools it by about $9$ K.
- A methane cycle produces clouds, rains, rivers and polar lakes of methane and ethane; at the equator there are dunes of organic material.
- At $94$ K reactions with high barriers are frozen, while the equilibrium of exothermic reactions shifts towards the products.
- The interior contains liquid water in a global ocean, according to the interpretation of 2012, or in pockets inside a partly melted layer, according to that of 2025.
- A life in liquid methane would require a different biochemistry; Dragonfly, with launch in 2028 and arrival in 2034, will study the chemistry of the dunes and of Selk crater.
:::

## Glossary {#glossario}

- **Scale height**: altitude over which the pressure of an isothermal atmosphere falls by a factor of $\mathrm e$.
- **Anti-greenhouse**: cooling of the surface caused by a layer that absorbs sunlight high up and emits it again into space.
- **Nonpolar**: said of a molecule with an almost uniform charge distribution, which dissolves other nonpolar molecules well.
- **Photochemistry**: chemistry started by the absorption of light, ultraviolet light in particular.
- **Van ’t Hoff law**: relation between the variation of the equilibrium constant and the temperature.
- **Love number**: quantity that measures how much a body is deformed under a tidal force.
- **Radical**: molecular fragment with an unpaired electron, very reactive.
- **Tholin**: reddish-brown organic solids produced by irradiating mixtures of nitrogen and methane.

## Exercises {#esercizi}

::: esercizio The scale height of Titan [base]
Calculate the scale height of a nitrogen atmosphere, $M=0.028$ kg/mol, at $94$ K with $g=1.352$ m/s$^2$.
>>> soluzione
We calculate

$$\begin{aligned}H&=\frac{RT}{Mg}=\frac{8.314\cdot94}{0.028\cdot1.352}\ \text{m}\\&\approx20.6\ \text{km}.\end{aligned}$$
:::

::: esercizio The scale height of the Earth [base]
Calculate the scale height of the atmosphere of the Earth with $T=288$ K, $M=0.029$ kg/mol and $g=9.81$ m/s$^2$.
>>> soluzione
We calculate

$$H=\frac{8.314\cdot288}{0.029\cdot9.81}\ \text{m}\approx8.4\ \text{km}.$$
:::

::: esercizio The air above a square metre [base]
The mass of air above every square metre is $p/g$. Calculate it for Titan, $p=146{,}700$ Pa and $g=1.352$ m/s$^2$, and for the Earth, $p=101{,}325$ Pa and $g=9.81$ m/s$^2$.
>>> soluzione
On Titan about $108{,}500$ kg, on the Earth about $10{,}330$ kg: more than ten times as much.
:::

::: esercizio The light that arrives [base]
With a solar flux of $1361$ W/m$^2$ at $1$ AU, what is the flux at $9.54$ AU? What fraction is it of that of the Earth?
>>> soluzione
$1361/9.54^2\approx15$ W/m$^2$, about $1.1\%$.
:::

::: esercizio Halved gravity [base]
How does the scale height change if gravity is halved, for the same temperature and composition? Calculate it for Titan with $g=0.676$ m/s$^2$.
>>> soluzione
It doubles, because $H$ is inversely proportional to $g$: about $41.3$ km.
:::

::: esercizio Dense air [base]
Calculate the density of the air at the ground of Titan with $\rho=pM/(RT)$, $p=146{,}700$ Pa, $T=93.65$ K and a mean molar mass of $0.0274$ kg/mol, and compare it with that of the Earth, about $1.23$ kg/m$^3$.
>>> soluzione
We calculate

$$\rho=\frac{146{,}700\cdot0.0274}{8.314\cdot93.65}\ \tfrac{\text{kg}}{\text{m}^3}\approx5.2\ \tfrac{\text{kg}}{\text{m}^3},$$

about four times that of the Earth.
:::

::: esercizio The equilibrium temperature [medio]
With a flux of $15.0$ W/m$^2$ and an albedo of $0.265$, calculate the equilibrium temperature of Titan with $\sigma T^4=S(1-A)/4$, $\sigma=5.67\cdot10^{-8}$ W/(m$^2$·K$^4$). By how much is the surface measured by Huygens warmer?
>>> soluzione
We calculate

$$T=\left[\frac{15.0\cdot0.735}{4\cdot5.67\cdot10^{-8}}\right]^{1/4}\ \text{K}\approx83.5\ \text{K},$$

about ten degrees less than the $93.65$ K measured.
:::

::: esercizio Cold and rate [medio]
With the Arrhenius formula with a factor $\sqrt T$ and $E_a=100$ kJ/mol, calculate the ratio of the rate constant at $92$ K to that at $298$ K, and of that at $170$ K to that at $298$ K.
>>> soluzione
We calculate

$$\begin{aligned}\frac{k(92)}{k(298)}&=\sqrt{\tfrac{92}{298}}\;\mathrm e^{-12{,}028\,(1/92-1/298)}\\&\approx0.556\cdot\mathrm e^{-90.4}\approx3\cdot10^{-40},\end{aligned}$$

and in the same way, at $170$ K, we obtain $0.755\cdot\mathrm e^{-30.4}\approx5\cdot10^{-14}$.
:::

::: esercizio Going up in the atmosphere [medio]
With the isothermal model and $H=20.6$ km, what is the pressure at an altitude of $10$ km on Titan, starting from $1.467$ bar? At what altitude does the pressure fall to $1\%$ of the value at the ground, on Titan and on the Earth?
>>> soluzione
$p=1.467\,\mathrm e^{-10/20.6}\approx0.90$ bar. The pressure falls to $1\%$ at $H\ln100$: about $95$ km on Titan and about $39$ km on the Earth.
:::

::: esercizio The bottom of Ligeia Mare [medio]
Calculate the pressure at the bottom of Ligeia Mare, $160$ m deep, with a liquid density of about $450$ kg/m$^3$ and an atmospheric pressure of $146{,}700$ Pa.
>>> soluzione
We calculate

$$\begin{aligned}p&=146{,}700+450\cdot1.352\cdot160\ \text{Pa}\\&\approx2.44\cdot10^5\ \text{Pa},\end{aligned}$$

about $2.4$ bar.
:::

::: esercizio Fast and slow molecules [medio]
Calculate the root mean square speed $\sqrt{3RT/M}$ of nitrogen and of molecular hydrogen at $94$ K, and compare them with the escape velocity of Titan, about $2.64$ km/s.
>>> soluzione
For nitrogen $\sqrt{3\cdot8.314\cdot94/0.028}\approx290$ m/s, for hydrogen about $1080$ m/s. Both are smaller than the escape velocity, and hydrogen, which is faster, has many more molecules in the fast tail of the distribution and escapes, as observed.
:::

::: esercizio Flying on Titan [medio]
For a helicopter the power necessary to hover grows as $W^{3/2}/\sqrt\rho$, where $W$ is the weight and $\rho$ the density of the air. With $g=1.352$ m/s$^2$ and $\rho=5.2$ kg/m$^3$ on Titan, $g=9.81$ m/s$^2$ and $\rho=1.225$ kg/m$^3$ on the Earth, what power ratio is obtained for the same vehicle?
>>> soluzione
The ratio is

$$\begin{aligned}&\left(\frac{1.352}{9.81}\right)^{3/2}\sqrt{\frac{1.225}{5.2}}\\&\quad\approx0.051\cdot0.49\approx0.025,\end{aligned}$$

about forty times less power than on the Earth.
:::

::: esercizio Ammonia in the cold [avanzato]
The atmosphere of Titan contains nitrogen and a small fraction of hydrogen, and yet the infrared spectrometer of Cassini looked in vain for ammonia in the stratosphere. The NIST-JANAF tables give for gaseous ammonia at $298$ K $\Delta_fH=-45.90$ kJ/mol and $\Delta_fG=-16.37$ kJ/mol. For the reaction

$$\mathrm N_2+3\,\mathrm H_2\rightarrow2\,\mathrm{NH_3}$$

calculate $K$ at $298$ K and, with the van ’t Hoff law, at $100$ K. Compare the result with the value of the tables at $100$ K, $\log_{10}K\approx35.6$, and explain why ammonia is missing on Titan.
>>> soluzione
For two moles of ammonia $\Delta_rG=-32.73$ kJ/mol, so

$$\ln K_{298}=\frac{32{,}730}{8.314\cdot298}\approx13.2,$$

and $K\approx5\cdot10^{5}$. With $-\Delta_rH/R\approx11{,}040$ K,

$$\begin{aligned}\ln K_{100}&\approx13.2+11{,}040\left(\tfrac{1}{100}-\tfrac{1}{298}\right)\\&\approx13.2+73.4\approx86.6,\end{aligned}$$

that is, $\log_{10}K\approx37.6$. The value of the tables is about a hundred times smaller, because between $298$ and $100$ K the reaction enthalpy changes, while the van ’t Hoff law treats it as constant. In both cases the cold strongly favours ammonia. What is missing is the route: breaking the triple bond of nitrogen requires a catalyst and temperatures of a few hundred degrees, as in the Haber-Bosch process, and at $94$ K the reaction is in practice at a standstill.
:::

::: esercizio Who escapes from the atmosphere [avanzato]
The Jeans parameter $\lambda=GMm/(kTr)$ compares the gravitational energy of a molecule with the thermal energy at the altitude from which molecules escape. Calculate it for nitrogen, methane and hydrogen at $r=4075$ km from the centre, that is, at an altitude of about $1500$ km, with $T=150$ K and a mass of Titan of $1.345\cdot10^{23}$ kg. Molecules escape appreciably when $\lambda$ is smaller than about $10$-$15$.
>>> soluzione
With $m=M_\text{mol}\cdot1.66\cdot10^{-27}$ kg we obtain $\lambda\approx49$ for nitrogen, $28$ for methane and $3.5$ for hydrogen: nitrogen and methane stay, hydrogen escapes rapidly.
:::

::: esercizio The mass of the atmosphere [avanzato]
Multiplying the mass per square metre, about $108{,}500$ kg, by the surface of Titan, calculate the total mass of the atmosphere and compare it with that of the Earth, about $5.15\cdot10^{18}$ kg.
>>> soluzione
The surface is $4\pi\cdot(2.5747\cdot10^6)^2\approx8.33\cdot10^{13}$ m$^2$, and the mass about $9.0\cdot10^{18}$ kg, about $1.75$ times that of the Earth, even though the surface of Titan is less than a sixth of that of the Earth.
:::

::: esercizio Slow rain [avanzato]
A drop falling at terminal velocity balances weight and air resistance, $mg\approx\tfrac12 C\rho_\text{air}Av^2$. For drops of the same shape and size, the terminal velocity therefore scales as $\sqrt{\rho_\text{liq}\,g/\rho_\text{air}}$. Compare a methane drop on Titan, $\rho_\text{liq}=450$ kg/m$^3$, $g=1.352$ m/s$^2$, $\rho_\text{air}=5.2$ kg/m$^3$, with a water drop on the Earth, $1000$ kg/m$^3$, $9.81$ m/s$^2$ and $1.23$ kg/m$^3$.
>>> soluzione
The ratio is

$$\begin{aligned}&\sqrt{\frac{450\cdot1.352/5.2}{1000\cdot9.81/1.23}}\\&\quad\approx\sqrt{\frac{117}{7976}}\approx0.12:\end{aligned}$$

the drops of Titan fall about eight times more slowly, like snowflakes on the Earth.
:::

## Sources {#fonti}

The text, figures, examples and exercises of this chapter are original. For the choice and order of the topics the main reference is A. M. Shaw, *Astrochemistry: From Astronomy to Astrobiology*, Wiley, 2006, chapter 10, written in the summer of 2005, before the main results of Cassini and Huygens; the data come from the following primary sources, with the thermodynamic quantities of the NIST-JANAF tables. Some statements by Shaw have been corrected: the orange colour of Titan comes from the organic haze, and the methane clouds contribute little to it (§10.1); in example 10.1 the van ’t Hoff law is applied with the wrong sign, and the correct values, starting from the same constant at $298$ K, are $K\approx1.3\cdot10^{38}$ at $98$ K and $K\approx1.2\cdot10^{14}$ at $170$ K; the starting constant, $1.05$, is in turn far from the value of the tables, about $10^{12}$ (§10.3); the ocean of water and ammonia two hundred kilometres deep is a pre-Cassini model, debated today (§10.2 and §10.6); Titan is the only moon with a dense atmosphere, while Venus, Mars and the giant planets also have important atmospheres (summary of chapter 10).

1. M. Fulchignoni and co-workers, *Nature* 438, 785 (2005): temperature and pressure measured by Huygens; H. B. Niemann and co-workers, *Nature* 438, 779 (2005) and *Journal of Geophysical Research* 115, E12006 (2010): the composition of the atmosphere and the isotopes; M. G. Tomasko and co-workers, *Nature* 438, 765 (2005): the images of the descent.
2. Y. L. Yung, M. Allen, J. P. Pinto, *Astrophysical Journal Supplement* 55, 465 (1984): the photochemistry of Titan; J. H. Waite and co-workers, *Science* 316, 870 (2007): the heavy ions of the upper atmosphere; C. Sagan, B. N. Khare, *Nature* 277, 102 (1979): tholins.
3. M. W. Chase Jr., *NIST-JANAF Thermochemical Tables*, 4th edition, *Journal of Physical and Chemical Reference Data*, Monograph 9 (1998), tables of ozone, atomic oxygen and ammonia; C. A. Nixon and co-workers, *Faraday Discussions* 147, 65 (2010): the upper limits for ammonia in the stratosphere of Titan.
4. C. P. McKay, J. B. Pollack, R. Courtin, *Science* 253, 1118 (1991): greenhouse and anti-greenhouse effects.
5. E. R. Stofan and co-workers, *Nature* 445, 61 (2007): the lakes; M. Mastrogiuseppe and co-workers, *Geophysical Research Letters* 41, 1432 (2014): the depth of Ligeia Mare; R. H. Brown and co-workers, *Nature* 454, 607 (2008): the ethane of Ontario Lacus; E. P. Turtle and co-workers, *Science* 331, 1414 (2011): the rains; R. D. Lorenz and co-workers, *Science* 312, 724 (2006): the dunes.
6. L. Iess and co-workers, *Science* 337, 457 (2012): the tide of Titan; F. Petricca and co-workers, *Nature* (2025): the partly melted interior.
7. C. P. McKay, H. D. Smith, *Icarus* 178, 274 (2005): the hypothesis of life in methane; D. F. Strobel, *Icarus* 208, 878 (2010) and R. N. Clark and co-workers, *Journal of Geophysical Research* 115, E10005 (2010): hydrogen and acetylene.
8. R. D. Lorenz and co-workers, *Johns Hopkins APL Technical Digest* 34, 374 (2018): the Dragonfly mission; R. D. Lorenz and co-workers, *Planetary Science Journal* 2, 24 (2021): the landing site close to Selk crater.
