---
id: m05
titolo: The blue circle
sottotitolo: Experiment at the camp of the first expedition, where a glass tube full of rarefied gas and two large coils found in a crate of teaching instruments make visible the trajectory of an electron beam, to measure the ratio of charge to mass of the electron from the radius of the circle, estimate the errors of the measurement and use the same tube to weigh the planet’s magnetic field
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:spedizione
concetti: Larmor radius; cyclotron frequency; Lorentz force
fonti: Book of the galaxy, chapter “Charged particles in magnetic fields”, paragraphs “Crossed fields: Thomson’s electron” and “Circular motion: radius and cyclotron frequency”
c-bk: 0.7155*4*pi*1e-7*130/0.15*1e4
---
## The expedition’s crate {#cassa}

The camp of the first expedition is a group of faded containers on a stretch of flat gravel, half a day’s walk from {{colonia}}. The first settlers lived there for one of the planet’s years before building the base, and left there the instruments that were no longer needed. In a crate marked “teaching” Aino Lehtinen and Leandro Bassetti find a spherical glass tube, as large as a melon, mounted between two circular coils thirty centimetres in diameter, with a power supply and a sliding rule. Aino recognises the apparatus: a fine-beam tube, used in schools to measure the ratio of charge to mass of the electron. Inside the glass there are an electron gun and a gas at extremely low pressure; the electrons of the beam strike a few molecules along the way and excite them, and the trajectory becomes visible as a thin, bluish, luminous trace.

## The principle {#principio}

A voltage $V$ accelerates the electrons from rest, and each acquires the kinetic energy

$$eV = \tfrac12 m_e v^2.$$

The two coils, carrying the same current $I$ and placed at a distance equal to their radius, form a Helmholtz pair, which produces an almost uniform field between them:

$$B = \left(\frac45\right)^{3/2}\frac{\mu_0 N I}{R_b},$$

with $N$ the number of turns of each coil and $R_b$ their radius. The beam enters the field perpendicularly to the lines and travels round a circle of radius $r = m_ev/(eB)$. Eliminating the velocity between the two relations we obtain

$$\frac{e}{m_e} = \frac{2V}{B^2 r^2}.$$

On the plate of the coils Leandro reads 130 turns and a radius of 15 centimetres. The field at the centre is about {{bk|2}} ten-thousandths of a tesla for every ampere of current.

## The planet’s field {#campo}

Aino warns Leandro of a problem before switching on. The planet’s field, about 42 microteslas, is added to that of the coils, which with an ampere and a half is a little more than a millitesla: a contribution of 3 or 4 per cent, enough to falsify the result. With the dip compass they orient the axis of the coils along the planet’s field. The local field is then added to that of the coils or subtracted from it, according to the direction of the current. For each pair of values Leandro measures the diameter of the circle with the current in one direction and in the other, and notes down the mean of the two diameters.

## The measurements {#misure}

Leandro lowers the blinds of the container, because the trace is faint, and measures the diameter with the rule, lining up his eye with the two cursors to avoid parallax. Here are the means of his readings.

| Voltage (V) | Current (A) | Diameter (cm) |
|---|---|---|
| 150 | 1.20 | 8.8 |
| 200 | 1.20 | 10.1 |
| 250 | 1.50 | 9.2 |
| 300 | 1.50 | 10.0 |
| 300 | 2.00 | 7.5 |

With 200 volts and 1.20 amperes, the diameter is 9.8 centimetres with the current in one direction and 10.7 centimetres with the current in the opposite direction.

## The analysis {#analisi}

For the first row the field is $7.79\times10^{-4}\times1.20 \approx 9.35\times10^{-4}$ T and the radius 4.4 cm; the ratio comes out as

$$\frac{e}{m_e} = \frac{2\times150}{(9.35\times10^{-4})^2\times(0.044)^2} \approx 1.77\times10^{11}\ \text{C/kg}.$$

The other rows give $1.79$, $1.73$, $1.76$ and $1.76\times10^{11}$ C/kg, and the mean is about $1.76\times10^{11}$ C/kg, less than one per cent from the accepted value of $1.759\times10^{11}$ C/kg. Leandro is satisfied, and Aino asks him to estimate the uncertainty before celebrating. The diameter is read with an error of about one millimetre in nine or ten centimetres, that is one per cent; since the radius appears squared, the error on the ratio is 2 per cent. The field depends on the current, read with an ammeter accurate to one per cent, and it too appears squared. A scatter of a few per cent between the rows is therefore to be expected, and the third row, the furthest off, stays within this uncertainty.

## Systematic errors {#sistematici}

Aino lists two other effects, less evident. The electrons leave the filament with a small energy of their own and cross contact potential differences between the metals of the gun, and the real energy of the beam may differ from the voltage read by a few tenths of a volt, sometimes by one volt: at 150 volts it is an error of less than one per cent, which grows at low voltages. Then there is the gas: the collisions that make the trace visible take a little energy from the electrons, and the circle tightens slightly along the way. This is why it is best to measure the diameter of the circle near the gun, before the collisions build up, and to prefer high voltages and large circles.

## The balance for the field {#bilancia}

There remains the pair of readings with the current reversed. With the coils aligned with the planet’s field, the total field is $B_b + B_p$ in one direction and $B_b - B_p$ in the other. At 200 volts the electrons always have the same momentum, and the total field is obtained from the radius: $B = m_ev/(er)$, with $m_ev/e = \sqrt{2V m_e/e} \approx 4.77\times10^{-5}$ T·m. With the radius of 4.9 cm the field is about $9.73\times10^{-4}$ T, with the radius of 5.35 cm about $8.91\times10^{-4}$ T. Half of the difference, about 41 microteslas, is the planet’s field, in agreement with the 42 microteslas of the magnetometer of the base. Leandro writes in his notebook that an electron beam in a glass tube can act as a compass and a magnetometer at once.

## Two roads to the same number {#strade}

As they close the crate again, Aino compares the expedition’s tube with Thomson’s. In 1897 the beam was invisible along its path: Thomson saw only the spot on the glass at the end of the tube, and obtained the curvature from the shift of the spot. To know the velocity he used the selector, adjusting the electric field until he brought the spot back to the centre. In the tube from the crate the rarefied gas makes the whole circle visible, and the velocity is obtained from the accelerating voltage, without needing the selector. The two roads reach the same ratio because they measure the same thing, the momentum divided by the charge, with a known field. Aino adds that the spectrometer in her laboratory does the same sum with ions, thousands of times heavier, and with a more intense magnetic field.

## Check questions {#controllo}

::: esercizio The field of the coils [base]
Calculate the field at the centre of the Helmholtz pair with 130 turns per coil, radius 0.15 m and current 1.50 A.
>>> soluzione
$B = 0.7155\times4\pi\times10^{-7}\times130\times1.50/0.15 \approx 1.17\times10^{-3}$ T.
:::

::: esercizio The velocity of the beam [medio]
What velocity do electrons accelerated by 250 V have? What radius do you predict with the field of the previous exercise?
>>> soluzione
$v = \sqrt{2\times1.759\times10^{11}\times250} \approx 9.38\times10^{6}$ m/s. The radius is $v/[(e/m_e)B] = 9.38\times10^{6}/(1.759\times10^{11}\times1.17\times10^{-3}) \approx 4.6$ cm, in agreement with the measured diameter of 9.2 cm.
:::

::: esercizio The period of the turn [avanzato]
How long does a complete turn of the beam last with 1.50 A, and what does it depend on? What happens to the circle if the voltage is doubled?
>>> soluzione
$T = 2\pi m_e/(eB) = 2\pi/(1.759\times10^{11}\times1.17\times10^{-3}) \approx 3.1\times10^{-8}$ s, that is about 31 ns, and it depends only on the field. Doubling the voltage increases the velocity by $\sqrt2$, and the radius grows by the same factor, while the period stays the same.
:::
