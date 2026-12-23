---
id: m12
titolo: The line through the seasons
sottotitolo: Data from the maintenance register kept at the camp of the first expedition, with the resistance of the mine line measured ten times in a year of the planet together with the temperature of the ground, and an analysis of the dependence of resistivity on temperature, of the coefficient obtained from it and of the deviation that revealed a failing joint
tipo: dati
livello: applica
minuti: 35
luogo: sito:spedizione
concetti: resistivity and its dependence on temperature; Ohm's law and resistance; power and Joule effect; resistors in series and in parallel
fonti: Book of the galaxy, chapter “Circuits and Ohm’s law”, paragraph “Resistance and resistivity”; the data of the register are invented
c-yd: year/10
---
## The register {#registro}

At the camp of the first expedition, in the hut that now serves as the colony’s archive, the maintenance register of the line that carries energy to the mine is preserved. Inspecting five kilometres of buried cable was difficult, and the first technicians got into the habit of measuring its resistance at regular intervals: once every {{yd|0}} Earth days or so, ten times in a year of the planet. At each measurement they also noted the temperature of the ground at the depth of the cable, read from a thermometer buried halfway along.

The measurement was made with the line disconnected, by joining the two conductors to each other at the mine end and passing a known current from the village end. The ratio between the measured voltage and the current gave the resistance of the complete path, ten kilometres of aluminium with a cross-section of 120 mm².

## The data {#dati}

| Measurement | Ground temperature (°C) | Resistance (Ω) |
|---|---|---|
| 1 | −15 | 1.903 |
| 2 | −22 | 1.834 |
| 3 | −31 | 1.760 |
| 4 | −40 | 1.676 |
| 5 | −48 | 1.610 |
| 6 | −54 | 1.553 |
| 7 | −50 | 1.592 |
| 8 | −41 | 1.666 |
| 9 | −30 | 1.796 |
| 10 | −20 | 1.905 |

## The season in the resistance {#stagione}

The ground, at a depth of half a metre, follows the seasons of the planet with a delay: in a year its temperature goes from about −15 to −54 degrees and back. The resistance of the line follows the temperature: it falls in winter and grows in summer. When the resistance is plotted against the temperature, the first eight measurements lie almost exactly on a straight line. The method of least squares gives

$$R \approx 2.033\ \Omega + (0.00887\ \Omega/^\circ\text{C})\cdot T.$$

The slope says how much the resistance grows for each degree: a little less than nine thousandths of an ohm. Extending the line to 20 degrees, where the tables are referred, we obtain $R_{20} \approx 2.210$ Ω.

## The temperature coefficient {#coefficiente}

The linear relation between resistivity and temperature is written $R = R_{20}[1 + \alpha(T - 20)]$, and the slope of the line is therefore $R_{20}\alpha$. The temperature coefficient of aluminium turns out to be

$$\alpha = \frac{0.00887}{2.210} \approx 0.0040\ ^\circ\text{C}^{-1},$$

in agreement with the value in the tables for pure aluminium. $R_{20}$ too can be compared with the expected value: ten kilometres of aluminium with a cross-section of 120 mm² and a resistivity of $2.65 \times 10^{-8}$ Ω·m give $2.65 \times 10^{-8} \cdot 10^4/1.2 \times 10^{-4} \approx 2.21$ Ω. The measurements confirm that the line is made of the declared material and cross-section, and that the joints along the way add a negligible resistance.

The cold is an ally: in the depths of the planet’s winter the line has a resistance 30% lower than it would have at 20 degrees, and for the same current its losses by the Joule effect fall in the same proportion.

## The deviation {#scarto}

The last two measurements do not follow the line. The ninth, at −30 degrees, should according to the line be about 1.767 Ω, and instead it is 1.796 Ω, almost three hundredths of an ohm more. The tenth, at −20 degrees, is five hundredths above the expected value, 1.856 Ω. The deviation is small, less than three per cent of the total resistance, but it is ten times greater than the scatter of the first eight measurements around the line, which does not exceed four thousandths of an ohm. And it grows from one measurement to the next.

A measurement error would have produced random deviations, positive and negative. A systematic, growing deviation shows that something in the line is changing. The technicians thought of a joint: the line was made of lengths of cable joined by compression sleeves, and a sleeve that loosens or corrodes adds a contact resistance that grows with time. Five hundredths of an ohm seem very little, but with 60 amperes in service they correspond to $0.05 \cdot 60^2 = 180$ W concentrated in a sleeve a few centimetres long, under half a metre of regolith that insulates heat well.

## The repair {#riparazione}

To find the faulty joint the technicians measured the voltage drops along the line from the inspection pits, one every kilometre, while passing a known current. One kilometre of one of the two conductors, at −20 degrees, has a resistance of about 0.19 Ω, and with a test current of 10 A the voltage drop on each stretch should have been about 1.9 V. Along a conductor without branches the current is the same in every stretch, and the drops, as in a series of resistors, add up: a stretch with a faulty joint had to stand out with a greater drop than the others. Between the third and the fourth pit the drop was 2.4 V, half a volt more than the other stretches, as is to be expected from an extra resistance of five hundredths of an ohm. The digging revealed a blackened sleeve, with the insulation around it softened by the heat. After the repair the next measurement came back onto the line, and since then the colony has checked the resistance of the line every season, comparing it with the straight line of the register.

## Copper or aluminium {#materiale}

The register also preserves the discussion by which the first expedition chose the material of the line. Copper conducts better: its resistivity is about two thirds of that of aluminium, and for the same cross-section the line would have had a smaller resistance. But every kilogram of metal had to arrive from Earth or be mined and refined on site, and the quantity that counted was the mass needed to obtain a certain resistance. For a line of given length the mass is proportional to the product of the resistivity and the density: $1.68 \times 10^{-8} \cdot 8960$ for copper, $2.65 \times 10^{-8} \cdot 2700$ for aluminium. The second product is less than half the first. For the same resistance, an aluminium conductor has a cross-section about sixty per cent larger, but weighs less than half. This is why on Earth too the great overhead lines are almost all of aluminium, while copper remains in short cables and in windings, where space counts.

::: esercizio The equivalent cross-section [medio]
What cross-section of copper would have the same resistance as the 120 mm² of aluminium of the line, and what ratio between the masses results?
>>> soluzione
$A_{\text{Cu}} = 120 \cdot 1.68/2.65 \approx 76$ mm². The ratio between the masses is $(76 \cdot 8960)/(120 \cdot 2700) \approx 2.1$: copper would weigh more than twice as much.
:::

## Summary {#riassunto}

The resistance of the mine line grows linearly with the temperature of the ground, and the slope of the least-squares line, divided by the resistance at 20 degrees, gives the temperature coefficient of aluminium, about 0.0040 per degree; the resistance extrapolated to 20 degrees coincides with that predicted from the resistivity and the geometry. In the cold of the planet the line loses less energy. A systematic, growing deviation from the line revealed a joint that was deteriorating, in which the contact resistance concentrated almost two hundred watts.

## Check questions {#controllo}

::: esercizio The resistance at −60 degrees [base]
What resistance does the line predict for a ground temperature of −60 °C?
>>> soluzione
$R \approx 2.033 + 0.00887 \cdot (-60) \approx 1.50$ Ω.
:::

::: esercizio The losses in summer and in winter [medio]
With 60 A, what is the power lost in the line at −15 °C and at −54 °C?
>>> soluzione
$RI^2$: $1.903 \cdot 3600 \approx 6.9$ kW and $1.553 \cdot 3600 \approx 5.6$ kW.
:::

::: esercizio The sleeve [medio]
If the resistance of the faulty sleeve had reached 0.20 Ω, what power would have been concentrated there with 60 A, and what fraction of the losses of the whole line at −20 °C?
>>> soluzione
$0.20 \cdot 3600 = 720$ W. The sound line at −20 °C is about 1.856 Ω and loses about 6.7 kW: the sleeve alone would add about eleven per cent to it, concentrated in a few centimetres.
:::
