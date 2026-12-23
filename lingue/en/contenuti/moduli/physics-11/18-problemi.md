---
id: m18
titolo: [titolo] Equilibrium problems on {{pianeta}}
sottotitolo: Fifteen problems on three levels, from the spanner of a rover to the crane that topples, by way of seesaws, wheelbarrows, beams, brackets, ladders, signs in the wind and blocks that slide or overturn
tipo: problemi
livello: applica
minuti: 90
luogo: base
concetti: torque of a force; arm and line of action; couple of forces; equilibrium conditions of the rigid body; choice of the pivot; constraint reactions; beams and brackets; levers and mechanical advantage; classes of levers; centroid; stability and toppling; friction in equilibrium; muscles and joints
fonti: Book of the galaxy, chapter “Torques, levers and equilibrium”, paragraph “Exercises”; original problems written for this planet
c-p4: 80*g*0.45/1.2
c-p4r: 80*g-80*g*0.45/1.2
c-p6b: (50*g*3+150*g*2+300*g*4)/6
c-p6a: 500*g-(50*g*3+150*g*2+300*g*4)/6
c-p7: (10*g*0.5+25*g*1.0)/(1.0*sin(35*pi/180))
c-p7h: (10*g*0.5+25*g*1.0)/(1.0*sin(35*pi/180))*cos(35*pi/180)
c-p8: atan((0.5*15+75*0.8)/(90*0.5))*180/pi
c-p11: 1.2*0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*25^2*1.5
c-p11m: 1.2*0.5*pPa*(co2*0.044+(1-co2)*0.028)/(8.314*T)*25^2*1.5*3
c-p15: (4*g*0.35+1.5*g*0.15)/0.04
c-p15g: (4*g*0.35+1.5*g*0.15)/0.04-5.5*g
---
## Before you start {#uso}

The problems use the gravity of {{pianeta}}, {{g|2}} m/s², when weights are needed. For every problem it is best to draw the isolated body with all the forces, count the unknowns and choose the pole where most of them act. Anticlockwise torques are positive; where the text is silent, rods and ropes have negligible mass and the constraints are without friction.

## Basic level {#base}

::: esercizio The spanner of the rover [base]
To unscrew a nut on the wheel of a rover 110 N·m are needed. With what minimum force must a spanner 35 cm long be pushed, and in what direction?
>>> soluzione
The minimum force is obtained by pushing at right angles to the spanner, at its end: $F = 110/0.35 \approx 314$ N.
:::

::: esercizio The seesaw [base]
Two children of 30 kg and 45 kg sit on a seesaw with its fulcrum at the centre. The first is 1.5 m from the fulcrum. Where must the second sit? Would the answer change on Earth?
>>> soluzione
$30 \times 1.5 = 45\,d$, so $d = 1.0$ m. Gravity appears on both sides and cancels: on Earth the answer would be the same.
:::

::: esercizio The door pulled at a slant [base]
A door opens with a torque of 15 N·m. If the handle, 80 cm from the hinges, is pulled at an angle of 25 degrees to the plane of the door, what force is needed?
>>> soluzione
$F = 15/(0.80 \sin 25°) \approx 44$ N.
:::

::: esercizio The wheelbarrow [base]
A loaded wheelbarrow has a mass of 80 kg, with its centre of gravity 45 cm from the axis of the wheel, measured horizontally; the handles are 1.2 m from the axis. What vertical force is needed to lift it? What force does the wheel bear?
>>> soluzione
Pole on the axis of the wheel: $F \times 1.2 = 80\,g \times 0.45$, so $F$ is about {{p4|0}} N. The wheel bears the rest, about {{p4r|0}} N.
:::

::: esercizio The crate on the platform [base]
A crate 1.5 m high and 0.6 m wide, with its centre of gravity at the centre, rests on a platform that tilts. At what tilt does it topple, if it does not slip?
>>> soluzione
$\tan\theta = 0.3/0.75 = 0.4$, so $\theta \approx 22°$.
:::

## Intermediate level {#medio}

::: esercizio The walkway with three loads [medio]
A uniform walkway of 50 kg, 6 m long, resting on its ends A and B, carries a crate of 150 kg 2 m from A and a loaded trolley of 300 kg 4 m from A. Work out the two reactions.
>>> soluzione
Pole at A, with the weight of the walkway half-way along: $6\,R_B = g\,(50 \times 3 + 150 \times 2 + 300 \times 4)$. There follows $R_B$ about {{p6b|0}} N and $R_A$ about {{p6a|0}} N.
:::

::: esercizio The bracket of the sign [medio]
A horizontal bracket of 10 kg, 1 m long, hinged to the wall, carries at its end a sign of 25 kg and is supported at its end by a tie that makes 35 degrees with the bracket. Work out the tension of the tie and the horizontal thrust of the hinge.
>>> soluzione
Torques with respect to the hinge: $T \sin 35° \times 1.0 = 10\,g \times 0.5 + 25\,g \times 1.0$, so $T$ is about {{p7|0}} N. The horizontal thrust of the hinge is $T\cos 35°$, about {{p7h|0}} N.
:::

::: esercizio The ladder with the worker [medio]
A ladder of 15 kg, 5 m long, leans against a smooth wall; the coefficient of friction at the foot is 0.5. A worker of 75 kg climbs up to 4 m from the foot. What is the minimum angle to the ground for the ladder not to slip?
>>> soluzione
With the pole at the foot, the push of the wall is $N_p = g\,(15 \times 2.5 + 75 \times 4)\cos\theta/(5\sin\theta)$; the friction must equal it and not exceed $0.5 \times 90\,g$. There follows $\tan\theta \geq (0.5 \times 15 + 75 \times 0.8)/(90 \times 0.5)$, that is $\theta \geq$ about {{p8|0}} degrees. Gravity cancels.
:::

::: esercizio The centre of gravity of the set square [medio]
A steel set square is formed of two uniform bars of equal cross-section, a horizontal one 40 cm long and a vertical one 30 cm long, welded at right angles at a common end. Where is the centre of gravity?
>>> soluzione
With the origin at the corner: the horizontal bar has its centre of gravity at (20, 0) and a mass proportional to 40, the vertical one at (0, 15) and a mass proportional to 30. $x_G = 40 \times 20/70 \approx 11.4$ cm, $y_G = 30 \times 15/70 \approx 6.4$ cm: outside the set square.
:::

::: esercizio The barrier with the counterweight [medio]
The bar of a level crossing at the building site, 5 m long and of 40 kg, rotates about a pivot 0.5 m from one end. What counterweight, placed at the short end, keeps it in horizontal equilibrium?
>>> soluzione
The centre of gravity of the bar is 2.5 m from the end, that is 2 m from the pivot. $m \times 0.5 = 40 \times 2$, so $m = 160$ kg, independently of gravity.
:::

::: esercizio The sign in the wind [medio]
A sign of 1.5 m², with its centre at a height of 3 m on a post, receives a wind of 25 m/s; the shape coefficient is 1.2. Work out the push and the torque at the base of the post with the air of the planet.
>>> soluzione
Push: $1.2 \times \tfrac12 \rho v^2 \times 1.5$, about {{p11|0}} N. Torque at the base: about {{p11m|0}} N·m.
:::

## Advanced level {#avanzato}

::: esercizio The ladder with two frictions [avanzato]
A uniform ladder leans against a wall with coefficient of friction $\mu_p$ and on the ground with coefficient $\mu_s$. Prove that the minimum angle to the ground satisfies $\tan\theta = (1 - \mu_s\mu_p)/(2\mu_s)$, and work it out for $\mu_s = \mu_p = 0.4$.
>>> soluzione
At the limit: friction at the ground $\mu_s N_s$, friction at the wall $\mu_p N_p$ upwards, $N_s + \mu_p N_p = P$, $N_p = \mu_s N_s$. Torques with respect to the foot: $N_p L\sin\theta + \mu_p N_p L\cos\theta = P\,\tfrac L2\cos\theta$. Substituting we obtain the formula. With 0.4 and 0.4: $\tan\theta = 0.84/0.8 = 1.05$, $\theta \approx 46°$, against the 51 degrees with the smooth wall.
:::

::: esercizio The crane on the pontoon [avanzato]
A crane of 12 t has its centre of gravity 0.8 m behind the axis of rotation; the front outriggers are 2 m from the axis. What load topples it at a radius of 10 m? What capacity should be allowed with a margin of three quarters?
>>> soluzione
Stabilising torque: $12 \times 2.8 = 33.6$ t·m. Lever arm of the load: 8 m. Toppling load $33.6/8 = 4.2$ t; capacity allowed about 3.15 t.
:::

::: esercizio Does it slide or topple? [avanzato]
A block 60 cm high and 20 cm wide, with its centre of gravity at the centre, stands on a plane that is slowly tilted; the coefficient of static friction is 0.5. Does the block begin to slide or to topple?
>>> soluzione
It slides when $\tan\theta > 0.5$, that is beyond 26.6 degrees; it topples when $\tan\theta > 0.10/0.30 \approx 0.33$, that is beyond 18.4 degrees. It topples before sliding.
:::

::: esercizio The biceps with the forearm [avanzato]
A forearm of 1.5 kg, with its centre of gravity 15 cm from the elbow, holds in the hand, 35 cm from the elbow, a weight of 4 kg; the biceps is attached 4 cm from the elbow. Work out the force of the biceps and the force on the elbow joint, on the planet.
>>> soluzione
Torques with respect to the elbow: $F \times 0.04 = g\,(4 \times 0.35 + 1.5 \times 0.15)$, so $F$ is about {{p15|0}} N. The elbow receives the difference between the force of the muscle and the two weights, about {{p15g|0}} N, directed downwards.
:::
