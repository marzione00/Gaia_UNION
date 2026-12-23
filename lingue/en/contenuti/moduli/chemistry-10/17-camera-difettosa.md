---
id: m17
titolo: The leaking airlock
sottotitolo: Hamid Rostami’s report on the old airlock of the abandoned mine of {{pianeta}}, with two hours of pressure and temperature measurements, the calculation of the moles of air that have come in and the decision on its reuse as a store
tipo: relazione
livello: applica
minuti: 45
luogo: sito:miniera-abbandonata
concetti: ideal gas equation of state; Charles's law and absolute temperature; partial pressures and mole fractions; orders of magnitude
fonti: American Society for Nondestructive Testing, Nondestructive Testing Handbook, 3rd edition, volume 1, Leak Testing, 1998, chapters on the pressure decay and pressure rise method; ISO 20485:2017, Non-destructive testing. Leak testing. Tracer gas method; Book of the galaxy, chapter “Gases and the gaseous state”, sections “The equation of state of ideal gases” and “Gas mixtures”
c-pco2: pBar*co2
---
## Aim {#scopo}

The council of {{colonia}} wants to reuse the old airlock at the entrance of the abandoned mine as a pressurised store for tools and samples. The chamber, closed for years, has an inner volume of 6.0 cubic metres. The airlock register marks it as faulty: in its last year of use the inner pressure rose slowly even with the doors closed. This report measures the rate of the leak and assesses whether the chamber can be used as it is.

## Apparatus {#apparato}

A digital absolute pressure gauge with a resolution of a tenth of a millibar, connected to the chamber through a wall feedthrough; a resistance thermometer hung in the middle of the chamber, with a resolution of a tenth of a degree; a cylinder of the colony’s air to fill the chamber; a recorder that notes the two readings every thirty minutes.

## Procedure {#procedura}

The chamber was emptied of outside air and filled with the colony’s air to 1.000 bar, at 19.0 degrees. The doors were closed and the valves sealed. Outside, the planet’s air pushes with about {{pBar|1}} bars: every crack therefore lets gas in from outside, and the inner pressure rises. The number of moles in the chamber is obtained at each reading from the equation of state, $n = PV/RT$, using the temperature measured at that moment.

## Data {#dati}

| Time (min) | Temperature (°C) | Pressure (bar) | Moles in the chamber |
|---|---|---|---|
| 0 | 19.0 | 1.0000 | 247.0 |
| 30 | 19.6 | 1.0126 | 249.6 |
| 60 | 20.1 | 1.0249 | 252.2 |
| 90 | 19.7 | 1.0340 | 254.8 |
| 120 | 19.2 | 1.0428 | 257.4 |

The temperature varied by about one degree: a work lamp, switched on in the tunnel during the first hour, warmed the walls a little.

## Analysis {#analisi}

The number of moles grows steadily: in two hours about 10.4 moles of gas came in, that is, 5.2 moles an hour, and about 2.6 came in every half hour. The leak is therefore constant, as one expects of a crack through which gas passes driven by a pressure difference of about fifteen bars, which changed very little in two hours.

The pressures alone, read without the temperature, would give a different result. In the first hour the pressure rises by 24.9 millibars, which at constant temperature would correspond to 6.2 moles; between the sixtieth and the ninetieth minute it rises by only 9.1 millibars, which would correspond to a leak of 4.5 moles an hour. The difference arises from the temperature: at constant volume the pressure of a gas grows in proportion to the absolute temperature, and one degree in 292 kelvins is worth about 3.4 millibars at one bar. In the first hour the warming added to the pressure about four millibars that had nothing to do with the leak; in the following half hour the cooling took away about one and a half. Only the calculation of the moles separates the two effects.

## Consequences for the reuse {#conseguenze}

At this rate the inner pressure rises by about twenty-one millibars an hour, half a bar a day. But the gas that comes in is the planet’s air, with 2.9 per cent of carbon dioxide: about 0.15 moles of it come in every hour. In a volume of six cubic metres at one bar, the fraction of carbon dioxide would reach the limit of half a hundredth, about 1.2 moles, in about eight hours. A person working in the store for a whole shift would therefore be breathing air close to the safety limit, even without noticing it. The oxygen, on the other hand, changes little. The outside air, made almost entirely of nitrogen and carbon dioxide, brings very little of it: the moles of oxygen in the chamber and their partial pressure stay almost the same, and only their fraction decreases.

## Sources of error {#errori}

The gauge has a resolution of a tenth of a millibar, much finer than the variations measured. The temperature was measured at a single point, while the walls may be warmer or colder than the air in the middle: an error of half a degree in the average temperature would shift the number of moles by about 0.2 per cent, about half a mole, which over two hours weighs about five per cent of the calculated leak. To reduce this uncertainty, the test ought to be repeated over a longer time, for example twelve hours, with no lamps on in the tunnel.

## Conclusions {#conclusioni}

The chamber leaks about five moles of gas an hour, the equivalent of a hole of the order of a tenth of a millimetre. For reuse as a store with nobody inside the leak is acceptable, provided a vent valve brings the pressure back to one bar every day. For work inside it the crack must first be found and closed: the team will look for it by filling the chamber with helium at a pressure slightly higher than the outside one and passing a helium detector along the seals of the doors.

## Questions {#esercizi}

::: esercizio The temperature correction [medio]
Between the ninetieth and the hundred and twentieth minute the temperature falls by half a degree. By how many millibars would the pressure have fallen from the cooling alone, at 1.034 bars and about 293 kelvins?
>>> soluzione
$\Delta P = P\,\Delta T/T = 1.034 \times 0.5/293 \approx 0.0018$ bars, about 1.8 millibars.
:::

::: esercizio A day of storage [medio]
If nobody vents the chamber, how many moles of outside gas come in over 24 hours, and what pressure does the chamber reach at 19 degrees?
>>> soluzione
$5.2 \times 24 \approx 125$ moles come in; the chamber contains about 372 moles, and $P = nRT/V \approx 372 \times 8.314 \times 292/6.0 \approx 1.5\cdot10^5$ pascals, about 1.5 bars.
:::
