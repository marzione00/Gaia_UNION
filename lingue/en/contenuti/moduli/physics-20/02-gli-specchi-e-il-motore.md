---
id: m02
titolo: The mirrors and the engine
sottotitolo: Field chapter at the solar power station, where large parabolic mirrors concentrate the light of the star on the hot head of Stirling engines, on thermodynamic cycles, on the efficiency of heat engines, on the Carnot limit fixed by temperatures alone, on the radiators that have to dispose of the waste heat in extremely thin air and on refrigerators and heat pumps, engines that run backwards
tipo: capitolo
livello: applica
minuti: 60
luogo: sito:avamposto
concetti: thermodynamic cycles; heat engines and efficiency; Carnot cycle; refrigerators and heat pumps; isothermal processes; isobaric and isochoric processes
fonti: Book of the galaxy, chapter “Thermodynamics and efficiency”, paragraph “Cycles, engines, refrigerators and heat pumps”
c-sun: flux*1361
c-ec: (1-340/993)*100
c-qh: 25/0.38
c-qc: 25/0.38-25
c-ar: (25/0.38-25)*1000/(0.9*5.67e-8*(340^4-250^4))
c-qr: 0.9*5.67e-8*(340^4-250^4)
c-fc: 38/((1-340/993)*100)*100
c-cf: 295/(350-295)
c-cp: 330/(330-295)
c-ec2: (1-320/993)*100
---
## The power station of Else {#centrale}

The Excubitorium Else is the power station of {{colonia}}: a flat stretch of compact sand, two kilometres from the modules, where twenty parabolic mirrors follow the star from one horizon to the other. Each mirror, ten metres across, concentrates the light on a small receiver hanging at its focus, and the receiver heats the head of a Stirling engine to about 720 °C. The engine turns an alternator. With air this thin and a star that brings about {{sun|0}} watts per square metre to the top of the atmosphere, almost all the light reaches the ground, and the mirrors work very well.

Tendai Moyo, the engineer of the power station, takes Fatou Ndiaye on a tour among the parabolas. Fatou has built a small tabletop Stirling engine, with a tin can heated by a candle, and wants to know why Tendai’s engines, hot as they are, turn less than half of the heat that they receive into electricity.

## The cycles {#cicli}

A heat engine is a machine that works in a cycle: a working fluid, a gas or a vapour, goes through a series of transformations and returns to its initial state. At the end of every cycle the internal energy of the fluid is the same as at the beginning, and by the first law the net work done in the cycle is equal to the net heat received. On the pressure–volume plane the cycle is a closed curve, and the net work is the area enclosed.

In the Stirling engine the fluid is hydrogen or helium, enclosed in the engine and never replaced. In every cycle the gas is heated and expands while it is in contact with the hot head, then passes through a regenerator, a metal sponge that takes heat from it and keeps it for the next cycle; it is compressed while it is in contact with the cold part, where it gives up heat, and finally goes back through the regenerator, which returns the stored heat to it. In the ideal case the cycle is made of two isothermals and two isochorics.

## Efficiency {#rendimento}

In every cycle the engine receives a heat $Q_h$ from the hot reservoir, does a work $W$ and gives up a heat $Q_c$ to the cold reservoir. By the first law $W = Q_h - Q_c$. The [efficiency](unit:physics-20#s-6-8) is the fraction of the heat received that becomes work:

$$\eta = \frac{W}{Q_h} = 1 - \frac{Q_c}{Q_h}.$$

Fatou asks why we cannot have $Q_c = 0$, and turn all the heat into work. Tendai answers that this is precisely what nature forbids, and it is the content of the second law of thermodynamics, in the form that William Thomson, Lord Kelvin, gave it in the middle of the nineteenth century: it is impossible to build a machine that, working in a cycle, turns into work all the heat received from a single reservoir. Part of the heat must always be given up to a colder reservoir.

## The Carnot limit {#carnot}

In 1824 the young French engineer Sadi Carnot asked himself what the greatest efficiency was of an engine working between two temperatures. The answer, completed by the physicists who came after him, is surprisingly simple: the most efficient engine possible works with reversible transformations, and its efficiency depends only on the absolute temperatures of the two reservoirs,

$$\eta_C = 1 - \frac{T_c}{T_h}.$$

No real engine working between the same temperatures can do better.

For Tendai’s engines, the hot head is at about 720 °C, that is 993 K, and the cold part is kept at around 340 K. The Carnot efficiency is about {{ec|0}} per cent. Real engines reach about 38 per cent, almost {{fc|0}} hundredths of the limit: an excellent result. The difference is lost in friction, in the passage of heat through finite differences in temperature and in the imperfections of the regenerator.

On Earth, in 2008, an experimental system with a parabolic dish and a Stirling engine, in the New Mexico desert, set a record by turning into electricity about 31 per cent of the sunlight that struck the mirror. The efficiency from light to electricity also includes the losses of the mirrors and of the receiver, and is therefore lower than that of the engine alone.

## The Carnot cycle on the plane {#piano}

For Fatou, Tendai draws the ideal Carnot cycle on the pressure–volume plane. It is made of four stretches. In the first the gas expands slowly in contact with the hot reservoir, at temperature $T_h$, and receives the heat $Q_h$: it is an isothermal. In the second the gas, insulated, goes on expanding and cools down to $T_c$: it is an adiabatic. In the third the gas is compressed slowly in contact with the cold reservoir and gives up to it the heat $Q_c$: another isothermal. In the fourth, insulated again, it is compressed until it returns to $T_h$ and to the initial state.

The cycle exchanges heat only at the two extreme temperatures, and always between bodies at the same temperature, without jumps: this is what makes it reversible and gives it the greatest efficiency. The price is slowness. A true Carnot engine, to exchange heat without differences in temperature, would have to work infinitely slowly, and would produce zero power. Real engines give up part of the efficiency to obtain power.

## The waste heat {#scarto}

Every engine has to give up its waste heat to the cold reservoir, and on Earth it usually does so with air or with water. Here the air is so rarefied that convection carries away very little heat, and liquid water, in the open, would boil. Tendai uses radiators: large black panels, on the back of the parabolas, which dispose of the heat by radiation towards the sky.

For a group of engines that produces 25 kW of electricity with an efficiency of 38 per cent, the heat received is about {{qh|0}} kW, and the heat to be disposed of about {{qc|0}} kW. A radiator at 340 K, with an emissivity of 0.9, facing a sky with an effective temperature of about 250 K, disposes of about {{qr|0}} W per square metre. About {{ar|0}} square metres of radiators are needed. If Tendai wanted to raise the efficiency by lowering the temperature of the radiators, he would have to make them much larger, because radiation falls with the fourth power of the temperature: the compromise between efficiency and surface is one of the main choices of the design.

## Engines running backwards {#frigoriferi}

A cycle followed in the opposite direction becomes a refrigerating machine: it receives work and uses it to take heat from a cold reservoir and give it up to a hotter one. It is what is done by the refrigerators of the kitchen and by the heat pumps that Hamid Rahimi uses to keep the modules at 22 °C, while outside the sand is above seventy degrees.

For a refrigerator, the quantity that counts is the coefficient of performance, the ratio between the heat taken from the cold reservoir and the work spent: $\text{COP}_f = Q_c/W$. For a heat pump used for heating, the ratio between the heat given up to the hot reservoir and the work is used: $\text{COP}_p = Q_h/W$. These numbers have a Carnot limit too:

$$\text{COP}_f \le \frac{T_c}{T_h - T_c}, \qquad \text{COP}_p \le \frac{T_h}{T_h - T_c}.$$

Hamid’s heat pumps take heat from the modules, at 295 K, and give it up to the radiators, which by day work at around 350 K. The limit is about {{cf|1}}: every joule of work can move at most a little more than five joules of heat. Real machines move about half of that. A heat pump that heated the kitchen’s water to 330 K, taking heat from the air of the modules, could in theory reach a coefficient of about {{cp|1}}: the smaller the difference in temperature, the less work is needed to move the heat.

## Summary {#riassunto}

A heat engine works in a cycle, receives a heat $Q_h$ from a hot reservoir, does a work $W$ and gives up a heat $Q_c$ to a cold reservoir; the efficiency is $\eta = W/Q_h$. The second law, in Kelvin’s form, forbids turning into work all the heat received from a single reservoir. Carnot found that the greatest efficiency depends only on the absolute temperatures, $\eta_C = 1 - T_c/T_h$. The Stirling engines of the power station reach a high fraction of that limit, and dispose of the waste heat with radiators, because thin air carries away little heat. Refrigerators and heat pumps are engines run backwards, and their coefficient of performance also has a Carnot limit, which is higher the smaller the difference in temperature.

## Check questions {#controllo}

::: esercizio Fatou’s engine [base]
Fatou’s tabletop engine works between the flame of the candle, about 600 K, and the air of the room, 295 K. What is its Carnot efficiency?
>>> soluzione
$\eta_C = 1 - 295/600 \approx 0.51$, 51 per cent. The real engine reaches a tiny fraction of it.
:::

::: esercizio The waste heat [base]
An engine with an efficiency of 30 per cent receives 10 kW of heat. How much work does it produce, and how much heat does it give up?
>>> soluzione
$W = 0.30 \times 10 = 3$ kW; $Q_c = 10 - 3 = 7$ kW.
:::

::: esercizio Colder radiators [medio]
If the radiators of the power station worked at 320 K instead of 340 K, what would the new Carnot efficiency be?
>>> soluzione
$\eta_C = 1 - 320/993 \approx {{ec2|0}}$ per cent, about two points more. But the radiators would radiate less per square metre, and would have to be larger.
:::

::: esercizio The heat pump and the difference [medio]
Why does a refrigerator consume more energy when the room in which it stands is hotter?
>>> soluzione
The Carnot limit of the coefficient of performance, $T_c/(T_h - T_c)$, falls when the difference between the hot reservoir and the cold one grows: to move the same heat more work is needed.
:::
