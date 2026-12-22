---
id: m10
titolo: The measuring bridge of the Ardu station
sottotitolo: The instrument that measures the temperature of the air with a platinum wire, read as a small network; the resistance of the sensor and its law, the Wheatstone bridge with its two interior nodes, the condition of balance that does not depend on the detector, the sensitivity in millivolts per degree and the error of the connecting wires
tipo: strumento
livello: applica
minuti: 40
luogo: sito:stazione
concetti: Ohm's law and Kirchhoff's current law; potentials fixed at the boundary and effective resistance; harmonic functions and the maximum principle; weighted graph and Laplacian matrix
fonti: Matematica di base, course book, advanced topic P10 “Reti, conservazione e strategie”, paragraphs “Vertici, archi e bilanci locali” and “Potenziali fissati al bordo”; coefficients of the platinum thermometer from the standard IEC 60751, as given in Fluke’s Pt100 calculator; the values of the station’s bridge are invented
---
## A thermometer without mercury {#termometro}

The Ardu weather station is automatic: it measures the temperature and pressure of the air, and the technicians of the colony {{colonia}} visit it once a month. It records at the ground a mean temperature of {{Tc|0}} degrees and a pressure of {{pBar|2}} bar; without the greenhouse effect of its atmosphere rich in carbon dioxide, the planet would be about seventy degrees colder. Valdemaro Ugolini has taken Rosalinda Sanfelice’s class to the station during a maintenance visit, to show how the thermometer works. The sensor is a thin platinum wire wound on a ceramic support, protected by a white screen that shelters it from the sun. Its resistance grows with the temperature, and the station obtains the temperature by measuring the resistance.

The sensor is of a common type, called Pt100 because at zero degrees its resistance is 100 ohms. For temperatures between 0 and a few hundred degrees the international standard fixes the law
$$R(t)=R_0\,(1+At+Bt^2),\qquad A=3.9083\cdot10^{-3}\ ^\circ\mathrm C^{-1},\quad B=-5.775\cdot10^{-7}\ ^\circ\mathrm C^{-2},$$
with $R_0=100$ ohms and $t$ in degrees Celsius. At 19 degrees we obtain $R=107.40$ ohms. The slope, that is the increase in resistance per degree, is $R_0(A+2Bt)\approx0.389$ ohms per degree. Corradino Scarpellini does a quick sum: to distinguish a tenth of a degree we have to notice a change of 0.04 ohms in 107, less than four parts in ten thousand. The problem of the instrument is to measure a resistance with this precision.

## The bridge as a small network {#ponte}

The solution adopted in the station is a Wheatstone bridge. Four resistors form a diamond: at the top a node $T$ connected to the positive pole of a generator, at the bottom a node $O$ connected to the negative pole. On the left side two fixed resistors of 100 ohms, $R_1$ between $T$ and the node $S$ and $R_2$ between $S$ and $O$; on the right side a resistor of 100 ohms, $R_3$, between $T$ and the node $D$, and the sensor $R_t$ between $D$ and $O$. Between the two interior nodes $S$ and $D$ a voltmeter is connected.

For the class the figure is a network with two boundary vertices, $T$ and $O$, with potentials fixed at 1 V and at 0 V, and two interior vertices, $S$ and $D$. If the voltmeter is ideal and draws no current, the two sides are independent, and every interior potential is the weighted mean of the two ends. At the node $S$ the conductances towards $T$ and towards $O$ are equal, so $V_S=1/2$ V. At the node $D$ the weighted mean gives
$$V_D=\frac{c_3\cdot1+c_t\cdot0}{c_3+c_t}=\frac{R_t}{R_3+R_t},$$
where the conductances are the reciprocals of the resistances. At 19 degrees $V_D=107.40/207.40\approx0.51785$ V, and the voltmeter reads the difference $V_D-V_S\approx17.85$ millivolts. The reading grows with the temperature: every extra degree adds about 0.90 millivolts, because the derivative of $R_t/(R_3+R_t)$ with respect to $R_t$ is $R_3/(R_3+R_t)^2$, and multiplied by 0.389 ohms per degree it gives $0.000903$ volts per degree.

## Balance and the null method {#equilibrio}

The bridge offers a second, more precise way of measuring. In place of $R_3$ we put an adjustable resistor of great precision, and we adjust it until the voltmeter reads zero. At that moment $V_S=V_D$, that is $R_2/(R_1+R_2)=R_t/(R_3+R_t)$, and with an algebraic step
$$\frac{R_1}{R_2}=\frac{R_3}{R_t},\qquad R_t=R_3\,\frac{R_2}{R_1}.$$
The resistance of the sensor is read on the scale of the adjustable resistor. Valdemaro stresses the advantages: the condition does not contain the voltage of the generator, which may vary without falsifying the measurement, and the voltmeter only has to recognise zero, without being calibrated.

Corradino asks what happens if the detector between $S$ and $D$ lets a small current through, like a cable of conductance $g$. In general the two interior potentials influence each other: the equations of the nodes become a coupled system. With resistors of 100 ohms, the sensor at 19 degrees and $g=0.01$ siemens, the system gives $V_S\approx0.5044$ V and $V_D\approx0.5133$ V, and the difference falls from 17.9 to 8.8 millivolts: a detector with little resistance alters the reading. At balance, by contrast, the detector is irrelevant. Rosalinda asks the class to prove it with the uniqueness of solutions. If the bridge is balanced, the potentials calculated without the detector have $V_S=V_D$; when the detector is added, the term $g(V_S-V_D)$ appears in the equations of the nodes, and for those potentials it is zero. The same potentials therefore solve the new system too, and by uniqueness they are its solution. Whatever its conductance, the detector carries no current.

## The connecting wires {#fili}

In the station the sensor is in the open, inside the screen, while the bridge is in the electronics box, a few metres away. The two wires that connect the sensor have a resistance of their own, which is added to that of the platinum. If each wire has half an ohm, the bridge sees 108.40 ohms instead of 107.40, and obtains from it a temperature of about 21.6 degrees instead of 19: an error of more than two and a half degrees, enormous for a weather station. The remedy used in the station is a third wire: one of the wires of the sensor is brought into the side of the bridge of $R_3$, the other into the side of the sensor, and the third connects the node to the voltmeter. In this way the resistances of the two wires appear in two adjacent branches of the bridge, and in the condition of balance their effects compensate each other almost completely.

## What the network does not say {#limiti}

The network model describes the bridge well in a steady state, with ohmic resistors. Valdemaro, however, lists three effects that stay outside it. The current that crosses the sensor heats it a little, and the temperature measured exceeds that of the air: with the generator at 1 volt the current in the sensor is about 4.8 milliamperes and the power about 2.5 milliwatts, and for this reason precision instruments use smaller currents. Platinum follows the law of the standard only within manufacturing tolerances, and the sensor has to be calibrated by comparing it with a reference. Finally the air has to reach the sensor: the white screen serves to prevent the light of the star from heating it directly, but it also reduces ventilation, and a reliable measurement requires both things.

## Questions about the instrument {#esercizi}

::: esercizio The resistance at 25 degrees [base]
Work out the resistance of the sensor at 25 degrees and its slope in ohms per degree.
>>> soluzione
$R(25)=100\,(1+3.9083\cdot10^{-3}\cdot25-5.775\cdot10^{-7}\cdot625)\approx109.73$ ohms. The slope is $100\,(3.9083\cdot10^{-3}-2\cdot5.775\cdot10^{-7}\cdot25)\approx0.388$ ohms per degree.
:::

::: esercizio The reading of the bridge [medio]
With the generator at 1 V and the other three resistors of 100 ohms, what potential difference does the ideal voltmeter read at 25 degrees? Compare the result with the estimate obtained using 0.90 millivolts per degree starting from 19 degrees.
>>> soluzione
The reading is $109.73/209.73-0.5\approx0.02321$ V, that is 23.2 millivolts. The linear estimate gives $17.85+6\cdot0.90\approx23.3$ millivolts. The small difference comes from the non-linearity of the function $R_t/(R_3+R_t)$, whose slope decreases as $R_t$ grows.
:::

::: esercizio A balanced bridge [medio]
In a bridge $R_1=120$ ohms, $R_2=100$ ohms, and balance is reached with the adjustable resistor at $R_3=129.0$ ohms. What is the resistance of the sensor, and to what temperature does it roughly correspond?
>>> soluzione
At balance $R_t=R_3R_2/R_1=129.0\cdot100/120=107.5$ ohms. With the slope of about 0.389 ohms per degree, the difference from 107.40 ohms, that is 0.10 ohms, corresponds to about 0.26 degrees more: the temperature is about 19.3 degrees.
:::
