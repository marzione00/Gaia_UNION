---
id: m12
titolo: Three balls from the chimneys
sottotitolo: Times of passage of three balls dropped from the top of a rock chimney, from which the terminal velocities, their law and the drag coefficient are obtained
tipo: dati
livello: applica
minuti: 40
luogo: raro:camini
concetti: terminal velocity; quadratic drag; step-by-step calculation; measuring forces
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraphs “Drag in a medium and terminal velocity” and “Drag in a medium: a second look and step-by-step calculation”; notebook of the weather station of {{colonia}}, measurements of falls at the chimneys, invented data built for the exercise
c-rho: pPa*0.029/(8.314*T)
c-k: 8*g/(3*pPa*0.029/(8.314*T)*0.5)
c-v25: sqrt(2*25*g)
---
## The rock chimneys {#camini}

To the north-east of the harbour, on a plateau of tuff, wind and rain have carved dozens of rock chimneys, columns up to thirty metres high with a cap of harder basalt on top. Tomás Ortega has chosen the highest and most vertical chimney for a series of measurements: he drops balls of different materials from the top and records with a high-speed camera their passage in front of five small flags, fixed to the wall every five metres. The camera takes two hundred images a second, and the times are read with a resolution of a hundredth of a second.

There are three balls: one of steel half a centimetre in radius, one of glass of the same radius, one of wood one centimetre in radius. The module obtains the terminal velocities from the data and checks whether they follow the law of quadratic drag.

## The data {#dati}

The table gives the times, in seconds, at which each ball passes in front of the flags, measured from the instant of release. The last row gives, for comparison, the times that a ball would take in a vacuum, calculated with the kinematics of free fall.

| distance from the top (m) | 5 | 10 | 15 | 20 | 25 |
|---|---:|---:|---:|---:|---:|
| steel, radius 0.5 cm | 1.25 | 2.03 | 2.80 | 3.57 | 4.33 |
| glass, radius 0.5 cm | 1.65 | 3.02 | 4.38 | 5.75 | 7.11 |
| wood, radius 1 cm | 2.23 | 4.26 | 6.30 | 8.32 | 10.35 |
| fall in a vacuum | 1.05 | 1.49 | 1.82 | 2.10 | 2.35 |

The densities of the materials are about 7850 kg/m³ for steel, 2500 for glass and 600 for wood. The planet’s air has a density of about {{rho|1}} kg/m³.

## First reading: the average velocity in the stretches {#velocita}

Dividing the five metres of each stretch by the time taken to travel it we obtain the average velocity in the stretch. For steel the four stretches after the first give about 6.4, 6.5, 6.5 and 6.6 m/s: the velocity is already almost stable after the first flag. For glass the values oscillate between 3.65 and 3.68 m/s, and for wood between 2.45 and 2.48 m/s, without any tendency to grow. Glass and wood have reached terminal velocity before the first flag; steel, which is denser, gets there at around ten metres.

The terminal velocities estimated from the last stretches are therefore about 6.5 m/s for steel, 3.66 for glass and 2.46 for wood. The comparison with the last row shows how much the planet’s air weighs on the fall: in a vacuum, twenty-five metres from the top, a ball would be travelling at about {{v25|1}} m/s, more than three times as fast as the steel ball.

## Second reading: the law of terminal velocity {#legge}

For a sphere of density $\rho_s$ and radius $r$ in the quadratic regime, the terminal velocity follows the formula

$$ v_\ell^2 = \frac{8\, g\, r\,(\rho_s - \rho)}{3\,\rho\, C} , $$

where the difference between the density of the sphere and that of the air takes account of buoyancy, which is appreciable in such dense air. If the formula is right, the ratio between $v_\ell^2$ and the product $r\,(\rho_s - \rho)$ must be the same for the three balls.

| ball | $v_\ell$ (m/s) | $v_\ell^2$ (m²/s²) | $r\,(\rho_s - \rho)$ (kg/m²) | ratio |
|---|---:|---:|---:|---:|
| steel | 6.5 | 42.3 | 39.0 | 1.08 |
| glass | 3.66 | 13.4 | 12.3 | 1.09 |
| wood | 2.46 | 6.05 | 5.56 | 1.09 |

The three ratios coincide within the uncertainty of the readings. The quadratic law describes the three falls well, for materials with densities that differ by a factor of thirteen and radii that differ by a factor of two.

## Third reading: the drag coefficient {#coefficiente}

The common ratio, about 1.09 in the units of the table, contains the drag coefficient. From the formula, the ratio is $8 g/(3 \rho\, C)$; with a coefficient of 0.5 we would obtain about {{k|2}}. The coefficient obtained from the data is therefore very close to 0.5, the value for smooth spheres at Reynolds numbers between about a thousand and two hundred thousand. The three balls, with velocities of a few metres per second and radii of half a centimetre or one centimetre, fall precisely in that range, with Reynolds numbers between about eighty thousand and a hundred and forty thousand. Beyond two hundred thousand, for a smooth sphere, the coefficient drops abruptly, and the formula with a constant coefficient would cease to hold.

## Precautions {#cautele}

The readings have three limits. The first is the resolution of the camera: a hundredth of a second over a stretch travelled in about eight tenths of a second is an error of a little more than 1 per cent on the velocity, and of about 2.5 per cent on its square. The second is the wind: a horizontal wind shifts the balls, but changes their vertical velocity little; a vertical wind, even a weak one, along the wall of the chimney, would change it directly, and Tomás chose a calm day for the measurements. The third concerns the steel ball, which in the first stretch is still accelerating: to estimate its terminal velocity only the last stretches should be used.

To check the whole curve of the fall, including the initial part, Tomás compared the times with a step-by-step calculation, which updates velocity and position every hundredth of a second using quadratic drag with a coefficient of 0.5. The calculated times coincide with the measured ones to within two hundredths of a second.

## Exercises {#esercizi}

::: esercizio A lead ball [medio]
A lead ball, density 11,300 kg/m³, radius 0.5 cm, falls from the same chimney. What terminal velocity is predicted? Will it reach the limit before the last flag?
>>> soluzione
$v_\ell \approx \sqrt{1.09 \times 0.005 \times 11{,}256} \approx 7.8$ m/s. Steel, with a limit of 6.5 m/s, reaches it at around ten metres; lead, with a higher limit, gets there later, at around fifteen or twenty metres, in any case before the last flag.
:::

::: esercizio Larger wood [base]
A wooden ball of radius 4 cm, four times that of the ball in the table, falls from the chimney. How does the terminal velocity change?
>>> soluzione
Terminal velocity is proportional to the square root of the radius: with a radius four times larger it doubles, and becomes about 4.9 m/s.
:::
