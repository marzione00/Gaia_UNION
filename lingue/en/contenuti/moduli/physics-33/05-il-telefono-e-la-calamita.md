---
id: m05
titolo: The telephone and the magnet
sottotitolo: Experiment at the Tose outpost, where the magnetometer of a telephone and a small neodymium magnet, moved along a ruler, are enough to check that the field of a dipole falls as the inverse cube of the distance, to measure the magnetic moment of the magnet and to understand why the nearest and the furthest measurements are the least reliable
tipo: esperimento
livello: applica
minuti: 40
luogo: sito:avamposto
concetti: dipole field; magnetic moment and torque; field of a wire and of a loop
fonti: Book of the galaxy, chapter “Currents, dipoles and planetary dynamos”, paragraphs “The field of a loop”, “Loops and magnetic dipoles” and “An experiment: the dipole law with a magnet”
---
## The wooden table {#tavolo}

The Tose outpost is a pressurised dome on the edge of a plain of gravel, a few hours by rover from {{colonia}}, where technicians take turns to watch over an aerial. Edoardo Caprioli is spending a week there with Sigrun Vatne, and one evening, on the wooden kitchen table, he prepares the experiment he has had in mind for days. He has a telephone with an application that shows the three components of the magnetic field measured by its internal sensor, a plastic ruler and a disc-shaped neodymium magnet, one centimetre wide and three millimetres thick. Sigrun makes him take the steel cutlery and the knife off the table, because they would deform the field.

## Finding the sensor {#sensore}

The first problem is to know where the sensor is inside the telephone, because all the distances have to be measured from there. Edoardo slides a nail slowly along the edges of the telephone and watches the reading: the field changes most when the nail passes near the top right corner. He repeats the test with the magnet, keeping it far away, and marks the position of the sensor on the back with a pencil. Then he lines up the ruler with the sensor and with the axis of the magnet, so that the magnet, as it is moved along the ruler, always stays on the axis of its own dipole.

## The background {#fondo}

Before bringing the magnet close, Edoardo notes down the component of the field along the ruler without the magnet: it is the sum of the component of the planet’s field and of a small field due to the components of the telephone itself, and it is −18 microteslas. This is the background, to be subtracted from every measurement. Sigrun points out to him that the background has to be measured with the telephone in exactly the position of the measurements, because turning it only a little is enough to change the component of the planet’s field along the ruler.

## The measurements {#misure}

Edoardo puts the magnet 4 centimetres from the sensor, reads the field, subtracts the background and repeats at increasing distances. Sigrun advises him to begin at a few centimetres: too close, the magnet could saturate the sensor, which has a full scale of a few milliteslas. Here are his measurements, with the background already removed.

| Distance (cm) | Field along the axis (µT) |
|---|---|
| 4 | 742 |
| 5 | 389 |
| 6 | 226 |
| 8 | 96 |
| 10 | 47 |
| 12 | 29 |
| 16 | 12.5 |

## The cube law {#cubo}

If the field is that of a dipole, along the axis it is

$$B = \frac{\mu_0\mu}{2\pi r^3},$$

and when the distance doubles it must become eight times weaker. Edoardo checks at once: from 8 to 16 centimetres the field goes from 96 to 12.5 microteslas, a factor of 7.7; from 5 to 10 from 389 to 47, a factor of 8.3. For a more complete check he plots the logarithm of the field against the logarithm of the distance. If $B$ is proportional to $r^{-3}$, the points fall on a straight line of slope −3. The straight line that best fits the points has a slope of −2.96, with an uncertainty of a few hundredths. For a wire, Sigrun observes, the slope would be −1, and for a point charge −2.

## The moment of the magnet {#momento}

From the formula the magnetic moment of the magnet is obtained, $\mu = 2\pi r^3B/\mu_0$. At 6 centimetres we have

$$\mu = \frac{2\pi\times(0.060)^3\times2.26\times10^{-4}}{4\pi\times10^{-7}}\ \text{A·m}^2 \approx 0.24\ \text{A·m}^2,$$

and from the other rows values between 0.23 and 0.26. The moment of a loop is $IA$, and Sigrun proposes a comparison: to have the same moment, a loop as large as the magnet, one centimetre in diameter, would have to carry about three thousand amperes. Edoardo recalls that the field of a magnet comes from the electrons of its atoms: magnetised neodymium has a moment per unit volume of about a million amperes per metre, and the volume of the disc, about a quarter of a cubic centimetre, gives precisely the value measured.

## The coil in place of the magnet {#bobina}

To convince himself that a magnet and a loop are the same dipole, Edoardo winds twenty turns of wire on a cap four centimetres in diameter and connects them to a battery with a resistor, which lets one ampere through. The moment of the coil is $NIA = 20\times1.0\times\pi\times(0.020)^2$, about 0.025 ampere square metres, a tenth of that of the magnet. On the ruler, 10 centimetres from the sensor, the telephone shows about 5 microteslas after the background is subtracted, a tenth of the 47 of the magnet at the same distance; at 20 centimetres, eight times less. Then Edoardo swaps the wires of the battery, and the sign of the reading is reversed: to obtain the same result with the magnet he would have had to turn it round. The coil has one advantage, Sigrun observes: its moment is adjusted with the current, and this is how the village’s satellites use their coils.

## The near and the far measurements {#errori}

Sigrun asks Edoardo which rows of the table are the least reliable. Edoardo thinks of the far ones, where the field is small and the background weighs more: at 16 centimetres an error of one microtesla in the background is 8 per cent of the signal. Sigrun adds the near rows. The position of the sensor inside the telephone is known with an uncertainty of a couple of millimetres, and since the field goes as $r^{-3}$, a relative error in the distance is tripled in the field: at 4 centimetres two millimetres of error give 15 per cent. At very small distances, moreover, comparable with the size of the magnet, the disc stops behaving like a point and the dipole law changes. The useful interval lies in the middle, between five and twelve centimetres, where the cube law is seen best. It is the same interval of distances, in proportion, in which the field of a planet is well described by a dipole: far enough from the irregularities of the source, and close enough to prevail over external fields.

## Precautions {#precauzioni}

Before putting the magnet away in a box, Sigrun recalls the precautions. Neodymium magnets must be kept away from magnetic cards, from mechanical watches and above all from people with implanted medical devices, such as pacemakers. Two magnets that attract each other can pinch fingers, and if they fall on each other they can chip. The telephone comes to no harm, provided the magnet does not stay in contact with it.

## Check questions {#controllo}

::: esercizio The prediction at 20 cm [base]
With the moment of 0.24 A·m², what field do you predict on the axis of the magnet at 20 cm?
>>> soluzione
$B = \mu_0\mu/(2\pi r^3) = 2\times10^{-7}\times0.24/0.0080 = 6.0\times10^{-6}$ T, that is 6.0 µT, already comparable with the variations of the background.
:::

::: esercizio The equatorial plane [medio]
If Edoardo put the magnet on its side, with the sensor on the equatorial plane of the dipole at 8 cm, what field would he read?
>>> soluzione
On the equatorial plane the field is half of that on the axis at the same distance: about $96/2 = 48$ µT, in the direction opposite to the moment of the magnet.
:::

::: esercizio The slope from two points [avanzato]
Calculate the slope of the straight line in the logarithmic graph using only the measurements at 5 cm and at 12 cm. What moment do you obtain from the measurement at 12 cm?
>>> soluzione
The slope is $\ln(29/389)/\ln(12/5) \approx -2.596/0.875 \approx -2.97$. At 12 cm $\mu = (0.12)^3\times2.9\times10^{-5}/(2\times10^{-7}) \approx 0.25$ A·m².
:::
