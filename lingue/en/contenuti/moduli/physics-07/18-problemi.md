---
id: m18
titolo: [titolo] Friction and constraint problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the threshold of a crate to banked bends, from inclined planes with a pulley to terminal velocity in dense air
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: static friction and the threshold of sliding; kinetic friction; oscillations of a mass on a spring; terminal velocity; quadratic drag; viscous drag; step-by-step calculation; accelerated frames and apparent forces; centripetal force; banked curves; inclined plane and resolution of forces; bodies connected by strings and pulleys; equilibrium condition; constraint reactions
fonti: Book of the galaxy, chapter “Friction and constraints”, paragraphs “Worked examples” and “Exercises”; original problems written for this planet
c-rho: pPa*0.029/(8.314*T)
c-p1s: 0.5*60*g
c-p1d: 0.4*60*g
c-p2x: 0.3*g/120*100
c-p2t: 2*pi*sqrt(0.3/120)
c-p3: sqrt(2*0.5*g/(pPa*0.029/(8.314*T)*0.05))
c-p4: atan(2.5/g)*180/pi
c-p5: 40*(2*pi/5)^2*3
c-p6: g*(sin(pi/6)-0.25*cos(pi/6))
c-p7a: g*(4-5*sin(25*pi/180))/9
c-p7t: 4*(g-g*(4-5*sin(25*pi/180))/9)
c-p8a: g-0.5*pPa*0.029/(8.314*T)*0.5*16/80
c-p8v: 4+(g-0.5*pPa*0.029/(8.314*T)*0.5*16/80)*0.1
c-p9: atan(10^2/(60*g))*180/pi
c-p10: 2*(8e-6)^2*1000*g/(9*2.05e-5)*1000
c-p11: sqrt(0.45*g*25)
c-p12: sqrt(50*g*(sin(15*pi/180)+0.4*cos(15*pi/180))/(cos(15*pi/180)-0.4*sin(15*pi/180)))
c-p13a: atan(0.6)*180/pi
c-p13f: 0.6*100*g/sqrt(1+0.36)
c-p14: sqrt(8*g*0.05*(500-pPa*0.029/(8.314*T))/(3*pPa*0.029/(8.314*T)*0.5))
c-p15: 12*g/(2*sin(40*pi/180))
---
## How to tackle them {#uso}

Every problem asks first of all to decide what happens: whether a crate slides, whether an oscillation dies out, whether a bend holds. Then it asks how much. The method is always the same: free-body diagram, axes, second law component by component, solution, check with a limiting case. Where the text is silent, use the acceleration of gravity of {{pianeta}}, {{g|2}} m/s², and the density of the air at the ground, about {{rho|1}} kg/m³; strings and pulleys are ideal.

## Basic level {#base}

::: esercizio The threshold of the crate [base]
A crate of 60 kg rests on a horizontal floor, with coefficients of friction 0.5 static and 0.4 kinetic. With what minimum horizontal force does it break away from the floor? And with what force is it dragged at constant velocity?
>>> soluzione
Threshold: $0.5 \times 60 \times {{g|2}} \approx {{p1s|0}}$ N. At constant velocity the kinetic friction is enough, about {{p1d|0}} N.
:::

::: esercizio The laboratory spring [base]
A mass of 300 g hangs from a spring of constant 120 N/m. How much does the spring stretch at equilibrium? With what period does the mass oscillate?
>>> soluzione
Extension: $0.3 \times {{g|2}}/120 \approx {{p2x|2}}$ cm. Period: $2\pi\sqrt{0.3/120} \approx {{p2t|3}}$ s.
:::

::: esercizio The falling ball [base]
A ball of 0.5 kg, with an effective cross-section $C A$ of 0.05 m², falls from the top of a tower. What terminal velocity does it reach?
>>> soluzione
$v_\ell = \sqrt{2 m g/(\rho\, C A)} \approx {{p3|2}}$ m/s.
:::

::: esercizio The plumb line [base]
A rover accelerates at 2.5 m/s² on a level road. By what angle does a plumb line hanging from the ceiling tilt, and which way?
>>> soluzione
Backwards, by an angle with tangent $2.5/{{g|2}}$, about {{p4|1}} degrees.
:::

::: esercizio The harbour roundabout [base]
A boy of 40 kg sits 3 m from the centre of a playground roundabout that makes one turn every 5 s. What centripetal force must the friction of the seat supply?
>>> soluzione
$\omega = 2\pi/5 \approx 1.26$ rad/s, $F = m\,\omega^2 r \approx {{p5|0}}$ N.
:::

## Intermediate level {#medio}

::: esercizio The slide with friction [medio]
A block of 8 kg slides down a chute inclined at 30 degrees, with a coefficient of kinetic friction of 0.25. What is the acceleration?
>>> soluzione
$a = g(\sin 30^\circ - 0.25\cos 30^\circ) \approx {{p6|2}}$ m/s². The mass does not appear in the result.
:::

::: esercizio The ramp and the hanging weight [medio]
A trolley of 5 kg stands on a smooth ramp inclined at 25 degrees, connected by a rope, through a pulley at the top of the ramp, to a weight of 4 kg that hangs over the drop. Find the acceleration of the system and the tension of the rope.
>>> soluzione
Along the rope: $9\,a = 4\,g - 5\,g\sin 25^\circ$, from which $a \approx {{p7a|2}}$ m/s², with the weight going down. For the weight: $4\,g - T = 4\,a$, from which $T \approx {{p7t|1}}$ N.
:::

::: esercizio One step of the calculation [medio]
A person of 80 kg, with $C A = 0.5$ m², is falling at 4 m/s in the planet’s air. Work out the acceleration at that instant and, with a step of 0.1 s, the velocity after the step.
>>> soluzione
$a = g - \tfrac12 \rho\,C A\,v^2/m \approx {{p8a|2}}$ m/s². After the step, $v \approx 4 + {{p8a|2}} \times 0.1 \approx {{p8v|2}}$ m/s.
:::

::: esercizio The bend to be designed [medio]
A bend 60 m in radius has to be taken at 36 km/h with no need of friction. What banking angle is needed?
>>> soluzione
$\tan\theta = v^2/(r g) = 10^2/(60 \times {{g|2}})$, from which $\theta \approx {{p9|1}}$ degrees.
:::

::: esercizio The droplet of the mist [medio]
A droplet of water 8 micrometres in radius falls in the viscous regime, with a viscosity of the air of $2.05 \times 10^{-5}$ Pa·s. What terminal velocity does it reach?
>>> soluzione
$v = 2 r^2 \rho_w g/(9\eta) \approx {{p10|1}}$ mm/s.
:::

## Advanced level {#avanzato}

::: esercizio The flat bend on the wet [avanzato]
A rover goes round a flat bend 25 m in radius on a wet road, with a coefficient of static friction of 0.45. What is the maximum speed? Does it depend on the mass of the rover?
>>> soluzione
$v_{max} = \sqrt{\mu_s\, g\, r} \approx {{p11|1}}$ m/s. The mass cancels, and the maximum speed is the same for an empty rover and a loaded one.
:::

::: esercizio The banked bend with friction [avanzato]
A bend 50 m in radius is banked at 15 degrees, and the coefficient of static friction is 0.4. Derive the maximum speed, splitting the normal force and the friction along the horizontal and the vertical.
>>> soluzione
With the friction directed down the slope: $N(\cos\theta - \mu\sin\theta) = m g$ and $N(\sin\theta + \mu\cos\theta) = m v^2/r$. Dividing, $v^2 = r g (\sin\theta + \mu\cos\theta)/(\cos\theta - \mu\sin\theta)$, and $v_{max} \approx {{p12|1}}$ m/s.
:::

::: esercizio The best pull [avanzato]
A crate of 100 kg rests on a floor with a coefficient of static friction of 0.6. At what angle above the horizontal is it best to pull the rope in order to break it away with the minimum force? What is that force?
>>> soluzione
The optimal angle has a tangent equal to the coefficient: about {{p13a|0}} degrees. The minimum force is $\mu_s m g/\sqrt{1 + \mu_s^2} \approx {{p13f|0}}$ N.
:::

::: esercizio The wooden ball and buoyancy [avanzato]
A wooden ball of density 500 kg/m³ and radius 5 cm falls in the planet’s air, with $C = 0.5$. Work out the terminal velocity taking account of buoyancy.
>>> soluzione
$v_\ell^2 = 8 g r (\rho_s - \rho)/(3 \rho C)$, with $\rho_s - \rho \approx 456$ kg/m³. We obtain $v_\ell \approx {{p14|2}}$ m/s. Without the correction the result would be about 5 per cent higher.
:::

::: esercizio The lamp between two cables [avanzato]
A lamp of 12 kg hangs from the middle of two equal cables, each inclined at 40 degrees above the horizontal. What is the tension of each cable? What happens to the tension if the cables become almost horizontal?
>>> soluzione
For vertical equilibrium, $2\,T\sin 40^\circ = m g$, from which $T \approx {{p15|1}}$ N. If the angle tends to zero, the sine tends to zero and the tension grows without limit: a perfectly horizontal cable cannot hold up any weight.
:::
