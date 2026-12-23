---
id: m05
titolo: The resonance curve
sottotitolo: Experiment in the camp of the first expedition, where a signal generator and an oscilloscope found in a container make it possible to trace point by point the response of a circuit with a coil, a capacitor and a resistor, to measure the resonance frequency and the width of the band, work out the quality factor and, by changing capacitor, the inductance of the coil
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:spedizione
concetti: LC oscillations; resonance and quality factor; alternating current and impedance
fonti: Book of the galaxy, chapter “Induction, oscillating circuits and radio”, paragraphs “LC oscillations”, “Damping and resonance” and “Alternating current and power”
---
## The bench in the container {#banco}

The camp of the first expedition is a group of pressurised containers a few kilometres from {{colonia}}, where the first settlers lived before digging the underground modules. One of them has remained a small electronics laboratory, with a signal generator, a two-channel oscilloscope and drawers full of components. Tiziana Moretto takes Matilde Rovelli there to measure the coil that Matilde wants to use in her radio. Nothing is written on the coil, and the most precise way of finding its inductance, Tiziana says, is to make it resonate.

## The circuit {#circuito}

Matilde connects in series the coil, a 1.0-nanofarad capacitor and a 10-ohm resistor, and feeds the whole with the generator, set to give a sinusoidal voltage of 1.0 volt in amplitude. The oscilloscope measures the voltage across the resistor, which is proportional to the current: $V_R = RI$. The wire of the coil has a resistance too, which Matilde measures with a multimeter: 5 ohms. The total resistance of the circuit is therefore about 15 ohms. At resonance, when the reactances of the coil and the capacitor cancel out, the impedance is reduced to these 15 ohms, and the current is $1.0/15$, about 67 milliamperes, with a voltage of 0.67 volts across the 10-ohm resistor.

## The first curve {#curva}

Matilde varies the frequency of the generator in steps and notes the amplitude of the voltage across the resistor.

| Frequency (kHz) | Voltage across the resistor (V) |
|---|---|
| 440 | 0.12 |
| 470 | 0.22 |
| 490 | 0.44 |
| 500 | 0.64 |
| 505 | 0.66 |
| 515 | 0.48 |
| 540 | 0.21 |
| 570 | 0.13 |

Plotted on a graph, the points draw a narrow bell with its maximum near 503 kilohertz. Tiziana points out two things. Below resonance the reactance of the capacitor prevails, above it that of the coil, and the bell is almost symmetrical only near the maximum. Besides, on the oscilloscope, the voltage across the resistor lags behind that of the generator above resonance and leads it below, and is in phase exactly at the maximum: the phase shift changes sign on passing through the natural frequency.

## The quality factor {#qualita}

The width of the band is measured between the two frequencies at which the power dissipated is half the maximum, that is at which the voltage across the resistor is the maximum divided by $\sqrt2$: $0.67/1.41$, about 0.47 volts. Matilde interpolates between the points of the table and finds about 492 and 516 kilohertz, a band 24 kilohertz wide. The quality factor is

$$Q = \frac{f_0}{\Delta f} \approx \frac{503}{24} \approx 21.$$

Tiziana suggests comparing it with the formula $Q = \sqrt{L/C}/R$, which however requires the inductance. That is the next step.

## Four capacitors {#condensatori}

Matilde repeats the search for the maximum with four different capacitors, without tracing the whole curve each time.

| Capacitance (nF) | Resonance frequency (kHz) |
|---|---|
| 1.0 | 502 |
| 2.2 | 341 |
| 4.7 | 231 |
| 10 | 160 |

If the frequency is $1/(2\pi\sqrt{LC})$, then $1/f_0^2 = 4\pi^2LC$, and when $1/f_0^2$ is plotted against the capacitance the points must fall on a straight line through the origin, with slope $4\pi^2L$. Matilde works out $1/f_0^2$: about 3.97, 8.60, 18.7 and 39.1 in units of $10^{-12}$ seconds squared. The points lie almost exactly on a straight line. From the last point, the most precise because the capacitance is the largest, she obtains

$$L = \frac{1}{4\pi^2f_0^2C} = \frac{1}{39.5\times(1.60\times10^{5})^2\times1.0\times10^{-8}}\ \text{H} \approx 99\ \mu\text{H}.$$

With this value the formula for the quality factor gives $\sqrt{10^{-4}/10^{-9}}/15 \approx 21$, in agreement with the width of the band.

## The errors {#errori}

Tiziana asks Matilde why the last point is the most reliable. The wires of the circuit, the coil itself and the input of the oscilloscope add a small stray capacitance, of some tens of picofarads, which adds to that of the capacitor. With 10 nanofarads it is negligible; with 1 nanofarad it shifts the frequency by about one per cent. Then there is the tolerance of the capacitors, which the manufacturer guarantees to within 5 per cent: the error on the capacitance passes by half to the frequency and in full to the inductance derived from it. A better way, Tiziana suggests, is to use the slope of the straight line through all the points, which averages the errors of the single capacitors. Matilde does the calculation again and once more finds about 99 microhenries. The coil of the radio has an inductance of about 100 microhenries, with an uncertainty of 3 or 4 per cent.

## The circuit left to itself {#libero}

Tiziana proposes a second way of measuring the quality factor, which does away with tracing the curve. Matilde sets the generator to send a short pulse and then stay silent, and watches on the oscilloscope the voltage across the resistor. After the pulse the circuit oscillates on its own, at its natural frequency, with an amplitude that shrinks at every cycle: a sine wave enclosed in an envelope that falls as $e^{-Rt/(2L)}$. Matilde counts the cycles needed for the amplitude to drop to about 37 per cent, that is by a factor $e$: she counts about seven. In a time $2L/R$ the circuit makes $f_0\cdot2L/R$ oscillations, and since $Q = 2\pi f_0L/R$, the number of cycles is $Q/\pi$. With seven cycles one obtains $Q \approx 22$, in agreement with the width of the band. The method is quick but less precise: counting cycles on an envelope that falls continuously leaves an uncertainty of half a cycle, that is 7 per cent.

## For the radio {#radio}

With 100 microhenries, tuning to a signal at 1 megahertz takes a capacitance of about 250 picofarads, and to 500 kilohertz about one nanofarad. Matilde’s variable capacitor goes up to 500 picofarads, and the radio will cover the frequencies from about 700 kilohertz upwards. The 24-kilohertz band, however, is wide: to separate two neighbouring sources one would need a higher quality factor, that is a coil with less resistance. Matilde decides to rewind it with a thicker wire.

## Check questions {#controllo}

::: esercizio The predicted frequency [base]
With 100 µH and 2.2 nF, what resonance frequency do you predict? Does it agree with the measurement?
>>> soluzione
$f_0 = 1/(2\pi\sqrt{10^{-4}\times2.2\times10^{-9}}) = 1/(2\pi\times4.69\times10^{-7}) \approx 339$ kHz, in agreement with the measured 341 kHz to within one per cent.
:::

::: esercizio The current away from resonance [medio]
At 470 kHz, with 100 µH, 1.0 nF and 15 Ω, what are the reactances and the impedance? What voltage do you predict across the 10 Ω resistor, with 1.0 V from the generator?
>>> soluzione
$X_L = 2\pi\times4.7\times10^{5}\times10^{-4} \approx 295$ Ω, $X_C = 1/(2\pi\times4.7\times10^{5}\times10^{-9}) \approx 339$ Ω, $Z = \sqrt{15^2 + 44^2} \approx 46$ Ω. The current is about 22 mA, and the voltage across the resistor about 0.22 V, as measured.
:::

::: esercizio The thicker wire [avanzato]
When the coil is rewound with a thicker wire, its resistance drops from 5 to 1 Ω, and the measuring resistor stays at 10 Ω. How do the quality factor and the width of the band change? What is the best thing to do with the measuring resistor in the radio?
>>> soluzione
The total resistance drops to 11 Ω, $Q = 316/11 \approx 29$ and the band to about $503/29 \approx 17$ kHz. In the radio the measuring resistor should be removed: with the coil alone, $Q = 316/1 \approx 316$ and the band drops to about 1.6 kHz.
:::
