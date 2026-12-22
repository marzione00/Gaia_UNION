---
id: m10
titolo: The electrode of the Dumo greenhouses
sottotitolo: The instrument that measures the pH of the nutrient solution, read through the Nernst equation; the glass membrane and the reference electrode, the slope in millivolts per unit of pH and its dependence on temperature, the calibration with two buffers, the efficiency of the electrode, the reading of a sample and the errors that the instrument does not see
tipo: strumento
livello: applica
minuti: 40
luogo: sito:serre
concetti: Nernst equation; pH and equilibrium of a weak acid; calibration line and uncertainty; buffer solutions and Henderson-Hasselbalch relation; dimensions and homogeneity of laws
fonti: Matematica di base, course book, advanced topic P11 “Scala, energia, equilibrio e trasformazioni”, paragraphs “Logaritmi, acidità e potenziale elettrico” and “L’equazione di Nernst”; the readings of the electrode are invented
---
## The pH of the roots {#radici}

In the Dumo greenhouses eleven growers of the colony {{colonia}} grow plants with their roots immersed in a nutrient solution, without soil. The roots absorb salts differently according to the acidity of the solution, and the growers usually keep it between pH 5.5 and 6.5, an interval in which most nutrients remain available. Every morning Ambrogina Tomasello checks the pH with a glass electrode connected to a small instrument. Bonifacio Brugnoli, who looks after its maintenance, has agreed to take it apart in front of Tecla Pedrazzini’s class: its working is a direct application of the Nernst equation.

## A glass membrane {#membrana}

The electrode is a tube that ends in a bulb of special glass, extremely thin. The glass exchanges hydrogen ions with the solutions that wet it, the one inside the bulb, of fixed acidity, and the one outside to be measured. If the two acidities are different, a potential difference is established between the two faces of the membrane. To measure it a second electrode is needed, a reference one, whose potential does not depend on the solution; in modern models the two electrodes are combined in a single body. The instrument measures the voltage between the two, in millivolts.

The relation between voltage and acidity follows from the Nernst equation. For an ion with one positive charge, a ratio between the activities on the two sides produces a voltage proportional to its logarithm:
$$E=E^\circ-\frac{RT\ln10}F\,\mathrm{pH},$$
where $E^\circ$ gathers the constant contributions of the electrode, $R$ is the gas constant, $T$ the absolute temperature and $F$ the Faraday constant. Arcangelo Iacobelli checks the units: $RT$ is an energy per mole, $F$ a charge per mole, and their ratio is an energy per unit of charge, that is a voltage. The coefficient is called the slope of the electrode. At 25 degrees it is about 59.16 millivolts per unit of pH, at 20 degrees 58.17, at 5 degrees 55.19: it is proportional to the absolute temperature.

## The calibration with two buffers {#taratura}

A real electrode departs a little from the theory. The value of $E^\circ$ changes from one electrode to another and with ageing, and the slope is usually a little less than the ideal one. For this reason the instrument has to be calibrated every day with two buffer solutions of known pH, which resist small contaminations and keep their value. Ambrogina uses two buffers with pH 7.00 and 4.01 at the temperature of the greenhouse, 20 degrees, and reads respectively $-4.0$ and $+167.5$ millivolts.

The line through two points is the calibration line. The slope measured is
$$s=\frac{167.5-(-4.0)}{4.01-7.00}\approx-57.36\ \text{millivolts per unit of pH},$$
and the ratio to the ideal slope at 20 degrees, $57.36/58.17\approx0.986$, is called the efficiency of the electrode. A value of 98.6 per cent indicates an electrode in good condition; when the efficiency falls well below 95 per cent, Bonifacio cleans or replaces the bulb. With only two points the line passes exactly through both, without residuals to examine: to check the linearity a third buffer would be needed, for example at pH 10, which Ambrogina uses once a month.

## The reading of a sample {#lettura}

The sample from the main tank gives a voltage of $+55.0$ millivolts. Inverting the calibration line,
$$\mathrm{pH}=7.00+\frac{55.0-(-4.0)}{-57.36}\approx5.97.$$
The solution is within the interval wanted. Arcangelo notes that the scale is sensitive: a difference of one millivolt corresponds to less than two hundredths of a unit of pH, so the instrument must measure voltages with a precision of a tenth of a millivolt to give the pH to the hundredth.

There is a second difficulty, less evident. The glass membrane has an enormous electrical resistance, of hundreds of megohms. If the instrument drew even a very small current, the voltage drop on the membrane would falsify the reading. The instrument is therefore a voltmeter with an input resistance much greater than that of the glass, and for this reason the cables of the electrode are shielded and the connections must be kept dry: moisture on the contacts can create current paths that alter the measurement.

## When the temperature changes {#temperatura}

At night the greenhouse cools, and the solution may fall to 12 degrees. At that temperature the slope of the electrode decreases in the proportion of the absolute temperatures, $285.15/293.15$, and becomes about $-55.79$ millivolts per unit of pH. If the instrument still used the slope calibrated at 20 degrees, the same solution at pH 5.97 would produce a voltage of about $+53.5$ millivolts, and the instrument would read pH 6.00. The error, three hundredths, is small near pH 7, where the lines at the two temperatures cross, and grows as we move away from that value. For this reason the instrument has a temperature sensor in the body of the electrode and corrects the slope automatically. Tecla makes clear that the correction concerns only the electrode: the true pH of the solution changes with temperature as well, because the chemical equilibria change, and that variation is real and has to be left in the measurement.

## What the instrument does not see {#limiti}

The instrument measures the activity of the hydrogen ions, the quantity that appears in the Nernst equation; in dilute solutions it almost coincides with the concentration divided by one mole per litre, but in solutions rich in salts the two quantities separate. The nutrient solution contains a good many salts, and the pH measured describes the acidity that the roots actually feel, without giving the concentration of the ions directly. Bonifacio adds two practical warnings. An electrode that is left dry loses its response, because the hydrated layer of the membrane is altered; and an electrode dirty with deposits from the nutrient solutions responds slowly, with readings that become stable only after minutes. In both cases the daily calibration notices it, because the efficiency falls or the value at pH 7 shifts.

## Questions on the instrument {#esercizi}

::: esercizio The ideal slope [base]
Work out the ideal slope of the electrode at 30 degrees, knowing that at 25 degrees it is 59.16 millivolts per unit of pH.
>>> soluzione
The slope is proportional to the absolute temperature: $59.16\cdot303.15/298.15\approx60.15$ millivolts per unit of pH.
:::

::: esercizio A more acidic sample [medio]
With the calibration of the module, a sample gives $+110.0$ millivolts. What is its pH, and how many times greater is the activity of the hydrogen ions than in the sample at pH 5.97?
>>> soluzione
$\mathrm{pH}=7.00+(110.0+4.0)/(-57.36)\approx5.01$. The difference in pH is about 0.96, and the ratio of the activities is $10^{0.96}\approx9.1$.
:::

::: esercizio An aged electrode [medio]
The next day an electrode gives $-2.0$ millivolts at pH 7.00 and $+152.0$ millivolts at pH 4.01, again at 20 degrees. Work out the efficiency and comment.
>>> soluzione
The slope is $154.0/(-2.99)\approx-51.5$ millivolts per unit of pH, and the efficiency $51.5/58.17\approx0.885$. It is well below 95 per cent: the electrode has to be cleaned or replaced, because even after calibration it would respond slowly and unreliably.
:::
