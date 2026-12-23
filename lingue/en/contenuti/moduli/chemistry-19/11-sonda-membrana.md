---
id: m11
titolo: The membrane probe
sottotitolo: How a partial pressure in equilibrium with a liquid is measured
tipo: strumento
livello: applica
minuti: 40
luogo: sito:sonda
concetti: pressure constant; heterogeneous equilibrium; equilibrium condition; reaction quotient; reaction mixture
fonti: W. Stumm, J. J. Morgan, Aquatic Chemistry, 3rd edition, Wiley, 1996, chapter 4; R. Sander, Compilation of Henry’s Law Constants, Atmospheric Chemistry and Physics 15 (2015) 4399-4981; D. A. Skoog, D. M. West, F. J. Holler, S. R. Crouch, Fundamentals of Analytical Chemistry, 9th edition, Cengage, 2014, chapter 23; Book of the galaxy, chapter “Chemical equilibrium”, section “Constants in pressure”
---

## What it measures {#cosa}

The data from the springs give a partial pressure of carbon dioxide measured in the water, and the phrase is imprecise: a liquid contains a concentration of dissolved gas instead of a partial pressure. The instrument measures the pressure of the gas that would be in equilibrium with that liquid, and this is called the equilibrium partial pressure.

The distinction is practical. Two waters with the same concentration of dissolved carbon dioxide and different temperatures have different equilibrium pressures, because Henry’s constant depends on temperature. The quantity that decides the direction of the exchange with the air is the equilibrium pressure, instead of the concentration.

## How it is made {#fatta}

The membrane probe is a steel cylinder twenty centimetres long, closed at one end by a silicone membrane twenty-five micrometres thick. Inside there is a three-millilitre gas chamber, connected to an infrared carbon dioxide sensor and to a purge valve.

The membrane is permeable to carbon dioxide and impermeable to water and to ions. When the probe is immersed, the gas passes through the membrane in both directions, and after a few minutes the chamber reaches equilibrium with the liquid: the partial pressure in the chamber equals the equilibrium one of the water.

The infrared sensor measures the concentration in the chamber by means of the absorption at 4.26 micrometres, a vibrational band of carbon dioxide. The signal is converted into partial pressure, knowing the total pressure and the temperature of the chamber.

## Calibration {#taratura}

The calibration requires two points, and the register prescribes that it be redone every thirty days of immersion.

The zero point is made in pure nitrogen, with the purge valve open and a flow that washes the chamber for five minutes. The sensor must read zero to within one hundredth of its full scale.

The high point is made with a certified mixture, usually five per cent carbon dioxide in nitrogen, at the local atmospheric pressure. One checks that the reading corresponds, and corrects the gain.

Tomás Enquist adds a third check, absent from the manufacturer’s instructions, that is, a measurement in distilled water saturated with air, whose equilibrium value is known and is the atmospheric partial pressure. The check tests the membrane as well as the sensor, because a dirty or cracked membrane gives a perfectly calibrated sensor and a wrong reading.

## The response times {#tempi}

The equilibration time depends on the thickness of the membrane, on its area and on the volume of the chamber. For the probe in use it is about four minutes in still water and ninety seconds in running water, because the movement renews the layer in contact.

The time is the main limitation of the instrument. A profile along a spring therefore requires a five-minute stop at each point, and measuring on the move gives values averaged over a stretch of the path.

In the campaign on the terraces, the team measures the response time at the beginning of each day by immersing the probe in two baths at known pressures and timing the passage from one to the other. A response time that is growing points to a membrane that is scaling up, a frequent thing in waters saturated with carbonate.

## What falsifies the reading {#falsa}

Three causes, in order of frequency on the terraces.

Scaling of the membrane is the first. The carbonate precipitates on the outer surface and adds a layer through which the gas has to diffuse, lengthening the response time without changing the final value. If the measurement is taken before equilibrium, the value read is lower than the true one in laden waters and higher in poor ones, that is, it tends towards the previous reading.

The temperature of the chamber is the second. The infrared sensor is calibrated at twenty-five degrees, and when it is immersed in water at sixty the chamber warms up. The correction is in the firmware and requires the internal thermometer to be calibrated; a drift of two degrees produces an error of three per cent.

Bubbles clinging to the membrane are the third. A gas bubble attached to the outer surface interposes a volume that equilibrates with the liquid in its own way, and in the effervescent waters of the springs bubbles form continually. The remedy is to point the probe with the membrane downwards and shake it before every reading.

## The comparison with the other methods {#confronto}

Dissolved carbon is also measured by acidification and stripping, that is, by adding acid to a sample and measuring the gas released. That method gives the total inorganic carbon, including hydrogencarbonate and carbonate, while the membrane probe gives the dissolved carbon dioxide alone.

The two measurements together determine the pH, because their ratio depends on the concentration of hydrogen ions through the dissociation constant. Tomás uses them as a cross-check on the pH meter, which in hot, laden waters soon goes out of calibration.

The third route is the calculation starting from alkalinity and pH, which requires two routine measurements and no special instrument. It is the method that the colony uses for the waters of the greenhouses, where the precision required is lower.

## What is recorded for each measurement {#registra}

The field notebook prescribes eight entries for each reading, and Tomás has reduced them to one row of a table so as not to slow the team down.

Date and time, because the flow of the springs varies during the day.

The sampling point, identified by the code of the station instead of by a description.

The temperature of the water and that of the probe chamber, separately.

The value read and the time elapsed since immersion, because a reading taken at three minutes and one at ten are two different things.

The atmospheric pressure of the moment, which on {{pianeta}} varies by two per cent between day and night.

The state of the membrane, judged by eye, with three possible entries: clean, filmed, scaled.

The date of the last calibration.

The notes, where everything else ends up, including the bubbles seen clinging and the interruptions.

Tomás points out to the team that the first seven entries serve to make the measurement comparable and that the eighth is the one that saves campaigns: half of the anomalies are explained by reading the notes.

## Questions {#esercizi}

::: esercizio The quantity measured [base]
What exactly does a membrane probe immersed in water measure?
>>> soluzione
The partial pressure of the gas that would be in equilibrium with that water, that is, the pressure established in the inner chamber once equilibrium has been reached through the membrane.
:::

::: esercizio The scaled membrane [medio]
Why does scale on the membrane falsify the reading only if one measures too soon?
>>> soluzione
Because the scale lengthens the equilibration time without changing the equilibrium composition. By waiting long enough, the chamber arrives at the correct value all the same.
:::

::: esercizio The two measurements together [avanzato]
How is the pH obtained from the comparison between the membrane probe and the total inorganic carbon?
>>> soluzione
The probe gives the dissolved carbon dioxide, the second measurement gives the sum of the species. The ratio between hydrogencarbonate and carbon dioxide is $K_1/[\mathrm{H^+}]$, so from the measured ratio one obtains the concentration of hydrogen ions and from this the pH.
:::
