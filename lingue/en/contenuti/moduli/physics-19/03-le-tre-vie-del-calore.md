---
id: m03
titolo: The three roads of heat
sottotitolo: Field chapter in the deepest tunnel of the mine, where the rock is above a hundred degrees and the miners work in cooled suits, on conduction and Fourier’s law, on thermal resistances in series, on convection in dense air, on radiation and the Stefan–Boltzmann law and on Newton’s cooling
tipo: capitolo
livello: approfondisci
minuti: 60
luogo: sito:miniera
concetti: thermal conduction; convection; heat radiation; Newton's cooling; thermal inertia
fonti: Book of the galaxy, chapter “Heat and heat capacity”, paragraph “Energy transfer: conduction, convection and radiation”
c-tr: Tc+0.035*400
c-qg: 2*0.035*1000
c-qs: flux*1361*(1-albedo)/4
c-qw: 0.05*(Tc-30)/0.2
c-Qh: 2000*0.05*(Tc-30)/0.2/1000
c-Qs: 60*2*(Tc-35)/1000
c-ra: 5.67e-8*(Tc+0.035*400+273.15)^4
c-rb: 5.67e-8*308^4
c-rn: 5.67e-8*(Tc+0.035*400+273.15)^4-5.67e-8*308^4
c-trk: Tc+0.035*400+273.15
c-rbb: round(2*(5.67e-8*(Tc+0.035*400+273.15)^4-5.67e-8*308^4)/10)*10
c-U: 1/(1/60+0.02/0.03)
c-Qi: 1/(1/60+0.02/0.03)*2*(Tc-35)
c-rl: 0.05*(5.67e-8*(Tc+0.035*400+273.15)^4-5.67e-8*308^4)*2
c-tau: 0.3*4180/(10*0.03)/60
c-t30: Tc+0.035*400-(Tc+0.035*400-10)*exp(-30/(0.3*4180/(10*0.03)/60))
---
## The hot tunnel {#galleria}

The Fodina Lito works a vein of copper in the basalt, beneath the plateau of {{colonia}}. Wanjiru Kamau goes down there with Lukas Steiner to check the cooling plant of the deepest tunnel, at four hundred metres. Up above, the planet’s air is at {{Tc|0}} degrees; down here the rock is hotter still, because the temperature grows by about 35 degrees for every kilometre of depth, and the walls of the tunnel are at around {{tr|0}} degrees.

The miners work in cooled suits, with a circuit of cool water running in a network of small tubes sewn into the undersuit. Wanjiru has to establish how much cooling power each suit needs, and to do so she has to add up the heat that reaches the miner’s body by three different roads: conduction, convection and radiation.

## Conduction {#conduzione}

Conduction is the passage of heat through a material at rest, from the hot parts to the cold ones, as an effect of the collisions between molecules or of the vibrations of the atoms. The French physicist Joseph Fourier wrote its law at the beginning of the nineteenth century: through a slab of thickness $L$ and area $A$, with a difference in temperature $\Delta T$ between its two faces, the thermal power that passes is

$$\dot{Q} = \frac{k\,A\,\Delta T}{L},$$

where $k$ is the thermal conductivity of the material, in watts per metre and per kelvin. Metals conduct extremely well: copper has a conductivity of about 400 W/(m·K). Basalt has about 2, wood about 0.12, the mycelium panels of the modules around 0.05. Gases conduct little: the nitrogen of the air outside about 0.03, while helium, with its light, rapid atoms, reaches about 0.15.

Conduction also explains the heat that rises from the rock. With an increase of 35 degrees per kilometre and a conductivity of about 2 W/(m·K), the geothermal flux is about {{qg|0}} milliwatts per square metre, a value close to the average one for the Earth. It is very little compared with the approximately {{qs|0}} watts per square metre that the surface receives on average from the star, and this is why the temperature of the ground is decided by the star. The deep rock is hot because its heat comes out slowly, through hundreds of metres of insulating basalt.

## Resistances in series {#resistenze}

A wall made of several layers is treated as a series of resistances. Each layer has a thermal resistance $R = L/(kA)$, and the resistances of layers crossed one after the other add up, like electrical resistances in series. The power that passes is the difference in temperature divided by the total resistance.

The walls of the modules of {{colonia}} are made of twenty centimetres of mycelium panels. With a difference of {{Tc|0}} − 30 degrees between outside and inside, every square metre lets in about

$$q = \frac{k\,\Delta T}{L} \approx \frac{0.05 \times ({{Tc|0}} - 30)}{0.2} \approx {{qw|0}}\ \text{W/m}^2.$$

For the two thousand square metres of walls and roofs of the colony, this makes about {{Qh|0}} kW that Wanjiru has to pump out without a break, day and night, on top of the heat produced inside.

## Convection {#convezione}

Convection is the transport of heat by a moving fluid. A fluid in contact with a hot surface warms up, moves and carries the heat away; a hot fluid that brushes a cold surface warms it. The motion may be spontaneous, because hot fluid is less dense and rises, or forced by a fan or by the wind. The power exchanged is written with Newton’s law of cooling,

$$\dot{Q} = h\,A\,(T_s - T_\infty),$$

where $h$ is an exchange coefficient that depends on the fluid, on its velocity and on the shape of the surface.

In the Earth’s air, with a light wind, $h$ is a few tens of W/(m²·K). In the planet’s air it is much larger, because at the same velocity every cubic metre of air brings with it a mass fifteen times greater and a heat capacity just as large. For the tunnels, where the fans move the air, Wanjiru uses a value of 60 W/(m²·K). A suit of two square metres, with its surface at 35 degrees, would receive about {{Qs|1}} kW by convection: an enormous power, that of three electric heaters turned up to the maximum.

## Radiation {#irraggiamento}

Every body emits electromagnetic radiation, in a quantity that grows with the fourth power of the absolute temperature. For a body that absorbs and emits everything, a black body, the power emitted per square metre is $\sigma T^4$, with $\sigma = 5.67 \times 10^{-8}$ W/(m²·K⁴), the Stefan–Boltzmann constant. Real bodies emit a fraction $\varepsilon$ of that value, the emissivity, between zero and one.

Between a body and the surroundings that enclose it, at temperature $T_a$, the net power exchanged is

$$P = \varepsilon\,\sigma\,A\,(T^4 - T_a^4).$$

The walls of the tunnel, at about {{trk|0}} K, radiate about {{ra|0}} W/m²; a body at 35 °C, that is 308 K, emits about {{rb|0}} of them. A black body at 35 °C would therefore receive about {{rn|0}} W net per square metre from the radiation of the walls alone. Radiation does without a medium and crosses even a vacuum: it is the way in which the star warms the planet.

## The miners’ suit {#tuta}

The air that the fans bring from the surface is at {{Tc|0}} degrees, the walls at about {{tr|0}}. Adding up the three roads, an unprotected suit would receive several kilowatts. The miners’ suit lets through a few hundred watts, thanks to two devices.

The first is an insulating layer of two centimetres, with a conductivity of about 0.03 W/(m·K), between the outer surface and the body. The layer adds a thermal resistance in series with that of convection, and the overall coefficient drops from 60 to about {{U|1}} W/(m²·K). The power that reaches the body by this road drops to about {{Qi|0}} watts: forty times less.

The second is the outer surface, silvered, with an emissivity of about 0.05. It reflects almost all the radiation of the walls, and the heat that it absorbs by radiation drops to about {{rl|0}} watts for the two square metres of the suit, instead of the approximately {{rbb|0}} of a black body. To this is added the heat produced by the miner, who generates a few hundred watts while working: the water circuit of the undersuit has to carry away about five hundred watts in all.

## Inside the modules {#elio}

Conduction also explains a sensation that all newcomers notice on entering the modules. The air inside is a mixture of helium and oxygen at almost twenty bar, kept at thirty degrees, and yet on first entering it seems as cool as a cellar. The skin loses heat to the gas that touches it by conduction and convection, and helium conducts heat about five times better than nitrogen; what is more, at that pressure, every cubic metre of gas has a heat capacity many times greater than that of the Earth’s air. At the same temperature, the body gives up heat much more quickly than in ordinary air.

The divers who work in saturation on Earth know the effect well: in their chambers, filled with helium, the temperature has to be kept at around thirty degrees so that they do not feel cold. Wanjiru Kamau makes use of the same property in the colony’s cooling circuit, where helium carries heat from the rooms to the exchangers much better than the Earth’s air would.

## Newton’s cooling {#newton}

Newton’s law has a useful consequence. A body that exchanges heat with its surroundings by convection alone, and that has a heat capacity $C$, approaches the temperature of the surroundings exponentially: the difference in temperature is reduced by the same factor in equal times, with a characteristic time $\tau = C/(hA)$.

A flask of cool water of 300 grams, left in the tunnel with a surface of 0.03 m² and an exchange coefficient of 10 W/(m²·K), has a characteristic time of about {{tau|0}} minutes. After that time the difference between its temperature and that of the air has been reduced to about a third. The miners know this, and keep their flasks in the refrigerated box of the trolley.

## Summary {#riassunto}

Heat passes by three roads. Conduction crosses materials at rest according to Fourier’s law, $\dot{Q} = kA\Delta T/L$; the layers of a wall behave like thermal resistances in series. Convection is transport by a moving fluid, with $\dot{Q} = hA(T_s - T_\infty)$, and in the planet’s dense air the coefficient $h$ is very large. Radiation follows the Stefan–Boltzmann law, $P = \varepsilon\sigma A(T^4 - T_a^4)$, and crosses even a vacuum. An effective suit adds an insulating layer and a reflecting surface. A body that exchanges heat by convection approaches the ambient temperature exponentially, with a characteristic time $C/(hA)$.

## Check questions {#controllo}

::: esercizio The thicker wall [base]
If the walls of the modules were 40 centimetres thick instead of 20, how would the heat coming in change?
>>> soluzione
The thermal resistance doubles, and the power coming in is halved.
:::

::: esercizio Doubling the temperature [medio]
By how much does the power emitted by a black body grow if its absolute temperature doubles?
>>> soluzione
It grows by a factor of $2^4 = 16$.
:::

::: esercizio Two layers [medio]
A wall is made of 10 cm of wood, with $k = 0.12$ W/(m·K), and of 10 cm of mycelium, with $k = 0.05$ W/(m·K). What power crosses one square metre with a difference of 50 degrees?
>>> soluzione
The resistances per square metre are $0.10/0.12 \approx 0.83$ and $0.10/0.05 = 2$ m²·K/W, in all 2.83. The power is $50/2.83 \approx 18$ W.
:::

::: esercizio The flask [avanzato]
A flask at 10 °C is left near the walls of the tunnel, where the air has warmed up to about {{tr|0}} °C, with a characteristic time of {{tau|0}} minutes. What temperature does it reach after half an hour?
>>> soluzione
The initial difference, about {{tr|0}} − 10 degrees, is reduced by the factor $e^{-30/\tau}$. With $\tau \approx {{tau|0}}$ minutes the factor is about 0.65: after half an hour the flask has gone about a third of the way and is at around {{t30|0}} °C.
:::
