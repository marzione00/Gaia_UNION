---
id: m06
titolo: The price of compressed air
sottotitolo: Estimate, in the pressurised tunnel of the mine, of how much electrical energy the compressor spends for every cubic metre of air and of how much of it really reaches the pneumatic drills, by way of adiabatic compression, cooling in the tanks, expansion in the tools and the frost that forms at the exhaust
tipo: stima
livello: applica
minuti: 35
luogo: sito:miniera
concetti: adiabatic processes; isothermal processes; thermodynamic work; entropy production and quality of energy; first law of thermodynamics
fonti: Book of the galaxy, chapter “Thermodynamics and efficiency”, paragraphs “Elementary transformations” and “Four ideal processes read on the $p$–$V$ plane”
c-wi: 1e5*ln(7)/1000
c-wa: 3.5*1e5*(7^(0.4/1.4)-1)/1000
c-we: 3.5*1e5*(7^(0.4/1.4)-1)/0.75/1000
c-t2: 295*7^(0.4/1.4)-273.15
c-wx: 3.5*1e5*(1-(1/7)^(0.4/1.4))/1000
c-wp: 6e5/7/1000
c-wu: 0.7*6e5/7/1000
c-eta: 0.7*6e5/7/(3.5*1e5*(7^(0.4/1.4)-1)/0.75)*100
c-tx: 295*(1/7)^(0.4/1.4)-273.15
---
## The drills in the tunnel {#martelli}

The Fodina Moli works a vein of potassium salts beneath the dunes, a few kilometres from {{colonia}}. The main tunnel is pressurised with the air of the modules, and the miners work there without suits. To drill the rock they use pneumatic drills, fed by a network of pipes of compressed air at 7 bar. The air comes from an electric compressor at the entrance of the tunnel, passes into a large tank and runs along the pipes to the tools.

Tendai Moyo, who has to share the energy of the power station among all the uses of the colony, has asked Hamid Rahimi for an estimate: how much of the electrical energy that goes into the compressor really reaches the tip of the drills? Hamid makes one with Fatou Ndiaye, following a cubic metre of air along its path.

## The compression {#compressione}

The compressor draws in a cubic metre of the tunnel’s air, at 100 kPa and 295 K, and takes it to 700 kPa. If it could compress it slowly, keeping it at constant temperature, the work needed would be that of an isothermal:

$$W_\text{iso} = p_1V_1\ln\frac{p_2}{p_1} = 10^5 \times 1 \times \ln 7 \approx {{wi|0}}\ \text{kJ}.$$

A real compressor works quickly, and the compression is almost adiabatic. The work of an ideal adiabatic compression, with $\gamma = 1.4$, is greater:

$$W_\text{ad} = \frac{\gamma}{\gamma - 1}\,p_1V_1\left[\left(\frac{p_2}{p_1}\right)^{(\gamma-1)/\gamma} - 1\right] \approx {{wa|0}}\ \text{kJ}.$$

At the outlet the air is at about {{t2|0}} °C. The real compressor, with its friction, its valves and its electric motor, has an efficiency of about 75 per cent with respect to the ideal adiabatic compression, and draws from the grid about {{we|0}} kJ for every cubic metre of air taken in.

## The tank {#serbatoio}

The hot air passes into the tank and into the pipes, where it cools down to the temperature of the tunnel, keeping its pressure. It is the point at which the largest part of the energy is lost, without any part breaking or wearing out: the heat of the compression goes out through the walls of the tank and warms the tunnel, and the cold compressed air has by now less capacity to do work than it had when it had just come, hot, out of the compressor.

The greatest work that the cold air at 7 bar could give back, by expanding slowly to 1 bar at constant temperature, is equal to that of the isothermal compression, about {{wi|0}} kJ. Already at this point, in the most favourable case, more than a third of the electrical energy spent has been lost.

## The tool {#attrezzo}

In the pneumatic drill the air does not expand slowly. A simple drill fills a cylinder with air at 7 bar, which pushes a piston against the pressure of the tunnel, and then discharges it. In a cubic metre of air taken in, compressed to a seventh of its volume, there are about 0.14 cubic metres of air at 7 bar. Pushing a piston at constant pressure, with a difference of 6 bar with respect to the outside, the air does a work of about

$$W = (p_2 - p_1)\,V_2 \approx {{wp|0}}\ \text{kJ}.$$

Part of this work is lost in the friction of the drill and in the rebound of the piston; with a mechanical efficiency of about 70 per cent, about {{wu|0}} kJ reach the tip.

## The balance {#bilancio}

The result of the estimate is that of the {{we|0}} kJ of electricity spent for every cubic metre of air, about {{wu|0}} reach the rock: {{eta|0}} per cent. It is a value in line with those that engineers find in plants on Earth, where compressed air is considered one of the most expensive ways of carrying energy. An electric drill, fed by the same grid, would bring more than three quarters of the energy to its tip.

The losses are distributed along the whole path, and each of them is an irreversible process that produces entropy: the exchange of heat between the hot air and the tank, through a large difference in temperature; the passage of the air through valves and constrictions; the incomplete expansion in the drill, which discharges into the tunnel air that is still compressed; friction. The first law is respected at every point, because all the electrical energy ends up as heat in the tunnel; the second law measures how much of it has been degraded.

## The frost at the exhaust {#gelo}

Fatou notices something curious: the exhaust of the drills is cold, and on the dampest days in the tunnel it is covered with frost. Hamid explains that a more efficient drill would let the air expand in the cylinder before discharging it, obtaining more work from it. A complete adiabatic expansion from 7 to 1 bar would give about {{wx|0}} kJ instead of {{wp|0}}, but it would cool the air down to about {{tx|0}} °C. Even the partial expansion of real drills cools the exhaust below zero, and the moisture of the air freezes: this is why in pneumatic drills frost at the exhaust is a problem well known to miners.

The frost is another side of the first law. Air that does work without receiving heat pays for it with its internal energy, and cools down: it is the same phenomenon as Fatou’s pump, the other way round.

## Air as storage {#accumulo}

On reading the estimate, Tendai observes that compressed air also has a different use: storing energy. On Earth two power stations have been doing so for decades. The one at Huntorf, in Germany, built in 1978, compresses air in underground salt caverns when the grid has energy in excess and uses it, when it is needed, to feed a gas turbine; the one at McIntosh, in Alabama, in operation since 1991, does the same.

The thermodynamic problem is that of the mine. Compressed air warms up, and if the heat is lost the efficiency of the complete cycle, from electricity to electricity, remains modest; in the two power stations the air has to be heated by burning gas before the turbine. The most recent projects try to keep the heat of the compression in tanks of refractory material, to give it back to the air during the expansion: a regenerator on an industrial scale, with the same idea as the minister Stirling’s.

In the colony the idea is attractive, because the exhausted mines offer tunnels already dug. Tendai is considering using the Fodina Mora, closed for years, as an air tank for the nights without the star.

## Summary {#riassunto}

By following a cubic metre of air along the pneumatic network of the mine, the estimate shows that the compressor spends about {{we|0}} kJ, while about {{wu|0}} reach the tip of the drills, a little less than a fifth. Rapid compression warms the air, and the heat is lost in the tank; the greatest work recoverable from the cold air is that of an isothermal expansion; the drills, which push at constant pressure and discharge air that is still compressed, recover only a part of it. Every loss is an irreversible process that produces entropy. The expansion of the air at the exhaust cools it below zero, and its moisture forms frost.

## Check questions {#controllo}

::: esercizio Compression to 4 bar [base]
How much work is needed, in the ideal isothermal case, to compress a cubic metre of air from 1 to 4 bar?
>>> soluzione
$W = p_1V_1\ln 4 = 10^5 \times \ln 4 \approx 139$ kJ.
:::

::: esercizio The two-stage compressor [medio]
Many compressors work in two stages, with a cooling of the air between the first and the second. Why does this reduce the work needed?
>>> soluzione
Cooling the air between the stages brings the whole compression closer to an isothermal, which requires less work than a single adiabatic compression up to the final pressure: on the $p$–$V$ plane the area under the curve is smaller.
:::

::: esercizio The loss of the tank [medio]
In the tank the air cools from {{t2|0}} °C to 22 °C at constant pressure. Why, in spite of the first law, can the energy given up as heat not be recovered as work?
>>> soluzione
The heat is given up to the air of the tunnel, which is at room temperature: to turn it into work an engine working between the hot tank and the surroundings would be needed, and once the air has cooled down the difference in temperature is no longer there. The energy is still there, but it has become heat at room temperature, unusable.
:::
