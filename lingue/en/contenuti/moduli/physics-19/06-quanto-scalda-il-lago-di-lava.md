---
id: m06
titolo: How much the lava lake heats
sottotitolo: Estimate of the power that a lava lake radiates into the space around it, starting from the Stefan–Boltzmann law, of the distance to which a silvered suit can approach, of the time in which the first crust forms and of the comparison with the needs of the whole colony
tipo: stima
livello: applica
minuti: 35
luogo: raro:lava
concetti: heat radiation; latent heat and phase changes; convection; thermal conduction
fonti: Book of the galaxy, chapter “Heat and heat capacity”, paragraph “Energy transfer: conduction, convection and radiation”
c-rl: 0.9*5.67e-8*1450^4/1000
c-ar: pi*75^2
c-P: 0.9*5.67e-8*1450^4*pi*75^2/1e9
c-i3: 0.9*5.67e-8*1450^4*pi*75^2/(2*pi*300^2)/1000
c-i1: 0.9*5.67e-8*1450^4*pi*75^2/(2*pi*1000^2)/1000
c-ts: 0.05*0.9*5.67e-8*1450^4*pi*75^2/(2*pi*300^2)
c-cr: 2700*0.01*4e5/(0.9*5.67e-8*1450^4)
c-rc: (900/1450)^4*100
c-sun: flux*1361/1000
c-qcv: 20*(1450-T)/1000
c-fcv: 20*(1450-T)/(0.9*5.67e-8*1450^4)*100
---
## The glow over the caldera {#bagliore}

The Lacus ignis Silza opens at the bottom of a caldera, an hour’s rover journey from the plateau of {{colonia}}. At night its red glow lights up the low clouds, and from far away it looks like a dawn standing still. Itzel Ramírez has been studying it for years with an automatic station on the rim of the caldera, and has asked Wanjiru Kamau to design a suit with which to go down to a few hundred metres from the shore, to take samples of gas.

Wanjiru begins with an estimate. The question is simple: how much energy does the lake radiate, and how much of it reaches someone who approaches it?

## The power per square metre {#superficie}

The surface of the lake is made of molten basaltic lava, at a temperature of about 1450 K, a little less than 1200 °C. Itzel has measured it with an optical pyrometer, and its emissivity is about 0.9. By the Stefan–Boltzmann law, every square metre of molten lava emits

$$\varepsilon\,\sigma\,T^4 \approx 0.9 \times 5.67 \times 10^{-8} \times 1450^4 \approx {{rl|0}}\ \text{kW/m}^2.$$

It is an enormous power. For comparison, the light of the star that arrives at the top of the planet’s atmosphere brings about {{sun|1}} kW/m², and at ground level, beneath the clouds, much less.

## The power of the lake {#lago}

The lake is almost circular, with a diameter of about 150 metres, and a surface of about {{ar|0}} square metres. If the whole surface were molten lava, the lake would radiate in all

$$P \approx {{P|1}}\ \text{GW}.$$

Wanjiru compares the number with the needs of the colony, which between cooling, kitchens, workshops and lights are around a megawatt. The lake radiates thousands of times more. A tiny fraction of that energy, if it could be collected, would be enough for the whole colony; the problem is that it comes in the form of infrared radiation spread in all directions, difficult to capture.

## At what distance {#distanza}

To estimate how much radiation arrives at a certain distance, Wanjiru makes a crude approximation: she treats the lake as a small source that radiates into a half-space, above the ground. At a distance $d$ much greater than the lake, the power is distributed over a hemisphere of area $2\pi d^2$.

At 300 metres from the centre of the lake, the irradiance is about

$$I \approx \frac{P}{2\pi d^2} \approx {{i3|1}}\ \text{kW/m}^2,$$

and at a kilometre it drops to about {{i1|2}} kW/m². The approximation overestimates a little, because it ignores the angle at which the surface of the lake is seen from the rim, and because the carbon dioxide of the air absorbs part of the radiation in some bands of the infrared; for a cautious estimate it is good enough.

At 300 metres, a suit with one square metre of surface turned towards the lake and an outer emissivity of 0.05 would absorb about {{ts|0}} watts of radiation. It is a bearable load, to be added to that of convection and of physical work; the cooling circuit of the suit, once strengthened, can dispose of it. Closer in, at a hundred metres, the irradiance would be nine times greater, and the suit would have to be protected with a reflecting screen carried by hand.

## The crust {#crosta}

Itzel adds an observation. The surface of the lake is molten only in some areas; elsewhere plates of dark, colder crust are floating. The crust forms because the lava that comes to the surface loses heat by radiation so quickly that it solidifies.

Wanjiru estimates how quickly. To solidify a layer of one centimetre of lava, with a density of about 2700 kg/m³, the latent heat of crystallisation has to be taken from it, about 400 kJ/kg: for every square metre, about 27 kg times 400 kJ, almost eleven million joules. At the rate of {{rl|0}} kW/m², the surface loses them in about {{cr|0}} seconds.

The first centimetre of crust therefore forms in less than a minute. The next layer requires much more time, because the crust already formed insulates the lava beneath: the heat has to cross it by conduction, and the surface of the crust cools down. A crust with its surface at 900 K radiates just {{rc|0}} per cent of what the molten lava radiates. This is why the lake, as a whole, radiates less than the initial estimate: the areas of molten lava are the cracks between the plates, where the crust breaks and sinks.

## The other roads {#convezione}

Itzel asks whether the lake loses heat only by radiation. Wanjiru answers that convection carries away its share too: the air in contact with the lava warms up by hundreds of degrees, becomes much less dense and rises in a plume that, on calm nights, can be seen shimmering above the caldera. In the planet’s dense air the exchange coefficient for natural convection above such a hot surface may reach about twenty W/(m²·K).

With a difference in temperature of about a thousand kelvins between the lava and the air, convection carries away about {{qcv|0}} kW/m², about {{fcv|0}} per cent of what goes by radiation. The fourth power of the temperature makes radiation dominant for very hot bodies, while for bodies close to the ambient temperature, such as suits or leaves, it is convection that counts most.

The hot plume does, however, have a practical importance for Itzel’s descent: it carries with it the gases that come out of the lava, and the wind may push it towards the rim of the caldera. The suit must therefore stay upwind, where the air comes from the plain instead of from the lake.

## The balance sheet of the estimate {#bilancio}

Wanjiru sums up the estimate in a few lines. The lake radiates powers of the order of a gigawatt, thousands of times the needs of the colony. At three hundred metres the irradiance is a few kilowatts per square metre, bearable with a reflecting suit. The crust reduces the real power, perhaps by a factor of two or three, depending on how much of the surface is covered. The uncertainties are large, but the order of magnitude is enough to decide: the suit can be made, and the descent will be made to three hundred metres, with a screen in reserve.

## Summary {#riassunto}

By the Stefan–Boltzmann law, molten lava at about 1450 K radiates more than two hundred kilowatts per square metre, and a lake 150 metres in diameter radiates powers of the order of a gigawatt. Treating the lake as a source that radiates into a half-space, the irradiance falls like the inverse of the square of the distance: at three hundred metres it is a few kilowatts per square metre. A suit with a low emissivity absorbs a few hundred watts of it. The crust forms in less than a minute, because the lava loses a lot of heat by radiation, and a colder crust radiates much less, reducing the real power of the lake.

## Check questions {#controllo}

::: esercizio Twice the distance [base]
If Itzel moves away from the lake from 300 to 600 metres, by how much does the irradiance that she receives fall?
>>> soluzione
By a factor of four, because it falls like the inverse of the square of the distance.
:::

::: esercizio The colder lava [medio]
By how much does the power radiated by one square metre of lava fall if its temperature drops from 1450 to 1200 K?
>>> soluzione
The ratio is $(1200/1450)^4 \approx 0.47$: the power is reduced to less than half.
:::

::: esercizio The black suit [medio]
With a black outer surface, of emissivity 0.95, how much radiation would the suit absorb at 300 metres, on the square metre turned towards the lake?
>>> soluzione
About nineteen times more than the silvered one: $0.95 \times {{i3|1}}$ kW, that is several kilowatts, too many for any portable cooling circuit.
:::
