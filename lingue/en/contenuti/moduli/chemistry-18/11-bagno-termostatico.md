---
id: m11
titolo: Holding the temperature steady
sottotitolo: How the thermostatted bath at the outpost on {{pianeta}} holds a tenth of a degree for hours, why in kinetics that tenth matters, and how a thermometer is calibrated against fixed points instead of trusting the printed scale
tipo: strumento
livello: applica
minuti: 45
luogo: sito:avamposto
concetti: Arrhenius equation; comparison between two temperatures; activation energy; Arrhenius plot; orders of magnitude
fonti: H. Preston-Thomas, The International Temperature Scale of 1990 (ITS-90), Metrologia 27 (1990) 3-10; D. C. Harris, Quantitative Chemical Analysis, 9th edition, Freeman, 2015, chapter 2; J. V. Nicholas, D. R. White, Traceable Temperatures, 2nd edition, Wiley, 2001, chapters 1 and 6; Book of the galaxy, chapter “Temperature and activation”, section “Comparing two temperatures”
---
## What it is for {#scopo}

In the laboratory of the outpost on {{pianeta}} the kinetics bench is made of five steel tanks full of liquid, each with a stirrer, a cooling coil, a heating element and a regulator. They are thermostatted baths, and they have one task only: to hold a temperature steady while somebody else measures something else.

Olof Lindén calls them the least showy and most decisive instruments of the laboratory. “A stopwatch that’s one per cent out ruins a measurement by one per cent. A bath that drifts by two degrees ruins it by almost twenty.”

## Why a tenth of a degree matters {#decimo}

The sum is done with the Arrhenius equation. With an activation energy of 60 kilojoules per mole, around 300 kelvins, one degree changes the rate constant by

$$\frac{\Delta k}{k} \approx \frac{E_a}{RT^2}\,\Delta T = \frac{60{,}000}{8.314 \times 300^2} \approx 0.080 ,$$

that is, eight per cent. A tenth of a degree is therefore worth 0.8 per cent, and half a degree four.

The students recognise the consequence. To measure a rate constant with an uncertainty of one per cent one needs a temperature stable to within a tenth of a degree, and for an Arrhenius plot one needs five temperatures each known at that level. The uncertainty in the temperature is passed on to the activation energy, and the more so the narrower the interval of temperatures.

## How a bath works {#funziona}

The regulator measures the temperature of the liquid and switches on the heating element when it falls below the set value. A simple regulator, which switches on and off, makes the temperature swing by a few tenths around the value; a proportional one, which doses the power according to the distance from the set value, reduces the swing to a few hundredths.

Three devices count as much as the regulator. The stirring, because a still bath has layers at different temperatures and the sample feels that of its own layer. The continuous cooling, because a regulator that can only heat does not correct a temperature that is too high, and this is why the coil always lets a trickle of cold liquid through. And the mass of the bath, because a large bath changes temperature slowly and damps disturbances, as the rock of the tunnels damps a night without a boiler.

On {{pianeta}}, Olof observes, cooling is easy and heating is expensive: the outpost’s baths take their cold from outside, with an exchanger, and the net consumption is only that of the heating elements.

## Calibration {#taratura}

The scale printed on the regulator says what the regulator believes, and the true temperature has to be measured separately, with a calibrated thermometer.

The calibration is made against fixed points, that is, temperatures that nature always reproduces the same. The two classic ones are the melting point of ice, zero degrees, and the boiling point of water, a hundred degrees at a pressure of one atmosphere. The first is realised with a vessel of crushed ice and distilled water, and gives zero to within a few thousandths of a degree; the second requires knowing the pressure, and on {{pianeta}}, where the air is at {{pBar|2}} bars, water boils far below a hundred degrees.

This is why the outpost uses the ice point and a second fixed point insensitive to pressure: the transition of a hydrated salt that dissolves in its own water of crystallisation at a well-defined temperature. Between the two points the scale is interpolated, and the thermometer carries a table of corrections instead of a single figure.

## The pitfalls {#insidie}

The laboratory notebook lists four mistakes that are often seen.

Measuring the temperature of the bath instead of that of the sample: between the two there may be half a degree, above all if the sample has only just been put in or if the reaction releases heat.

Immersing the thermometer too little: the part outside the liquid conducts heat and falsifies the reading by a few tenths.

Trusting the set value, which is the temperature the regulator is chasing instead of the one the bath has reached. The difference, in a bath in poor condition, can be two degrees.

Forgetting the settling time: after the set value has been changed, a twenty-litre bath takes twenty or thirty minutes to stabilise, and measuring earlier means measuring while the temperature changes.

## How a bath is checked {#verifica}

Olof shows the procedure that the outpost carries out every six months on each bath, and that the temperature log records.

The calibrated thermometer is immersed at the point where the sample will go, at the same depth, and the temperature is recorded every ten seconds for half an hour. Three numbers are obtained from the data.

The offset is the difference between the average of the readings and the value set on the regulator: it says by how much the regulator is wrong, and is corrected by adding it or noting it in a table.

The swing is the difference between the highest and lowest readings: it says how well the regulator works, and for a bath in order it is below a tenth of a degree.

The drift is the difference between the average of the first half of the interval and that of the second: it says whether the bath is still settling or whether something is changing slowly, for example the level of the liquid as it evaporates.

The table in the log gives the three numbers for each bath, with the date. Olof points out that a bath with a large offset and a small swing can be used perfectly well, with a correction; one with a large swing, on the other hand, has to be repaired, because no correction recovers a temperature that dances about.

## Questions {#esercizi}

::: esercizio The sensitivity per degree [medio]
With $E_a = 90$ kilojoules per mole at 310 kelvins, by how much does the constant change for every degree?
>>> soluzione
$\Delta k/k \approx 90{,}000/(8.314 \times 310^2) = 0.113$: eleven per cent per degree.
:::

::: esercizio The uncertainty passed on [medio]
If the temperature of each point of an Arrhenius plot is known to half a degree, and the interval measured goes from 278 to 323 kelvins, is the uncertainty in the activation energy greater or smaller than with an interval from 293 to 303?
>>> soluzione
Smaller: the same error in the temperatures weighs less over a wide interval, because the slope is measured on a broader base.
:::

::: esercizio Offset or swing [medio]
One bath has an offset of 1.8 degrees and a swing of 0.05. Another has an offset of 0.1 and a swing of 0.9. Which is it best to use for a kinetic measurement?
>>> soluzione
The first: the offset is corrected by knowing its value, while the swing introduces an error that changes from instant to instant and cannot be corrected.
:::
