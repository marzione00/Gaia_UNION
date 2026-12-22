---
id: m04
titolo: The kilowatt-hours of a day
sottotitolo: A Fermi estimate of the energy needs of the colony, item by item, with the hypotheses stated and a comparison with the area of panels required, prepared at the weather station
tipo: stima
livello: applica
minuti: 35
luogo: sito:stazione
concetti: energy cost; power; efficiency; work of a constant force
fonti: Book of the galaxy, chapter “Work and energy”, paragraph “Power, efficiency and energy cost”; consumption register of the power station of {{colonia}}; D. J. C. MacKay, Sustainable Energy, Without the Hot Air (UIT Cambridge, 2009)
c-hh: 40*2*24
c-gg: 1000*0.15*14
c-rr: 10*20*0.3
c-ww: 200*30*0.12
c-ss: 200*0.3*24
c-tot: 40*2*24+1000*0.15*14+10*20*0.3+11+200*30*0.12+200*0.3*24
c-pm: (40*2*24+1000*0.15*14+10*20*0.3+11+200*30*0.12+200*0.3*24)/24
c-sf: flux*1361
c-pp: flux*1361*0.22*0.25
c-ap: (40*2*24+1000*0.15*14+10*20*0.3+11+200*30*0.12+200*0.3*24)/24*1000/(flux*1361*0.22*0.25)
c-ll: (40*2*24+1000*0.15*14+10*20*0.3+11+200*30*0.12+200*0.3*24)*3.6e6/(1000*g)/1e6
c-tj: (40*2*24+1000*0.15*14+10*20*0.3+11+200*30*0.12+200*0.3*24)*3.6e6/1e9
---
## The question {#domanda}

The weather station, an hour by rover from the colony, measures the light of the star, the frost clouds and the eclipses, and its data help the power station to predict the output of the panels. During a meeting at the station, Oksana Hrytsenko puts to the technicians a question that seems impossible: how many kilowatt-hours does the colony consume in a day? The register of the power station gives the total, but Oksana wants to know whether the total can be understood, item by item, with simple estimates. A Fermi estimate, with stated hypotheses and rounded numbers, is the right way to begin.

## The hypotheses {#ipotesi}

The colony houses two hundred people in forty sealed living modules, and has about a thousand square metres of greenhouses, a fleet of ten rovers and the mine. The estimates that follow use rounded values, taken partly from the register, partly from comparisons with similar installations on Earth, and each one is stated.

## The items {#voci}

**Heating the modules.** Outside the mean temperature is about {{Tc|0}} degrees. According to the measurements of the power station, every module, with its insulation, loses heat through the walls at a rate of about two kilowatts, which the electric heaters have to make up. Forty modules times two kilowatts times twenty-four hours give about {{hh|0}} kWh a day.

**Greenhouses.** The plants receive artificial light from LED lamps, with about 150 watts per square metre for fourteen hours a day: over a thousand square metres, about {{gg|0}} kWh.

**Rovers.** Every rover travels on average twenty kilometres a day, with a consumption of about 0.3 kWh per kilometre, a typical value for a heavy electric vehicle on rough ground. Ten rovers consume about {{rr|0}} kWh.

**Mine.** The winch, as the chapter on power shows, consumes about 11 kWh a day. The other machines of the mine are left out of the estimate.

**Water.** Every person uses about thirty litres of water a day, obtained by melting ice from the glacier. Melting one kilogram of ice, after heating it from {{Tc|0}} to zero degrees, requires about 0.12 kilowatt-hours, with a well-insulated electric melter. For two hundred people about {{ww|0}} kWh are needed.

**Services.** Ventilation, air recycling, lighting, kitchens, computers and laboratories: about three hundred watts per person, on average, day and night, that is about {{ss|0}} kWh.

## The total {#totale}

The sum of the items gives about {{tot|0}} kWh a day, an average power of about {{pm|0}} kW. The register of the power station, for the same month, gives an average consumption of 6100 kWh a day, very close to the estimate. The agreement should be taken with caution, because some items were estimated by looking at the register itself. The estimate still has a precise value, because it shows which items count. Heating, greenhouses and services together make up almost ninety per cent of the total; the rovers and the mine, which at first sight seem the most energetic activities, count for very little.

## Mechanical work by comparison {#meccanico}

One way of making the number concrete is to translate it into mechanical work. With the energy consumed in a day, an ideal winch could lift by one metre, on {{pianeta}}, about {{ll|1}} million tonnes of ice. The comparison explains why the mine weighs little in the balance: lifting ore by some tens of metres requires little energy, compared with that needed to keep forty modules warm in such a cold environment.

## How many panels are needed {#pannelli}

The light of the star, above the atmosphere, arrives with an intensity of about {{sf|0}} watts per square metre. The solar panels of the colony convert into electricity about 22 per cent of the light that strikes them. Between day and night, the slant of the light, the frost clouds and the eclipses, a panel receives on average about a quarter of the light that it would receive if it always faced the star. Every square metre of panel therefore produces, on average, about {{pp|0}} watts. For an average power of {{pm|0}} kW about {{ap|0}} square metres of panels are needed, without counting the losses of the batteries that cover the nights and the eclipses.

The area is large, and explains a choice of the colony that at first sight is surprising: beside the panels the power station has a small fission reactor, which supplies the base power at night. The energy balance, even such an approximate one, helps us to understand choices that would otherwise seem arbitrary.

## What an estimate teaches {#lezione}

A Fermi estimate is valuable above all for what it reveals about proportions. The item of the rovers, which newcomers imagine to be among the heaviest, is worth less than one per cent of the total; the item of the greenhouses, which seems an agricultural detail, is worth a third of it. The comparison suggests where it is best to look for savings: reducing the consumption of the greenhouses by ten per cent saves more energy than stopping the rovers altogether. The estimate also says which hypotheses weigh most on the result. An error of twenty per cent on the losses of the modules shifts the total by about four hundred kilowatt-hours a day; the same error on the consumption of the rovers shifts it by about a dozen. To improve the estimate it is therefore best to measure the losses of the modules and the power of the lamps better, and to leave the other items as they are.

A last observation concerns units. The kilowatt-hour is convenient for the register of the power station, because it expresses energy as the product of a power and a time, the two numbers that whoever runs a plant knows. In physics calculations it is best instead to go back to joules, to compare electrical energy with mechanical work or with kinetic energy: a kilowatt-hour is 3.6 million joules, and the colony consumes about {{tj|0}} billion joules every day.

## Exercises {#esercizi}

::: esercizio Better insulation [base]
If better insulation reduced the losses of every module from 2 to 1.5 kW, how many kilowatt-hours a day would the colony save? What fraction of the total?
>>> soluzione
$40 \times 0.5 \times 24 = 480$ kWh a day, about 8 per cent of the total.
:::

::: esercizio More efficient lamps [medio]
New lamps produce the same light with 30 per cent less power. By how many square metres would the area of panels needed be reduced?
>>> soluzione
The greenhouses would consume about 630 kWh less a day, that is about 26 kW less of average power. With about {{pp|0}} W per square metre, about 460 fewer square metres of panels would be needed.
:::
