---
id: m05
titolo: Three curves in the greenhouse
sottotitolo: Experiment on the bench of the greenhouses, where an adjustable power supply, an ammeter and a voltmeter trace the curve between voltage and current of a resistor, of an incandescent bulb and of a light-emitting diode from the grow lamps, to see how far Ohm’s law reaches
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:serre
concetti: Ohm's law and resistance; resistivity and its dependence on temperature; power and Joule effect; electric current and current density
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraphs “Resistance and resistivity” and “Power and the Joule effect”; the measured values are invented
---
## The lamp bench {#bancone}

In the Paora greenhouses, under geodesic domes covered with frost on the outside, the plants grow in the light of long bars of red and blue light-emitting diodes. Pietro Sartori has been given leave to use the repair bench for an experiment: a power supply with a voltage adjustable from zero to twelve volts, an ammeter in series, a voltmeter in parallel with the component to be studied. He wants to trace the characteristic curve of three components, the relation between the voltage across them and the current that passes through them: a 47 Ω resistor, the 12 V, 5 W bulb of an old torch and a red light-emitting diode taken from a faulty bar, protected by a resistor in series.

## The resistor {#resistore}

| Voltage (V) | 1.0 | 2.0 | 3.0 | 4.0 | 5.0 |
|---|---|---|---|---|---|
| Current (mA) | 21 | 43 | 64 | 85 | 106 |

The points lie on a straight line through the origin. The ratio between voltage and current is about 47 Ω in every measurement, within the uncertainty of the last digit. The resistor is ohmic. The power dissipated at the highest voltage, $5.0 \cdot 0.106 \approx 0.53$ W, is a little over the half watt for which the resistor is built, and after a few minutes Pietro feels it warm under his fingers: at higher currents it would heat up, and its resistance would change a little.

## The bulb {#lampadina}

| Voltage (V) | 0.1 | 1.0 | 2.0 | 4.0 | 6.0 | 8.0 | 10.0 | 12.0 |
|---|---|---|---|---|---|---|---|---|
| Current (A) | 0.038 | 0.19 | 0.24 | 0.30 | 0.34 | 0.37 | 0.40 | 0.42 |

This time the curve bends: the current grows more and more slowly as the voltage grows. The ratio $V/I$ is 2.6 Ω at 0.1 V, when the filament is cold and the bulb is dark, and almost 29 Ω at 12 V, when the filament glows. The resistance has grown about elevenfold.

The filament is made of tungsten, and the resistivity of tungsten grows with temperature like that of all metals. With the coefficient of tungsten, about 0.0045 per degree, the linear relation $\rho = \rho_0[1 + \alpha(T - T_0)]$ gives an increase in temperature

$$\Delta T \approx \frac{11 - 1}{0.0045} \approx 2200\ \text{K},$$

that is, a filament at about 2500 kelvin. The value is of the right order, although the linear relation, obtained for moderate temperatures, should be taken with caution so far from its range. The bulb is a resistor, but a resistor that changes while it is being measured: at each voltage the filament reaches a different temperature, and Ohm’s law, which requires constant temperature, holds for each point taken on its own.

The low resistance when cold has a practical consequence. At the instant of switching on the bulb draws a current about eleven times the running one, $12/2.6 \approx 4.6$ A, until the filament heats up. This is the moment when incandescent bulbs burn out most often.

## The light-emitting diode {#diodo}

| Voltage across the diode (V) | 1.50 | 1.70 | 1.80 | 1.90 | 2.00 | 2.10 |
|---|---|---|---|---|---|---|
| Current (mA) | 0.0 | 0.1 | 1.2 | 6.5 | 15 | 26 |

The diode is the component furthest from Ohm’s law. Up to about 1.7 V the current is almost zero; then it grows extremely fast, and small increases in voltage multiply it. The ratio $V/I$ goes from enormous values to less than a hundred ohms within a few tenths of a volt, and to speak of a resistance of the diode makes little sense. When the connections are reversed, with the positive pole on the opposite side, the current stays zero up to several volts: the diode conducts one way only.

Extending the almost straight stretch of the curve down to zero current, Pietro finds a threshold of about 1.85 V. The diode emits red light, with a wavelength of around 660 nanometres, and each photon of that light carries an energy of about 1.9 electronvolts. The coincidence is a clue: to emit a photon, an electron passing through the diode must give up at least the energy of the photon, and to receive it it must cross a potential difference of at least 1.9 V. The blue diodes of the same bars in fact have higher thresholds, around 2.8 V, like their more energetic photons. The link between voltage and light will come back with [photons](unit:physics-25).

## The protective resistor {#protezione}

The curve of the diode explains why the lamp bar has a resistor in series with each group of diodes. Without a resistor, a diode connected to a voltage just above its threshold would let through an enormous current and be destroyed in a moment. The resistor acts as a limiter: if the supply voltage is 5 V and the diode takes about 2 of them, 3 are left across the resistor, and with 150 Ω the current settles at around 20 mA, whatever small variation the threshold of the diode may have.

## Why the greenhouses use diodes {#efficienza}

The curves also explain a choice made by the colony. The first greenhouses of {{colonia}} were lit with incandescent lamps, and the Paora domes have moved to light-emitting diodes. A filament at 2500 kelvin emits most of its energy as infrared radiation, which plants do not use for photosynthesis, and only a few per cent as visible light; the rest heats the lamp and the air around it. A diode, by contrast, turns directly into photons the energy that each electron gives up in passing through it, and a red diode emits almost only red light, right in the band that chlorophyll absorbs best.

Pietro compares the two sources with his measurements. The bulb, at 12 V, takes 5 W and turns a small fraction of them into visible light. The diode, at 2.1 V and 26 mA, takes about 55 mW, and modern diodes of this type give back a considerable part of that power as light. For the same light useful to the plants, the diode bars consume a fraction of the energy of the old lamps, and heat the domes much less: a difference that counts, in a village where every watt must be produced by the reactor or by the panels.

::: esercizio The power of the diode [base]
What power does the diode absorb at 1.90 V, and what power does the 150 Ω protective resistor dissipate if the current is 20 mA?
>>> soluzione
The diode absorbs $1.90 \cdot 0.0065 \approx 12$ mW; the resistor $RI^2 = 150 \cdot 0.020^2 = 60$ mW.
:::

## Summary {#riassunto}

The curve between voltage and current of a metal resistor at constant temperature is a straight line through the origin: the resistor is ohmic. That of an incandescent bulb bends, because the filament heats up and its resistance grows about elevenfold between cold and hot, the sign of a temperature of about 2500 kelvin. That of a light-emitting diode departs completely from a straight line: the diode conducts one way only, beyond a threshold that corresponds to the energy of the photons it emits. Ohm’s law is a property of some materials in certain conditions.

## Check questions {#controllo}

::: esercizio The resistance of the bulb [base]
What is the resistance of the bulb at 4.0 V, and what power does it absorb?
>>> soluzione
$R = 4.0/0.30 \approx 13$ Ω; $P = 4.0 \cdot 0.30 = 1.2$ W.
:::

::: esercizio The resistor for the diode [medio]
What resistor is needed to feed at 20 mA a blue diode with a threshold of 2.9 V from a voltage of 5.0 V?
>>> soluzione
Across the resistor 2.1 V are left: $R = 2.1/0.020 \approx 105$ Ω, in practice 100 Ω.
:::

::: esercizio The switch-on current [medio]
Why can a fuse chosen for the running current of a bulb blow at switch-on, and how is this avoided?
>>> soluzione
When cold the resistance is about eleven times smaller and the switch-on current eleven times greater. Slow-blow fuses are used, which withstand brief overcurrents.
:::
