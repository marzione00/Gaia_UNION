---
id: m04
titolo: The register of the Lisol station
sottotitolo: [sottotitolo] The hourly register of a weather station as an image of a function: for each hour a single temperature, with a codomain wider than the values recorded, a reading in reverse that stops being a function and a chain of conversions that anticipates composition
tipo: analogia
livello: base
minuti: 30
luogo: sito:stazione
concetti: function, domain and codomain; image; inverse function; composition of functions
fonti: [fonti] Matematica di base, course book, chapter “Funzioni”, paragraphs “Dominio, codominio e immagine”, “Iniettività, suriettività e possibilità di invertire” and “Comporre funzioni e controllare gli ingressi”; for the platinum resistance thermometer, the international standard IEC 60751
---
## [tit] The register {#registro}

The Statio tempestatum Lisol works on its own, and the technicians of {{colonia}} visit it once a month to download the data and clean the sensors. At the surface it measures on average {{Tc|0}} degrees and {{pBar|2}} bar. This month Benedetta Marangoni and Tobia Ranuzzi accompany the technician on duty, and Benedetta uses the station’s register to explain what a function is without writing formulas.

The register of one day gives a temperature every two hours of the colony’s clock:

| hour | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 |
|---|---|---|---|---|---|---|---|---|
| °C | 6.8 | 6.1 | 7.5 | 12.4 | 15.0 | 13.1 | 9.6 | 7.5 |

## [tit] One hour, one value {#definizione}

The register is a faithful image of the definition of a function. Each row has an hour and a single temperature: the station never writes two values beside the same hour. The hours are the inputs, the temperatures the outputs, and the rule that links them is the measurement of the sensor.

Tobia notes that at 4 and at 14 the register gives the same value, 7.5 degrees. Benedetta answers that this too is compatible with the definition: two different inputs may have the same output. The opposite would be forbidden, that is two different temperatures written beside the same hour. If that happened, the technician would think of a fault, because at a given instant the air around the sensor has a single temperature.

The domain of this function is the set of the hours recorded. If the sensor breaks down for a few hours, those hours leave the domain: for them a value is missing, and whoever reads the register cannot make one up. Tobia thinks of a formula that would avoid the problem, and Benedetta stops him: a formula could estimate the missing values, but the estimate has to be stated, because the register contains only what has been measured.

## [tit] The codomain and the values recorded {#immagine}

The column of the temperatures could in theory contain any number of the range that the sensor can measure, from $-50$ to $+60$ degrees. This set of possible values corresponds to the codomain. The values actually written during the day, from 6.1 to 15.0 degrees, form the image, which is much smaller. The codomain says of what kind the outputs are; the image says which ones have been reached.

## [tit] Reading in reverse {#inversa}

The technician asks Tobia at what hour the temperature was 7.5 degrees. The register gives two answers, 4 and 14. The reading in reverse, from the temperature to the hour, assigns two outputs to the same input, and so it does not define a function. To be able to read the register in reverse without ambiguity every temperature would have to appear only once, that is the function would have to be injective.

Benedetta suggests a remedy. If we consider only the morning hours, from 2 to 8, the temperatures grow with every row: 6.1, 7.5, 12.4, 15.0. On that interval each temperature appears only once, and the reading in reverse becomes a function: to 7.5 degrees there corresponds only hour 4. Restricting the domain to a stretch in which the values grow, or fall, is the usual way of making a function invertible.

## [tit] A chain of conversions {#catena}

The technician opens the sensor and shows a platinum wire. The station measures the electrical resistance of the wire, which grows with temperature; for thermometers of this type, called Pt100, the international standard fixes a resistance of 100 ohms at zero degrees, and in the range of ambient temperatures the relation is almost linear:
$$R(T)\approx100\,(1+0.00385\,T)\ \text{ohm}.$$
The station knows the resistance and has to obtain the temperature, so it uses the inverse function: $T=(R/100-1)/0.00385$. To 104.8 ohms there correspond about 12.5 degrees.

The colony, in its turn, uses the temperature to calculate how much energy is needed to heat the living pods. From the resistance to the temperature, from the temperature to the heating: each step is a function that receives the output of the previous step. Benedetta calls this chain composition, and anticipates the rule that governs it: each link must receive an allowed input. A resistance outside the calibration range would produce a meaningless temperature, and the heating calculated from that temperature would be wrong.

## [tit] A register with two columns {#due}

The complete register of the station also has a column for the pressure. Temperature and pressure are two functions with the same domain, the hours recorded, and each of them on its own passes the test of the definition. Tobia tries to relate the two columns directly, the pressure as a function of the temperature, and discovers that the same temperature, 7.5 degrees, appears beside two different pressures, one in the morning and one in the afternoon. The relation between the two columns is not a function of the temperature. Benedetta explains that two quantities tied to the same input, the hour, may have no direct link: the link passes through time, and has to be read row by row.

## [tit] Where the register is not enough {#limiti}

Benedetta asks the class to look for the limits of the analogy. The register contains a finite number of rows, while a function defined by a formula may have infinitely many inputs, such as all the instants of a day. The register gives measured values, with an error of a few tenths of a degree, while a mathematical function assigns exact values. Finally, the register merely lists the values and is silent about the rule that produces them: the same column of numbers might come from different laws, and between 4 and 6 the temperature might have risen steadily or with a jump. To go from the register to a formula we need a hypothesis about the type of law, to be checked with new measurements.

## What remains {#bilancio}

A function associates with each input a single output, like a register that writes a single temperature beside each hour. The hours without a measurement lie outside the domain, the codomain collects the possible values and the image those reached. The reading in reverse is a function only if each output appears once, and restricting the domain to a monotonic stretch makes it possible. The chain from the sensor to the heating anticipates composition. Two columns with the same input generally have no direct functional link. The analogy stops in front of the infinitely many inputs of a formula, of exact values and of the rule on which the register is silent. Before leaving, the technician downloads the month’s register and sends it to the colony.

## Check questions {#controllo}

::: esercizio [blocco] Domain and image of the register [base]
Give the domain and image of the function described by the day’s register.
>>> soluzione
The domain is the set of the hours $\{0,2,4,6,8,10,12,14\}$. The image is the set of the values recorded $\{6.1;\,6.8;\,7.5;\,9.6;\,12.4;\,13.1;\,15.0\}$: seven values, because 7.5 appears twice.
:::

::: esercizio [blocco] The resistance [base]
What resistance does the sensor measure at 20 degrees? And what temperature corresponds to 96.15 ohms?
>>> soluzione
$R(20)=100\,(1+0.077)=107.7$ ohms. With the inverse, $T=(0.9615-1)/0.00385=-10$ degrees.
:::

::: esercizio [blocco] A reading in reverse [base]
In the afternoon stretch, from 8 to 14, is the reading in reverse a function? Why?
>>> soluzione
Yes: from 8 to 14 the temperatures fall with every row, 15.0, 13.1, 9.6 and 7.5, and each value appears only once. To 7.5 degrees there corresponds, in that stretch, only hour 14.
:::
