---
id: m02
titolo: From ice to oxygen
sottotitolo: The electrolysis of water read in moles: mole ratios, moles of electrons, current, energy and the volume of the gases in the tanks of {{colonia}}
tipo: capitolo
livello: applica
minuti: 50
luogo: sito:stazione
concetti: mole ratios in reactions; moles of electrons and Faraday constant; conversions between mass, moles and particles; molar volume of gases; molar mass; amount of substance
fonti: M. Faraday, Experimental researches in electricity. Seventh series, Philosophical Transactions of the Royal Society 124 (1834) 77-122; E. Tiesinga et al., CODATA recommended values of the fundamental physical constants 2018, Reviews of Modern Physics 93 (2021) 025010; NASA, Human Integration Design Handbook, NASA/SP-2010-3407, 2014, for the oxygen consumption of a person; Book of the galaxy, chapter “The mole and the amount of substance”, paragraphs “A first reaction read in moles” and “A look at gases: the molar volume”
c-pers: 60
c-mo2: pers*0.84
c-no2: mo2*1000/31.998
c-nw: 2*no2
c-mw: nw*18.015/1000
c-ne: 4*no2
c-q: ne*96485.33
c-day: dayH*3600
c-i: q/day
c-en: q*1.8/3.6e6
c-ent: q*1.23/3.6e6
c-eff: 1.23/1.8*100
c-vt: no2*8.314*T/2e7
c-vr: no2*8.314*293.15/2e7
c-vs: no2*0.022711
c-nh: 2*no2
c-mh: nh*2.016/1000
---
## The requirement {#fabbisogno}

Every morning Amara Okonkwo opens the register of the electrolysis plant at {{colonia}} and checks a single figure: the oxygen produced the day before. The colony has {{pers|0}} inhabitants, and an adult, resting and doing light work, consumes on average about 0.84 kilograms of oxygen a day, the value space agencies use to size life-support systems. The value changes with physical activity, from little more than half a kilogram for someone asleep to over a kilogram for someone working hard, but the average over many people and many days is stable. The colony therefore needs about {{mo2|1}} kilograms of oxygen for every terrestrial day. The day of {{pianeta}}, however, lasts about {{dayH|1}} hours, and the register counts in days of the planet: for simplicity Amara plans production in terrestrial days and converts at the end.

This chapter follows the calculation Amara makes every time the number of settlers changes: how much water is needed, how many electrons must pass through the cells, what current and how much energy it takes, how much room the gases produced will occupy.

## The reaction in moles {#reazione}

Electrolysis breaks water up into hydrogen and oxygen:

$$2\,\mathrm{H_2O(l)} \rightarrow 2\,\mathrm{H_2(g)} + \mathrm{O_2(g)} .$$

The equation says how many molecules react and form, and therefore how many moles: for every mole of oxygen, two moles of water are consumed and two moles of hydrogen are formed. The coefficients are ratios between amounts of substance; the masses stand in different ratios, because the molecules have different masses. To find how much water is needed one therefore goes through the moles.

The daily requirement of {{mo2|1}} kilograms of oxygen corresponds to

$$n_{\mathrm{O_2}} = \frac{{{mo2|1}}\cdot 10^{3}\un{g}}{31.998\un{g/mol}} \approx {{no2|0}}\un{mol} .$$

Twice as many moles of water are needed, about {{nw|0}}, that is, about {{mw|1}} kilograms of water a day. The reaction also yields about {{nh|0}} moles of hydrogen, or {{mh|2}} kilograms: a precious by-product, which the colony keeps as propellant for the shuttle and as fuel for the cells that produce electricity during the long nights.

## Moles of electrons {#elettroni}

Electrolysis is a reaction driven by electric current, and current too is measured in moles: moles of electrons. Two half-reactions take place in the cells. At the anode water gives up electrons and releases oxygen; at the cathode water gains electrons and releases hydrogen. In the colony’s alkaline cells the two half-reactions are written

$$4\,\mathrm{OH^-} \rightarrow \mathrm{O_2} + 2\,\mathrm{H_2O} + 4\,e^-, \qquad 4\,\mathrm{H_2O} + 4\,e^- \rightarrow 2\,\mathrm{H_2} + 4\,\mathrm{OH^-} .$$

For every oxygen molecule four electrons pass through the circuit, so for every mole of oxygen, four moles of electrons. The charge of a mole of electrons is the Faraday constant,

$$F = N_A\, e \approx 96{,}485\un{C/mol} ,$$

named after Michael Faraday, who in the 1830s discovered that the mass of substance released in an electrolysis is proportional to the charge that passes through the cell. His laws of electrolysis are, in modern language, the statement that every electron that passes carries out a chemical transformation.

For {{no2|0}} moles of oxygen, {{ne|0}} moles of electrons are needed, a charge of about {{q}} coulombs a day. Spread over a terrestrial day of 86,400 seconds it would require an average current of about seven thousand amperes; spread over the planet’s day, of {{day|0}} seconds, a current of about {{i|0}} amperes. These are large currents, which the plant obtains by connecting many cells in series: the same current passes through all the cells, and each produces its share of gas.

## How much current becomes gas {#resa}

The calculation assumes that every electron passing through a cell produces its share of gas. In real cells a small fraction of the current is lost: some hydrogen molecules cross the membrane separating the two compartments and recombine with the oxygen, some electrons take part in side reactions with impurities in the water. The ratio between the gas actually produced and that expected from the charge is called the faradaic efficiency. Amara measures it every week by comparing the reading of the gas meters with the charge recorded by the power supplies: in the colony’s cells it is usually between 96 and 98%. A sudden drop is the first sign of a damaged membrane, and the mole of electrons thus becomes a diagnostic instrument too.

Faradaic efficiency must be distinguished from the energy efficiency discussed further on. The first says how much charge becomes gas; the second how much electrical energy becomes chemical energy of the gases. A cell can have an almost perfect faradaic efficiency and a modest energy efficiency, if it works at a voltage well above the theoretical minimum.

## The water that enters the cells {#impurita}

Melted ice contains dissolved salts, carried by the regolith dust, and must be purified before it enters the cells. Chloride ions in particular can give up electrons at the anode in place of water and release chlorine, a toxic gas that would contaminate the breathable oxygen. Before electrolysis, therefore, the water goes through a distillation and an ion-exchange column. In alkaline cells the electrolyte is a concentrated solution of potassium hydroxide, which stays in the cells and carries the current; the water consumed is made up with extremely pure water, because every added impurity would build up in the electrolyte day after day. This too is a balance in moles: for every mole of oxygen produced, two moles of water must be added, no more and no less, if the concentration of the electrolyte is to stay constant.

## Energy {#energia}

The electrical energy spent is the product of the charge and the voltage applied to each cell. The theoretical minimum voltage for splitting water at room temperature is about 1.23 volts; real cells work at around 1.8 volts, because part of the energy is lost in overcoming the barriers of the reactions at the electrodes and the resistance of the electrolyte. At 1.8 volts the daily energy is about

$$E = Q\,V \approx {{en|0}}\un{kWh} ,$$

against a theoretical minimum of about {{ent|0}} kilowatt-hours. The efficiency relative to the minimum voltage is about {{eff|0}}%. On {{pianeta}}, where the star is distant and the solar panels collect little energy, electrolysis is one of the main items in the colony’s energy budget, and every tenth of a volt saved on the cells translates into about seventeen kilowatt-hours a day.

## The volume of the gases {#gas}

It remains to decide where to put the gases. For an ideal gas the volume occupied by $n$ moles is $V = nRT/p$. One day’s oxygen, compressed to 200 bar in the outdoor tanks, which stay at the ground temperature of about {{T|0}} kelvins, occupies about {{vt|3}} cubic metres; in the indoor tanks, at 20 degrees, it would occupy about {{vr|3}} cubic metres at the same pressure. The cold of the planet reduces the volume, because at constant pressure the volume of a gas is proportional to the absolute temperature.

At a pressure of one bar and at zero degrees a mole of ideal gas occupies about 22.7 litres, the reference molar volume. One day’s oxygen, under these conditions, would occupy about {{vs|1}} cubic metres: compression to 200 bar reduces it by a factor of about two hundred. At such high pressures real gases depart from ideal behaviour: in the indoor tanks the real volume is smaller by a few per cent, in the colder outdoor ones by almost a third. To size the tanks Amara uses the tables of the properties of real oxygen, but the ideal calculation is enough for the order of magnitude.

## A year’s sum {#anno}

The year of {{pianeta}} lasts about {{year|0}} terrestrial days. Multiplying the daily requirement by the length of the year, the colony must extract and electrolyse in a year about {{year|0}} times {{mw|1}} kilograms of water, that is, some forty tonnes, to which must be added the drinking water and that for the greenhouses. The ice reserves of the nearby craters, estimated in millions of tonnes, are enough for millennia; the true limit is the energy for extracting, melting and splitting the ice, and it is on that limit that the colony’s growth plans are decided.

## Amara’s check {#controllo-amara}

Before signing a production plan, Amara always verifies two things. The first is conservation of mass: the water consumed must equal the sum of the oxygen and hydrogen produced. With the numbers of the chapter, {{mw|1}} kilograms of water give {{mo2|1}} kilograms of oxygen and {{mh|2}} of hydrogen, and the sum comes right. The second is the consistency between moles and charges: four moles of electrons for every mole of oxygen, two for every mole of hydrogen. If one of the two checks fails, there is a mistake in the calculation or else, in the real register, a gas leak or a current that is not going through the cells.

## Check questions {#controllo}

::: esercizio Twenty more settlers [medio]
If the colony grows to 80 inhabitants, by how much do the water to be electrolysed and the daily charge increase? Answer without redoing the whole calculation.
>>> soluzione
All the quantities are proportional to the oxygen requirement, which grows by a third. Water, charge, current and energy therefore increase by a third, to about 75.7 kilograms of water and about $8.1\cdot10^{8}$ coulombs a day.
:::

::: esercizio Electrons for hydrogen [base]
How many moles of electrons does it take to produce one mole of molecular hydrogen? Explain with the half-reaction at the cathode.
>>> soluzione
Two. At the cathode four electrons produce two molecules of $\mathrm{H_2}$, so two electrons per molecule. This agrees with the four electrons per molecule of oxygen, because electrolysis produces two molecules of hydrogen for every molecule of oxygen.
:::
