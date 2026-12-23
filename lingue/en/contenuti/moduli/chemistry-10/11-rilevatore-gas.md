---
id: m11
titolo: The detector that counts molecules
sottotitolo: How the carbon dioxide and oxygen sensors that the miners of {{pianeta}} wear on their suits work, why they measure partial pressures instead of percentages, and how they are corrected when the pressure changes sixteenfold
tipo: strumento
livello: applica
minuti: 40
luogo: sito:miniera
concetti: partial pressures and mole fractions; ideal gas equation of state; Avogadro's law and molar volume; orders of magnitude
fonti: J. Hodgkinson, R. P. Tatam, Optical gas sensing: a review, Measurement Science and Technology 24 (2013) 012004; IEC 60079-29-2:2015, Explosive atmospheres. Part 29-2: Gas detectors. Selection, installation, use and maintenance of detectors for flammable gases and oxygen; World Meteorological Organization, Guide to Instruments and Methods of Observation, WMO-No. 8, 2018 edition, volume I, chapter 16; Book of the galaxy, chapter “Gases and the gaseous state”, section “Gas mixtures”
c-pco2: pBar*co2
c-co2p: 100*co2
c-fat: pBar/1.01325
---
## What it is for {#scopo}

In the second mine of {{colonia}}, dug into a hill to the north, every miner wears on the shoulder of the suit a detector as large as a telephone. The instrument measures two things: the carbon dioxide of the outside air, to warn if a pocket of more concentrated gas has gathered at a low point of the tunnel, and the oxygen inside the suit, to warn if the breathing system is working badly. Darko Vuković, the chemist of the gas laboratory, calibrates them one by one every week, and has had to explain to more than one miner why their readings, outside, seemed to go wild.

## The carbon dioxide sensor {#infrarosso}

The carbon dioxide sensor is a small chamber crossed by a beam of infrared light. Carbon dioxide molecules absorb radiation at 4.26 micrometres, the wavelength of their antisymmetric stretching vibration, and a filter lets only that wavelength reach the detector. The more molecules there are in the chamber, the less light arrives. The sensor, then, counts the molecules of carbon dioxide present in a given volume, that is, their concentration in moles per litre. By the equation of state, that concentration is proportional to the partial pressure of the gas: $n/V = P_{\mathrm{CO_2}}/RT$.

## The problem of the pressure {#problema}

The detector is calibrated in the colony’s laboratory, at one bar, to show the fraction of carbon dioxide as a percentage. Outside, in the mine, the air has {{co2p|1}} per cent of carbon dioxide, but a total pressure of about {{pBar|1}} bars: the partial pressure of the gas is about {{pco2|2}} bars, and the chamber of the sensor contains about {{fat|0}} times more molecules of carbon dioxide than the same mixture would hold at one bar. An instrument calibrated as a percentage at one bar, if nobody corrected it, would show outside a percentage about {{fat|0}} times larger than the true one: over forty per cent, a value that would set off all the alarms.

This is why the colony’s detectors also have a small pressure sensor, and the instrument divides the measured concentration by the total concentration of the gas, $P/RT$, calculated from the pressure and the temperature. The result is the true mole fraction. For the safety of those who breathe, however, the value that counts is the partial pressure, more than the fraction, because it is the molecules present, at whatever pressure, that decide the effects on the body. The display therefore shows both quantities, with the alarm linked to the partial pressure.

## The oxygen sensor {#ossigeno}

The suit’s oxygen sensor is a small electrochemical cell: oxygen diffuses through a thin membrane and reacts on an electrode, producing a current proportional to the number of molecules that arrive every second. This sensor too, then, measures a partial pressure, because the rate at which oxygen crosses the membrane is proportional to its partial pressure. Inside the suit, at the colony’s pressure, the sensor shows 21 per cent; if the suit lost pressure, the sensor would show less oxygen even without any change in the composition of the air. It is exactly what is wanted: air at 21 per cent but at half a bar would have an oxygen partial pressure of 0.1 bars, too low to breathe.

## Calibration {#taratura}

Every week Darko exposes each detector to two reference mixtures held in cylinders: pure air and air with a known quantity of carbon dioxide, prepared by weighing the gases. He exposes them both at one bar and, in a small pressure chamber, at sixteen bars, and checks that the pressure correction works. A detector that is wrong by more than 5 per cent is withdrawn. For each instrument the calibration register keeps the two readings, at low and high pressure, and their history month by month: an ageing sensor begins to lose accuracy precisely at high pressure.

## Cautions {#cautele}

At high pressure the absorption lines of carbon dioxide broaden, because the frequent collisions disturb the molecules as they vibrate, and the infrared sensor responds in a slightly different way from how it would at one bar: the correction takes account of this effect too, measured in the laboratory. The oxygen sensor is affected by temperature, because diffusion through the membrane speeds up in the heat. Finally, no detector replaces prudence: in a tunnel where the air does not circulate, Darko recommends always measuring near the floor, where carbon dioxide, denser than air, gathers.

## The helium detector {#elio}

In Darko’s laboratory there is a third, larger instrument, used to look for leaks: the helium detector. The vessel to be checked is filled with helium, and with a probe the air is sucked in along the seals and welds. The air drawn in enters a small vacuum chamber, where the molecules are ionised, that is, deprived of an electron, and accelerated by an electric field; a magnet deflects the ions according to the ratio between mass and charge, and only those of mass four reach the detector. Helium is the ideal gas for this use: it is inert, small and light, so it passes through the thinnest cracks, and it is extremely scarce in air, so that even a few atoms stand out against the background. The instrument reveals leaks much smaller than a billionth of a mole per second. It is the instrument with which the team will look for the crack in the old airlock of the abandoned mine.

## Questions {#esercizi}

::: esercizio The uncorrected instrument [medio]
A detector calibrated at one bar shows, outside, 46 per cent of carbon dioxide. What is the true fraction, if the outside pressure is 16 bars?
>>> soluzione
The instrument counts sixteen times more molecules than it would count at one bar: the true fraction is $46/16 \approx 2.9$ per cent.
:::

::: esercizio The leaking suit [medio]
The oxygen sensor of a suit shows a value equivalent to 15 per cent, but the composition of the suit’s air has not changed. What is the pressure in the suit, if it is normally one bar with 21 per cent oxygen?
>>> soluzione
The sensor measures the partial pressure, which has fallen from 0.21 to 0.15 bars: the total pressure in the suit is about $0.15/0.21 \approx 0.71$ bars. The suit is losing air.
:::
