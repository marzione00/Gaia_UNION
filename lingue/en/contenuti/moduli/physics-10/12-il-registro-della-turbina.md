---
id: m12
titolo: The register of the turbine
sottotitolo: The hourly notes of the turbine that powers the greenhouses, with wind, revolutions of the rotor and power, read in order to obtain the velocity of the blade tips, the ratio to the wind and the friction torque that slows the rotor down when the wind drops
tipo: dati
livello: applica
minuti: 40
luogo: sito:serre
concetti: angular position and velocity; relation between angular and linear quantities; angular acceleration; torque and angular acceleration; moment of inertia; rotational kinetic energy
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraph “Angular kinematics and rigid bodies”; J. F. Manwell, J. G. McGowan, A. L. Rogers, Wind Energy Explained (Wiley, 2009), chapters 2 and 3; the register of the turbine is invented, built for the exercise
c-rh: pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)
c-rt: 1.225/(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T))
c-re: 10*sqrt(pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)/1.225)
c-pv: 0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*pi*100*10^3/1000
---
## The turbine of the greenhouses {#turbina}

The greenhouses to the north-east of {{colonia}} have a turbine all of their own, which powers them when the network of the power station is under maintenance. The rotor has three blades ten metres long, mounted on a hub at the top of a lattice tower; a generator, through a step-up gearbox, transforms the rotation into current. Every hour the control system notes in the register the wind speed at the height of the hub, the revolutions of the rotor and the electrical power produced. Henrik Aalto has extracted from the register of one month the typical rows, one for each range of wind, and has given them to Ravi Menon to be analysed.

## The rows of the register {#righe}

| wind (m/s) | rotor revolutions per minute | electrical power (kW) |
|---:|---:|---:|
| 5 | 33 | 1.9 |
| 6 | 41 | 3.6 |
| 8 | 53 | 8.0 |
| 10 | 66 | 16.3 |
| 12 | 80 | 27.5 |
| 14 | 80 | 27.8 |
| 16 | 80 | 27.6 |

## The velocity of the tip {#punta}

The first column to be calculated is the velocity of the tip of the blades. The rotor at 80 revolutions per minute has an angular velocity of $80 \times 2\pi/60 \approx 8.4$ rad/s, and the tip, ten metres from the axis, travels at about 84 m/s, more than three hundred kilometres per hour. At 33 revolutions per minute the tip travels at about 35 m/s.

The ratio between the velocity of the tip and the velocity of the wind, which designers call the tip-speed ratio, is about 7 in all the rows up to 12 m/s: 35 divided by 5, 43 divided by 6, 55 divided by 8, 69 divided by 10, 84 divided by 12. The control system makes the rotor turn faster when the wind grows, precisely to keep this ratio constant. A three-bladed rotor extracts the greatest fraction of the energy of the wind when the blades move about seven times faster than the wind: slower, they let too much air pass without slowing it down; faster, they behave for the wind almost like a solid disc, and the air goes round them.

## What happens beyond 12 m/s {#oltre}

From 12 m/s upwards the revolutions stay fixed at 80 and the power at about 28 kW, the rated power of the generator. The tip-speed ratio falls to 6 at 14 m/s and to a little more than 5 at 16 m/s. The control system rotates the blades about their own axis, changing the angle at which they meet the wind, and reduces their grip on it: the rotor takes from the wind only the power that the generator can transform, and the revolutions stay within the limit fixed for the strength of the blades.

## The thin wind {#sottile}

Ravi compares the power produced with that carried by the wind through the circle swept by the blades, which is $\tfrac12 \rho A v^3$. The air of the planet, thin and rich in carbon dioxide, has a density of about {{rh|3}} kg/m³, about {{rt|1}} times less than the Earth’s air at sea level. With a circle ten metres in radius and a wind of 10 m/s, the wind carries about {{pv|0}} kW; the turbine produces 16.3 of them, about 43 per cent. The fraction is close to that of good turbines on Earth, but the power, for the same wind and rotor, is about {{rt|0}} times smaller. For this reason the turbines of the colony have large rotors and are mounted where the wind is strongest.

## The wind that drops {#cade}

The register also contains a different trial. On an evening of sudden calm, with the rotor at 60 revolutions per minute, the generator was disconnected, and the control system noted the revolutions every minute while the rotor slowed down by itself.

| time (min) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| revolutions per minute | 60 | 52 | 45 | 38.5 | 32.5 | 27 | 21.5 | 16.5 | 12 |

In the first minute the rotor loses eight revolutions per minute; in the last minute it loses four and a half. The slowing down is faster at high speed. Ravi looks for the cause. At low speed the rotor is braked above all by the friction of the bearings and of the gearbox, which changes little with the revolutions and gives an almost constant deceleration. At high speed there is also the resistance of the air on the blades, which grows with the square of the speed.

## The friction torque {#attrito}

Henrik supplies the moment of inertia of the rotor, estimated by the manufacturer at about 30,000 kg·m². In the final stretch the angular deceleration is about $4.5 \times 2\pi/60$ rad/s per minute, that is about 0.0079 rad/s², and the friction torque of the bearings and of the gearbox is $I\alpha$, about 240 N·m. In the first minute the deceleration is almost double, and the total braking torque rises to about 420 N·m, almost half of it due to the air.

At 80 revolutions per minute the friction of the bearings, by itself, absorbs a power of about $240 \times 8.4 \approx 2$ kW, about seven per cent of the rated power. Henrik notes down the value: if, in the trials of the following months, the friction torque grew, it would be the sign of a bearing wearing out.

## The rotor as a small flywheel {#volano}

Ravi notes one last thing in the register: in brief gusts the electrical power varies less than the wind. The rotor, with its large moment of inertia, acts as a small flywheel. At 80 revolutions per minute it contains about one megajoule of energy of rotation, and to pass from 66 to 80 revolutions per minute in ten seconds a gust has to supply it with a torque of about 4400 N·m on top of that absorbed by the generator. A gust of a couple of seconds speeds the rotor up only a little, and the extra energy is given back to the generator in the following seconds.

In long gusts, instead, the rotor follows the wind, and the electrical power with it. It is the problem that the case of the outpost tackles with a proper flywheel, able to hold a few megajoules and to give them up over minutes.

## Check questions {#controllo}

::: esercizio The tip at 66 revolutions [base]
Work out the velocity of the tip at 66 revolutions per minute and the tip-speed ratio with a wind of 10 m/s.
>>> soluzione
$\omega = 66 \times 2\pi/60 \approx 6.9$ rad/s; the tip travels at about 69 m/s; the ratio is about 6.9.
:::

::: esercizio The energy of the rotor [medio]
How much kinetic energy of rotation does the rotor possess at 60 revolutions per minute? How much of it has it lost after eight minutes of slowing down?
>>> soluzione
At 60 revolutions per minute, $\omega \approx 6.28$ rad/s and $K = \tfrac12 \times 30{,}000 \times 6.28^2 \approx 592$ kJ. At 12 revolutions per minute, $\omega \approx 1.26$ rad/s and $K \approx 24$ kJ. The rotor has lost about 570 kJ.
:::

::: esercizio A rotor for the Earth [avanzato]
On Earth, with air of density 1.225 kg/m³, what radius would be enough for a rotor to produce, with the same wind and the same efficiency, the same power as the turbine of the greenhouses?
>>> soluzione
The power is proportional to the density and to the square of the radius. The radius is reduced by the factor $\sqrt{\rho/1.225}$, that is to about {{re|1}} m.
:::
