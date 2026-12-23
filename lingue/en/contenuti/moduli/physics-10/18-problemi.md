---
id: m18
titolo: [titolo] Rotation problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the wheel of a cart to the day of the planet, by way of grindstones, buckets in wells, rolling spheres, merry-go-rounds, yo-yos, tops and flywheels
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: angular position and velocity; angular acceleration; relation between angular and linear quantities; rotational kinetic energy; moment of inertia; notable moments of inertia; parallel-axis theorem; torque and angular acceleration; angular momentum; conservation of angular momentum; rolling without slipping; energy in rolling; flywheels and energy storage; gyroscopes and precession; rotation of the planet
fonti: Book of the galaxy, chapter “Rotation and moment of inertia”, paragraph “Exercises”; original problems written for this planet
c-p6: 20*g/25
c-p6t: 20*(g-20*g/25)
c-p7: sqrt(10/7*g*2)
c-p8: sqrt(3*g/1.2)
c-p8v: 1.2*sqrt(3*g/1.2)
c-p10: 2*pi*sqrt(3*0.2/(2*g))
c-p12: 2*g/3
c-p12t: 0.1*g/3
c-p13: 0.2*g*0.03/(1.5e-4*150)
c-p14: 0.002*dayH*3600
---
## Before you start {#uso}

The problems use the gravity of {{pianeta}}, {{g|2}} m/s², and its day of {{dayH|1}} hours, when they are needed. Angular velocities must always be converted into radians per second before entering the formulas. For uniform bodies the moments of inertia of the table in the book are used; where the text is silent, friction and air resistance are negligible.

## Basic level {#base}

::: esercizio The wheel of the cart [base]
The wheel of a cart, 50 cm in radius, turns at 120 revolutions per minute. What are its angular velocity and the velocity of a point on the rim with respect to the hub?
>>> soluzione
$\omega = 120 \times 2\pi/60 \approx 12.6$ rad/s; $v = \omega r \approx 6.3$ m/s.
:::

::: esercizio The grindstone in the workshop [base]
A grindstone is a solid disc of 20 kg and 15 cm in radius. What is its moment of inertia? How much energy does it possess at 1500 revolutions per minute?
>>> soluzione
$I = \tfrac12 \times 20 \times 0.15^2 = 0.225$ kg·m². $\omega \approx 157$ rad/s, $K = \tfrac12 \times 0.225 \times 157^2 \approx 2.8$ kJ.
:::

::: esercizio The spanner [base]
The end of a spanner 30 cm long is pushed with 80 N, with an angle of 60 degrees between the force and the handle. What is the torque on the bolt?
>>> soluzione
$\tau = 0.30 \times 80 \times \sin 60° \approx 20.8$ N·m.
:::

::: esercizio The warehouse door [base]
A large door has a moment of inertia of 60 kg·m² with respect to its hinges. A constant torque of 15 N·m opens it starting from rest. What is its angular acceleration? After how long has it rotated through 90 degrees?
>>> soluzione
$\alpha = 15/60 = 0.25$ rad/s². From $\theta = \tfrac12\alpha t^2$ with $\theta = \pi/2$: $t = \sqrt{2\theta/\alpha} \approx 3.5$ s.
:::

::: esercizio The spin [base]
A skater spins at 1 revolution per second with a moment of inertia of 4 kg·m², then draws in her arms and brings it to 1.6 kg·m². At what velocity does she spin now?
>>> soluzione
$\omega_2 = 1 \times 4/1.6 = 2.5$ revolutions per second.
:::

## Intermediate level {#medio}

::: esercizio The bucket in the well [medio]
A bucket of 20 kg is hung from a rope wound on a drum, a solid cylinder of 10 kg and 10 cm in radius, which turns without friction. The bucket is allowed to fall. What acceleration does it reach? What is the tension of the rope?
>>> soluzione
$a = m g/(m + M/2) = 20\,g/25$, about {{p6|2}} m/s². The tension is $m(g - a)$, about {{p6t|1}} N.
:::

::: esercizio The sphere on the ramp [medio]
A solid sphere rolls without slipping from rest down a ramp, descending by 2 m in height. With what velocity does it arrive at the bottom?
>>> soluzione
$v = \sqrt{2gh/(1 + 2/5)} = \sqrt{10\,gh/7}$, about {{p7|2}} m/s.
:::

::: esercizio The falling rod [medio]
A uniform rod 1.2 m long, hinged at one end, falls from rest starting from the horizontal position. What are its angular velocity and the velocity of the free end when it passes through the vertical?
>>> soluzione
The centre of mass descends by $L/2$: $M g L/2 = \tfrac12 \cdot \tfrac13 M L^2 \omega^2$, so $\omega = \sqrt{3g/L}$, about {{p8|2}} rad/s. The free end travels at $L\omega$, about {{p8v|2}} m/s.
:::

::: esercizio The flywheel in the workshop [medio]
A flywheel with a moment of inertia of 0.8 kg·m² slows down from 3000 to 1000 revolutions per minute in 10 s, giving up energy to a press. How much energy does it give up? With what average power?
>>> soluzione
$\omega_1 \approx 314$ rad/s, $\omega_2 \approx 105$ rad/s. Energy given up: $\tfrac12 \times 0.8 \times (314^2 - 105^2) \approx 35$ kJ. Average power: about 3.5 kW.
:::

::: esercizio The hanging disc [medio]
A solid disc 20 cm in radius swings hung from a pivot on its rim. What is the period of the small oscillations?
>>> soluzione
$I = \tfrac12 MR^2 + MR^2 = \tfrac32 MR^2$, $d = R$: $T = 2\pi\sqrt{3R/(2g)}$, about {{p10|2}} s.
:::

::: esercizio The merry-go-round [medio]
A merry-go-round with a moment of inertia of 400 kg·m² turns at 1.0 rad/s. A boy of 30 kg, running radially towards the axis, jumps onto the edge of the platform, 2 m from the axis, and stays there. What angular velocity does the merry-go-round reach? How much kinetic energy is lost?
>>> soluzione
The boy arrives without angular momentum with respect to the axis. $\omega' = 400/(400 + 30 \times 4) \approx 0.77$ rad/s. The energy passes from 200 J to about $\tfrac12 \times 520 \times 0.77^2 \approx 154$ J: about 46 J of it are lost, in the friction between the shoes and the platform.
:::

## Advanced level {#avanzato}

::: esercizio Lo yo-yo [avanzato]
A yo-yo, which can be treated as a solid cylinder of 100 g, comes down unwinding its string, held still at the top. What are the acceleration of its centre and the tension of the string?
>>> soluzione
$m g - T = m a$ and $T R = \tfrac12 m R^2 \cdot a/R$, so $T = \tfrac12 m a$ and $a = \tfrac23 g$, about {{p12|2}} m/s². The tension is $\tfrac13 m g$, about {{p12t|3}} N.
:::

::: esercizio The top [avanzato]
A top of 200 g, with its centre of mass 3 cm from the pivot and a moment of inertia of $1.5 \times 10^{-4}$ kg·m², spins at 150 rad/s. What is the angular velocity of precession?
>>> soluzione
$\Omega = m g d/(I\omega)$, about {{p13|2}} rad/s, much smaller than $\omega$, as the approximation requires.
:::

::: esercizio A planet that contracts [avanzato]
If the planet contracted uniformly, reducing its radius by 0.1 per cent without losing mass or angular momentum, by how much would the length of the day change?
>>> soluzione
The moment of inertia is proportional to $R^2$ and would decrease by about 0.2 per cent; at constant angular momentum, the angular velocity would grow by 0.2 per cent and the day would shorten by the same fraction, about {{p14|0}} s.
:::

::: esercizio The composite ring [avanzato]
A thin composite ring, with a design stress of 750 million pascals and a density of 1550 kg/m³, has a radius of 25 cm. Work out the maximum velocity of the rim, the corresponding revolutions per minute and the energy per kilogram.
>>> soluzione
$v = \sqrt{\sigma/\rho} \approx 696$ m/s; $\omega = v/R \approx 2780$ rad/s, about 26,600 revolutions per minute; $K/m = \tfrac12 v^2 \approx 242$ kJ/kg.
:::
