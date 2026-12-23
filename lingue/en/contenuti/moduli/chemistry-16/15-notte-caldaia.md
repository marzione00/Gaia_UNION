---
id: m15
titolo: The night the boiler stopped
sottotitolo: The chronicle of the fourteen hours in which {{colonia}} was left without heating, with the spare part to be recovered from the wreck: the temperature that falls along a predictable curve, the heat stored in the rock that buys time, the sums done in the control room and the decision taken at the third hour
tipo: cronaca
livello: applica
minuti: 40
luogo: sito:relitto
concetti: heat capacity and specific heat; heat and work; calorific value of fuels; first law of thermodynamics; orders of magnitude
fonti: ASHRAE Handbook, Fundamentals, 2021, chapter 18; D. R. Lide (ed.), CRC Handbook of Chemistry and Physics, 85th edition, CRC Press, 2004, section 12; H. S. Carslaw, J. C. Jaeger, Conduction of Heat in Solids, 2nd edition, Oxford University Press, 1959, chapter 1; Book of the galaxy, chapter “Thermochemistry and calorimetry”, section “Heat and heat capacity”
---
## First hour {#prima}

The boiler’s burner goes out at 19:40 on a winter evening, with minus eight degrees outside, and the attempt to relight it fails three times. Imani Okoro takes the ignition assembly apart and finds the ceramic of the electrode cracked. A spare exists, in the store of the parts salvaged from the wreck of the descent module, two kilometres from the main tunnel; the rover takes forty minutes to get there, and anyone searching among the crates takes longer.

The night of {{pianeta}} has only just begun, and will last twenty-two hours.

## Second hour: the sum {#conto}

In the control room Imani does the calculation that will decide everything. The tunnels lose 1.2 kilowatts for every degree of difference with the outside: with a jump of twenty-eight degrees, thirty-four kilowatts. Without the boiler, that heat leaves through the walls and nobody replaces it, except for the contribution of the people and the machines, about ten kilowatts in all.

The real question concerns the time available, more than the missing power. The answer lies in the mass that cools: the air of the tunnels counts for little, while the rock of the walls, warmed for years, is a reservoir. Imani estimates two hundred tonnes of granite taking part in the exchange in the first hours, with a specific heat of 0.79 joules per gram per kelvin: a heat capacity of 158 megajoules per kelvin.

The ratio between this capacity and the loss gives the characteristic time of the cooling:

$$\tau = \frac{C}{AU} = \frac{1.58 \times 10^8}{1200} \approx 1.3 \times 10^5\ \text{seconds},$$

that is, thirty-seven hours. The inside temperature therefore falls along a curve that starts steep and flattens out, with a time constant longer than the night itself.

## Third hour: the forecast {#previsione}

With that number Imani draws up a table and hangs it in the control room.

| Hours since the breakdown | Predicted temperature (°C) |
|---|---|
| 0 | 20.0 |
| 5 | 16.4 |
| 10 | 13.3 |
| 15 | 10.6 |
| 22 | 7.3 |

The calculation neglects the contribution of the people, and is therefore cautious: the real temperature will stay a little higher. At seven degrees one can live with a blanket, and no system freezes, because the water pipes run in the deeper rock, where the temperature does not move in one night.

The decision that the table allows is to let the colony sleep, to leave off the emergency electric resistances, which would drain the batteries needed in the morning, and to send a single team to the wreck without haste.

## Seventh hour: the wreck {#relitto}

The team reaches the store at two in the morning and finds the crate of igniters at the third attempt. The wreck is half buried in the regolith and the store occupies the hold, where the parts are catalogued in a paper register. The spare electrode is of a different model, with a fitting six millimetres longer: the team takes it away together with a file.

Meanwhile, in the control room, the thermometer reads 16.5 degrees against the 15.1 predicted for that hour. The forecast holds, on the side of caution.

## Fourteenth hour: relighting {#riaccensione}

The electrode, filed down, goes into its seat at nine in the morning, in the depths of the planet’s night. The boiler starts again at 9:34, with the thermometer at 13.8 degrees.

Here Imani does the second sum, that of the return. To bring the colony back to twenty degrees one has to give back to the rock the heat it has lost: $158 \times 6.2 = 980$ megajoules, besides the thirty-four kilowatts that go on leaving. The boiler supplies a hundred and twenty of them, so the eighty-six kilowatts of difference warm the rock: 980 megajoules divided by 86 kilowatts give a little over three hours. The temperature will be back at twenty degrees shortly before one in the afternoon.

The methane consumed in the recovery is 980 megajoules divided by the useful heating value of the boiler, that is, about 19 kilograms: Imani notes that the breakdown, in fuel, cost less than the colony saved in the hours when the boiler was off.

## What has stayed in the register {#registro}

The boiler’s register has a new page with three lines of lessons. The first is that in a space dug in the rock the time constant of the cooling is measured in days, and this changes the nature of a breakdown at night: from emergency to inconvenience. The second is that the calculation has to be done at the beginning, because it decides whether to wake the colony or let it sleep, and doing it afterwards serves only to explain. The third concerns the store: spare igniters are now kept in the tunnel, and what stays at the wreck is what is needed once every ten years.

Tiago Ferreira, who has copied the table for the class, adds a fourth line: the same heat capacity of the rock that made that night mild is the reason why, in spring, the tunnels stay cold for weeks after the temperature outside has risen.

## The check on the following day {#verifica}

The following afternoon Imani compares the predicted numbers with those recorded, because a calculation done in an emergency has to be checked with a cool head. The temperatures measured in the fourteen hours all lie above the predicted curve, and the gap grows with time: about a degree and a half at the seventh hour, more than two and a half at the fourteenth.

The explanation lies in the term that the calculation neglected: people, machines and lighting produce about ten kilowatts, which reduce the net loss. Imani does the sum again taking account of it and finds a curve that coincides with the data to within a tenth of a degree. The simple model was out by little because those ten kilowatts are less than a third of the thirty-four lost; in a more crowded colony, or with a smaller jump in temperature, the contribution of the people would have been decisive.

Tiago takes this part to class as well, because it shows how a model is used: one builds it with the main terms, decides on the basis of its numbers, and checks afterwards, adding what had been left out. A model that is never compared with the data remains an exercise in arithmetic.

## Questions {#esercizi}

::: esercizio The characteristic time [medio]
If the rock taking part in the exchange were a hundred tonnes instead of two hundred, what would the time constant be, and what temperature would be predicted after ten hours?
>>> soluzione
$\tau = 79 \times 10^6/1200 \approx 6.6 \times 10^4$ seconds, that is, eighteen hours. After ten hours the temperature would be $20 - 28(1 - e^{-0.55}) \approx 8.2$ degrees.
:::

::: esercizio The heat to give back [medio]
How much energy is needed to bring back from 12 to 20 degrees a mass of rock with a heat capacity of 158 megajoules per kelvin? And how much methane, with a boiler that delivers 50 megajoules per kilogram of it?
>>> soluzione
$158 \times 8 = 1264$ megajoules, that is, about 25 kilograms of methane.
:::
