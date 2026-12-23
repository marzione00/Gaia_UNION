---
id: m04
titolo: The syringe and the hidden volume
sottotitolo: An experiment by the school of {{colonia}} with a closed syringe and a pressure sensor, which recovers Boyle’s law and discovers, from the deviations, a volume of air that nobody had counted
tipo: esperimento
livello: base
minuti: 40
luogo: sito:serre
concetti: Boyle's law; pressure and its units; ideal gas equation of state; orders of magnitude
fonti: R. Boyle, A Defence of the Doctrine Touching the Spring and Weight of the Air, London, 1662; J. B. West, Robert Boyle’s landmark book of 1660 with the first experiments on rarified air, Journal of Applied Physiology 98 (2005) 31-39; R. H. Petrucci et al., General Chemistry, 11th edition, Pearson, 2017, section 6-2; Book of the galaxy, chapter “Gases and the gaseous state”, section “Volume and pressure: Boyle’s law”
---
## What is needed {#materiali}

Mattias Lund takes the class to the greenhouses of {{colonia}}, where the temperature is kept constant day and night, a precious condition for this experiment. A sixty-millilitre plastic syringe with one-millilitre marks is needed, an electronic pressure sensor connected to the tip of the syringe by a short tube, and a computer that reads the sensor. The sensor measures the absolute pressure in bars, to three decimal places.

## What is done {#procedura}

Pull the plunger out to sixty millilitres with the tube disconnected, so that the syringe contains air at the pressure of the greenhouse, about one bar. Connect the tube, and from that moment the air inside the syringe and the tube is closed in. Push the plunger to fifty millilitres, wait for the reading to become stable and note it; then to forty, thirty and twenty. Push slowly, and wait some twenty seconds at each step, because the compression warms the air a little and it has to be left to go back to the temperature of the greenhouse.

## What can be seen {#dati}

| Volume read (mL) | Pressure (bar) | Product $PV$ (bar·mL) |
|---|---|---|
| 60 | 1.000 | 60.0 |
| 50 | 1.192 | 59.6 |
| 40 | 1.476 | 59.0 |
| 30 | 1.938 | 58.1 |
| 20 | 2.818 | 56.4 |

The pressure grows when the volume decreases, as Boyle’s law requires. But the product of pressure and volume, which ought to stay constant, falls a little at every step: by six per cent between the first and the last.

## The discussion {#discussione}

The class proposes three explanations. A leak of air past the plunger would make the product fall, but Mattias points out that the pressure, once stable, does not change with time, and so the syringe holds. Warming due to the compression would make the pressure rise, the opposite of what is observed. The third explanation, proposed by a student, is the right one: the volume read on the syringe is not the whole volume of the air. The tube and the chamber of the sensor also contain air, which is compressed along with that of the syringe and escapes the marks.

## The correction {#correzione}

If the hidden volume is $V_0$, Boyle’s law is written $P(V + V_0) = $ constant. To find $V_0$, the class tries a few values. With $V_0 = 2$ millilitres the corrected products become 62.0, 62.0, 62.0, 62.0 and 62.0 bar millilitres, to within the last digit: the hidden volume is two millilitres, and Boyle’s law holds exactly. A measurement of the tube with a ruler, twenty centimetres long with a bore a little over one millimetre in radius, confirms an inner volume of about one millilitre; the rest is in the sensor.

## A graph to see it {#grafico}

Mattias shows another way of finding the hidden volume. If the pressure is plotted against the inverse of the volume read, the points ought to lie on a line through the origin, if the law held with the volumes read. If instead the volume read is plotted against the inverse of the pressure, the points lie on a line that cuts the volume axis at minus two millilitres: the volume read is the true volume minus the hidden volume. The graph makes evident what the table was hiding among the numbers.

## A second test: heat {#calore}

At the end Mattias asks the class to repeat the last compression, from sixty to twenty millilitres, in one go, as fast as possible. For an instant the sensor shows almost three point one bars, then the reading slowly falls and stops at 2.818, the same value as before. The suddenly compressed air had warmed up, and its pressure had risen more than Boyle’s law predicts; cooling in contact with the syringe and the air of the greenhouse, it went back to the value of the law. Boyle’s law holds at constant temperature, and to respect it one has to give the gas time to exchange heat with its surroundings. It is the same reason why, in the colony’s airlock, Hamid Rostami waits two minutes before opening the door.

## What is learnt {#conclusioni}

The experiment confirms Boyle’s law to better than 0.1 per cent, once all the gas has been counted. And it teaches a lesson in method that holds for every measurement: when a law seems not to work, before casting doubt on it one should ask whether one has really measured what the law describes. Boyle himself, in 1662, worked with a J-shaped glass tube and with mercury, and had to take careful account of the trapped air and the pressure of the atmosphere.

## The uncertainties {#incertezze}

Before finishing, the class estimates how far the numbers can be trusted. The syringe is marked every millilitre, and the plunger is read to half a millilitre: at twenty millilitres, half a millilitre is 2.5 per cent of the volume, a much larger uncertainty than that of the sensor, which is sensitive to a thousandth of a bar. The reading of the volume is therefore the main weakness of the measurement, and it weighs most precisely where the volume is small. This is why the correction for the hidden volume shows best in the last rows of the table. A second possible error is the temperature: the hand holding the syringe warms it by a few tenths of a degree, and Mattias asks the students to hold it by the plunger and the base, without wrapping it in the palm. A third error comes from the rubber of the plunger, which sticks to the walls and sometimes advances in jerks; if one pushes slowly and reads only when the plunger is still, the effect becomes negligible. When the whole series is repeated three times, the corrected products stay within two tenths of a bar millilitre, that is, within 0.3 per cent.

## Questions {#esercizi}

::: esercizio Another point [base]
With a hidden volume of 2 millilitres and a constant product of 62.0 bar millilitres, what pressure would the sensor read with the syringe at 10 millilitres?
>>> soluzione
$P = 62.0/(10 + 2) \approx 5.17$ bars.
:::

::: esercizio The syringe outside [base]
If the same syringe were filled in the open on {{pianeta}}, at about {{pBar|1}} bars, and then taken into the colony with the tube closed, what would happen to the plunger, if left free?
>>> soluzione
The air inside the syringe, at a pressure much higher than the colony’s, would push the plunger outwards until it came out: by Boyle’s law it would want to occupy a volume sixteen times larger.
:::
