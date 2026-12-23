---
id: m13
titolo: The missing litres
sottotitolo: Case in the greenhouses of Moora, where the flow meters, which count water with a magnetic field and two electrodes, begin to show fewer litres than are passing just when the greenhouses switch to the pure water of a new moisture condenser, to understand how the Lorentz force separates the ions of moving water and why a voltage that does not depend on the ions is read badly when the ions are few
tipo: caso
livello: applica
minuti: 35
luogo: sito:serre
concetti: Lorentz force; velocity selector; Hall effect
fonti: Book of the galaxy, chapter “Charged particles in magnetic fields”, paragraphs “The magnetic field and the Lorentz force”, “Crossed fields: Thomson’s electron” and “The Hall effect”
c-vf: 8e-3*1.2*0.04*1e3
---
## The sodden roots {#radici}

The Moora greenhouses cover a terraced slope above {{colonia}}, and produce a good part of the vegetables of the base. Morena Castellazzi, who runs them, notices that in three greenhouses out of five the tomato plants have yellow leaves and sodden roots, covered with a white mould. The plants are receiving too much water. And yet the irrigation system, according to the logs, is distributing exactly the litres programmed. Morena calls Ascanio Ferrucci, and Ascanio brings Leandro Bassetti with him.

## A meter without moving parts {#misuratore}

Each greenhouse has on its main pipe an electromagnetic flow meter: a stretch of plastic pipe four centimetres in diameter, with two coils above and below that produce a vertical magnetic field of about 8 milliteslas, and two small steel electrodes on the right and on the left, in contact with the water. Ascanio explains to Leandro how it works. The water of the greenhouses contains dissolved salts, that is positive and negative ions. When it flows along the pipe with velocity $v$, the ions move in the field and undergo the Lorentz force $q\,\vec v\times\vec B$, horizontal and perpendicular to the pipe. Positive ions are pushed towards one electrode, negative ones towards the other.

Ascanio adds that the idea is an old one. In 1832 Michael Faraday tried to measure the voltage that the Thames, flowing in Earth’s magnetic field, ought to have produced between two metal plates lowered from Waterloo Bridge, one near each bank. The signal expected was small, and the chemical disturbances of the electrodes covered it. The same principle, with better instruments, today measures sea currents from the voltages induced in undersea cables.

## The same condition as Thomson’s {#equilibrio}

The charges that accumulate on the walls create a transverse electric field, which opposes further accumulation. Equilibrium is reached when the electric force balances the magnetic one,

$$qE = qvB, \qquad E = vB,$$

the same condition as in the velocity selector and in the Hall effect. Between the two electrodes, a distance $D$ apart, there appears the voltage

$$V = BvD.$$

Leandro at once notices the most surprising thing: the voltage depends on the velocity of the water, on the field and on the diameter, while the charge of the ions and their number are absent from the formula. Ascanio confirms it. This is why these meters are used for very different liquids, from milk to waste water. With a velocity of 1.2 metres per second, the voltage is about {{vf|2}} millivolts, and the flow rate, given by the velocity times the cross-section of the pipe, about 1.5 litres per second.

## The clue {#indizio}

Morena says that the trouble began three weeks earlier. In those days the base put into operation a plant that condenses the moisture of the greenhouse air and recovers it, and since then the three greenhouses served by the new plant have received condensed water, almost pure, while the other two continue to receive water from the cistern, already enriched with nutrients. The sick greenhouses are precisely the three with the condensed water. Leandro measures the two waters with a conductivity meter: the solution from the cistern conducts about 1.5 millisiemens per centimetre, the condensed water about 2 microsiemens per centimetre, seven hundred and fifty times less.

## The cause {#causa}

Ascanio takes off the cover of a meter’s electronics. The signal between the electrodes reaches an amplifier that has an input resistance of about five million ohms. The voltage $BvD$ is always there, even with almost pure water, because even a few ions are enough to create it. To measure it, though, the amplifier has to draw a small current from the electrodes, and the current has to pass through the water. The water between the electrodes behaves like a resistance in series, which with six-millimetre electrodes is about $1/(\sigma d)$, with $\sigma$ the conductivity and $d$ the diameter of the electrodes.

Leandro does the sum. With the solution from the cistern, $\sigma = 0.15$ siemens per metre, the resistance of the water is about 1100 ohms, negligible compared with five million. With the condensed water, $\sigma = 2\times10^{-4}$ siemens per metre, it is about 830 thousand ohms. The divider formed by the water and the amplifier lets through to the amplifier only the fraction

$$\frac{5.0}{5.0 + 0.83} \approx 0.86$$

of the true voltage. The meter reads about 14 per cent less, and the controller, to reach the litres programmed, keeps the valves open longer: the plants receive about a sixth more water. The readings, moreover, fluctuate, because with so high a resistance the electrical noise of the electrodes and of the cables weighs more. Many electromagnetic meters in fact state a minimum conductivity, of a few microsiemens per centimetre: the condensed water is right at the limit.

## The confirmation {#conferma}

To check the diagnosis, Ascanio and Leandro fill a two-hundred-litre tank with the condensed water and pass it through the meter. The meter counts 172 litres. Then they dissolve in the tank a small dose of nutrients, bringing the conductivity to 1 millisiemens per centimetre, and repeat the test: the meter counts 199 litres. The difference between the two tests corresponds to the calculation of the divider, within the errors. Morena observes that the physics of the meter was right and that the error lay in the way of reading it.

## The remedies {#rimedi}

Three solutions are proposed. The simplest is to add the nutrients to the condensed water before the meter instead of after it, as had been done for convenience: the water reaches the plants with the same salts, and the meter reads it correctly. The second is to replace the amplifier with one that has a much higher input resistance, of thousands of millions of ohms, which draws a negligible current even from almost pure water. The third is to use for the condensed water a meter of another type, ultrasonic or turbine, which does not need ions. The council chooses the first, which costs nothing, and Morena has the sick plants removed and the irrigation reduced until the roots dry out.

## Summary {#riassunto}

In water that flows in a magnetic field the Lorentz force pushes positive and negative ions towards opposite walls, until the electric field that results balances the magnetic force, $E = vB$, as in the velocity selector and in the Hall effect. Between two electrodes a distance $D$ apart there appears the voltage $BvD$, proportional to the velocity and independent of the charge and the number of the ions. To read it the amplifier draws a current that passes through the water: with almost pure water the resistance of the water becomes comparable with that of the amplifier, and the meter reads less than the truth.

## Check questions {#controllo}

::: esercizio The voltage of the meter [base]
What voltage appears between the electrodes of a 4.0 cm pipe, with a field of 8.0 mT and water at 0.50 m/s?
>>> soluzione
$V = BvD = 8.0\times10^{-3}\times0.50\times0.040 = 1.6\times10^{-4}$ V, that is 0.16 mV.
:::

::: esercizio The flow rate [medio]
At what flow rate, in litres per minute, does the meter of the previous exercise show 0.16 mV?
>>> soluzione
The cross-section of the pipe is $\pi\times0.020^2 \approx 1.26\times10^{-3}$ m², and the flow rate $0.50\times1.26\times10^{-3} \approx 6.3\times10^{-4}$ m³/s, about 38 litres per minute.
:::

::: esercizio The better amplifier [avanzato]
With the condensed water, resistance of the water 0.83 MΩ, what input resistance would the amplifier need for the error to go below 0.1 per cent?
>>> soluzione
We need $R/(R + 0.83) > 0.999$, that is $R > 0.999\times0.83/0.001 \approx 830$ MΩ: about a billion ohms.
:::
