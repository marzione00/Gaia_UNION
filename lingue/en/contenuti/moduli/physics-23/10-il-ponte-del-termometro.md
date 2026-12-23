---
id: m10
titolo: The bridge of the thermometer
sottotitolo: Instrument studied at the weather station, where the temperature of the air is measured with a platinum wire and a Wheatstone bridge, on the principle of the resistance bridge, on the thermometer that exploits the change of resistivity with temperature, on the heating due to the measuring current and on the connecting wires that distort the reading
tipo: strumento
livello: applica
minuti: 35
luogo: sito:stazione
concetti: resistivity and its dependence on temperature; Kirchhoff's laws; voltage divider; resistors in series and in parallel; power and Joule effect; Ohm's law and resistance
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraphs “Resistance and resistivity”, “Resistors in series and in parallel” and “Kirchhoff’s laws”; for platinum resistance thermometers, the international standard IEC 60751
c-rt: 100*(1+0.00385*Tc)
---
## The mast of the station {#palo}

The Orael weather station is a small sealed module on a rise in the plain, with a steel mast ten metres tall loaded with sensors. Two metres above the ground, inside a screen of white slats that protects it from the direct light of the star, is the air thermometer: an extremely thin platinum wire wound on a ceramic support a few millimetres long. Ingvild Haugen has to replace it after a sandstorm, and Pietro Sartori is helping her calibrate the new one.

## A thermometer made of resistance {#platino}

The resistivity of metals grows with temperature, and platinum does so in a particularly regular and reproducible way, without oxidising or changing over the years. The sensor of the station is built to have a resistance of exactly 100 Ω at zero degrees, and for this reason it is called a Pt100. Over the range of temperatures of the planet its resistance follows to a good approximation

$$R(T) \approx R_0\,(1 + \alpha T), \qquad R_0 = 100\ \Omega,\quad \alpha = 0.00385\ ^\circ\text{C}^{-1},$$

with $T$ in degrees Celsius. At the mean temperature of the planet, {{Tc|0}} degrees, the sensor is about {{rt|1}} Ω. Each degree changes the resistance by 0.385 Ω, and to measure the temperature to a tenth of a degree the resistance must be measured to within four hundredths of an ohm. For temperatures far from zero the standard that defines these sensors adds a small quadratic term to the linear formula: at $-80$ degrees, a temperature that the nights on the plateau reach, the linear formula is wrong by almost an ohm, more than two degrees.

## The Wheatstone bridge {#ponte}

To measure a resistance with that precision using an ammeter and a voltmeter would be difficult: both instruments have percentage errors, and the measurement would depend on the stability of the source. The resistance bridge solves the problem with a comparison. Samuel Hunter Christie described it in 1833, and Charles Wheatstone made it famous ten years later.

The bridge is made of four resistors arranged on two branches in parallel, fed by the same voltage. The first branch has the resistors $R_1$ and $R_2$ in series, the second $R_3$ and the sensor $R_x$. Each branch is a voltage divider, and a sensitive voltmeter connects the two midpoints. When the two dividers divide the voltage in the same proportion, the midpoints have the same potential and the voltmeter reads zero: the bridge is balanced. The condition is

$$\frac{R_1}{R_2} = \frac{R_3}{R_x}, \qquad R_x = R_3\,\frac{R_2}{R_1}.$$

The merit of the method lies in the fact that the supply voltage cancels out: if it changes, the potentials of the two midpoints change in the same way, and the balance stays. The voltmeter, moreover, only has to recognise zero, a much easier task than measuring a value precisely. The measurement is reduced to comparison with three standard resistors, made of alloys whose resistance changes very little with temperature and kept warm inside the module.

## The bridge off balance {#squilibrio}

The bridge of the station works in a more convenient way. The three fixed resistors are 100 Ω, and the bridge is balanced at zero degrees. When the temperature changes, the sensor moves away from 100 Ω and the voltmeter measures a small out-of-balance voltage. Applying the divider rule to each branch, for small variations the voltage is

$$V_{\text{out}} \approx \frac{V_s}{4}\,\frac{\Delta R}{R_0},$$

where $V_s$ is the supply voltage. With 5 V and one degree of difference, $\Delta R = 0.385$ Ω and $V_{\text{out}} \approx 4.8$ mV. The acquisition system of the station reads that voltage and turns it into a temperature, with a correction for the non-linearity that arises when $\Delta R$ is no longer small compared with $R_0$.

## The heating of the sensor {#autoriscaldamento}

To measure the resistance a current must be passed through it, and the current heats the sensor by the Joule effect. With 1 mA in the sensor the power dissipated is $RI^2 \approx 10^{-4}$ W, a tenth of a milliwatt. On Earth moving air carries that heat away easily, and the sensor warms by a few hundredths of a degree. In the air of the planet, about thirty times less dense, convection is much weaker, and the same tenth of a milliwatt raises the temperature of the wire by an amount that cannot be neglected. Ingvild has therefore set the circuit so that the current passes through the sensor only for a few milliseconds at each measurement, once a second, greatly reducing the average power.

## The connecting wires {#fili}

The last enemy of the measurement is the wires that connect the sensor, on the mast, to the bridge inside the module. Two thin copper wires ten metres long have together a resistance of about one ohm, which is added to that of the sensor and corresponds to an error of over two and a half degrees. What is more, that resistance changes with the temperature of the air along the mast.

The solution is the four-wire connection. Two wires carry the measuring current to the sensor, two others, connected directly to the ends of the sensor, carry the voltage to a voltmeter with a very high input resistance. In the wires of the voltmeter a negligible current flows, and the voltage drop along them is almost zero: the voltmeter measures the voltage across the sensor alone, and the resistance of the current wires drops out of the calculation. The same principle, introduced by William Thomson for very small resistances, is used in every measurement laboratory.

## Calibration {#taratura}

Before mounting the new sensor on the mast, Ingvild checks it in the laboratory of the station. She fills an insulated vessel with crushed ice and water, obtained by melting the frost collected on the greenhouse domes of {{colonia}}, and immerses the sensor in it: melting ice at ordinary pressure is at zero degrees with great precision, and is the reference point of the scale. The bridge reads 100.03 Ω instead of 100.00. The difference, three hundredths of an ohm, corresponds to less than a tenth of a degree, and Ingvild notes it as a correction to be subtracted from all the readings.

To check the slope of the curve too a second point is needed, far from the first. Ingvild uses a small thermostatic bath at $-40$ degrees, controlled by a reference thermometer calibrated on Earth, and verifies that the sensor follows the formula of the standard within the declared tolerance. Only then does the sensor go up the mast, and the register of the station records, beside its serial number, the date of the calibration and the two corrections.

::: esercizio The correction [base]
The bridge reads 87.40 Ω. With the correction of $-0.03$ Ω and the linear formula, what temperature does the sensor indicate?
>>> soluzione
The corrected resistance is 87.37 Ω, and $T = (87.37/100 - 1)/0.00385 \approx -32.8$ °C.
:::

## Summary {#riassunto}

The platinum resistance thermometer exploits the regular growth of the resistivity of platinum with temperature: the Pt100 is 100 Ω at zero degrees and changes by 0.385 Ω per degree. The Wheatstone bridge compares the unknown resistance with three standard resistors: at balance the two dividers divide the voltage in the same proportion, and the measurement does not depend on the supply voltage. Off balance the out-of-balance voltage is proportional to the change in resistance. The measuring current heats the sensor, all the more in the thin air of the planet, and the connecting wires are eliminated from the measurement by the four-wire connection.

## Check questions {#controllo}

::: esercizio The resistance at ten degrees [base]
What resistance does a Pt100 have at 10 °C and at −40 °C, by the linear formula?
>>> soluzione
$100(1 + 0.0385) = 103.85$ Ω and $100(1 - 0.154) = 84.6$ Ω.
:::

::: esercizio The balanced bridge [base]
In a bridge with $R_1 = 200$ Ω, $R_2 = 100$ Ω and $R_3 = 180$ Ω the voltmeter reads zero. What is $R_x$?
>>> soluzione
$R_x = R_3 R_2/R_1 = 180 \cdot 100/200 = 90$ Ω.
:::

::: esercizio The error of the wires [medio]
With a two-wire connection, the wires add 1.2 Ω to the measured resistance. What temperature error do they produce?
>>> soluzione
$1.2/0.385 \approx 3.1$ degrees too many.
:::
