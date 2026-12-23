---
id: m11
titolo: A glass membrane that senses protons
sottotitolo: A biography of the glass electrode, from the physiology of 1906 to the probe that fell near the colony
tipo: strumento
livello: base
minuti: 30
luogo: sito:sonda
concetti: measuring pH with the glass electrode; pH and pOH; temperature dependence of the ionic product; strong acids and bases
fonti: M. Cremer, Über die Ursache der elektromotorischen Eigenschaften der Gewebe, Zeitschrift für Biologie 47 (1906) 562; F. Haber, Z. Klemensiewicz, Über elektrische Phasengrenzkräfte, Zeitschrift für physikalische Chemie 67 (1909) 385-431; S. P. L. Sørensen, Enzymstudien II, Biochemische Zeitschrift 21 (1909) 131-304; Arnold and Mabel Beckman Foundation, A (very) brief history of pH measurements; P. Spitzer, K. W. Pratt, The history and development of a rigorous metrological basis for pH measurements, Journal of Solid State Electrochemistry 15 (2011) 69-76
c-sl25: 0.1984*298.15
c-sl: 0.1984*T
c-mis: 55.1
c-eff: 100*mis/sl25
---
## The probe in the crater {#sonda}

A few kilometres south of {{colonia}} lies an automatic probe, which came down on the planet years before the colony to study the waters of the area. Its sampling arm still contains a pH sensor, a small cylinder with a thin glass tip, protected by a metal cage. Hana Rautio took it apart and brought it to the laboratory. The instrument still works, but its readings are wrong by a few tenths of a unit. To understand why, it is best to go back over the history of that glass tip.

## A physiologist and a membrane {#cremer}

In 1906 the German physiologist Max Cremer was studying the electrical properties of living tissues. Cell membranes separate different solutions, and a potential difference is established between the two sides of a membrane. Cremer was looking for a simple model of a membrane and chose a very thin glass bubble, with different solutions inside and outside. He observed that a voltage appeared between the two sides of the glass, and that it depended on the acidity of the two solutions. His interest remained physiology, and the idea of a measuring instrument was foreign to him. He had discovered, however, that glass can behave as a membrane sensitive to hydrogen ions.

## 1909, a year for pH {#1909}

Three years later two things happened almost at the same time. In Copenhagen the Danish chemist Søren Sørensen, who was studying the effect of acidity on enzymes in the laboratory of the Carlsberg brewery, proposed the pH scale, as the section [The pH scale](unit:chemistry-21#ph) of the book relates. In Karlsruhe Fritz Haber and his student Zygmunt Klemensiewicz took up Cremer’s bubble again, used it to follow an acid–base titration and showed that the voltage changed in proportion to the logarithm of the concentration of the hydrogen ions. The glass electrode had become an instrument.

For many years, however, the reference of laboratories remained the hydrogen electrode: a sheet of platinum covered with very fine platinum, immersed in the solution and lapped by gaseous hydrogen. It is precise, and it is still today the reference for the scale of electrochemical potentials, but it is awkward: it requires a hydrogen cylinder, is easily poisoned and works badly in solutions that contain oxidising or reducing substances. The glass electrode was more convenient, but it had a serious problem. The glass membrane has an enormous electrical resistance, and the small current that passes through it could be measured only with very delicate and expensive galvanometers.

## The lemons of California {#beckman}

The solution came from an industrial problem. In 1934 Glen Joseph, a chemist who worked for the association of California citrus growers, had to measure the acidity of lemon juices treated with sulfur dioxide, from which pectin and citric acid were obtained. The sulfur dioxide made hydrogen electrodes unusable; the glass electrodes available were fragile and the measurements slow. Joseph asked for help from an old university companion of his, Arnold Beckman, who taught chemistry at Caltech and had worked in the laboratories of the Bell telephone company.

Beckman had an electronics man’s idea: instead of measuring the very weak current directly, he amplified it with a valve circuit, able to turn it into a signal that could be read with a robust and inexpensive instrument. The result was a compact device, which Beckman called an acidimeter. In 1936 he began to sell it, and in a few decades his small company became a large industry of scientific instruments. The glass electrode, with its amplifier, left the specialised laboratories and arrived in industries, hospitals and schools.

## How it works today {#funziona}

The probe’s sensor is a combination electrode: in the same cylinder there are the glass electrode and a reference electrode, which supplies a stable voltage. The sensitive part is the glass tip, a fraction of a millimetre thick. Its surfaces become hydrated and exchange hydrogen ions with the solution; the difference between the acidity outside and that of the internal solution produces the voltage measured. In ideal conditions the voltage changes by a fixed amount for every unit of pH, proportional to the absolute temperature: about {{sl25|1}} millivolts at 25 degrees, about {{sl|1}} at {{Tc|0}} degrees.

A real electrode departs from ideal behaviour for three reasons. The slope, that is, the number of millivolts per unit of pH, decreases as the glass ages. The zero point shifts, because the internal solution and the reference change slowly. Finally the glass also responds a little to other ions: in very basic solutions rich in sodium the electrode mistakes the sodium for hydrogen ions and shows a pH that is too low, a defect known as alkaline error.

## Calibrating the probe {#taratura}

This is why a pH meter is calibrated before use with buffer solutions of known pH, prepared according to international standards that guarantee the traceability of the measurements. Hana uses two buffers at 25 degrees, one at pH 4.01 and one at pH 7.00, and measures the voltage in each. The difference between the two voltages divided by the difference between the pH values gives the actual slope: for the probe’s sensor it turns out to be about {{mis|1}} millivolts per unit, {{eff|0}}% of the ideal value. It is an aged glass. The probe’s instrument, which used the ideal slope stored at departure, was wrong by about seven hundredths of a unit for every unit of distance from the zero point, that is, by a few tenths for a sample far from neutrality.

Electrode manufacturers consider a slope between 95 and 105% of the ideal value to be good, and recommend cleaning or replacing the electrode when it falls below that threshold. The probe’s sensor therefore has to be replaced, but it still has something useful to tell: the waters it measured over the years were recorded with the raw voltage, and with the slope just measured Hana can correct all the old data. Instruments that keep the original measurements, as well as the processed results, make it possible to recalculate the past.

## Check questions {#controllo}

::: esercizio The ideal slope [base]
Calculate the change in voltage of an ideal glass electrode between pH 4.00 and pH 9.00, at 25 °C and at {{Tc|0}} °C.
>>> soluzione
Five units of pH: about $5 \times {{sl25|1}} \approx 296$ mV at 25 °C and about $5 \times {{sl|1}} \approx 357$ mV at {{Tc|0}} °C.
:::

::: esercizio Why amplify [base]
What was the practical problem of glass electrodes before Beckman’s acidimeter, and how did the amplifier solve it?
>>> soluzione
The glass membrane has an extremely high electrical resistance, and the current that passes through it could be measured only with delicate and expensive galvanometers. The valve amplifier turned that very weak current into a signal that could be read with a robust instrument.
:::

::: esercizio Correcting the old data [medio]
The probe had recorded a voltage of 110 mV with respect to the buffer at pH 7.00, in the acidic direction. With the ideal slope at 25 °C the calculated pH was 5.14. What pH is obtained with the measured slope, {{mis|1}} mV per unit?
>>> soluzione
With the ideal slope: $7.00 - 110/{{sl25|2}} \approx 5.14$. With the measured one: $7.00 - 110/{{mis|1}} \approx 5.00$. The correction is about 0.14 units.
:::
